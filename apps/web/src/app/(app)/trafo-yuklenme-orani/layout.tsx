import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/trafo-yuklenme-orani", "Ölçülen veya öngörülen yük gücünü trafonun anma gücüyle karşılaştırarak yüzde yüklenme oranını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
