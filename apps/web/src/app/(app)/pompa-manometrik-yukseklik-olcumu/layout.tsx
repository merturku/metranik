import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-manometrik-yukseklik-olcumu", "Pompa emme ve basma manometre okumalarından, kot farkı ve hız yüksekliği farkını da katarak manometrik (toplam) yüksekliği hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
