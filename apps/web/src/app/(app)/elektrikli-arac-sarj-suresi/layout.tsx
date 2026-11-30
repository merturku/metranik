import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/elektrikli-arac-sarj-suresi", "Batarya kapasitesi, mevcut şarj oranı, şarj gücü ve şarj veriminden elektrikli aracın tam şarj olması için gereken süreyi hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
