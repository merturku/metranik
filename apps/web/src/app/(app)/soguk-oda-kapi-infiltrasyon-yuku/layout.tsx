import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/soguk-oda-kapi-infiltrasyon-yuku", "Soğuk oda veya derin dondurucu kapısı açıldığında, sıcak ve nemli dış havanın soğuk hava ile yer değiştirmesinden doğan soğutma yükünü; kapı ölçüsü, iki taraftaki hava koşulları, kapının açık kalma süresi ve kapı koruyucusuna göre hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
