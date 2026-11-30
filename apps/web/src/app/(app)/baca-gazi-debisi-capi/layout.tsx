import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/baca-gazi-debisi-capi", "Doğalgaz yakıt giriş gücünden baca gazı debisini (fazla hava dahil) ve baca sıcaklığındaki hacimsel debiyi bulur, seçilen hıza göre baca iç çapını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
