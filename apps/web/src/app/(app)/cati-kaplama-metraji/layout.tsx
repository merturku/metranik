import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/cati-kaplama-metraji", "Eğimli çatının izdüşüm (plan) alanından, eğim açısını hesaba katarak gerçek yüzey alanını ve fire paylı gerekli kaplama malzemesi miktarını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
