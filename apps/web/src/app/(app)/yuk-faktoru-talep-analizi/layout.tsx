import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/yuk-faktoru-talep-analizi", "Dönem tüketimi ve pik talepten yük faktörünü, kullanım faktörünü ve talep bedelini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
