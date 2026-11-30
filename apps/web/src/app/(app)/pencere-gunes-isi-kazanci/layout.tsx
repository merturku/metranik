import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pencere-gunes-isi-kazanci", "Cam yüzeyden içeri giren güneş ısı kazancını cam alanı, güneş ısı kazanç katsayısı (SHGC), gelen ışınım ve gölgeleme çarpanından hesaplar; klima yüküne eklenir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
