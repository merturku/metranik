import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/chiller-kondenser-su-debisi", "Su soğutmalı chiller'ın kondenserden atacağı ısıyı ve kule/kondenser devresi su debisini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
