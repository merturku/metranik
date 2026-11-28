"use client";

import { kabloGecirgenEnerjiKorumaKontrolu } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function KabloGecirgenEnerjiKorumaKontroluPage() {
  return (
    <CalcPage
      module={kabloGecirgenEnerjiKorumaKontrolu}
      standardsLabel={"IEC 60364-4-43 §434.5.2"}
      description={"Koruma cihazının geçirgen enerjisini (I²t) kablonun adyabatik termik dayanımıyla (k²S²) karşılaştırır."}
      formula={"I²t ≤ k²S²"}
      engineeringNote={"Geçirgen enerji cihaz üreticisinin I²t eğrisinden beklenen kısa devre akımında okunur. k katsayısı IEC 60364-4-43 Tablo 43A'dan (örn. Cu/PVC 115, Cu/XLPE 143) alınır; yalıtım tipi ve iletken malzemesine göre teyit edin. 5 saniyeden uzun süreler için adyabatik varsayım geçerli değildir."}
      fields={[
        { key: "k", label: "Malzeme Katsayısı k", type: "number", step: 1, min: 1 },
        { key: "kesit_mm2", label: "İletken Kesiti S (mm²)", type: "number", step: 0.5, min: 0.1 },
        { key: "gecirgenEnerji_A2s", label: "Geçirgen Enerji I²t (A²s)", type: "number", step: 1000, min: 0 },
      ]}
      defaults={{ k: 115, kesit_mm2: 2.5, gecirgenEnerji_A2s: 60000 }}
      mainUnit={"A²s"}
      mainValueKey={"kabloDayanimi_A2s"}
      mainDecimals={0}
      intermediateLabels={{
        "kullanim_orani": "Kullanım oranı I²t/k²S²",
        "azami_gecirgen_enerji_A2s": "İzin verilen I²t (A²s)",
        "esdeger_1s_akim_kA": "1 s'lik eşdeğer akım (kA)",
        "minimum_kesit_mm2": "Gerekli en küçük kesit (mm²)",
      }}
    />
  );
}
