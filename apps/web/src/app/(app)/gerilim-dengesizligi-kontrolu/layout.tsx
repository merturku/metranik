import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/gerilim-dengesizligi-kontrolu", "Ölçülen üç hat (faz-faz) geriliminden gerilim dengesizliğini hem IEC (ters bileşen/doğru bileşen oranı) hem NEMA (ortalamadan en büyük sapma) tanımıyla hesaplar ve EN 50160 / IEC 61000-2-2 uyumluluk seviyesiyle karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
