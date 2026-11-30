import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/su-faturasi-tahmini", "Aylık su tüketimi ve birim fiyata göre basit bir fatura tahmini yapar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
