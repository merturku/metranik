import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/merdiven-basamak-sayisi", "Kat yüksekliğine ve hedef rıht yüksekliğine göre gerekli basamak sayısını (tam sayıya yuvarlanmış) hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
