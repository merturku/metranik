import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/fcu-su-debisi", "Fan coil ünitesinin ısıl yüküne ve su sıcaklık farkına göre gerekli su debisini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
