import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/elektrik-borusu-doluluk-orani", "Elektrik borusu (spiral, PVC veya çelik konduit) içinden geçirilecek kabloların kesit doluluk oranını hesaplar, kablo sayısına göre izin verilen oranla karşılaştırır ve gereken en küçük boru iç çapını verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
