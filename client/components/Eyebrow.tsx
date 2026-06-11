import type { ReactNode } from "react";

type EyebrowProps = { children: ReactNode; tone?: "pine" | "lime" };

export default function Eyebrow({ children, tone = "pine" }: EyebrowProps) {
  const text = tone === "lime" ? "text-lime" : "text-pine";
  const rule = tone === "lime" ? "bg-lime" : "bg-pine";
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-mono text-[12.5px] uppercase tracking-[0.22em] ${text}`}
    >
      <span className={`inline-block h-px w-[26px] opacity-70 ${rule}`} aria-hidden />
      {children}
    </span>
  );
}
