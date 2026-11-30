import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ev-korkuluk-balustr-sayisi", "Korkuluk açıklığına, balüstr kalınlığına ve izin verilen azami boşluğa göre gereken balüstr adedini ve gerçekleşen net boşluğu hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
