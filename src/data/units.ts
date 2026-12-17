// Açık Biyoloji — Ünite tanımları.
export type Track = 'lise' | 'universite' | 'ortak';

export interface Unit {
  slug: string;
  title: string;
  description: string;
  icon: string;
  level: 'Lise' | 'Üniversite' | 'Lise & Üniversite';
  track: Track;
  curriculumTag: string;
  color: string;
}

export const units: Unit[] = [
  {
    slug: 'yasamin-temelleri-ve-biyomolekuller',
    title: 'Yaşamın Temelleri ve Biyomoleküller',
    description:
      'Buz neden suda yüzer ve enzimler yüksek ateşte neden bozulur? Suyun polaritesi, karbonhidratlar, lipitler, proteinler ve enzimler.',
    icon: '💧',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT · Biyokimya Temeli',
    color: '#2b8a3e',
  },
  {
    slug: 'hucre-yapisi-ve-organeller',
    title: 'Hücre Yapısı ve Organeller',
    description:
      'Mitokondrinin neden kendi halkasal DNA’sı vardır? Prokaryot–ökaryot, endosimbiyoz, salgı yolu (ER → Golgi) ve hücre iskeleti.',
    icon: '🧫',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT · Hücre Biyolojisi',
    color: '#0ca678',
  },
  {
    slug: 'hucre-zari-ve-madde-tasinimi',
    title: 'Hücre Zarı ve Madde Taşınımı',
    description:
      'Tuzlu suda kalan salatalık neden buruşur? Akıcı mozaik zar, ozmoz/tonisite (turgor vs. plazmoliz) ve Na⁺/K⁺ aktif pompası.',
    icon: '🫧',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT · Hücre Fizyolojisi',
    color: '#1971c2',
  },
  {
    slug: 'hucresel-solunum-ve-fermantasyon',
    title: 'Hücresel Solunum ve Fermantasyon',
    description:
      'Oksijenli solunum neden fermantasyondan 16 kat fazla ATP üretir? Glikoliz, Krebs döngüsü, ETS–kemiozmoz ve laktik/etil fermantasyonu.',
    icon: '⚡',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Biyoenerjetik',
    color: '#e8590c',
  },
  {
    slug: 'fotosentez-ve-kemosentez',
    title: 'Fotosentez ve Kemosentez',
    description:
      'Bitkiler neden yeşil görünür ve kaktüsler çölde suyu nasıl korur? Işığa bağımlı tepkimeler, Calvin döngüsü, C₃/C₄/CAM ve kemosentez.',
    icon: '🌿',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Biyoenerjetik',
    color: '#2f9e44',
  },
  {
    slug: 'hucre-dongusu-mitoz-ve-mayoz',
    title: 'Hücre Döngüsü, Mitoz ve Mayoz',
    description:
      'Kanser hücreleri neden durmadan bölünür ve kardeşler neden birbirine tıpatıp benzemez? Kontrol noktaları, mitoz, mayoz ve krossing-over.',
    icon: '🔄',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT · Hücre Bölünmesi',
    color: '#9c36b5',
  },
  {
    slug: 'mendel-genetigi-ve-kalitim',
    title: 'Mendel Genetiği ve Kalıtım',
    description:
      'İki kahverengi gözlü anne-babanın nasıl mavi gözlü çocuğu olur? Punnett karesi, ABO kan grupları, eş baskınlık ve X’e bağlı soyağacı.',
    icon: '🌱',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT · Klasik Genetik',
    color: '#d9480f',
  },
  {
    slug: 'dna-replikasyonu-ve-kromozomlar',
    title: 'DNA Replikasyonu ve Kromozomlar',
    description:
      '3 milyar baz çifti dakikalar içinde neredeyse hatasız nasıl kopyalanır? Chargaff kuralları, yarı korunumlu replikasyon, Okazaki ve mutasyonlar.',
    icon: '🧬',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Moleküler Biyoloji',
    color: '#1971c2',
  },
  {
    slug: 'gen-ifadesi-ve-protein-sentezi',
    title: 'Gen İfadesi ve Protein Sentezi',
    description:
      'Aynı DNA’ya sahip nöron ve kas hücresi neden bambaşka görünür? Santral dogma, splicing, ribozomda translasyon, lac operonu ve epigenetik.',
    icon: '🧪',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Moleküler Genetik',
    color: '#0b7285',
  },
  {
    slug: 'biyoteknoloji-ve-genetik-muhendisligi',
    title: 'Biyoteknoloji ve Genetik Mühendisliği',
    description:
      'Tek bir DNA molekülünden milyarlarca kopya nasıl çıkarılır ve genler nasıl düzenlenir? PCR, jel elektroforezi, plazmit klonlama ve CRISPR-Cas9.',
    icon: '✂️',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Modern Biyoteknoloji',
    color: '#e64980',
  },
  {
    slug: 'evrim-ve-dogal-secilim',
    title: 'Evrim ve Doğal Seçilim',
    description:
      'Sanayi Devrimi’nde güveler neden koyulaştı? Doğal seçilim, Hardy–Weinberg popülasyon genetiği, türleşme ve filogenetik ağaçlar.',
    icon: '🦎',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Evrimsel Biyoloji',
    color: '#5c940d',
  },
  {
    slug: 'mikroorganizmalar-ve-virusler',
    title: 'Mikroorganizmalar ve Virüsler',
    description:
      'Antibiyotikler neden virüslere işlemez ve bakteriler nasıl direnç kazanır? Gram boyama, ekstremofil arkeler ve litik/lizojenik döngü.',
    icon: '🦠',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT · Mikrobiyoloji',
    color: '#ae3ec9',
  },
  {
    slug: 'protista-mantarlar-ve-hayvanlar',
    title: 'Protista, Mantarlar ve Hayvanlar',
    description:
      'Mantarlar neden bitki değildir ve balık kalbi memeli kalbinden neden farklıdır? Protistler, mikoriza simbiyozu ve omurgalı evrimi.',
    icon: '🍄',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT · Canlılar Dünyası',
    color: '#f08c00',
  },
  {
    slug: 'bitki-yapisi-ve-tasima',
    title: 'Bitki Yapısı ve Madde Taşıma',
    description:
      '100 metrelik bir sekoya ağacı suyu kalbi olmadan yapraklara nasıl çıkarır? Meristem, ksilem–floem, stoma turgoru ve basınç–akış.',
    icon: '🌳',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Bitki Biyolojisi',
    color: '#2b8a3e',
  },
  {
    slug: 'bitki-hormonlari-ve-ureme',
    title: 'Bitki Hormonları ve Üreme',
    description:
      'Bitkiler pencereye doğru neden eğilir ve çiçekler mevsimi nasıl bilir? Oksin fototropizması, çifte döllenme ve fotoperiyodizm.',
    icon: '🌻',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Bitki Fizyolojisi',
    color: '#e67700',
  },
  {
    slug: 'sinir-sistemi-ve-duyu-organlari',
    title: 'Sinir Sistemi ve Duyu Organları',
    description:
      'Bir düşünce elektrik sinyali olarak nöronlardan nasıl geçer? Aksiyon potansiyeli (−70 → +40 mV), sinaps iletisi, beyin ve göz kusurları.',
    icon: '🧠',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · İnsan Fizyolojisi I',
    color: '#7048e8',
  },
  {
    slug: 'endokrin-sistem-ve-homeostazi',
    title: 'Endokrin Sistem ve Homeostazi',
    description:
      'Vücudumuz kan şekerini ve stresi tek bir merkezden nasıl dengeler? Negatif geri bildirim, hipofiz–tiroit ekseni, adrenalin ve insülin/diyabet.',
    icon: '⚖️',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · İnsan Fizyolojisi I',
    color: '#0c8599',
  },
  {
    slug: 'destek-hareket-ve-kas-fizyolojisi',
    title: 'Destek, Hareket ve Kas Fizyolojisi',
    description:
      'Kolunu kaldırırken kas liflerinin içinde neler kayar? Kemik yenilenmesi, Huxley kayan iplikler (sarkomer), Ca²⁺/ATP ve fizyolojik tetanoz.',
    icon: '💪',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · İnsan Fizyolojisi I',
    color: '#d9480f',
  },
  {
    slug: 'sindirim-sistemi-ve-beslenme',
    title: 'Sindirim Sistemi ve Beslenme',
    description:
      'Mide asidi kendi duvarını neden eritmez ve yağlar kana değil neden lenfe geçer? Ağız–mide–bağırsak enzimleri, safra emülsifikasyonu ve villuslar.',
    icon: '🍽️',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · İnsan Fizyolojisi I',
    color: '#e67700',
  },
  {
    slug: 'dolasim-ve-bagisiklik-sistemi',
    title: 'Dolaşım ve Bağışıklık Sistemi',
    description:
      'Kalp dakikada 5 litre kanı nasıl pompalar ve aşılar bağışıklık belleğini nasıl eğitir? EKG, hemoglobin Bohr kayması ve antikor yanıtı.',
    icon: '❤️',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · İnsan Fizyolojisi I',
    color: '#e03131',
  },
  {
    slug: 'solunum-ve-bosaltim-sistemi',
    title: 'Solunum ve Boşaltım Sistemi',
    description:
      'Diyafram akciğerlere havayı nasıl çeker ve böbrekler günde 180 litre süzüntüden glikozu nasıl geri kurtarır? Alveol gaz değişimi, nefron ve ADH.',
    icon: '🫁',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · İnsan Fizyolojisi II',
    color: '#1971c2',
  },
  {
    slug: 'ureme-ve-embriyonik-gelisim',
    title: 'Üreme ve Embriyonik Gelişim',
    description:
      'Tek bir döllenmiş zigot nasıl kalp, beyin ve akciğerlere farklılaşır? Menstrual döngü hormonları, gastrulasyon germ tabakaları ve kök hücreler.',
    icon: '👶',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · İnsan Fizyolojisi II',
    color: '#e64980',
  },
  {
    slug: 'populasyon-ve-komunite-ekolojisi',
    title: 'Popülasyon ve Komünite Ekolojisi',
    description:
      'Popülasyonlar neden sonsuza dek üstel büyüyemez? Taşıma kapasitesi (S eğrisi), Lotka–Volterra av–avcı döngüleri, simbiyoz ve süksesyon.',
    icon: '🐺',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'AYT · Ekoloji I',
    color: '#2b8a3e',
  },
  {
    slug: 'ekosistem-ekolojisi-ve-biyocesitlilik',
    title: 'Ekosistem Ekolojisi ve Biyoçeşitlilik',
    description:
      'Besin piramidinde enerjinin %90’ı nereye gider ve tek bir kilit taşı tür yok olunca ne olur? %10 kuralı, karbon–azot döngüsü ve koruma biyolojisi.',
    icon: '🌍',
    level: 'Lise & Üniversite',
    track: 'ortak',
    curriculumTag: 'TYT & AYT · Ekoloji II',
    color: '#0ca678',
  },
  {
    slug: 'norobilim-ve-sistem-biyolojisi',
    title: 'Nörobilim ve Sistem Biyolojisi',
    description:
      'Beynimiz öğrenirken sinapslarını nasıl yeniden kablolar? Uzun dönemli güçlenme (LTP), sirkadiyen biyolojik saat, omikler ve gen düzenleyici ağlar.',
    icon: '🌌',
    level: 'Üniversite',
    track: 'universite',
    curriculumTag: 'Üniversite · İleri Biyoloji',
    color: '#5f3dc4',
  },
];

export const getUnit = (slug: string) => units.find((u) => u.slug === slug);
