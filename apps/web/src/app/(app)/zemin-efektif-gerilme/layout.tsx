import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/zemin-efektif-gerilme", "Belirli derinlikte toplam düşey gerilmeyi, boşluk suyu basıncını ve efektif düşey gerilmeyi yeraltı su seviyesine göre hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
