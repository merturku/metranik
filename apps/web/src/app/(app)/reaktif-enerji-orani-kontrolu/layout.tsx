import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/reaktif-enerji-orani-kontrolu", "Aylık aktif ve reaktif enerji sayaç değerlerinden endüktif/kapasitif oranı hesaplar, sınırlarla karşılaştırır ve aşan reaktif enerjiyi verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
