import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/beton-dayanim-gelisimi", "Betonun yaşa göre basınç dayanımını (fcm(t), fck(t)) hesaplar ve hedef dayanıma ulaşılan günü bulur.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
