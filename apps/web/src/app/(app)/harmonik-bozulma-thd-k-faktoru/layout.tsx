import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/harmonik-bozulma-thd-k-faktoru", "Ölçülen harmonik akım bileşenlerinden toplam harmonik bozulmayı (THDI), toplam efektif akımı, trafo seçimi için K-faktörünü ve üçün katı harmoniklerin nötrde oluşturduğu akımı hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
