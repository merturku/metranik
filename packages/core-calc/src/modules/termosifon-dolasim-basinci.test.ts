import { describe, it, expect } from "vitest";
import { termosifonDolasimBasinci } from "./termosifon-dolasim-basinci";

describe("Termosifon sirkülasyon basıncı", () => {
  it("yoğunluk tablo değerleriyle uyumlu (20 °C 998,2; 80 °C 971,8)", () => {
    const r = termosifonDolasimBasinci.compute({ tgidis_C: 80, tdonus_C: 20, yukseklik_m: 1 });
    expect(r.intermediates.rho_gidis_kgm3 as number).toBeCloseTo(971.8, 0);
    expect(r.intermediates.rho_donus_kgm3 as number).toBeCloseTo(998.2, 0);
  });
  it("80/60 °C, h = 5 m ≈ 558 Pa (983,20 − 971,82 kg/m³)", () => {
    const r = termosifonDolasimBasinci.compute({ tgidis_C: 80, tdonus_C: 60, yukseklik_m: 5 });
    expect(Math.abs(r.value.dp_Pa - 558)).toBeLessThan(6);
  });
  it("basınç yükseklikle doğrusal", () => {
    const a = termosifonDolasimBasinci.compute({ tgidis_C: 80, tdonus_C: 60, yukseklik_m: 2 });
    const b = termosifonDolasimBasinci.compute({ tgidis_C: 80, tdonus_C: 60, yukseklik_m: 6 });
    expect(b.value.dp_Pa / a.value.dp_Pa).toBeCloseTo(3, 9);
  });
  it("gidiş ≤ dönüş reddedilir", () => {
    expect(termosifonDolasimBasinci.inputSchema.safeParse({ tgidis_C: 50, tdonus_C: 60, yukseklik_m: 3 }).success).toBe(false);
  });
});
