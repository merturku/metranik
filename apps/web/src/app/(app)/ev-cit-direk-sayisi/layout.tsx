import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ev-cit-direk-sayisi", "Toplam çit uzunluğu, direk aralığı, kapılar ve köşelerden gereken direk ve panel sayısını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
