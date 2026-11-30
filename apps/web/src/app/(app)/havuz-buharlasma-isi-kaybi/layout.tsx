import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/havuz-buharlasma-isi-kaybi", "Kapalı (iç mekân) havuzda su yüzeyinden buharlaşan su miktarını, bunun havuz suyundan çektiği ısıyı ve günlük su kaybını; su ve hava sıcaklığı, bağıl nem ve havuzun kullanım yoğunluğuna göre hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
