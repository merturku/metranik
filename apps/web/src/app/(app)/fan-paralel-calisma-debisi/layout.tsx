import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/fan-paralel-calisma-debisi", "Özdeş fanların paralel çalışmasında fan eğrisi (ΔP = A + Bq + Cq²) ile sistem eğrisi (ΔP = kQ²) kesişiminden toplam debiyi, fan başına debiyi ve tek fana göre debi artışını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
