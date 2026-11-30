import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kazan-verimi-dogrudan-yontem", "Sıcak su kazanının sahada ölçülen su debisi, gidiş-dönüş sıcaklıkları ve gaz sayacı debisinden ısıl verimini doğrudan yöntemle hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
