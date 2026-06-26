"use client";

import { useEffect, useRef, useState } from "react";
import QuerybaseWidget from "@/components/QuerybaseWidget";
import InspectorPanel from "@/components/InspectorPanel";
import TweaksPanel from "@/components/TweaksPanel";
import { BRAND_SWATCHES, PRODUCTS, type IngestEvent, type LedgerRow } from "@/lib/pipeline";

/**
 * Self-contained, in-flow version of the embedded-widget demo.
 * Unlike the standalone page it is NOT `fixed inset-0` — it lives inside a sized,
 * `relative` container so it can sit between your Navbar and Footer on a /demo route.
 */
export default function QuerybaseDemo() {
  const [tweaks, setTweaks] = useState({
    companyName: "Meridian",
    brandColor: "#2f6f8f",
    inspector: true,
    flakyNetwork: false,
  });
  const [showTweaks, setShowTweaks] = useState(true);
  const [events, setEvents] = useState<IngestEvent[]>([]);
  const [ledger, setLedger] = useState<LedgerRow[]>([]);
  const [vw, setVw] = useState(1200);

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measure = () => setVw(rootRef.current?.clientWidth || window.innerWidth);
    measure();
    window.addEventListener("resize", measure);
    let ro: ResizeObserver | undefined;
    if (window.ResizeObserver && rootRef.current) {
      ro = new ResizeObserver(measure);
      ro.observe(rootRef.current);
    }
    return () => {
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, []);

  const isMobile = vw < 640;
  const patch = (p: Partial<typeof tweaks>) => setTweaks((t) => ({ ...t, ...p }));

  return (
    <div
      ref={rootRef}
      className="relative w-full h-[760px] max-h-[88vh] min-h-[600px] bg-[#f7f5f1] text-[#1a1a17] overflow-hidden rounded-2xl border border-[#e7e3da] shadow-[0_30px_70px_-40px_rgba(40,60,30,0.4)]"
    >
      {/* ===== HOST SITE (the company embedding Querybase) ===== */}
      <div className="qb-scroll absolute inset-0 overflow-y-auto">
        {/* nav */}
        <div
          className={`flex items-center justify-between border-b border-[#e7e3da] ${
            isMobile ? "px-5 py-4" : "px-12 py-[22px]"
          }`}
        >
          <div className="flex items-center gap-[10px]">
            <div className="w-[22px] h-[22px] border-2 border-[#1a1a17] rounded-full relative">
              <div className="absolute inset-[5px] rounded-full bg-[#1a1a17]" />
            </div>
            <span className="font-semibold text-[17px] tracking-[-0.01em]">Meridian Instruments</span>
          </div>
          {!isMobile ? (
            <div className="flex items-center gap-[30px] text-sm text-[#55514a]">
              <span>Products</span>
              <span>Catalog</span>
              <span>Documentation</span>
              <span>Support</span>
              <span className="px-4 py-2 border border-[#d6d1c6] rounded-lg text-[#1a1a17]">Sign in</span>
            </div>
          ) : (
            <div className="flex flex-col gap-1 p-1">
              <span className="w-5 h-0.5 bg-[#1a1a17]" />
              <span className="w-5 h-0.5 bg-[#1a1a17]" />
              <span className="w-5 h-0.5 bg-[#1a1a17]" />
            </div>
          )}
        </div>

        {/* hero */}
        <div className={`max-w-[1080px] mx-auto ${isMobile ? "px-[22px] pt-9 pb-7" : "px-12 pt-[60px] pb-10"}`}>
          <div className="text-[13px] tracking-[0.08em] uppercase text-[#9a948a] mb-5">
            Precision measurement · est. 1974
          </div>
          <h1
            className={`font-serif font-normal leading-[1.05] tracking-[-0.01em] mb-[20px] max-w-[760px] ${
              isMobile ? "text-[32px]" : "text-[54px]"
            }`}
          >
            Instruments engineered for the modern laboratory.
          </h1>
          <p className={`leading-relaxed text-[#55514a] max-w-[540px] mb-[30px] ${isMobile ? "text-[15px]" : "text-lg"}`}>
            Spectrometers, calibration standards, and bench tooling trusted by 4,000+ research teams.
            Browse the catalog or talk to a specialist.
          </p>
          <div className="flex gap-[14px]">
            <span className="px-6 py-[13px] bg-[#1a1a17] text-[#f7f5f1] rounded-[9px] text-[15px] font-medium">
              Browse catalog
            </span>
            <span className="px-6 py-[13px] border border-[#d6d1c6] rounded-[9px] text-[15px] font-medium">
              Request a quote
            </span>
          </div>
        </div>

        {/* product grid */}
        <div
          className={`max-w-[1080px] mx-auto grid gap-6 ${
            isMobile ? "grid-cols-1 px-[22px] pt-5 pb-[120px]" : "grid-cols-3 px-12 pt-6 pb-24"
          }`}
        >
          {PRODUCTS.map((p) => (
            <div key={p.sku} className="border border-[#e7e3da] rounded-[14px] overflow-hidden bg-white">
              <div className="h-[150px] bg-[repeating-linear-gradient(135deg,#efece5,#efece5_9px,#f5f2ec_9px,#f5f2ec_18px)] flex items-center justify-center">
                <span className="font-mono text-[11px] text-[#a8a194]">product shot</span>
              </div>
              <div className="px-[18px] pt-[18px] pb-5">
                <div className="font-mono text-[11px] text-[#9a948a] mb-[7px]">{p.sku}</div>
                <div className="text-[15px] font-semibold mb-[5px]">{p.name}</div>
                <div className="text-[13px] text-[#7a746a]">{p.spec}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== DEMO CONTROL BAR (top-left) ===== */}
      <div
        className={`absolute z-[80] flex items-center bg-[#141412]/[0.92] backdrop-blur-[8px] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.18)] ${
          isMobile
            ? "top-[10px] left-[10px] right-[10px] gap-x-[10px] gap-y-2 flex-wrap justify-center p-[10px]"
            : "top-[18px] left-[18px] gap-[14px] pl-4 pr-[9px] py-[9px]"
        }`}
      >
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#8a857c] shrink-0">DEMO</span>
        <button
          onClick={() => patch({ inspector: !tweaks.inspector })}
          className={`font-sans text-xs font-medium px-3 py-[6px] rounded-lg cursor-pointer border ${
            tweaks.inspector
              ? "border-transparent bg-[#f7f5f1] text-[#15140f]"
              : "border-white/[0.18] bg-transparent text-[#cfcabf]"
          }`}
        >
          Inspector
        </button>
        <button
          onClick={() => patch({ flakyNetwork: !tweaks.flakyNetwork })}
          className={`font-sans text-xs font-medium px-3 py-[6px] rounded-lg cursor-pointer border ${
            tweaks.flakyNetwork
              ? "border-transparent bg-[#f7f5f1] text-[#15140f]"
              : "border-white/[0.18] bg-transparent text-[#cfcabf]"
          }`}
        >
          Flaky network
        </button>
        <div className="w-px h-5 bg-white/[0.14] shrink-0" />
        <div className="flex gap-[6px] items-center shrink-0">
          {BRAND_SWATCHES.map((sw) => (
            <button
              key={sw.color}
              title={sw.name}
              onClick={() => patch({ brandColor: sw.color })}
              style={{
                background: sw.color,
                borderColor: tweaks.brandColor === sw.color ? "#fff" : "transparent",
                boxShadow: tweaks.brandColor === sw.color ? `0 0 0 1.5px ${sw.color}` : undefined,
              }}
              className="w-[18px] h-[18px] rounded-full cursor-pointer border-2 p-0"
            />
          ))}
        </div>
      </div>

      {/* ===== TWEAKS PANEL (top-right editor controls) ===== */}
      {showTweaks ? (
        <TweaksPanel values={tweaks} onChange={patch} onClose={() => setShowTweaks(false)} />
      ) : (
        <button
          type="button"
          onClick={() => setShowTweaks(true)}
          className="absolute right-4 top-4 z-[90] flex items-center gap-2 rounded-xl bg-[#141412]/[0.92] px-4 py-[9px] font-sans text-xs font-medium text-[#f7f5f1] shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-[8px]"
        >
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#8a857c]">DEMO</span>
          Tweaks
        </button>
      )}

      {/* ===== INSPECTOR (ops view — hidden from the visitor) ===== */}
      {tweaks.inspector && <InspectorPanel events={events} ledger={ledger} isMobile={isMobile} />}

      {/* ===== EMBEDDED WIDGET (what the visitor sees) ===== */}
      <QuerybaseWidget
        companyName={tweaks.companyName}
        brandColor={tweaks.brandColor}
        isMobile={isMobile}
        flakyNetwork={tweaks.flakyNetwork}
        onEvents={setEvents}
        onLedger={setLedger}
      />
    </div>
  );
}
