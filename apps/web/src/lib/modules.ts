export interface ModuleEntry {
  id: string;
  title: string;
  href: string;
  standard: string;
}

export interface ModuleSubGroup {
  label: string;
  modules: ModuleEntry[];
}

export interface ModuleGroup {
  label: string;
  subgroups: ModuleSubGroup[];
}

const ISITMA_YUKU: ModuleEntry = { id: "isitma-yuku-ts825", title: "Isıtma Yükü", href: "/isitma-yuku", standard: "TS 825" };
const SOGUTMA_YUKU: ModuleEntry = { id: "sogutma-yuku", title: "Soğutma Yükü", href: "/sogutma-yuku", standard: "—" };
const HIDRONIK_SU_DEBISI: ModuleEntry = {
  id: "hidronik-su-debisi",
  title: "Hidronik Su Debisi",
  href: "/hidronik-su-debisi",
  standard: "—",
};
const BORU_BASINC_KAYBI: ModuleEntry = {
  id: "boru-basinc-kaybi",
  title: "Boru Basınç Kaybı",
  href: "/boru-basinc-kaybi",
  standard: "—",
};
const POMPA_SECIMI: ModuleEntry = { id: "pompa-secimi", title: "Pompa Seçimi", href: "/pompa-secimi", standard: "—" };
const GENLESME_TANKI: ModuleEntry = {
  id: "genlesme-tanki",
  title: "Genleşme Tankı",
  href: "/genlesme-tanki",
  standard: "—",
};
const SICAK_SU_BOYLER: ModuleEntry = {
  id: "sicak-su-boyler-din4708",
  title: "Sıcak Su / Boyler",
  href: "/sicak-su-boyler",
  standard: "—",
};
const KANAL_BOYUTLANDIRMA: ModuleEntry = {
  id: "kanal-boyutlandirma-smacna",
  title: "Kanal Boyutlandırma",
  href: "/kanal-boyutlandirma",
  standard: "SMACNA",
};
const TAZE_HAVA_DEBISI: ModuleEntry = {
  id: "taze-hava-ashrae62",
  title: "Taze Hava Debisi",
  href: "/taze-hava-debisi",
  standard: "ASHRAE 62.1",
};
const SPRINKLER: ModuleEntry = {
  id: "sprinkler-nfpa13",
  title: "Sprinkler Debi/Basınç",
  href: "/sprinkler",
  standard: "NFPA 13",
};
const KABLO_KESITI: ModuleEntry = {
  id: "kablo-kesiti-iec60364",
  title: "Kablo Kesiti + Gerilim Düşümü",
  href: "/kablo-kesiti",
  standard: "IEC 60364",
};
const KISA_DEVRE_AKIMI: ModuleEntry = {
  id: "kisa-devre-akimi",
  title: "Kısa Devre Akımı",
  href: "/kisa-devre-akimi",
  standard: "—",
};
const AYDINLATMA: ModuleEntry = {
  id: "aydinlatma-en12464",
  title: "Aydınlatma (Lüks Yöntemi)",
  href: "/aydinlatma",
  standard: "EN 12464-1",
};
const KOMPANZASYON: ModuleEntry = { id: "kompanzasyon", title: "Kompanzasyon", href: "/kompanzasyon", standard: "—" };
const DEPREM_TABAN_KESME: ModuleEntry = {
  id: "deprem-taban-kesme-tbdy2018",
  title: "Deprem Taban Kesme",
  href: "/deprem-taban-kesme",
  standard: "TBDY 2018",
};
const HIDROSTATIK_BASINC_TESTI: ModuleEntry = {
  id: "hidrostatik-basinc-testi",
  title: "Hidrostatik Basınç Testi",
  href: "/hidrostatik-basinc-testi",
  standard: "ASME B31 / NFPA 13",
};
const TOPRAKLAMA_DIRENCI_TESTI: ModuleEntry = {
  id: "topraklama-direnci-testi",
  title: "Topraklama Direnci Testi",
  href: "/topraklama-direnci-testi",
  standard: "IEC 60364-4-41",
};
const YALITIM_DIRENCI_TESTI: ModuleEntry = {
  id: "yalitim-direnci-testi",
  title: "Yalıtım Direnci Testi",
  href: "/yalitim-direnci-testi",
  standard: "IEC 60364-6",
};
const KESICI_KISA_DEVRE_KONTROLU: ModuleEntry = {
  id: "kesici-kisa-devre-kontrolu",
  title: "Kesici Kısa Devre Kapasitesi Kontrolü",
  href: "/kesici-kisa-devre-kontrolu",
  standard: "IEC 60947-2",
};
const ZEMIN_TASIMA_GUCU_KONTROLU: ModuleEntry = {
  id: "zemin-tasima-gucu-kontrolu",
  title: "Zemin Taşıma Gücü Kontrolü",
  href: "/zemin-tasima-gucu-kontrolu",
  standard: "—",
};
const HAVALANDIRMA_DEBI_KONTROLU: ModuleEntry = {
  id: "havalandirma-debi-kontrolu",
  title: "Havalandırma Debi Kontrolü",
  href: "/havalandirma-debi-kontrolu",
  standard: "—",
};
const BETON_BASINC_DAYANIMI_KONTROLU: ModuleEntry = {
  id: "beton-basinc-dayanimi-kontrolu",
  title: "Beton Basınç Dayanımı Kontrolü",
  href: "/beton-basinc-dayanimi-kontrolu",
  standard: "TS 500 / TS EN 13791",
};
const YANGIN_POMPASI_PERFORMANS_KONTROLU: ModuleEntry = {
  id: "yangin-pompasi-performans-kontrolu",
  title: "Yangın Pompası Performans Kontrolü",
  href: "/yangin-pompasi-performans-kontrolu",
  standard: "NFPA 20",
};
const PANO_SICAKLIK_ARTISI_KONTROLU: ModuleEntry = {
  id: "pano-sicaklik-artisi-kontrolu",
  title: "Pano Sıcaklık Artışı Kontrolü",
  href: "/pano-sicaklik-artisi-kontrolu",
  standard: "IEC 61439",
};
const KAR_YUKU_HESABI: ModuleEntry = {
  id: "kar-yuku-hesabi",
  title: "Kar Yükü Hesabı",
  href: "/kar-yuku-hesabi",
  standard: "EN 1991-1-3",
};
const ASKILAMA_HESABI: ModuleEntry = {
  id: "askilama-hesabi",
  title: "Askılama Hesabı",
  href: "/askilama-hesabi",
  standard: "—",
};
const GERILIM_DUSUMU_KONTROLU: ModuleEntry = {
  id: "gerilim-dusumu-kontrolu",
  title: "Gerilim Düşümü Kontrolü",
  href: "/gerilim-dusumu-kontrolu",
  standard: "IEC 60364-5-52",
};
const RUZGAR_YUKU_HESABI: ModuleEntry = {
  id: "ruzgar-yuku-hesabi",
  title: "Rüzgar Yükü Hesabı",
  href: "/ruzgar-yuku-hesabi",
  standard: "TS EN 1991-1-4",
};
const MERDIVEN_BASAMAK_HESABI: ModuleEntry = {
  id: "merdiven-basamak-hesabi",
  title: "Merdiven Basamak Hesabı",
  href: "/merdiven-basamak-hesabi",
  standard: "Blondel Formülü",
};
const TRAFO_GUC_SECIMI: ModuleEntry = {
  id: "trafo-guc-secimi",
  title: "Trafo Güç Seçimi",
  href: "/trafo-guc-secimi",
  standard: "—",
};
const JENERATOR_SECIMI: ModuleEntry = {
  id: "jenerator-secimi",
  title: "Jeneratör Seçimi",
  href: "/jenerator-secimi",
  standard: "—",
};
const YANGIN_DOLABI_DEBI_BASINC: ModuleEntry = {
  id: "yangin-dolabi-debi-basinc",
  title: "Yangın Dolabı Debi/Basınç",
  href: "/yangin-dolabi-debi-basinc",
  standard: "TS 9811",
};
const KLIMA_KAPASITE_SECIMI: ModuleEntry = {
  id: "klima-kapasite-secimi",
  title: "Klima (Split) Kapasite Seçimi",
  href: "/klima-kapasite-secimi",
  standard: "—",
};
const GUNES_PANELI_KAPASITE_HESABI: ModuleEntry = {
  id: "gunes-paneli-kapasite-hesabi",
  title: "Güneş Paneli (GES) Kapasite Hesabı",
  href: "/gunes-paneli-kapasite-hesabi",
  standard: "—",
};
const SU_DEPOSU_HACMI_HESABI: ModuleEntry = {
  id: "su-deposu-hacmi-hesabi",
  title: "Su Deposu Hacmi Hesabı",
  href: "/su-deposu-hacmi-hesabi",
  standard: "—",
};
const ISI_YALITIM_KALINLIGI_HESABI: ModuleEntry = {
  id: "isi-yalitim-kalinligi-hesabi",
  title: "Isı Yalıtım Kalınlığı Hesabı",
  href: "/isi-yalitim-kalinligi-hesabi",
  standard: "TS 825",
};
const EV_TESISATI_SIGORTA_YUKU_KONTROLU: ModuleEntry = {
  id: "ev-tesisati-sigorta-yuku-kontrolu",
  title: "Ev Tesisatı Sigorta Yükü Kontrolü",
  href: "/ev-tesisati-sigorta-yuku-kontrolu",
  standard: "IEC 60364",
};
const DONATI_KENETLENME_BOYU: ModuleEntry = {
  id: "donati-kenetlenme-boyu",
  title: "Donatı Kenetlenme Boyu",
  href: "/donati-kenetlenme-boyu",
  standard: "TS 500 / TBDY 2018",
};
const CELIK_BULON_SIKMA_MOMENTI: ModuleEntry = {
  id: "celik-bulon-sikma-momenti",
  title: "Çelik Yapı Bulon Sıkma Momenti",
  href: "/celik-bulon-sikma-momenti",
  standard: "TS EN 1090-2",
};
const TAZE_BETON_KALIP_BASINCI: ModuleEntry = {
  id: "taze-beton-kalip-basinci",
  title: "Taze Beton Kalıp Basıncı",
  href: "/taze-beton-kalip-basinci",
  standard: "ACI 347",
};
const KABLO_TAVA_DOLULUK_ORANI: ModuleEntry = {
  id: "kablo-tava-doluluk-orani",
  title: "Kablo Tava Doluluk Oranı",
  href: "/kablo-tava-doluluk-orani",
  standard: "TS EN 61537",
};
const PARATONER_KORUMA_YARICAPI: ModuleEntry = {
  id: "paratoner-koruma-yaricapi",
  title: "Paratoner Koruma Yarıçapı",
  href: "/paratoner-koruma-yaricapi",
  standard: "TS EN 62305",
};
const KOLON_BOYUTLANDIRMA: ModuleEntry = {
  id: "kolon-boyutlandirma",
  title: "Kolon Boyutlandırma (Eksenel Kapasite)",
  href: "/kolon-boyutlandirma",
  standard: "TS 500 / TBDY 2018",
};
const KIRIS_BOYUTLANDIRMA: ModuleEntry = {
  id: "kiris-boyutlandirma",
  title: "Kiriş Boyutlandırma (Moment Kapasitesi)",
  href: "/kiris-boyutlandirma",
  standard: "TS 500 / TBDY 2018",
};
const TEMEL_TASIMA_KAPASITESI_MEYERHOF: ModuleEntry = {
  id: "temel-tasima-kapasitesi-meyerhof",
  title: "Temel Taşıma Kapasitesi (Meyerhof)",
  href: "/temel-tasima-kapasitesi-meyerhof",
  standard: "Meyerhof",
};
const KABLO_AKIM_TASIMA_KAPASITESI_DUZELTMESI: ModuleEntry = {
  id: "kablo-akim-tasima-kapasitesi-duzeltmesi",
  title: "Kablo Akım Taşıma Kapasitesi Düzeltmesi",
  href: "/kablo-akim-tasima-kapasitesi-duzeltmesi",
  standard: "IEC 60364-5-52",
};
const YANGIN_ALGILAMA_LOOP_GERILIM_DUSUMU: ModuleEntry = {
  id: "yangin-algilama-loop-gerilim-dusumu",
  title: "Yangın Algılama Loop Gerilim Düşümü",
  href: "/yangin-algilama-loop-gerilim-dusumu",
  standard: "EN 54",
};
const DOSEME_KALINLIGI: ModuleEntry = {
  id: "doseme-kalinligi",
  title: "Döşeme Kalınlığı (Sehim Kontrolü)",
  href: "/doseme-kalinligi",
  standard: "TS 500 / TBDY 2018",
};
const SU_YALITIM_MEMBRAN_BINDIRME_KONTROLU: ModuleEntry = {
  id: "su-yalitim-membran-bindirme-kontrolu",
  title: "Su Yalıtımı Membran Bindirme Kontrolü",
  href: "/su-yalitim-membran-bindirme-kontrolu",
  standard: "DIN 18533",
};
const MOTOR_YOL_VERME_AKIMI: ModuleEntry = {
  id: "motor-yol-verme-akimi",
  title: "Motor Yol Verme Akımı",
  href: "/motor-yol-verme-akimi",
  standard: "—",
};
const UPS_BATARYA_KAPASITESI: ModuleEntry = {
  id: "ups-batarya-kapasitesi",
  title: "UPS / Batarya Kapasitesi",
  href: "/ups-batarya-kapasitesi",
  standard: "—",
};
const BARA_AKIM_TASIMA_KAPASITESI: ModuleEntry = {
  id: "bara-akim-tasima-kapasitesi",
  title: "Bara (Busbar) Akım Taşıma Kapasitesi",
  href: "/bara-akim-tasima-kapasitesi",
  standard: "—",
};

const YAGMUR_SUYU_DEBISI: ModuleEntry = {
  id: "yagmur-suyu-debisi",
  title: "Yağmur Suyu Debisi (Rasyonel Yöntem)",
  href: "/yagmur-suyu-debisi",
  standard: "Rasyonel Yöntem",
};
const ATIK_SU_DEBISI: ModuleEntry = {
  id: "atik-su-debisi",
  title: "Atık Su Debisi (Deşarj Birimi Yöntemi)",
  href: "/atik-su-debisi",
  standard: "EN 12056-2",
};
const EMNIYET_VENTILI_KAPASITESI: ModuleEntry = {
  id: "emniyet-ventili-kapasitesi",
  title: "Emniyet Ventili Kapasitesi",
  href: "/emniyet-ventili-kapasitesi",
  standard: "TS EN 12828",
};
const BUHAR_HAT_CAPI: ModuleEntry = {
  id: "buhar-hat-capi",
  title: "Buhar Hat Çapı",
  href: "/buhar-hat-capi",
  standard: "—",
};
const HAVA_KOMPRESORU_SECIMI: ModuleEntry = {
  id: "hava-kompresoru-secimi",
  title: "Hava Kompresörü Seçimi (FAD)",
  href: "/hava-kompresoru-secimi",
  standard: "—",
};
const ESANJOR_BOYUTLANDIRMA: ModuleEntry = {
  id: "esanjor-boyutlandirma",
  title: "Eşanjör Boyutlandırma (LMTD)",
  href: "/esanjor-boyutlandirma",
  standard: "—",
};
const ISI_POMPASI_KOMPRESOR_GUCU: ModuleEntry = {
  id: "isi-pompasi-kompresor-gucu",
  title: "Isı Pompası Kompresör Gücü",
  href: "/isi-pompasi-kompresor-gucu",
  standard: "—",
};
const RADYATOR_KAPASITE_DUZELTME: ModuleEntry = {
  id: "radyator-kapasite-duzeltme",
  title: "Radyatör Kapasite Düzeltmesi",
  href: "/radyator-kapasite-duzeltme",
  standard: "EN 442",
};
const GUNES_KOLLEKTORU_ALANI: ModuleEntry = {
  id: "gunes-kollektoru-alani",
  title: "Güneş Kollektörü Alanı",
  href: "/gunes-kollektoru-alani",
  standard: "—",
};
const FCU_SU_DEBISI: ModuleEntry = {
  id: "fcu-su-debisi",
  title: "FCU Su Debisi",
  href: "/fcu-su-debisi",
  standard: "—",
};
const FAN_AFFINITE_YASALARI: ModuleEntry = {
  id: "fan-affinite-yasalari",
  title: "Fan Afinite Yasaları (Devir Değişimi)",
  href: "/fan-affinite-yasalari",
  standard: "Fan Afinite Yasaları",
};
const DAVLUMBAZ_DEBISI: ModuleEntry = {
  id: "davlumbaz-debisi",
  title: "Davlumbaz Debisi (Yakalama Hızı)",
  href: "/davlumbaz-debisi",
  standard: "ACGIH",
};
const MENFEZ_DIFUZOR_DEBISI: ModuleEntry = {
  id: "menfez-difuzor-debisi",
  title: "Menfez / Difüzör Debisi",
  href: "/menfez-difuzor-debisi",
  standard: "—",
};
const SICAK_SU_SIRKULASYON_DEBISI: ModuleEntry = {
  id: "sicak-su-sirkulasyon-debisi",
  title: "Sıcak Su Sirkülasyon Debisi",
  href: "/sicak-su-sirkulasyon-debisi",
  standard: "—",
};
const TRAFO_ODASI_HAVALANDIRMA_DEBISI: ModuleEntry = {
  id: "trafo-odasi-havalandirma-debisi",
  title: "Trafo Odası Havalandırma Debisi",
  href: "/trafo-odasi-havalandirma-debisi",
  standard: "—",
};
const MERDIVEN_BASINCLANDIRMA_FANI_DEBISI: ModuleEntry = {
  id: "merdiven-basinclandirma-fani-debisi",
  title: "Merdiven Basınçlandırma Fanı Debisi",
  href: "/merdiven-basinclandirma-fani-debisi",
  standard: "NFPA 92",
};
const SPRINKLER_BORU_CAPI: ModuleEntry = {
  id: "sprinkler-boru-capi",
  title: "Sprinkler Boru Çapı",
  href: "/sprinkler-boru-capi",
  standard: "NFPA 13",
};
const TEMIZ_SU_DEBISI: ModuleEntry = {
  id: "temiz-su-debisi",
  title: "Temiz Su Debisi (Yükleme Birimi Yöntemi)",
  href: "/temiz-su-debisi",
  standard: "EN 806-3",
};
const YILDIRIM_RISK_DEGERLENDIRMESI: ModuleEntry = {
  id: "yildirim-risk-degerlendirmesi",
  title: "Yıldırım Risk Değerlendirmesi",
  href: "/yildirim-risk-degerlendirmesi",
  standard: "IEC 62305-2",
};
const ACIL_AYDINLATMA_BATARYA_SURESI: ModuleEntry = {
  id: "acil-aydinlatma-batarya-suresi",
  title: "Acil Aydınlatma Batarya Süresi",
  href: "/acil-aydinlatma-batarya-suresi",
  standard: "—",
};
const KURU_SISTEM_HAVA_KOMPRESORU: ModuleEntry = {
  id: "kuru-sistem-hava-kompresoru",
  title: "Kuru Sistem Hava Kompresörü Kapasitesi",
  href: "/kuru-sistem-hava-kompresoru",
  standard: "NFPA 13",
};
const KONDENS_DEBISI: ModuleEntry = {
  id: "kondens-debisi",
  title: "Kondens Debisi",
  href: "/kondens-debisi",
  standard: "—",
};
const PANO_YUK_CETVELI: ModuleEntry = {
  id: "pano-yuk-cetveli",
  title: "Pano Yük Cetveli (Talep Faktörü)",
  href: "/pano-yuk-cetveli",
  standard: "—",
};
const BOYA_MIKTARI_HESABI: ModuleEntry = {
  id: "boya-miktari-hesabi",
  title: "Boya Miktarı Hesabı",
  href: "/boya-miktari-hesabi",
  standard: "—",
};
const FAYANS_DOSEME_MALZEME_MIKTARI: ModuleEntry = {
  id: "fayans-doseme-malzeme-miktari",
  title: "Fayans / Döşeme Malzeme Miktarı",
  href: "/fayans-doseme-malzeme-miktari",
  standard: "—",
};
const BORU_ISI_KAYBI_IZOLASYON: ModuleEntry = {
  id: "boru-isi-kaybi-izolasyon",
  title: "Boru Isı Kaybı (İzolasyonlu)",
  href: "/boru-isi-kaybi-izolasyon",
  standard: "—",
};
const BORU_TERMAL_GENLESME_PAYI: ModuleEntry = {
  id: "boru-termal-genlesme-payi",
  title: "Boru Termal Genleşme Payı",
  href: "/boru-termal-genlesme-payi",
  standard: "—",
};
const SU_DARBESI_BASINCI: ModuleEntry = {
  id: "su-darbesi-basinci",
  title: "Su Darbesi Basıncı (Joukowsky)",
  href: "/su-darbesi-basinci",
  standard: "Joukowsky Denklemi",
};
const ZEMIN_KONSOLIDASYON_OTURMASI: ModuleEntry = {
  id: "zemin-konsolidasyon-oturmasi",
  title: "Zemin Konsolidasyon Oturması",
  href: "/zemin-konsolidasyon-oturmasi",
  standard: "Terzaghi Konsolidasyon Teorisi",
};
const AYDINLATMA_DIREGI_RUZGAR_YUKU: ModuleEntry = {
  id: "aydinlatma-diregi-ruzgar-yuku",
  title: "Aydınlatma Direği Rüzgar Yükü",
  href: "/aydinlatma-diregi-ruzgar-yuku",
  standard: "TS EN 1991-1-4",
};
const YERDEN_ISITMA_BORU_UZUNLUGU: ModuleEntry = {
  id: "yerden-isitma-boru-uzunlugu",
  title: "Yerden Isıtma Boru Uzunluğu",
  href: "/yerden-isitma-boru-uzunlugu",
  standard: "—",
};
const ISI_GERI_KAZANIM_VERIMI: ModuleEntry = {
  id: "isi-geri-kazanim-verimi",
  title: "Isı Geri Kazanım Verimi",
  href: "/isi-geri-kazanim-verimi",
  standard: "—",
};
const BOYLER_ISINMA_SURESI: ModuleEntry = {
  id: "boyler-isinma-suresi",
  title: "Boyler Isınma Süresi",
  href: "/boyler-isinma-suresi",
  standard: "—",
};
const SUSTURUCU_UZUNLUGU: ModuleEntry = {
  id: "susturucu-uzunlugu",
  title: "Susturucu Uzunluğu",
  href: "/susturucu-uzunlugu",
  standard: "—",
};
const RADYANT_ISITICI_KAPASITESI: ModuleEntry = {
  id: "radyant-isitici-kapasitesi",
  title: "Radyant Isıtıcı Kapasitesi",
  href: "/radyant-isitici-kapasitesi",
  standard: "—",
};
const TOPRAKLAMA_ILETKENI_KESITI: ModuleEntry = {
  id: "topraklama-iletkeni-kesiti",
  title: "Topraklama İletkeni Kesiti (Adyabatik)",
  href: "/topraklama-iletkeni-kesiti",
  standard: "IEC 60364-5-54",
};
const KISA_DEVRE_GUCU: ModuleEntry = {
  id: "kisa-devre-gucu",
  title: "Kısa Devre Gücü",
  href: "/kisa-devre-gucu",
  standard: "—",
};
const KESME_KUVVETI_KAPASITESI: ModuleEntry = {
  id: "kesme-kuvveti-kapasitesi",
  title: "Kesme Kuvveti Kapasitesi (Beton)",
  href: "/kesme-kuvveti-kapasitesi",
  standard: "TS 500",
};
const KOLON_NARINLIK_KONTROLU: ModuleEntry = {
  id: "kolon-narinlik-kontrolu",
  title: "Kolon Narinlik Kontrolü",
  href: "/kolon-narinlik-kontrolu",
  standard: "TBDY 2018",
};
const TRAFO_KISA_DEVRE_AKIMI: ModuleEntry = {
  id: "trafo-kisa-devre-akimi",
  title: "Trafo Kısa Devre Akımı",
  href: "/trafo-kisa-devre-akimi",
  standard: "—",
};
const HAVUZ_SU_SIRKULASYON_DEBISI: ModuleEntry = {
  id: "havuz-su-sirkulasyon-debisi",
  title: "Havuz Su Sirkülasyon Debisi",
  href: "/havuz-su-sirkulasyon-debisi",
  standard: "—",
};
const SU_YUMUSATMA_RESIN_HACMI: ModuleEntry = {
  id: "su-yumusatma-resin-hacmi",
  title: "Su Yumuşatma Reçine Hacmi",
  href: "/su-yumusatma-resin-hacmi",
  standard: "—",
};
const KLIMA_GIZLI_ISI_YUKU: ModuleEntry = {
  id: "klima-gizli-isi-yuku",
  title: "Klima Gizli Isı Yükü (Nem Alma)",
  href: "/klima-gizli-isi-yuku",
  standard: "—",
};
const MERDIVEN_BASAMAK_SAYISI: ModuleEntry = {
  id: "merdiven-basamak-sayisi",
  title: "Merdiven Basamak Sayısı",
  href: "/merdiven-basamak-sayisi",
  standard: "—",
};
const PENCERE_DUVAR_ISI_KAYBI: ModuleEntry = {
  id: "pencere-duvar-isi-kaybi",
  title: "Pencere / Duvar Isı Kaybı",
  href: "/pencere-duvar-isi-kaybi",
  standard: "TS 825",
};
const DENGE_KABI_HACMI: ModuleEntry = {
  id: "denge-kabi-hacmi",
  title: "Denge Kabı (Buffer Tank) Hacmi",
  href: "/denge-kabi-hacmi",
  standard: "—",
};
const ENDUSTRIYEL_BOYLER_YAKIT_TUKETIMI: ModuleEntry = {
  id: "endustriyel-boyler-yakit-tuketimi",
  title: "Endüstriyel Boyler Yakıt Tüketimi",
  href: "/endustriyel-boyler-yakit-tuketimi",
  standard: "—",
};
const KOLLEKTOR_DEVRE_SAYISI: ModuleEntry = {
  id: "kollektor-devre-sayisi",
  title: "Kollektör Devre Sayısı",
  href: "/kollektor-devre-sayisi",
  standard: "—",
};
const BARA_ISINMA_KAYBI: ModuleEntry = {
  id: "bara-isinma-kaybi",
  title: "Bara Isınma Kaybı (I²R)",
  href: "/bara-isinma-kaybi",
  standard: "—",
};
const PERDE_DUVAR_KALINLIGI: ModuleEntry = {
  id: "perde-duvar-kalinligi",
  title: "Perde Duvar Kalınlığı",
  href: "/perde-duvar-kalinligi",
  standard: "TBDY 2018",
};
const FCU_HAVA_TARAFI_KAPASITESI: ModuleEntry = {
  id: "fcu-hava-tarafi-kapasitesi",
  title: "FCU Hava Tarafı Kapasitesi",
  href: "/fcu-hava-tarafi-kapasitesi",
  standard: "—",
};
const VAV_KUTUSU_MINIMUM_DEBI: ModuleEntry = {
  id: "vav-kutusu-minimum-debi",
  title: "VAV Kutusu Minimum Debi",
  href: "/vav-kutusu-minimum-debi",
  standard: "—",
};
const ISI_POMPASI_SPF: ModuleEntry = {
  id: "isi-pompasi-spf",
  title: "Isı Pompası Mevsimsel Performans Katsayısı (SPF)",
  href: "/isi-pompasi-spf",
  standard: "—",
};
const BETON_SU_CIMENTO_ORANI: ModuleEntry = {
  id: "beton-su-cimento-orani",
  title: "Beton Su/Çimento Oranı",
  href: "/beton-su-cimento-orani",
  standard: "TS 802",
};
const KLIMA_SANTRALI_BASINC_KAYBI: ModuleEntry = {
  id: "klima-santrali-basinc-kaybi",
  title: "Klima Santrali Toplam Basınç Kaybı",
  href: "/klima-santrali-basinc-kaybi",
  standard: "—",
};
const BORU_ET_KALINLIGI_BARLOW: ModuleEntry = {
  id: "boru-et-kalinligi-barlow",
  title: "Boru Et Kalınlığı (Barlow Formülü)",
  href: "/boru-et-kalinligi-barlow",
  standard: "Barlow Formülü",
};
const MOTOR_GIRIS_GUCU: ModuleEntry = {
  id: "motor-giris-gucu",
  title: "Motor Giriş Gücü",
  href: "/motor-giris-gucu",
  standard: "—",
};
const KABLO_EKONOMIK_KESIT: ModuleEntry = {
  id: "kablo-ekonomik-kesit",
  title: "Kablo Ekonomik Kesit",
  href: "/kablo-ekonomik-kesit",
  standard: "—",
};
const KOMPRESOR_SIKISTIRMA_SICAKLIGI: ModuleEntry = {
  id: "kompresor-sikistirma-sicakligi",
  title: "Kompresör Sıkıştırma Sıcaklığı",
  href: "/kompresor-sikistirma-sicakligi",
  standard: "—",
};
const KOLON_ON_BOYUTLANDIRMA: ModuleEntry = {
  id: "kolon-on-boyutlandirma",
  title: "Kolon Ön Boyutlandırma (Eksenel Yük)",
  href: "/kolon-on-boyutlandirma",
  standard: "—",
};
const VANA_KV_DEGERI: ModuleEntry = {
  id: "vana-kv-degeri",
  title: "Vana Akış Katsayısı (Kv)",
  href: "/vana-kv-degeri",
  standard: "—",
};
const JENERATOR_YAKIT_TUKETIMI: ModuleEntry = {
  id: "jenerator-yakit-tuketimi",
  title: "Jeneratör Yakıt Tüketimi",
  href: "/jenerator-yakit-tuketimi",
  standard: "—",
};
const AKU_SARJ_SURESI: ModuleEntry = {
  id: "aku-sarj-suresi",
  title: "Akü Şarj Süresi",
  href: "/aku-sarj-suresi",
  standard: "—",
};
const YIGMA_DUVAR_GERILME_KONTROLU: ModuleEntry = {
  id: "yigma-duvar-gerilme-kontrolu",
  title: "Yığma Duvar Gerilme Kontrolü",
  href: "/yigma-duvar-gerilme-kontrolu",
  standard: "—",
};
const KONDANSATOR_DESARJ_SURESI: ModuleEntry = {
  id: "kondansator-desarj-suresi",
  title: "Kondansatör Deşarj Süresi",
  href: "/kondansator-desarj-suresi",
  standard: "RC Deşarj Denklemi",
};
const FAN_GUCU: ModuleEntry = {
  id: "fan-gucu",
  title: "Fan Gücü",
  href: "/fan-gucu",
  standard: "—",
};
const POMPA_NPSH_KONTROLU: ModuleEntry = {
  id: "pompa-npsh-kontrolu",
  title: "Pompa NPSH Kontrolü",
  href: "/pompa-npsh-kontrolu",
  standard: "—",
};
const TRAFO_YUKLENME_ORANI: ModuleEntry = {
  id: "trafo-yuklenme-orani",
  title: "Trafo Yüklenme Oranı",
  href: "/trafo-yuklenme-orani",
  standard: "—",
};
const KAZIK_TASIMA_KAPASITESI: ModuleEntry = {
  id: "kazik-tasima-kapasitesi",
  title: "Kazık Taşıma Kapasitesi (Statik)",
  href: "/kazik-tasima-kapasitesi",
  standard: "—",
};
const SONSUZ_SEV_STABILITESI: ModuleEntry = {
  id: "sonsuz-sev-stabilitesi",
  title: "Şev Stabilitesi (Sonsuz Şev)",
  href: "/sonsuz-sev-stabilitesi",
  standard: "—",
};
const BASINCLI_HAVA_BORU_CAPI: ModuleEntry = {
  id: "basincli-hava-boru-capi",
  title: "Basınçlı Hava Boru Çapı",
  href: "/basincli-hava-boru-capi",
  standard: "—",
};
const KABLO_KISA_DEVRE_TERMIK_KONTROLU: ModuleEntry = {
  id: "kablo-kisa-devre-termik-kontrolu",
  title: "Kablo Kısa Devre Termik Dayanım Kontrolü",
  href: "/kablo-kisa-devre-termik-kontrolu",
  standard: "IEC 60364-4-43",
};
const BARA_ELEKTRODINAMIK_KUVVET: ModuleEntry = {
  id: "bara-elektrodinamik-kuvvet",
  title: "Bara Elektrodinamik Kuvvet",
  href: "/bara-elektrodinamik-kuvvet",
  standard: "IEC 60865-1",
};
const KIRIS_SEHIM_KONTROLU: ModuleEntry = {
  id: "kiris-sehim-kontrolu",
  title: "Kiriş Sehim Kontrolü",
  href: "/kiris-sehim-kontrolu",
  standard: "—",
};
const ISTINAT_DUVARI_AKTIF_TOPRAK_BASINCI: ModuleEntry = {
  id: "istinat-duvari-aktif-toprak-basinci",
  title: "İstinat Duvarı Aktif Toprak Basıncı",
  href: "/istinat-duvari-aktif-toprak-basinci",
  standard: "—",
};
const ISI_DEGISTIRICI_ETKINLIGI: ModuleEntry = {
  id: "isi-degistirici-etkinligi",
  title: "Isı Değiştirici Etkinliği",
  href: "/isi-degistirici-etkinligi",
  standard: "—",
};
const PSIKROMETRIK_CIG_NOKTASI: ModuleEntry = {
  id: "psikrometrik-cig-noktasi",
  title: "Psikrometrik Çiy Noktası Sıcaklığı",
  href: "/psikrometrik-cig-noktasi",
  standard: "Magnus-Tetens Yaklaşımı",
};
const TRAFO_VERIMI: ModuleEntry = {
  id: "trafo-verimi",
  title: "Trafo Verimi",
  href: "/trafo-verimi",
  standard: "—",
};
const KONDANSATOR_DEPOLANAN_ENERJI: ModuleEntry = {
  id: "kondansator-depolanan-enerji",
  title: "Kondansatör Depolanan Enerji",
  href: "/kondansator-depolanan-enerji",
  standard: "—",
};
const KOLON_DONATI_ORANI_KONTROLU: ModuleEntry = {
  id: "kolon-donati-orani-kontrolu",
  title: "Kolon Boyuna Donatı Oranı Kontrolü",
  href: "/kolon-donati-orani-kontrolu",
  standard: "TS 500",
};
const BORU_AKIS_REJIMI_KONTROLU: ModuleEntry = {
  id: "boru-akis-rejimi-kontrolu",
  title: "Boru Akış Rejimi (Reynolds Sayısı)",
  href: "/boru-akis-rejimi-kontrolu",
  standard: "—",
};
const POMPA_HIDROLIK_GUCU: ModuleEntry = {
  id: "pompa-hidrolik-gucu",
  title: "Pompa Hidrolik Gücü",
  href: "/pompa-hidrolik-gucu",
  standard: "—",
};
const MOTOR_SENKRON_HIZI: ModuleEntry = {
  id: "motor-senkron-hizi",
  title: "Motor Senkron Hızı",
  href: "/motor-senkron-hizi",
  standard: "—",
};
const KOMPANZASYON_KONDANSATOR_AKIMI: ModuleEntry = {
  id: "kompanzasyon-kondansator-akimi",
  title: "Kompanzasyon Kondansatör Akımı",
  href: "/kompanzasyon-kondansator-akimi",
  standard: "—",
};
const TEMEL_EKSANTRIK_YUK_KONTROLU: ModuleEntry = {
  id: "temel-eksantrik-yuk-kontrolu",
  title: "Temel Eksantrik Yük Zemin Gerilmesi Kontrolü",
  href: "/temel-eksantrik-yuk-kontrolu",
  standard: "—",
};
const ELEKTRIK_FATURA_TAHMINI: ModuleEntry = {
  id: "elektrik-fatura-tahmini",
  title: "Elektrik Fatura Tahmini",
  href: "/elektrik-fatura-tahmini",
  standard: "—",
};
const GUNES_PANELI_GERI_ODEME_SURESI: ModuleEntry = {
  id: "gunes-paneli-geri-odeme-suresi",
  title: "Güneş Paneli Geri Ödeme Süresi",
  href: "/gunes-paneli-geri-odeme-suresi",
  standard: "—",
};
const LED_AYDINLATMA_ENERJI_TASARRUFU: ModuleEntry = {
  id: "led-aydinlatma-enerji-tasarrufu",
  title: "LED Aydınlatma Enerji Tasarrufu",
  href: "/led-aydinlatma-enerji-tasarrufu",
  standard: "—",
};
const DUZ_YUZEY_TASINIM_ISI_KAYBI: ModuleEntry = {
  id: "duz-yuzey-tasinim-isi-kaybi",
  title: "Düz Yüzey Taşınımla Isı Kaybı",
  href: "/duz-yuzey-tasinim-isi-kaybi",
  standard: "Newton Soğuma Yasası",
};
const KONSOL_KIRIS_SEHIMI: ModuleEntry = {
  id: "konsol-kiris-sehimi",
  title: "Konsol Kiriş Ucu Sehimi",
  href: "/konsol-kiris-sehimi",
  standard: "—",
};

