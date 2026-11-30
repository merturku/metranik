import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/duvar-kagidi-rulo-sayisi", "Oda duvar uzunluğu, tavan yüksekliği, rulo ölçüleri ve desen tekrarından kaç rulo duvar kağıdı gerektiğini şerit yöntemiyle hesaplar; fire oranını gösterir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
