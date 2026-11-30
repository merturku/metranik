import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/akim-trafosu-primer-akim-secimi", "İşletme akımı ve tasarım payından gereken en küçük primer akımı bulur, IEC standart primer akım serisinden (10; 12,5; 15; 20; 25; 30; 40; 50; 60; 75 × 10ⁿ) seçer ve dönüşüm oranı ile yüklenme yüzdesini verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
