import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/havalandirma-debi-kontrolu", "Saha ölçüm kontrolü: ölçülen debi, tasarımda hesaplanan gerekli debiyi karşılamalı. Gerekli debi Taze Hava Debisi gibi bir tasarım modülünden gelir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
