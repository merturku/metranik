import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/evaporatif-sogutma-cikis-sicakligi", "Doğrudan evaporatif (adyabatik) soğutucunun çıkış kuru termometre sıcaklığını giriş kuru/yaş termometre sıcaklığı ve doygunluk veriminden, buna karşılık gelen duyulur soğutma etkisini de hava debisinden hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
