import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/motor-giris-gucu", "Hat gerilimine, akımına ve güç faktörüne göre üç fazlı motorun şebekeden çektiği gerçek gücü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
