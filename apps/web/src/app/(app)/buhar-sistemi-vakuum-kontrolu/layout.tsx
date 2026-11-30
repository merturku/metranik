import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/buhar-sistemi-vakuum-kontrolu", "Ölçülen kondenser mutlak basıncından vakumu ve doyma sıcaklığını hesaplar, tasarım mutlak basıncıyla karşılaştırarak vakumun yeterliliğini kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
