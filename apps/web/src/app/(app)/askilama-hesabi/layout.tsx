import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/askilama-hesabi", "Askı noktası yükünü boru ve akışkan ağırlığından, askı aralığına göre hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
