import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pis-su-pompa-kuyusu-hacmi", "Drenaj veya pis su pompa kuyusunun, pompa motorunun azami kalkış sayısını aşmayacak faydalı (start–stop arası) hacmini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
