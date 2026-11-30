import { modulMeta } from "@/lib/seo";

export const metadata = modulMeta("/yangin-suyu-deposu-hacmi", "Tehlike sınıfının tasarım yoğunluğu ve tasarım alanından çalışan sprinkler sayısını, sprinkler başına asgari debi ve basıncı, sprinkler + hortum (yangın dolabı/hidrant) toplam debisini ve çalışma süresi boyunca gereken yangın suyu deposu hacmini hesaplar.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
