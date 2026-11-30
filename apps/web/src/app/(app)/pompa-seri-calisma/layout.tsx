import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-seri-calisma", "Aynı n pompanın seri çalışmasında sistem eğrisiyle kesişen debiyi ve toplam basma yüksekliğini hesaplar; tek pompaya göre debi artışını gösterir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
