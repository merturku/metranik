import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/elektrik-trafo-impedans-gerilim", "Trafo etiketindeki kısa devre gerilimi (uk) ve yük kayıplarından (Pk) empedansın rezistif/reaktif bileşenlerini ayırır, verilen yüklenme ve güç faktöründe trafo içindeki gerilim düşümünü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
