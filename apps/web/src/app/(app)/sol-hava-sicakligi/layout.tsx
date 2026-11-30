import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/sol-hava-sicakligi", "Güneş ışınımı ve gökyüzü ışınım kaybını dış hava sıcaklığıyla eşdeğer tek bir sıcaklığa indirger; dış duvar/çatı soğutma yükü hesabının girdisi.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
