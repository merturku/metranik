"use client";

import { gomuluBoruIsiKaybi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function GomuluBoruIsiKaybiPage() {
  return (
    <CalcPage
      module={gomuluBoruIsiKaybi}
      standardsLabel={"Şekil faktörü (Incropera Tablo 4.1)"}
      description={"Toprak altına gömülü sıcak su/bölgesel ısıtma borusunun zemine olan ısı kaybını şekil faktörü yöntemiyle hesaplar."}
      formula={"q' = 2π·k·(Ts − Tg)/ln(4z/D);  Q = q'·L  (z ≥ D)"}
      engineeringNote={"Boru yüzey sıcaklığı sabit ve zemin yüzeyi izotermal kabul edilir; yalıtım katmanı varsa yüzey sıcaklığı yerine dış yalıtım yüzeyini girin ya da yalıtım direncini ayrıca ekleyin. Toprak iletkenliği nem ve cinse göre 0,5–2,5 W/mK arasında değişir; zemin etüdünden alın. Zemin sıcaklığı derinliğe göre yıl boyu değişir."}
      fields={[
        { key: "toprakIletkenligi_W_mK", label: "Toprak Isı İletkenliği k (W/mK)", type: "number", step: 0.1, min: 0.1 },
        { key: "boruDisCapi_m", label: "Boru Dış Çapı D (m)", type: "number", step: 0.01, min: 0.01 },
        { key: "merkezDerinligi_m", label: "Boru Ekseni Derinliği z (m)", type: "number", step: 0.1, min: 0.05 },
        { key: "boruYuzeySicakligi_C", label: "Boru Yüzey Sıcaklığı (°C)", type: "number", step: 5, min: -50 },
        { key: "zeminSicakligi_C", label: "Zemin Sıcaklığı (°C)", type: "number", step: 1, min: -50 },
        { key: "boruUzunlugu_m", label: "Boru Uzunluğu (m)", type: "number", step: 5, min: 0.1 },
      ]}
      defaults={{ toprakIletkenligi_W_mK: 1.2, boruDisCapi_m: 0.1, merkezDerinligi_m: 1, boruYuzeySicakligi_C: 80, zeminSicakligi_C: 10, boruUzunlugu_m: 50 }}
      mainUnit={"W"}
      mainValueKey={"toplamIsiKaybi_W"}
      mainDecimals={0}
      intermediateLabels={{
        "sekil_faktoru_per_m": "Şekil faktörü (1/m)",
        "birim_boy_kayip_W_m": "Birim boy kayıp (W/m)",
        "sicaklik_farki_K": "Sıcaklık farkı (K)",
      }}
    />
  );
}
