import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ev-yatirim-npv-geri-odeme", "Sabit yıllık tasarruflu bir enerji/tasarruf yatırımının net bugünkü değerini, iskontolu geri ödemesini ve iç verim oranını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
