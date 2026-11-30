import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/konut-nem-dengesi-havalandirma", "Konutta üretilen günlük nem miktarını iç ve dış havanın mutlak nem farkına bölerek iç bağıl nemi hedefte tutmak için gereken havalandırma debisini ve hava değişim sayısını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
