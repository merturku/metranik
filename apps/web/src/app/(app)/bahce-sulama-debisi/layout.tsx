import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/bahce-sulama-debisi", "Sulanacak alan ve hedeflenen uygulama oranına göre (1 mm derinlik = 1 m² başına 1 litre) gerekli sulama debisini, sistem verim kaybını da hesaba katarak bulur.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
