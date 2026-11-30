import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/notr-topraklama-direnci-secimi", "Faz gerilimi ve hedeflenen sınırlı toprak arıza akımından, jeneratör/trafo nötr topraklama direncini (NGR) hesaplar; arıza anındaki direnç güç kaybını bilgi amaçlı verir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
