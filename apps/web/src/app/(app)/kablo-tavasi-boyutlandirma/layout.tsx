import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kablo-tavasi-boyutlandirma", "Toplam kablo kesit alanına ve hedef doluluk oranı sınırına göre, verilen bir tava yüksekliği için gerekli kablo tavası genişliğini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
