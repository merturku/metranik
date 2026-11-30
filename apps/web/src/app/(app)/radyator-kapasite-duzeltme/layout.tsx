import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/radyator-kapasite-duzeltme", "Radyatörün nominal (katalog) kapasitesini, gerçek işletme sıcaklık farkına göre üstel yasayla düzeltir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
