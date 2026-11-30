import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/ahsap-kolon-burkulma-kontrolu", "Dikdörtgen kesitli masif ahşap kolon veya dikmenin eksenel basınç altında burkulma kontrolünü yapar: her iki eksen için göreli narinliği ve burkulma azaltma katsayısını hesaplayıp tasarım gerilmesini azaltılmış basınç dayanımıyla karşılaştırır.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
