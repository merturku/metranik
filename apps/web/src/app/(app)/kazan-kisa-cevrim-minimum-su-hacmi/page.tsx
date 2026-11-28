"use client";

import { kazanKisaCevrimMinimumSuHacmi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function KazanKisaCevrimMinimumSuHacmiPage() {
  return (
    <CalcPage
      module={kazanKisaCevrimMinimumSuHacmi}
      standardsLabel={"Enerji dengesi; EN 12828"}
      description={"Kazanın en düşük gücünde yük düşükken sık aç-kapa (kısa çevrim) yapmaması için gereken minimum sistem su hacmini hesaplar."}
      formula={"V = (Qmin − Qyük)·t_on/(ρ·cp·ΔTband)"}
      engineeringNote={"t_on, üretici veya kazan kontrol cihazının önerdiği minimum yanma süresidir; sıcaklık bandı kazan termostat/histerezis aralığıdır. Modülasyon aralığı geniş (1:5–1:10) kazanlar bu hacme daha az ihtiyaç duyar. Hacim yetersizse denge kabı eklenebilir (Denge Kabı Hacmi modülü)."}
      fields={[
        { key: "kazanMinGucu_kW", label: "Kazan Minimum Gücü (kW)", type: "number", step: 5, min: 0.1 },
        { key: "anlikYuk_kW", label: "Anlık Bina Yükü (kW)", type: "number", step: 5, min: 0 },
        { key: "minYanmaSuresi_dk", label: "Minimum Yanma Süresi (dk)", type: "number", step: 1, min: 0.5 },
        { key: "sicaklikBandi_K", label: "İzin Verilen Sıcaklık Bandı (K)", type: "number", step: 1, min: 1 },
        { key: "mevcutSuHacmi_L", label: "Mevcut Sistem Su Hacmi (L)", type: "number", step: 50, min: 0 },
      ]}
      defaults={{ kazanMinGucu_kW: 30, anlikYuk_kW: 10, minYanmaSuresi_dk: 5, sicaklikBandi_K: 10, mevcutSuHacmi_L: 100 }}
      mainUnit={"L"}
      mainValueKey={"gerekliSuHacmi_L"}
      mainDecimals={0}
      intermediateLabels={{
        "fazla_guc_kW": "Fazla güç (kW)",
        "ek_enerji_kJ": "Ek enerji (kJ)",
        "mevcut_hacim_L": "Mevcut hacim (L)",
        "eksik_hacim_L": "Eksik hacim (L)",
      }}
    />
  );
}
