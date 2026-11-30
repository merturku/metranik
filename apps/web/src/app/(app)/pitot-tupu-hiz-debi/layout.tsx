import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pitot-tupu-hiz-debi", "Pitot tüpünün ölçtüğü dinamik basınçtan hava hızını ve kanal debisini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
