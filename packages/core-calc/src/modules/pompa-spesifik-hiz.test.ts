import { describe, it, expect } from "vitest";
import { pompaSpesifikHiz } from "./pompa-spesifik-hiz";

describe("Pompa özgül hızı", () => {
  it("1450 dev/dk, 0,05 m³/s, 30 m: Ns_SI = 1450·√0,05/30^0,75", () => {
    const r = pompaSpesifikHiz.compute({ devir_rpm: 1450, debi_m3s: 0.05, head_m: 30 });
    expect(r.value.Ns_SI).toBeCloseTo((1450 * Math.sqrt(0.05)) / Math.pow(30, 0.75), 9);
    expect(r.value.Ns_SI).toBeCloseTo(25.3, 1);
  });
  it("ABD/SI oranı ≈ 51,65 ve düşük Ns radyal çark", () => {
    const r = pompaSpesifikHiz.compute({ devir_rpm: 1450, debi_m3s: 0.05, head_m: 30 });
    expect((r.intermediates.Ns_US as number) / r.value.Ns_SI).toBeCloseTo(51.65, 1);
    expect(r.intermediates.cark_tipi).toBe("Radyal (santrifüj)");
  });
  it("çok yüksek debi/düşük basma yüksekliği eksenel çark", () => {
    const r = pompaSpesifikHiz.compute({ devir_rpm: 1450, debi_m3s: 2, head_m: 4 });
    expect(r.intermediates.cark_tipi).toBe("Eksenel (pervane tipi)");
  });
});
