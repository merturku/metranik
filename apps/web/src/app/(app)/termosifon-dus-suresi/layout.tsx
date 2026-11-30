import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/termosifon-dus-suresi", "Termosifon veya boylerdeki sıcak suyun, şebeke suyuyla karıştırılıp istenen duş sıcaklığında kaç dakika yeteceğini ve depodan çekilen sıcak su debisini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
