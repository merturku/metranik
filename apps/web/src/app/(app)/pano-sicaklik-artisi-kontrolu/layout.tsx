import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/pano-sicaklik-artisi-kontrolu", "Pano içi ölçülen sıcaklık ile ortam sıcaklığı farkı, izin verilen sıcaklık artışını (K) aşmamalı.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
