import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kablo-iletken-sicakligi", "Kablonun işletme akımındaki kararlı hâl iletken sıcaklığını, akım taşıma kapasitesine oranla tahmin eder ve izin verilen sıcaklıkla karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
