import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/isi-pompasi-spf", "Bir sezon boyunca toplam ısıtma çıktısına ve elektrik tüketimine göre ısı pompasının gerçek mevsimsel performans katsayısını (SPF) hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