const HAVA_AYIRICI_BOYUTLANDIRMA: ModuleEntry = {
  id: "hava-ayirici-boyutlandirma",
  title: "Hava Ayırıcı Boyutlandırma",
  href: "/hava-ayirici-boyutlandirma",
  standard: "—",
};
const KONSOL_BORU_DESTEK_ARALIGI: ModuleEntry = {
  id: "konsol-boru-destek-araligi",
  title: "Konsol Boru Destek Aralığı Kontrolü",
  href: "/konsol-boru-destek-araligi",
  standard: "—",
};
const KANAL_ASKI_MALZEME_METRAJI: ModuleEntry = {
  id: "kanal-aski-malzeme-metraji",
  title: "Kanal Askı Malzeme Metrajı",
  href: "/kanal-aski-malzeme-metraji",
  standard: "SMACNA",
};
const BAHCE_SULAMA_DEBISI: ModuleEntry = {
  id: "bahce-sulama-debisi",
  title: "Bahçe Sulama Debisi",
  href: "/bahce-sulama-debisi",
  standard: "—",
};
const GUNES_ENERJISI_BATARYA_OTONOMI: ModuleEntry = {
  id: "gunes-enerjisi-batarya-otonomi",
  title: "Güneş Enerjisi Bataryası Otonomi Kapasitesi",
  href: "/gunes-enerjisi-batarya-otonomi",
  standard: "—",
};
const KABLO_TAVASI_BOYUTLANDIRMA: ModuleEntry = {
  id: "kablo-tavasi-boyutlandirma",
  title: "Kablo Tavası Boyutlandırma",
  href: "/kablo-tavasi-boyutlandirma",
  standard: "TS EN 61537",
};
const MALZEME_FIRE_ZAYIAT_OZETI: ModuleEntry = {
  id: "malzeme-fire-zayiat-ozeti",
  title: "Malzeme Fire / Zayiat Özeti",
  href: "/malzeme-fire-zayiat-ozeti",
  standard: "—",
};
const HAFRIYAT_HACMI_KAMYON_SEFERI: ModuleEntry = {
  id: "hafriyat-hacmi-kamyon-seferi",
  title: "Hafriyat Hacmi & Kamyon Sefer Sayısı",
  href: "/hafriyat-hacmi-kamyon-seferi",
  standard: "—",
};
const ISI_YALITIMI_GERI_ODEME_SURESI: ModuleEntry = {
  id: "isi-yalitimi-geri-odeme-suresi",
  title: "Isı Yalıtımı Yatırım Geri Ödeme Süresi",
  href: "/isi-yalitimi-geri-odeme-suresi",
  standard: "—",
};
const KANAL_SURTUNME_BASINC_KAYBI: ModuleEntry = {
  id: "kanal-surtunme-basinc-kaybi",
  title: "Kanal Sürtünme Basınç Kaybı",
  href: "/kanal-surtunme-basinc-kaybi",
  standard: "—",
};
const SU_FATURASI_TAHMINI: ModuleEntry = {
  id: "su-faturasi-tahmini",
  title: "Su Faturası Tahmini",
  href: "/su-faturasi-tahmini",
  standard: "—",
};
const ISITMA_YAKIT_TUKETIMI_MALIYETI: ModuleEntry = {
  id: "isitma-yakit-tuketimi-maliyeti",
  title: "Isıtma Yakıt Tüketimi & Maliyeti",
  href: "/isitma-yakit-tuketimi-maliyeti",
  standard: "—",
};
const GUNES_PANELI_YILLIK_URETIM: ModuleEntry = {
  id: "gunes-paneli-yillik-uretim",
  title: "Güneş Paneli Yıllık Enerji Üretimi",
  href: "/gunes-paneli-yillik-uretim",
  standard: "—",
};
const YAGMUR_SUYU_HASAT_TANKI: ModuleEntry = {
  id: "yagmur-suyu-hasat-tanki",
  title: "Yağmur Suyu Hasat Tankı Boyutlandırma",
  href: "/yagmur-suyu-hasat-tanki",
  standard: "—",
};
const RAMPA_EGIM_KONTROLU: ModuleEntry = {
  id: "rampa-egim-kontrolu",
  title: "Rampa Eğim Kontrolü",
  href: "/rampa-egim-kontrolu",
  standard: "TS 9111",
};
const KORKULUK_YUKSEKLIGI_KONTROLU: ModuleEntry = {
  id: "korkuluk-yuksekligi-kontrolu",
  title: "Korkuluk Yüksekliği Kontrolü",
  href: "/korkuluk-yuksekligi-kontrolu",
  standard: "TS 9111",
};
const KLIMA_YILLIK_ISLETME_MALIYETI: ModuleEntry = {
  id: "klima-yillik-isletme-maliyeti",
  title: "Klima Yıllık İşletme Maliyeti",
  href: "/klima-yillik-isletme-maliyeti",
  standard: "—",
};
const ISI_POMPASI_YILLIK_ISLETME_MALIYETI: ModuleEntry = {
  id: "isi-pompasi-yillik-isletme-maliyeti",
  title: "Isı Pompası Yıllık İşletme Maliyeti",
  href: "/isi-pompasi-yillik-isletme-maliyeti",
  standard: "—",
};
const BAHCE_GUBRELEME_MIKTARI: ModuleEntry = {
  id: "bahce-gubreleme-miktari",
  title: "Bahçe Gübreleme Miktarı Hesabı",
  href: "/bahce-gubreleme-miktari",
  standard: "—",
};
const DUSUK_DEBILI_BATARYA_TASARRUFU: ModuleEntry = {
  id: "dusuk-debili-batarya-tasarrufu",
  title: "Düşük Debili Batarya Su Tasarrufu",
  href: "/dusuk-debili-batarya-tasarrufu",
  standard: "—",
};
const YANGIN_SONDURME_GAZI_MIKTARI: ModuleEntry = {
  id: "yangin-sondurme-gazi-miktari",
  title: "Yangın Söndürme Gazı (Temiz Gaz) Miktarı",
  href: "/yangin-sondurme-gazi-miktari",
  standard: "NFPA 2001",
};
const HAVA_DEPOSU_BOYUTLANDIRMA: ModuleEntry = {
  id: "hava-deposu-boyutlandirma",
  title: "Hava Deposu (Receiver Tank) Boyutlandırma",
  href: "/hava-deposu-boyutlandirma",
  standard: "—",
};
const BUHAR_KAZANI_KAPASITESI: ModuleEntry = {
  id: "buhar-kazani-kapasitesi",
  title: "Buhar Kazanı Kapasitesi",
  href: "/buhar-kazani-kapasitesi",
  standard: "—",
};
const ZEMIN_YATAK_KATSAYISI_DUZELTMESI: ModuleEntry = {
  id: "zemin-yatak-katsayisi-duzeltmesi",
  title: "Zemin Yatak Katsayısı Ölçek Düzeltmesi",
  href: "/zemin-yatak-katsayisi-duzeltmesi",
  standard: "Terzaghi & Peck",
};
const KAZIK_GRUBU_VERIMLILIGI: ModuleEntry = {
  id: "kazik-grubu-verimliligi",
  title: "Kazık Grubu Verimliliği",
  href: "/kazik-grubu-verimliligi",
  standard: "Converse-Labarre",
};
const KAPALI_OTOPARK_HAVALANDIRMA: ModuleEntry = {
  id: "kapali-otopark-havalandirma",
  title: "Kapalı Otopark Havalandırma",
  href: "/kapali-otopark-havalandirma",
  standard: "—",
};
const JENERATOR_ODASI_HAVALANDIRMA: ModuleEntry = {
  id: "jenerator-odasi-havalandirma",
  title: "Jeneratör Odası Havalandırma",
  href: "/jenerator-odasi-havalandirma",
  standard: "—",
};
const BACA_CEKISI_HESABI: ModuleEntry = {
  id: "baca-cekisi-hesabi",
  title: "Baca Doğal Çekişi Hesabı",
  href: "/baca-cekisi-hesabi",
  standard: "—",
};
const HAVA_KURUTUCU_KAPASITE_SECIMI: ModuleEntry = {
  id: "hava-kurutucu-kapasite-secimi",
  title: "Hava Kurutucu Kapasite Seçimi",
  href: "/hava-kurutucu-kapasite-secimi",
  standard: "—",
};
const DUVAR_TUGLASI_METRAJI: ModuleEntry = {
  id: "duvar-tuglasi-metraji",
  title: "Duvar Dolgu Tuğlası Metrajı",
  href: "/duvar-tuglasi-metraji",
  standard: "—",
};
const SIVA_HARC_MIKTARI: ModuleEntry = {
  id: "siva-harc-miktari",
  title: "Sıva / Harç Miktarı Hesabı",
  href: "/siva-harc-miktari",
  standard: "—",
};
const CATI_KAPLAMA_METRAJI: ModuleEntry = {
  id: "cati-kaplama-metraji",
  title: "Çatı Kaplama Malzeme Metrajı",
  href: "/cati-kaplama-metraji",
  standard: "—",
};
const BUHARLI_NEMLENDIRICI_DEBISI: ModuleEntry = {
  id: "buharli-nemlendirici-debisi",
  title: "Buharlı Nemlendirici Debisi",
  href: "/buharli-nemlendirici-debisi",
  standard: "—",
};
const KAZAN_BACA_GAZI_KAYBI: ModuleEntry = {
  id: "kazan-baca-gazi-kaybi",
  title: "Kazan Baca Gazı Kaybı (Siegert)",
  href: "/kazan-baca-gazi-kaybi",
  standard: "Siegert",
};
const KACIS_GENISLIGI_HESABI: ModuleEntry = {
  id: "kacis-genisligi-hesabi",
  title: "Kaçış Merdiveni / Kapı Genişliği Hesabı",
  href: "/kacis-genisligi-hesabi",
  standard: "—",
};
const ISTINAT_DUVARI_DEVRILME_GUVENLIGI: ModuleEntry = {
  id: "istinat-duvari-devrilme-guvenligi",
  title: "İstinat Duvarı Devrilme Güvenliği Kontrolü",
  href: "/istinat-duvari-devrilme-guvenligi",
  standard: "—",
};
const NOTR_ILETKEN_KESITI_SECIMI: ModuleEntry = {
  id: "notr-iletken-kesiti-secimi",
  title: "Nötr İletken Kesiti Seçimi",
  href: "/notr-iletken-kesiti-secimi",
  standard: "IEC 60364-5-52",
};
const CO2_BAZLI_TAZE_HAVA_DEBISI: ModuleEntry = {
  id: "co2-bazli-taze-hava-debisi",
  title: "CO2 Bazlı Taze Hava Debisi (DCV)",
  href: "/co2-bazli-taze-hava-debisi",
  standard: "ASHRAE 62.1",
};
const YANMA_HAVASI_IHTIYACI: ModuleEntry = {
  id: "yanma-havasi-ihtiyaci",
  title: "Yanma Havası İhtiyacı",
  href: "/yanma-havasi-ihtiyaci",
  standard: "—",
};
const HIDROFOR_TANKI_HACMI: ModuleEntry = {
  id: "hidrofor-tanki-hacmi",
  title: "Hidrofor Tankı Hacmi",
  href: "/hidrofor-tanki-hacmi",
  standard: "—",
};
const BUHAR_KAZANI_BESI_SUYU_DEBISI: ModuleEntry = {
  id: "buhar-kazani-besi-suyu-debisi",
  title: "Buhar Kazanı Besi Suyu Debisi",
  href: "/buhar-kazani-besi-suyu-debisi",
  standard: "—",
};
const BORU_YALITIM_YUZEY_SICAKLIGI: ModuleEntry = {
  id: "boru-yalitim-yuzey-sicakligi",
  title: "Yalıtımlı Boru Yüzey Sıcaklığı",
  href: "/boru-yalitim-yuzey-sicakligi",
  standard: "ASTM C1055",
};
const HAVALANDIRMA_ISI_KAYBI: ModuleEntry = {
  id: "havalandirma-isi-kaybi",
  title: "Havalandırma (İnfiltrasyon) Isı Kaybı",
  href: "/havalandirma-isi-kaybi",
  standard: "TS 825",
};
const DEPREM_YATAY_YUK_DAGILIMI: ModuleEntry = {
  id: "deprem-yatay-yuk-dagilimi",
  title: "Deprem Yatay Yük Dağılımı (Kat Kesme Kuvveti)",
  href: "/deprem-yatay-yuk-dagilimi",
  standard: "TBDY 2018",
};
const KESME_DONATISI_ARALIGI: ModuleEntry = {
  id: "kesme-donatisi-araligi",
  title: "Kesme Donatısı (Etriye) Aralığı",
  href: "/kesme-donatisi-araligi",
  standard: "TS 500",
};
const NOTR_TOPRAKLAMA_DIRENCI_SECIMI: ModuleEntry = {
  id: "notr-topraklama-direnci-secimi",
  title: "Nötr Topraklama Direnci (NGR) Seçimi",
  href: "/notr-topraklama-direnci-secimi",
  standard: "—",
};
const BORU_SURTUNME_KATSAYISI: ModuleEntry = {
  id: "boru-surtunme-katsayisi",
  title: "Boru Sürtünme Katsayısı (Darcy f, Swamee-Jain)",
  href: "/boru-surtunme-katsayisi",
  standard: "Swamee-Jain",
};
const KANAL_IZOLASYONU_ISI_KAZANCI: ModuleEntry = {
  id: "kanal-izolasyonu-isi-kazanci",
  title: "Kanal İzolasyonu Isı Kazancı/Kaybı",
  href: "/kanal-izolasyonu-isi-kazanci",
  standard: "—",
};
const DUVAR_U_DEGERI_HESABI: ModuleEntry = {
  id: "duvar-u-degeri-hesabi",
  title: "Duvar/Çatı U-Değeri Hesabı",
  href: "/duvar-u-degeri-hesabi",
  standard: "TS 825",
};
const KAR_SURUKLEME_YUKU: ModuleEntry = {
  id: "kar-surukleme-yuku",
  title: "Kar Sürüklenme (Drift) Yükü",
  href: "/kar-surukleme-yuku",
  standard: "EN 1991-1-3",
};
const AYDINLATMA_GUC_YOGUNLUGU_KONTROLU: ModuleEntry = {
  id: "aydinlatma-guc-yogunlugu-kontrolu",
  title: "Aydınlatma Güç Yoğunluğu (LPD) Kontrolü",
  href: "/aydinlatma-guc-yogunlugu-kontrolu",
  standard: "ASHRAE 90.1",
};
const GENLESME_TANKI_ON_BASINCI: ModuleEntry = {
  id: "genlesme-tanki-on-basinci",
  title: "Genleşme Tankı Ön Basıncı",
  href: "/genlesme-tanki-on-basinci",
  standard: "—",
};
const FLAS_BUHAR_ORANI: ModuleEntry = {
  id: "flas-buhar-orani",
  title: "Flaş Buhar Oranı (Blöf Tankı)",
  href: "/flas-buhar-orani",
  standard: "—",
};
const BORU_ASKI_CUBUGU_KESIT_KONTROLU: ModuleEntry = {
  id: "boru-aski-cubugu-kesit-kontrolu",
  title: "Boru Askı Çubuğu Kesit Kontrolü",
  href: "/boru-aski-cubugu-kesit-kontrolu",
  standard: "—",
};
const BETON_KARBONATLASMA_DERINLIGI_KONTROLU: ModuleEntry = {
  id: "beton-karbonatlasma-derinligi-kontrolu",
  title: "Beton Karbonatlaşma Derinliği Kontrolü",
  href: "/beton-karbonatlasma-derinligi-kontrolu",
  standard: "—",
};
const YANGIN_SONDURUCU_SAYISI_KONTROLU: ModuleEntry = {
  id: "yangin-sondurucu-sayisi-kontrolu",
  title: "Yangın Söndürücü Sayısı ve Kapsama Kontrolü",
  href: "/yangin-sondurucu-sayisi-kontrolu",
  standard: "NFPA 10",
};
const KONDENS_TANKI_HACMI: ModuleEntry = {
  id: "kondens-tanki-hacmi",
  title: "Kondens Tankı (Receiver) Hacmi",
  href: "/kondens-tanki-hacmi",
  standard: "—",
};
const BORU_EKONOMIK_CAP_SECIMI: ModuleEntry = {
  id: "boru-ekonomik-cap-secimi",
  title: "Boru Hattı Ekonomik Çap Seçimi",
  href: "/boru-ekonomik-cap-secimi",
  standard: "—",
};
const YANGIN_DOLABI_HORTUM_MENZIL_KONTROLU: ModuleEntry = {
  id: "yangin-dolabi-hortum-menzil-kontrolu",
  title: "Yangın Dolabı Hortum Menzil Kontrolü",
  href: "/yangin-dolabi-hortum-menzil-kontrolu",
  standard: "—",
};
const ZEMIN_KONSOLIDASYON_SURESI: ModuleEntry = {
  id: "zemin-konsolidasyon-suresi",
  title: "Zemin Konsolidasyon Süresi (Terzaghi Zaman Faktörü)",
  href: "/zemin-konsolidasyon-suresi",
  standard: "Terzaghi",
};
const KABLO_MANYETIK_ALAN_HESABI: ModuleEntry = {
  id: "kablo-manyetik-alan-hesabi",
  title: "Kablo Çevresindeki Manyetik Alan (Ampère Yasası)",
  href: "/kablo-manyetik-alan-hesabi",
  standard: "ICNIRP",
};
const ISI_POMPASI_CARNOT_COP_SINIRI: ModuleEntry = {
  id: "isi-pompasi-carnot-cop-siniri",
  title: "Isı Pompası Carnot COP Sınırı",
  href: "/isi-pompasi-carnot-cop-siniri",
  standard: "—",
};
const YUZEY_YOGUSMA_RISKI_KONTROLU: ModuleEntry = {
  id: "yuzey-yogusma-riski-kontrolu",
  title: "Yüzey Yoğuşma Riski Kontrolü",
  href: "/yuzey-yogusma-riski-kontrolu",
  standard: "—",
};
const BORU_KRITIK_VANA_KAPANMA_SURESI: ModuleEntry = {
  id: "boru-kritik-vana-kapanma-suresi",
  title: "Boru Hattı Kritik Vana Kapanma Süresi (Su Darbesi)",
  href: "/boru-kritik-vana-kapanma-suresi",
  standard: "Allievi",
};
const SERIT_TEMEL_GENISLIGI_ON_BOYUTLANDIRMA: ModuleEntry = {
  id: "serit-temel-genisligi-on-boyutlandirma",
  title: "Şerit Temel Genişliği Ön Boyutlandırma",
  href: "/serit-temel-genisligi-on-boyutlandirma",
  standard: "—",
};
const DUMAN_DEDEKTORU_SAYISI_KONTROLU: ModuleEntry = {
  id: "duman-dedektoru-sayisi-kontrolu",
  title: "Duman Dedektörü Sayısı ve Yerleşim Kontrolü",
  href: "/duman-dedektoru-sayisi-kontrolu",
  standard: "NFPA 72",
};
const BORU_DESTEK_ARALIGI_BASIT_MESNETLI: ModuleEntry = {
  id: "boru-destek-araligi-basit-mesnetli",
  title: "Boru Destek Aralığı (Basit Mesnetli)",
  href: "/boru-destek-araligi-basit-mesnetli",
  standard: "—",
};
const KOMPRESOR_POLITROPIK_SIKISTIRMA_GUCU: ModuleEntry = {
  id: "kompresor-politropik-sikistirma-gucu",
  title: "Kompresör Politropik Sıkıştırma Gücü",
  href: "/kompresor-politropik-sikistirma-gucu",
  standard: "—",
};
const BORU_EROZYON_HIZI_KONTROLU: ModuleEntry = {
  id: "boru-erozyon-hizi-kontrolu",
  title: "Boru Hattı Erozyonel Hız Kontrolü",
  href: "/boru-erozyon-hizi-kontrolu",
  standard: "API RP 14E",
};
const DOSEMEDE_ZIMBALAMA_KONTROLU: ModuleEntry = {
  id: "dosemede-zimbalama-kontrolu",
  title: "Döşemede Zımbalama (Punching Shear) Kontrolü",
  href: "/dosemede-zimbalama-kontrolu",
  standard: "TS 500",
};
const ELEKTRIKLI_ARAC_SARJ_SURESI: ModuleEntry = {
  id: "elektrikli-arac-sarj-suresi",
  title: "Elektrikli Araç Şarj Süresi",
  href: "/elektrikli-arac-sarj-suresi",
  standard: "—",
};
const KANAL_ESDEGER_CAP: ModuleEntry = {
  id: "kanal-esdeger-cap",
  title: "Kanal Eşdeğer Çapı (Dikdörtgen → Dairesel)",
  href: "/kanal-esdeger-cap",
  standard: "ASHRAE/SMACNA",
};
const BUHAR_TRAP_KAPASITESI: ModuleEntry = {
  id: "buhar-trap-kapasitesi",
  title: "Buhar Trap (Kondens Tuzağı) Kapasitesi",
  href: "/buhar-trap-kapasitesi",
  standard: "—",
};
const YAKIT_DEPOSU_OTONOMI_SURESI: ModuleEntry = {
  id: "yakit-deposu-otonomi-suresi",
  title: "Yakıt Deposu Otonomi Süresi",
  href: "/yakit-deposu-otonomi-suresi",
  standard: "—",
};
const KAZIK_ELASTIK_KISALMASI: ModuleEntry = {
  id: "kazik-elastik-kisalmasi",
  title: "Kazık Elastik Kısalması",
  href: "/kazik-elastik-kisalmasi",
  standard: "—",
};
const KOMPANZASYON_REZONANS_KONTROLU: ModuleEntry = {
  id: "kompanzasyon-rezonans-kontrolu",
  title: "Kompanzasyon Rezonans Kontrolü",
  href: "/kompanzasyon-rezonans-kontrolu",
  standard: "—",
};
const KAPALI_SISTEM_DOLUM_DEBISI: ModuleEntry = {
  id: "kapali-sistem-dolum-debisi",
  title: "Kapalı Sistem Dolum Debisi",
  href: "/kapali-sistem-dolum-debisi",
  standard: "EN 12828",
};
const FAN_GIRIS_AGI_KAYBI: ModuleEntry = {
  id: "fan-giris-agi-kaybi",
  title: "Fan Giriş Ağı Kaybı",
  href: "/fan-giris-agi-kaybi",
  standard: "ASHRAE",
};
const BORU_HAVA_HIZI_KONTROLU: ModuleEntry = {
  id: "boru-hava-hizi-kontrolu",
  title: "Boru Hava Hızı Kontrolü",
  href: "/boru-hava-hizi-kontrolu",
  standard: "ISO 4414",
};
const ISI_POMPASI_KONDENSER_KAPASITESI: ModuleEntry = {
  id: "isi-pompasi-kondenser-kapasitesi",
  title: "Isı Pompası Kondenser Kapasitesi",
  href: "/isi-pompasi-kondenser-kapasitesi",
  standard: "—",
};
const YANGIN_HATTI_STATIK_BASINC: ModuleEntry = {
  id: "yangin-hatti-statik-basinc",
  title: "Yangın Hattı Statik Basınç Düşümü",
  href: "/yangin-hatti-statik-basinc",
  standard: "NFPA 13",
};

