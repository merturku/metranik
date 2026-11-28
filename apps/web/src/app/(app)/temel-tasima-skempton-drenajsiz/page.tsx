"use client";

import { temelTasimaSkemptonDrenajsiz } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function TemelTasimaSkemptonDrenajsizPage() {
  return (
    <CalcPage
      module={temelTasimaSkemptonDrenajsiz}
      standardsLabel={"Skempton (1951), φ = 0"}
      description={"Killi zeminde drenajsız kayma dayanımından (cu) Skempton Nc katsayısıyla net/brüt taşıma gücünü ve izin verilen net basıncı hesaplar."}
      formula={"Nc = 5(1+0,2B/L)(1+0,2D/B) (D/B ≤ 2,5);  qnet = cu·Nc;  qizin = qnet/FS"}
      engineeringNote={"Kısa vadeli (drenajsız, φ = 0) durum içindir; uzun vadeli drenajlı kontrol (c', φ') ayrıca gerekir. D/B > 2,5 için Nc = 7,5(1+0,2B/L) alınır. Net uygulanan basınç, temel yükünden temel seviyesindeki zemin ağırlığı (γD) düşülerek karşılaştırılır. Meyerhof modülü c-φ zemin içindir."}
      fields={[
        { key: "cu_kPa", label: "Drenajsız Kayma Dayanımı cu (kPa)", type: "number", step: 5, min: 1 },
        { key: "B_m", label: "Temel Genişliği B (m)", type: "number", step: 0.5, min: 0.1 },
        { key: "L_m", label: "Temel Uzunluğu L (m, L ≥ B)", type: "number", step: 0.5, min: 0.1 },
        { key: "D_m", label: "Gömülme Derinliği D (m)", type: "number", step: 0.5, min: 0 },
        { key: "birimHacimAgirlik_kN_m3", label: "Zemin Birim Hacim Ağırlığı γ (kN/m³)", type: "number", step: 1, min: 0 },
        { key: "guvenlikKatsayisi", label: "Güvenlik Katsayısı FS", type: "number", step: 0.5, min: 1 },
        { key: "uygulananBasinc_kPa", label: "Uygulanan Brüt Basınç (kPa)", type: "number", step: 10, min: 0 },
      ]}
      defaults={{ cu_kPa: 50, B_m: 2, L_m: 2, D_m: 1, birimHacimAgirlik_kN_m3: 18, guvenlikKatsayisi: 3, uygulananBasinc_kPa: 100 }}
      mainUnit={"kPa"}
      mainValueKey={"izinVerilenNetBasinc_kPa"}
      mainDecimals={1}
      intermediateLabels={{
        "Nc": "Taşıma gücü katsayısı Nc",
        "net_taşıma_gücü_kPa": "Net taşıma gücü (kPa)",
        "brut_taşıma_gücü_kPa": "Brüt taşıma gücü (kPa)",
        "kullanim_orani": "Kullanım oranı",
      }}
    />
  );
}
