import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kondens-tanki-hacmi", "Kondens debisi ve bekletme (retention) süresinden, kondens tankının (receiver) gerekli hacmini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
