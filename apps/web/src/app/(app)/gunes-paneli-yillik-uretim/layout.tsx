import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/gunes-paneli-yillik-uretim", "Kurulu güneş paneli (GES) gücünden, güneşlenme saati ve sistem performans oranını kullanarak yıllık enerji üretim tahmini yapar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
