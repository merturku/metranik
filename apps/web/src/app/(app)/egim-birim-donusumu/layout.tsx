import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/egim-birim-donusumu", "Eğimi derece, yüzde ve 1:n oranı arasında çevirir; rampa, çatı ve drenaj eğimlerinde kullanılır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
