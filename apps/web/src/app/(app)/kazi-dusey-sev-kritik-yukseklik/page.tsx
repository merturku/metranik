"use client";

import { kaziDuseySevKritikYukseklik } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function KaziDuseySevKritikYukseklikPage() {
  return (
    <CalcPage
      module={kaziDuseySevKritikYukseklik}
      standardsLabel={"Terzaghi / Rankine"}
      description={"Kohezyonlu zeminde desteksiz dik kazının kritik ve güvenli yüksekliğini ve çekme çatlağı derinliğini hesaplar."}
      formula={"Hc = (4c/γ)·tan(45° + φ/2);  Hg = Hc/FS;  zc = (2c/γ)·tan(45° + φ/2)"}
      engineeringNote={"Kuru, homojen zemin, sürşarjsız ve su tablasız durum varsayılır; yağış, yüzey suyu ve zamanla kohezyon kaybı güvenli tarafta kalmak için FS ile karşılanır. Drenajsız kil için c = cu, φ = 0 alın. İSG mevzuatı (kazı derinliği sınırları) ve iksa projesi ayrıca geçerlidir; bu modül ön kontroldür."}
      fields={[
        { key: "kohezyon_kPa", label: "Kohezyon c (kPa)", type: "number", step: 5, min: 0 },
        { key: "icsurtunmeAcisi_derece", label: "İçsel Sürtünme Açısı φ (°)", type: "number", step: 1, min: 0 },
        { key: "birimHacimAgirlik_kN_m3", label: "Birim Hacim Ağırlık γ (kN/m³)", type: "number", step: 1, min: 1 },
        { key: "guvenlikKatsayisi", label: "Güvenlik Katsayısı FS", type: "number", step: 0.1, min: 1 },
        { key: "planlananKaziDerinligi_m", label: "Planlanan Kazı Derinliği (m)", type: "number", step: 0.5, min: 0 },
      ]}
      defaults={{ kohezyon_kPa: 25, icsurtunmeAcisi_derece: 0, birimHacimAgirlik_kN_m3: 18, guvenlikKatsayisi: 1.5, planlananKaziDerinligi_m: 3 }}
      mainUnit={"m"}
      mainValueKey={"kritikYukseklik_m"}
      mainDecimals={2}
      intermediateLabels={{
        "guvenli_yukseklik_m": "Güvenli yükseklik (m)",
        "cekme_catlagi_derinligi_m": "Çekme çatlağı derinliği (m)",
        "fiili_guvenlik_katsayisi": "Fiili güvenlik katsayısı",
      }}
    />
  );
}
