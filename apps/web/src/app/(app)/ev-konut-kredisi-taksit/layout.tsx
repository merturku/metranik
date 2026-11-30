import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ev-konut-kredisi-taksit", "Eşit taksitli kredide anapara, aylık faiz ve vadeden aylık taksit, toplam ödeme ve toplam faizi hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
