import { describe, it, expect } from "vitest";
import { evGunUzunluguGunesSuresi } from "./ev-gun-uzunlugu-gunes-suresi";

describe("Gün uzunluğu", () => {
  it("41° enlem, 21 Haziran (n = 172) ≈ 14,95 saat", () => {
    const r = evGunUzunluguGunesSuresi.compute({ enlem_derece: 41, yilinGunu: 172 });
    expect(r.value.gunUzunlugu_saat).toBeCloseTo(14.95, 1);
    expect(r.intermediates.deklinasyon_derece as number).toBeCloseTo(23.45, 1);
  });
  it("ekvatorda 12 saat; kutup gündüzü/gecesi sınırları", () => {
    expect(evGunUzunluguGunesSuresi.compute({ enlem_derece: 0, yilinGunu: 100 }).value.gunUzunlugu_saat).toBeCloseTo(12, 9);
    expect(evGunUzunluguGunesSuresi.compute({ enlem_derece: 80, yilinGunu: 172 }).value.gunUzunlugu_saat).toBe(24);
    expect(evGunUzunluguGunesSuresi.compute({ enlem_derece: 80, yilinGunu: 355 }).value.gunUzunlugu_saat).toBe(0);
  });
  it("kış ve yaz gün uzunlukları 24 saate tamamlanır (simetri)", () => {
    const y = evGunUzunluguGunesSuresi.compute({ enlem_derece: 40, yilinGunu: 172 }).value.gunUzunlugu_saat;
    const k = evGunUzunluguGunesSuresi.compute({ enlem_derece: -40, yilinGunu: 172 }).value.gunUzunlugu_saat;
    expect(y + k).toBeCloseTo(24, 9);
  });
});
