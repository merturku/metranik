import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/hendek-kazi-hacmi", "Şevli hendeğin kesit alanını, kazı hacmini, üst genişliğini ve kabarma payıyla gevşek hacmi hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
