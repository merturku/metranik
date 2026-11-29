"use client";

import { evIsitilmayanMahalSicakligi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvIsitilmayanMahalSicakligiPage() {
  return (
    <CalcPage
      module={evIsitilmayanMahalSicakligi}
      standardsLabel={"TS EN ISO 13789"}
      description={"Isıtılan hacimle dış ortam arasındaki ısıtılmayan mahalin (bodrum, garaj, çatı arası) denge sıcaklığını ve b faktörünü hesaplar."}
      formula={"θu = (Hiu·θi + Hue·θe)/(Hiu + Hue);  b = Hue/(Hiu + Hue);  H = ΣU·A + 0,34·n·V"}
      engineeringNote={"Kararlı hal denge yaklaşımıdır; güneş kazancı ve mahal içi ısı kaynakları yoktur. Hiu ve Hue katsayılarını duvar/döşeme alanı × U ile toplayın. b faktörü TS 825 kapsamında ısıtılmayan komşu mahal için ısı kaybı düzeltmesinde kullanılır."}
      fields={[
        { key: "isitilanIletim_WK", label: "Isıtılan Hacimden Mahale İletim Hiu (W/K)", type: "number", step: 5, min: 0.1 },
        { key: "disariIletim_WK", label: "Mahalden Dışarıya İletim (W/K)", type: "number", step: 5, min: 0 },
        { key: "mahalHacmi_m3", label: "Mahal Hacmi (m³)", type: "number", step: 5, min: 0 },
        { key: "mahalHavaDegisimi_1h", label: "Mahal Hava Değişimi (1/h)", type: "number", step: 0.1, min: 0 },
        { key: "icSicaklik_C", label: "Isıtılan İç Sıcaklık (°C)", type: "number", step: 1, min: -10 },
        { key: "disSicaklik_C", label: "Dış Sıcaklık (°C)", type: "number", step: 1, min: -60 },
      ]}
      defaults={{ isitilanIletim_WK: 30, disariIletim_WK: 20, mahalHacmi_m3: 50, mahalHavaDegisimi_1h: 0.5, icSicaklik_C: 20, disSicaklik_C: 0 }}
      mainUnit={"°C"}
      mainValueKey={"mahalSicakligi_C"}
      mainDecimals={1}
      intermediateLabels={{
        "H_havalandirma_WK": "Havalandırma H (W/K)",
        "H_ue_WK": "Hue toplam (W/K)",
        "b_faktoru": "b faktörü",
        "isitilandanKayip_W": "Isıtılandan kayıp (W)",
      }}
    />
  );
}
