import { describe, it, expect } from "vitest";
import { evEgikYuzeyGunesIsinimi } from "./ev-egik-yuzey-gunes-isinimi";

const g = { dogrudanNormalIsinim_Wm2: 800, yayiliYatayIsinim_Wm2: 100, gunesYuksekligi_deg: 45, gunesAzimutu_deg: 0, yuzeyEgimi_deg: 30, yuzeyAzimutu_deg: 0, yerAlbedosu: 0.2 };

describe("Eğik yüzey güneş ışınımı", () => {
  it("45° yükseklik, 30° eğim, güney: cosθ = 0,96593; Gt ≈ 874,96 W/m²", () => {
    const r = evEgikYuzeyGunesIsinimi.compute(g);
    expect(r.intermediates.cosGelisAcisi as number).toBeCloseTo(0.9659258, 6);
    expect(r.value.egikYuzeyIsinimi_Wm2).toBeCloseTo(874.96, 1);
  });
  it("yatay yüzeyde (β = 0) Gt = yatay toplam ışınım", () => {
    const r = evEgikYuzeyGunesIsinimi.compute({ ...g, yuzeyEgimi_deg: 0 });
    expect(r.value.egikYuzeyIsinimi_Wm2).toBeCloseTo(800 * Math.sin(Math.PI / 4) + 100, 9);
  });
  it("güneş yüzeyin arkasındayken doğrudan bileşen 0", () => {
    const r = evEgikYuzeyGunesIsinimi.compute({ ...g, yuzeyEgimi_deg: 90, yuzeyAzimutu_deg: 180 });
    expect(r.intermediates.dogrudanBilesen_Wm2).toBe(0);
  });
});
