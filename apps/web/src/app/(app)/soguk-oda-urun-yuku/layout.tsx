import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/soguk-oda-urun-yuku", "Soğuk odaya veya şok dondurucuya giren ürünün, giriş sıcaklığından depolama sıcaklığına indirilmesi (gerekiyorsa dondurulması) için gereken ısı miktarını ve verilen sürede çekilmesi gereken soğutma gücünü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
