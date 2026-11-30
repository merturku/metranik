import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/toprak-kaynakli-isi-pompasi-sondaj-boyu", "Toprak kaynaklı (düşey sondalı) ısı pompasında, ısıtma gücü ve mevsimsel COP'tan topraktan çekilecek gücü ve zeminin özgül ısı çekme gücüne göre gereken toplam sonda boyunu hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
