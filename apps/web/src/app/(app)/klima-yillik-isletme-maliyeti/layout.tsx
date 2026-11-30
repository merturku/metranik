import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/klima-yillik-isletme-maliyeti", "Klima kapasitesini COP/EER ile çekilen elektrik gücüne çevirir, günlük çalışma süresi ve yıllık gün sayısıyla yıllık işletme maliyetini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
