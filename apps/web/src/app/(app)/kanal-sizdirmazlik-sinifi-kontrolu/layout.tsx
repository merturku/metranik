import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kanal-sizdirmazlik-sinifi-kontrolu", "Sahada ölçülen kanal sızıntı debisini kanal yüzey alanına bölerek sızıntı faktörüne çevirir ve test basıncındaki sızdırmazlık sınıfı sınırıyla (A/B/C/D) karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
