import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/klima-gizli-isi-yuku", "Hava debisine ve nem farkına göre klima sisteminin gizli (nem alma) ısı yükünü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
