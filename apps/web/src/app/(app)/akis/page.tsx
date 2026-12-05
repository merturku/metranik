import Link from "next/link";
import { AKISLAR } from "@/lib/akislar";
import { Body, Caption, Card, Headline } from "@/components/design-system";

export const metadata = {
  title: "Hesap Akışları — Metranik",
  description: "Birden çok modülü zincirleyen mühendislik akışları: tek formdan bir sonraki hesaba otomatik aktarım.",
};

export default function AkislarSayfasi() {
  return (
    <main className="mx-auto w-full max-w-[1140px] flex-1 px-6 py-8">
      <Caption className="uppercase text-text-tertiary">Zincirleme hesap</Caption>
      <Headline className="mt-2">Hesap Akışları</Headline>
      <Body className="mt-2 max-w-[70ch] text-text-secondary">
        Bir hesabın çıktısı bir sonrakinin girdisi olur. Tek sayfada baştan sona ön boyutlandırma yapın, tek rapor alın.
      </Body>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {AKISLAR.map((a) => (
          <Link key={a.id} href={`/akis/${a.id}`}>
            <Card className="h-full transition-colors hover:border-accent">
              <Caption className="uppercase text-text-tertiary block">{a.adimlar.length} adım</Caption>
              <p className="mt-1 text-lg font-semibold text-text-primary">{a.baslik}</p>
              <Body className="mt-2 text-text-secondary">{a.aciklama}</Body>
              <Caption className="mt-3 block text-text-tertiary">{a.adimlar.map((x) => x.baslik.replace(/^\d+\.\s*/, "")).join(" → ")}</Caption>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
