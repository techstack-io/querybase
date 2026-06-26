"use client";

import { useCallback, useEffect, useRef } from "react";

/* ---------- color math ---------- */
function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h || "000000", 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex(r: number, g: number, b: number): string {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return "#" + c(r) + c(g) + c(b);
}
function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, max === 0 ? 0 : d / max, max];
}
function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

interface Props {
  value: string;
  onChange: (hex: string) => void;
}

export default function ColorPicker({ value, onChange }: Props) {
  const [r, g, b] = hexToRgb(value);
  const [h, s, v] = rgbToHsv(r, g, b);

  const satRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);
  const drag = useRef<"sat" | "hue" | null>(null);

  const emit = useCallback(
    (hh: number, ss: number, vv: number) => {
      const [nr, ng, nb] = hsvToRgb(hh, ss, vv);
      onChange(rgbToHex(nr, ng, nb));
    },
    [onChange]
  );

  const onMove = useCallback(
    (clientX: number, clientY: number) => {
      if (drag.current === "sat" && satRef.current) {
        const rect = satRef.current.getBoundingClientRect();
        const ns = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const nv = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
        emit(h, ns, nv);
      } else if (drag.current === "hue" && hueRef.current) {
        const rect = hueRef.current.getBoundingClientRect();
        const nh = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)) * 360;
        emit(nh, s, v);
      }
    },
    [emit, h, s, v]
  );

  useEffect(() => {
    const mv = (e: PointerEvent) => onMove(e.clientX, e.clientY);
    const up = () => (drag.current = null);
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerup", up);
    };
  }, [onMove]);

  const start = (which: "sat" | "hue") => (e: React.PointerEvent) => {
    drag.current = which;
    onMove(e.clientX, e.clientY);
  };

  const setChannel = (idx: number, raw: string) => {
    const n = Math.max(0, Math.min(255, parseInt(raw || "0", 10) || 0));
    const rgb: [number, number, number] = [r, g, b];
    rgb[idx] = n;
    onChange(rgbToHex(rgb[0], rgb[1], rgb[2]));
  };

  const hueColor = rgbToHex(...hsvToRgb(h, 1, 1));
  const eyedropper = async () => {
    const EyeDropper = (window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper;
    if (!EyeDropper) return;
    try {
      const res = await new EyeDropper().open();
      onChange(res.sRGBHex);
    } catch {
      /* cancelled */
    }
  };

  const inputCls =
    "w-full rounded-md border border-slate-200 bg-white px-2 py-1.5 text-center font-mono text-[13px] text-slate-700 outline-none focus:border-slate-400";

  return (
    <div className="w-full select-none">
      {/* saturation / value square */}
      <div
        ref={satRef}
        onPointerDown={start("sat")}
        className="relative h-[150px] w-full cursor-crosshair rounded-lg"
        style={{ background: hueColor, touchAction: "none" }}
      >
        <div className="absolute inset-0 rounded-lg" style={{ background: "linear-gradient(to right, #fff, transparent)" }} />
        <div className="absolute inset-0 rounded-lg" style={{ background: "linear-gradient(to top, #000, transparent)" }} />
        <div
          className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
          style={{ left: `${s * 100}%`, top: `${(1 - v) * 100}%`, background: value }}
        />
      </div>

      {/* hue slider + eyedropper */}
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={eyedropper}
          title="Eyedropper"
          className="shrink-0 text-slate-500 hover:text-slate-800"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m2 22 1-1h3l9-9M3 21v-3l9-9m5-3 3 3-2 2-3-3 2-2Zm-3 3 3 3" />
          </svg>
        </button>
        <div className="h-3.5 w-9 shrink-0 rounded-full" style={{ background: value }} />
        <div
          ref={hueRef}
          onPointerDown={start("hue")}
          className="relative h-3.5 flex-1 cursor-pointer rounded-full"
          style={{
            background:
              "linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)",
            touchAction: "none",
          }}
        >
          <div
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
            style={{ left: `${(h / 360) * 100}%`, background: hueColor }}
          />
        </div>
      </div>

      {/* RGB fields */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[r, g, b].map((val, i) => (
          <div key={i}>
            <input
              type="number"
              min={0}
              max={255}
              value={Math.round(val)}
              onChange={(e) => setChannel(i, e.target.value)}
              className={inputCls}
            />
            <div className="mt-1 text-center font-mono text-[11px] text-slate-400">{["R", "G", "B"][i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
