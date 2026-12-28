"use client";

import { useRef, useState, type FormEvent } from "react";
import { useLocale } from "@/components/locale-provider";
import { ApiError, submitShareQuoteMmqrProof, type MmqrGuestView } from "@/lib/api";
import { formatMmk, PAYMENT_IMAGE_ACCEPT, preparePaymentImage } from "@/lib/payment-image";

const TRANSACTION_ID = /^[A-Za-z0-9][A-Za-z0-9 _\-/.]{3,63}$/;

function dataUrlToFile(dataUrl: string, name: string) {
  const [header, payload] = dataUrl.split(",");
  const type = header.slice(5, header.indexOf(";"));
  const binary = atob(payload);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const extension = type === "image/jpeg" ? "jpg" : type.split("/")[1];
  return new File([bytes], `${name}.${extension}`, { type });
}

async function saveImage(dataUrl: string, name: string) {
  const file = dataUrlToFile(dataUrl, name);
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const { copy, tx } = useLocale();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={`${tx(copy.mmqrCopy)} ${label}`}
      onClick={async () => {
        if (!(await copyText(value))) return;
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }}
      className="shrink-0 rounded-full border border-[var(--jade)]/30 bg-white px-3 py-1 text-xs font-medium text-[var(--jade-deep)] hover:bg-[var(--mist)]"
    >
      <span aria-live="polite">{tx(copied ? copy.mmqrCopied : copy.mmqrCopy)}</span>
    </button>
  );
}

