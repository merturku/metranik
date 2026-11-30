import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/boru-surtunme-katsayisi", "Reynolds sayısı, boru iç çapı ve mutlak pürüzlülükten, Darcy-Weisbach sürtünme katsayısını (f) hesaplar. Boru Basınç Kaybı modülünün doğrudan girdi olarak aldığı f değerini üretir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
