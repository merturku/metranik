"use client";

import { pompaSpesifikHiz } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function PompaSpesifikHizPage() {
  return (
    <CalcPage
      module={pompaSpesifikHiz}
      standardsLabel={"Ns = n√Q/H^0,75 (Stepanoff)"}
      description={"Çalışma noktasındaki devir, debi ve basma yüksekliğinden pompa özgül hızını (SI ve ABD birimi) ve uygun çark tipini hesaplar."}
      formula={"Ns = n·√Q / H^0,75;  Ns_US ≈ 51,65·Ns_SI"}
      engineeringNote={"Çark tipi sınırları (radyal < 4000, karma 4000–9000, eksenel > 9000 ABD birimi) kitap aralıklarıdır; üretici eğrisi ve verim tepe noktası belirleyicidir. Hesap en yüksek verim noktasındaki (BEP) değerlerle yapılmalıdır."}
      fields={[
        { key: "devir_rpm", label: "Devir n (dev/dk)", type: "number", step: 50, min: 1 },
        { key: "debi_m3s", label: "Debi Q (m³/s)", type: "number", step: 0.005, min: 0.0001 },
        { key: "head_m", label: "Basma Yüksekliği H (m)", type: "number", step: 1, min: 0.1 },
      ]}
      defaults={{ devir_rpm: 1450, debi_m3s: 0.05, head_m: 30 }}
      mainUnit={""}
      mainValueKey={"Ns_SI"}
      mainDecimals={1}
      intermediateLabels={{
        "Ns_US": "Ns (ABD birimi: gpm, ft)",
        "cark_tipi": "Çark tipi",
      }}
    />
  );
}
