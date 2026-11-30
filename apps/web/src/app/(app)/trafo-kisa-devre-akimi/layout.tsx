import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/trafo-kisa-devre-akimi", "Trafo gücüne, nominal gerilime ve kısa devre gerilim yüzdesine göre trafo çıkışındaki kısa devre akımını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
