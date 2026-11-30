import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/motor-senkron-hizi", "Şebeke frekansına ve motorun kutup sayısına göre asenkron/senkron motorun senkron devir sayısını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
