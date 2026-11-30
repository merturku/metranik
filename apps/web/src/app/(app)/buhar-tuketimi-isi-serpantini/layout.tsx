import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/buhar-tuketimi-isi-serpantini", "Buharlı ısıtıcı, eşanjör veya serpantinin ısı yükünden gereken doymuş buhar debisini ve oluşan kondens debisini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
