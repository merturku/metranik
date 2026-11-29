"use client";

import { betonKaymaSurtunmesiAci } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function BetonKaymaSurtunmesiAciPage() {
  return (
    <CalcPage
      module={betonKaymaSurtunmesiAci}
      standardsLabel={"ACI 318-19 §22.9"}
      description={"Beton arayüzünde (soğuk derz, konsol, prefabrik birleşim) kayma donatısının aktardığı kesme kuvveti kapasitesini ve gerekli donatıyı hesaplar."}
      formula={"Vn = μ·Avf·fy ≤ min(0,2fc·Ac; (3,3+0,08fc)·Ac; 11·Ac);  φVn, φ = 0,75"}
      engineeringNote={"μ (normal ağırlıklı beton): monolitik 1,4; pürüzlendirilmiş 1,0; pürüzsüz 0,6; çeliğe ankrajlı 0,7 (ACI Tablo 22.9.4.2). Donatı arayüzü dik kesmeli ve yeterince ankrajlı olmalıdır; TS 500 karşılığı için teyit edin."}
      fields={[
        { key: "fc_MPa", label: "Beton Dayanımı fc (MPa)", type: "number", step: 5, min: 15 },
        { key: "fy_MPa", label: "Donatı Akma Dayanımı fy (MPa)", type: "number", step: 10, min: 100 },
        { key: "avf_mm2", label: "Arayüzü Kesen Donatı Alanı Avf (mm²)", type: "number", step: 50, min: 1 },
        { key: "ac_mm2", label: "Kayma Düzlemi Alanı Ac (mm²)", type: "number", step: 5000, min: 1 },
        { key: "arayuzTipi", label: "Arayüz Tipi", type: "select", options: [{ value: "monolitik", label: "Monolitik beton" }, { value: "puruzlu", label: "Kasıtlı pürüzlendirilmiş (~6 mm)" }, { value: "puruzsuz", label: "Pürüzsüz" }, { value: "celik", label: "Çeliğe ankrajlı" }] },
        { key: "vu_kN", label: "Tasarım Kesme Kuvveti Vu (kN)", type: "number", step: 10, min: 0.1 },
      ]}
      defaults={{ fc_MPa: 30, fy_MPa: 420, avf_mm2: 1200, ac_mm2: 200000, arayuzTipi: "puruzlu", vu_kN: 300 }}
      mainUnit={"kN"}
      mainValueKey={"tasarimKapasitesi_kN"}
      mainDecimals={1}
      intermediateLabels={{
        "mu": "Sürtünme katsayısı μ",
        "Vn_ham_kN": "μ·Avf·fy (kN)",
        "Vn_ustSinir_kN": "Üst sınır (kN)",
        "sinirBelirleyici": "Üst sınır belirleyici",
        "Avf_gerekli_mm2": "Gerekli Avf (mm²)",
        "talepKapasiteOrani": "Talep / kapasite",
      }}
    />
  );
}
