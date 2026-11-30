import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ges-dizi-panel-sayisi", "Güneş paneli katalog değerleri ve invertör gerilim sınırlarından bir dizideki (string) seri panel sayısının alt ve üst sınırını hesaplar; seçilen panel sayısını invertör azami DC gerilimi ve MPPT penceresiyle kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
