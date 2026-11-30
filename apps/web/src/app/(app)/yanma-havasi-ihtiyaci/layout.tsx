import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/yanma-havasi-ihtiyaci", "Yakıt debisi, teorik hava/yakıt oranı ve fazla hava katsayısından, kazan/brülör için gerekli yanma havası debisini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
