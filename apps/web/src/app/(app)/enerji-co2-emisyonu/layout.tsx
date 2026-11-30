import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/enerji-co2-emisyonu", "Yıllık elektrik ve doğalgaz tüketiminden kaynaklanan CO₂ emisyonunu emisyon faktörleriyle hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
