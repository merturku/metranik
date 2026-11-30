import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/notr-iletken-kesiti-secimi", "Doğrusal olmayan tek fazlı yüklerde (LED sürücü, UPS, bilgisayar vb.) üçüncü harmonik akımlarının nötr iletkende toplanması nedeniyle gerekli nötr akımını ve kesitini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
