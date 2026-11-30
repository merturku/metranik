import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kazan-kapasitesi-secimi", "Bina ısı yükü, boru kayıpları, ısınma payı ve sıcak su yükünden gereken kazan gücünü ve yakıt giriş gücünü hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
