import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/donati-kesit-alani", "Donatı çapı ve adedinden toplam kesit alanını bulur, gerekli alanı karşılayıp karşılamadığını kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
