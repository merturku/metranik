import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kablo-kesiti", "Gerilim düşümü kriterine göre gerekli kablo kesitini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
