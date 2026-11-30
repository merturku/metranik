import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/enerji-birim-donusumu", "Enerjiyi kWh cinsinden MJ, GJ, kcal, BTU, therm ve doğalgaz m³ eşdeğerine çevirir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
