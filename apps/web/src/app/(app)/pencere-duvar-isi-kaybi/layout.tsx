import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pencere-duvar-isi-kaybi", "Isı geçirme katsayısına, yüzey alanına ve sıcaklık farkına göre pencere/duvar üzerinden olan iletim ısı kaybını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
