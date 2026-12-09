import type { CalcModule, CalcResult } from "../types";

// Zincirleme hesap akışı: her adım bir CalcModule'dür; girdilerinin bir kısmı kullanıcıdan (alanlar),
// bir kısmı önceki adımların sonuçlarından (turet) gelir. Tüm sayılar yine modül motorundan üretilir (§3).
export interface AkisAlan {
  key: string;
  label: string;
  type: "number" | "select";
  options?: { value: string; label: string }[];
  step?: number;
  min?: number;
  varsayilan: number | string;
}

/** Adım id → alan anahtarı → kullanıcı değeri (sayısal alanlar sayıya çevrilmiş, varsayılanlarla tamamlanmış). */
export type AkisSayisalGirdi = Record<string, Record<string, number | string>>;

export interface AkisTuretilen {
  etiket: string;
  deger: number;
  birim: string;
}

export interface AkisAdim {
  id: string;
  baslik: string;
  aciklama: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  modul: CalcModule<any, any>;
  alanlar: AkisAlan[];
  /** Önceki adım sonuçlarından bu adımın modül girdileri. */
  turet?: (onceki: Record<string, CalcResult<unknown>>, girdi: AkisSayisalGirdi) => Record<string, number | string>;
  /** Kullanıcıya "önceki adımdan geldi" diye gösterilecek bilgi satırları. */
  turetilenBilgi?: (onceki: Record<string, CalcResult<unknown>>) => AkisTuretilen[];
  anaDeger: string;
  birim: string;
  ondalik: number;
}

export interface AkisTanim {
  id: string;
  baslik: string;
  aciklama: string;
  adimlar: AkisAdim[];
}

export type AkisDegerleri = Record<string, Record<string, string | number>>;

export type AkisAdimSonucu =
  | { durum: "tamam"; adim: AkisAdim; sonuc: CalcResult<unknown>; girdi: Record<string, unknown>; turetilen: AkisTuretilen[] }
  | { durum: "hata"; adim: AkisAdim; mesaj: string }
  | { durum: "bekliyor"; adim: AkisAdim };

function sayiyaCevir(v: string | number): number {
  return typeof v === "number" ? v : Number(String(v).trim().replace(",", "."));
}

export function akisVarsayilanlari(tanim: AkisTanim): AkisDegerleri {
  const out: AkisDegerleri = {};
  for (const a of tanim.adimlar) {
    out[a.id] = Object.fromEntries(a.alanlar.map((f) => [f.key, f.varsayilan]));
  }
  return out;
}

/** Adımları sırayla çalıştırır; bir adım hata verirse sonrakiler "bekliyor" kalır. */
export function akisCalistir(tanim: AkisTanim, degerler: AkisDegerleri): AkisAdimSonucu[] {
  const sonuclar: AkisAdimSonucu[] = [];
  const onceki: Record<string, CalcResult<unknown>> = {};
  const girdiler: AkisSayisalGirdi = {};
  for (const a of tanim.adimlar) {
    girdiler[a.id] = Object.fromEntries(
      a.alanlar.map((f) => {
        const v = degerler[a.id]?.[f.key] ?? f.varsayilan;
        return [f.key, f.type === "number" ? sayiyaCevir(v) : v];
      }),
    );
  }
  let durdu = false;
  for (const adim of tanim.adimlar) {
    if (durdu) {
      sonuclar.push({ durum: "bekliyor", adim });
      continue;
    }
    const girilen = degerler[adim.id] ?? {};
    const payload: Record<string, unknown> = {};
    for (const f of adim.alanlar) {
      const v = girilen[f.key] ?? f.varsayilan;
      payload[f.key] = f.type === "number" ? sayiyaCevir(v) : v;
    }
    try {
      Object.assign(payload, adim.turet ? adim.turet(onceki, girdiler) : {});
      const ayr = adim.modul.inputSchema.safeParse(payload);
      if (!ayr.success) {
        sonuclar.push({ durum: "hata", adim, mesaj: ayr.error.issues.map((i) => i.message).join("; ") || "Girdileri kontrol edin." });
        durdu = true;
        continue;
      }
      const sonuc = adim.modul.compute(ayr.data) as CalcResult<unknown>;
      onceki[adim.id] = sonuc;
      sonuclar.push({ durum: "tamam", adim, sonuc, girdi: payload, turetilen: adim.turetilenBilgi ? adim.turetilenBilgi(onceki) : [] });
    } catch (e) {
      sonuclar.push({ durum: "hata", adim, mesaj: e instanceof Error ? e.message : "Hesaplanamadı." });
      durdu = true;
    }
  }
  return sonuclar;
}
