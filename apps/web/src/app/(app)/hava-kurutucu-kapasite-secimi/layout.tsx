import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/hava-kurutucu-kapasite-secimi", "Kompresör debisini, referans şartlardan (tipik 7 bar / 35°C giriş / 25°C ortam) sapan gerçek işletme şartlarına göre düzeltip gerekli kurutucu nominal kapasitesini bulur.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
