import { describe, it, expect } from "vitest";
import { akisCalistir, akisVarsayilanlari } from "./akis";
import { gesDiziAkisi as akis } from "./ges-dizi";

type S = { sonuc: { value: Record<string, number | null>; intermediates: Record<string, number> } };

describe("GES dizi akışı", () => {
  it("varsayılanlarla zincir elle hesapla uyuşur", () => {
    const s = akisCalistir(akis, akisVarsayilanlari(akis));
    expect(s.every((x) => x.durum === "tamam")).toBe(true);
    const v = (i: number) => (s[i] as unknown as S).sonuc;
    // Voc(−10 °C) = 49,5·(1 + (−0,27/100)(−35)) = 54,17775 → ⌊1000/54,178⌋ = 18
    expect(v(0).intermediates.panel_voc_en_dusuk_sicaklikta_V).toBeCloseTo(54.17775, 5);
    expect(v(0).value.maksPanelSayisi).toBe(18);
    // ΔV = 2·0,0225·40·13/6 = 3,9 V; sistem gerilimi 18·41,5 = 747 V → %0,522
    expect(v(1).value.gerilimDusumu_V).toBeCloseTo(3.9, 6);
    expect(v(1).intermediates.gerilim_dusumu_yuzde).toBeCloseTo((3.9 / 747) * 100, 6);
    // Ters akım (3−1)·13,9 = 27,8 A > 25 A → sigorta gerekli; 1,5·13,9 = 20,85 → 25 A
    expect(v(2).intermediates.korumaGerekli).toBe("evet");
    expect(v(2).value.sigortaAnma_A).toBe(25);
    // 18·3·550 = 29,7 kWp; 29,7/1,2 = 24,75 → 25 kW
    expect(v(3).value.invertorGucu_kW).toBe(25);
    expect(v(3).intermediates.gercek_dc_ac_orani).toBeCloseTo(29.7 / 25, 6);
  });
  it("Vmp ≥ Voc girilirse ilk adım hata verir, sonrası bekler", () => {
    const d = akisVarsayilanlari(akis);
    d["dizi"] = { ...d["dizi"], panelVmp_V: 60 };
    const s = akisCalistir(akis, d);
    expect(s[0]?.durum).toBe("hata");
    expect(s.slice(1).every((x) => x.durum === "bekliyor")).toBe(true);
  });
});
