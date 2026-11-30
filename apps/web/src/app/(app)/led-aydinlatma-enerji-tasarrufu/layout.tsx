import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/led-aydinlatma-enerji-tasarrufu", "Eski ve yeni armatür gücü, günlük çalışma süresi ve birim fiyata göre LED dönüşümünün yıllık enerji ve maliyet tasarrufunu hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
