import { describe, it, expect } from "vitest";
import { basincliKumFiltresiBoyutlandirma } from "./basincli-kum-filtresi-boyutlandirma";

const g = { debi_m3_h: 60, filtreHizi_m_h: 20, filtreSayisi: 2, azamiHiz_m_h: 40 };

describe("Kum filtresi", () => {
  it("A = 3 m², filtre başına 1,5 m², D = √(6/π) = 1,382 m; yedekte hız 40", () => {
    const r = basincliKumFiltresiBoyutlandirma.compute(g);
    expect(r.intermediates.toplam_alan_m2 as number).toBeCloseTo(3, 10);
    expect(r.value.filtreCapi_m).toBeCloseTo(Math.sqrt(6 / Math.PI), 10);
    expect(r.intermediates.bir_filtre_devre_disi_hiz_m_h as number).toBeCloseTo(40, 8);
    expect(r.verdict?.status).toBe("uygun");
  });
  it("sınırı aşan yedek hız → uygunsuz; tek filtrede hız = filtre hızı", () => {
    expect(basincliKumFiltresiBoyutlandirma.compute({ ...g, azamiHiz_m_h: 35 }).verdict?.status).toBe("uygunsuz");
    expect(basincliKumFiltresiBoyutlandirma.compute({ ...g, filtreSayisi: 1 }).intermediates.bir_filtre_devre_disi_hiz_m_h).toBe(20);
  });
});
