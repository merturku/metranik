import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/zemin-mohr-coulomb-kirilma-gerilmesi", "Zeminin kohezyon, içsel sürtünme açısı ve yanal gerilmesinden kırılmadaki düşey asal gerilmeyi, kırılma düzleminin açısını ve bu düzlemdeki gerilmeleri hesaplar; uygulanan gerilmeyle güvenlik sayısını verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
