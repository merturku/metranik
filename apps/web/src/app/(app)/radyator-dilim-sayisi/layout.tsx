import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/radyator-dilim-sayisi", "Odanın ısı kaybını karşılamak için kaç radyatör dilimi (veya panel radyatörde kaç metre) gerektiğini, kombi/kazan gidiş-dönüş suyu sıcaklığına göre düzeltilmiş kapasiteyle hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
