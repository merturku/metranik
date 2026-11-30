import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/kar-surukleme-yuku", "Parapet/duvar gibi bir engelin yanında biriken kar sürüklenmesi için sürükleme katsayısını ve yerel ek kar yükünü hesaplar. Kar Yükü Hesabı modülünün verdiği düzgün yayılı yükün üstüne, engel yakınında eklenir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
