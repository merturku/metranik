import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/boru-akis-rejimi-kontrolu", "Akışkan yoğunluğu, akış hızı, boru çapı ve viskoziteye göre Reynolds sayısını hesaplar ve akışın laminer, geçiş veya türbülanslı rejimde olduğunu belirler.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
