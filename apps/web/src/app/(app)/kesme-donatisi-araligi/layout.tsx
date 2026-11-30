import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kesme-donatisi-araligi", "Betonun karşılayamadığı kesme kuvvetinden (Vs=Vu-Vc), klasik etriye denklemiyle gerekli etriye aralığını hesaplar. Beton kesme kapasitesi (Vc), Kesme Kuvveti Kapasitesi modülünden alınabilir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
