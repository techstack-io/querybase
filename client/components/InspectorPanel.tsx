import type { IngestEvent, LedgerRow } from "@/lib/pipeline";

const STAGE_ORDER = ["received", "classify", "extract", "commit"] as const;
const STAGE_REACHED: Record<string, number> = {
  classifying: 1,
  extracting: 2,
  committing: 3,
  retrying: 3,
  committed: 4,
  failed: 3,
};

function StageChips({ status }: { status: IngestEvent["status"] }) {
  const reached = STAGE_REACHED[status] ?? 1;
  return (
    <div className="flex items-center gap-[5px]">
      {STAGE_ORDER.map((label, i) => {
        const idx = i + 1;
        const isCommit = label === "commit";
        let cls = "bg-[#f1ede5] text-[#bdb6a7]";
        if (status === "retrying" && isCommit) cls = "bg-[#fbe7d6] text-[#b0702f]";
        else if (status === "failed" && isCommit) cls = "bg-[#fce4e2] text-[#c0392b]";
        else if (idx < reached) cls = "bg-[#e3efe8] text-[#2f7d5b]";
        else if (idx === reached && status === "committed")
          cls = "bg-[#e3efe8] text-[#2f7d5b]";
        else if (idx === reached) cls = "bg-[#15140f] text-[#f7f5f1]";
        return (
          <span
            key={label}
            className={`font-mono text-[9px] tracking-[0.02em] uppercase rounded-[5px] px-[6px] py-[3px] ${cls}`}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}

function StatusPill({ status, attempts }: { status: IngestEvent["status"]; attempts: number }) {
  const map: Record<string, [string, string]> = {
    classifying: ["bg-[#eef2f7] text-[#55708a]", "classifying"],
    extracting: ["bg-[#eef2f7] text-[#55708a]", "extracting"],
    committing: ["bg-[#eef2f7] text-[#55708a]", "committing"],
    retrying: ["bg-[#fbe7d6] text-[#b0702f]", `retry ${attempts}`],
    committed: ["bg-[#e3efe8] text-[#2f7d5b]", "committed"],
    failed: ["bg-[#fce4e2] text-[#c0392b]", "failed"],
  };
  const [cls, label] = map[status] ?? map.classifying;
  return (
    <span
      className={`font-mono text-[9.5px] tracking-[0.03em] uppercase rounded-full px-2 py-[2px] ${cls}`}
    >
      {label}
    </span>
  );
}

interface Props {
  events: IngestEvent[];
  ledger: LedgerRow[];
  isMobile: boolean;
}

export default function InspectorPanel({ events, ledger, isMobile }: Props) {
  const received = events.length;
  const committed = events.filter((e) => e.status === "committed").length;
  const gaps = events.filter((e) => !e.answered).length;

  const posCls = isMobile
    ? "z-[70] top-[104px] left-[10px] right-[10px] bottom-[10px]"
    : "z-[55] top-[74px] left-5 bottom-5 w-[392px]";

  return (
    <div
      className={`absolute flex flex-col bg-[#fcfbf9]/[0.97] backdrop-blur-[10px] border border-[#e2ddd3] rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.18)] overflow-hidden ${posCls}`}
    >
      {/* header */}
      <div className="p-[16px_18px] border-b border-[#ece8df]">
        <div className="flex items-center gap-2 mb-[3px]">
          <div className="w-[7px] h-[7px] rounded-sm bg-[#2f7d5b] animate-pulseDot" />
          <span className="text-sm font-semibold">Ingestion pipeline</span>
        </div>
        <div className="font-mono text-[10.5px] text-[#9a948a] pl-[15px]">
          app/pipeline · LangGraph → ledger
        </div>
        <div className="flex gap-2 mt-[13px]">
          {[
            ["received", received, "text-[#1a1a17]"],
            ["committed", committed, "text-[#2f7d5b]"],
            ["gaps", gaps, "text-[#b0702f]"],
          ].map(([label, val, color]) => (
            <div
              key={label as string}
              className="flex-1 bg-white border border-[#ece8df] rounded-[9px] px-[11px] py-[9px]"
            >
              <div className={`text-[19px] font-semibold leading-none ${color}`}>{val as number}</div>
              <div className="text-[10.5px] text-[#9a948a] mt-[3px]">{label as string}</div>
            </div>
          ))}
        </div>
      </div>

      {/* body */}
      <div className="qb-scroll flex-1 overflow-y-auto px-4 pt-[14px] pb-[18px]">
        <div className="font-mono text-[10px] tracking-[0.1em] text-[#a8a194] uppercase mb-[10px]">
          Live events
        </div>

        {events.length === 0 && (
          <div className="text-[12.5px] text-[#a8a194] pt-[14px] pb-[22px] leading-relaxed">
            No utterances captured yet. Type into the assistant → each message flows through
            classify → extract → commit.
          </div>
        )}

        {events.map((ev) => (
          <div
            key={ev.id}
            className="bg-white border border-[#ece8df] rounded-[11px] px-[13px] py-3 mb-[9px] animate-slidein"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[11px] text-[#6b6459]">
                #{String(ev.id).padStart(3, "0")} ·{" "}
                {new Date(ev.ts).toLocaleTimeString([], { hour12: false })}
              </span>
              <StatusPill status={ev.status} attempts={ev.attempts} />
            </div>
            <div className="text-[12.5px] text-[#3a352e] leading-snug mb-[10px]">{ev.text}</div>
            <StageChips status={ev.status} />
            {ev.status === "committed" && (
              <div className="flex flex-wrap gap-x-2 gap-y-[6px] mt-[11px] pt-[10px] border-t border-dashed border-[#ece8df] items-center">
                <span className="font-mono text-[10.5px] bg-[#f4f1ea] rounded-[5px] px-[7px] py-[3px] text-[#55514a]">
                  {ev.metric}
                </span>
                <span className="text-[10.5px] text-[#7a746a]">topic: {ev.topic}</span>
                <span className="text-[10.5px] text-[#7a746a]">
                  conf {(ev.confidence * 100).toFixed(0)}%
                </span>
                <span
                  className={`text-[10px] px-[7px] py-[2px] rounded-full ${
                    ev.answered ? "bg-[#e3efe8] text-[#2f7d5b]" : "bg-[#fce4e2] text-[#c0392b]"
                  }`}
                >
                  {ev.answered ? "answered" : "gap"}
                </span>
              </div>
            )}
          </div>
        ))}

        {/* ledger */}
        <div className="font-mono text-[10px] tracking-[0.1em] text-[#a8a194] uppercase mt-5 mb-1 flex items-center gap-[7px]">
          Analytics ledger
          <span className="text-[9px] tracking-[0.04em] text-[#c4bdae] normal-case">
            immutable · append-only
          </span>
        </div>
        <div className="bg-[#15140f] rounded-[10px] overflow-hidden mt-2">
          <div className="grid grid-cols-[1fr_1fr_auto] gap-[6px] px-3 py-[9px] font-mono text-[9.5px] text-[#6f6a5e] border-b border-[#26241c]">
            <span>id</span>
            <span>metric</span>
            <span>conf</span>
          </div>
          {ledger.length === 0 && (
            <div className="px-3 py-[14px] font-mono text-[11px] text-[#4a463c]">
              — awaiting first commit —
            </div>
          )}
          {ledger.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-[1fr_1fr_auto] gap-[6px] px-3 py-2 font-mono text-[10.5px] border-t border-[#201e17] animate-slidein"
            >
              <span className="text-[#8fb89f]">{row.id}</span>
              <span className="text-[#c9c3b4] overflow-hidden text-ellipsis whitespace-nowrap">
                {row.metric}
              </span>
              <span className="text-[#9a948a]">{row.conf}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
