import type { Metadata } from "next";
import Link from "next/link";
import { MarketingNav } from "@/components/marketing-nav";
import { KvkkBanner } from "@/components/kvkk-banner";
import { SwKayit } from "@/components/sw-kayit";
import { OG_GORSEL, SITE_URL, modulSayisiMetni } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Metranik — Mühendislik Hesap Platformu",
  description: `Mekanik, elektrik, inşaat ve ev hesapları için standart atıflı, ücretsiz mühendislik hesap platformu: ${modulSayisiMetni()} modül, IFC metraj, PDF ve Excel çıktısı.`,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Metranik",
    title: "Metranik — Mühendislik Hesap Platformu",
    description: `${modulSayisiMetni()} standart atıflı mühendislik hesap modülü. Üyeliksiz, ücretsiz, tarayıcıda çalışır.`,
    images: [OG_GORSEL],
  },
  twitter: { card: "summary_large_image", images: [OG_GORSEL.url] },
};

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bp-grid font-sans text-text-primary">
        <div aria-hidden className="pointer-events-none fixed inset-2 z-[110] sm:inset-5 border-2 border-line" />
        <div aria-hidden className="pointer-events-none fixed inset-3.5 z-[110] sm:inset-7 border border-line/55" />
        <MarketingNav />
        <div className="pt-[124px]">{children}</div>

        <footer className="border-t border-border px-10 py-10">
          <div className="mx-auto flex max-w-[1140px] flex-col items-center gap-5 text-center">
            <span className="font-display text-xl font-bold tracking-[0.04em]">
              <span className="text-white">METRA</span>
              <span className="text-accent-text">NİK</span>
            </span>
            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-text-secondary">
              <a href="/rehber" className="transition-colors duration-300 hover:text-text-primary">
                Hesap Rehberleri
              </a>
              <a href="/daire-teslim-kontrol-listesi" className="transition-colors duration-300 hover:text-text-primary">
                Daire Teslim Listesi
              </a>
              <a href="/#kimin-icin" className="transition-colors duration-300 hover:text-text-primary">
                Kimin İçin
              </a>
              <a href="/#yol-haritasi" className="transition-colors duration-300 hover:text-text-primary">
                Yol Haritası
              </a>
              <Link href="/uygulama" className="transition-colors duration-300 hover:text-text-primary">
                Modüller
              </Link>
              <Link href="/hakkinda" className="transition-colors duration-300 hover:text-text-primary">
                Hakkında
              </Link>
              <Link href="/iletisim" className="transition-colors duration-300 hover:text-text-primary">
                İletişim
              </Link>
              <Link href="/kvkk" className="transition-colors duration-300 hover:text-text-primary">
                KVKK
              </Link>
            </nav>
            <p className="w-full max-w-[640px] text-xs text-text-tertiary">
              Beta sürümü · Ön boyutlandırma aracıdır; nihai karar mühendis kontrolü gerektirir.
            </p>
          </div>
        </footer>
        <KvkkBanner />
        <SwKayit />
      </body>
    </html>
  );
}
