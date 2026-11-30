import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/trafo-guc-secimi", "Toplam aktif güç ve güç faktörüne göre gerekli trafo görünür gücünü (kVA) güvenlik marjıyla hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
