import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/siva-harc-miktari", "Sıva alanı, kalınlığı ve harç yoğunluğundan kuru harç kütlesini, ardından standart torba ağırlığına göre gerekli torba sayısını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
