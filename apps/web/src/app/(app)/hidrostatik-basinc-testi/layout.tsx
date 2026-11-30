import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/hidrostatik-basinc-testi", "Boru hattı çalışma basıncının üzerinde su ile basınçlandırılıp süre boyunca bekletilir; sızıntı/basınç düşüşü aranır. Kriter: uygulanan basınç ≥ gerekli, süre ≥ minimum ve basınç düşüşü izin verilenin altında ise UYGUN.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
