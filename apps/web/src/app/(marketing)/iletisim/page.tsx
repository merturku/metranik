import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "İletişim — Metranik",
  description: "Metranik ile iletişime geçin: hata bildirimi, öneri ve reklam/sponsorluk talepleri.",
  alternates: { canonical: "/iletisim" },
};

// İletişim adresi kodda sabit tutulmaz; dağıtım ortamında NEXT_PUBLIC_CONTACT_EMAIL ile verilir.
const EPOSTA = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();

export default function IletisimSayfasi() {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-16">
      <h1 className="text-2xl font-bold tracking-tight text-text-primary">İletişim</h1>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-text-secondary">
        <section>
          <h2 className="text-base font-semibold text-text-primary">Bize ulaşın</h2>
          {EPOSTA ? (
            <p className="mt-2">
              Hata bildirimi, öneri ve reklam/sponsorluk talepleri için:{" "}
              <a href={`mailto:${EPOSTA}`} className="text-accent-text underline">{EPOSTA}</a>
            </p>
          ) : (
            <p className="mt-2">
              İletişim kanalımız henüz yayında değil. Beta sürümü boyunca geri bildirim adresi açıldığında bu sayfada
              görünecek.
            </p>
          )}
        </section>

        <section>
          <h2 className="text-base font-semibold text-text-primary">Hata bildirirken</h2>
          <p className="mt-2">Hatanın hızlı doğrulanması için lütfen şunları ekleyin:</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Modülün adı veya sayfa adresi,</li>
            <li>Girdiğiniz değerler (sayfadaki “Paylaş” bağlantısı girdileri taşır),</li>
            <li>Beklediğiniz sonuç ve dayandığınız kaynak (standart, kitap veya el hesabı).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-text-primary">Kişisel veri</h2>
          <p className="mt-2">
            Yazışmalarda gizli proje bilgisi veya kişisel veri paylaşmamanızı öneririz. Ayrıntılar için{" "}
            <Link href="/kvkk" className="text-accent-text underline">Kullanım Koşulları &amp; KVKK</Link> sayfasına bakın.
          </p>
        </section>
      </div>
    </div>
  );
}
