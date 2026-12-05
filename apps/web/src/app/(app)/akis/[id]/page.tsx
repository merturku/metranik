import { notFound } from "next/navigation";
import { AKISLAR, akisBul } from "@/lib/akislar";
import { AkisPage } from "@/components/akis-page";

export function generateStaticParams() {
  return AKISLAR.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = akisBul(id);
  return a ? { title: `${a.baslik} — Metranik`, description: a.aciklama } : {};
}

export default async function Sayfa({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!akisBul(id)) notFound();
  return <AkisPage id={id} />;
}
