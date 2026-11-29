"use client";

import { baraMesnetAraligiKisaDevre } from "@metranik/core-calc";
import { CalcPage } from "@/components/calc-page";

export default function BaraMesnetAraligiKisaDevrePage() {
  return (
    <CalcPage
      module={baraMesnetAraligiKisaDevre}
      standardsLabel={"IEC 60865-1 (basitleştirilmiş)"}
      description={"Üç fazlı baranın kısa devre elektrodinamik kuvvetine göre izin verilen azami mesnet aralığını ve mevcut aralığın yeterliliğini hesaplar."}
      formula={"f = 0,75·(μ0/2π)·ip²/a;  L = √(k·W·σizin/f), k = 8 (basit) / 12 (sürekli)"}
      engineeringNote={"Statik eğilme kontrolüdür; dinamik büyütme (rezonans) ve mesnet izolatörü kuvveti ayrıca IEC 60865-1 ile doğrulanmalıdır. Rp0,2 ve plastik katsayı q malzeme/kesite göre alınır (dikdörtgen kesitte q ≤ 1,5)."}
      fields={[
        { key: "darbeAkimi_kA", label: "Darbe Kısa Devre Akımı ip (kA)", type: "number", step: 5, min: 0.1 },
        { key: "fazMerkezAraligi_m", label: "Faz Merkez Aralığı a (m)", type: "number", step: 0.01, min: 0.01 },
        { key: "mukavemetMomenti_cm3", label: "Mukavemet Momenti W (cm³)", type: "number", step: 0.5, min: 0.01 },
        { key: "akmaDayanimi_MPa", label: "Akma Dayanımı Rp0,2 (MPa)", type: "number", step: 10, min: 1 },
        { key: "plastikKatsayi_q", label: "Plastik Katsayı q", type: "number", step: 0.1, min: 1 },
        { key: "mesnetTipi", label: "Mesnet Tipi", type: "select", options: [{ value: "basit", label: "Basit mesnetli (k = 8)" }, { value: "surekli", label: "Sürekli / ankastre (k = 12)" }] },
        { key: "mevcutAralik_m", label: "Mevcut Mesnet Aralığı (m)", type: "number", step: 0.1, min: 0.05 },
      ]}
      defaults={{ darbeAkimi_kA: 50, fazMerkezAraligi_m: 0.1, mukavemetMomenti_cm3: 4.1667, akmaDayanimi_MPa: 200, plastikKatsayi_q: 1, mesnetTipi: "surekli", mevcutAralik_m: 1 }}
      mainUnit={"m"}
      mainValueKey={"azamiAralik_m"}
      mainDecimals={2}
      intermediateLabels={{
        "cizgiselKuvvet_Nm": "Çizgisel kuvvet f (N/m)",
        "mevcutGerilme_MPa": "Mevcut gerilme (MPa)",
        "izinGerilme_MPa": "İzin gerilme (MPa)",
        "aralikOrani": "Mevcut / azami aralık",
      }}
    />
  );
}
