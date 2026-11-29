import { describe, it, expect } from "vitest";
import { ikiDogrultuluDosemeGrashof } from "./iki-dogrultulu-doseme-grashof";

describe("Grashof yük dağılımı", () => {
  it("kare döşeme 5×5 m, q = 10: qx = qy = 5; Mx = My = q·l²/16 = 15,625", () => {
    const r = ikiDogrultuluDosemeGrashof.compute({ lx_m: 5, ly_m: 5, q_kNm2: 10 });
    expect(r.intermediates.qx_kNm2 as number).toBeCloseTo(5, 9);
    expect(r.value.Mx_kNm).toBeCloseTo(15.625, 9);
    expect(r.intermediates.My_kNm as number).toBeCloseTo(15.625, 9);
  });
  it("4×6 m: qx+qy = q ve Mx/My = (ly/lx)² = 2,25", () => {
    const r = ikiDogrultuluDosemeGrashof.compute({ lx_m: 4, ly_m: 6, q_kNm2: 10 });
    expect((r.intermediates.qx_kNm2 as number) + (r.intermediates.qy_kNm2 as number)).toBeCloseTo(10, 9);
    expect(r.value.Mx_kNm / (r.intermediates.My_kNm as number)).toBeCloseTo(2.25, 9);
    expect(r.value.Mx_kNm).toBeCloseTo((10 * 1296 * 16) / (1552 * 8), 6);
  });
  it("ly/lx > 2 → sınırda; ly < lx Zod ile reddedilir", () => {
    expect(ikiDogrultuluDosemeGrashof.compute({ lx_m: 2, ly_m: 5, q_kNm2: 10 }).verdict?.status).toBe("sinirda");
    expect(ikiDogrultuluDosemeGrashof.inputSchema.safeParse({ lx_m: 5, ly_m: 2, q_kNm2: 10 }).success).toBe(false);
  });
});
