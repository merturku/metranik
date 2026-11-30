import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/boru-kritik-vana-kapanma-suresi", "Boru uzunluğu ve basınç dalgası hızından kritik vana kapanma süresini hesaplar; verilen gerçek kapanma süresiyle karşılaştırarak ani mi yoksa yavaş mı kapanma olduğunu belirler.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
