import { describe, it, expect } from "vitest";
import { evRuzgarDogalHavalandirma as m } from "./ev-ruzgar-dogal-havalandirma";

describe("Rüzgârla doğal havalandırma", () => {
  it("3 m/s, 1 m² + 1 m² dik: Aeff = 0,7071, Q = 0,55·0,7071·3 = 1,1667 m³/s, 100 m³'te ≈ 42 ACH", () => {
    const r = m.compute({ ruzgar_ms: 3, acik1_m2: 1, acik2_m2: 1, yon: "dik", hacim_m3: 100 });
    expect(r.intermediates.A_etkin_m2 as number).toBeCloseTo(Math.SQRT1_2, 9);
    expect(r.value.Q_m3s).toBeCloseTo(1.1667, 3);
    expect(r.intermediates.hava_degisim_ACH as number).toBeCloseTo(42.0, 1);
  });
  it("eşit olmayan açıklıkta etkin alan küçük açıklıktan küçük", () => {
    const r = m.compute({ ruzgar_ms: 2, acik1_m2: 0.5, acik2_m2: 2, yon: "capraz", hacim_m3: 60 });
    expect(r.intermediates.A_etkin_m2 as number).toBeLessThan(0.5);
    expect(r.intermediates.Cv).toBe(0.3);
  });
  it("debi rüzgâr hızıyla doğrusal", () => {
    const a = m.compute({ ruzgar_ms: 1, acik1_m2: 1, acik2_m2: 1, yon: "dik", hacim_m3: 50 });
    const b = m.compute({ ruzgar_ms: 4, acik1_m2: 1, acik2_m2: 1, yon: "dik", hacim_m3: 50 });
    expect(b.value.Q_m3s / a.value.Q_m3s).toBeCloseTo(4, 9);
  });
});
