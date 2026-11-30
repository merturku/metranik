import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/isi-pompasi-carnot-cop-siniri", "Sıcak ve soğuk kaynak sıcaklıklarından, herhangi bir ısı pompasının aşamayacağı Carnot COP üst sınırını hesaplar ve gerçek COP'un fiziksel olarak geçerli olup olmadığını kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
