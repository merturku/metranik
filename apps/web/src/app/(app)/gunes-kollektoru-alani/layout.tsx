import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/gunes-kollektoru-alani", "Günlük enerji ihtiyacına ve güneş radyasyonuna göre gerekli güneş kollektörü alanını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
