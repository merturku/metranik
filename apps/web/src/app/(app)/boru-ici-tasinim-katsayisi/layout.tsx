import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/boru-ici-tasinim-katsayisi", "Dairesel boru içinde akan akışkanla boru cidarı arasındaki ısı taşınım katsayısını (h), Reynolds ve Prandtl sayılarından Gnielinski bağıntısıyla hesaplar; laminer akışta tam gelişmiş Nusselt değerini kullanır ve Dittus-Boelter sonucunu karşılaştırma için verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
