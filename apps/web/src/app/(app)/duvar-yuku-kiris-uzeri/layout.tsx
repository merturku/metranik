import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/duvar-yuku-kiris-uzeri", "Duvar kalınlığı, yüksekliği, malzeme ve sıva birim ağırlığından kirişe gelen çizgisel duvar yükünü, boşluk (kapı-pencere) oranı düşülerek hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
