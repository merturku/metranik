import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ev-sap-malzeme-miktari", "Şap alanı ve kalınlığından şap hacmini (fire dahil), çimento kütlesini, 50 kg torba sayısını ve karışım suyunu hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
