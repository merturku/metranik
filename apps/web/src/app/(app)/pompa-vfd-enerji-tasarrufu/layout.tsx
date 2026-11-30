import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-vfd-enerji-tasarrufu", "Pompa veya fan devri frekans konvertörüyle düşürüldüğünde güç düşüşünü ve yıllık enerji ile maliyet tasarrufunu afinite yasalarıyla hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
