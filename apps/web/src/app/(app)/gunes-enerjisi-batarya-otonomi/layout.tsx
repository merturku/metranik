import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/gunes-enerjisi-batarya-otonomi", "Off-grid güneş enerjisi sisteminde, güneşsiz geçecek gün sayısını (otonomi) ve izin verilen deşarj derinliğini (DoD) esas alarak gerekli batarya kapasitesini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
