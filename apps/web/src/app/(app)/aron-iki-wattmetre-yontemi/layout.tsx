import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/aron-iki-wattmetre-yontemi", "İki wattmetre okumasından 3 telli üç fazlı yükün aktif, reaktif ve görünen gücünü ile güç faktörünü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
