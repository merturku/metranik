import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kondansator-bankasi-kademelendirme", "Aktif güç ve cosφ'den gerekli kompanzasyon gücünü hesaplar, eşit kademe sayısına bölüp standart kademe değerine yuvarlar ve kurulu güçle gerçekleşen cosφ'yi (aşırı kompanzasyon dahil) kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
