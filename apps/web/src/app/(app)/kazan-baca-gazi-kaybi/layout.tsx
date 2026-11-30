import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kazan-baca-gazi-kaybi", "Baca gazı sıcaklığı, ortam sıcaklığı ve CO2 oranından, dolaylı verim yönteminin en büyük bileşeni olan baca gazı kaybını ve tahmini yanma verimini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
