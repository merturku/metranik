import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/boru-sistem-su-hacmi", "Boru hattı iç hacmi ile ekipman hacimlerini toplayarak hidronik sistemin toplam su hacmini bulur.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
