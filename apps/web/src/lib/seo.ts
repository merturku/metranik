import type { Metadata } from "next";
import { TUM_MODULLER } from "@/lib/modules";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://metranik.vercel.app";
const OG_GORSEL = { url: "/og.png", width: 1200, height: 630, alt: "Metranik — Mühendislik Hesap Platformu" };

/** Yuvarlatılmış modül sayısı ("640+"): pazarlama metinlerinde katalogla birlikte güncel kalır. */
export function modulSayisiMetni(): string {
  return `${Math.floor(TUM_MODULLER.length / 10) * 10}+`;
}

/**
 * Hesap modülü sayfalarının başlık/açıklama/OG/canonical bilgisi.
 * Başlık ve standart katalogdan (modules.ts) gelir; açıklama sayfanın kendi metnidir.
 */
export function modulMeta(href: string, aciklama: string): Metadata {
  const m = TUM_MODULLER.find((x) => x.href === href);
  const baslik = m ? `${m.title} — Metranik` : "Metranik";
  const standart = m?.standard && m.standard !== "—" ? ` Standart: ${m.standard}.` : "";
  const description = `${aciklama}${standart} Ücretsiz, üyeliksiz, tarayıcıda çalışır.`;
  return {
    title: baslik,
    description,
    alternates: { canonical: href },
    openGraph: { type: "website", locale: "tr_TR", siteName: "Metranik", title: baslik, description, url: href, images: [OG_GORSEL] },
    twitter: { card: "summary_large_image", title: baslik, description, images: [OG_GORSEL.url] },
  };
}

export { OG_GORSEL };
