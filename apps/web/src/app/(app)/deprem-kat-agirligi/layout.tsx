import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/deprem-kat-agirligi", "Sabit yük (G) ve hareketli yükten (Q) deprem hesabında kullanılan kat ağırlığını, hareketli yük katılım katsayısı n ile hesaplar ve bina toplam ağırlığını verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
