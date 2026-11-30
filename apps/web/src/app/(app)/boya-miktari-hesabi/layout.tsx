import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/boya-miktari-hesabi", "Boyanacak alana, kat sayısına ve boya verimine göre gerekli boya miktarını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
