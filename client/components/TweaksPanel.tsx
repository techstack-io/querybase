"use client";

import { useState } from "react";
import ColorPicker from "@/components/ColorPicker";

export interface TweakValues {
  companyName: string;
  brandColor: string;
  inspector: boolean;
  flakyNetwork: boolean;
}

interface Props {
  values: TweakValues;
  onChange: (patch: Partial<TweakValues>) => void;
  onClose: () => void;
}

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="switch"
      aria-checked={on}
      className={`relative h-[26px] w-[46px] shrink-0 rounded-full transition-colors ${
        on ? "bg-[#2f7d5b]" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-[3px] h-5 w-5 rounded-full bg-white shadow transition-all ${
          on ? "left-[23px]" : "left-[3px]"
        }`}
      />
    </button>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-[14px]">
      <span className="font-mono text-[13px] text-slate-500">{label}</span>
      {children}
    </div>
  );
}

export default function TweaksPanel({ values, onChange, onClose }: Props) {
  const [pickerOpen, setPickerOpen] = useState(false);
  return (
    <div className="absolute right-4 top-4 z-[90] w-[300px] rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
      {/* header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-1">
        <span className="text-[17px] font-semibold text-slate-800">Tweaks</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tweaks"
          className="text-slate-400 hover:text-slate-700 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="px-5 pb-4">
        {/* companyName */}
        <div className="pt-3">
          <label className="font-mono text-[13px] text-slate-500">companyName</label>
          <input
            type="text"
            value={values.companyName}
            onChange={(e) => onChange({ companyName: e.target.value })}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[15px] text-slate-800 outline-none focus:border-slate-400"
          />
        </div>

        {/* brandColor */}
        <Row label="brandColor">
          <div className="relative">
            <button
              type="button"
              onClick={() => setPickerOpen((o) => !o)}
              aria-label="Edit brand color"
              className="h-[26px] w-[52px] rounded-lg border border-black/10"
              style={{ background: values.brandColor }}
            />
            {pickerOpen && (
              <>
                <div className="fixed inset-0 z-[95]" onClick={() => setPickerOpen(false)} />
                <div className="absolute right-0 top-[34px] z-[96] w-[256px] rounded-xl border border-slate-200 bg-white p-3 shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
                  <ColorPicker value={values.brandColor} onChange={(hex) => onChange({ brandColor: hex })} />
                </div>
              </>
            )}
          </div>
        </Row>

        {/* inspector */}
        <Row label="inspector">
          <Toggle on={values.inspector} onClick={() => onChange({ inspector: !values.inspector })} />
        </Row>

        {/* flakyNetwork */}
        <Row label="flakyNetwork">
          <Toggle
            on={values.flakyNetwork}
            onClick={() => onChange({ flakyNetwork: !values.flakyNetwork })}
          />
        </Row>
      </div>
    </div>
  );
}
