import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kablo-asiri-yuk-koruma-kontrolu", "Kablonun akım taşıma kapasitesi ile koruma cihazının nominal ve konvansiyonel açma akımını karşılaştırır (Ib ≤ In ≤ Iz ve I2 ≤ 1,45·Iz).");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
