import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kablo-ortam-sicakligi-duzeltme-katsayisi", "Ortam sıcaklığı referanstan farklı olduğunda kablo akım taşıma kapasitesine uygulanacak sıcaklık düzeltme katsayısını yalıtım türüne göre hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