const SOGUTMA_KULESI_KAPASITESI_KONTROLU: ModuleEntry = {
  id: "sogutma-kulesi-kapasitesi-kontrolu",
  title: "Soğutma Kulesi Kapasitesi Kontrolü",
  href: "/sogutma-kulesi-kapasitesi-kontrolu",
  standard: "—",
};
const ISI_ESJANJORU_EFFEKTIVITESI: ModuleEntry = {
  id: "isi-esjanjoru-effektivitesi",
  title: "Isı Eşanjörü Effektivitesi (ε-NTU)",
  href: "/isi-esjanjoru-effektivitesi",
  standard: "—",
};
const KOMPRESSOR_ASPIRASYON_BASINC_KAYBI: ModuleEntry = {
  id: "kompressor-aspirasyon-basinc-kaybi",
  title: "Kompresör Aspirasyon Basınç Kaybı",
  href: "/kompressor-aspirasyon-basinc-kaybi",
  standard: "—",
};
const BUHAR_SISTEMI_VAKUUM_KONTROLU: ModuleEntry = {
  id: "buhar-sistemi-vakuum-kontrolu",
  title: "Buhar Sistemi Vakuum Kontrolü",
  href: "/buhar-sistemi-vakuum-kontrolu",
  standard: "ASME PTC 12.2",
};
const SOGUTMA_DOLUM_PROSEDURU_KONTROL_SURESI: ModuleEntry = {
  id: "sogutma-dolum-proseduru-kontrol-suresi",
  title: "Soğutma Dolum Prosedürü Kontrol Süresi",
  href: "/sogutma-dolum-proseduru-kontrol-suresi",
  standard: "—",
};
const MOTOR_ANMA_AKIMI: ModuleEntry = {
  id: "motor-anma-akimi",
  title: "Motor Anma Akımı",
  href: "/motor-anma-akimi",
  standard: "IEC 60034-1",
};
const TRAFO_EMPEDANS_GERILIM_DUSUMU: ModuleEntry = {
  id: "elektrik-trafo-impedans-gerilim",
  title: "Trafo Empedans Gerilim Düşümü",
  href: "/elektrik-trafo-impedans-gerilim",
  standard: "IEC 60076-1",
};
const KANAL_SIZDIRMAZLIK_SINIFI_KONTROLU: ModuleEntry = {
  id: "kanal-sizdirmazlik-sinifi-kontrolu",
  title: "Kanal Sızdırmazlık Sınıfı Kontrolü",
  href: "/kanal-sizdirmazlik-sinifi-kontrolu",
  standard: "EN 12237 / EN 1507",
};
const EV_SICAKLIK_KONFOR_KONTROLU: ModuleEntry = {
  id: "ev-sicaklik-konfor-kontrolu",
  title: "Ev Sıcaklık Konfor Kontrolü (PMV/PPD)",
  href: "/ev-sicaklik-konfor-kontrolu",
  standard: "ISO 7730",
};
const DOGALGAZ_BORU_BASINC_KAYBI: ModuleEntry = {
  id: "dogalgaz-boru-basinc-kaybi",
  title: "Doğalgaz Boru Basınç Kaybı (Renouard)",
  href: "/dogalgaz-boru-basinc-kaybi",
  standard: "Renouard",
};
const HATA_CEVRIM_EMPEDANSI_KONTROLU: ModuleEntry = {
  id: "hata-cevrim-empedansi-kontrolu",
  title: "Hata Çevrim Empedansı (Zs) Kontrolü",
  href: "/hata-cevrim-empedansi-kontrolu",
  standard: "IEC 60364-4-41",
};
const KIRIS_DONATI_ORANI_KONTROLU: ModuleEntry = {
  id: "kiris-donati-orani-kontrolu",
  title: "Kiriş Donatı Oranı Sınırları Kontrolü",
  href: "/kiris-donati-orani-kontrolu",
  standard: "TS 500",
};
const TEMEL_ELASTIK_OTURMASI: ModuleEntry = {
  id: "temel-elastik-oturmasi",
  title: "Temel Elastik (Ani) Oturması",
  href: "/temel-elastik-oturmasi",
  standard: "TS EN 1997-1",
};
const GES_PANEL_SIRA_ARASI_MESAFE: ModuleEntry = {
  id: "ges-panel-sira-arasi-mesafe",
  title: "GES Panel Sıra Arası Mesafe (Gölgelenme)",
  href: "/ges-panel-sira-arasi-mesafe",
  standard: "—",
};
const CATLAK_GENISLIGI_KONTROLU: ModuleEntry = {
  id: "catlak-genisligi-kontrolu",
  title: "Çatlak Genişliği Kontrolü",
  href: "/catlak-genisligi-kontrolu",
  standard: "TS EN 1992-1-1",
};
const BETON_OLGUNLUK_KALIP_ALMA_SURESI: ModuleEntry = {
  id: "beton-olgunluk-kalip-alma-suresi",
  title: "Beton Olgunluk Yöntemi ile Kalıp Alma Süresi",
  href: "/beton-olgunluk-kalip-alma-suresi",
  standard: "ASTM C1074",
};
const HARMONIK_BOZULMA_THD_K_FAKTORU: ModuleEntry = {
  id: "harmonik-bozulma-thd-k-faktoru",
  title: "Akım Harmonik Bozulması (THD) ve K-Faktörü",
  href: "/harmonik-bozulma-thd-k-faktoru",
  standard: "IEC 61000-2-2",
};
const TERMOSIFON_DUS_SURESI: ModuleEntry = {
  id: "termosifon-dus-suresi",
  title: "Termosifon / Boyler Duş Süresi",
  href: "/termosifon-dus-suresi",
  standard: "—",
};
const YOGUSMA_ONLEYICI_YALITIM_KALINLIGI: ModuleEntry = {
  id: "yogusma-onleyici-yalitim-kalinligi",
  title: "Soğuk Boru Yoğuşma Önleyici Yalıtım Kalınlığı",
  href: "/yogusma-onleyici-yalitim-kalinligi",
  standard: "EN ISO 12241",
};
const HAVA_KARISIM_NOKTASI: ModuleEntry = {
  id: "hava-karisim-noktasi",
  title: "Hava Karışım Noktası (Taze + Dönüş Havası)",
  href: "/hava-karisim-noktasi",
  standard: "ASHRAE Fundamentals",
};
const NOKTA_YONTEMI_AYDINLIK_DUZEYI: ModuleEntry = {
  id: "nokta-yontemi-aydinlik-duzeyi",
  title: "Nokta Yöntemiyle Aydınlık Düzeyi",
  href: "/nokta-yontemi-aydinlik-duzeyi",
  standard: "—",
};
const GERILIM_DENGESIZLIGI_KONTROLU: ModuleEntry = {
  id: "gerilim-dengesizligi-kontrolu",
  title: "Gerilim Dengesizliği Kontrolü",
  href: "/gerilim-dengesizligi-kontrolu",
  standard: "IEC 61000-4-30",
};
const KOSE_KAYNAGI_DIKIS_KAPASITESI: ModuleEntry = {
  id: "kose-kaynagi-dikis-kapasitesi",
  title: "Köşe Kaynağı Dikiş Kapasitesi",
  href: "/kose-kaynagi-dikis-kapasitesi",
  standard: "TS EN 1993-1-8",
};
const KOMBI_SICAK_SU_DEBISI: ModuleEntry = {
  id: "kombi-sicak-su-debisi",
  title: "Kombi / Ani Su Isıtıcı Sıcak Su Debisi",
  href: "/kombi-sicak-su-debisi",
  standard: "EN 13203-1",
};
const YERDEN_ISITMA_YUZEY_SICAKLIGI: ModuleEntry = {
  id: "yerden-isitma-yuzey-sicakligi",
  title: "Yerden Isıtma Yüzey Sıcaklığı Kontrolü",
  href: "/yerden-isitma-yuzey-sicakligi",
  standard: "TS EN 1264-2",
};
const TOPRAKLAMA_CUBUGU_DIRENCI: ModuleEntry = {
  id: "topraklama-cubugu-direnci",
  title: "Topraklama Çubuğu (Kazık) Yayılma Direnci",
  href: "/topraklama-cubugu-direnci",
  standard: "IEEE Std 142",
};
const CELIK_BASINC_BURKULMA_DAYANIMI: ModuleEntry = {
  id: "celik-basinc-burkulma-dayanimi",
  title: "Çelik Basınç Elemanı Burkulma Dayanımı",
  href: "/celik-basinc-burkulma-dayanimi",
  standard: "TS EN 1993-1-1",
};
const ZEMIN_SIVILASMA_GUVENLIK_SAYISI: ModuleEntry = {
  id: "zemin-sivilasma-guvenlik-sayisi",
  title: "Zemin Sıvılaşma Güvenlik Sayısı (SPT)",
  href: "/zemin-sivilasma-guvenlik-sayisi",
  standard: "Youd vd. 2001",
};
const HISSEDILEN_SICAKLIK: ModuleEntry = {
  id: "hissedilen-sicaklik",
  title: "Hissedilen Sıcaklık (Isı İndeksi / Rüzgar Soğuğu)",
  href: "/hissedilen-sicaklik",
  standard: "NWS",
};
const POMPA_ISLETME_NOKTASI: ModuleEntry = {
  id: "pompa-isletme-noktasi",
  title: "Pompa İşletme Noktası (Pompa–Sistem Eğrisi)",
  href: "/pompa-isletme-noktasi",
  standard: "—",
};
const KALDIRMA_SAPANI_KOL_YUKU: ModuleEntry = {
  id: "kaldirma-sapani-kol-yuku",
  title: "Kaldırma Sapanı Kol Yükü ve WLL Kontrolü",
  href: "/kaldirma-sapani-kol-yuku",
  standard: "TS EN 13414-1",
};
const GES_DIZI_PANEL_SAYISI: ModuleEntry = {
  id: "ges-dizi-panel-sayisi",
  title: "GES Dizi (String) Panel Sayısı",
  href: "/ges-dizi-panel-sayisi",
  standard: "IEC 62548",
};
const BULONLU_BIRLESIM_KESME_EZILME: ModuleEntry = {
  id: "bulonlu-birlesim-kesme-ezilme",
  title: "Bulonlu Birleşim Kesme ve Ezilme Dayanımı",
  href: "/bulonlu-birlesim-kesme-ezilme",
  standard: "TS EN 1993-1-8",
};
const DUVAR_KAGIDI_RULO_SAYISI: ModuleEntry = {
  id: "duvar-kagidi-rulo-sayisi",
  title: "Duvar Kağıdı Rulo Sayısı",
  href: "/duvar-kagidi-rulo-sayisi",
  standard: "—",
};
const KONTROL_VANASI_OTORITESI: ModuleEntry = {
  id: "kontrol-vanasi-otoritesi",
  title: "Kontrol Vanası Otoritesi",
  href: "/kontrol-vanasi-otoritesi",
  standard: "—",
};
const SOGUK_ODA_URUN_YUKU: ModuleEntry = {
  id: "soguk-oda-urun-yuku",
  title: "Soğuk Oda Ürün Soğutma Yükü",
  href: "/soguk-oda-urun-yuku",
  standard: "ASHRAE Refrigeration",
};
const TRAFO_PARALEL_YUK_PAYLASIMI: ModuleEntry = {
  id: "trafo-paralel-yuk-paylasimi",
  title: "Trafoların Paralel Çalışma Yük Paylaşımı",
  href: "/trafo-paralel-yuk-paylasimi",
  standard: "IEC 60076-8",
};
const CELIK_KIRIS_EGILME_KESME: ModuleEntry = {
  id: "celik-kiris-egilme-kesme",
  title: "Çelik Kiriş Eğilme ve Kesme Dayanımı",
  href: "/celik-kiris-egilme-kesme",
  standard: "TS EN 1993-1-1",
};
const HAVUZ_KLOR_DOZAJI: ModuleEntry = {
  id: "havuz-klor-dozaji",
  title: "Havuz Klor Dozajı",
  href: "/havuz-klor-dozaji",
  standard: "—",
};
const CELIK_KIRIS_YANAL_BURULMALI_BURKULMA: ModuleEntry = {
  id: "celik-kiris-yanal-burulmali-burkulma",
  title: "Çelik Kiriş Yanal Burulmalı Burkulma",
  href: "/celik-kiris-yanal-burulmali-burkulma",
  standard: "TS EN 1993-1-1",
};
const TABLALI_KIRIS_ETKILI_GENISLIK: ModuleEntry = {
  id: "tablali-kiris-etkili-genislik",
  title: "Tablalı (T/L) Kiriş Etkili Tabla Genişliği",
  href: "/tablali-kiris-etkili-genislik",
  standard: "TS EN 1992-1-1",
};
const BORU_GENLESME_KOLU_BOYU: ModuleEntry = {
  id: "boru-genlesme-kolu-boyu",
  title: "Boru Genleşme Kolu Boyu (Kılavuzlu Konsol)",
  href: "/boru-genlesme-kolu-boyu",
  standard: "—",
};
const DOGALGAZ_TUKETIM_SAYAC_SECIMI: ModuleEntry = {
  id: "dogalgaz-tuketim-sayac-secimi",
  title: "Doğalgaz Tüketim Debisi ve Sayaç Seçimi",
  href: "/dogalgaz-tuketim-sayac-secimi",
  standard: "TS EN 1359",
};
const ELEKTRIK_BORUSU_DOLULUK_ORANI: ModuleEntry = {
  id: "elektrik-borusu-doluluk-orani",
  title: "Elektrik Borusu (Konduit) Doluluk Oranı",
  href: "/elektrik-borusu-doluluk-orani",
  standard: "NEC",
};
const GLOB_TERMOMETRE_OPERATIF_SICAKLIK: ModuleEntry = {
  id: "glob-termometre-operatif-sicaklik",
  title: "Ortalama Işınım ve Operatif Sıcaklık (Glob Termometre)",
  href: "/glob-termometre-operatif-sicaklik",
  standard: "TS EN ISO 7726",
};
const TOPRAK_KAYNAKLI_ISI_POMPASI_SONDAJ_BOYU: ModuleEntry = {
  id: "toprak-kaynakli-isi-pompasi-sondaj-boyu",
  title: "Toprak Kaynaklı Isı Pompası Sondaj Boyu",
  href: "/toprak-kaynakli-isi-pompasi-sondaj-boyu",
  standard: "VDI 4640",
};
const WENNER_ZEMIN_OZDIRENCI: ModuleEntry = {
  id: "wenner-zemin-ozdirenci",
  title: "Zemin Özdirenci Ölçümü (Wenner Yöntemi)",
  href: "/wenner-zemin-ozdirenci",
  standard: "IEEE Std 81",
};
const AHSAP_KIRIS_EGILME_KONTROLU: ModuleEntry = {
  id: "ahsap-kiris-egilme-kontrolu",
  title: "Ahşap Kiriş Eğilme Kontrolü",
  href: "/ahsap-kiris-egilme-kontrolu",
  standard: "TS EN 1995-1-1",
};
const RADYATOR_DILIM_SAYISI: ModuleEntry = {
  id: "radyator-dilim-sayisi",
  title: "Radyatör Dilim Sayısı",
  href: "/radyator-dilim-sayisi",
  standard: "TS EN 442-2",
};
const HAZEN_WILLIAMS_SURTUNME_KAYBI: ModuleEntry = {
  id: "hazen-williams-surtunme-kaybi",
  title: "Hazen-Williams Sürtünme Kaybı (Yangın Tesisatı)",
  href: "/hazen-williams-surtunme-kaybi",
  standard: "NFPA 13",
};
const KAZAN_VERIMI_DOGRUDAN_YONTEM: ModuleEntry = {
  id: "kazan-verimi-dogrudan-yontem",
  title: "Kazan Verimi (Doğrudan Yöntem)",
  href: "/kazan-verimi-dogrudan-yontem",
  standard: "—",
};
const KABLO_CEKME_KUVVETI: ModuleEntry = {
  id: "kablo-cekme-kuvveti",
  title: "Kablo Çekme Kuvveti (Kapstan Denklemi)",
  href: "/kablo-cekme-kuvveti",
  standard: "—",
};
const AHSAP_KIRIS_SEHIM_KONTROLU: ModuleEntry = {
  id: "ahsap-kiris-sehim-kontrolu",
  title: "Ahşap Kiriş Sehim Kontrolü (Sünme Dahil)",
  href: "/ahsap-kiris-sehim-kontrolu",
  standard: "TS EN 1995-1-1",
};
const IC_YUZEY_KUF_RISKI: ModuleEntry = {
  id: "ic-yuzey-kuf-riski",
  title: "Duvar/Pencere İç Yüzey Sıcaklığı ve Küf Riski",
  href: "/ic-yuzey-kuf-riski",
  standard: "TS EN ISO 13788",
};
const HAVA_AKIMI_RAHATSIZLIGI_DR: ModuleEntry = {
  id: "hava-akimi-rahatsizligi-dr",
  title: "Hava Akımı Rahatsızlığı (Draught Rate, DR)",
  href: "/hava-akimi-rahatsizligi-dr",
  standard: "TS EN ISO 7730",
};
const SOGUTUCU_AKISKAN_AZAMI_SARJ: ModuleEntry = {
  id: "sogutucu-akiskan-azami-sarj",
  title: "Yanıcı Soğutucu Akışkan Azami Şarj Miktarı",
  href: "/sogutucu-akiskan-azami-sarj",
  standard: "TS EN 378-1",
};
const AKU_ODASI_HAVALANDIRMA: ModuleEntry = {
  id: "aku-odasi-havalandirma",
  title: "Akü Odası Havalandırma Debisi (Hidrojen)",
  href: "/aku-odasi-havalandirma",
  standard: "EN IEC 62485-2",
};
const AHSAP_KOLON_BURKULMA_KONTROLU: ModuleEntry = {
  id: "ahsap-kolon-burkulma-kontrolu",
  title: "Ahşap Kolon Burkulma Kontrolü",
  href: "/ahsap-kolon-burkulma-kontrolu",
  standard: "TS EN 1995-1-1",
};
const HAVUZ_BUHARLASMA_ISI_KAYBI: ModuleEntry = {
  id: "havuz-buharlasma-isi-kaybi",
  title: "Kapalı Havuz Buharlaşma ve Isı Kaybı",
  href: "/havuz-buharlasma-isi-kaybi",
  standard: "ASHRAE",
};
const SOGUK_ODA_KAPI_INFILTRASYON_YUKU: ModuleEntry = {
  id: "soguk-oda-kapi-infiltrasyon-yuku",
  title: "Soğuk Oda Kapı İnfiltrasyon Yükü",
  href: "/soguk-oda-kapi-infiltrasyon-yuku",
  standard: "ASHRAE",
};
const BORU_ICI_TASINIM_KATSAYISI: ModuleEntry = {
  id: "boru-ici-tasinim-katsayisi",
  title: "Boru İçi Taşınım Katsayısı (Gnielinski / Dittus-Boelter)",
  href: "/boru-ici-tasinim-katsayisi",
  standard: "Gnielinski",
};
const TOPRAKLAMA_IZGARASI_DIRENCI: ModuleEntry = {
  id: "topraklama-izgarasi-direnci",
  title: "Topraklama Izgarası (Ağ) Direnci",
  href: "/topraklama-izgarasi-direnci",
  standard: "IEEE Std 80",
};
const CIFT_DONATILI_KIRIS_MOMENT_KAPASITESI: ModuleEntry = {
  id: "cift-donatili-kiris-moment-kapasitesi",
  title: "Çift Donatılı Kiriş Moment Kapasitesi",
  href: "/cift-donatili-kiris-moment-kapasitesi",
  standard: "TS 500",
};
const UST_KAT_SU_BASINCI_KONTROLU: ModuleEntry = {
  id: "ust-kat-su-basinci-kontrolu",
  title: "Üst Kat Su Basıncı ve Hidrofor İhtiyacı",
  href: "/ust-kat-su-basinci-kontrolu",
  standard: "—",
};

const BUHAR_SIKISTIRMALI_SOGUTMA_CEVRIMI: ModuleEntry = {
  id: "buhar-sikistirmali-sogutma-cevrimi",
  title: "Buhar Sıkıştırmalı Soğutma Çevrimi (Entalpi Yöntemi)",
  href: "/buhar-sikistirmali-sogutma-cevrimi",
  standard: "—",
};
const SOGUTMA_SERPANTINI_YUKU: ModuleEntry = {
  id: "sogutma-serpantini-yuku",
  title: "Soğutma Serpantini Yükü (Nem Alma)",
  href: "/sogutma-serpantini-yuku",
  standard: "ASHRAE",
};
const YANGIN_SUYU_DEPOSU_HACMI: ModuleEntry = {
  id: "yangin-suyu-deposu-hacmi",
  title: "Sprinkler Tasarım Debisi ve Yangın Suyu Deposu Hacmi",
  href: "/yangin-suyu-deposu-hacmi",
  standard: "TS EN 12845",
};
const IZIN_VERILEN_DOKUNMA_ADIM_GERILIMI: ModuleEntry = {
  id: "izin-verilen-dokunma-adim-gerilimi",
  title: "İzin Verilen Dokunma ve Adım Gerilimi",
  href: "/izin-verilen-dokunma-adim-gerilimi",
  standard: "IEEE Std 80",
};
const TBDY_YATAY_ELASTIK_TASARIM_SPEKTRUMU: ModuleEntry = {
  id: "tbdy-yatay-elastik-tasarim-spektrumu",
  title: "TBDY 2018 Yatay Elastik Tasarım Spektrumu",
  href: "/tbdy-yatay-elastik-tasarim-spektrumu",
  standard: "TBDY 2018",
};
const EVAPORATIF_SOGUTMA_CIKIS_SICAKLIGI: ModuleEntry = {
  id: "evaporatif-sogutma-cikis-sicakligi",
  title: "Evaporatif (Adyabatik) Soğutma Çıkış Sıcaklığı",
  href: "/evaporatif-sogutma-cikis-sicakligi",
  standard: "ASHRAE",
};
const CHILLER_IPLV: ModuleEntry = {
  id: "chiller-iplv",
  title: "Chiller Kısmi Yük Verimi (IPLV)",
  href: "/chiller-iplv",
  standard: "AHRI 550/590",
};
const MOTOR_SARGI_SICAKLIGI_DIRENC_YONTEMI: ModuleEntry = {
  id: "motor-sargi-sicakligi-direnc-yontemi",
  title: "Motor Sargı Sıcaklığı (Direnç Yöntemi)",
  href: "/motor-sargi-sicakligi-direnc-yontemi",
  standard: "IEC 60034-1",
};
const CELIK_CEKME_ELEMANI_DAYANIMI: ModuleEntry = {
  id: "celik-cekme-elemani-dayanimi",
  title: "Çelik Çekme Elemanı Dayanımı",
  href: "/celik-cekme-elemani-dayanimi",
  standard: "TS EN 1993-1-1",
};
const YAGMUR_OLUGU_KAPASITESI: ModuleEntry = {
  id: "yagmur-olugu-kapasitesi",
  title: "Yağmur Oluğu Taşıma Kapasitesi (Manning)",
  href: "/yagmur-olugu-kapasitesi",
  standard: "—",
};
const RAKIM_HAVA_YOGUNLUGU_FAN_DUZELTMESI: ModuleEntry = {
  id: "rakim-hava-yogunlugu-fan-duzeltmesi",
  title: "Rakıma Göre Hava Yoğunluğu ve Fan Düzeltmesi",
  href: "/rakim-hava-yogunlugu-fan-duzeltmesi",
  standard: "ASHRAE",
};
const POMPA_VFD_ENERJI_TASARRUFU: ModuleEntry = {
  id: "pompa-vfd-enerji-tasarrufu",
  title: "Pompa/Fan Devir Düşürme Enerji Tasarrufu (VFD)",
  href: "/pompa-vfd-enerji-tasarrufu",
  standard: "—",
};
const UC_FAZ_DENGESIZ_NOTR_AKIMI: ModuleEntry = {
  id: "uc-faz-dengesiz-notr-akimi",
  title: "Üç Faz Dengesiz Yük Nötr Akımı",
  href: "/uc-faz-dengesiz-notr-akimi",
  standard: "—",
};
const ISTINAT_DUVARI_KAYMA_GUVENLIGI: ModuleEntry = {
  id: "istinat-duvari-kayma-guvenligi",
  title: "İstinat Duvarı Kayma Güvenliği Kontrolü",
  href: "/istinat-duvari-kayma-guvenligi",
  standard: "—",
};
const PENCERE_GUNES_ISI_KAZANCI: ModuleEntry = {
  id: "pencere-gunes-isi-kazanci",
  title: "Pencere Güneş Isı Kazancı (SHGC)",
  href: "/pencere-gunes-isi-kazanci",
  standard: "ASHRAE",
};

const FAN_SPESIFIK_GUC_SFP: ModuleEntry = {
  id: "fan-spesifik-guc-sfp",
  title: "Fan Spesifik Gücü (SFP) Kontrolü",
  href: "/fan-spesifik-guc-sfp",
  standard: "EN 13779",
};

const FARK_BASINCLI_DEBIMETRE: ModuleEntry = {
  id: "fark-basincli-debimetre",
  title: "Fark Basınçlı Debi Ölçer (Orifis / Venturi)",
  href: "/fark-basincli-debimetre",
  standard: "ISO 5167",
};

const KABLO_ASIRI_YUK_KORUMA_KONTROLU: ModuleEntry = {
  id: "kablo-asiri-yuk-koruma-kontrolu",
  title: "Kablo Aşırı Yük Koruma Koordinasyonu",
  href: "/kablo-asiri-yuk-koruma-kontrolu",
  standard: "IEC 60364",
};

const BETON_CATLAMA_MOMENTI: ModuleEntry = {
  id: "beton-catlama-momenti",
  title: "Betonarme Kesit Çatlama Momenti",
  href: "/beton-catlama-momenti",
  standard: "TS EN 1992",
};

const PV_HUCRE_SICAKLIGI_GUC: ModuleEntry = {
  id: "pv-hucre-sicakligi-guc",
  title: "GES Panel Hücre Sıcaklığı ve Güç Kaybı",
  href: "/pv-hucre-sicakligi-guc",
  standard: "IEC 61215",
};

const BORU_BIRIM_AGIRLIGI: ModuleEntry = {
  id: "boru-birim-agirligi",
  title: "Boru Birim Uzunluk Ağırlığı (Boru + Su + Yalıtım)",
  href: "/boru-birim-agirligi",
  standard: "—",
};

const ISI_ESANJORU_KIRLENME_U: ModuleEntry = {
  id: "isi-esanjoru-kirlenme-u",
  title: "Eşanjör Toplam Isı Geçirgenliği (Kirlenme Dahil)",
  href: "/isi-esanjoru-kirlenme-u",
  standard: "TEMA",
};

const AKIM_TRAFOSU_YUKU: ModuleEntry = {
  id: "akim-trafosu-yuku",
  title: "Akım Trafosu (CT) Sekonder Yük Kontrolü",
  href: "/akim-trafosu-yuku",
  standard: "IEC 61869-2",
};

const BETON_ELASTISITE_MODULU: ModuleEntry = {
  id: "beton-elastisite-modulu",
  title: "Beton Elastisite Modülü ve Modüler Oran",
  href: "/beton-elastisite-modulu",
  standard: "TS EN 1992",
};

const TERMAL_KOPRU_ISI_KAYBI: ModuleEntry = {
  id: "termal-kopru-isi-kaybi",
  title: "Isıl Köprü (Doğrusal) Isı Kaybı",
  href: "/termal-kopru-isi-kaybi",
  standard: "TS EN ISO 14683",
};

const POMPA_CARKI_KESME: ModuleEntry = {
  id: "pompa-carki-kesme",
  title: "Pompa Çarkı Tıraşlama (Çap Değişimi)",
  href: "/pompa-carki-kesme",
  standard: "ISO 9906",
};

const BORU_SISTEM_SU_HACMI: ModuleEntry = {
  id: "boru-sistem-su-hacmi",
  title: "Hidronik Sistem Su Hacmi",
  href: "/boru-sistem-su-hacmi",
  standard: "—",
};

const DC_KABLO_GERILIM_DUSUMU: ModuleEntry = {
  id: "dc-kablo-gerilim-dusumu",
  title: "DC Kablo Gerilim Düşümü (GES / Akü Hattı)",
  href: "/dc-kablo-gerilim-dusumu",
  standard: "IEC 62548",
};

const DONATI_CELIGI_METRAJI: ModuleEntry = {
  id: "donati-celigi-metraji",
  title: "Donatı Çeliği Ağırlığı ve Metrajı",
  href: "/donati-celigi-metraji",
  standard: "TS 708",
};

const ODA_HAVA_DEGISIM_KIRLETICI_AZALMA: ModuleEntry = {
  id: "oda-hava-degisim-kirletici-azalma",
  title: "Oda Havalandırma Süresi (CO₂ / Kirletici Azalması)",
  href: "/oda-hava-degisim-kirletici-azalma",
  standard: "ASHRAE",
};

const PIS_SU_POMPA_KUYUSU_HACMI: ModuleEntry = {
  id: "pis-su-pompa-kuyusu-hacmi",
  title: "Drenaj / Pis Su Pompa Kuyusu Faydalı Hacmi",
  href: "/pis-su-pompa-kuyusu-hacmi",
  standard: "ANSI/HI 9.8",
};

const IC_ISI_KAZANCI: ModuleEntry = {
  id: "ic-isi-kazanci",
  title: "Mahal İç Isı Kazancı (İnsan + Aydınlatma + Ekipman)",
  href: "/ic-isi-kazanci",
  standard: "ASHRAE",
};

const MOTOR_KALKIS_GERILIM_DUSUMU: ModuleEntry = {
  id: "motor-kalkis-gerilim-dusumu",
  title: "Motor Kalkışında Gerilim Düşümü",
  href: "/motor-kalkis-gerilim-dusumu",
  standard: "IEC 60364-5-52",
};

const BETON_HACMI_MIKSER_SAYISI: ModuleEntry = {
  id: "beton-hacmi-mikser-sayisi",
  title: "Beton Sipariş Hacmi ve Mikser Sayısı",
  href: "/beton-hacmi-mikser-sayisi",
  standard: "TS EN 206",
};

const GURULTU_SEVIYESI_TOPLAMA: ModuleEntry = {
  id: "gurultu-seviyesi-toplama",
  title: "Gürültü Seviyesi Toplama ve Mesafe Azalması",
  href: "/gurultu-seviyesi-toplama",
  standard: "ISO 9613-2",
};

const ISI_POMPASI_DENGE_NOKTASI: ModuleEntry = {
  id: "isi-pompasi-denge-noktasi",
  title: "Isı Pompası Denge Noktası (Bivalent)",
  href: "/isi-pompasi-denge-noktasi",
  standard: "TS EN 14825",
};

