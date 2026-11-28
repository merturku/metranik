import { describe, it, expect } from "vitest";
import { kolonBreslerBiaksiyelYuk } from "./kolon-bresler-biaksiyel-yuk";

const g = { Pnx_kN: 2000, Pny_kN: 1500, P0_kN: 4000, Pu_kN: 700, phi: 0.65 };

describe("Bresler biaksiyel", () => {
  it("1/Pn = 1/2000 + 1/1500 − 1/4000 → Pn = 1090,9 kN", () => {
    const r = kolonBreslerBiaksiyelYuk.compute(g);
    expect(r.value.Pn_kN).toBeCloseTo(1 / (1 / 2000 + 1 / 1500 - 1 / 4000), 8);
    expect(r.value.Pn_kN).toBeCloseTo(1090.9, 1);
    expect(r.intermediates.tasarim_kapasitesi_kN as number).toBeCloseTo(0.65 * 1090.909, 1);
    expect(r.verdict?.status).toBe("sinirda"); // 700/709,1 = 0,987
  });
  it("tek eksen sınırı: Pny = P0 → Pn = Pnx", () => {
    expect(kolonBreslerBiaksiyelYuk.compute({ ...g, Pny_kN: 4000 }).value.Pn_kN).toBeCloseTo(2000, 8);
  });
  it("aşırı yük → uygunsuz; Pn < 0,1P0 → geçerlilik uyarısı; tutarsız girdi", () => {
    expect(kolonBreslerBiaksiyelYuk.compute({ ...g, Pu_kN: 900 }).verdict?.status).toBe("uygunsuz");
    expect(kolonBreslerBiaksiyelYuk.compute({ ...g, Pnx_kN: 300, Pny_kN: 300 }).intermediates.yontem_gecerli).toBe("hayır (Pn < 0,1·P0)");
    expect(kolonBreslerBiaksiyelYuk.compute({ ...g, Pnx_kN: 9000, Pny_kN: 9000 }).verdict?.status).toBe("uygunsuz");
  });
});
