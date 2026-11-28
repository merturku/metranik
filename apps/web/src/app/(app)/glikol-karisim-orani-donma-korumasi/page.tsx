"use client";

import { glikolKarisimOraniDonmaKorumasi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function GlikolKarisimOraniDonmaKorumasiPage() {
  return (
    <CalcPage
      module={glikolKarisimOraniDonmaKorumasi}
      standardsLabel={"ASHRAE Fundamentals; etilen glikol donma noktaları"}
      description={"Dış ortamda donma riski olan hidronik sistem için gereken hacimce etilen glikol oranını ve glikol miktarını hesaplar."}
      formula={"Tdonma,gerekli = Tmin − pay; oran = tablo enterpolasyonu (0–50 % EG)"}
      engineeringNote={"Donma noktaları tipik ASHRAE/üretici tablo değerleridir; kullandığınız ürünün veri sayfasından teyit edin. Glikol viskoziteyi artırır, ısı kapasitesini düşürür: pompa ve eşanjör boyutlarını ayrıca kontrol edin. %40 üstü oranlar önerilmez; inhibitörlü ürün kullanın."}
      fields={[
        { key: "minTasarimSicakligi_C", label: "Asgari Tasarım Sıcaklığı (°C)", type: "number", step: 1, min: -60 },
        { key: "guvenlikPayi_K", label: "Güvenlik Payı (K)", type: "number", step: 1, min: 0 },
        { key: "sistemHacmi_L", label: "Sistem Su Hacmi (L)", type: "number", step: 100, min: 1 },
      ]}
      defaults={{ minTasarimSicakligi_C: -10, guvenlikPayi_K: 5, sistemHacmi_L: 1000 }}
      mainUnit={"%"}
      mainValueKey={"glikolOrani_pct"}
      mainDecimals={1}
      intermediateLabels={{
        "gerekli_donma_noktasi_C": "Gerekli donma noktası (°C)",
        "glikol_hacmi_L": "Glikol hacmi (L)",
        "su_hacmi_L": "Su hacmi (L)",
      }}
    />
  );
}
