import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/yuzey-yogusma-riski-kontrolu", "Yüzey sıcaklığı ile çiy noktası sıcaklığı arasındaki farkı hesaplar ve bir güvenlik marjıyla karşılaştırarak yüzeyde yoğuşma (terleme) riskini kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
