import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/fosseptik-hacmi", "Kullanıcı sayısı, bekletme süresi ve çamur birikiminden septik tank hacmini ve plan boyutlarını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
