import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/chiller-iplv", "Soğutma grubunun (chiller) %100, %75, %50 ve %25 yükteki COP değerlerinden, AHRI 550/590'ın kısmi yük ağırlıklarıyla bütünleşik kısmi yük değerini (IPLV) hesaplar; EER ve kW/TR karşılığını da verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
