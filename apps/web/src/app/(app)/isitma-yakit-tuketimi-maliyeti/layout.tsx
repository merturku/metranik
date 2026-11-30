import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/isitma-yakit-tuketimi-maliyeti", "Yıllık ısı ihtiyacını, yakıtın alt ısıl değeri ve kazan/sistem verimini kullanarak yıllık yakıt tüketimine ve maliyetine çevirir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
