"use client";

import { useMemo, useState } from "react";
import type { CalcModule } from "@metranik/core-calc";
import type { CalcField } from "@/components/calc-page";
import { Caption } from "@/components/design-system";

interface Props<I extends Record<string, unknown>, O> {
  module: CalcModule<I, O>;
  fields: CalcField[];
  values: Record<string, string | number>;
  mainValueKey: keyof O;
  mainUnit: string;
}

const NOKTA = 21;
const W = 520;
const H = 220;
const P = { l: 56, r: 16, t: 14, b: 34 };

function sayi(v: string | number): number {
  return typeof v === "number" ? v : Number(String(v).trim().replace(",", "."));
}

function kisa(n: number): string {
  const a = Math.abs(n);
  if (a !== 0 && (a >= 1e5 || a < 1e-2)) return n.toExponential(2);
  return Number(n.toPrecision(4)).toString();
}

// Seçilen tek girdiyi ×0,5 … ×1,5 aralığında tarar, diğerlerini sabit tutar; her noktada modül motoru çalışır (grafikteki
// sayılar da motordan gelir, LLM/yaklaşım yok). Geçersiz girdiye düşen noktalar atlanır.
export function DuyarlilikGrafigi<I extends Record<string, unknown>, O>({ module: mod, fields, values, mainValueKey, mainUnit }: Props<I, O>) {
  const sayisal = fields.filter((f) => f.type === "number" && Number.isFinite(sayi(values[f.key])) && sayi(values[f.key]) !== 0);
  const [secili, setSecili] = useState<string>(sayisal[0]?.key ?? "");

  const veri = useMemo(() => {
    const alan = sayisal.find((f) => f.key === secili);
    if (!alan) return null;
    const x0 = sayi(values[alan.key]);
    const noktalar: { x: number; y: number }[] = [];
    for (let i = 0; i < NOKTA; i++) {
      const x = x0 * (0.5 + i / (NOKTA - 1));
      const payload: Record<string, string | number> = {};
      for (const f of fields) payload[f.key] = f.type === "number" ? sayi(values[f.key]) : values[f.key];
      payload[alan.key] = x;
      const r = mod.inputSchema.safeParse(payload);
      if (!r.success) continue;
      try {
        const y = Number((mod.compute(r.data).value as Record<string, unknown>)[mainValueKey as string]);
        if (Number.isFinite(y)) noktalar.push({ x, y });
      } catch {
        /* geçersiz bölge: atla */
      }
    }
    return { alan, x0, noktalar };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secili, values, mod, mainValueKey]);

  if (sayisal.length === 0) return null;

  let govde: React.ReactNode = <p className="text-caption text-text-tertiary">Bu girdi aralığında grafik çizilemedi (geçersiz değerler).</p>;
  if (veri && veri.noktalar.length >= 2) {
    const xs = veri.noktalar.map((n) => n.x);
    const ys = veri.noktalar.map((n) => n.y);
    const xmin = Math.min(...xs), xmax = Math.max(...xs);
    let ymin = Math.min(...ys), ymax = Math.max(...ys);
    if (ymin === ymax) { ymin -= 1; ymax += 1; }
    const px = (x: number) => P.l + ((x - xmin) / (xmax - xmin)) * (W - P.l - P.r);
    const py = (y: number) => H - P.b - ((y - ymin) / (ymax - ymin)) * (H - P.t - P.b);
    const yol = veri.noktalar.map((n, i) => `${i ? "L" : "M"}${px(n.x).toFixed(1)},${py(n.y).toFixed(1)}`).join(" ");
    const mevcut = veri.noktalar.reduce((a, b) => (Math.abs(b.x - veri.x0) < Math.abs(a.x - veri.x0) ? b : a));
    const eksen = { stroke: "var(--color-border)", strokeWidth: 1 };
    const yazi = { fill: "var(--color-text-secondary)", fontSize: 11, fontFamily: "monospace" } as const;
    govde = (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${veri.alan.label} değişince ${mainUnit} sonucunun değişimi`} className="w-full">
        <line x1={P.l} y1={H - P.b} x2={W - P.r} y2={H - P.b} {...eksen} />
        <line x1={P.l} y1={P.t} x2={P.l} y2={H - P.b} {...eksen} />
        <text x={P.l} y={H - 14} {...yazi} textAnchor="start">{kisa(xmin)}</text>
        <text x={W - P.r} y={H - 14} {...yazi} textAnchor="end">{kisa(xmax)}</text>
        <text x={(P.l + W - P.r) / 2} y={H - 2} {...yazi} textAnchor="middle">{veri.alan.label}</text>
        <text x={P.l - 6} y={H - P.b} {...yazi} textAnchor="end">{kisa(ymin)}</text>
        <text x={P.l - 6} y={P.t + 8} {...yazi} textAnchor="end">{kisa(ymax)}</text>
        <path d={yol} fill="none" stroke="var(--color-accent)" strokeWidth={2} />
        <circle cx={px(mevcut.x)} cy={py(mevcut.y)} r={5} fill="var(--color-accent)" stroke="var(--color-surface)" strokeWidth={2} />
        <text x={Math.min(px(mevcut.x) + 8, W - 60)} y={Math.max(py(mevcut.y) - 8, P.t + 10)} {...yazi} fill="var(--color-text-primary)">
          {kisa(mevcut.y)} {mainUnit}
        </text>
      </svg>
    );
  }

  return (
    <div className="no-print mt-6 border-t border-border pt-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Caption className="uppercase">Duyarlılık: girdi ×0,5 – ×1,5</Caption>
        <select
          aria-label="Taranacak girdi"
          value={secili}
          onChange={(e) => setSecili(e.target.value)}
          className="rounded-md border border-border bg-surface px-2 py-1 text-caption text-text-primary"
        >
          {sayisal.map((f) => (
            <option key={f.key} value={f.key}>{f.label}</option>
          ))}
        </select>
      </div>
      {govde}
      <Caption className="mt-1 block text-text-tertiary">Diğer girdiler sabit; her nokta modül motoruyla hesaplanır. Sarı nokta mevcut girdi.</Caption>
    </div>
  );
}
