import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ev-cihaz-yillik-enerji-maliyeti", "Cihaz gücü, günlük kullanım süresi ve çalışma oranından yıllık enerji tüketimini ve maliyetini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
