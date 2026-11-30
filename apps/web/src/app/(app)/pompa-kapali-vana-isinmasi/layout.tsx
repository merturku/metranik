import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-kapali-vana-isinmasi", "Pompa kapalı vana (sıfır debi) durumunda mil gücünün gövdedeki suyu ısıtma hızını ve izin verilen sıcaklık artışına ulaşma süresini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
