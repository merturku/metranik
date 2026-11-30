import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/derece-gun-aylik-sicaklik", "12 aylık ortalama dış hava sıcaklıklarından ve bina denge sıcaklığından yıllık ısıtma derece-gününü ve ısıtma sezonu uzunluğunu hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
