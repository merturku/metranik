"use client";

import { yuzeyRadyasyonIsiKaybi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function YuzeyRadyasyonIsiKaybiPage() {
  return (
    <CalcPage
      module={yuzeyRadyasyonIsiKaybi}
      standardsLabel={"Stefan-Boltzmann yasası"}
      description={"Sıcak yüzeyden (kazan, boru, baca) ışınım ve taşınımla çevreye olan ısı kaybını ve eşdeğer ışınım katsayısını hesaplar."}
      formula={"Q_rad = ε·σ·A·(Ts⁴ − Tç⁴);  h_rad = εσ(Ts²+Tç²)(Ts+Tç);  Q = Q_rad + h_c·A·ΔT"}
      engineeringNote={"Sıcaklıklar Kelvin'e çevrilerek kullanılır. Yüzey gri ve yaydığı ışınımı çevrenin tamamı soğurur varsayılır (küçük cisim, büyük çevre). Parlak metal yüzeyde ε 0,05–0,2, boyalı/oksitli yüzeyde 0,8–0,95 mertebesindedir; değeri malzemeye göre girin. Taşınım katsayısı h_c kullanıcı girdisidir (Düz Yüzey Taşınım modülüyle üretilebilir)."}
      fields={[
        { key: "yayicilik", label: "Yayıcılık ε", type: "number", step: 0.05, min: 0.01 },
        { key: "alan_m2", label: "Yüzey Alanı (m²)", type: "number", step: 0.5, min: 0.01 },
        { key: "yuzeySicakligi_C", label: "Yüzey Sıcaklığı (°C)", type: "number", step: 5, min: -100 },
        { key: "cevreSicakligi_C", label: "Çevre Sıcaklığı (°C)", type: "number", step: 1, min: -100 },
        { key: "tasinimKatsayisi_W_m2K", label: "Taşınım Katsayısı h_c (W/m²K)", type: "number", step: 1, min: 0 },
      ]}
      defaults={{ yayicilik: 0.9, alan_m2: 2, yuzeySicakligi_C: 100, cevreSicakligi_C: 20, tasinimKatsayisi_W_m2K: 8 }}
      mainUnit={"W"}
      mainValueKey={"toplamIsiKaybi_W"}
      mainDecimals={0}
      intermediateLabels={{
        "isinimla_kayip_W": "Işınımla kayıp (W)",
        "tasinimla_kayip_W": "Taşınımla kayıp (W)",
        "h_isinim_W_m2K": "Eşdeğer ışınım katsayısı (W/m²K)",
        "isinim_payi": "Işınım payı",
      }}
    />
  );
}
