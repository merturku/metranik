import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/donati-kenetlenme-boyu", "Donatı çapına, beton ve çelik dayanımına göre gerekli kenetlenme (bindirme) boyunu hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
