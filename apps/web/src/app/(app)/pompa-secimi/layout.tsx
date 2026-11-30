import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pompa-secimi", "Basınç kaybını pompa basma yüksekliğine çevirir; debiyle birlikte çalışma noktasını verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
