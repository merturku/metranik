import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/buhar-sikistirmali-sogutma-cevrimi", "Tek kademeli buhar sıkıştırmalı soğutma çevriminin COP'unu, soğutucu akışkan debisini, kompresör gücünü ve kondenserde atılan ısıyı, akışkanın P-h diyagramından okunan üç entalpi ile kompresör izentropik veriminden hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
