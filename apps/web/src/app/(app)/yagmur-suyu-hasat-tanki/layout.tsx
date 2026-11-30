import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/yagmur-suyu-hasat-tanki", "Çatı alanı ve yağış miktarından, çatı malzemesine bağlı akış (runoff) kayıplarını hesaba katarak toplanabilecek yağmur suyu hacmini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
