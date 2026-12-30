"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { MessageCircle, RotateCcw, Send, X } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { ApiError, askFaq } from "@/lib/api";
import { useGuestSession } from "@/lib/auth";
import { cn } from "@/lib/utils";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  href?: string | null;
  topic?: string;
};

const OPEN_EVENT = "anviet-faq-open";
/** Chat lives only in memory and is dropped after this much inactivity. */
const IDLE_CLEAR_MS = 15 * 60_000;

const TOPICS = ["faqChipVisa", "faqChipDeposit", "faqChipCancel"] as const;
type Topic = (typeof TOPICS)[number];

export function openFaqChat() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function FaqAskButton({
  solid,
  className,
}: {
  solid: boolean;
  className?: string;
}) {
  const { copy, tx } = useLocale();
  return (
    <button
      type="button"
      onClick={() => openFaqChat()}
      aria-label={tx(copy.faqOpen)}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-full md:hidden",
        solid ? "text-[var(--jade-deep)]" : "text-white",
        className,
      )}
    >
      <MessageCircle className="size-4" aria-hidden />
    </button>
  );
}

export function FaqChat() {
  const { copy, tx, locale } = useLocale();
  const { user } = useGuestSession();
  const userId = user?.id ?? null;
  const sessionRef = useRef(0);
  const lastActiveRef = useRef(0);
  const ownerRef = useRef<string | null>(null);
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sheetHeight, setSheetHeight] = useState<string | null>(null);

  const clearChat = useCallback(() => {
    // Bumping the session makes any in-flight reply get ignored.
    sessionRef.current += 1;
    lastActiveRef.current = 0;
    setMessages([]);
    setDraft("");
    setError(null);
    setBusy(false);
  }, []);

  const hasChat = messages.length > 0 || draft.length > 0;

  useEffect(() => {
    if (!hasChat || busy) return;
    const check = () => {
      if (!lastActiveRef.current) lastActiveRef.current = Date.now();
      const idle = Date.now() - lastActiveRef.current;
      if (idle >= IDLE_CLEAR_MS) clearChat();
      return idle;
    };
    const timer = window.setTimeout(check, Math.max(0, IDLE_CLEAR_MS - check()) + 50);
    // Background tabs throttle timers, so re-check when the guest returns.
    document.addEventListener("visibilitychange", check);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [hasChat, busy, messages, draft, open, clearChat]);

  useEffect(() => {
    const previous = ownerRef.current;
    ownerRef.current = userId;
    if (previous && previous !== userId) clearChat();
  }, [userId, clearChat]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    if (!viewport) return;
    const sync = () => {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      if (!mobile) {
        setSheetHeight(null);
        return;
      }
      const keyboardOpen = viewport.height < window.innerHeight - 80;
      setSheetHeight(keyboardOpen ? `${Math.round(viewport.height)}px` : null);
    };
    sync();
    viewport.addEventListener("resize", sync);
    viewport.addEventListener("scroll", sync);
    return () => {
      viewport.removeEventListener("resize", sync);
      viewport.removeEventListener("scroll", sync);
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, busy, open]);

  async function send(question: string, topic?: Topic) {
    const text = question.trim();
    if (!text || busy) return;
    const session = sessionRef.current;
    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: "user", text, topic };
    const history = messages.slice(-6).map((message) => ({ role: message.role, text: message.text }));
    setMessages((current) => [...current, userMessage]);
    if (!topic) setDraft("");
    setBusy(true);
    setError(null);
    try {
      const reply = await askFaq({ question: text, locale, history });
      if (session !== sessionRef.current) return;
      setMessages((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "assistant", text: reply.answer, href: reply.href },
      ]);
    } catch (err) {
      if (session !== sessionRef.current) return;
      // Let the guest pick the same topic again after a failure.
      setMessages((current) =>
        current.map((message) =>
          message.id === userMessage.id ? { ...message, topic: undefined } : message,
        ),
      );
      setError(err instanceof ApiError ? err.message : tx(copy.faqFailed));
    } finally {
      if (session === sessionRef.current) {
        lastActiveRef.current = Date.now();
        setBusy(false);
      }
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(draft);
  }

  const topics = TOPICS.filter((topic) => !messages.some((message) => message.topic === topic));

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed right-5 bottom-5 z-40 hidden h-12 items-center gap-2 rounded-full bg-[var(--jade)] px-4 text-sm font-medium text-white shadow-[0_12px_30px_-12px_rgba(18,63,54,0.7)] hover:bg-[var(--jade-deep)] md:inline-flex"
      >
        <MessageCircle className="size-4" aria-hidden />
        {tx(copy.faqOpen)}
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 md:bg-transparent">
          <button
            type="button"
            aria-label={tx(copy.faqClose)}
            className="absolute inset-0 bg-[var(--jade-deep)]/35 md:hidden"
            onClick={() => setOpen(false)}
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            style={sheetHeight ? { height: sheetHeight } : undefined}
            className={cn(
              "absolute flex flex-col bg-[var(--mist)] shadow-[0_-16px_40px_-20px_rgba(18,63,54,0.45)]",
              "inset-x-0 bottom-0 h-[90dvh] rounded-t-3xl",
              "md:inset-auto md:right-5 md:bottom-20 md:h-[min(560px,calc(100dvh-7rem))] md:w-[380px] md:rounded-3xl md:border md:border-[var(--ink-soft)]/10",
            )}
          >
            <header className="flex items-start justify-between gap-3 border-b border-[var(--ink-soft)]/10 px-4 py-3">
              <div>
                <h2 id={titleId} className="text-base font-semibold text-[var(--ink)]">
                  {tx(copy.faqTitle)}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-soft)]">{tx(copy.faqHint)}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {messages.length > 0 ? (
                  <button
                    type="button"
                    onClick={clearChat}
                    aria-label={tx(copy.faqClear)}
                    title={tx(copy.faqClear)}
                    className="flex size-8 items-center justify-center rounded-full text-[var(--ink-soft)] hover:bg-white"
                  >
                    <RotateCcw className="size-4" aria-hidden />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={tx(copy.faqClose)}
                  className="flex size-8 items-center justify-center rounded-full text-[var(--ink-soft)] hover:bg-white"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
            </header>

            <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                    message.role === "user"
                      ? "ml-auto bg-[var(--jade)] text-white"
                      : "bg-white text-[var(--ink)]",
                  )}
                >
                  <p className="whitespace-pre-wrap">{message.text}</p>
                  {message.href ? (
                    <Link
                      href={message.href}
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-flex text-xs font-medium text-[var(--jade-deep)] underline"
                    >
                      {tx(copy.faqOpenPage)}
                    </Link>
                  ) : null}
                </div>
              ))}
              {busy ? <p className="text-xs text-[var(--ink-soft)]">{tx(copy.faqThinking)}</p> : null}
              {error ? (
                <p className="text-xs text-red-700" role="alert">
                  {error}
                </p>
              ) : null}
              {!busy && topics.length > 0 ? (
                <div>
                  {messages.length > 0 ? (
                    <p className="mb-2 text-xs text-[var(--ink-soft)]">{tx(copy.faqMoreTopics)}</p>
                  ) : null}
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => void send(tx(copy[topic]), topic)}
                        className="rounded-full border border-[var(--jade)]/25 bg-white px-3 py-1.5 text-xs font-medium text-[var(--jade-deep)] hover:border-[var(--jade)]"
                      >
                        {tx(copy[topic])}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <form onSubmit={onSubmit} className="border-t border-[var(--ink-soft)]/10 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={draft}
                  onChange={(event) => {
                    lastActiveRef.current = Date.now();
                    setDraft(event.target.value);
                  }}
                  maxLength={500}
                  placeholder={tx(copy.faqPlaceholder)}
                  className="h-11 min-w-0 flex-1 rounded-full border border-[var(--ink-soft)]/15 bg-white px-4 text-sm text-[var(--ink)]"
                />
                <button
                  type="submit"
                  disabled={busy || !draft.trim()}
                  aria-label={tx(copy.faqSend)}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--jade)] text-white disabled:opacity-50"
                >
                  <Send className="size-4" aria-hidden />
                </button>
              </div>
              <p className="mt-2 px-1 text-[11px] leading-snug text-[var(--ink-soft)]">
                {tx(copy.faqPrivacy)}
              </p>
            </form>
          </section>
        </div>
      ) : null}
    </>
  );
}
