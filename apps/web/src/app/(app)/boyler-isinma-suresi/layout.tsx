import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/boyler-isinma-suresi", "Su kütlesine, hedef sıcaklık farkına ve ısıtıcı gücüne göre boylerin ısınma süresini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
