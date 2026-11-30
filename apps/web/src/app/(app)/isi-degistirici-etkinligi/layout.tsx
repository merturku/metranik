import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/isi-degistirici-etkinligi", "Sıcak akışkanın giriş/çıkış sıcaklıkları ile soğuk akışkan giriş sıcaklığına göre ısı değiştiricinin (eşanjör) termal etkinliğini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
