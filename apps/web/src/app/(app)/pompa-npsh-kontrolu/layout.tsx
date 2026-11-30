import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-npsh-kontrolu", "Emme hattı koşullarına göre mevcut NPSH'i (NPSHa) hesaplar ve pompa üreticisinin gerekli NPSH'i (NPSHr) ile karşılaştırarak kavitasyon riskini kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
