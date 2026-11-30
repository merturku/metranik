import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/zemin-gerilme-artisi", "Temel yükünün zeminde z derinliğinde oluşturduğu düşey gerilme artışını 2:1 yayılma veya Boussinesq noktasal yük çözümüyle hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
