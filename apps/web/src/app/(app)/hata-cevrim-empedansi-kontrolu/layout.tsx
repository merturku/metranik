import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/hata-cevrim-empedansi-kontrolu", "TN sistemde bir devrenin ölçülen hata çevrim empedansını (Zs), minyatür devre kesicinin ani açma akımından türetilen azami değerle karşılaştırır; faz-PE kısa devresinde kesicinin süresi içinde açıp açmayacağını kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
