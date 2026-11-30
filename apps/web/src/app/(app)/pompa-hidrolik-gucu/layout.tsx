import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-hidrolik-gucu", "Akışkan yoğunluğuna, debiye, basma yüksekliğine ve pompa verimine göre gerekli pompa mil gücünü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
