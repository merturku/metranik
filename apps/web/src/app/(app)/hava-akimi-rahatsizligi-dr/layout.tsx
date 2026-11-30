import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/hava-akimi-rahatsizligi-dr", "Yerel hava sıcaklığı, ortalama hava hızı ve türbülans yoğunluğundan, hava akımından rahatsız olması beklenen kişi yüzdesini (DR) hesaplar; seçilen konfor kategorisinin sınırıyla karşılaştırır ve o kategori için izin verilen azami hava hızını verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
