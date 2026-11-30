import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-isletme-noktasi", "Üretici pompa eğrisinden okunan üç nokta ile sistemin statik yüksekliği ve tasarım noktasından pompanın gerçek işletme noktasını (debi ve basma yüksekliği) bulur; tam tasarım noktası için gereken devir oranını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
