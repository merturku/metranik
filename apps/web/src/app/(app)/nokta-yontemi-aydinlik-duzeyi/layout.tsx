import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/nokta-yontemi-aydinlik-duzeyi", "Tek bir armatürün, çalışma düzlemindeki belirli bir noktada oluşturduğu yatay ve düşey aydınlık düzeyini, armatürün o doğrultudaki ışık şiddetinden nokta yöntemiyle hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
