"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { akisCalistir, akisVarsayilanlari, type AkisAdimSonucu, type AkisAlan } from "@metranik/core-calc";
import { akisBul } from "@/lib/akislar";
import { firmaGetir, firmaCsvSatirlari } from "@/lib/firma";
import { FirmaBasligi } from "@/components/firma-basligi";
import { csvOlustur, dosyaIndir, hesapKaydet, projeAdlari, type SatirDeger } from "@/lib/projeler";
import { Body, ButtonSecondary, Caption, Card, Headline, Input, InputLabel } from "@/components/design-system";

function metin(v: unknown, d = 4): string {
  return typeof v === "number" ? (Number.isFinite(v) ? v.toFixed(d) : "—") : String(v);
}

function anaDegerMetni(s: Extract<AkisAdimSonucu, { durum: "tamam" }>): string {
  const v = (s.sonuc.value as Record<string, unknown>)[s.adim.anaDeger];
  const n = v === null || v === undefined ? NaN : Number(v);
  return Number.isFinite(n) ? n.toFixed(s.adim.ondalik) : "—";
}

export function AkisPage({ id }: { id: string }) {
  const tanim = akisBul(id);
  const [degerler, setDegerler] = useState(() => (tanim ? akisVarsayilanlari(tanim) : {}));
  const [bildirim, setBildirim] = useState<string | null>(null);

  const sonuclar = useMemo(() => (tanim ? akisCalistir(tanim, degerler) : []), [tanim, degerler]);
  if (!tanim) return <Body className="p-6">Akış bulunamadı.</Body>;

  function degistir(adimId: string, f: AkisAlan, v: string) {
    setDegerler((o) => ({ ...o, [adimId]: { ...o[adimId], [f.key]: v } }));
  }
  function adimla(adimId: string, f: AkisAlan, yon: 1 | -1) {
    const mevcut = Number(String(degerler[adimId]?.[f.key] ?? f.varsayilan).replace(",", ".")) || 0;
    const yeni = mevcut + yon * (f.step ?? 1);
    degistir(adimId, f, String(Number((f.min !== undefined ? Math.max(f.min, yeni) : yeni).toFixed(6))));
  }

  const tamam = sonuclar.filter((s): s is Extract<AkisAdimSonucu, { durum: "tamam" }> => s.durum === "tamam");

  function girdiSatirlari(): SatirDeger[] {
    return tanim!.adimlar.flatMap((a) =>
      a.alanlar.map((f) => {
        const ham = String(degerler[a.id]?.[f.key] ?? f.varsayilan);
        return { etiket: `${a.baslik} — ${f.label}`, deger: f.type === "select" ? (f.options?.find((o) => o.value === ham)?.label ?? ham) : ham };
      }),
    );
  }
  function araSatirlari(): SatirDeger[] {
    return tamam.flatMap((s) => [
      ...s.turetilen.map((t) => ({ etiket: `${s.adim.baslik} ← ${t.etiket}`, deger: `${metin(t.deger, 3)} ${t.birim}` })),
      { etiket: `${s.adim.baslik} SONUÇ`, deger: `${anaDegerMetni(s)} ${s.adim.birim}` },
      ...Object.entries(s.sonuc.intermediates).map(([k, v]) => ({ etiket: `${s.adim.baslik} · ${k}`, deger: metin(v) })),
    ]);
  }
  function ozet(): string {
    return tamam.map((s) => `${s.adim.baslik.replace(/^\d+\.\s*/, "")}: ${anaDegerMetni(s)} ${s.adim.birim}`).join(" | ");
  }

  function excelIndir() {
    const satirlar: string[][] = [
      ...firmaCsvSatirlari(firmaGetir()),
      ["Metranik", tanim!.baslik],
      ["Tarih", new Date().toLocaleDateString("tr-TR")],
      [],
      ["GİRDİLER", ""],
      ...girdiSatirlari().map((s) => [s.etiket, s.deger]),
      [],
      ["SONUÇLAR VE ARA DEĞERLER", ""],
      ...araSatirlari().map((s) => [s.etiket, s.deger]),
      [],
      ["Standartlar", Array.from(new Set(tamam.flatMap((s) => s.sonuc.standardsUsed))).join("; ")],
      ["Not", "Ön boyutlandırmadır; nihai karar mühendis kontrolü gerektirir."],
    ];
    dosyaIndir(`${tanim!.id}.csv`, csvOlustur(satirlar));
  }
  function kaydet() {
    const proje = window.prompt("Hangi projeye kaydedilsin?", projeAdlari()[0] ?? "Projem");
    if (!proje || !proje.trim()) return;
    const ok = hesapKaydet({
      proje: proje.trim(),
      moduleId: tanim!.id,
      title: tanim!.baslik,
      href: `/akis/${tanim!.id}`,
      standart: Array.from(new Set(tamam.flatMap((s) => s.sonuc.standardsUsed))).join(", "),
      sonuc: ozet(),
      girdiler: girdiSatirlari(),
      araDegerler: araSatirlari(),
    });
    setBildirim(ok ? `“${proje.trim()}” projesine kaydedildi.` : "Kaydedilemedi: tarayıcı depolaması kapalı.");
    setTimeout(() => setBildirim(null), 4000);
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-[1140px] px-6 pt-6">
        <nav className="flex flex-wrap items-center gap-1.5">
          <Link href="/uygulama" className="text-caption text-text-tertiary hover:text-text-primary">Panel</Link>
          <span aria-hidden className="text-caption text-text-tertiary">/</span>
          <Link href="/akis" className="text-caption text-text-tertiary hover:text-text-primary">Akışlar</Link>
          <span aria-hidden className="text-caption text-text-tertiary">/</span>
          <Caption className="text-text-secondary">{tanim.baslik}</Caption>
        </nav>
      </div>

      <main className="mx-auto w-full max-w-[1140px] flex-1 px-6 py-6">
        <Caption className="uppercase text-text-tertiary">Zincirleme hesap akışı</Caption>
        <Headline className="mt-2">{tanim.baslik}</Headline>
        <Body className="mt-2 max-w-[70ch] text-text-secondary">{tanim.aciklama}</Body>

        <div className="mt-6 flex flex-col gap-6">
          {sonuclar.map((s) => {
            const a = s.adim;
            return (
              <Card key={a.id} className={`border-l-4 ${s.durum === "tamam" ? "border-l-accent" : s.durum === "hata" ? "border-l-danger" : "border-l-border"}`}>
                <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
                  <div>
                    <Caption className="uppercase text-text-tertiary block">{a.baslik}</Caption>
                    <Body className="mt-1 text-text-secondary">{a.aciklama}</Body>
                    {a.alanlar.length > 0 && (
                      <div className="no-print mt-4 flex flex-col gap-4">
                        {a.alanlar.map((f) => {
                          const fid = `${a.id}-${f.key}`;
                          const v = degerler[a.id]?.[f.key] ?? f.varsayilan;
                          return (
                            <div key={f.key}>
                              <InputLabel htmlFor={fid}>{f.label}</InputLabel>
                              {f.type === "select" ? (
                                <select
                                  id={fid}
                                  value={v}
                                  onChange={(e) => degistir(a.id, f, e.target.value)}
                                  className="w-full rounded-md border border-border bg-surface px-4 py-3 text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                                >
                                  {f.options?.map((o) => (
                                    <option key={o.value} value={o.value}>{o.label}</option>
                                  ))}
                                </select>
                              ) : (
                                <div className="flex items-stretch gap-sm">
                                  <button type="button" onClick={() => adimla(a.id, f, -1)} aria-label={`${f.label} azalt`} className="w-9 shrink-0 rounded-md border border-border text-text-secondary hover:border-accent hover:text-accent-text">−</button>
                                  <Input
                                    id={fid}
                                    type="text"
                                    inputMode="decimal"
                                    value={v}
                                    onChange={(e) => {
                                      if (/^-?[0-9]*[.,]?[0-9]*$/.test(e.target.value)) degistir(a.id, f, e.target.value);
                                    }}
                                    className="text-center"
                                  />
                                  <button type="button" onClick={() => adimla(a.id, f, 1)} aria-label={`${f.label} artır`} className="w-9 shrink-0 rounded-md border border-border text-text-secondary hover:border-accent hover:text-accent-text">+</button>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div>
                    {s.durum === "tamam" && (
                      <>
                        {s.turetilen.length > 0 && (
                          <ul className="mb-3 flex flex-wrap gap-2">
                            {s.turetilen.map((t) => (
                              <li key={t.etiket} className="rounded-[2px] border border-border px-2.5 py-1 text-caption text-text-secondary">
                                ← {t.etiket}: <span className="font-mono text-text-primary">{metin(t.deger, 2)} {t.birim}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-4xl font-semibold tabular-nums text-text-primary">{anaDegerMetni(s)}</span>
                          <span className="text-body font-medium text-text-secondary">{a.birim}</span>
                        </div>
                        <details className="mt-3">
                          <summary className="cursor-pointer text-caption text-text-tertiary">Ara değerler ve standart</summary>
                          <dl className="mt-2 divide-y divide-border">
                            {Object.entries(s.sonuc.intermediates).map(([k, v]) => (
                              <div key={k} className="flex items-center justify-between py-1.5">
                                <dt className="text-body text-text-secondary">{k}</dt>
                                <dd className="font-mono tabular-nums text-body text-text-primary">{metin(v)}</dd>
                              </div>
                            ))}
                          </dl>
                          {s.sonuc.standardsUsed.length > 0 && <Caption className="mt-2 block text-text-tertiary">{s.sonuc.standardsUsed.join(", ")}</Caption>}
                        </details>
                      </>
                    )}
                    {s.durum === "hata" && <Body className="text-error">Bu adımda girdi hatası: {s.mesaj}</Body>}
                    {s.durum === "bekliyor" && <Body className="text-text-tertiary">Önceki adımdaki hata düzeltilince hesaplanır.</Body>}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="print-only mt-6 border-t border-border pt-4">
          <FirmaBasligi />
          <Caption className="uppercase mb-2 block">{tanim.baslik} · {new Date().toLocaleDateString("tr-TR")} · metranik.vercel.app</Caption>
        </div>

        <p className="mt-6 border-t border-border pt-4 text-caption text-text-tertiary">
          Ön boyutlandırmadır; nihai karar mühendis kontrolü gerektirir. Boru kaybı yalnız girilen kritik devre uzunluğunu kapsar; armatür ve ekipman kayıpları ayrıca eklenmelidir.
        </p>

        <div className="no-print mt-4 flex flex-wrap items-center gap-2">
          <ButtonSecondary type="button" onClick={() => window.print()}>PDF indir</ButtonSecondary>
          <ButtonSecondary type="button" onClick={excelIndir}>Excel</ButtonSecondary>
          <ButtonSecondary type="button" onClick={kaydet}>Kaydet</ButtonSecondary>
          {bildirim && <span role="status" className="text-caption text-text-secondary">{bildirim}</span>}
        </div>
      </main>
    </div>
  );
}
