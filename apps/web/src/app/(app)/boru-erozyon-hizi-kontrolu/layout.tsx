import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/boru-erozyon-hizi-kontrolu", "Akışkan yoğunluğu ve erozyon katsayısından izin verilen maksimum akış hızını hesaplar, gerçek akış hızıyla karşılaştırarak erozyon/korozyon riskini kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
