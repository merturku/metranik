import { describe, it, expect } from "vitest";
import { makineTemeliDogalFrekans } from "./makine-temeli-dogal-frekans";

const g = { kayma_modulu_MPa: 40, poisson: 0.3, temelAlani_m2: Math.PI * 1.5 * 1.5, toplamKutle_ton: 20, isletmeDevri_dev_dk: 1500 };

describe("Makine temeli doğal frekansı", () => {
  it("r0 = 1,5 m; Kz = 4·40000·1,5/0,7 = 342 857 kN/m; fn = √(Kz/20)/2π ≈ 20,84 Hz", () => {
    const r = makineTemeliDogalFrekans.compute(g);
    expect(r.intermediates.esdeger_yaricap_m as number).toBeCloseTo(1.5, 10);
    expect(r.intermediates.duseyRijitlik_kN_m as number).toBeCloseTo(342857.14, 1);
    expect(r.value.dogalFrekans_Hz).toBeCloseTo(Math.sqrt(342857.14 / 20) / (2 * Math.PI), 6);
    expect(r.value.dogalFrekans_Hz).toBeCloseTo(20.84, 1);
  });
  it("25 Hz işletme (1500 dev/dk): oran 1,2 → rezonans bölgesi, uygunsuz", () => {
    expect(makineTemeliDogalFrekans.compute(g).verdict?.status).toBe("uygunsuz");
  });
  it("3000 dev/dk → oran ≈ 2,4 uygun; 1000 dev/dk (0,8) uygunsuz; 600 dev/dk (0,48) uygun; 800 dev/dk (0,64) sınırda", () => {
    expect(makineTemeliDogalFrekans.compute({ ...g, isletmeDevri_dev_dk: 3000 }).verdict?.status).toBe("uygun");
    expect(makineTemeliDogalFrekans.compute({ ...g, isletmeDevri_dev_dk: 1000 }).verdict?.status).toBe("uygunsuz");
    expect(makineTemeliDogalFrekans.compute({ ...g, isletmeDevri_dev_dk: 600 }).verdict?.status).toBe("uygun");
    expect(makineTemeliDogalFrekans.compute({ ...g, isletmeDevri_dev_dk: 800 }).verdict?.status).toBe("sinirda");
  });
  it("kütle 4 katına çıkınca fn yarıya iner", () => {
    const a = makineTemeliDogalFrekans.compute(g).value.dogalFrekans_Hz;
    expect(makineTemeliDogalFrekans.compute({ ...g, toplamKutle_ton: 80 }).value.dogalFrekans_Hz).toBeCloseTo(a / 2, 8);
  });
});
