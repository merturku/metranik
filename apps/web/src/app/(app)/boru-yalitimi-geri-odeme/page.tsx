"use client";

import { boruYalitimiGeriOdeme } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function BoruYalitimiGeriOdemePage() {
  return (
    <CalcPage
      module={boruYalitimiGeriOdeme}
      standardsLabel={"EN ISO 12241 (ısı kaybı yöntemi)"}
      description={"Çıplak ve yalıtımlı boru ısı kaybı farkından yıllık yakıt tasarrufunu ve yalıtım yatırımının basit geri ödeme süresini hesaplar."}
      formula={"q = ΔT/R;  R(çıplak) = 1/(hπD1);  R(yalıtımlı) = ln(D2/D1)/(2πλ) + 1/(hπD2)"}
      engineeringNote={"Boru et direnci ve ışınım ayrı modellenmez (h birleşik katsayı). Basit geri ödemedir; iskonto ve yakıt fiyat artışı yoktur. Fiyatlar kullanıcı girdisidir."}
      fields={[
        { key: "boruDisCapi_mm", label: "Boru Dış Çapı (mm)", type: "number", step: 5, min: 1 },
        { key: "yalitimKalinligi_mm", label: "Yalıtım Kalınlığı (mm)", type: "number", step: 5, min: 1 },
        { key: "yalitimLambda_WmK", label: "Yalıtım λ (W/mK)", type: "number", step: 0.005, min: 0.01 },
        { key: "yuzeyTasinimKatsayisi_Wm2K", label: "Yüzey Taşınım Katsayısı h (W/m²K)", type: "number", step: 1, min: 1 },
        { key: "akiskanSicakligi_C", label: "Akışkan Sıcaklığı (°C)", type: "number", step: 5, min: -50 },
        { key: "ortamSicakligi_C", label: "Ortam Sıcaklığı (°C)", type: "number", step: 1, min: -50 },
        { key: "boruUzunlugu_m", label: "Boru Uzunluğu (m)", type: "number", step: 10, min: 1 },
        { key: "yillikSaat_h", label: "Yıllık Çalışma (h)", type: "number", step: 100, min: 1 },
        { key: "yakitBirimFiyati_TLkWh", label: "Yakıt Fiyatı (₺/kWh)", type: "number", step: 0.1, min: 0 },
        { key: "kazanVerimi", label: "Kazan Verimi", type: "number", step: 0.05, min: 0.1 },
        { key: "yalitimYatirimi_TLm", label: "Yalıtım Yatırımı (₺/m)", type: "number", step: 50, min: 0 },
      ]}
      defaults={{ boruDisCapi_mm: 60.3, yalitimKalinligi_mm: 30, yalitimLambda_WmK: 0.04, yuzeyTasinimKatsayisi_Wm2K: 10, akiskanSicakligi_C: 80, ortamSicakligi_C: 20, boruUzunlugu_m: 100, yillikSaat_h: 5000, yakitBirimFiyati_TLkWh: 1.5, kazanVerimi: 0.9, yalitimYatirimi_TLm: 600 }}
      mainUnit={"yıl"}
      mainValueKey={"geriOdemeSuresi_yil"}
      mainDecimals={2}
      intermediateLabels={{
        "ciplakKayip_Wm": "Çıplak kayıp (W/m)",
        "yalitimliKayip_Wm": "Yalıtımlı kayıp (W/m)",
        "azalanKayip_Wm": "Azalan kayıp (W/m)",
        "yillikEnerjiTasarrufu_kWh": "Yıllık enerji tasarrufu (kWh)",
        "yillikParaTasarrufu_TL": "Yıllık tasarruf (₺)",
        "yatirim_TL": "Yatırım (₺)",
      }}
    />
  );
}
