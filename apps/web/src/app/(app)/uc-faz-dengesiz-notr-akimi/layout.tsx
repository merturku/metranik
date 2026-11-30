import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/uc-faz-dengesiz-notr-akimi", "Üç fazlı sistemde faz akımları dengesizse nötr iletkenden geçen akımı hesaplar; nötr iletken kapasitesi girilirse karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
