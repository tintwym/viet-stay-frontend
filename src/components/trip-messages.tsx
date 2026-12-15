"use client";

import { FormEvent, useEffect, useState, useTransition } from "react";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { fetchBookingMessages, postBookingMessage } from "@/lib/api";
import type { InquiryMessage } from "@/lib/types";

export function TripMessages({ bookingId }: { bookingId: string }) {
  const { copy, tx } = useLocale();
  const [messages, setMessages] = useState<InquiryMessage[]>([]);
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function reload() {
    return fetchBookingMessages(bookingId)
      .then((next) => {
        setMessages(next);
        setError(null);
      })
      .catch((err) => {
        setMessages([]);
        setError(err instanceof Error ? err.message : tx(copy.accountExtrasFailed));
      });
  }

  useEffect(() => {
    void reload();
  }, [bookingId]);

  function onSend(event: FormEvent) {
    event.preventDefault();
    const text = body.trim();
    if (!text) return;
    setError(null);
    startTransition(async () => {
      try {
        await postBookingMessage(bookingId, text);
        setBody("");
        await reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : tx(copy.accountExtrasFailed));
      }
    });
  }

  return (
    <div className="mt-4 rounded-xl border border-[var(--jade)]/15 bg-[var(--mist)]/40 p-4">
      <p className="text-xs font-semibold tracking-[0.14em] text-[var(--lagoon)] uppercase">
        {tx(copy.accountMessagesTitle)}
      </p>
      <ul className="mt-3 max-h-48 space-y-2 overflow-y-auto">
        {messages.length === 0 ? (
          <li className="text-sm text-[var(--ink-soft)]">
            {error ? error : tx(copy.accountMessagesEmpty)}
          </li>
        ) : (
          messages.map((item) => (
            <li key={item.id} className="text-sm">
              <span className="font-medium text-[var(--jade-deep)] capitalize">{item.sender}</span>
              <span className="text-[var(--ink-soft)]"> · {item.createdAt.slice(0, 16)}</span>
              <p className="mt-0.5 whitespace-pre-wrap text-[var(--ink)]">{item.body}</p>
            </li>
          ))
        )}
      </ul>
      <form onSubmit={onSend} className="mt-3 space-y-2">
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={2}
          maxLength={2000}
          placeholder={tx(copy.accountMessagePlaceholder)}
          className="w-full rounded-xl border border-[var(--ink-soft)]/20 bg-white px-3 py-2 text-sm"
        />
        {error && messages.length > 0 ? (
          <p className="av-alert text-sm" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" variant="marketing" size="pill" disabled={pending || !body.trim()}>
          {tx(copy.accountMessageSend)}
        </Button>
      </form>
    </div>
  );
}
