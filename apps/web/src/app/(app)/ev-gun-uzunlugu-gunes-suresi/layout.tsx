import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ev-gun-uzunlugu-gunes-suresi", "Enlem ve yılın gününe göre gün uzunluğunu ve yerel güneş saatiyle doğuş/batış zamanlarını hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
