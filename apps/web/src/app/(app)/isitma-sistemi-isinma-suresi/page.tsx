"use client";

import { isitmaSistemiIsinmaSuresi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function IsitmaSistemiIsinmaSuresiPage() {
  return (
    <CalcPage
      module={isitmaSistemiIsinmaSuresi}
      standardsLabel={"Enerji dengesi"}
      description={"Hidronik ısıtma sisteminin (su + radyatör/boru çeliği) soğuk başlangıçtan hedef sıcaklığa ısınma süresini hesaplar."}
      formula={"t = (V·ρ·cp + m_çelik·c_çelik)·ΔT / (P_kazan − P_kayıp)"}
      engineeringNote={"Doğrusal ısınma ve sabit ortalama kayıp varsayılır; gerçekte kayıplar sıcaklıkla artar, süre biraz uzar. Kazan gücü ortalama kayıpları karşılamıyorsa hedefe ulaşılamaz. Su hacmi için Hidronik Sistem Su Hacmi modülünü kullanabilirsiniz."}
      fields={[
        { key: "suHacmi_L", label: "Sistem Su Hacmi (L)", type: "number", step: 10, min: 1 },
        { key: "celikKutlesi_kg", label: "Çelik Kütlesi: Radyatör + Boru (kg)", type: "number", step: 10, min: 0 },
        { key: "baslangicSicakligi_C", label: "Başlangıç Sıcaklığı (°C)", type: "number", step: 1, min: -10 },
        { key: "hedefSicaklik_C", label: "Hedef Su Sıcaklığı (°C)", type: "number", step: 1, min: 0 },
        { key: "kazanGucu_kW", label: "Kazan Gücü (kW)", type: "number", step: 1, min: 0.1 },
        { key: "ortalamaKayip_kW", label: "Isınma Sırasında Ortalama Kayıp (kW)", type: "number", step: 1, min: 0 },
      ]}
      defaults={{ suHacmi_L: 500, celikKutlesi_kg: 300, baslangicSicakligi_C: 20, hedefSicaklik_C: 80, kazanGucu_kW: 40, ortalamaKayip_kW: 10 }}
      mainUnit={"dk"}
      mainValueKey={"sure_dk"}
      mainDecimals={1}
      intermediateLabels={{
        "isilKapasite_kJK": "Toplam ısıl kapasite (kJ/K)",
        "gerekliEnerji_kWh": "Gerekli enerji (kWh)",
        "netGuc_kW": "Net ısıtma gücü (kW)",
        "sure_saat": "Süre (saat)",
      }}
    />
  );
}
