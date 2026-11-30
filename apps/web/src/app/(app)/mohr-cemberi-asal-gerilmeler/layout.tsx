import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/mohr-cemberi-asal-gerilmeler", "Düzlem gerilme durumunda asal gerilmeleri, asal düzlem açısını, maksimum kayma gerilmesini ve von Mises eşdeğer gerilmesini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
