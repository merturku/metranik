import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/susturucu-uzunlugu", "Gerekli ses azaltımına ve susturucunun birim uzunluk başına azaltımına göre gerekli susturucu uzunluğunu hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
