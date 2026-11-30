import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/gurultu-seviyesi-toplama", "Birden çok kaynağın ses basınç seviyesini enerji olarak toplar, nokta kaynak varsayımıyla hedef mesafedeki seviyeyi bulur ve izin verilen değerle karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
