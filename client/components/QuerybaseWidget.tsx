"use client";

import { useEffect, useRef, useState } from "react";
import { classify, type ChatMessage, type IngestEvent, type LedgerRow } from "@/lib/pipeline";

export interface QuerybaseWidgetProps {
  companyName?: string;
  brandColor: string;
  isMobile: boolean;
  /** When true, every commit fails its first 2 attempts to demo the retry/queue layer. */
  flakyNetwork: boolean;
  /** Callbacks let the host page (or your telemetry) observe the pipeline. */
  onEvents?: (events: IngestEvent[]) => void;
  onLedger?: (ledger: LedgerRow[]) => void;
}

/**
 * The embedded assistant. Conversational on the surface; an ingestion pipeline
 * (classify → extract → commit, with retry/queue) runs underneath. Swap the
 * mocked timers in `send` for real calls to your Querybase API.
 */
export default function QuerybaseWidget({
  companyName = "Meridian",
  brandColor,
  isMobile,
  flakyNetwork,
  onEvents,
  onLedger,
}: QuerybaseWidgetProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      mid: 0,
      sender: "agent",
      text: "Hi! I can help with specs, orders, and documentation. What are you looking for?",
    },
  ]);
  const [events, setEvents] = useState<IngestEvent[]>([]);
  const [ledger, setLedger] = useState<LedgerRow[]>([]);

  const seq = useRef(0);
  const mseq = useRef(0);
  const ledgerSeq = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scrollEl = useRef<HTMLDivElement>(null);
  const flakyRef = useRef(flakyNetwork);
  flakyRef.current = flakyNetwork;

  useEffect(() => {
    const el = scrollEl.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isLoading]);

  useEffect(() => onEvents?.(events), [events, onEvents]);
  useEffect(() => onLedger?.(ledger), [ledger, onLedger]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (ms: number, fn: () => void) => {
    const t = setTimeout(fn, ms);
    timers.current.push(t);
  };

  const patchEvent = (id: number, patch: Partial<IngestEvent>) =>
    setEvents((evs) => evs.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  const setMsgStatus = (mid: number, status: ChatMessage["status"]) =>
    setMessages((ms) => ms.map((m) => (m.mid === mid ? { ...m, status } : m)));

  const startCommit = (id: number) => {
    patchEvent(id, { status: "committing" });
    later(620, () => resolveCommit(id));
  };

  const resolveCommit = (id: number) => {
    setEvents((evs) => {
      const ev = evs.find((e) => e.id === id);
      if (!ev) return evs;
      const willFail = flakyRef.current && ev.attempts < 2;
      if (willFail) {
        later(950, () => startCommit(id)); // queued retry w/ backoff
        return evs.map((e) =>
          e.id === id ? { ...e, status: "retrying", attempts: e.attempts + 1 } : e
        );
      }
      const ledgerId = "QB-" + String(++ledgerSeq.current).padStart(5, "0");
      setMsgStatus(ev.mid, "delivered");
      setLedger((l) => [
        { id: ledgerId, metric: ev.metric, conf: (ev.confidence * 100).toFixed(0) + "%" },
        ...l,
      ]);
      return evs.map((e) => (e.id === id ? { ...e, status: "committed", ledgerId } : e));
    });
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || isLoading) return;
    const id = ++seq.current;
    const mid = ++mseq.current;
    const c = classify(text);

    setInput("");
    setIsLoading(true);
    setMessages((ms) => [...ms, { mid, sender: "user", text, status: "syncing", eventId: id }]);
    setEvents((evs) => [
      {
        id,
        mid,
        text,
        ts: Date.now(),
        status: "classifying",
        attempts: 0,
        topic: c.topic,
        metric: c.metric,
        confidence: c.confidence,
        answered: c.answered,
      },
      ...evs,
    ]);

    later(280, () => patchEvent(id, { status: "extracting" }));
    later(560, () => startCommit(id));
    later(950, () => {
      setIsLoading(false);
      setMessages((ms) => [...ms, { mid: ++mseq.current, sender: "agent", text: c.reply }]);
    });
  };

  const disabled = !input.trim() || isLoading;

  // ----- collapsed bubble -----
  if (!isOpen) {
    return (
      <div className="absolute z-50 bottom-[18px] right-[18px] md:bottom-6 md:right-6">
        <button
          onClick={() => setIsOpen(true)}
          style={{ background: brandColor }}
          className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_18px_30px_-8px_rgba(0,0,0,0.35)]"
        >
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>
    );
  }

  const wrapCls = isMobile
    ? "absolute z-50 top-[104px] left-[10px] right-[10px] bottom-[10px]"
    : "absolute z-50 bottom-6 right-6";
  const windowCls = isMobile ? "h-full w-full" : "h-[520px] w-96";

  return (
    <div className={wrapCls}>
      <div
        className={`flex flex-col rounded-2xl border border-slate-200 bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.28)] overflow-hidden ${windowCls}`}
      >
        {/* header */}
        <div className="flex items-center justify-between bg-[#15140f] px-4 py-[13px] text-white">
          <div className="flex items-center gap-[9px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping2" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <div>
              <p className="m-0 font-semibold text-[13.5px] tracking-[0.01em]">
                {companyName} Assistant
              </p>
              <p className="mt-px text-[10.5px] text-[#9a958c]">Typically replies instantly</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="flex text-slate-400 hover:text-white transition-colors">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* thread */}
        <div ref={scrollEl} className="qb-scroll flex-1 overflow-y-auto bg-slate-50 p-4 flex flex-col gap-[13px]">
          {messages.map((m) => {
            const isUser = m.sender === "user";
            const syncing = m.status === "syncing";
            return (
              <div key={m.mid} className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
                <div
                  style={isUser ? { background: brandColor } : undefined}
                  className={`max-w-[80%] rounded-2xl px-[15px] py-[10px] text-[13.5px] leading-snug shadow-sm break-words ${
                    isUser
                      ? "text-white rounded-br-[4px]"
                      : "bg-white text-slate-800 border border-slate-200 rounded-bl-[4px]"
                  }`}
                >
                  {m.text}
                </div>
                {isUser && m.status && (
                  <div className="flex items-center gap-1 mt-1 px-1">
                    <span
                      className={
                        syncing
                          ? "w-[7px] h-[7px] rounded-full border-[1.5px] border-slate-300 border-t-slate-400 inline-block animate-spin"
                          : "w-[7px] h-[7px] rounded-full bg-emerald-400 inline-block"
                      }
                    />
                    <span className="text-[10px] text-slate-400">
                      {syncing ? "Sending…" : "Delivered"}
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none px-4 py-[10px] shadow-sm">
                <div className="flex gap-1 items-center h-4">
                  <div className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce2 [animation-delay:-0.3s]" />
                  <div className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce2 [animation-delay:-0.15s]" />
                  <div className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce2" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* input */}
        <form onSubmit={send} className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about specs, orders, or docs..."
            className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-[7px] text-[13.5px] text-slate-900 outline-none focus:border-slate-400 focus:bg-white transition-colors"
          />
          <button
            type="submit"
            disabled={disabled}
            style={{ background: brandColor }}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white disabled:opacity-40 disabled:cursor-default"
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20" className="rotate-90">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </form>
        <div className="text-center text-[9.5px] text-slate-300 pb-2 bg-white">Powered by Querybase</div>
      </div>
    </div>
  );
}