const UFLEME_HAVASI_DEBISI: ModuleEntry = {
  id: "ufleme-havasi-debisi",
  title: "Üfleme Havası Debisi (Duyulur Yükten)",
  href: "/ufleme-havasi-debisi",
  standard: "ASHRAE",
};

const KABLO_ILETKEN_SICAKLIGI: ModuleEntry = {
  id: "kablo-iletken-sicakligi",
  title: "Kablo İletken Sıcaklığı (Yüklenmeye Göre)",
  href: "/kablo-iletken-sicakligi",
  standard: "IEC 60287",
};

const YUK_KOMBINASYONU_TASARIM_YUKU: ModuleEntry = {
  id: "yuk-kombinasyonu-tasarim-yuku",
  title: "Düşey Yük Kombinasyonu (1,4G+1,6Q / 1,35G+1,5Q)",
  href: "/yuk-kombinasyonu-tasarim-yuku",
  standard: "TS 500",
};

const PERDE_KUMAS_MIKTARI: ModuleEntry = {
  id: "perde-kumas-miktari",
  title: "Perde Kumaşı Miktarı",
  href: "/perde-kumas-miktari",
  standard: "—",
};

const SOGUTMA_KULESI_MAKYAJ_SUYU: ModuleEntry = {
  id: "sogutma-kulesi-makyaj-suyu",
  title: "Soğutma Kulesi Makyaj Suyu ve Blöf",
  href: "/sogutma-kulesi-makyaj-suyu",
  standard: "ASHRAE",
};

const DETUNED_REAKTOR_AYAR_FREKANSI: ModuleEntry = {
  id: "detuned-reaktor-ayar-frekansi",
  title: "Seri Reaktörlü Kompanzasyon Ayar Frekansı",
  href: "/detuned-reaktor-ayar-frekansi",
  standard: "IEC 61642",
};

const KABLO_ILETKEN_KUTLESI: ModuleEntry = {
  id: "kablo-iletken-kutlesi",
  title: "Kablo İletken Metal Kütlesi",
  href: "/kablo-iletken-kutlesi",
  standard: "—",
};

const BASIT_KIRIS_KESIT_TESIRLERI: ModuleEntry = {
  id: "basit-kiris-kesit-tesirleri",
  title: "Basit Mesnetli Kiriş Kesit Tesirleri (M, V)",
  href: "/basit-kiris-kesit-tesirleri",
  standard: "—",
};

const SU_SERTLIGI_BIRIM_DONUSUMU: ModuleEntry = {
  id: "su-sertligi-birim-donusumu",
  title: "Su Sertliği Birim Dönüşümü ve Sınıfı",
  href: "/su-sertligi-birim-donusumu",
  standard: "—",
};

const BUHAR_TUKETIMI_ISI_SERPANTINI: ModuleEntry = {
  id: "buhar-tuketimi-isi-serpantini",
  title: "Buharlı Isıtıcı Buhar Tüketimi",
  href: "/buhar-tuketimi-isi-serpantini",
  standard: "—",
};

const PLAKALI_ESANJOR_PLAKA_SAYISI: ModuleEntry = {
  id: "plakali-esanjor-plaka-sayisi",
  title: "Plakalı Eşanjör Plaka Sayısı",
  href: "/plakali-esanjor-plaka-sayisi",
  standard: "—",
};

const ANA_ES_POTANSIYEL_BAGLANTI_ILETKENI: ModuleEntry = {
  id: "ana-es-potansiyel-baglanti-iletkeni",
  title: "Ana Eş Potansiyel Bağlantı İletkeni Kesiti",
  href: "/ana-es-potansiyel-baglanti-iletkeni",
  standard: "IEC 60364-5-54",
};

const KOLON_YUK_TOPLAMA: ModuleEntry = {
  id: "kolon-yuk-toplama",
  title: "Kolon Eksenel Yük Toplama (Etki Alanı)",
  href: "/kolon-yuk-toplama",
  standard: "—",
};

const SICAK_SU_BIRIM_MALIYETI: ModuleEntry = {
  id: "sicak-su-birim-maliyeti",
  title: "Sıcak Su Birim Maliyeti",
  href: "/sicak-su-birim-maliyeti",
  standard: "—",
};

const POMPALAMA_SPESIFIK_ENERJISI: ModuleEntry = {
  id: "pompalama-spesifik-enerjisi",
  title: "Pompalama Spesifik Enerjisi ve Yıllık Maliyet",
  href: "/pompalama-spesifik-enerjisi",
  standard: "—",
};

const KABLO_DIRENCI_SICAKLIK_DUZELTMESI: ModuleEntry = {
  id: "kablo-direnci-sicaklik-duzeltmesi",
  title: "Kablo İletken Direnci ve Sıcaklık Düzeltmesi",
  href: "/kablo-direnci-sicaklik-duzeltmesi",
  standard: "IEC 60228",
};

const KESIT_OZELLIKLERI: ModuleEntry = {
  id: "kesit-ozellikleri",
  title: "Kesit Özellikleri (Dikdörtgen / Daire / Boru)",
  href: "/kesit-ozellikleri",
  standard: "—",
};

const YAKIT_TUKETIMI_LPG_PELET_ODUN: ModuleEntry = {
  id: "yakit-tuketimi-lpg-pelet-odun",
  title: "Yakıt Tüketimi ve Maliyeti (LPG / Pelet / Odun)",
  href: "/yakit-tuketimi-lpg-pelet-odun",
  standard: "—",
};

const ISITMA_SICAKLIGI_DUSURME_TASARRUFU: ModuleEntry = {
  id: "isitma-sicakligi-dusurme-tasarrufu",
  title: "İç Sıcaklık Düşürme ile Isıtma Tasarrufu",
  href: "/isitma-sicakligi-dusurme-tasarrufu",
  standard: "TS 825",
};

const KANAL_SAC_AGIRLIGI: ModuleEntry = {
  id: "kanal-sac-agirligi",
  title: "Hava Kanalı Sac Alanı ve Ağırlığı",
  href: "/kanal-sac-agirligi",
  standard: "SMACNA",
};

const ENERJI_CO2_EMISYONU: ModuleEntry = {
  id: "enerji-co2-emisyonu",
  title: "Enerji Tüketiminden CO₂ Emisyonu",
  href: "/enerji-co2-emisyonu",
  standard: "IPCC 2006",
};

const BETONARME_KALIP_ALANI: ModuleEntry = {
  id: "betonarme-kalip-alani",
  title: "Betonarme Kalıp Alanı Metrajı",
  href: "/betonarme-kalip-alani",
  standard: "—",
};

const YANGIN_YUKU_YOGUNLUGU: ModuleEntry = {
  id: "yangin-yuku-yogunlugu",
  title: "Yangın Yükü Yoğunluğu (MJ/m²)",
  href: "/yangin-yuku-yogunlugu",
  standard: "TS EN 1991-1-2",
};

const GUC_UCGENI_DONUSUMU: ModuleEntry = {
  id: "guc-ucgeni-donusumu",
  title: "Güç Üçgeni Dönüşümü (P, Q, S, I)",
  href: "/guc-ucgeni-donusumu",
  standard: "—",
};

const ASIRI_AKIM_ROLE_ACMA_SURESI: ModuleEntry = {
  id: "asiri-akim-role-acma-suresi",
  title: "Ters Zamanlı Aşırı Akım Rölesi Açma Süresi",
  href: "/asiri-akim-role-acma-suresi",
  standard: "IEC 60255-151",
};

const HENDEK_KAZI_HACMI: ModuleEntry = {
  id: "hendek-kazi-hacmi",
  title: "Hendek Kazı Hacmi (Şevli Kesit)",
  href: "/hendek-kazi-hacmi",
  standard: "—",
};

const BORU_YALITIM_METRAJI: ModuleEntry = {
  id: "boru-yalitim-metraji",
  title: "Boru Yalıtımı Hacim ve Kaplama Metrajı",
  href: "/boru-yalitim-metraji",
  standard: "—",
};

const ISITMA_YAKITI_MALIYET_KARSILASTIRMASI: ModuleEntry = {
  id: "isitma-yakiti-maliyet-karsilastirmasi",
  title: "Isıtma Yakıtı Maliyet Karşılaştırması",
  href: "/isitma-yakiti-maliyet-karsilastirmasi",
  standard: "—",
};

const KAZAN_KAPASITESI_SECIMI: ModuleEntry = {
  id: "kazan-kapasitesi-secimi",
  title: "Isıtma Kazanı Kapasite Seçimi",
  href: "/kazan-kapasitesi-secimi",
  standard: "TS EN 12828",
};

const GRAVITE_BORU_KAPASITESI_MANNING: ModuleEntry = {
  id: "gravite-boru-kapasitesi-manning",
  title: "Gravite Atık Su Borusu Kapasitesi (Manning)",
  href: "/gravite-boru-kapasitesi-manning",
  standard: "EN 752",
};

const SEBEKE_GERILIM_HARMONIK_BOZULMASI: ModuleEntry = {
  id: "sebeke-gerilim-harmonik-bozulmasi",
  title: "Şebeke Gerilim Harmonik Bozulması (THDv)",
  href: "/sebeke-gerilim-harmonik-bozulmasi",
  standard: "EN 50160",
};

const IKI_ACIKLIKLI_SUREKLI_KIRIS: ModuleEntry = {
  id: "iki-aciklikli-surekli-kiris",
  title: "İki Açıklıklı Sürekli Kiriş Tesirleri",
  href: "/iki-aciklikli-surekli-kiris",
  standard: "—",
};

const HAVUZ_ILK_ISITMA_SURESI: ModuleEntry = {
  id: "havuz-ilk-isitma-suresi",
  title: "Havuz İlk Isıtma Süresi",
  href: "/havuz-ilk-isitma-suresi",
  standard: "—",
};

const MERDIVEN_KAPISI_ACMA_KUVVETI: ModuleEntry = {
  id: "merdiven-kapisi-acma-kuvveti",
  title: "Basınçlandırılmış Merdiven Kapısı Açma Kuvveti",
  href: "/merdiven-kapisi-acma-kuvveti",
  standard: "NFPA 92",
};

const CHILLER_KONDENSER_SU_DEBISI: ModuleEntry = {
  id: "chiller-kondenser-su-debisi",
  title: "Chiller Kondenser Isısı ve Su Debisi",
  href: "/chiller-kondenser-su-debisi",
  standard: "—",
};

const ARMATUR_YERLESIM_ARALIGI: ModuleEntry = {
  id: "armatur-yerlesim-araligi",
  title: "Armatür Yerleşimi ve Aralık (SHR) Kontrolü",
  href: "/armatur-yerlesim-araligi",
  standard: "TS EN 12464-1",
};

const KAZIK_GRUBU_KAZIK_SAYISI: ModuleEntry = {
  id: "kazik-grubu-kazik-sayisi",
  title: "Kazıklı Temel Kazık Sayısı ve Başlık Boyutu",
  href: "/kazik-grubu-kazik-sayisi",
  standard: "TS EN 1997-1",
};

const GES_INVERTOR_GUCU: ModuleEntry = {
  id: "ges-invertor-gucu",
  title: "GES İnvertör Gücü Seçimi (DC/AC Oranı)",
  href: "/ges-invertor-gucu",
  standard: "IEC 62548",
};

const BASINCLI_HAVA_KACAK_ORANI: ModuleEntry = {
  id: "basincli-hava-kacak-orani",
  title: "Basınçlı Hava Kaçak Oranı (Yük/Boşta Süresi)",
  href: "/basincli-hava-kacak-orani",
  standard: "ISO 11011",
};

const KONDENS_GERI_KAZANIM_TASARRUFU: ModuleEntry = {
  id: "kondens-geri-kazanim-tasarrufu",
  title: "Kondens Geri Kazanımı Yakıt Tasarrufu",
  href: "/kondens-geri-kazanim-tasarrufu",
  standard: "—",
};

const TRAFO_YILLIK_KAYIP_MALIYETI: ModuleEntry = {
  id: "trafo-yillik-kayip-maliyeti",
  title: "Trafo Yıllık Kayıp Enerjisi ve Maliyeti",
  href: "/trafo-yillik-kayip-maliyeti",
  standard: "IEC 60076-20",
};

const CATI_YAGMUR_GIDER_SAYISI: ModuleEntry = {
  id: "cati-yagmur-gider-sayisi",
  title: "Çatı Yağmur Gideri Sayısı",
  href: "/cati-yagmur-gider-sayisi",
  standard: "TS EN 12056-3",
};

const NEM_ALMA_CIHAZI_KAPASITESI: ModuleEntry = {
  id: "nem-alma-cihazi-kapasitesi",
  title: "Nem Alma Cihazı Kapasitesi",
  href: "/nem-alma-cihazi-kapasitesi",
  standard: "ASHRAE",
};

const KAYIS_KASNAK_DEVIR_HESABI: ModuleEntry = {
  id: "kayis-kasnak-devir-hesabi",
  title: "Kayış–Kasnak Devir ve Kayış Boyu Hesabı",
  href: "/kayis-kasnak-devir-hesabi",
  standard: "ISO 4184",
};

const ISITMA_DERECE_GUN_YILLIK_ENERJI: ModuleEntry = {
  id: "isitma-derece-gun-yillik-enerji",
  title: "Derece-Gün ile Yıllık Isıtma Enerjisi",
  href: "/isitma-derece-gun-yillik-enerji",
  standard: "TS 825",
};

const ISITMA_EGRISI_DIS_HAVA_KOMPANZASYONU: ModuleEntry = {
  id: "isitma-egrisi-dis-hava-kompanzasyonu",
  title: "Isıtma Eğrisi (Dış Hava Kompanzasyonu)",
  href: "/isitma-egrisi-dis-hava-kompanzasyonu",
  standard: "TS EN 442-2",
};

const AKU_PEUKERT_BOSALMA_SURESI: ModuleEntry = {
  id: "aku-peukert-bosalma-suresi",
  title: "Akü Boşalma Süresi (Peukert)",
  href: "/aku-peukert-bosalma-suresi",
  standard: "—",
};

const TAZE_BETON_SICAKLIGI: ModuleEntry = {
  id: "taze-beton-sicakligi",
  title: "Taze Beton Sıcaklığı",
  href: "/taze-beton-sicakligi",
  standard: "ACI 305R",
};

const ODA_SOGUMA_SURESI: ModuleEntry = {
  id: "oda-soguma-suresi",
  title: "Oda Soğuma Süresi (Isıl Zaman Sabiti)",
  href: "/oda-soguma-suresi",
  standard: "—",
};

const ISI_GERI_KAZANIM_YILLIK_TASARRUF: ModuleEntry = {
  id: "isi-geri-kazanim-yillik-tasarruf",
  title: "Isı Geri Kazanım Yıllık Enerji Tasarrufu",
  href: "/isi-geri-kazanim-yillik-tasarruf",
  standard: "—",
};

const MOTOR_KALKIS_SURESI: ModuleEntry = {
  id: "motor-kalkis-suresi",
  title: "Motor Kalkış (Hızlanma) Süresi",
  href: "/motor-kalkis-suresi",
  standard: "—",
};

const ZEMIN_FAZ_ILISKILERI: ModuleEntry = {
  id: "zemin-faz-iliskileri",
  title: "Zemin Faz İlişkileri (Birim Hacim Ağırlık)",
  href: "/zemin-faz-iliskileri",
  standard: "—",
};

const EV_BEKLEME_TUKETIMI_MALIYETI: ModuleEntry = {
  id: "ev-bekleme-tuketimi-maliyeti",
  title: "Bekleme (Standby) Tüketimi Maliyeti",
  href: "/ev-bekleme-tuketimi-maliyeti",
  standard: "—",
};

const SOGUTMA_KAPASITESI_BIRIM_DONUSUMU: ModuleEntry = {
  id: "sogutma-kapasitesi-birim-donusumu",
  title: "Soğutma Kapasitesi Birim Dönüşümü",
  href: "/sogutma-kapasitesi-birim-donusumu",
  standard: "—",
};

const BORU_SECIM_DN: ModuleEntry = {
  id: "boru-secim-dn",
  title: "Boru Seçimi (DN, Debi ve Hıza Göre)",
  href: "/boru-secim-dn",
  standard: "EN 10220",
};

const KABLO_STANDART_KESIT_SECIMI: ModuleEntry = {
  id: "kablo-standart-kesit-secimi",
  title: "Kablo Standart Kesit Seçimi",
  href: "/kablo-standart-kesit-secimi",
  standard: "IEC 60228",
};

const KESICI_NOMINAL_AKIM_SECIMI: ModuleEntry = {
  id: "kesici-nominal-akim-secimi",
  title: "Kesici Nominal Akım Seçimi",
  href: "/kesici-nominal-akim-secimi",
  standard: "IEC 60898-1",
};

const BETON_KARISIM_MUTLAK_HACIM: ModuleEntry = {
  id: "beton-karisim-mutlak-hacim",
  title: "Beton Karışımı Mutlak Hacim Yöntemi",
  href: "/beton-karisim-mutlak-hacim",
  standard: "ACI 211.1",
};

const DONATI_KESIT_ALANI: ModuleEntry = {
  id: "donati-kesit-alani",
  title: "Donatı Kesit Alanı ve Adet Seçimi",
  href: "/donati-kesit-alani",
  standard: "TS 500",
};

const BASINC_BIRIM_DONUSUMU: ModuleEntry = {
  id: "basinc-birim-donusumu",
  title: "Basınç Birim Dönüşümü",
  href: "/basinc-birim-donusumu",
  standard: "—",
};

const HAVA_DEBISI_BIRIM_DONUSUMU: ModuleEntry = {
  id: "hava-debisi-birim-donusumu",
  title: "Hava Debisi Birim Dönüşümü",
  href: "/hava-debisi-birim-donusumu",
  standard: "—",
};

const ENERJI_BIRIM_DONUSUMU: ModuleEntry = {
  id: "enerji-birim-donusumu",
  title: "Enerji Birim Dönüşümü",
  href: "/enerji-birim-donusumu",
  standard: "—",
};

const LED_LUMEN_WATT_ESDEGERI: ModuleEntry = {
  id: "led-lumen-watt-esdegeri",
  title: "LED Lümen–Watt Eşdeğeri",
  href: "/led-lumen-watt-esdegeri",
  standard: "—",
};

const POMPA_PARALEL_CALISMA: ModuleEntry = {
  id: "pompa-paralel-calisma",
  title: "Pompaların Paralel Çalışma Debisi",
  href: "/pompa-paralel-calisma",
  standard: "ISO 9906",
};

const COK_YUKLU_HAT_GERILIM_DUSUMU: ModuleEntry = {
  id: "cok-yuklu-hat-gerilim-dusumu",
  title: "Çok Yüklü Hat Gerilim Düşümü (Dağıtılmış Yük)",
  href: "/cok-yuklu-hat-gerilim-dusumu",
  standard: "IEC 60364-5-52",
};

const KIRIS_EGILME_DONATISI_GEREKLI: ModuleEntry = {
  id: "kiris-egilme-donatisi-gerekli",
  title: "Kiriş Eğilme Donatısı (Gerekli As, Tek Donatılı)",
  href: "/kiris-egilme-donatisi-gerekli",
  standard: "TS 500",
};

const ZEMIN_GERILME_ARTISI: ModuleEntry = {
  id: "zemin-gerilme-artisi",
  title: "Zeminde Gerilme Artışı (2:1 ve Boussinesq)",
  href: "/zemin-gerilme-artisi",
  standard: "—",
};

const SES_YALITIMI_KUTLE_YASASI: ModuleEntry = {
  id: "ses-yalitimi-kutle-yasasi",
  title: "Duvar Hava Ses Yalıtımı (Kütle Yasası)",
  href: "/ses-yalitimi-kutle-yasasi",
  standard: "—",
};

const BETON_DAYANIM_GELISIMI: ModuleEntry = {
  id: "beton-dayanim-gelisimi",
  title: "Beton Dayanım Gelişimi (Yaşa Göre)",
  href: "/beton-dayanim-gelisimi",
  standard: "EN 1992-1-1",
};

const PITOT_TUPU_HIZ_DEBI: ModuleEntry = {
  id: "pitot-tupu-hiz-debi",
  title: "Pitot Tüpü ile Hava Hızı ve Debisi",
  href: "/pitot-tupu-hiz-debi",
  standard: "ISO 3966",
};

const REAKTIF_ENERJI_ORANI_KONTROLU: ModuleEntry = {
  id: "reaktif-enerji-orani-kontrolu",
  title: "Reaktif Enerji Oranı Kontrolü (Endüktif / Kapasitif)",
  href: "/reaktif-enerji-orani-kontrolu",
  standard: "—",
};

const ISTINAT_PASIF_TOPRAK_BASINCI: ModuleEntry = {
  id: "istinat-pasif-toprak-basinci",
  title: "Pasif Toprak Basıncı (Rankine)",
  href: "/istinat-pasif-toprak-basinci",
  standard: "—",
};

const DOGALGAZ_FATURA_TAHMINI: ModuleEntry = {
  id: "dogalgaz-fatura-tahmini",
  title: "Doğalgaz Fatura Tahmini (m³ → kWh)",
  href: "/dogalgaz-fatura-tahmini",
  standard: "—",
};

const ARMATUR_ESDEGER_BORU_UZUNLUGU: ModuleEntry = {
  id: "armatur-esdeger-boru-uzunlugu",
  title: "Armatür Eşdeğer Boru Uzunluğu (K → Le)",
  href: "/armatur-esdeger-boru-uzunlugu",
  standard: "—",
};

const UC_YOLLU_VANA_KARISIM_DEBISI: ModuleEntry = {
  id: "uc-yollu-vana-karisim-debisi",
  title: "3 Yollu Karışım Vanası Debi Payı",
  href: "/uc-yollu-vana-karisim-debisi",
  standard: "—",
};

const YUKSEK_VERIMLI_MOTOR_GERI_ODEME: ModuleEntry = {
  id: "yuksek-verimli-motor-geri-odeme",
  title: "Yüksek Verimli Motor Enerji Tasarrufu ve Geri Ödeme",
  href: "/yuksek-verimli-motor-geri-odeme",
  standard: "IEC 60034-30-1",
};

const DOSEME_OLU_YUKU_KATMANLAR: ModuleEntry = {
  id: "doseme-olu-yuku-katmanlar",
  title: "Döşeme Ölü Yükü (Kaplama Katmanları)",
  href: "/doseme-olu-yuku-katmanlar",
  standard: "TS 498",
};

const BINA_YAKLASIK_DOGAL_PERIYOT: ModuleEntry = {
  id: "bina-yaklasik-dogal-periyot",
  title: "Bina Yaklaşık Doğal Periyodu (Ampirik)",
  href: "/bina-yaklasik-dogal-periyot",
  standard: "TBDY 2018",
};

const EV_TASINABILIR_JENERATOR_GUCU: ModuleEntry = {
  id: "ev-tasinabilir-jenerator-gucu",
  title: "Ev Taşınabilir Jeneratör Gücü (Kalkış Yüklü)",
  href: "/ev-tasinabilir-jenerator-gucu",
  standard: "—",
};

const SOGUTMA_KIZDIRMA_ASIRI_SOGUTMA_KONTROLU: ModuleEntry = {
  id: "sogutma-kizdirma-asiri-sogutma-kontrolu",
  title: "Soğutma Çevrimi Kızdırma ve Aşırı Soğutma Kontrolü",
  href: "/sogutma-kizdirma-asiri-sogutma-kontrolu",
  standard: "—",
};

const KANAL_SISTEM_EGRISI_BASINC_DEBI: ModuleEntry = {
  id: "kanal-sistem-egrisi-basinc-debi",
  title: "Sistem Eğrisi: Debi Değişiminde Basınç Kaybı",
  href: "/kanal-sistem-egrisi-basinc-debi",
  standard: "—",
};

const ZEMIN_EFEKTIF_GERILME: ModuleEntry = {
  id: "zemin-efektif-gerilme",
  title: "Zemin Efektif Düşey Gerilme (Yeraltı Suyu Dahil)",
  href: "/zemin-efektif-gerilme",
  standard: "—",
};

const ODA_YANKILANMA_SURESI_SABINE: ModuleEntry = {
  id: "oda-yankilanma-suresi-sabine",
  title: "Oda Yankılanma Süresi (Sabine)",
  href: "/oda-yankilanma-suresi-sabine",
  standard: "—",
};

const KABLO_SONU_KISA_DEVRE_AKIMI: ModuleEntry = {
  id: "kablo-sonu-kisa-devre-akimi",
  title: "Kablo Sonu Kısa Devre Akımı (Empedans Toplama)",
  href: "/kablo-sonu-kisa-devre-akimi",
  standard: "IEC 60909-0",
};

const TANK_BOSALMA_SURESI_TORRICELLI: ModuleEntry = {
  id: "tank-bosalma-suresi-torricelli",
  title: "Tank Boşalma Süresi (Torricelli)",
  href: "/tank-bosalma-suresi-torricelli",
  standard: "—",
};

const KOMPRESOR_ATIK_ISI_GERI_KAZANIMI: ModuleEntry = {
  id: "kompresor-atik-isi-geri-kazanimi",
  title: "Kompresör Atık Isı Geri Kazanımı",
  href: "/kompresor-atik-isi-geri-kazanimi",
  standard: "—",
};

const YILDIZ_UCGEN_YOL_VERME: ModuleEntry = {
  id: "yildiz-ucgen-yol-verme",
  title: "Yıldız-Üçgen Yol Verme (Akım ve Moment)",
  href: "/yildiz-ucgen-yol-verme",
  standard: "IEC 60034-12",
};

const HENDEK_BORU_TOPRAK_YUKU_MARSTON: ModuleEntry = {
  id: "hendek-boru-toprak-yuku-marston",
  title: "Hendekte Boru Üzerindeki Toprak Yükü (Marston)",
  href: "/hendek-boru-toprak-yuku-marston",
  standard: "—",
};

const GES_MEVSIMSEL_EGIM_ACISI: ModuleEntry = {
  id: "ges-mevsimsel-egim-acisi",
  title: "GES Panel Eğim Açısı (Gün/Mevsime Göre)",
  href: "/ges-mevsimsel-egim-acisi",
  standard: "—",
};

const DUMAN_TUYU_KUTLE_DEBISI: ModuleEntry = {
  id: "duman-tuyu-kutle-debisi",
  title: "Duman Tüyü Kütle Debisi ve Tahliye Debisi (NFPA 92)",
  href: "/duman-tuyu-kutle-debisi",
  standard: "NFPA 92",
};

const KABLO_JOULE_KAYBI_YILLIK_MALIYET: ModuleEntry = {
  id: "kablo-joule-kaybi-yillik-maliyet",
  title: "Kablo Joule Kaybı ve Yıllık Enerji Maliyeti",
  href: "/kablo-joule-kaybi-yillik-maliyet",
  standard: "—",
};

const EULER_KRITIK_BURKULMA_YUKU: ModuleEntry = {
  id: "euler-kritik-burkulma-yuku",
  title: "Euler Kritik Burkulma Yükü ve Narinlik",
  href: "/euler-kritik-burkulma-yuku",
  standard: "—",
};

const KOLON_ETRIYE_SARILMA_DONATISI: ModuleEntry = {
  id: "kolon-etriye-sarilma-donatisi",
  title: "Kolon Sarılma Bölgesi Etriye Alanı (Ash)",
  href: "/kolon-etriye-sarilma-donatisi",
  standard: "TBDY 2018",
};

const EGIM_BIRIM_DONUSUMU: ModuleEntry = {
  id: "egim-birim-donusumu",
  title: "Eğim Birim Dönüşümü (° / % / 1:n)",
  href: "/egim-birim-donusumu",
  standard: "—",
};

const BORU_DONMA_SURESI: ModuleEntry = {
  id: "boru-donma-suresi",
  title: "Boru İçi Suyun Donma Süresi (Isıl Zaman Sabiti)",
  href: "/boru-donma-suresi",
  standard: "—",
};

const POMPA_MANOMETRIK_YUKSEKLIK_OLCUMU: ModuleEntry = {
  id: "pompa-manometrik-yukseklik-olcumu",
  title: "Pompa Manometrik Yüksekliği (Saha Ölçümü)",
  href: "/pompa-manometrik-yukseklik-olcumu",
  standard: "ISO 9906",
};

const DARBE_KISA_DEVRE_AKIMI_IP: ModuleEntry = {
  id: "darbe-kisa-devre-akimi-ip",
  title: "Darbe (Tepe) Kısa Devre Akımı ip (κ Faktörü)",
  href: "/darbe-kisa-devre-akimi-ip",
  standard: "IEC 60909-0",
};

const ZEMIN_ATTERBERG_KIVAM_INDEKSI: ModuleEntry = {
  id: "zemin-atterberg-kivam-indeksi",
  title: "Zemin Plastisite ve Kıvam İndeksi (Atterberg)",
  href: "/zemin-atterberg-kivam-indeksi",
  standard: "—",
};

const DOSEME_KIRIS_YUK_AKTARIMI: ModuleEntry = {
  id: "doseme-kiris-yuk-aktarimi",
  title: "Döşemeden Kirişe Yük Aktarımı (Eşdeğer Yayılı)",
  href: "/doseme-kiris-yuk-aktarimi",
  standard: "—",
};

const EV_CATI_PANEL_SAYISI: ModuleEntry = {
  id: "ev-cati-panel-sayisi",
  title: "Çatıya Sığan GES Panel Sayısı ve Kurulu Güç",
  href: "/ev-cati-panel-sayisi",
  standard: "—",
};

const FAN_TOPLAM_STATIK_DINAMIK_BASINC: ModuleEntry = {
  id: "fan-toplam-statik-dinamik-basinc",
  title: "Fan Toplam, Statik ve Dinamik Basınç",
  href: "/fan-toplam-statik-dinamik-basinc",
  standard: "ISO 5801",
};

const AYDINLATMA_BAKIM_FAKTORU: ModuleEntry = {
  id: "aydinlatma-bakim-faktoru",
  title: "Aydınlatma Bakım Faktörü (LLMF·LSF·LMF·RMF)",
  href: "/aydinlatma-bakim-faktoru",
  standard: "EN 12464-1",
};

const CELIK_LEVHA_PROFIL_AGIRLIGI: ModuleEntry = {
  id: "celik-levha-profil-agirligi",
  title: "Çelik Levha / Dolu Profil Ağırlığı",
  href: "/celik-levha-profil-agirligi",
  standard: "—",
};

