import type { Metadata } from "next";
import Link from "next/link";
import { modulSayisiMetni } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Hakkında — Metranik",
  description: "Metranik nedir, hesaplar nasıl yapılır, hangi sınırlar geçerli: mühendislik hesap platformunun çalışma ilkeleri.",
  alternates: { canonical: "/hakkinda" },
};

export default function HakkindaSayfasi() {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-16">
      <h1 className="text-2xl font-bold tracking-tight text-text-primary">Hakkında</h1>
      <p className="mt-2 text-sm text-text-tertiary">Beta sürümü</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-text-secondary">
        <section>
          <h2 className="text-base font-semibold text-text-primary">Metranik nedir?</h2>
          <p className="mt-2">
            Metranik; mekanik, elektrik, inşaat ve günlük yaşam (ev) alanlarında {modulSayisiMetni()} hesap modülü sunan,
            tarayıcıda çalışan ve ücretsiz bir mühendislik hesap platformudur. Hedef kitle; MEP, mekanik, elektrik ve
            inşaat mühendisleri, teknik ofis çalışanları, denetçiler ve ev sahipleridir.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-text-primary">Hesaplar nasıl yapılır?</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              Her hesap, gerçek bir mühendislik ilişkisine veya standart yöntemine dayanır; sonuç ekranında
              kullanılan standart ve yöntem belirtilir. Standart metinleri kopyalanmaz, yalnızca madde ve yönteme atıf yapılır.
            </li>
            <li>
              Hesap motoru deterministiktir: aynı girdi her zaman aynı sonucu verir. Yapay zekâ sayı üretmez; sayıyı her
              zaman hesap motoru üretir.
            </li>
            <li>
              Her modül, standarttan veya ders kitabından alınmış çözümlü bir örnekle ya da bağımsız bir el hesabıyla
              otomatik olarak test edilir. Ara değerler sonuçla birlikte gösterilir, böylece türetim denetlenebilir.
            </li>
            <li>
              Tablo değerleri (örneğin asgari yalıtım direnci, ulusal ek katsayıları) içeren modüllerde, değerin yerel
              baskıdan teyit edilmesi gerektiği ilgili sayfada belirtilir.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-text-primary">Sınırlar</h2>
          <p className="mt-2">
            Metranik bir ön boyutlandırma ve kontrol aracıdır. <strong className="text-text-primary">Nihai karar mühendis
            kontrolü gerektirir</strong>; sonuçlar proje sorumluluğunu, yürürlükteki yönetmelikleri veya üretici
            verilerini yerine koymaz. Her sonuç ekranında bu uyarı yer alır. Beta sürümünde hata bulunabilir; bulursanız{" "}
            <Link href="/iletisim" className="text-accent-text underline">bildirin</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-text-primary">Veri ve gizlilik</h2>
          <p className="mt-2">
            Hesaplar tarayıcınızda çalışır; girdiğiniz değerler hesaplama için sunucuya gönderilmez. Kayıtlı hesaplarınız
            yalnızca cihazınızda tutulur. Üyelik isteğe bağlıdır ve yalnızca siz istediğinizde buluta yedekleme yapılır.
            Ayrıntılar için{" "}
            <Link href="/kvkk" className="text-accent-text underline">Kullanım Koşulları &amp; KVKK</Link> sayfasına bakın.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-text-primary">Başlarken</h2>
          <p className="mt-2">
            <Link href="/uygulama" className="text-accent-text underline">Kontrol Merkezi</Link>’nden bir modül seçin ya da
            arama kutusuna ihtiyacınızı yazın.
          </p>
        </section>
      </div>
    </div>
  );
}
