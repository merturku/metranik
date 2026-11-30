import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/depo-bekleme-isi-kaybi", "Yalıtımlı sıcak su deposunun bekleme (standby) ısı kaybını, günlük enerji kaybını ve su sıcaklığının zamanla düşüşünü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
