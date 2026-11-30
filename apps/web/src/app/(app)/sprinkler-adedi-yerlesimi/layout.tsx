import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/sprinkler-adedi-yerlesimi", "Dikdörtgen bir mahalde, sprinkler başına azami koruma alanı ve azami aralık sınırlarına uyan en az sprinkler sayısını ve ızgara aralıklarını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
