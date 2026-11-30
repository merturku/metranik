import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kondansator-depolanan-enerji", "Kapasiteye ve gerilime göre kondansatörde depolanan elektrik enerjisini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
