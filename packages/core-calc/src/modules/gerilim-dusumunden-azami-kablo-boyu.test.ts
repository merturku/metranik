import { describe, it, expect } from "vitest";
import { gerilimDusumundenAzamiKabloBoyu } from "./gerilim-dusumunden-azami-kablo-boyu";

const g = { fazSayisi: 3, anmaGerilimi_V: 400, yukAkimi_A: 100, direnc_ohm_km: 0.4, reaktans_ohm_km: 0.08, gucFaktoru: 0.9, izinVerilenDusum_yuzde: 3 };

describe("Gerilim düşümünden azami kablo boyu", () => {
  it("3 faz 400 V, 100 A, 3 %: L = 12/(√3·100·(0,36+0,08·sinφ)) ≈ 175,4 m", () => {
    const r = gerilimDusumundenAzamiKabloBoyu.compute(g);
    const z = 0.4 * 0.9 + 0.08 * Math.sqrt(1 - 0.81);
    expect(r.value.azamiKabloBoyu_m).toBeCloseTo((12 / (Math.sqrt(3) * 100 * z)) * 1000, 6);
    expect(r.value.azamiKabloBoyu_m).toBeCloseTo(175.4, 0);
  });
  it("bu boyda ileri hesap gerilim düşümü tam %3 verir", () => {
    const L = gerilimDusumundenAzamiKabloBoyu.compute(g).value.azamiKabloBoyu_m / 1000;
    const dU = Math.sqrt(3) * 100 * L * (0.4 * 0.9 + 0.08 * Math.sqrt(1 - 0.81));
    expect(dU / 400 * 100).toBeCloseTo(3, 8);
  });
  it("tek fazda k = 2; faz sayısı 2 reddedilir", () => {
    expect(gerilimDusumundenAzamiKabloBoyu.compute({ ...g, fazSayisi: 1, anmaGerilimi_V: 230 }).intermediates.k_carpani).toBe(2);
    expect(gerilimDusumundenAzamiKabloBoyu.inputSchema.safeParse({ ...g, fazSayisi: 2 }).success).toBe(false);
  });
});
