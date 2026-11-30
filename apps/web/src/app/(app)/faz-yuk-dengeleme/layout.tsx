import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/faz-yuk-dengeleme", "Tek faz yük akımlarını (en çok 8 adet) üç faza, en büyükten başlayarak en az yüklü faza atayarak dağıtır; faz akımlarını, dengesizlik yüzdesini ve nötr akımını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
