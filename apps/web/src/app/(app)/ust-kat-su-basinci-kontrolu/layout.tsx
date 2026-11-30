import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ust-kat-su-basinci-kontrolu", "Şebeke basıncının, binanın en üst katındaki muslukta yeterli akış basıncı sağlayıp sağlamadığını kontrol eder; hidrofor gerekiyorsa gereken basınç artışını, gerekmiyorsa hidroforsuz çıkılabilecek azami yüksekliği ve alt katlarda basınç düşürücü gerekip gerekmediğini verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
