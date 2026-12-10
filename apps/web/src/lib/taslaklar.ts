// Taslak = girdileri varsayılandan değiştirilmiş ama henüz hesaplanmamış modül.
// Yalnız tarayıcıda (localStorage) tutulur; hesaplanınca otomatik silinir.
const ANAHTAR = "metranik.taslaklar";
const AZAMI = 10;

export interface Taslak {
  moduleId: string;
  title: string;
  href: string; // girdileri sorgu parametresi olarak taşır; açılınca hesaplanır
  timestamp: number;
}

export function taslaklariGetir(): Taslak[] {
  if (typeof window === "undefined") return [];
  try {
    const ham = window.localStorage.getItem(ANAHTAR);
    const liste = ham ? (JSON.parse(ham) as Taslak[]) : [];
    return Array.isArray(liste) ? liste : [];
  } catch {
    return [];
  }
}

function yaz(liste: Taslak[]) {
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify(liste.slice(0, AZAMI)));
  } catch {
    // depolama kapalı/dolu: taslak özelliği sessizce devre dışı
  }
}

export function taslakKaydet(t: Omit<Taslak, "timestamp">) {
  if (typeof window === "undefined") return;
  const digerleri = taslaklariGetir().filter((x) => x.moduleId !== t.moduleId);
  yaz([{ ...t, timestamp: Date.now() }, ...digerleri]);
}

export function taslakSil(moduleId: string) {
  if (typeof window === "undefined") return;
  const liste = taslaklariGetir();
  const yeni = liste.filter((x) => x.moduleId !== moduleId);
  if (yeni.length !== liste.length) yaz(yeni);
}
