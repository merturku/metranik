import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/hidrant-akis-testi-kullanilabilir-debi", "Hidrant akış testinde ölçülen statik/kalan basınç ve debiden, istenen kalan basınçta (örn. 1,4 bar) şebekenin verebileceği debiyi hesaplar ve gerekli yangın debisiyle karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
