import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/hava-karisim-noktasi", "Klima santralinin karışım kutusunda taze hava ile dönüş havası gibi iki hava akımı karıştığında oluşan karışım havasının kuru ve yaş termometre sıcaklığını, nem oranını, entalpisini ve bağıl nemini hesaplar; karışımın doyma eğrisini aşıp sis oluşturup oluşturmadığını kontrol eder.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
