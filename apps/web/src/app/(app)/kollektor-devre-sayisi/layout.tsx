import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kollektor-devre-sayisi", "Toplam debiye ve devre başına debiye göre kollektörde gerekli devre sayısını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
