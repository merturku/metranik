import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ev-sicaklik-birim-donusumu", "Verilen sıcaklığı Celsius, Kelvin, Fahrenheit ve Rankine birimlerine çevirir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
