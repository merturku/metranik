import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/klima-kapasite-secimi", "Oda alanına ve kişi sayısına göre gerekli klima (split) soğutma kapasitesini ön boyutlandırma kuralıyla hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
