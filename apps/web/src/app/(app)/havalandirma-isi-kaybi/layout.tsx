import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/havalandirma-isi-kaybi", "Hava değişim sayısı, hacim ve iç-dış sıcaklık farkından, havalandırma/infiltrasyon yoluyla oluşan ısı kaybını hesaplar. Bina zarfından iletim kaybını (Pencere/Duvar Isı Kaybı) tamamlayan ayrı bileşendir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
