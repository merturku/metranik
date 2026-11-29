import { describe, it, expect } from "vitest";
import { baraMesnetAraligiKisaDevre } from "./bara-mesnet-araligi-kisa-devre";

const g = { darbeAkimi_kA: 50, fazMerkezAraligi_m: 0.1, mukavemetMomenti_cm3: 4.1667, akmaDayanimi_MPa: 200, plastikKatsayi_q: 1, mesnetTipi: "surekli" as const, mevcutAralik_m: 1 };

describe("Bara mesnet aralığı", () => {
  it("f' = 0,75·2e-7·(50e3)²/0,1 = 3750 N/m; sürekli L = 1,633 m", () => {
    const r = baraMesnetAraligiKisaDevre.compute(g);
    expect(r.intermediates.cizgiselKuvvet_Nm as number).toBeCloseTo(3750, 6);
    expect(r.value.azamiAralik_m).toBeCloseTo(1.633, 3);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("basit mesnet L = 1,333 m; azami aralıkta gerilme = izin gerilme", () => {
    const r = baraMesnetAraligiKisaDevre.compute({ ...g, mesnetTipi: "basit" });
    expect(r.value.azamiAralik_m).toBeCloseTo(1.3333, 3);
    const e = baraMesnetAraligiKisaDevre.compute({ ...g, mesnetTipi: "basit", mevcutAralik_m: r.value.azamiAralik_m });
    expect(e.intermediates.mevcutGerilme_MPa as number).toBeCloseTo(200, 6);
  });
  it("aralık 2 m → uygunsuz, 1,5 m → sınırda", () => {
    expect(baraMesnetAraligiKisaDevre.compute({ ...g, mevcutAralik_m: 2 }).verdict?.status).toBe("uygunsuz");
    expect(baraMesnetAraligiKisaDevre.compute({ ...g, mevcutAralik_m: 1.5 }).verdict?.status).toBe("sinirda");
  });
});
