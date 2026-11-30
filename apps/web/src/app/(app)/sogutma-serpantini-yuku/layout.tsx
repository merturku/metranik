import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/sogutma-serpantini-yuku", "Soğutma ve nem alma serpantininin giriş/çıkış hava durumlarından toplam serpantin yükünü, duyulur ve gizli bileşenleri, duyulur ısı oranını (SHR) ve yoğuşan su (drenaj) miktarını psikrometrik bağıntılarla hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
