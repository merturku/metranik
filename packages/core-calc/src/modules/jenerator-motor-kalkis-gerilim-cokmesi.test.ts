import { describe, it, expect } from "vitest";
import { jeneratorMotorKalkisGerilimCokmesi } from "./jenerator-motor-kalkis-gerilim-cokmesi";

const g = { jeneratorGucu_kVA: 250, gecici_reaktans_xd2_pu: 0.15, motorGucu_kW: 55, motorVerimi: 0.93, motorCosfi: 0.88, kalkisAkimOrani: 6, izinVerilenCokme_yuzde: 20 };

describe("Jeneratör motor kalkış gerilim çökmesi", () => {
  it("Sst = 55/(0,93·0,88)·6 = 403,2 kVA; çökme = 0,15·403,2/(250 + 60,5) = %19,5", () => {
    const r = jeneratorMotorKalkisGerilimCokmesi.compute(g);
    const sst = (55 / (0.93 * 0.88)) * 6;
    expect(r.intermediates.kalkis_gorunur_gucu_kVA as number).toBeCloseTo(sst, 8);
    expect(r.value.gerilimCokmesi_yuzde).toBeCloseTo(100 * (0.15 * sst) / (250 + 0.15 * sst), 8);
    expect(r.value.gerilimCokmesi_yuzde).toBeCloseTo(19.5, 1);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("empedans bölücü çapraz kontrol: motor gerilimi = Zm/(Zm+Zg)", () => {
    const r = jeneratorMotorKalkisGerilimCokmesi.compute(g);
    const sst = r.intermediates.kalkis_gorunur_gucu_kVA as number;
    const Zg = 0.15 / 250, Zm = 1 / sst; // U² = 1 (pu tabanında kVA)
    expect(r.intermediates.motor_gerilimi_pu as number).toBeCloseTo(Zm / (Zm + Zg), 10);
  });
  it("sınırlar: sınırda ve uygunsuz", () => {
    expect(jeneratorMotorKalkisGerilimCokmesi.compute({ ...g, izinVerilenCokme_yuzde: 17 }).verdict?.status).toBe("sinirda");
    expect(jeneratorMotorKalkisGerilimCokmesi.compute({ ...g, izinVerilenCokme_yuzde: 10 }).verdict?.status).toBe("uygunsuz");
  });
});