const EV_ELEKTRIKLI_ZEMIN_ISITMA_MALIYETI: ModuleEntry = {
  id: "ev-elektrikli-zemin-isitma-maliyeti",
  title: "Elektrikli Yerden Isıtma Gücü ve Aylık Maliyet",
  href: "/ev-elektrikli-zemin-isitma-maliyeti",
  standard: "—",
};

const KANAT_FIN_VERIMI: ModuleEntry = {
  id: "kanat-fin-verimi",
  title: "Kanat (Fin) Verimi ve Isı Transferi",
  href: "/kanat-fin-verimi",
  standard: "—",
};

const TERS_OZMOZ_KUTLE_DENGESI: ModuleEntry = {
  id: "ters-ozmoz-kutle-dengesi",
  title: "Ters Ozmoz Kütle ve Tuz Dengesi",
  href: "/ters-ozmoz-kutle-dengesi",
  standard: "—",
};

const ZEMINE_OTURAN_DOSEME_U_DEGERI: ModuleEntry = {
  id: "zemine-oturan-doseme-u-degeri",
  title: "Zemine Oturan Döşeme U Değeri (EN ISO 13370)",
  href: "/zemine-oturan-doseme-u-degeri",
  standard: "TS EN ISO 13370",
};

const GUC_FAKTORU_IYILESTIRME_KAYIP_AZALMASI: ModuleEntry = {
  id: "guc-faktoru-iyilestirme-kayip-azalmasi",
  title: "Güç Faktörü İyileştirmesiyle Hat Kaybı Azalması",
  href: "/guc-faktoru-iyilestirme-kayip-azalmasi",
  standard: "—",
};

const BETON_ADYABATIK_SICAKLIK_ARTISI: ModuleEntry = {
  id: "beton-adyabatik-sicaklik-artisi",
  title: "Beton Hidratasyon Adyabatik Sıcaklık Artışı",
  href: "/beton-adyabatik-sicaklik-artisi",
  standard: "—",
};

const EV_DAMLAMA_KACAGI_SU_KAYBI: ModuleEntry = {
  id: "ev-damlama-kacagi-su-kaybi",
  title: "Damlayan Musluk / Kaçak Yıllık Su Kaybı",
  href: "/ev-damlama-kacagi-su-kaybi",
  standard: "—",
};

const KOPUK_SOLUSYON_KONSANTRE_MIKTARI: ModuleEntry = {
  id: "kopuk-solusyon-konsantre-miktari",
  title: "Köpüklü Söndürme Solüsyon ve Konsantre Miktarı",
  href: "/kopuk-solusyon-konsantre-miktari",
  standard: "NFPA 11",
};

const HAVA_ISITICI_BATARYA_SU_DEBISI: ModuleEntry = {
  id: "hava-isitici-batarya-su-debisi",
  title: "Hava Isıtıcı Batarya Kapasitesi ve Su Debisi",
  href: "/hava-isitici-batarya-su-debisi",
  standard: "—",
};

const MOTOR_MOMENT_GUC_DONUSUMU: ModuleEntry = {
  id: "motor-moment-guc-donusumu",
  title: "Motor Mil Gücü – Moment – Devir Dönüşümü",
  href: "/motor-moment-guc-donusumu",
  standard: "—",
};

const ISTINAT_COULOMB_AKTIF_BASINC: ModuleEntry = {
  id: "istinat-coulomb-aktif-basinc",
  title: "Coulomb Aktif Toprak Basıncı (Duvar Sürtünmeli)",
  href: "/istinat-coulomb-aktif-basinc",
  standard: "—",
};

const AGREGA_NEM_DUZELTMESI: ModuleEntry = {
  id: "agrega-nem-duzeltmesi",
  title: "Agrega Nem Düzeltmesi (Karışım Suyu)",
  href: "/agrega-nem-duzeltmesi",
  standard: "TS EN 1097-6",
};

const EV_ASPIRATOR_DEBISI: ModuleEntry = {
  id: "ev-aspirator-debisi",
  title: "Aspiratör (Egzoz) Debisi — Hava Değişim Yöntemi",
  href: "/ev-aspirator-debisi",
  standard: "—",
};

const SU_YOGUNLUGU_ISIL_GENLESME_HACMI: ModuleEntry = {
  id: "su-yogunlugu-isil-genlesme-hacmi",
  title: "Suyun Yoğunluğu ve Isıl Genleşme Hacmi",
  href: "/su-yogunlugu-isil-genlesme-hacmi",
  standard: "—",
};

const REZISTANS_ISITICI_DIRENC_AKIM: ModuleEntry = {
  id: "rezistans-isitici-direnc-akim",
  title: "Rezistanslı Isıtıcı Eleman Direnci ve Akım (Y/Δ)",
  href: "/rezistans-isitici-direnc-akim",
  standard: "—",
};

const BILESIK_KESIT_T_I_OZELLIKLERI: ModuleEntry = {
  id: "bilesik-kesit-t-i-ozellikleri",
  title: "Bileşik Kesit (T / I) Ağırlık Merkezi ve Atalet Momenti",
  href: "/bilesik-kesit-t-i-ozellikleri",
  standard: "—",
};

const EV_CAMASIR_MAKINESI_YILLIK_MALIYET: ModuleEntry = {
  id: "ev-camasir-makinesi-yillik-maliyet",
  title: "Çamaşır / Bulaşık Makinesi Yıllık İşletme Maliyeti",
  href: "/ev-camasir-makinesi-yillik-maliyet",
  standard: "—",
};

const SU_DOYMA_SICAKLIGI_BASINCI_ANTOINE: ModuleEntry = {
  id: "su-doyma-sicakligi-basinci-antoine",
  title: "Su Doyma Sıcaklığı – Basıncı (Antoine)",
  href: "/su-doyma-sicakligi-basinci-antoine",
  standard: "—",
};

const KOMPRESOR_BASINC_DUSURME_TASARRUFU: ModuleEntry = {
  id: "kompresor-basinc-dusurme-tasarrufu",
  title: "Kompresör Basıncı Düşürme Enerji Tasarrufu",
  href: "/kompresor-basinc-dusurme-tasarrufu",
  standard: "—",
};

const GES_PERFORMANS_ORANI_PR: ModuleEntry = {
  id: "ges-performans-orani-pr",
  title: "GES Performans Oranı (PR) Kontrolü",
  href: "/ges-performans-orani-pr",
  standard: "IEC 61724-1",
};

const SIKISMA_YUZDESI_KUM_KONISI: ModuleEntry = {
  id: "sikisma-yuzdesi-kum-konisi",
  title: "Saha Sıkışma Yüzdesi Kontrolü (Proctor Bağıl Sıkışma)",
  href: "/sikisma-yuzdesi-kum-konisi",
  standard: "TS 1900-2",
};

const MUTLAK_NEM_BAGIL_NEM_DONUSUMU: ModuleEntry = {
  id: "mutlak-nem-bagil-nem-donusumu",
  title: "Bağıl Nem – Mutlak Nem – Özgül Nem Dönüşümü",
  href: "/mutlak-nem-bagil-nem-donusumu",
  standard: "—",
};

const KANAL_HIZ_AGI_ORTALAMA_DEBI: ModuleEntry = {
  id: "kanal-hiz-agi-ortalama-debi",
  title: "Kanal Hız Taraması — Ortalama Hız ve Debi",
  href: "/kanal-hiz-agi-ortalama-debi",
  standard: "ISO 3966",
};

const ESANJOR_NTU_KARSIT_AKIS: ModuleEntry = {
  id: "esanjor-ntu-karsit-akis",
  title: "Eşanjör ε–NTU (Karşıt Akış) Çıkış Sıcaklıkları",
  href: "/esanjor-ntu-karsit-akis",
  standard: "—",
};

const SAYAC_CARPANI_TUKETIM: ModuleEntry = {
  id: "sayac-carpani-tuketim",
  title: "Sayaç Çarpanı ile Tüketim (CT × VT)",
  href: "/sayac-carpani-tuketim",
  standard: "—",
};

const KAT_YANAL_RIJITLIGI_OTELENME: ModuleEntry = {
  id: "kat-yanal-rijitligi-otelenme",
  title: "Kat Yanal Rijitliği, Ötelenme ve Periyot (Kesme Modeli)",
  href: "/kat-yanal-rijitligi-otelenme",
  standard: "—",
};

const EV_ODA_ISINMA_SURESI_ELEKTRIKLI: ModuleEntry = {
  id: "ev-oda-isinma-suresi-elektrikli",
  title: "Odanın Isınma Süresi (Elektrikli Isıtıcı)",
  href: "/ev-oda-isinma-suresi-elektrikli",
  standard: "—",
};

const YOGUSMALI_KAZAN_YOGUSMA_SUYU: ModuleEntry = {
  id: "yogusmali-kazan-yogusma-suyu",
  title: "Yoğuşmalı Kazan Yoğuşma Suyu Miktarı",
  href: "/yogusmali-kazan-yogusma-suyu",
  standard: "—",
};

const TAZE_HAVA_ORANI_SICAKLIKTAN: ModuleEntry = {
  id: "taze-hava-orani-sicakliktan",
  title: "Taze Hava Oranı (Sıcaklık Yöntemi, Saha Ölçümü)",
  href: "/taze-hava-orani-sicakliktan",
  standard: "—",
};

const AKU_GRUBU_SERI_PARALEL: ModuleEntry = {
  id: "aku-grubu-seri-paralel",
  title: "Akü Grubu Seri/Paralel Bağlantı Sayısı",
  href: "/aku-grubu-seri-paralel",
  standard: "—",
};

const KOSE_KAYNAGI_METAL_AGIRLIGI: ModuleEntry = {
  id: "kose-kaynagi-metal-agirligi",
  title: "Köşe Kaynağı Metal Ağırlığı ve Elektrot Sarfiyatı",
  href: "/kose-kaynagi-metal-agirligi",
  standard: "—",
};

const EV_HAVUZ_HACMI_DOLUM_SURESI: ModuleEntry = {
  id: "ev-havuz-hacmi-dolum-suresi",
  title: "Havuz Hacmi ve Dolum Süresi",
  href: "/ev-havuz-hacmi-dolum-suresi",
  standard: "—",
};

const YATAY_SILINDIRIK_TANK_KISMI_HACIM: ModuleEntry = {
  id: "yatay-silindirik-tank-kismi-hacim",
  title: "Yatay Silindirik Tank Kısmi Dolu Hacim",
  href: "/yatay-silindirik-tank-kismi-hacim",
  standard: "—",
};

const KRITIK_YALITIM_YARICAPI: ModuleEntry = {
  id: "kritik-yalitim-yaricapi",
  title: "Kritik Yalıtım Yarıçapı (Silindirik)",
  href: "/kritik-yalitim-yaricapi",
  standard: "—",
};

const YUK_FAKTORU_TALEP_ANALIZI: ModuleEntry = {
  id: "yuk-faktoru-talep-analizi",
  title: "Yük Faktörü ve Talep Analizi",
  href: "/yuk-faktoru-talep-analizi",
  standard: "—",
};

const ZEMIN_DARCY_SIZMA_DEBISI: ModuleEntry = {
  id: "zemin-darcy-sizma-debisi",
  title: "Zeminde Darcy Sızma Debisi ve Kaynama Güvenliği",
  href: "/zemin-darcy-sizma-debisi",
  standard: "—",
};

const EV_YATIRIM_NPV_GERI_ODEME: ModuleEntry = {
  id: "ev-yatirim-npv-geri-odeme",
  title: "Yatırım Net Bugünkü Değer (NPV) ve İç Verim",
  href: "/ev-yatirim-npv-geri-odeme",
  standard: "—",
};

const POMPA_SERI_CALISMA: ModuleEntry = {
  id: "pompa-seri-calisma",
  title: "Pompaların Seri Çalışma Debisi ve Yüksekliği",
  href: "/pompa-seri-calisma",
  standard: "—",
};

const PANO_HAVALANDIRMA_FANI_DEBISI: ModuleEntry = {
  id: "pano-havalandirma-fani-debisi",
  title: "Pano Havalandırma Fanı Debisi",
  href: "/pano-havalandirma-fani-debisi",
  standard: "—",
};

const ZEMIN_KAYMA_DALGASI_RIJITLIK_SINIFI: ModuleEntry = {
  id: "zemin-kayma-dalgasi-rijitlik-sinifi",
  title: "Kayma Dalgası Hızından Zemin Rijitliği ve Zemin Sınıfı",
  href: "/zemin-kayma-dalgasi-rijitlik-sinifi",
  standard: "TBDY 2018",
};

const EV_CIT_DIREK_SAYISI: ModuleEntry = {
  id: "ev-cit-direk-sayisi",
  title: "Çit / Korkuluk Direk ve Panel Sayısı",
  href: "/ev-cit-direk-sayisi",
  standard: "—",
};

const ARON_IKI_WATTMETRE_YONTEMI: ModuleEntry = {
  id: "aron-iki-wattmetre-yontemi",
  title: "İki Wattmetre (Aron) Yöntemiyle Üç Faz Güç Ölçümü",
  href: "/aron-iki-wattmetre-yontemi",
  standard: "—",
};

const MOHR_CEMBERI_ASAL_GERILMELER: ModuleEntry = {
  id: "mohr-cemberi-asal-gerilmeler",
  title: "Mohr Çemberi: Asal Gerilmeler ve Maksimum Kayma",
  href: "/mohr-cemberi-asal-gerilmeler",
  standard: "—",
};

const STANDART_MOTOR_GUCU_SECIMI: ModuleEntry = {
  id: "standart-motor-gucu-secimi",
  title: "Standart Motor Gücü Seçimi",
  href: "/standart-motor-gucu-secimi",
  standard: "IEC 60072-1",
};

const EV_KONUT_KREDISI_TAKSIT: ModuleEntry = {
  id: "ev-konut-kredisi-taksit",
  title: "Kredi Aylık Taksit ve Toplam Faiz",
  href: "/ev-konut-kredisi-taksit",
  standard: "—",
};

const KANAL_YEREL_KAYIP_BASINC: ModuleEntry = {
  id: "kanal-yerel-kayip-basinc",
  title: "Kanal Fiting Yerel Basınç Kaybı",
  href: "/kanal-yerel-kayip-basinc",
  standard: "ASHRAE Fundamentals",
};

const RLC_SERI_EMPEDANS_REZONANS: ModuleEntry = {
  id: "rlc-seri-empedans-rezonans",
  title: "Seri RLC Empedansı ve Rezonans Frekansı",
  href: "/rlc-seri-empedans-rezonans",
  standard: "—",
};

const ENGELLENMIS_ISIL_GERILME: ModuleEntry = {
  id: "engellenmis-isil-gerilme",
  title: "Engellenmiş Genleşmede Isıl Gerilme ve Kuvvet",
  href: "/engellenmis-isil-gerilme",
  standard: "—",
};

const EV_LAMINAT_PARKE_MIKTARI: ModuleEntry = {
  id: "ev-laminat-parke-miktari",
  title: "Laminat / Parke Paket Sayısı",
  href: "/ev-laminat-parke-miktari",
  standard: "—",
};

const HIDROSTATIK_TEST_EK_SU_HACMI: ModuleEntry = {
  id: "hidrostatik-test-ek-su-hacmi",
  title: "Hidrostatik Test Ek Su Hacmi",
  href: "/hidrostatik-test-ek-su-hacmi",
  standard: "EN 805",
};

const KABLO_SARJ_AKIMI: ModuleEntry = {
  id: "kablo-sarj-akimi",
  title: "Kablo Kapasitif Şarj Akımı",
  href: "/kablo-sarj-akimi",
  standard: "—",
};

const FLOTASYON_KALDIRMA_GUVENLIGI: ModuleEntry = {
  id: "flotasyon-kaldirma-guvenligi",
  title: "Su Kaldırma Kuvveti (Flotasyon) Güvenliği",
  href: "/flotasyon-kaldirma-guvenligi",
  standard: "EN 1997-1",
};

const EV_ISI_DEPOLAMA_KAPASITESI: ModuleEntry = {
  id: "ev-isi-depolama-kapasitesi",
  title: "Sıcak Su Deposu Isı Depolama Kapasitesi",
  href: "/ev-isi-depolama-kapasitesi",
  standard: "—",
};

const FAN_ISLETME_NOKTASI: ModuleEntry = {
  id: "fan-isletme-noktasi",
  title: "Fan İşletme Noktası (Fan–Sistem Eğrisi)",
  href: "/fan-isletme-noktasi",
  standard: "—",
};

const YILDIZ_UCGEN_DIRENC_DONUSUMU: ModuleEntry = {
  id: "yildiz-ucgen-direnc-donusumu",
  title: "Yıldız–Üçgen Direnç Dönüşümü",
  href: "/yildiz-ucgen-direnc-donusumu",
  standard: "—",
};

const ZEMIN_BAGIL_SIKILIK: ModuleEntry = {
  id: "zemin-bagil-sikilik",
  title: "Zemin Bağıl Sıkılık (Dr) ve Sınıfı",
  href: "/zemin-bagil-sikilik",
  standard: "ASTM D4254",
};

const EV_YUKSEK_YATAK_TOPRAK_HACMI: ModuleEntry = {
  id: "ev-yuksek-yatak-toprak-hacmi",
  title: "Yüksek Yatak / Saksı Toprak Hacmi ve Torba Sayısı",
  href: "/ev-yuksek-yatak-toprak-hacmi",
  standard: "—",
};

const BORU_BOYUNCA_SICAKLIK_DUSUMU: ModuleEntry = {
  id: "boru-boyunca-sicaklik-dusumu",
  title: "Boru Boyunca Akışkan Sıcaklık Düşümü",
  href: "/boru-boyunca-sicaklik-dusumu",
  standard: "—",
};

const HAVAI_HAT_SEHIMI: ModuleEntry = {
  id: "havai-hat-sehimi",
  title: "Havai Hat İletken Sehimi",
  href: "/havai-hat-sehimi",
  standard: "—",
};

const TABAN_PLAKASI_EZILME_KONTROLU: ModuleEntry = {
  id: "taban-plakasi-ezilme-kontrolu",
  title: "Kolon Taban Plakası Beton Ezilme Kontrolü",
  href: "/taban-plakasi-ezilme-kontrolu",
  standard: "AISC 360-16",
};

const EV_PENCERE_SACAK_DERINLIGI: ModuleEntry = {
  id: "ev-pencere-sacak-derinligi",
  title: "Pencere Güneşlik / Saçak Derinliği",
  href: "/ev-pencere-sacak-derinligi",
  standard: "—",
};

const DEPO_BEKLEME_ISI_KAYBI: ModuleEntry = {
  id: "depo-bekleme-isi-kaybi",
  title: "Sıcak Su Deposu Bekleme Isı Kaybı",
  href: "/depo-bekleme-isi-kaybi",
  standard: "—",
};

const HIDRANT_AKIS_TESTI_KULLANILABILIR_DEBI: ModuleEntry = {
  id: "hidrant-akis-testi-kullanilabilir-debi",
  title: "Hidrant Akış Testi — Kalan Basınçta Kullanılabilir Debi",
  href: "/hidrant-akis-testi-kullanilabilir-debi",
  standard: "NFPA 291",
};

const UPS_ISI_YAYILIMI: ModuleEntry = {
  id: "ups-isi-yayilimi",
  title: "UPS Isı Yayılımı ve Oda Soğutma Yükü",
  href: "/ups-isi-yayilimi",
  standard: "IEC 62040-3",
};

const KOLON_MOMENT_BUYUTME_KATSAYISI: ModuleEntry = {
  id: "kolon-moment-buyutme-katsayisi",
  title: "Kolon Moment Büyütme Katsayısı (Narinlik Etkisi)",
  href: "/kolon-moment-buyutme-katsayisi",
  standard: "ACI 318-19 §6.6.4.5",
};

const EV_SAP_MALZEME_MIKTARI: ModuleEntry = {
  id: "ev-sap-malzeme-miktari",
  title: "Şap (Tesviye) Çimento ve Su Miktarı",
  href: "/ev-sap-malzeme-miktari",
  standard: "—",
};

const BASINCLI_HAVA_DELIK_KACAK_DEBISI: ModuleEntry = {
  id: "basincli-hava-delik-kacak-debisi",
  title: "Basınçlı Hava Delik Kaçak Debisi ve Maliyeti",
  href: "/basincli-hava-delik-kacak-debisi",
  standard: "ISO 6358 (orifis akışı)",
};

const PARATONER_AYIRMA_MESAFESI: ModuleEntry = {
  id: "paratoner-ayirma-mesafesi",
  title: "Paratoner Ayırma (Emniyet) Mesafesi",
  href: "/paratoner-ayirma-mesafesi",
  standard: "TS EN 62305-3",
};

const DAIRESEL_MIL_BURULMA: ModuleEntry = {
  id: "dairesel-mil-burulma",
  title: "Dairesel Mil Burulma Gerilmesi ve Dönme Açısı",
  href: "/dairesel-mil-burulma",
  standard: "Saint-Venant burulma teorisi",
};

const TRAPEZ_KANAL_MANNING_NORMAL_DERINLIK: ModuleEntry = {
  id: "trapez-kanal-manning-normal-derinlik",
  title: "Trapez Açık Kanal Normal Derinlik (Manning)",
  href: "/trapez-kanal-manning-normal-derinlik",
  standard: "Manning denklemi",
};

const EV_SICAKLIK_BIRIM_DONUSUMU: ModuleEntry = {
  id: "ev-sicaklik-birim-donusumu",
  title: "Sıcaklık Birim Dönüşümü (°C, K, °F, °R)",
  href: "/ev-sicaklik-birim-donusumu",
  standard: "—",
};

const POMPA_SAHA_VERIM_TESTI: ModuleEntry = {
  id: "pompa-saha-verim-testi",
  title: "Pompa Saha Verim Testi (Toplam ve Pompa Verimi)",
  href: "/pompa-saha-verim-testi",
  standard: "ISO 9906",
};

const POMPA_KAPALI_VANA_ISINMASI: ModuleEntry = {
  id: "pompa-kapali-vana-isinmasi",
  title: "Pompa Kapalı Vanada Isınma Süresi (Minimum Debi)",
  href: "/pompa-kapali-vana-isinmasi",
  standard: "API 610 (minimum debi ilkesi)",
};

const ESLIK_ISITMA_GUC_IHTIYACI: ModuleEntry = {
  id: "eslik-isitma-guc-ihtiyaci",
  title: "Eşlik Isıtma (Heat Tracing) Güç İhtiyacı",
  href: "/eslik-isitma-guc-ihtiyaci",
  standard: "IEC 62395-1 / IEEE 515",
};

const BETON_HEDEF_ORTALAMA_DAYANIM: ModuleEntry = {
  id: "beton-hedef-ortalama-dayanim",
  title: "Beton Hedef Ortalama Dayanımı (Karışım Tasarımı)",
  href: "/beton-hedef-ortalama-dayanim",
  standard: "ACI 318-19 §26.4.3",
};

const EV_KORKULUK_BALUSTR_SAYISI: ModuleEntry = {
  id: "ev-korkuluk-balustr-sayisi",
  title: "Korkuluk Dikme (Balüstr) Sayısı ve Boşluk",
  href: "/ev-korkuluk-balustr-sayisi",
  standard: "—",
};

const DIKDORTGEN_SAVAK_DEBISI: ModuleEntry = {
  id: "dikdortgen-savak-debisi",
  title: "Dikdörtgen Keskin Kenarlı Savak Debisi (Francis)",
  href: "/dikdortgen-savak-debisi",
  standard: "—",
};

const TABAN_PLAKASI_KALINLIGI: ModuleEntry = {
  id: "taban-plakasi-kalinligi",
  title: "Kolon Taban Plakası Kalınlığı (AISC Design Guide 1)",
  href: "/taban-plakasi-kalinligi",
  standard: "AISC Design Guide 1",
};

const NOZUL_REAKSIYON_KUVVETI: ModuleEntry = {
  id: "nozul-reaksiyon-kuvveti",
  title: "Yangın Hortumu Nozul Reaksiyon Kuvveti",
  href: "/nozul-reaksiyon-kuvveti",
  standard: "—",
};

const CT_GERCEK_DOGRULUK_SINIRI_FAKTORU: ModuleEntry = {
  id: "ct-gercek-dogruluk-siniri-faktoru",
  title: "CT Gerçek Doğruluk Sınır Faktörü (ALF′)",
  href: "/ct-gercek-dogruluk-siniri-faktoru",
  standard: "IEC 61869-2",
};

const PANO_DEVRE_ESZAMANLILIK_FAKTORU: ModuleEntry = {
  id: "pano-devre-eszamanlilik-faktoru",
  title: "Pano Devre Eşzamanlılık (RDF) Faktörü",
  href: "/pano-devre-eszamanlilik-faktoru",
  standard: "IEC 61439-1",
};

const EV_CAM_LEVHA_AGIRLIGI: ModuleEntry = {
  id: "ev-cam-levha-agirligi",
  title: "Cam Levha Ağırlığı",
  href: "/ev-cam-levha-agirligi",
  standard: "TS EN 572-1",
};

const KANAL_YOGUSMA_ONLEYICI_YALITIM_KALINLIGI: ModuleEntry = {
  id: "kanal-yogusma-onleyici-yalitim-kalinligi",
  title: "Soğuk Hava Kanalı Yoğuşma Önleyici Yalıtım Kalınlığı",
  href: "/kanal-yogusma-onleyici-yalitim-kalinligi",
  standard: "TS EN ISO 12241",
};

const YAG_TUTUCU_NOMINAL_BOYUT: ModuleEntry = {
  id: "yag-tutucu-nominal-boyut",
  title: "Yağ Tutucu (Gres Separatörü) Nominal Boyutu",
  href: "/yag-tutucu-nominal-boyut",
  standard: "TS EN 1825-2",
};

const BORU_DIRSEGI_BASINC_ITME_KUVVETI: ModuleEntry = {
  id: "boru-dirsegi-basinc-itme-kuvveti",
  title: "Boru Dirseği Basınç İtme Kuvveti ve Dayanak Alanı",
  href: "/boru-dirsegi-basinc-itme-kuvveti",
  standard: "AWWA M11",
};

const ISIK_SIDDETI_AKI_ACI_DONUSUMU: ModuleEntry = {
  id: "isik-siddeti-aki-aci-donusumu",
  title: "Işık Şiddeti – Akı – Işın Açısı Dönüşümü",
  href: "/isik-siddeti-aki-aci-donusumu",
  standard: "CIE (fotometri tanımları)",
};

const KESME_DONATISI_MINIMUM_ORANI: ModuleEntry = {
  id: "kesme-donatisi-minimum-orani",
  title: "Kesme Donatısı (Etriye) Minimum Oranı ve Azami Aralık",
  href: "/kesme-donatisi-minimum-orani",
  standard: "TS 500 §8.1.5",
};

const DURMA_GORUS_MESAFESI: ModuleEntry = {
  id: "durma-gorus-mesafesi",
  title: "Durma Görüş Mesafesi (Yol Tasarımı)",
  href: "/durma-gorus-mesafesi",
  standard: "AASHTO Green Book",
};

const FORE_KAZIK_BETON_HACMI: ModuleEntry = {
  id: "fore-kazik-beton-hacmi",
  title: "Fore Kazık Beton Hacmi ve Donatı Ağırlığı",
  href: "/fore-kazik-beton-hacmi",
  standard: "—",
};

const EV_CIHAZ_YILLIK_ENERJI_MALIYETI: ModuleEntry = {
  id: "ev-cihaz-yillik-enerji-maliyeti",
  title: "Elektrikli Cihaz Yıllık Enerji Tüketimi ve Maliyeti",
  href: "/ev-cihaz-yillik-enerji-maliyeti",
  standard: "—",
};

const BACA_GAZI_DEBISI_CAPI: ModuleEntry = {
  id: "baca-gazi-debisi-capi",
  title: "Baca Gazı Debisi ve Baca İç Çapı (Doğalgaz)",
  href: "/baca-gazi-debisi-capi",
  standard: "TS EN 13384-1 (ön boyut)",
};

const CELIK_KOLON_ETKIN_BURKULMA_BOYU_K: ModuleEntry = {
  id: "celik-kolon-etkin-burkulma-boyu-k",
  title: "Çelik Kolon Etkin Burkulma Boyu Katsayısı (K) ve Narinlik",
  href: "/celik-kolon-etkin-burkulma-boyu-k",
  standard: "AISC 360 Commentary (Duan-King-Chen)",
};

const DEPREM_KAT_AGIRLIGI: ModuleEntry = {
  id: "deprem-kat-agirligi",
  title: "Deprem Hesabı Kat Ağırlığı (G + n·Q)",
  href: "/deprem-kat-agirligi",
  standard: "TBDY 2018",
};

const DUVAR_YUKU_KIRIS_UZERI: ModuleEntry = {
  id: "duvar-yuku-kiris-uzeri",
  title: "Kiriş Üzeri Duvar Yükü (kN/m)",
  href: "/duvar-yuku-kiris-uzeri",
  standard: "TS 498",
};

const FAZ_AKIMI_DENGESIZLIGI_KONTROLU: ModuleEntry = {
  id: "faz-akimi-dengesizligi-kontrolu",
  title: "Faz Akımı Dengesizliği Kontrolü",
  href: "/faz-akimi-dengesizligi-kontrolu",
  standard: "NEMA MG 1 (pratik sınır)",
};

const EV_LED_SERIT_GUC_ADAPTOR: ModuleEntry = {
  id: "ev-led-serit-guc-adaptor",
  title: "LED Şerit Toplam Güç ve Adaptör Seçimi",
  href: "/ev-led-serit-guc-adaptor",
  standard: "—",
};

const ISI_POMPASI_KAYNAK_SUYU_DEBISI: ModuleEntry = {
  id: "isi-pompasi-kaynak-suyu-debisi",
  title: "Su Kaynaklı Isı Pompası Kaynak Suyu Debisi",
  href: "/isi-pompasi-kaynak-suyu-debisi",
  standard: "—",
};

const KAZAN_BLOF_ORANI_TDS: ModuleEntry = {
  id: "kazan-blof-orani-tds",
  title: "Kazan Blöf Debisi ve Oranı (TDS Yöntemi)",
  href: "/kazan-blof-orani-tds",
  standard: "EN 12953-10 (kazan suyu kalitesi)",
};

