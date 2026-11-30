import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/boru-termal-genlesme-payi", "Boru malzemesinin genleşme katsayısına, uzunluğuna ve sıcaklık farkına göre termal genleşme payını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
