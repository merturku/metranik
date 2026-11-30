import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-saha-verim-testi", "Sahada ölçülen debi, manometrik yükseklik ve elektrik gücünden pompa hidrolik gücünü ve pompa verimini hesaplar, garanti verimiyle toleranslı karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
