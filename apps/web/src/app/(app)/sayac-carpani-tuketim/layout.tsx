import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/sayac-carpani-tuketim", "Akım ve gerilim trafolu sayaçta endeks farkından, trafo oranlarını çarparak gerçek tüketimi hesaplar; endeks taşmasını düzeltir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