const PNOMATIK_SILINDIR_HAVA_TUKETIMI: ModuleEntry = {
  id: "pnomatik-silindir-hava-tuketimi",
  title: "Pnömatik Silindir Hava Tüketimi",
  href: "/pnomatik-silindir-hava-tuketimi",
  standard: "ISO 6358 / ideal gaz",
};

const AKU_SARJ_REDRESORU_AKIMI: ModuleEntry = {
  id: "aku-sarj-redresoru-akimi",
  title: "Akü Şarj Redresörü Akımı ve Gücü",
  href: "/aku-sarj-redresoru-akimi",
  standard: "IEEE 485 / IEC 60896 (şarj ilkesi)",
};

const ASANSOR_MOTOR_GUCU: ModuleEntry = {
  id: "asansor-motor-gucu",
  title: "Asansör Motor Gücü (Karşı Ağırlıklı)",
  href: "/asansor-motor-gucu",
  standard: "EN 81-20 (ilke)",
};

const KOSE_KAYNAGI_GEREKLI_BOY: ModuleEntry = {
  id: "kose-kaynagi-gerekli-boy",
  title: "Köşe Kaynağı Gerekli Dikiş Boyu",
  href: "/kose-kaynagi-gerekli-boy",
  standard: "TS EN 1993-1-8 §4.5.3.3",
};

const EV_OHM_YASASI_GUC: ModuleEntry = {
  id: "ev-ohm-yasasi-guc",
  title: "Ohm Yasası ve Elektriksel Güç Hesabı",
  href: "/ev-ohm-yasasi-guc",
  standard: "—",
};

const EV_DIRENC_SERI_PARALEL: ModuleEntry = {
  id: "ev-direnc-seri-paralel",
  title: "Seri / Paralel Eşdeğer Direnç",
  href: "/ev-direnc-seri-paralel",
  standard: "—",
};

const KANAL_STATIK_BASINC_YENIDEN_KAZANIMI: ModuleEntry = {
  id: "kanal-statik-basinc-yeniden-kazanimi",
  title: "Kanal Statik Basınç Yeniden Kazanımı",
  href: "/kanal-statik-basinc-yeniden-kazanimi",
  standard: "ASHRAE Fundamentals (Duct Design)",
};

const YOL_AYDINLATMA_DIREK_ARALIGI: ModuleEntry = {
  id: "yol-aydinlatma-direk-araligi",
  title: "Yol Aydınlatması Direk Aralığı (Lümen Yöntemi)",
  href: "/yol-aydinlatma-direk-araligi",
  standard: "EN 13201-2/-3",
};

const AWG_MM2_DONUSUMU: ModuleEntry = {
  id: "awg-mm2-donusumu",
  title: "AWG – mm² Kablo Kesiti Dönüşümü",
  href: "/awg-mm2-donusumu",
  standard: "ASTM B258",
};

const BRANSON_ETKIN_ATALET_MOMENTI: ModuleEntry = {
  id: "branson-etkin-atalet-momenti",
  title: "Branson Etkin Atalet Momenti (Çatlamış Kesit)",
  href: "/branson-etkin-atalet-momenti",
  standard: "ACI 318-19 §24.2.3.5 / TS 500",
};

const BULON_KESME_CEKME_ETKILESIMI: ModuleEntry = {
  id: "bulon-kesme-cekme-etkilesimi",
  title: "Bulon Kesme–Çekme Etkileşim Kontrolü",
  href: "/bulon-kesme-cekme-etkilesimi",
  standard: "TS EN 1993-1-8 Tablo 3.4",
};

const HIDRONIK_KRITIK_DEVRE_BASINC_KAYBI: ModuleEntry = {
  id: "hidronik-kritik-devre-basinc-kaybi",
  title: "Hidronik Kritik Devre Toplam Basınç Kaybı ve Pompa Yüksekliği",
  href: "/hidronik-kritik-devre-basinc-kaybi",
  standard: "TS EN 12828 (hidrolik hesap ilkesi)",
};

const SPRINKLER_ADEDI_YERLESIMI: ModuleEntry = {
  id: "sprinkler-adedi-yerlesimi",
  title: "Sprinkler Adedi ve Izgara Yerleşimi",
  href: "/sprinkler-adedi-yerlesimi",
  standard: "NFPA 13 / TS EN 12845",
};

const SAYAC_DOGRULUK_KONTROLU: ModuleEntry = {
  id: "sayac-dogruluk-kontrolu",
  title: "Elektrik Sayacı Doğruluk Kontrolü",
  href: "/sayac-dogruluk-kontrolu",
  standard: "IEC 62053-21/-22",
};

const CELIK_I_KESIT_SINIFI: ModuleEntry = {
  id: "celik-i-kesit-sinifi",
  title: "Çelik I Kesit Sınıflandırması (Eğilme)",
  href: "/celik-i-kesit-sinifi",
  standard: "TS EN 1993-1-1 Tablo 5.2",
};

const KABLO_ORTAM_SICAKLIGI_DUZELTME_KATSAYISI: ModuleEntry = {
  id: "kablo-ortam-sicakligi-duzeltme-katsayisi",
  title: "Kablo Ortam Sıcaklığı Düzeltme Katsayısı",
  href: "/kablo-ortam-sicakligi-duzeltme-katsayisi",
  standard: "IEC 60364-5-52 Tablo B.52.14",
};

const YOL_KESIT_HACMI_ORTALAMA_PRIZMOIDAL: ModuleEntry = {
  id: "yol-kesit-hacmi-ortalama-prizmoidal",
  title: "Yol / Hendek Kesit Hacmi (Ortalama Alan ve Prizmoidal)",
  href: "/yol-kesit-hacmi-ortalama-prizmoidal",
  standard: "—",
};

const MINIMUM_YATAY_KURB_YARICAPI: ModuleEntry = {
  id: "minimum-yatay-kurb-yaricapi",
  title: "Minimum Yatay Kurb Yarıçapı (Yol Tasarımı)",
  href: "/minimum-yatay-kurb-yaricapi",
  standard: "AASHTO Green Book",
};

const SOGUTUCU_HAT_HIZI_KONTROLU: ModuleEntry = {
  id: "sogutucu-hat-hizi-kontrolu",
  title: "Soğutucu Akışkan Hat Hızı Kontrolü",
  href: "/sogutucu-hat-hizi-kontrolu",
  standard: "ASHRAE Refrigeration (boru boyutlandırma)",
};

const FAZ_YUK_DENGELEME: ModuleEntry = {
  id: "faz-yuk-dengeleme",
  title: "Tek Faz Yüklerin Fazlara Dengeli Dağıtımı",
  href: "/faz-yuk-dengeleme",
  standard: "IEC 60364-3 (yük dengeleme ilkesi)",
};

const ASFALT_KAPLAMA_TONAJI: ModuleEntry = {
  id: "asfalt-kaplama-tonaji",
  title: "Asfalt Kaplama Tonajı ve Bitüm Miktarı",
  href: "/asfalt-kaplama-tonaji",
  standard: "—",
};

const KOMPRESOR_OZGUL_GUC_ENERJI_MALIYETI: ModuleEntry = {
  id: "kompresor-ozgul-guc-enerji-maliyeti",
  title: "Kompresör Özgül Güç ve Yıllık Enerji Maliyeti",
  href: "/kompresor-ozgul-guc-enerji-maliyeti",
  standard: "ISO 1217 (FAD ölçümü)",
};

const EKONOMIZER_BACA_GAZI_ISI_GERI_KAZANIMI: ModuleEntry = {
  id: "ekonomizer-baca-gazi-isi-geri-kazanimi",
  title: "Ekonomizer Baca Gazı Isı Geri Kazanımı",
  href: "/ekonomizer-baca-gazi-isi-geri-kazanimi",
  standard: "—",
};

const DOGAL_HAVALANDIRMA_BACA_ETKISI: ModuleEntry = {
  id: "dogal-havalandirma-baca-etkisi",
  title: "Doğal Havalandırma Debisi (Baca Etkisi)",
  href: "/dogal-havalandirma-baca-etkisi",
  standard: "ASHRAE Fundamentals Böl. 16 (doğal havalandırma)",
};

const TRAFO_SICAK_NOKTA_YASLANMA_HIZI: ModuleEntry = {
  id: "trafo-sicak-nokta-yaslanma-hizi",
  title: "Trafo Sıcak Nokta Sıcaklığı ve Yalıtım Yaşlanma Hızı",
  href: "/trafo-sicak-nokta-yaslanma-hizi",
  standard: "IEC 60076-7 (yükleme kılavuzu)",
};

const EKSANTRIK_BULON_GRUBU_YUK_DAGILIMI: ModuleEntry = {
  id: "eksantrik-bulon-grubu-yuk-dagilimi",
  title: "Eksantrik Yüklü Bulon Grubu En Büyük Bulon Kuvveti (Elastik Yöntem)",
  href: "/eksantrik-bulon-grubu-yuk-dagilimi",
  standard: "TS EN 1993-1-8 §3.12 (elastik dağılım)",
};

const BINA_HAVA_SIZDIRMAZLIGI_N50: ModuleEntry = {
  id: "bina-hava-sizdirmazligi-n50",
  title: "Bina Hava Sızdırmazlığı (n50, Blower Door)",
  href: "/bina-hava-sizdirmazligi-n50",
  standard: "TS EN ISO 9972 (fan basınçlandırma)",
};

const HAVA_FILTRESI_BASINC_KAYBI_ENERJI_MALIYETI: ModuleEntry = {
  id: "hava-filtresi-basinc-kaybi-enerji-maliyeti",
  title: "Hava Filtresi Basınç Kaybı ve Yıllık Enerji Maliyeti",
  href: "/hava-filtresi-basinc-kaybi-enerji-maliyeti",
  standard: "—",
};

const KISA_DEVRE_ISIL_ESDEGER_AKIM_ITH: ModuleEntry = {
  id: "kisa-devre-isil-esdeger-akim-ith",
  title: "Kısa Devre Isıl Eşdeğer Akım (Ith) ve Dayanım Kontrolü",
  href: "/kisa-devre-isil-esdeger-akim-ith",
  standard: "IEC 60909-0 (Ith), IEC 62271-1/61439 (kısa süreli dayanım)",
};

const ISTINAT_DUVARI_YANAL_BASINC_SURJ_TABAN_SUYU: ModuleEntry = {
  id: "istinat-duvari-yanal-basinc-surj-taban-suyu",
  title: "İstinat Duvarı Yanal Basıncı (Sürşarj ve Taban Suyu)",
  href: "/istinat-duvari-yanal-basinc-surj-taban-suyu",
  standard: "Rankine teorisi",
};

const COK_KATMANLI_DUVAR_ARAYUZ_YOGUSMASI_GLASER: ModuleEntry = {
  id: "cok-katmanli-duvar-arayuz-yogusmasi-glaser",
  title: "Çok Katmanlı Duvarda Arayüz Yoğuşma Kontrolü (Glaser)",
  href: "/cok-katmanli-duvar-arayuz-yogusmasi-glaser",
  standard: "TS EN ISO 13788 (Glaser yöntemi)",
};

const SPRINKLER_KAYNAK_BASINCI_GEREKSINIMI: ModuleEntry = {
  id: "sprinkler-kaynak-basinci-gereksinimi",
  title: "Sprinkler Sistemi Kaynak Basıncı Gereksinimi",
  href: "/sprinkler-kaynak-basinci-gereksinimi",
  standard: "NFPA 13 (hidrolik hesap toplamı)",
};

const SU_DARBESI_DALGA_HIZI: ModuleEntry = {
  id: "su-darbesi-dalga-hizi",
  title: "Su Darbesi Basınç Dalgası Hızı",
  href: "/su-darbesi-dalga-hizi",
  standard: "Korteweg / Joukowsky (Wylie & Streeter)",
};

const KAZIK_YATAY_YUK_BROMS_KISA: ModuleEntry = {
  id: "kazik-yatay-yuk-broms-kisa",
  title: "Kazık Yatay Yük Kapasitesi (Broms, Kısa Kazık, Kohezyonsuz Zemin)",
  href: "/kazik-yatay-yuk-broms-kisa",
  standard: "Broms (1964)",
};

const GUN_ISIGI_FAKTORU_BRE: ModuleEntry = {
  id: "gun-isigi-faktoru-bre",
  title: "Ortalama Gün Işığı Faktörü (BRE Yöntemi)",
  href: "/gun-isigi-faktoru-bre",
  standard: "BRE / CIBSE LG10",
};

const YAPI_GENLESME_DERZI_GENISLIGI: ModuleEntry = {
  id: "yapi-genlesme-derzi-genisligi",
  title: "Yapı Genleşme Derzi Genişliği ve Azami Blok Boyu",
  href: "/yapi-genlesme-derzi-genisligi",
  standard: "Doğrusal ısıl genleşme δ = αΔTL",
};

const KONDANSATOR_BANKASI_KADEMELENDIRME: ModuleEntry = {
  id: "kondansator-bankasi-kademelendirme",
  title: "Kondansatör Bankası Gücü ve Kademelendirme",
  href: "/kondansator-bankasi-kademelendirme",
  standard: "IEC 60831-1 / IEC 61921 (kondansatör)",
};

const FAN_PARALEL_CALISMA_DEBISI: ModuleEntry = {
  id: "fan-paralel-calisma-debisi",
  title: "Fanların Paralel Çalışma Debisi",
  href: "/fan-paralel-calisma-debisi",
  standard: "Fan–sistem eğrisi kesişimi (afinite/paralel çalışma)",
};

const KABLO_TAVASI_YUK_KAPASITESI: ModuleEntry = {
  id: "kablo-tavasi-yuk-kapasitesi",
  title: "Kablo Tavası Yük Kapasitesi Kontrolü (kg/m)",
  href: "/kablo-tavasi-yuk-kapasitesi",
  standard: "TS EN 61537 (güvenli çalışma yükü SWL)",
};

const ZEMIN_MOHR_COULOMB_KIRILMA_GERILMESI: ModuleEntry = {
  id: "zemin-mohr-coulomb-kirilma-gerilmesi",
  title: "Zemin Mohr-Coulomb Kırılma Gerilmesi",
  href: "/zemin-mohr-coulomb-kirilma-gerilmesi",
  standard: "Mohr-Coulomb kırılma ölçütü",
};

const KONUT_NEM_DENGESI_HAVALANDIRMA: ModuleEntry = {
  id: "konut-nem-dengesi-havalandirma",
  title: "Konut Nem Dengesi ve Gerekli Havalandırma Debisi",
  href: "/konut-nem-dengesi-havalandirma",
  standard: "Nem kütle dengesi (TS EN ISO 13788 psikrometrik bağıntılar)",
};

const FAN_ISI_KAZANCI_HAVA_SICAKLIK_ARTISI: ModuleEntry = {
  id: "fan-isi-kazanci-hava-sicaklik-artisi",
  title: "Fan Isı Kazancı ve Hava Sıcaklık Artışı",
  href: "/fan-isi-kazanci-hava-sicaklik-artisi",
  standard: "ASHRAE Fundamentals (fan ısı kazancı)",
};

const AKIM_TRAFOSU_PRIMER_AKIM_SECIMI: ModuleEntry = {
  id: "akim-trafosu-primer-akim-secimi",
  title: "Akım Trafosu Primer Akımı Seçimi",
  href: "/akim-trafosu-primer-akim-secimi",
  standard: "IEC 61869-2 (standart primer akımlar)",
};

const SONSUZ_SEV_STABILITESI_C_PHI: ModuleEntry = {
  id: "sonsuz-sev-stabilitesi-c-phi",
  title: "Sonsuz Şev Stabilitesi (Kohezyonlu, Gözenek Suyu Etkili)",
  href: "/sonsuz-sev-stabilitesi-c-phi",
  standard: "Sonsuz şev analizi (Skempton & DeLory / Das)",
};

const PENCERE_DEGISTIRME_GERI_ODEME: ModuleEntry = {
  id: "pencere-degistirme-geri-odeme",
  title: "Pencere Değiştirme Enerji Tasarrufu ve Geri Ödeme",
  href: "/pencere-degistirme-geri-odeme",
  standard: "TS 825 (Q = U·A·ΔT, derece-gün)",
};

const LMTD_DUZELTME_FAKTORU_F: ModuleEntry = {
  id: "lmtd-duzeltme-faktoru-f",
  title: "LMTD Düzeltme Faktörü F (Gövde-Tüp Eşanjör)",
  href: "/lmtd-duzeltme-faktoru-f",
  standard: "TEMA / Bowman-Mueller-Nagle (1 gövde geçişli eşanjör F faktörü)",
};

const YANGIN_ALARM_BATARYA_KAPASITESI: ModuleEntry = {
  id: "yangin-alarm-batarya-kapasitesi",
  title: "Yangın Alarm Paneli Batarya Kapasitesi",
  href: "/yangin-alarm-batarya-kapasitesi",
  standard: "NFPA 72 §10.6.7.2.1 / EN 54-4 (ikincil güç kaynağı)",
};

const BETON_ANKRAJ_CEKME_KONISI_KOPMA: ModuleEntry = {
  id: "beton-ankraj-cekme-konisi-kopma",
  title: "Beton Ankraj Çekme Konisi Kopma Dayanımı",
  href: "/beton-ankraj-cekme-konisi-kopma",
  standard: "ACI 318-19 §17.6.2 (beton kopma konisi, tek ankraj)",
};

const ELASTIK_ZEMIN_UZERINDE_KIRIS_HETENYI: ModuleEntry = {
  id: "elastik-zemin-uzerinde-kiris-hetenyi",
  title: "Elastik Zemin Üzerinde Kiriş (Winkler, Tekil Yük)",
  href: "/elastik-zemin-uzerinde-kiris-hetenyi",
  standard: "Hetényi (1946) elastik zemin üzerinde kiriş / Winkler modeli",
};

const DERECE_GUN_AYLIK_SICAKLIK: ModuleEntry = {
  id: "derece-gun-aylik-sicaklik",
  title: "Aylık Sıcaklıklardan Isıtma Derece-Günü",
  href: "/derece-gun-aylik-sicaklik",
  standard: "TS 825 (aylık ortalama yöntemi ile derece-gün)",
};

const RULMAN_OMRU_L10: ModuleEntry = {
  id: "rulman-omru-l10",
  title: "Rulman Nominal Ömrü (L10)",
  href: "/rulman-omru-l10",
  standard: "ISO 281 (dinamik yük sayısı ve nominal ömür)",
};

const SILINDIRIK_KABUK_ET_KALINLIGI_ASME: ModuleEntry = {
  id: "silindirik-kabuk-et-kalinligi-asme",
  title: "Basınçlı Kap Kabuk Et Kalınlığı (Silindir / Küre)",
  href: "/silindirik-kabuk-et-kalinligi-asme",
  standard: "ASME BPVC Sec. VIII Div. 1 UG-27 (ince cidarlı kabuk)",
};

const MOTOR_KAYMA_ROTOR_KAYIPLARI: ModuleEntry = {
  id: "motor-kayma-rotor-kayiplari",
  title: "Motor Kayması ve Rotor Bakır Kaybı",
  href: "/motor-kayma-rotor-kayiplari",
  standard: "IEC 60034-1 (asenkron motor kayma ve rotor kayıpları, klasik makine teorisi)",
};

const ONGERMELI_BULON_SURTUNME_BIRLESIMI: ModuleEntry = {
  id: "ongermeli-bulon-surtunme-birlesimi",
  title: "Öngerilmeli Bulon Sürtünme Birleşimi Kayma Dayanımı",
  href: "/ongermeli-bulon-surtunme-birlesimi",
  standard: "TS EN 1993-1-8 §3.9 (öngerilmeli bulonlu sürtünme birleşimi)",
};

const KANAL_BOYUNCA_SICAKLIK_DEGISIMI: ModuleEntry = {
  id: "kanal-boyunca-sicaklik-degisimi",
  title: "Hava Kanalı Boyunca Sıcaklık Değişimi",
  href: "/kanal-boyunca-sicaklik-degisimi",
  standard: "ASHRAE Fundamentals Böl. 4 ve 23 (kanal ısı geçişi)",
};

const KORUMA_CIHAZI_AZAMI_KABLO_BOYU: ModuleEntry = {
  id: "koruma-cihazi-azami-kablo-boyu",
  title: "Koruma Cihazı İçin Azami Kablo Boyu (TN Otomatik Açma)",
  href: "/koruma-cihazi-azami-kablo-boyu",
  standard: "IEC 60364-4-41 §411.4, IEC 60364-6",
};

const KIRIS_KESME_GERILMESI_JOURAWSKI: ModuleEntry = {
  id: "kiris-kesme-gerilmesi-jourawski",
  title: "Kiriş Kesme Gerilmesi Dağılımı (Jourawski)",
  href: "/kiris-kesme-gerilmesi-jourawski",
  standard: "Klasik mukavemet (τ = VQ/Ib)",
};

const FOSSEPTIK_HACMI: ModuleEntry = {
  id: "fosseptik-hacmi",
  title: "Fosseptik (Septik Tank) Hacmi",
  href: "/fosseptik-hacmi",
  standard: "EPA Onsite Wastewater Manual (yerel yönetmelik teyidi)",
};

const WOBBE_INDEKSI_YAKIT_DEGISIMI: ModuleEntry = {
  id: "wobbe-indeksi-yakit-degisimi",
  title: "Wobbe İndeksi ve Gaz Değişimi Uygunluğu",
  href: "/wobbe-indeksi-yakit-degisimi",
  standard: "TS EN 437 (Wobbe indeksi, gaz aileleri)",
};

const SICAK_SU_GELME_SURESI: ModuleEntry = {
  id: "sicak-su-gelme-suresi",
  title: "Musluğa Sıcak Su Gelme Süresi ve Boşa Giden Su",
  href: "/sicak-su-gelme-suresi",
  standard: "Hidrolik süreklilik (t = V/Q)",
};

const MOTOR_KALKIS_TORKU_GERILIM_DUSUSU: ModuleEntry = {
  id: "motor-kalkis-torku-gerilim-dususu",
  title: "Motor Kalkış Momenti Kontrolü (Gerilim Düşümünde)",
  href: "/motor-kalkis-torku-gerilim-dususu",
  standard: "IEC 60034-1 (T ∝ V²)",
};

const BILESIK_EGILME_GERILMESI_DIKDORTGEN: ModuleEntry = {
  id: "bilesik-egilme-gerilmesi-dikdortgen",
  title: "Bileşik Eğilme Gerilmesi ve Çekirdek Kontrolü",
  href: "/bilesik-egilme-gerilmesi-dikdortgen",
  standard: "Klasik mukavemet (σ = N/A ± M/W)",
};

const PRIMER_SEKONDER_AYIRICI_BYPASS: ModuleEntry = {
  id: "primer-sekonder-ayirici-bypass",
  title: "Primer–Sekonder Ayırıcı (Decoupler) Debisi ve Karışım Sıcaklığı",
  href: "/primer-sekonder-ayirici-bypass",
  standard: "Kütle/enerji dengesi (ASHRAE Systems & Equipment)",
};

const YUMUSAK_YOL_VERICI_AKIM_SINIRI: ModuleEntry = {
  id: "yumusak-yol-verici-akim-siniri",
  title: "Yumuşak Yol Verici (Soft Starter) Kalkış Akımı ve Moment Marjı",
  href: "/yumusak-yol-verici-akim-siniri",
  standard: "IEC 60947-4-2 (I ∝ U, T ∝ U²)",
};

const CIFT_ANKASTRE_KIRIS_TESIRLERI: ModuleEntry = {
  id: "cift-ankastre-kiris-tesirleri",
  title: "İki Ucu Ankastre Kiriş Kesit Tesirleri ve Sehim",
  href: "/cift-ankastre-kiris-tesirleri",
  standard: "Klasik kiriş teorisi",
};

const BETON_ROTRE_KISALMA: ModuleEntry = {
  id: "beton-rotre-kisalma",
  title: "Beton Rötre Şekil Değiştirmesi ve Boy Kısalması",
  href: "/beton-rotre-kisalma",
  standard: "TS EN 1992-1-1 §3.1.4",
};

const PARAFUDR_ETKIN_KORUMA_SEVIYESI: ModuleEntry = {
  id: "parafudr-etkin-koruma-seviyesi",
  title: "Parafudr (SPD) Etkin Koruma Seviyesi ve Bağlantı Uzunluğu",
  href: "/parafudr-etkin-koruma-seviyesi",
  standard: "IEC 62305-4 (SPD bağlantı iletkeni)",
};

const KAZAN_DAIRESI_HAVALANDIRMA_DEBISI: ModuleEntry = {
  id: "kazan-dairesi-havalandirma-debisi",
  title: "Kazan Dairesi Havalandırma Debisi (Yanma + Soğutma Havası)",
  href: "/kazan-dairesi-havalandirma-debisi",
  standard: "Yanma stokiyometrisi + enerji dengesi",
};

const CELIK_KESIT_PLASTIK_MOMENT: ModuleEntry = {
  id: "celik-kesit-plastik-moment",
  title: "Çelik Kesit Plastik Mukavemet Momenti ve Şekil Faktörü",
  href: "/celik-kesit-plastik-moment",
  standard: "TS EN 1993-1-1 §6.2.5",
};

const SPRINKLER_BASLIK_AKTIVASYON_SURESI: ModuleEntry = {
  id: "sprinkler-baslik-aktivasyon-suresi",
  title: "Sprinkler Başlığı Aktivasyon Süresi (RTI)",
  href: "/sprinkler-baslik-aktivasyon-suresi",
  standard: "NFPA 13 / UL 199 (RTI), Heskestad & Bill",
};

const DONATI_BINDIRME_BOYU: ModuleEntry = {
  id: "donati-bindirme-boyu",
  title: "Donatı Bindirme (Ek) Boyu",
  href: "/donati-bindirme-boyu",
  standard: "TS EN 1992-1-1 §8.7.3",
};

const CATLAK_YONTEMI_INFILTRASYON: ModuleEntry = {
  id: "catlak-yontemi-infiltrasyon",
  title: "Çatlak Yöntemiyle Rüzgârdan Hava Sızıntısı ve Isı Kaybı",
  href: "/catlak-yontemi-infiltrasyon",
  standard: "ASHRAE Fundamentals Ch. 16 (crack method)",
};

const HIDROLIK_SICRAMA_DIKDORTGEN_KANAL: ModuleEntry = {
  id: "hidrolik-sicrama-dikdortgen-kanal",
  title: "Hidrolik Sıçrama (Dikdörtgen Kanal)",
  href: "/hidrolik-sicrama-dikdortgen-kanal",
  standard: "Bélanger denklemi (Chow)",
};

const RCD_KACAK_AKIM_SECIMI: ModuleEntry = {
  id: "rcd-kacak-akim-secimi",
  title: "RCD (Kaçak Akım Rölesi) Anma Akımı Seçimi",
  href: "/rcd-kacak-akim-secimi",
  standard: "IEC 60364-4-41 / IEC 61008-1",
};

const GUNES_KOLLEKTORU_VERIM_EGRISI: ModuleEntry = {
  id: "gunes-kollektoru-verim-egrisi",
  title: "Güneş Kollektörü Verim Eğrisi",
  href: "/gunes-kollektoru-verim-egrisi",
  standard: "ISO 9806",
};

const EV_ISI_POMPALI_SU_ISITICI_TASARRUFU: ModuleEntry = {
  id: "ev-isi-pompali-su-isitici-tasarrufu",
  title: "Isı Pompalı Su Isıtıcı Tasarrufu (Elektrikli Boylere Göre)",
  href: "/ev-isi-pompali-su-isitici-tasarrufu",
  standard: "Enerji dengesi (standart yok)",
};

const TEMEL_TASIMA_SKEMPTON_DRENAJSIZ: ModuleEntry = {
  id: "temel-tasima-skempton-drenajsiz",
  title: "Kohezyonlu Zeminde Drenajsız Temel Taşıma Gücü (Skempton)",
  href: "/temel-tasima-skempton-drenajsiz",
  standard: "Skempton (1951), φ = 0",
};

const KABLO_GECIRGEN_ENERJI_KORUMA_KONTROLU: ModuleEntry = {
  id: "kablo-gecirgen-enerji-koruma-kontrolu",
  title: "Kablo Koruma Kontrolü (Geçirgen Enerji I²t)",
  href: "/kablo-gecirgen-enerji-koruma-kontrolu",
  standard: "IEC 60364-4-43 §434.5.2",
};

const BORU_KALAN_OMUR_KOROZYON_HIZI: ModuleEntry = {
  id: "boru-kalan-omur-korozyon-hizi",
  title: "Boru Korozyon Hızı ve Kalan Ömür",
  href: "/boru-kalan-omur-korozyon-hizi",
  standard: "API 570 §7.1",
};

const EV_KADEMELI_ELEKTRIK_TARIFESI_FATURA: ModuleEntry = {
  id: "ev-kademeli-elektrik-tarifesi-fatura",
  title: "Kademeli Elektrik Tarifesi Faturası",
  href: "/ev-kademeli-elektrik-tarifesi-fatura",
  standard: "Tarife hesabı",
};

const SPT_DUZELTMESI_BAGIL_SIKILIK: ModuleEntry = {
  id: "spt-duzeltmesi-bagil-sikilik",
  title: "SPT Düzeltmeleri (N60, (N1)60) ve Bağıl Sıkılık",
  href: "/spt-duzeltmesi-bagil-sikilik",
  standard: "Skempton (1986); Liao & Whitman (1986)",
};

const BASINCLI_KUM_FILTRESI_BOYUTLANDIRMA: ModuleEntry = {
  id: "basincli-kum-filtresi-boyutlandirma",
  title: "Basınçlı Kum Filtresi Boyutlandırma",
  href: "/basincli-kum-filtresi-boyutlandirma",
  standard: "Su arıtma pratiği",
};

const PARALEL_KABLO_SAYISI_AKIM_PAYLASIMI: ModuleEntry = {
  id: "paralel-kablo-sayisi-akim-paylasimi",
  title: "Paralel Kablo Sayısı ve Akım Paylaşımı",
  href: "/paralel-kablo-sayisi-akim-paylasimi",
  standard: "IEC 60364-5-52 §523.7",
};

const EV_GUNES_SU_ISITMA_TASARRUFU: ModuleEntry = {
  id: "ev-gunes-su-isitma-tasarrufu",
  title: "Güneşli Sıcak Su Sistemi Güneş Payı ve Tasarruf",
  href: "/ev-gunes-su-isitma-tasarrufu",
  standard: "Enerji dengesi",
};

