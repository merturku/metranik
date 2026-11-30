import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kontrol-vanasi-otoritesi", "Isıtma-soğutma devresindeki iki yollu kontrol vanasının, tam açıkken oluşturduğu basınç kaybından vana otoritesini hesaplar; kararlı kontrol için gereken Kvs değerini ve buna uyan standart Kvs adımını önerir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
