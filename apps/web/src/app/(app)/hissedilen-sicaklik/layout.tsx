import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/hissedilen-sicaklik", "Hava sıcaklığı, bağıl nem ve rüzgar hızından hissedilen sıcaklığı hesaplar: soğuk ve rüzgarlı havada rüzgar soğuğunu, sıcak havada ısı indeksini kullanır ve sağlık riski kategorisini gösterir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
