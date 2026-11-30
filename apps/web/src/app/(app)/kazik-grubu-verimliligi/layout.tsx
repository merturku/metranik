import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kazik-grubu-verimliligi", "Kazık çapı, kazıklar arası mesafe ve grup diziliminden (satır×sütun), kazıkların birbirine yakınlığı nedeniyle oluşan grup verimlilik kaybını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
