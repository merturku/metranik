import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/boru-hava-hizi-kontrolu", "Basınçlı hava hattı çapından geçen hava hızını hesaplar ve ISO 4414 standardında önerilen aralıkla karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
