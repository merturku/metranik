import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ev-sicaklik-konfor-kontrolu", "Oda havası, ışınım sıcaklığı, hava hızı, nem, aktivite ve giysiden Fanger'in PMV (beklenen ortalama oy) ve PPD (memnun olmayanların yüzdesi) değerlerini hesaplar, ISO 7730 konfor kategorisini kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
