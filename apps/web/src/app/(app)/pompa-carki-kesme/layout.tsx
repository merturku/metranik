import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-carki-kesme", "Pompa çarkı tıraşlandığında (sabit devir) yeni debi, basma yüksekliği ve mil gücünü çap oranına göre hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
