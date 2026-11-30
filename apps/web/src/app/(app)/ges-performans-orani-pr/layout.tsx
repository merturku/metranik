import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ges-performans-orani-pr", "Üretilen enerjiyi, kurulu güç ve panel düzlemi ışınımından hesaplanan referans enerjiyle kıyaslayarak performans oranını (PR) bulur ve değerlendirir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
