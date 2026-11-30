import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/gerilim-dusumu-kontrolu", "Ölçülen gerilim düşümü yüzdesi, izin verilen sınırı aşmamalı.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
