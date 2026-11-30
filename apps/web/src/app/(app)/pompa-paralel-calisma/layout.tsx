import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-paralel-calisma", "Aynı n pompanın paralel çalışmasında sistem eğrisiyle kesişen toplam debiyi ve basma yüksekliğini bulur; tek pompaya göre debi kazancını gösterir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
