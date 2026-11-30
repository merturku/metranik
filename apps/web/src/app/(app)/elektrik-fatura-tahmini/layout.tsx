import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/elektrik-fatura-tahmini", "Aylık tüketim ve birim fiyata göre elektrik faturanızın kaba tutarını tahmin eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
