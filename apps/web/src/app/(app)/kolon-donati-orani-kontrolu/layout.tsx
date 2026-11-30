import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kolon-donati-orani-kontrolu", "Boyuna donatı alanına ve brüt beton kesit alanına göre kolonda donatı oranını hesaplar ve TS 500'ün asgari/azami sınırlarıyla karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
