import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/trafo-paralel-yuk-paylasimi", "Paralel çalışan iki trafonun toplam yükü kısa devre gerilimlerine (uk) göre nasıl paylaştığını hesaplar; hangi trafonun aşırı yüklendiğini ve hiçbirini aşırı yüklemeden çekilebilecek en büyük toplam yükü gösterir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