export function MmqrPayment({
  token,
  payment,
  onChange,
}: {
  token: string;
  payment: MmqrGuestView;
  onChange: (next: MmqrGuestView) => void;
}) {
  const { copy, tx } = useLocale();
  const fileRef = useRef<HTMLInputElement>(null);
  const [transactionId, setTransactionId] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [reading, setReading] = useState(false);

  const reference = payment.reference ?? "";
  const underReview = payment.status === "review";

  async function onFile(file: File | undefined) {
    if (!file) return;
    setError(null);
    setReading(true);
    try {
      setImage(await preparePaymentImage(file));
    } catch {
      setImage(null);
      setError(tx(copy.mmqrInvalidImage));
    } finally {
      setReading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const id = transactionId.trim();
    if (!TRANSACTION_ID.test(id)) {
      setError(tx(copy.mmqrInvalidTransaction));
      return;
    }
    if (!image) {
      setError(tx(copy.mmqrInvalidImage));
      return;
    }
    setError(null);
    setBusy(true);
    try {
      onChange(await submitShareQuoteMmqrProof(token, id, image));
      setTransactionId("");
      setImage(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : tx(copy.mmqrSubmitFailed));
    } finally {
      setBusy(false);
    }
  }

  const details = (
    <dl className="mt-4 space-y-3 text-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <dt className="text-xs text-[var(--ink-soft)]">{tx(copy.mmqrAmount)}</dt>
          <dd className="text-lg font-semibold text-[var(--jade-deep)]">{formatMmk(payment.amountMmk)}</dd>
        </div>
        {!underReview ? <CopyButton value={String(payment.amountMmk)} label={tx(copy.mmqrAmount)} /> : null}
      </div>
      <div>
        <dt className="text-xs text-[var(--ink-soft)]">{tx(copy.mmqrRecipient)}</dt>
        <dd className="font-medium break-words text-[var(--ink)]">{payment.merchantName}</dd>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <dt className="text-xs text-[var(--ink-soft)]">{tx(copy.mmqrReference)}</dt>
          <dd className="font-mono font-semibold text-[var(--ink)]">{reference}</dd>
        </div>
        {!underReview ? <CopyButton value={reference} label={tx(copy.mmqrReference)} /> : null}
      </div>
    </dl>
  );

  if (underReview) {
    return (
      <div id="mmqr" className="mt-5 rounded-xl border border-[var(--jade)]/20 bg-[var(--mist)]/40 p-4" role="status">
        <p className="text-sm font-semibold text-[var(--jade-deep)]">{tx(copy.mmqrReviewTitle)}</p>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">{tx(copy.mmqrReviewHint)}</p>
        {details}
        {payment.transactionId ? (
          <p className="mt-3 text-sm break-words text-[var(--ink-soft)]">
            {tx(copy.mmqrTransactionId)}: <span className="font-mono text-[var(--ink)]">{payment.transactionId}</span>
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div id="mmqr" className="mt-5 rounded-xl border border-[var(--jade)]/20 bg-[var(--mist)]/40 p-4">
      <p className="text-sm font-semibold text-[var(--jade-deep)]">{tx(copy.mmqrTitle)}</p>

      {payment.status === "rejected" ? (
        <div className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          <p className="font-medium">{tx(copy.mmqrRejectedTitle)}</p>
          {payment.rejectReason ? <p className="mt-1 break-words">{payment.rejectReason}</p> : null}
          <p className="mt-1">{tx(copy.mmqrRejectedHint)}</p>
        </div>
      ) : null}

      {details}
      <p className="mt-1 text-xs text-[var(--ink-soft)]">{tx(copy.mmqrReferenceHint)}</p>

      {payment.qrImage ? (
        <div className="mt-4 flex flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={payment.qrImage}
            alt={`MMQR · ${payment.merchantName ?? ""}`}
            className="max-h-80 w-full max-w-64 rounded-xl border border-[var(--ink-soft)]/15 bg-white object-contain p-2"
          />
          <button
            type="button"
            onClick={() => void saveImage(payment.qrImage!, `mmqr-${reference}`)}
            className="mt-3 inline-flex h-10 items-center justify-center rounded-full border border-[var(--jade)]/30 bg-white px-5 text-sm font-medium text-[var(--jade-deep)] hover:bg-[var(--mist)]"
          >
            {tx(copy.mmqrSaveQr)}
          </button>
          <p className="mt-3 text-center text-xs text-[var(--ink-soft)]">{tx(copy.mmqrScanHint)}</p>
        </div>
      ) : null}

      {payment.walletPhone ? (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2">
          <div className="min-w-0">
            <p className="text-xs text-[var(--ink-soft)]">
              {tx(copy.mmqrWalletFallback).replace("{wallet}", payment.walletLabel || "KBZPay")}
            </p>
            <p className="font-mono text-sm font-semibold break-words text-[var(--ink)]">{payment.walletPhone}</p>
          </div>
          <CopyButton value={payment.walletPhone} label={payment.walletLabel || "KBZPay"} />
        </div>
      ) : null}

      <form onSubmit={onSubmit} noValidate className="mt-5 space-y-3 border-t border-[var(--jade)]/15 pt-4">
        <p className="text-sm font-semibold text-[var(--jade-deep)]">{tx(copy.mmqrProofTitle)}</p>
        <label className="block text-sm text-[var(--ink-soft)]">
          {tx(copy.mmqrTransactionId)}
          <input
            type="text"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
            maxLength={64}
            autoComplete="off"
            spellCheck={false}
            className="mt-1.5 w-full rounded-xl border border-[var(--ink-soft)]/20 bg-white px-3 py-2 text-sm text-[var(--ink)]"
          />
        </label>
        <div className="text-sm text-[var(--ink-soft)]">
          <p>{tx(copy.mmqrScreenshot)}</p>
          <input
            ref={fileRef}
            type="file"
            accept={PAYMENT_IMAGE_ACCEPT}
            hidden
            onChange={(e) => void onFile(e.target.files?.[0])}
          />
          <button
            type="button"
            disabled={reading || busy}
            onClick={() => fileRef.current?.click()}
            className="mt-1.5 inline-flex h-10 w-full items-center justify-center rounded-xl border border-dashed border-[var(--jade)]/40 bg-white px-3 text-sm font-medium text-[var(--jade-deep)] disabled:opacity-60"
          >
            {tx(copy.mmqrChooseImage)}
          </button>
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={tx(copy.mmqrScreenshot)}
              className="mt-2 max-h-56 rounded-lg border border-[var(--ink-soft)]/15 bg-white object-contain"
            />
          ) : null}
        </div>
        {error ? (
          <p className="av-alert text-sm" role="alert">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={busy || reading}
          className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--jade)] px-4 text-sm font-medium text-white hover:bg-[var(--jade-deep)] disabled:opacity-60"
        >
          {tx(busy ? copy.mmqrSubmitting : copy.mmqrSubmit)}
        </button>
      </form>
    </div>
  );
}
