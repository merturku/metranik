import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/isi-pompasi-yillik-isletme-maliyeti", "Isıtma yakıt tüketimi & maliyeti modülünün elektrikli ısı pompası eşdeğeri: yıllık ısı ihtiyacını mevsimsel performans katsayısına (SPF) bölerek elektrik tüketimini ve maliyetini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
