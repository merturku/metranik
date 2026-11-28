"use client";

import { rcdKacakAkimSecimi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function RcdKacakAkimSecimiPage() {
  return (
    <CalcPage
      module={rcdKacakAkimSecimi}
      standardsLabel={"IEC 60364-4-41 / IEC 61008-1"}
      description={"Devredeki toplam doğal kaçak akıma göre RCD anma farkı akımını (IΔn) seçer ve izin verilen azami topraklama direncini verir."}
      formula={"IΔn ≥ ΣIkaçak / k  (k ≈ 0,3);  Ra ≤ UL / IΔn"}
      engineeringNote={"IEC 61008-1'e göre RCD 0,5·IΔn'de açmamalıdır; tasarımda istenmeyen açmayı önlemek için doğal kaçak akımın IΔn'nin %30'unu geçmemesi pratik kuraldır (oranı girdiden değiştirebilirsiniz). Cihaz kaçak akımları üretici verisinden alınır. Can koruması için 30 mA ek koruma ayrıca gerekebilir; yerel yönetmelikten teyit edin."}
      fields={[
        { key: "toplamKacakAkim_mA", label: "Toplam Doğal Kaçak Akım (mA)", type: "number", step: 1, min: 0 },
        { key: "temasGerilimiSiniri_V", label: "İzin Verilen Dokunma Gerilimi UL (V)", type: "number", step: 1, min: 1 },
        { key: "kacakAkimOrani", label: "Kaçak Akım / IΔn Oranı", type: "number", step: 0.05, min: 0.1 },
      ]}
      defaults={{ toplamKacakAkim_mA: 40, temasGerilimiSiniri_V: 50, kacakAkimOrani: 0.3 }}
      mainUnit={"mA"}
      mainValueKey={"secilenIdn_mA"}
      mainDecimals={0}
      intermediateLabels={{
        gerekli_min_IDn_mA: "Gerekli en küçük IΔn (mA)",
        kacak_akim_IDn_orani: "Kaçak akım / IΔn",
        Ra_maks_ohm: "Azami Ra (Ω)",
      }}
    />
  );
}