const YUZEY_RADYASYON_ISI_KAYBI: ModuleEntry = {
  id: "yuzey-radyasyon-isi-kaybi",
  title: "Yüzeyden Işınım (Radyasyon) ve Taşınımla Isı Kaybı",
  href: "/yuzey-radyasyon-isi-kaybi",
  standard: "Stefan-Boltzmann yasası",
};

const KAZI_DUSEY_SEV_KRITIK_YUKSEKLIK: ModuleEntry = {
  id: "kazi-dusey-sev-kritik-yukseklik",
  title: "Desteksiz Dik Kazı Kritik Yüksekliği",
  href: "/kazi-dusey-sev-kritik-yukseklik",
  standard: "Terzaghi / Rankine",
};

const GERILIM_DUSUMUNDEN_AZAMI_KABLO_BOYU: ModuleEntry = {
  id: "gerilim-dusumunden-azami-kablo-boyu",
  title: "Gerilim Düşümünden Azami Kablo Boyu",
  href: "/gerilim-dusumunden-azami-kablo-boyu",
  standard: "IEC 60364-5-52 Ek G",
};

const EV_GECE_PANJUR_ISI_TASARRUFU: ModuleEntry = {
  id: "ev-gece-panjur-isi-tasarrufu",
  title: "Gece Panjur/Perde ile Pencere Isı Kaybı Tasarrufu",
  href: "/ev-gece-panjur-isi-tasarrufu",
  standard: "TS 825 / TS EN ISO 6946",
};

const GOMULU_BORU_ISI_KAYBI: ModuleEntry = {
  id: "gomulu-boru-isi-kaybi",
  title: "Gömülü (Toprak Altı) Boru Isı Kaybı",
  href: "/gomulu-boru-isi-kaybi",
  standard: "Şekil faktörü (Incropera Tablo 4.1)",
};

const KOLON_BRESLER_BIAKSIYEL_YUK: ModuleEntry = {
  id: "kolon-bresler-biaksiyel-yuk",
  title: "Çift Eksenli Eğilmeli Kolon Kapasitesi (Bresler)",
  href: "/kolon-bresler-biaksiyel-yuk",
  standard: "Bresler karşılıklı yük yöntemi",
};

const KONDANSATOR_KABLO_SALTER_AKIMI: ModuleEntry = {
  id: "kondansator-kablo-salter-akimi",
  title: "Kondansatör Kolu Kablo ve Şalter Tasarım Akımı",
  href: "/kondansator-kablo-salter-akimi",
  standard: "IEC 60831-1 / IEC 60364-5-55",
};

const EV_KONUT_HAVALANDIRMA_ASHRAE622: ModuleEntry = {
  id: "ev-konut-havalandirma-ashrae622",
  title: "Konut Genel Havalandırma Debisi (ASHRAE 62.2)",
  href: "/ev-konut-havalandirma-ashrae622",
  standard: "ASHRAE 62.2-2016",
};

const KAZAN_KISA_CEVRIM_MINIMUM_SU_HACMI: ModuleEntry = {
  id: "kazan-kisa-cevrim-minimum-su-hacmi",
  title: "Kazan Kısa Çevrim Önleme: Minimum Sistem Su Hacmi",
  href: "/kazan-kisa-cevrim-minimum-su-hacmi",
  standard: "Enerji dengesi; EN 12828",
};

const MAKINE_TEMELI_DOGAL_FREKANS: ModuleEntry = {
  id: "makine-temeli-dogal-frekans",
  title: "Makine Temeli Doğal Frekansı ve Rezonans Kontrolü",
  href: "/makine-temeli-dogal-frekans",
  standard: "Richart-Hall-Woods; Gazetas",
};

const JENERATOR_MOTOR_KALKIS_GERILIM_COKMESI: ModuleEntry = {
  id: "jenerator-motor-kalkis-gerilim-cokmesi",
  title: "Jeneratörle Motor Kalkışında Gerilim Çökmesi",
  href: "/jenerator-motor-kalkis-gerilim-cokmesi",
  standard: "Empedans bölücü modeli; ISO 8528-5",
};

const EV_CATI_ARASI_HAVALANDIRMA_ALANI: ModuleEntry = {
  id: "ev-cati-arasi-havalandirma-alani",
  title: "Çatı Arası Havalandırma Açıklığı",
  href: "/ev-cati-arasi-havalandirma-alani",
  standard: "IRC R806.2",
};

const GLIKOL_KARISIM_ORANI_DONMA_KORUMASI: ModuleEntry = {
  id: "glikol-karisim-orani-donma-korumasi",
  title: "Glikol Karışım Oranı (Donma Koruması)",
  href: "/glikol-karisim-orani-donma-korumasi",
  standard: "ASHRAE Fundamentals; etilen glikol donma noktaları",
};

const MOTOR_TERMIK_ROLE_AYARI: ModuleEntry = {
  id: "motor-termik-role-ayari",
  title: "Motor Termik Röle Ayar Akımı",
  href: "/motor-termik-role-ayari",
  standard: "IEC 60947-4-1",
};

const BETON_KAROT_DAYANIM_DEGERLENDIRMESI: ModuleEntry = {
  id: "beton-karot-dayanim-degerlendirmesi",
  title: "Karot ile Yerinde Beton Dayanımı Değerlendirmesi",
  href: "/beton-karot-dayanim-degerlendirmesi",
  standard: "TS EN 13791",
};

const EV_HAVUZ_ORTUSU_TASARRUFU: ModuleEntry = {
  id: "ev-havuz-ortusu-tasarrufu",
  title: "Havuz Örtüsü Enerji ve Su Tasarrufu",
  href: "/ev-havuz-ortusu-tasarrufu",
  standard: "Enerji dengesi; ASHRAE Natatoriums",
};

const DOGALGAZ_BACA_GAZI_CIY_NOKTASI: ModuleEntry = {
  id: "dogalgaz-baca-gazi-ciy-noktasi",
  title: "Doğalgaz Baca Gazı Çiy Noktası",
  href: "/dogalgaz-baca-gazi-ciy-noktasi",
  standard: "Stokiyometrik yanma; Magnus",
};

const PV_SEBEKE_GERILIM_YUKSELMESI: ModuleEntry = {
  id: "pv-sebeke-gerilim-yukselmesi",
  title: "GES Bağlantı Noktası Gerilim Yükselmesi",
  href: "/pv-sebeke-gerilim-yukselmesi",
  standard: "Yaklaşık gerilim farkı formülü",
};

const BETON_SU_BUHARLASMA_HIZI_MENZEL: ModuleEntry = {
  id: "beton-su-buharlasma-hizi-menzel",
  title: "Taze Beton Yüzey Su Buharlaşma Hızı",
  href: "/beton-su-buharlasma-hizi-menzel",
  standard: "ACI 305R (Menzel)",
};

const EV_GUN_UZUNLUGU_GUNES_SURESI: ModuleEntry = {
  id: "ev-gun-uzunlugu-gunes-suresi",
  title: "Gün Uzunluğu ve Güneş Doğuş/Batış Saati",
  href: "/ev-gun-uzunlugu-gunes-suresi",
  standard: "Güneş geometrisi (Duffie & Beckman)",
};

const SOL_HAVA_SICAKLIGI: ModuleEntry = {
  id: "sol-hava-sicakligi",
  title: "Sol-Air (Güneş-Hava) Sıcaklığı",
  href: "/sol-hava-sicakligi",
  standard: "ASHRAE Fundamentals (sol-air)",
};

const AYDINLATMA_UNIFORMITE_KONTROLU: ModuleEntry = {
  id: "aydinlatma-uniformite-kontrolu",
  title: "Aydınlatma Düzgünlüğü (Uniformite) Kontrolü",
  href: "/aydinlatma-uniformite-kontrolu",
  standard: "TS EN 12464-1",
};

const PV_STRING_SIGORTA_SECIMI: ModuleEntry = {
  id: "pv-string-sigorta-secimi",
  title: "PV String Sigortası Seçimi",
  href: "/pv-string-sigorta-secimi",
  standard: "IEC 62548",
};

const BETON_KAYMA_SURTUNMESI_ACI: ModuleEntry = {
  id: "beton-kayma-surtunmesi-aci",
  title: "Kayma Sürtünmesi Kapasitesi (Shear Friction)",
  href: "/beton-kayma-surtunmesi-aci",
  standard: "ACI 318-19 §22.9",
};

const EV_ISITILMAYAN_MAHAL_SICAKLIGI: ModuleEntry = {
  id: "ev-isitilmayan-mahal-sicakligi",
  title: "Isıtılmayan Mahal (Bodrum/Garaj) Sıcaklığı",
  href: "/ev-isitilmayan-mahal-sicakligi",
  standard: "TS EN ISO 13789",
};

const EV_EGIK_YUZEY_GUNES_ISINIMI: ModuleEntry = {
  id: "ev-egik-yuzey-gunes-isinimi",
  title: "Eğik Yüzeye Gelen Güneş Işınımı",
  href: "/ev-egik-yuzey-gunes-isinimi",
  standard: "Duffie & Beckman (izotropik gökyüzü)",
};

const AYDINLATMA_YILLIK_ENERJI_LENI: ModuleEntry = {
  id: "aydinlatma-yillik-enerji-leni",
  title: "Aydınlatma Yıllık Enerji Göstergesi (LENI)",
  href: "/aydinlatma-yillik-enerji-leni",
  standard: "EN 15193-1",
};

const CELIK_KOLON_EKSENEL_EGILME_ETKILESIMI: ModuleEntry = {
  id: "celik-kolon-eksenel-egilme-etkilesimi",
  title: "Çelik Kolon Eksenel + Eğilme Etkileşimi",
  href: "/celik-kolon-eksenel-egilme-etkilesimi",
  standard: "TS EN 1993-1-1 §6.3.3 (tutucu)",
};

const BORU_YALITIMI_GERI_ODEME: ModuleEntry = {
  id: "boru-yalitimi-geri-odeme",
  title: "Boru Yalıtımı Enerji Tasarrufu ve Geri Ödeme",
  href: "/boru-yalitimi-geri-odeme",
  standard: "EN ISO 12241 (ısı kaybı yöntemi)",
};

const VANA_KAVITASYON_INDEKSI: ModuleEntry = {
  id: "vana-kavitasyon-indeksi",
  title: "Vana Kavitasyon İndeksi Kontrolü",
  href: "/vana-kavitasyon-indeksi",
  standard: "ISA-RP75.23 / IEC 60534-8-4",
};

const BARA_MESNET_ARALIGI_KISA_DEVRE: ModuleEntry = {
  id: "bara-mesnet-araligi-kisa-devre",
  title: "Bara Mesnet Aralığı (Kısa Devre Dayanımı)",
  href: "/bara-mesnet-araligi-kisa-devre",
  standard: "IEC 60865-1 (basitleştirilmiş)",
};

const BETON_CEKME_DAYANIMI_DENEY: ModuleEntry = {
  id: "beton-cekme-dayanimi-deney",
  title: "Beton Çekme Dayanımı Deney Hesabı (Yarma / Eğilme)",
  href: "/beton-cekme-dayanimi-deney",
  standard: "TS EN 12390-5/-6",
};

const EV_SERA_ISITMA_YUKU: ModuleEntry = {
  id: "ev-sera-isitma-yuku",
  title: "Sera Isıtma Yükü",
  href: "/ev-sera-isitma-yuku",
  standard: "Kararlı hal iletim + hava değişimi",
};

const CELIK_KRITIK_SICAKLIK_YANGIN: ModuleEntry = {
  id: "celik-kritik-sicaklik-yangin",
  title: "Çelik Elemanın Yangında Kritik Sıcaklığı",
  href: "/celik-kritik-sicaklik-yangin",
  standard: "TS EN 1993-1-2 §4.2.4",
};

const CELIK_KIRIS_PLASTIK_GOCME_YUKU: ModuleEntry = {
  id: "celik-kiris-plastik-gocme-yuku",
  title: "Çelik Kiriş Plastik Göçme Yükü",
  href: "/celik-kiris-plastik-gocme-yuku",
  standard: "Plastik analiz (TS EN 1993-1-1 §5.6)",
};

const EV_ALCIPAN_BOLME_DUVAR_METRAJI: ModuleEntry = {
  id: "ev-alcipan-bolme-duvar-metraji",
  title: "Alçıpan Bölme Duvar Malzeme Metrajı",
  href: "/ev-alcipan-bolme-duvar-metraji",
  standard: "Geometrik metraj",
};

const LANGELIER_DOYGUNLUK_INDEKSI: ModuleEntry = {
  id: "langelier-doygunluk-indeksi",
  title: "Langelier Doygunluk İndeksi (Kireçlenme / Korozyon)",
  href: "/langelier-doygunluk-indeksi",
  standard: "Langelier / APHA 2330",
};

const ISITMA_SISTEMI_ISINMA_SURESI: ModuleEntry = {
  id: "isitma-sistemi-isinma-suresi",
  title: "Hidronik Sistem Isınma Süresi",
  href: "/isitma-sistemi-isinma-suresi",
  standard: "Enerji dengesi",
};

const SIGORTA_SECICILIK_KONTROLU: ModuleEntry = {
  id: "sigorta-secicilik-kontrolu",
  title: "Sigorta Seçicilik (Selektivite) Kontrolü",
  href: "/sigorta-secicilik-kontrolu",
  standard: "IEC 60269-2",
};

const IKI_DOGRULTULU_DOSEME_GRASHOF: ModuleEntry = {
  id: "iki-dogrultulu-doseme-grashof",
  title: "İki Doğrultulu Döşeme Yük Dağılımı (Grashof)",
  href: "/iki-dogrultulu-doseme-grashof",
  standard: "Grashof yaklaşımı (TS 500 §11.3)",
};

const KIRISTE_DONATI_NET_ARALIK_KONTROLU: ModuleEntry = {
  id: "kiriste-donati-net-aralik-kontrolu",
  title: "Kirişte Donatı Net Aralık Kontrolü",
  href: "/kiriste-donati-net-aralik-kontrolu",
  standard: "TS EN 1992-1-1 §8.2",
};

const KOMPANSATOR_EKSENEL_KUVVETI: ModuleEntry = {
  id: "kompansator-eksenel-kuvveti",
  title: "Kompansatör (Genleşme Körüğü) Eksenel Kuvveti",
  href: "/kompansator-eksenel-kuvveti",
  standard: "EJMA / TS EN 14917",
};

const ASENKRON_MOTOR_KLOSS_TORK: ModuleEntry = {
  id: "asenkron-motor-kloss-tork",
  title: "Asenkron Motor Moment–Kayma Eğrisi (Kloss)",
  href: "/asenkron-motor-kloss-tork",
  standard: "Kloss formülü / IEC 60034-1",
};

const KAPASITE_TASARIMI_KESME_KUVVETI: ModuleEntry = {
  id: "kapasite-tasarimi-kesme-kuvveti",
  title: "Kiriş Kapasite Tasarımı Kesme Kuvveti (Ve)",
  href: "/kapasite-tasarimi-kesme-kuvveti",
  standard: "TBDY 2018 §7.4.5",
};

const EV_KUCUK_RUZGAR_TURBINI_GUCU: ModuleEntry = {
  id: "ev-kucuk-ruzgar-turbini-gucu",
  title: "Küçük Rüzgâr Türbini Gücü",
  href: "/ev-kucuk-ruzgar-turbini-gucu",
  standard: "P = ½ρAv³Cp (Betz)",
};

const POMPA_SPESIFIK_HIZ: ModuleEntry = {
  id: "pompa-spesifik-hiz",
  title: "Pompa Özgül (Spesifik) Hızı ve Çark Tipi",
  href: "/pompa-spesifik-hiz",
  standard: "Ns = n√Q/H^0,75 (Stepanoff)",
};

const TRAFO_KADEME_AYARI: ModuleEntry = {
  id: "trafo-kademe-ayari",
  title: "Trafo Kademe (Tap) Ayarı ile Sekonder Gerilim",
  href: "/trafo-kademe-ayari",
  standard: "IEC 60076-1",
};

const GUCLU_KOLON_ZAYIF_KIRIS: ModuleEntry = {
  id: "guclu-kolon-zayif-kiris",
  title: "Güçlü Kolon – Zayıf Kiriş Kontrolü",
  href: "/guclu-kolon-zayif-kiris",
  standard: "TBDY 2018 §7.3.4.1",
};

const EV_NEMLENDIRICI_KAPASITESI: ModuleEntry = {
  id: "ev-nemlendirici-kapasitesi",
  title: "Ev Nemlendirici Kapasitesi",
  href: "/ev-nemlendirici-kapasitesi",
  standard: "Psikrometri (Magnus)",
};

const TERMOSIFON_DOLASIM_BASINCI: ModuleEntry = {
  id: "termosifon-dolasim-basinci",
  title: "Doğal (Termosifon) Sirkülasyon Basıncı",
  href: "/termosifon-dolasim-basinci",
  standard: "Δp = g·h·Δρ (Tanaka 2001)",
};

const PARATONER_INDIRME_ILETKENI_SAYISI: ModuleEntry = {
  id: "paratoner-indirme-iletkeni-sayisi",
  title: "Paratoner İndirme İletkeni Sayısı",
  href: "/paratoner-indirme-iletkeni-sayisi",
  standard: "TS EN 62305-3 Tablo 4",
};

const KESIT_CATLAMIS_ATALET_ICR: ModuleEntry = {
  id: "kesit-catlamis-atalet-icr",
  title: "Çatlamış Kesit Atalet Momenti (Icr)",
  href: "/kesit-catlamis-atalet-icr",
  standard: "Elastik çatlamış kesit teorisi",
};

const EV_RUZGAR_DOGAL_HAVALANDIRMA: ModuleEntry = {
  id: "ev-ruzgar-dogal-havalandirma",
  title: "Rüzgârla Doğal (Çapraz) Havalandırma Debisi",
  href: "/ev-ruzgar-dogal-havalandirma",
  standard: "ASHRAE Fundamentals Böl. 16",
};

