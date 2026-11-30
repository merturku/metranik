import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/fore-kazik-beton-hacmi", "Fore kazık çapı, boyu ve adedinden beton hacmini (fire dahil) ve boyuna donatı oranına göre yaklaşık donatı ağırlığını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
