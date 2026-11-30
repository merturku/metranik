import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kablo-manyetik-alan-hesabi", "Kablo akımı ve mesafeden, sonsuz uzun düz iletken kabulüyle çevredeki manyetik alan şiddetini hesaplar ve izin verilen referans seviyesiyle karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
