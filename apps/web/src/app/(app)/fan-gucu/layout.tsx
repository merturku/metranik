import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/fan-gucu", "Hava debisine, sistem toplam basınç kaybına ve fan verimine göre gerekli fan mil gücünü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
