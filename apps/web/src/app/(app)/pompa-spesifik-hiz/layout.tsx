import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-spesifik-hiz", "Çalışma noktasındaki devir, debi ve basma yüksekliğinden pompa özgül hızını (SI ve ABD birimi) ve uygun çark tipini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
