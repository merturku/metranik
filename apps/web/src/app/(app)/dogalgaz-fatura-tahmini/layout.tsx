import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/dogalgaz-fatura-tahmini", "Aylık doğalgaz tüketimini (m³) enerjiye (kWh) çevirip birim fiyat, sabit bedel ve vergiyle fatura tutarını tahmin eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
