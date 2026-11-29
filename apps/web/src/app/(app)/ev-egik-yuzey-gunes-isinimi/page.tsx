"use client";

import { evEgikYuzeyGunesIsinimi } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function EvEgikYuzeyGunesIsinimiPage() {
  return (
    <CalcPage
      module={evEgikYuzeyGunesIsinimi}
      standardsLabel={"Duffie & Beckman (izotropik gökyüzü)"}
      description={"Doğrudan, yayılı ve yerden yansıyan bileşenleri toplayarak eğimli panel/cam yüzeyine gelen güneş ışınımını hesaplar."}
      formula={"Gt = DNI·cosθ + Gd·(1+cosβ)/2 + GHI·ρ·(1−cosβ)/2;  cosθ = sinαs·cosβ + cosαs·sinβ·cos(γs−γ)"}
      engineeringNote={"İzotropik gökyüzü varsayımı, parlak bulutsuz günde yatay yakın ışınımı hafif düşük bulur. Azimut güney = 0, doğu negatif, batı pozitif alınır. Yıllık enerji için saatlik/aylık ışınım verisiyle toplanmalıdır."}
      fields={[
        { key: "dogrudanNormalIsinim_Wm2", label: "Doğrudan Normal Işınım DNI (W/m²)", type: "number", step: 50, min: 0 },
        { key: "yayiliYatayIsinim_Wm2", label: "Yayılı Yatay Işınım (W/m²)", type: "number", step: 10, min: 0 },
        { key: "gunesYuksekligi_deg", label: "Güneş Yüksekliği (°)", type: "number", step: 1, min: 0.1 },
        { key: "gunesAzimutu_deg", label: "Güneş Azimutu (°, güney 0)", type: "number", step: 5, min: -180 },
        { key: "yuzeyEgimi_deg", label: "Yüzey Eğimi (°)", type: "number", step: 5, min: 0 },
        { key: "yuzeyAzimutu_deg", label: "Yüzey Azimutu (°, güney 0)", type: "number", step: 5, min: -180 },
        { key: "yerAlbedosu", label: "Zemin Albedosu", type: "number", step: 0.05, min: 0 },
      ]}
      defaults={{ dogrudanNormalIsinim_Wm2: 800, yayiliYatayIsinim_Wm2: 100, gunesYuksekligi_deg: 45, gunesAzimutu_deg: 0, yuzeyEgimi_deg: 30, yuzeyAzimutu_deg: 0, yerAlbedosu: 0.2 }}
      mainUnit={"W/m²"}
      mainValueKey={"egikYuzeyIsinimi_Wm2"}
      mainDecimals={0}
      intermediateLabels={{
        "cosGelisAcisi": "cosθ",
        "yatayToplam_Wm2": "Yatay toplam (W/m²)",
        "dogrudanBilesen_Wm2": "Doğrudan bileşen (W/m²)",
        "yayiliBilesen_Wm2": "Yayılı bileşen (W/m²)",
        "yansimaBileseni_Wm2": "Yansıma bileşeni (W/m²)",
      }}
    />
  );
}
