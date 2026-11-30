import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/sayac-dogruluk-kontrolu", "Sayaç okuması ile referans (kontrol) sayaç değerini karşılaştırır, yüzde hatayı hesaplar ve sayaç doğruluk sınıfı sınırlarıyla değerlendirir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