export const MODUL_GRUPLARI: ModuleGroup[] = [
  {
    label: "Mekanik Tesisat",
    subgroups: [
      {
        label: "Isıtma-Soğutma",
        modules: [
          TERMOSIFON_DOLASIM_BASINCI,
          POMPA_SPESIFIK_HIZ,
          SOL_HAVA_SICAKLIGI,
          BORU_YALITIMI_GERI_ODEME,
          VANA_KAVITASYON_INDEKSI,
          ISITMA_SISTEMI_ISINMA_SURESI,
          LANGELIER_DOYGUNLUK_INDEKSI,
          DERECE_GUN_AYLIK_SICAKLIK,
          KAZAN_DAIRESI_HAVALANDIRMA_DEBISI,
          PRIMER_SEKONDER_AYIRICI_BYPASS,
          LMTD_DUZELTME_FAKTORU_F,
          EKONOMIZER_BACA_GAZI_ISI_GERI_KAZANIMI,
          HIDRONIK_KRITIK_DEVRE_BASINC_KAYBI,
          ISI_POMPASI_KAYNAK_SUYU_DEBISI,
          POMPA_KAPALI_VANA_ISINMASI,
          DEPO_BEKLEME_ISI_KAYBI,
          BORU_BOYUNCA_SICAKLIK_DUSUMU,
          POMPA_SERI_CALISMA,
          YATAY_SILINDIRIK_TANK_KISMI_HACIM,
          YOGUSMALI_KAZAN_YOGUSMA_SUYU,
          ESANJOR_NTU_KARSIT_AKIS,
          SU_YOGUNLUGU_ISIL_GENLESME_HACMI,
          KANAT_FIN_VERIMI,
          UC_YOLLU_VANA_KARISIM_DEBISI,
          BASINC_BIRIM_DONUSUMU,
          SOGUTMA_KAPASITESI_BIRIM_DONUSUMU,
          POMPA_PARALEL_CALISMA,
          ISITMA_DERECE_GUN_YILLIK_ENERJI,
          ISITMA_EGRISI_DIS_HAVA_KOMPANZASYONU,
          CHILLER_KONDENSER_SU_DEBISI,
          KAZAN_KAPASITESI_SECIMI,
          POMPALAMA_SPESIFIK_ENERJISI,
          PLAKALI_ESANJOR_PLAKA_SAYISI,
          SOGUTMA_KULESI_MAKYAJ_SUYU,
          ISI_POMPASI_DENGE_NOKTASI,
          IC_ISI_KAZANCI,
          BORU_SISTEM_SU_HACMI,
          POMPA_CARKI_KESME,
          ISI_ESANJORU_KIRLENME_U,
          ISITMA_YUKU,
          SOGUTMA_YUKU,
          SOGUK_ODA_URUN_YUKU,
          SOGUK_ODA_KAPI_INFILTRASYON_YUKU,
          SOGUTUCU_AKISKAN_AZAMI_SARJ,
          BUHAR_SIKISTIRMALI_SOGUTMA_CEVRIMI,
          CHILLER_IPLV,
          EMNIYET_VENTILI_KAPASITESI,
          ESANJOR_BOYUTLANDIRMA,
          ISI_POMPASI_KOMPRESOR_GUCU,
          RADYATOR_KAPASITE_DUZELTME,
          GUNES_KOLLEKTORU_ALANI,
          GUNES_KOLLEKTORU_VERIM_EGRISI,
          FCU_SU_DEBISI,
          YERDEN_ISITMA_BORU_UZUNLUGU,
          YERDEN_ISITMA_YUZEY_SICAKLIGI,
          ISI_GERI_KAZANIM_VERIMI,
          BOYLER_ISINMA_SURESI,
          RADYANT_ISITICI_KAPASITESI,
          KLIMA_GIZLI_ISI_YUKU,
          PENCERE_DUVAR_ISI_KAYBI,
          DENGE_KABI_HACMI,
          ENDUSTRIYEL_BOYLER_YAKIT_TUKETIMI,
          YAKIT_DEPOSU_OTONOMI_SURESI,
          KOLLEKTOR_DEVRE_SAYISI,
          FCU_HAVA_TARAFI_KAPASITESI,
          VAV_KUTUSU_MINIMUM_DEBI,
          ISI_POMPASI_SPF,
          KLIMA_SANTRALI_BASINC_KAYBI,
          BORU_ET_KALINLIGI_BARLOW,
          KOMPRESOR_SIKISTIRMA_SICAKLIGI,
          KOMPRESOR_POLITROPIK_SIKISTIRMA_GUCU,
          VANA_KV_DEGERI,
          ISI_DEGISTIRICI_ETKINLIGI,
          DUZ_YUZEY_TASINIM_ISI_KAYBI,
          HAVA_AYIRICI_BOYUTLANDIRMA,
          BACA_CEKISI_HESABI,
          KAZAN_BACA_GAZI_KAYBI,
          KAZAN_VERIMI_DOGRUDAN_YONTEM,
          YANMA_HAVASI_IHTIYACI,
          BORU_YALITIM_YUZEY_SICAKLIGI,
          YOGUSMA_ONLEYICI_YALITIM_KALINLIGI,
          HAVALANDIRMA_ISI_KAYBI,
          DUVAR_U_DEGERI_HESABI,
          ISI_POMPASI_CARNOT_COP_SINIRI,
          TOPRAK_KAYNAKLI_ISI_POMPASI_SONDAJ_BOYU,
          KAPALI_SISTEM_DOLUM_DEBISI,
          ISI_POMPASI_KONDENSER_KAPASITESI,
          SOGUTMA_KULESI_KAPASITESI_KONTROLU,
          ISI_ESJANJORU_EFFEKTIVITESI,
          SOGUTMA_DOLUM_PROSEDURU_KONTROL_SURESI,
        ],
      },
      {
        label: "Sıhhi Tesisat",
        modules: [
          SU_DARBESI_DALGA_HIZI,
          YAG_TUTUCU_NOMINAL_BOYUT,
          TERS_OZMOZ_KUTLE_DENGESI,
          BORU_DONMA_SURESI,
          TANK_BOSALMA_SURESI_TORRICELLI,
          GRAVITE_BORU_KAPASITESI_MANNING,
          PIS_SU_POMPA_KUYUSU_HACMI,
          FARK_BASINCLI_DEBIMETRE,
          HIDRONIK_SU_DEBISI,
          BORU_BASINC_KAYBI,
          POMPA_SECIMI,
          POMPA_ISLETME_NOKTASI,
          POMPA_VFD_ENERJI_TASARRUFU,
          KONTROL_VANASI_OTORITESI,
          GENLESME_TANKI,
          SICAK_SU_BOYLER,
          ASKILAMA_HESABI,
          YAGMUR_SUYU_DEBISI,
          ATIK_SU_DEBISI,
          SICAK_SU_SIRKULASYON_DEBISI,
          GLIKOL_KARISIM_ORANI_DONMA_KORUMASI,
          KAZAN_KISA_CEVRIM_MINIMUM_SU_HACMI,
          GOMULU_BORU_ISI_KAYBI,
          YUZEY_RADYASYON_ISI_KAYBI,
          BASINCLI_KUM_FILTRESI_BOYUTLANDIRMA,
          TEMIZ_SU_DEBISI,
          BORU_ISI_KAYBI_IZOLASYON,
          BORU_ICI_TASINIM_KATSAYISI,
          BORU_TERMAL_GENLESME_PAYI,
          SU_DARBESI_BASINCI,
          SU_YUMUSATMA_RESIN_HACMI,
          BORU_AKIS_REJIMI_KONTROLU,
          POMPA_HIDROLIK_GUCU,
          HIDROFOR_TANKI_HACMI,
          BORU_SURTUNME_KATSAYISI,
          GENLESME_TANKI_ON_BASINCI,
          BORU_EKONOMIK_CAP_SECIMI,
          BORU_KRITIK_VANA_KAPANMA_SURESI,
          BORU_EROZYON_HIZI_KONTROLU,
        ],
      },
      {
        label: "Havalandırma",
        modules: [
          KANAL_BOYUNCA_SICAKLIK_DEGISIMI,
          FAN_ISI_KAZANCI_HAVA_SICAKLIK_ARTISI,
          FAN_PARALEL_CALISMA_DEBISI,
          HAVA_FILTRESI_BASINC_KAYBI_ENERJI_MALIYETI,
          DOGAL_HAVALANDIRMA_BACA_ETKISI,
          KANAL_STATIK_BASINC_YENIDEN_KAZANIMI,
          KANAL_YOGUSMA_ONLEYICI_YALITIM_KALINLIGI,
          FAN_ISLETME_NOKTASI,
          KANAL_YEREL_KAYIP_BASINC,
          HAVA_ISITICI_BATARYA_SU_DEBISI,
          FAN_TOPLAM_STATIK_DINAMIK_BASINC,
          KANAL_SISTEM_EGRISI_BASINC_DEBI,
          PITOT_TUPU_HIZ_DEBI,
          HAVA_DEBISI_BIRIM_DONUSUMU,
          ISI_GERI_KAZANIM_YILLIK_TASARRUF,
          KAYIS_KASNAK_DEVIR_HESABI,
          KANAL_SAC_AGIRLIGI,
          UFLEME_HAVASI_DEBISI,
          FAN_SPESIFIK_GUC_SFP,
          KANAL_BOYUTLANDIRMA,
          TAZE_HAVA_DEBISI,
          FAN_AFFINITE_YASALARI,
          RAKIM_HAVA_YOGUNLUGU_FAN_DUZELTMESI,
          DAVLUMBAZ_DEBISI,
          MENFEZ_DIFUZOR_DEBISI,
          TRAFO_ODASI_HAVALANDIRMA_DEBISI,
          SUSTURUCU_UZUNLUGU,
          FAN_GUCU,
          PSIKROMETRIK_CIG_NOKTASI,
          HAVA_KARISIM_NOKTASI,
          EVAPORATIF_SOGUTMA_CIKIS_SICAKLIGI,
          SOGUTMA_SERPANTINI_YUKU,
          GLOB_TERMOMETRE_OPERATIF_SICAKLIK,
          HAVA_AKIMI_RAHATSIZLIGI_DR,
          KANAL_SURTUNME_BASINC_KAYBI,
          KAPALI_OTOPARK_HAVALANDIRMA,
          JENERATOR_ODASI_HAVALANDIRMA,
          BUHARLI_NEMLENDIRICI_DEBISI,
          KANAL_IZOLASYONU_ISI_KAZANCI,
          YUZEY_YOGUSMA_RISKI_KONTROLU,
          CO2_BAZLI_TAZE_HAVA_DEBISI,
          KANAL_ESDEGER_CAP,
          FAN_GIRIS_AGI_KAYBI,
        ],
      },
      {
        label: "Yangın",
        modules: [
          SPRINKLER_KAYNAK_BASINCI_GEREKSINIMI,
          SPRINKLER_ADEDI_YERLESIMI,
          SPRINKLER_BASLIK_AKTIVASYON_SURESI,
          NOZUL_REAKSIYON_KUVVETI,
          HIDRANT_AKIS_TESTI_KULLANILABILIR_DEBI,
          KOPUK_SOLUSYON_KONSANTRE_MIKTARI,
          DUMAN_TUYU_KUTLE_DEBISI,
          MERDIVEN_KAPISI_ACMA_KUVVETI,
          YANGIN_YUKU_YOGUNLUGU,
          SPRINKLER,
          YANGIN_DOLABI_DEBI_BASINC,
          MERDIVEN_BASINCLANDIRMA_FANI_DEBISI,
          SPRINKLER_BORU_CAPI,
          YANGIN_SUYU_DEPOSU_HACMI,
          HAZEN_WILLIAMS_SURTUNME_KAYBI,
          KURU_SISTEM_HAVA_KOMPRESORU,
          YANGIN_SONDURME_GAZI_MIKTARI,
          YANGIN_DOLABI_HORTUM_MENZIL_KONTROLU,
          YANGIN_HATTI_STATIK_BASINC,
        ],
      },
      {
        label: "Buhar",
        modules: [
          KAZAN_BLOF_ORANI_TDS,
          SU_DOYMA_SICAKLIGI_BASINCI_ANTOINE,
          KONDENS_GERI_KAZANIM_TASARRUFU,
          BUHAR_TUKETIMI_ISI_SERPANTINI,
          BUHAR_HAT_CAPI,
          KONDENS_DEBISI,
          BUHAR_KAZANI_KAPASITESI,
          BUHAR_KAZANI_BESI_SUYU_DEBISI,
          FLAS_BUHAR_ORANI,
          KONDENS_TANKI_HACMI,
          BUHAR_TRAP_KAPASITESI,
          BUHAR_SISTEMI_VAKUUM_KONTROLU,
        ],
      },
      {
        label: "Basınçlı Hava",
        modules: [
          SILINDIRIK_KABUK_ET_KALINLIGI_ASME,
          KOMPRESOR_OZGUL_GUC_ENERJI_MALIYETI,
          PNOMATIK_SILINDIR_HAVA_TUKETIMI,
          BASINCLI_HAVA_DELIK_KACAK_DEBISI,
          KOMPRESOR_BASINC_DUSURME_TASARRUFU,
          KOMPRESOR_ATIK_ISI_GERI_KAZANIMI,
          BASINCLI_HAVA_KACAK_ORANI,
          HAVA_KOMPRESORU_SECIMI,
          BASINCLI_HAVA_BORU_CAPI,
          HAVA_DEPOSU_BOYUTLANDIRMA,
          HAVA_KURUTUCU_KAPASITE_SECIMI,
          BORU_HAVA_HIZI_KONTROLU,
          KOMPRESSOR_ASPIRASYON_BASINC_KAYBI,
        ],
      },
      {
        label: "Doğalgaz",
        modules: [
          BACA_GAZI_DEBISI_CAPI,
          WOBBE_INDEKSI_YAKIT_DEGISIMI,
          DOGALGAZ_BACA_GAZI_CIY_NOKTASI,
          DOGALGAZ_TUKETIM_SAYAC_SECIMI,
          DOGALGAZ_BORU_BASINC_KAYBI,
        ],
      },
      {
        label: "Montaj",
        modules: [
          KOMPANSATOR_EKSENEL_KUVVETI,
          RULMAN_OMRU_L10,
          BORU_DIRSEGI_BASINC_ITME_KUVVETI,
          HIDROSTATIK_TEST_EK_SU_HACMI,
          KRITIK_YALITIM_YARICAPI,
          ARMATUR_ESDEGER_BORU_UZUNLUGU,
          BORU_SECIM_DN,
          BORU_YALITIM_METRAJI,
          BORU_BIRIM_AGIRLIGI,
          KONSOL_BORU_DESTEK_ARALIGI,
          KANAL_ASKI_MALZEME_METRAJI,
          BORU_ASKI_CUBUGU_KESIT_KONTROLU,
          BORU_DESTEK_ARALIGI_BASIT_MESNETLI,
          KALDIRMA_SAPANI_KOL_YUKU,
          BORU_GENLESME_KOLU_BOYU,
        ],
      },
      {
        label: "Test & Kontrol",
        modules: [
          SOGUTUCU_HAT_HIZI_KONTROLU,
          POMPA_SAHA_VERIM_TESTI,
          BORU_KALAN_OMUR_KOROZYON_HIZI,
          TAZE_HAVA_ORANI_SICAKLIKTAN,
          KANAL_HIZ_AGI_ORTALAMA_DEBI,
          POMPA_MANOMETRIK_YUKSEKLIK_OLCUMU,
          SOGUTMA_KIZDIRMA_ASIRI_SOGUTMA_KONTROLU,
          HIDROSTATIK_BASINC_TESTI,
          HAVALANDIRMA_DEBI_KONTROLU,
          YANGIN_POMPASI_PERFORMANS_KONTROLU,
          POMPA_NPSH_KONTROLU,
          KANAL_SIZDIRMAZLIK_SINIFI_KONTROLU,
        ],
      },
    ],
  },
  {
    label: "Elektrik Tesisat",
    subgroups: [
      {
        label: "Elektrik Tesisat",
        modules: [
          PARATONER_INDIRME_ILETKENI_SAYISI,
          TRAFO_KADEME_AYARI,
          ASENKRON_MOTOR_KLOSS_TORK,
          MOTOR_KAYMA_ROTOR_KAYIPLARI,
          PV_STRING_SIGORTA_SECIMI,
          AYDINLATMA_YILLIK_ENERJI_LENI,
          BARA_MESNET_ARALIGI_KISA_DEVRE,
          SIGORTA_SECICILIK_KONTROLU,
          YANGIN_ALARM_BATARYA_KAPASITESI,
          AKIM_TRAFOSU_PRIMER_AKIM_SECIMI,
          KABLO_TAVASI_YUK_KAPASITESI,
          KONDANSATOR_BANKASI_KADEMELENDIRME,
          TRAFO_SICAK_NOKTA_YASLANMA_HIZI,
          FAZ_YUK_DENGELEME,
          KABLO_ORTAM_SICAKLIGI_DUZELTME_KATSAYISI,
          AWG_MM2_DONUSUMU,
          YOL_AYDINLATMA_DIREK_ARALIGI,
          ASANSOR_MOTOR_GUCU,
          AKU_SARJ_REDRESORU_AKIMI,
          ISIK_SIDDETI_AKI_ACI_DONUSUMU,
          PANO_DEVRE_ESZAMANLILIK_FAKTORU,
          ESLIK_ISITMA_GUC_IHTIYACI,
          PARATONER_AYIRMA_MESAFESI,
          UPS_ISI_YAYILIMI,
          HAVAI_HAT_SEHIMI,
          YILDIZ_UCGEN_DIRENC_DONUSUMU,
          KABLO_SARJ_AKIMI,
          RLC_SERI_EMPEDANS_REZONANS,
          STANDART_MOTOR_GUCU_SECIMI,
          ARON_IKI_WATTMETRE_YONTEMI,
          PANO_HAVALANDIRMA_FANI_DEBISI,
          YUK_FAKTORU_TALEP_ANALIZI,
          AKU_GRUBU_SERI_PARALEL,
          SAYAC_CARPANI_TUKETIM,
          GES_PERFORMANS_ORANI_PR,
          REZISTANS_ISITICI_DIRENC_AKIM,
          MOTOR_MOMENT_GUC_DONUSUMU,
          GUC_FAKTORU_IYILESTIRME_KAYIP_AZALMASI,
          AYDINLATMA_BAKIM_FAKTORU,
          DARBE_KISA_DEVRE_AKIMI_IP,
          KABLO_JOULE_KAYBI_YILLIK_MALIYET,
          YILDIZ_UCGEN_YOL_VERME,
          KABLO_SONU_KISA_DEVRE_AKIMI,
          YUKSEK_VERIMLI_MOTOR_GERI_ODEME,
          KESICI_NOMINAL_AKIM_SECIMI,
          COK_YUKLU_HAT_GERILIM_DUSUMU,
          REAKTIF_ENERJI_ORANI_KONTROLU,
          KABLO_GECIRGEN_ENERJI_KORUMA_KONTROLU,
          RCD_KACAK_AKIM_SECIMI,
          KABLO_STANDART_KESIT_SECIMI,
          MOTOR_KALKIS_TORKU_GERILIM_DUSUSU,
          PARAFUDR_ETKIN_KORUMA_SEVIYESI,
          YUMUSAK_YOL_VERICI_AKIM_SINIRI,
          MOTOR_KALKIS_SURESI,
          AKU_PEUKERT_BOSALMA_SURESI,
          TRAFO_YILLIK_KAYIP_MALIYETI,
          ARMATUR_YERLESIM_ARALIGI,
          SEBEKE_GERILIM_HARMONIK_BOZULMASI,
          ASIRI_AKIM_ROLE_ACMA_SURESI,
          GUC_UCGENI_DONUSUMU,
          KABLO_DIRENCI_SICAKLIK_DUZELTMESI,
          ANA_ES_POTANSIYEL_BAGLANTI_ILETKENI,
          KABLO_ILETKEN_KUTLESI,
          DETUNED_REAKTOR_AYAR_FREKANSI,
          KABLO_ILETKEN_SICAKLIGI,
          MOTOR_KALKIS_GERILIM_DUSUMU,
          DC_KABLO_GERILIM_DUSUMU,
          AKIM_TRAFOSU_YUKU,
          KABLO_ASIRI_YUK_KORUMA_KONTROLU,
          KABLO_KESITI,
          KISA_DEVRE_AKIMI,
          AYDINLATMA,
          KOMPANZASYON,
          TRAFO_GUC_SECIMI,
          JENERATOR_SECIMI,
          PARATONER_KORUMA_YARICAPI,
          KABLO_AKIM_TASIMA_KAPASITESI_DUZELTMESI,
          MOTOR_ANMA_AKIMI,
          MOTOR_YOL_VERME_AKIMI,
          UPS_BATARYA_KAPASITESI,
          AKU_ODASI_HAVALANDIRMA,
          BARA_AKIM_TASIMA_KAPASITESI,
          YILDIRIM_RISK_DEGERLENDIRMESI,
          ACIL_AYDINLATMA_BATARYA_SURESI,
          PANO_YUK_CETVELI,
          AYDINLATMA_DIREGI_RUZGAR_YUKU,
          TOPRAKLAMA_ILETKENI_KESITI,
          TOPRAKLAMA_CUBUGU_DIRENCI,
          TOPRAKLAMA_IZGARASI_DIRENCI,
          IZIN_VERILEN_DOKUNMA_ADIM_GERILIMI,
          WENNER_ZEMIN_OZDIRENCI,
          KISA_DEVRE_GUCU,
          TRAFO_KISA_DEVRE_AKIMI,
          BARA_ISINMA_KAYBI,
          MOTOR_GIRIS_GUCU,
          KABLO_EKONOMIK_KESIT,
          JENERATOR_YAKIT_TUKETIMI,
          AKU_SARJ_SURESI,
          KONDANSATOR_DESARJ_SURESI,
          BARA_ELEKTRODINAMIK_KUVVET,
          TRAFO_VERIMI,
          TRAFO_PARALEL_YUK_PAYLASIMI,
          TRAFO_EMPEDANS_GERILIM_DUSUMU,
          KONDANSATOR_DEPOLANAN_ENERJI,
          MOTOR_SENKRON_HIZI,
          KOMPANZASYON_KONDANSATOR_AKIMI,
          KOMPANZASYON_REZONANS_KONTROLU,
          KABLO_TAVASI_BOYUTLANDIRMA,
          ELEKTRIK_BORUSU_DOLULUK_ORANI,
          KABLO_CEKME_KUVVETI,
          NOTR_ILETKEN_KESITI_SECIMI,
          UC_FAZ_DENGESIZ_NOTR_AKIMI,
          HARMONIK_BOZULMA_THD_K_FAKTORU,
          NOTR_TOPRAKLAMA_DIRENCI_SECIMI,
          AYDINLATMA_GUC_YOGUNLUGU_KONTROLU,
          NOKTA_YONTEMI_AYDINLIK_DUZEYI,
          KABLO_MANYETIK_ALAN_HESABI,
          GES_DIZI_PANEL_SAYISI,
        ],
      },
      {
        label: "Test & Kontrol",
        modules: [
          KISA_DEVRE_ISIL_ESDEGER_AKIM_ITH,
          SAYAC_DOGRULUK_KONTROLU,
          FAZ_AKIMI_DENGESIZLIGI_KONTROLU,
          CT_GERCEK_DOGRULUK_SINIRI_FAKTORU,
          TOPRAKLAMA_DIRENCI_TESTI,
          YALITIM_DIRENCI_TESTI,
          KESICI_KISA_DEVRE_KONTROLU,
          PANO_SICAKLIK_ARTISI_KONTROLU,
          GERILIM_DUSUMU_KONTROLU,
          KABLO_TAVA_DOLULUK_ORANI,
          YANGIN_ALGILAMA_LOOP_GERILIM_DUSUMU,
          TRAFO_YUKLENME_ORANI,
          KABLO_KISA_DEVRE_TERMIK_KONTROLU,
          KORUMA_CIHAZI_AZAMI_KABLO_BOYU,
          PV_SEBEKE_GERILIM_YUKSELMESI,
          AYDINLATMA_UNIFORMITE_KONTROLU,
          MOTOR_TERMIK_ROLE_AYARI,
          JENERATOR_MOTOR_KALKIS_GERILIM_COKMESI,
          KONDANSATOR_KABLO_SALTER_AKIMI,
          GERILIM_DUSUMUNDEN_AZAMI_KABLO_BOYU,
          PARALEL_KABLO_SAYISI_AKIM_PAYLASIMI,
          HATA_CEVRIM_EMPEDANSI_KONTROLU,
          GERILIM_DENGESIZLIGI_KONTROLU,
          MOTOR_SARGI_SICAKLIGI_DIRENC_YONTEMI,
        ],
      },
    ],
  },
  {
    label: "İnşaat Hesapları",
    subgroups: [
      {
        label: "İnşaat Hesapları",
        modules: [
          KESIT_CATLAMIS_ATALET_ICR,
          GUCLU_KOLON_ZAYIF_KIRIS,
          KAPASITE_TASARIMI_KESME_KUVVETI,
          ONGERMELI_BULON_SURTUNME_BIRLESIMI,
          ELASTIK_ZEMIN_UZERINDE_KIRIS_HETENYI,
          BETON_ANKRAJ_CEKME_KONISI_KOPMA,
          SONSUZ_SEV_STABILITESI_C_PHI,
          ZEMIN_MOHR_COULOMB_KIRILMA_GERILMESI,
          KAZIK_YATAY_YUK_BROMS_KISA,
          YAPI_GENLESME_DERZI_GENISLIGI,
          ISTINAT_DUVARI_YANAL_BASINC_SURJ_TABAN_SUYU,
          EKSANTRIK_BULON_GRUBU_YUK_DAGILIMI,
          ASFALT_KAPLAMA_TONAJI,
          MINIMUM_YATAY_KURB_YARICAPI,
          YOL_KESIT_HACMI_ORTALAMA_PRIZMOIDAL,
          CELIK_I_KESIT_SINIFI,
          BULON_KESME_CEKME_ETKILESIMI,
          BRANSON_ETKIN_ATALET_MOMENTI,
          KOSE_KAYNAGI_GEREKLI_BOY,
          DUVAR_YUKU_KIRIS_UZERI,
          DEPREM_KAT_AGIRLIGI,
          CELIK_KOLON_ETKIN_BURKULMA_BOYU_K,
          FORE_KAZIK_BETON_HACMI,
          DURMA_GORUS_MESAFESI,
          KESME_DONATISI_MINIMUM_ORANI,
          TABAN_PLAKASI_KALINLIGI,
          DIKDORTGEN_SAVAK_DEBISI,
          BETON_HEDEF_ORTALAMA_DAYANIM,
          TRAPEZ_KANAL_MANNING_NORMAL_DERINLIK,
          TEMEL_TASIMA_SKEMPTON_DRENAJSIZ,
          HIDROLIK_SICRAMA_DIKDORTGEN_KANAL,
          KIRIS_KESME_GERILMESI_JOURAWSKI,
          BILESIK_EGILME_GERILMESI_DIKDORTGEN,
          CELIK_KESIT_PLASTIK_MOMENT,
          BETON_ROTRE_KISALMA,
          CIFT_ANKASTRE_KIRIS_TESIRLERI,
          DAIRESEL_MIL_BURULMA,
          KOLON_MOMENT_BUYUTME_KATSAYISI,
          DONATI_BINDIRME_BOYU,
          TABAN_PLAKASI_EZILME_KONTROLU,
          ZEMIN_BAGIL_SIKILIK,
          FLOTASYON_KALDIRMA_GUVENLIGI,
          ENGELLENMIS_ISIL_GERILME,
          MOHR_CEMBERI_ASAL_GERILMELER,
          ZEMIN_KAYMA_DALGASI_RIJITLIK_SINIFI,
          ZEMIN_DARCY_SIZMA_DEBISI,
          KOSE_KAYNAGI_METAL_AGIRLIGI,
          KAT_YANAL_RIJITLIGI_OTELENME,
          SIKISMA_YUZDESI_KUM_KONISI,
          BILESIK_KESIT_T_I_OZELLIKLERI,
          AGREGA_NEM_DUZELTMESI,
          ISTINAT_COULOMB_AKTIF_BASINC,
          BETON_ADYABATIK_SICAKLIK_ARTISI,
          CELIK_LEVHA_PROFIL_AGIRLIGI,
          DOSEME_KIRIS_YUK_AKTARIMI,
          ZEMIN_ATTERBERG_KIVAM_INDEKSI,
          KOLON_ETRIYE_SARILMA_DONATISI,
          EULER_KRITIK_BURKULMA_YUKU,
          HENDEK_BORU_TOPRAK_YUKU_MARSTON,
          ZEMIN_EFEKTIF_GERILME,
          BINA_YAKLASIK_DOGAL_PERIYOT,
          DOSEME_OLU_YUKU_KATMANLAR,
          DONATI_KESIT_ALANI,
          KIRIS_EGILME_DONATISI_GEREKLI,
          BETON_DAYANIM_GELISIMI,
          ZEMIN_GERILME_ARTISI,
          ISTINAT_PASIF_TOPRAK_BASINCI,
          BETON_KARISIM_MUTLAK_HACIM,
          ZEMIN_FAZ_ILISKILERI,
          TAZE_BETON_SICAKLIGI,
          CATI_YAGMUR_GIDER_SAYISI,
          KAZIK_GRUBU_KAZIK_SAYISI,
          IKI_ACIKLIKLI_SUREKLI_KIRIS,
          HENDEK_KAZI_HACMI,
          BETONARME_KALIP_ALANI,
          KESIT_OZELLIKLERI,
          KOLON_YUK_TOPLAMA,
          BASIT_KIRIS_KESIT_TESIRLERI,
          YUK_KOMBINASYONU_TASARIM_YUKU,
          BETON_HACMI_MIKSER_SAYISI,
          DONATI_CELIGI_METRAJI,
          BETON_ELASTISITE_MODULU,
          BETON_CATLAMA_MOMENTI,
          TBDY_YATAY_ELASTIK_TASARIM_SPEKTRUMU,
          DEPREM_TABAN_KESME,
          KAR_YUKU_HESABI,
          RUZGAR_YUKU_HESABI,
          MERDIVEN_BASAMAK_HESABI,
          DONATI_KENETLENME_BOYU,
          CELIK_BULON_SIKMA_MOMENTI,
          KOSE_KAYNAGI_DIKIS_KAPASITESI,
          BULONLU_BIRLESIM_KESME_EZILME,
          CELIK_BASINC_BURKULMA_DAYANIMI,
          CELIK_CEKME_ELEMANI_DAYANIMI,
          CELIK_KIRIS_EGILME_KESME,
          CELIK_KIRIS_YANAL_BURULMALI_BURKULMA,
          AHSAP_KIRIS_EGILME_KONTROLU,
          AHSAP_KIRIS_SEHIM_KONTROLU,
          AHSAP_KOLON_BURKULMA_KONTROLU,
          TAZE_BETON_KALIP_BASINCI,
          BETON_OLGUNLUK_KALIP_ALMA_SURESI,
          KOLON_BOYUTLANDIRMA,
          KIRIS_BOYUTLANDIRMA,
          CIFT_DONATILI_KIRIS_MOMENT_KAPASITESI,
          TEMEL_TASIMA_KAPASITESI_MEYERHOF,
          SERIT_TEMEL_GENISLIGI_ON_BOYUTLANDIRMA,
          DOSEMEDE_ZIMBALAMA_KONTROLU,
          DOSEME_KALINLIGI,
          SU_YALITIM_MEMBRAN_BINDIRME_KONTROLU,
          ZEMIN_KONSOLIDASYON_OTURMASI,
          ZEMIN_KONSOLIDASYON_SURESI,
          TEMEL_ELASTIK_OTURMASI,
          KESME_KUVVETI_KAPASITESI,
          KOLON_NARINLIK_KONTROLU,
          MERDIVEN_BASAMAK_SAYISI,
          PERDE_DUVAR_KALINLIGI,
          BETON_SU_CIMENTO_ORANI,
          KOLON_ON_BOYUTLANDIRMA,
          YIGMA_DUVAR_GERILME_KONTROLU,
          KAZIK_TASIMA_KAPASITESI,
          SONSUZ_SEV_STABILITESI,
          ZEMIN_SIVILASMA_GUVENLIK_SAYISI,
          BETON_SU_BUHARLASMA_HIZI_MENZEL,
          BETON_KAYMA_SURTUNMESI_ACI,
          CELIK_KOLON_EKSENEL_EGILME_ETKILESIMI,
          BETON_CEKME_DAYANIMI_DENEY,
          CELIK_KRITIK_SICAKLIK_YANGIN,
          KIRISTE_DONATI_NET_ARALIK_KONTROLU,
          IKI_DOGRULTULU_DOSEME_GRASHOF,
          CELIK_KIRIS_PLASTIK_GOCME_YUKU,
          BETON_KAROT_DAYANIM_DEGERLENDIRMESI,
          MAKINE_TEMELI_DOGAL_FREKANS,
          KOLON_BRESLER_BIAKSIYEL_YUK,
          KAZI_DUSEY_SEV_KRITIK_YUKSEKLIK,
          SPT_DUZELTMESI_BAGIL_SIKILIK,
          KIRIS_SEHIM_KONTROLU,
          CATLAK_GENISLIGI_KONTROLU,
          ISTINAT_DUVARI_AKTIF_TOPRAK_BASINCI,
          KOLON_DONATI_ORANI_KONTROLU,
          KIRIS_DONATI_ORANI_KONTROLU,
          TABLALI_KIRIS_ETKILI_GENISLIK,
          TEMEL_EKSANTRIK_YUK_KONTROLU,
          KONSOL_KIRIS_SEHIMI,
          MALZEME_FIRE_ZAYIAT_OZETI,
          HAFRIYAT_HACMI_KAMYON_SEFERI,
          ZEMIN_YATAK_KATSAYISI_DUZELTMESI,
          KAZIK_GRUBU_VERIMLILIGI,
          KAZIK_ELASTIK_KISALMASI,
          DUVAR_TUGLASI_METRAJI,
          SIVA_HARC_MIKTARI,
          CATI_KAPLAMA_METRAJI,
          KACIS_GENISLIGI_HESABI,
          ISTINAT_DUVARI_DEVRILME_GUVENLIGI,
          ISTINAT_DUVARI_KAYMA_GUVENLIGI,
          DEPREM_YATAY_YUK_DAGILIMI,
          KESME_DONATISI_ARALIGI,
          KAR_SURUKLEME_YUKU,
        ],
      },
      {
        label: "Test & Kontrol",
        modules: [
          ZEMIN_TASIMA_GUCU_KONTROLU,
          BETON_BASINC_DAYANIMI_KONTROLU,
          BETON_KARBONATLASMA_DERINLIGI_KONTROLU,
        ],
      },
    ],
  },
  {
    label: "Ev",
    subgroups: [
      {
        label: "Ev",
        modules: [
          EV_RUZGAR_DOGAL_HAVALANDIRMA,
          EV_NEMLENDIRICI_KAPASITESI,
          EV_KUCUK_RUZGAR_TURBINI_GUCU,
          PENCERE_DEGISTIRME_GERI_ODEME,
          KONUT_NEM_DENGESI_HAVALANDIRMA,
          GUN_ISIGI_FAKTORU_BRE,
          COK_KATMANLI_DUVAR_ARAYUZ_YOGUSMASI_GLASER,
          BINA_HAVA_SIZDIRMAZLIGI_N50,
          EV_DIRENC_SERI_PARALEL,
          EV_OHM_YASASI_GUC,
          EV_LED_SERIT_GUC_ADAPTOR,
          EV_CIHAZ_YILLIK_ENERJI_MALIYETI,
          EV_CAM_LEVHA_AGIRLIGI,
          EV_KORKULUK_BALUSTR_SAYISI,
          EV_SICAKLIK_BIRIM_DONUSUMU,
          EV_SAP_MALZEME_MIKTARI,
          EV_PENCERE_SACAK_DERINLIGI,
          FOSSEPTIK_HACMI,
          SICAK_SU_GELME_SURESI,
          CATLAK_YONTEMI_INFILTRASYON,
          EV_GUN_UZUNLUGU_GUNES_SURESI,
          EV_ISITILMAYAN_MAHAL_SICAKLIGI,
          EV_EGIK_YUZEY_GUNES_ISINIMI,
          EV_SERA_ISITMA_YUKU,
          EV_ALCIPAN_BOLME_DUVAR_METRAJI,
          EV_HAVUZ_ORTUSU_TASARRUFU,
          EV_CATI_ARASI_HAVALANDIRMA_ALANI,
          EV_KONUT_HAVALANDIRMA_ASHRAE622,
          EV_GECE_PANJUR_ISI_TASARRUFU,
          EV_GUNES_SU_ISITMA_TASARRUFU,
          EV_KADEMELI_ELEKTRIK_TARIFESI_FATURA,
          EV_ISI_POMPALI_SU_ISITICI_TASARRUFU,
          EV_YUKSEK_YATAK_TOPRAK_HACMI,
          EV_ISI_DEPOLAMA_KAPASITESI,
          EV_LAMINAT_PARKE_MIKTARI,
          EV_KONUT_KREDISI_TAKSIT,
          EV_CIT_DIREK_SAYISI,
          EV_YATIRIM_NPV_GERI_ODEME,
          EV_HAVUZ_HACMI_DOLUM_SURESI,
          EV_ODA_ISINMA_SURESI_ELEKTRIKLI,
          MUTLAK_NEM_BAGIL_NEM_DONUSUMU,
          EV_CAMASIR_MAKINESI_YILLIK_MALIYET,
          EV_ASPIRATOR_DEBISI,
          EV_DAMLAMA_KACAGI_SU_KAYBI,
          ZEMINE_OTURAN_DOSEME_U_DEGERI,
          EV_ELEKTRIKLI_ZEMIN_ISITMA_MALIYETI,
          EV_CATI_PANEL_SAYISI,
          EGIM_BIRIM_DONUSUMU,
          GES_MEVSIMSEL_EGIM_ACISI,
          ODA_YANKILANMA_SURESI_SABINE,
          EV_TASINABILIR_JENERATOR_GUCU,
          LED_LUMEN_WATT_ESDEGERI,
          SES_YALITIMI_KUTLE_YASASI,
          DOGALGAZ_FATURA_TAHMINI,
          ENERJI_BIRIM_DONUSUMU,
          EV_BEKLEME_TUKETIMI_MALIYETI,
          ODA_SOGUMA_SURESI,
          NEM_ALMA_CIHAZI_KAPASITESI,
          GES_INVERTOR_GUCU,
          HAVUZ_ILK_ISITMA_SURESI,
          ISITMA_YAKITI_MALIYET_KARSILASTIRMASI,
          ENERJI_CO2_EMISYONU,
          ISITMA_SICAKLIGI_DUSURME_TASARRUFU,
          YAKIT_TUKETIMI_LPG_PELET_ODUN,
          SICAK_SU_BIRIM_MALIYETI,
          SU_SERTLIGI_BIRIM_DONUSUMU,
          PERDE_KUMAS_MIKTARI,
          GURULTU_SEVIYESI_TOPLAMA,
          ODA_HAVA_DEGISIM_KIRLETICI_AZALMA,
          TERMAL_KOPRU_ISI_KAYBI,
          PV_HUCRE_SICAKLIGI_GUC,
          KLIMA_KAPASITE_SECIMI,
          PENCERE_GUNES_ISI_KAZANCI,
          GUNES_PANELI_KAPASITE_HESABI,
          SU_DEPOSU_HACMI_HESABI,
          UST_KAT_SU_BASINCI_KONTROLU,
          YAGMUR_OLUGU_KAPASITESI,
          ISI_YALITIM_KALINLIGI_HESABI,
          EV_TESISATI_SIGORTA_YUKU_KONTROLU,
          BOYA_MIKTARI_HESABI,
          FAYANS_DOSEME_MALZEME_MIKTARI,
          DUVAR_KAGIDI_RULO_SAYISI,
          HAVUZ_SU_SIRKULASYON_DEBISI,
          HAVUZ_KLOR_DOZAJI,
          HAVUZ_BUHARLASMA_ISI_KAYBI,
          ELEKTRIK_FATURA_TAHMINI,
          GUNES_PANELI_GERI_ODEME_SURESI,
          LED_AYDINLATMA_ENERJI_TASARRUFU,
          BAHCE_SULAMA_DEBISI,
          GUNES_ENERJISI_BATARYA_OTONOMI,
          ISI_YALITIMI_GERI_ODEME_SURESI,
          SU_FATURASI_TAHMINI,
          ISITMA_YAKIT_TUKETIMI_MALIYETI,
          GUNES_PANELI_YILLIK_URETIM,
          GES_PANEL_SIRA_ARASI_MESAFE,
          YAGMUR_SUYU_HASAT_TANKI,
          RAMPA_EGIM_KONTROLU,
          KORKULUK_YUKSEKLIGI_KONTROLU,
          KLIMA_YILLIK_ISLETME_MALIYETI,
          ISI_POMPASI_YILLIK_ISLETME_MALIYETI,
          BAHCE_GUBRELEME_MIKTARI,
          DUSUK_DEBILI_BATARYA_TASARRUFU,
          YANGIN_SONDURUCU_SAYISI_KONTROLU,
          DUMAN_DEDEKTORU_SAYISI_KONTROLU,
          ELEKTRIKLI_ARAC_SARJ_SURESI,
          TERMOSIFON_DUS_SURESI,
          KOMBI_SICAK_SU_DEBISI,
          RADYATOR_DILIM_SAYISI,
          IC_YUZEY_KUF_RISKI,
          HISSEDILEN_SICAKLIK,
          EV_SICAKLIK_KONFOR_KONTROLU,
        ],
      },
    ],
  },
];

export const TUM_MODULLER: ModuleEntry[] = MODUL_GRUPLARI.flatMap((g) =>
  g.subgroups.flatMap((sg) => sg.modules),
);

export function grupBasinaModulSayisi(grup: ModuleGroup): number {
  return grup.subgroups.reduce((toplam, sg) => toplam + sg.modules.length, 0);
}

export interface ModuleLocation {
  grup: string;
  altGrup: string;
  modul: ModuleEntry;
}

export function modulKonumu(moduleId: string): ModuleLocation | null {
  for (const grup of MODUL_GRUPLARI) {
    for (const sg of grup.subgroups) {
      const modul = sg.modules.find((m) => m.id === moduleId);
      if (modul) return { grup: grup.label, altGrup: sg.label, modul };
    }
  }
  return null;
}

export function ilgiliModuller(moduleId: string, limit = 4): ModuleEntry[] {
  for (const grup of MODUL_GRUPLARI) {
    for (const sg of grup.subgroups) {
      if (sg.modules.some((m) => m.id === moduleId)) {
        return sg.modules.filter((m) => m.id !== moduleId).slice(0, limit);
      }
    }
  }
  return [];
}
