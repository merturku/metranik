import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/gunes-paneli-kapasite-hesabi", "Günlük enerji tüketimine ve güneşlenme saatine göre gerekli güneş paneli (GES) kurulu gücünü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
