import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/havuz-klor-dozaji", "Havuz suyundaki serbest klor değerini ölçülen değerden hedef değere çıkarmak için kaç kilogram (katı) veya litre (sıvı) klor ürünü eklenmesi gerektiğini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
