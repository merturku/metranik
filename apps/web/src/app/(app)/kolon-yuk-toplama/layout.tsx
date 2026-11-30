import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kolon-yuk-toplama", "Kolonun etki alanı, kat sayısı ve birim alan tasarım yüklerinden kolon tabanındaki toplam eksenel yükü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
