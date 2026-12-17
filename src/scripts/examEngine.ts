// Açık Biyoloji — v2 Prosedürel, Görsel & Hata Teşhisli SAT Biyoloji Sınav Motoru
import type { DiagramSpec } from './examDiagrams';

export type Difficulty = 1 | 2 | 3;

export interface Choice {
  text: string;
  diagnosis: string;
}

export interface GeneratedQuestion {
  id: string;
  unit: string;
  unitTitle: string;
  lessonId: string;
  difficulty: Difficulty;
  tag: string;
  prompt: string;
  diagram?: DiagramSpec;
  hint: string;
  choices: Choice[];
  answer: number;
  steps: string[];
  mistakeNote: string;
}

export class Rng {
  private s: number;
  constructor(seed: number) {
    this.s = seed >>> 0 || 123456789;
  }
  next(): number {
    this.s = (this.s + 0x6d2b79f5) | 0;
    let t = Math.imul(this.s ^ (this.s >>> 15), 1 | this.s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.next() * arr.length)];
  }
  shuffle<T>(arr: readonly T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
}

export function hashSeed(code: string): number {
  let h = 2166136261;
  for (let i = 0; i < code.length; i++) {
    h ^= code.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function randomSeedCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = 'AB-';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

const fmt = (n: number, d = 1) => {
  const r = Number(n.toFixed(d));
  return String(r === 0 ? 0 : r).replace('.', ',');
};

type Distractor = { val: number; diag: string };

function packChoices(
  rng: Rng,
  correctVal: number,
  distractors: Distractor[],
  unit: string,
  digits = 1,
): { choices: Choice[]; answer: number } {
  const u = unit ? ` ${unit}` : '';
  const correctStr = fmt(correctVal, digits) + u;
  const seen = new Set<string>([correctStr]);
  const wrongs: Choice[] = [];
  for (const d of distractors) {
    if (!Number.isFinite(d.val)) continue;
    const s = fmt(d.val, digits) + u;
    if (!seen.has(s)) {
      seen.add(s);
      wrongs.push({ text: s, diagnosis: d.diag });
    }
    if (wrongs.length === 3) break;
  }
  for (const m of [0.5, 2, 1.5, 0.25, 3, 1.25]) {
    if (wrongs.length === 3) break;
    const cand = correctVal === 0 ? m * 4 : correctVal * m;
    const s = fmt(cand, digits) + u;
    if (!seen.has(s)) {
      seen.add(s);
      wrongs.push({ text: s, diagnosis: 'Biyolojik stokiyometri veya oran adımında hata yaptın.' });
    }
  }
  const correctChoice: Choice = { text: correctStr, diagnosis: 'Doğru biyolojik akıl yürütme ve hesaplama!' };
  const all = rng.shuffle([correctChoice, ...wrongs.slice(0, 3)]);
  return { choices: all, answer: all.indexOf(correctChoice) };
}

function packTextChoices(
  rng: Rng,
  correctText: string,
  distractors: { text: string; diag: string }[],
): { choices: Choice[]; answer: number } {
  const correctChoice: Choice = { text: correctText, diagnosis: 'Doğru biyolojik akıl yürütme!' };
  const wrongs: Choice[] = distractors.slice(0, 3).map((d) => ({ text: d.text, diagnosis: d.diag }));
  const all = rng.shuffle([correctChoice, ...wrongs]);
  return { choices: all, answer: all.indexOf(correctChoice) };
}

type Generator = {
  id: string;
  unit: string;
  unitTitle: string;
  lessonId: string;
  difficulty: Difficulty;
  build: (rng: Rng) => Omit<GeneratedQuestion, 'id' | 'unit' | 'unitTitle' | 'lessonId' | 'difficulty'>;
};

export const GENERATORS: Generator[] = [
  // ── 1. YAŞAMIN TEMELLERİ VE BİYOMOLEKÜLLER ──────────────────────────────
  {
    id: 'bio-dehyd',
    unit: 'yasamin-temelleri-ve-biyomolekuller',
    unitTitle: 'Yaşamın Temelleri ve Biyomoleküller',
    lessonId: 'yasamin-temelleri-ve-biyomolekuller/02-karbonhidratlar-ve-lipitler',
    difficulty: 1,
    build: (rng) => {
      const n = rng.pick([30, 45, 60, 80, 100]);
      const h2o = n - 1;
      const { choices, answer } = packChoices(
        rng,
        h2o,
        [
          { val: n, diag: '$n$ monomer arasında $n$ değil, $n - 1$ bağ kurulur ve $n - 1$ su çıkar!' },
          { val: n + 1, diag: 'Su sayısı monomer sayısından $1$ eksiktir ($n - 1$).' },
          { val: n - 2, diag: 'Tek doğrusal zincirde $n - 1$ bağ oluşur.' },
        ],
        'H₂O',
        0,
      );
      return {
        tag: 'Dehidrasyon Sentezi & Su Çıkışı',
        prompt: `$n = ${n}$ adet glikoz molekülünün tek bir düz nişasta zinciri oluşturmak üzere dehidrasyon senteziyle birleşmesi sırasında kaç molekül **su ($\\text{H}_2\\text{O}$)** açığa çıkar?`,
        hint: 'Doğrusal bir zincirde $n$ monomer arasında $n - 1$ glikozit bağı kurulur.',
        choices,
        answer,
        steps: [`Açığa çıkan su sayısı $= n - 1 = ${n} - 1 = ${h2o}\\ \\text{H}_2\\text{O}$.`],
        mistakeNote: 'Trigliserit (yağ) sentezinde ise $1\\text{ gliserol} + 3\\text{ yağ asidi} \\to 3\\ \\text{H}_2\\text{O}$ çıkar.',
      };
    },
  },
  {
    id: 'bio-trig',
    unit: 'yasamin-temelleri-ve-biyomolekuller',
    unitTitle: 'Yaşamın Temelleri ve Biyomoleküller',
    lessonId: 'yasamin-temelleri-ve-biyomolekuller/02-karbonhidratlar-ve-lipitler',
    difficulty: 2,
    build: (rng) => {
      const k = rng.pick([4, 6, 10, 15]);
      const h2o = 3 * k;
      const { choices, answer } = packChoices(
        rng,
        h2o,
        [
          { val: k, diag: 'Her trigliseritte $1$ değil, $3$ ester bağı kurulur ($3 \\text{ H}_2\\text{O}$ / trigliserit)!' },
          { val: 4 * k, diag: '1 gliserol + 3 yağ asidi = 4 molekül girer ama $3$ ester bağı oluşur!' },
          { val: 2 * k, diag: 'Gliserol $3$ yağ asidine bağlandığı için $3k$ su çıkar.' },
        ],
        'H₂O',
        0,
      );
      return {
        tag: 'Trigliserit Sentezi Ester Bağı',
        prompt: `$${k}$ adet nötral yağ (trigliserit) molekülünün dehidrasyonla sentezlenmesi sırasında toplam kaç molekül **su ($\\text{H}_2\\text{O}$)** açığa çıkar?`,
        hint: '1 Trigliserit = 1 Gliserol + 3 Yağ Asidi → 3 Ester bağı + 3 H₂O.',
        choices,
        answer,
        steps: [`Toplam su $= 3 \\times ${k} = ${h2o}\\ \\text{H}_2\\text{O}$.`],
        mistakeNote: 'Yağlar polimer değildir; her trigliseritte sabit olarak 3 ester bağı kurulur.',
      };
    },
  },
  {
    id: 'bio-denat',
    unit: 'yasamin-temelleri-ve-biyomolekuller',
    unitTitle: 'Yaşamın Temelleri ve Biyomoleküller',
    lessonId: 'yasamin-temelleri-ve-biyomolekuller/03-proteinler-ve-enzimler',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        '3 boyutlu aktif bölge yapısı geri dönüşümsüz bozulur (denatürasyon); peptit bağları kopmaz',
        [
          { text: 'Enzimin tüm peptit bağları kopup amino asitlere ayrılır (hidroliz)', diag: 'Yüksek ısı denatürasyona yol açar, birincil amino asit dizisini (peptit bağlarını) koparmaz!' },
          { text: 'Sıcaklık 37 °C’ye geri dönünce aktivite eskisi gibi %100 çalışır', diag: '0 °C’de donma geri dönüşümlüdür ama 75 °C’de denatürasyon genellikle geri dönüşümsüzdür!' },
          { text: 'Tepkime hızı sonsuza kadar artmaya devam eder', diag: 'Optimum sıcaklıktan sonra enzim yapısı bozulduğu için hız hızla sıfıra düşer.' },
        ],
      );
      return {
        tag: 'Enzim Denatürasyonu & Sıcaklık',
        diagram: { type: 'bio-enzyme', optT: 37, curT: 75 },
        prompt: `İnsan vücudunda optimum $37^\\circ\\text{C}$’de çalışan bir enzim $75^\\circ\\text{C}$’ye ısıtıldığında moleküler düzeyde ne gerçekleşir?`,
        hint: 'Zayıf hidrojen bağları kopar ama kovalent peptit omurgası sağlam kalır.',
        choices,
        answer,
        steps: ['Yüksek ısı zayıf bağları kırarak 3B aktif bölgeyi bozar (**denatürasyon**); peptit bağları kopmaz.'],
        mistakeNote: '0 °C enzimi yalnızca yavaşlatır (bozmaz); aşırı ısı ise yapısını kalıcı olarak bozar.',
      };
    },
  },

  // ── 2. HÜCRE YAPISI VE ORGANELLER ───────────────────────────────────────
  {
    id: 'cell-endo',
    unit: 'hucre-yapisi-ve-organeller',
    unitTitle: 'Hücre Yapısı ve Organeller',
    lessonId: 'hucre-yapisi-ve-organeller/01-prokaryot-okaryot-ve-endosimbiyoz',
    difficulty: 1,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Çift zarlı olmaları, kendi halkasal DNA’ları ve 70S ribozomları bulunması',
        [
          { text: 'Tek zarlı olmaları ve çekirdeğe bağlı bulunmaları', diag: 'Mitokondri ve kloroplast ÇİFT zarlıdır ve kendi DNA’larıyla bölünebilirler!' },
          { text: 'Selüloz hücre duvarına sahip olmaları', diag: 'Selüloz duvar bitki hücresinin dışındadır, mitokondride bulunmaz.' },
          { text: 'Hiç protein sentezleyememeleri', diag: 'Kendi 70S ribozomlarıyla kendi proteinlerinin bir kısmını sentezleyebilirler.' },
        ],
      );
      return {
        tag: 'Endosimbiyoz Teorisi Kanıtları',
        diagram: { type: 'bio-cell', kind: 'Bitki' },
        prompt: `Mitokondri ve kloroplastın evrimsel süreçte ökaryot ata hücre içine alınmış eski prokaryotlar olduğunu savunan **Endosimbiyoz Teorisi’nin** temel kanıtı hangisidir?`,
        hint: 'Bakterilere özgü 3 özelliği (zar sayısı, DNA şekli, ribozom tipi) hatırla.',
        choices,
        answer,
        steps: ['Çift zar + halkasal DNA + bakteriyel 70S ribozom = Endosimbiyoz kanıtı.'],
        mistakeNote: 'Mitokondri tüm ökaryotlarda, kloroplast ise fotosentetik ökaryotlarda bulunur.',
      };
    },
  },
  {
    id: 'cell-sec',
    unit: 'hucre-yapisi-ve-organeller',
    unitTitle: 'Hücre Yapısı ve Organeller',
    lessonId: 'hucre-yapisi-ve-organeller/02-cekirdek-er-golgi-ve-lizozom',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Granüllü ER → Taşıma Keseciği → Golgi Aygıtı → Salgı Keseciği → Hücre Zarı (Ekzositoz)',
        [
          { text: 'Golgi → Düz ER → Mitokondri → Hücre Zarı', diag: 'Protein sentezi önce granüllü ER ribozomlarında başlar, sonra Golgi’ye gider!' },
          { text: 'Lizozom → Ribozom → Çekirdek → Ekzositoz', diag: 'Lizozom sindirim organelidir, salgı proteinlerini paketlemez.' },
          { text: 'Kloroplast → Koful → Granüllü ER → Zar', diag: 'Salgı yolu Endomembran sisteminde ER → Golgi → Zar sırasıyla işler.' },
        ],
      );
      return {
        tag: 'Endomembran Protein Salgı Yolu',
        prompt: `Pankreas hücrelerinde üretilen **insülin hormonunun** sentezlenip kana salgılanıncaya kadar izlediği doğru organel sırası hangisidir?`,
        hint: 'Üretim (Granüllü ER) → Etiketleme/Paketleme (Golgi) → Dışa atım (Ekzositoz).',
        choices,
        answer,
        steps: ['Granüllü ER → Taşıma Keseciği → Golgi → Salgı Keseciği → Ekzositoz.'],
        mistakeNote: 'Hücre içi kullanılacak proteinler serbest ribozomlarda, salgılanacak proteinler granüllü ER’de üretilir.',
      };
    },
  },
  {
    id: 'cell-prok',
    unit: 'hucre-yapisi-ve-organeller',
    unitTitle: 'Hücre Yapısı ve Organeller',
    lessonId: 'hucre-yapisi-ve-organeller/01-prokaryot-okaryot-ve-endosimbiyoz',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Hücre zarı, sitoplazma, DNA/RNA ve zarsız ribozomlar',
        [
          { text: 'Çekirdek zarı ve mitokondri', diag: 'Prokaryotlarda (bakteri ve arkeler) zarla çevrili hiçbir organel veya çekirdek yoktur!' },
          { text: 'Golgi aygıtı ve endoplazmik retikulum', diag: 'İç zar (endomembran) sistemi yalnızca ökaryotlara özgüdür.' },
          { text: 'Sentrozom ve lizozom', diag: 'Bu yapılar prokaryot hücrelerde bulunmaz.' },
        ],
      );
      return {
        tag: 'Prokaryot vs. Ökaryot Ortak Yapılar',
        diagram: { type: 'bio-cell', kind: 'Prokaryot' },
        prompt: `Yeryüzündeki **tüm prokaryot ve ökaryot** canlı hücrelerde istisnasız ortak olarak bulunan temel yapılar hangileridir?`,
        hint: 'Zarla çevrili organelleri ele; tüm canlıların protein sentezlemek için neye ihtiyacı vardır?',
        choices,
        answer,
        steps: ['Hücre zarı, sitoplazma, genetik materyal (DNA/RNA) ve ribozom tüm hücrelerde ortaktır.'],
        mistakeNote: 'Prokaryotlarda zarlı organel yoktur ama ribozom (zarsız) mutlaka vardır.',
      };
    },
  },

  // ── 3. HÜCRE ZARI VE MADDE TAŞINIMI ─────────────────────────────────────
  {
    id: 'mem-osmosis',
    unit: 'hucre-zari-ve-madde-tasinimi',
    unitTitle: 'Hücre Zarı ve Madde Taşınımı',
    lessonId: 'hucre-zari-ve-madde-tasinimi/02-pasif-tasima-ve-ozmoz',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { cell: 0.9, env: 5.0, ans: 'Hipertonik ortam → Su hücre dışına çıkar, hücre büzülür (plazmoliz)', w1: 'Hipotonik ortam → Su içeri girer ve şişer', w2: 'İzotonik ortam → Net su akışı olmaz', w3: 'Hemoliz olur' },
        { cell: 0.9, env: 0.1, ans: 'Hipotonik ortam → Su hücre içine girer (alyuvar şişip hemoliz olabilir)', w1: 'Hipertonik ortam → Su dışarı çıkar', w2: 'İzotonik ortam → Değişmez', w3: 'Plazmoliz olur' },
      ]);
      const { choices, answer } = packTextChoices(rng, cfg.ans, [
        { text: cfg.w1, diag: 'Su her zaman çözünenin AZ olduğu (suyun çok olduğu) taraftan çözünenin ÇOK olduğu tarafa akar!' },
        { text: cfg.w2, diag: 'İç ve dış tuz yüzdeleri farklı olduğu için ortam izotonik değildir.' },
        { text: cfg.w3, diag: 'Su akış yönünü (düşük tuz → yüksek tuz) tekrar kontrol et.' },
      ]);
      return {
        tag: 'Ozmoz & Tonisite Yönü',
        diagram: { type: 'bio-osmosis', cellPct: cfg.cell, envPct: cfg.env },
        prompt: `Hücre içi tuz derişimi $\\%${fmt(cfg.cell, 1)}$ olan bir alyuvar hücresi, $\\%${fmt(cfg.env, 1)}$ tuz içeren çözeltiye bırakılıyor. Ne gözlenir?`,
        hint: 'Su daima çözünenin (tuzun) daha yoğun olduğu tarafa doğru ozmozla geçer.',
        choices,
        answer,
        steps: [`Dış ortam $\\%${fmt(cfg.env, 1)}$ vs. hücre içi $\\%${fmt(cfg.cell, 1)}$ → **${cfg.ans}**.`],
        mistakeNote: 'Pratik kural: "Tuz suyu çeker" — su daima daha tuzlu tarafa akar.',
      };
    },
  },
  {
    id: 'mem-nak',
    unit: 'hucre-zari-ve-madde-tasinimi',
    unitTitle: 'Hücre Zarı ve Madde Taşınımı',
    lessonId: 'hucre-zari-ve-madde-tasinimi/03-aktif-tasima-endositoz-ve-ekzositoz',
    difficulty: 2,
    build: (rng) => {
      const cycles = rng.pick([4, 5, 8, 10]);
      const na = 3 * cycles;
      const { choices, answer } = packChoices(
        rng,
        na,
        [
          { val: 2 * cycles, diag: 'Bu içeri alınan $\\text{K}^+$ sayısıdır ($2$/ATP); dışarı atılan $\\text{Na}^+$ her ATP’de $3$’tür!' },
          { val: cycles, diag: 'Her $1\\ \\text{ATP}$ ile $1$ değil, $3$ adet $\\text{Na}^+$ dışarı pompalanır!' },
          { val: 5 * cycles, diag: 'Toplam iyon sayısını ($3+2=5$) buldun; soru yalnızca $\\text{Na}^+$ soruyor.' },
        ],
        'Na⁺',
        0,
      );
      return {
        tag: 'Na⁺/K⁺-ATPaz Aktif Pompası',
        prompt: `Bir sinir hücresindeki $\\text{Na}^+/\\text{K}^+$ pompası toplam **$${cycles}$ adet ATP** hidroliz ettiğinde hücre dışına kaç adet **$\\text{Na}^+$ iyonu** pompalamış olur?`,
        hint: 'Her 1 ATP döngüsünde: 3 Na⁺ dışarı, 2 K⁺ içeri!',
        choices,
        answer,
        steps: [`Dışarı pompalanan $\\text{Na}^+ = 3 \\times ${cycles} = ${na}$ iyon ($2 \\times ${cycles} = ${2 * cycles}\\ \\text{K}^+$ içeri alınır).`],
        mistakeNote: 'Na⁺/K⁺ pompası her döngüde dışarı net $+1$ yük göndererek zar potansiyelini negatif tutar.',
      };
    },
  },
  {
    id: 'mem-chol',
    unit: 'hucre-zari-ve-madde-tasinimi',
    unitTitle: 'Hücre Zarı ve Madde Taşınımı',
    lessonId: 'hucre-zari-ve-madde-tasinimi/01-akici-mozaik-zar-modeli',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Akışkanlık tamponudur: sıcakken aşırı akışkanlığı azaltır, soğukken donup katılaşmayı önler',
        [
          { text: 'Zarı tamamen sertleştirip madde geçişini durdurur', diag: 'Kolesterol çift yönlü tampon gibi davranır; soğukta fosfolipit kuyruklarının sıkışıp donmasını ENGELLEYEREK akışkanlığı korur!' },
          { text: 'Sadece bitki hücrelerinin zarında bulunur', diag: 'Kolesterol hayvan hücre zarlarında bulunur (bitkilerde fitosteroller vardır).' },
          { text: 'ATP sentezleyen bir enzimdir', diag: 'Kolesterol yapısal bir steroid lipittir, enzim değildir.' },
        ],
      );
      return {
        tag: 'Hayvan Hücre Zarında Kolesterolün Rolü',
        prompt: `Hayvan hücrelerinin fosfolipit çift katmanında yer alan **kolesterol** moleküllerinin temel görevi nedir?`,
        hint: 'Sıcaklık değişimlerine karşı zarın ne erimesine ne donmasına izin verir.',
        choices,
        answer,
        steps: ['Kolesterol, hayvan hücre zarında çift yönlü **akışkanlık tamponu** görevi görür.'],
        mistakeNote: 'Doymamış yağ asidi kuyruklarındaki kıvrımlar da zar akışkanlığını artırır.',
      };
    },
  },

  // ── 4. HÜCRESEL SOLUNUM VE FERMANTASYON ─────────────────────────────────
  {
    id: 'resp-atp',
    unit: 'hucresel-solunum-ve-fermantasyon',
    unitTitle: 'Hücresel Solunum ve Fermantasyon',
    lessonId: 'hucresel-solunum-ve-fermantasyon/03-ets-kemiozmoz-ve-fermantasyon',
    difficulty: 1,
    build: (rng) => {
      const g = rng.pick([2, 3, 4, 5]);
      const aerobic = rng.pick([true, false]);
      const atp = aerobic ? g * 32 : g * 2;
      const { choices, answer } = packChoices(
        rng,
        atp,
        [
          { val: aerobic ? g * 2 : g * 32, diag: aerobic ? 'Fermantasyon verimini (2 ATP/glikoz) kullandın; oksijenli solunum ~32 ATP verir!' : 'Oksijenli solunum verimini kullandın; fermantasyonda net yalnızca 2 ATP/glikoz üretilir!' },
          { val: aerobic ? g * 4 : g * 4, diag: 'Glikolizde brüt 4 ATP üretilir ama 2 ATP harcandığı için net 2 ATP kalır!' },
          { val: g * 6, diag: '6 sayısı çıkan CO₂ katsayısıdır, ATP değil.' },
        ],
        'ATP',
        0,
      );
      return {
        tag: aerobic ? 'Oksijenli Solunum ATP Verimi' : 'Fermantasyon Net ATP Verimi',
        diagram: { type: 'bio-atp', gluc: g, aerobic },
        prompt: `$${g}$ molekül glikozun **${aerobic ? 'oksijenli solunumla (glikoliz + Krebs + ETS)' : 'laktik asit fermantasyonuyla'}** yıkılması sonucu net yaklaşık kaç **ATP** üretilir?`,
        hint: aerobic ? '1 Glikoz → ~32 net ATP (oksijenli solunum).' : '1 Glikoz → 2 net ATP (fermantasyon).',
        choices,
        answer,
        steps: [`$${g} \\times ${aerobic ? '32' : '2'} = ${atp}$ net ATP.`],
        mistakeNote: 'Oksijenli solunum, glikozu tamamen $\\text{CO}_2$ ve $\\text{H}_2\\text{O}$’ya parçaladığı için fermantasyondan ~16 kat daha verimlidir.',
      };
    },
  },
  {
    id: 'resp-krebs',
    unit: 'hucresel-solunum-ve-fermantasyon',
    unitTitle: 'Hücresel Solunum ve Fermantasyon',
    lessonId: 'hucresel-solunum-ve-fermantasyon/02-krebs-dongusu',
    difficulty: 2,
    build: (rng) => {
      const g = rng.pick([1, 2, 3]);
      const co2 = 6 * g;
      const { choices, answer } = packChoices(
        rng,
        co2,
        [
          { val: 2 * g, diag: 'Yalnızca pirüvat oksidasyonunda çıkan $2\\ \\text{CO}_2$’yi saydın; Krebs’te $4\\ \\text{CO}_2$ daha çıkar!' },
          { val: 4 * g, diag: 'Yalnızca Krebs’te çıkan $4\\ \\text{CO}_2$’yi saydın; pirüvat oksidasyonundaki $2\\ \\text{CO}_2$’yi ekle!' },
          { val: 3 * g, diag: '1 glikoz 6 karbonludur; tam yıkımda 6 CO₂ çıkar!' },
        ],
        'CO₂',
        0,
      );
      return {
        tag: 'Oksijenli Solunum Karbon Bilançosu',
        prompt: `$${g}$ molekül glikozun ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) oksijenli solunumla tamamen parçalanması sonucunda toplam kaç molekül **$\\text{CO}_2$** açığa çıkar?`,
        hint: 'Karbon korunumu: 1 Glikoz (6C) → 2 CO₂ (pirüvat oks.) + 4 CO₂ (Krebs) = 6 CO₂.',
        choices,
        answer,
        steps: [`Toplam $\\text{CO}_2 = 6 \\times ${g} = ${co2}$ molekül.`],
        mistakeNote: 'Glikolizde hiç $\\text{CO}_2$ çıkmaz; tüm $\\text{CO}_2$ mitokondri matriksinde açığa çıkar.',
      };
    },
  },
  {
    id: 'resp-o2',
    unit: 'hucresel-solunum-ve-fermantasyon',
    unitTitle: 'Hücresel Solunum ve Fermantasyon',
    lessonId: 'hucresel-solunum-ve-fermantasyon/03-ets-kemiozmoz-ve-fermantasyon',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'ETS sonunda düşük enerjili elektronları ve H⁺ iyonlarını alıp su (H₂O) oluşturmak',
        [
          { text: 'Glikolizde glikozu doğrudan ikiye bölmek', diag: 'Glikoliz oksijensiz gerçekleşir; oksijen yalnızca ETS sonunda rol alır!' },
          { text: 'Krebs döngüsünde CO₂’nin oksijen atomlarını sağlamak', diag: 'Çıkan CO₂’nin oksijenleri glikoz ve sudan gelir; soluduğumuz O₂ suya dönüşür!' },
          { text: 'ATP sentazı doğrudan döndürmek', diag: 'ATP sentazı döndüren şey H⁺ proton gradyanıdır (kemiozmoz).' },
        ],
      );
      return {
        tag: 'ETS Son Elektron Alıcısı: Oksijen',
        prompt: `Hücresel solunumda soluduğumuz **oksijenin ($\\text{O}_2$)** mitokondrideki doğrudan ve vazgeçilmez görevi nedir?`,
        hint: 'Oksijen olmasa ETS tıkanır, NADH birikir ve Krebs durur.',
        choices,
        answer,
        steps: ['$\\text{O}_2$, ETS sonunda elektronları ve $\\text{H}^+$ iyonlarını kabul ederek $\\text{H}_2\\text{O}$ oluşturur.'],
        mistakeNote: 'Siyanür ETS’nin son kompleksini tıkadığı için oksijen olsa bile elektronlar aktarılamaz ve ATP durur.',
      };
    },
  },

  // ── 5. FOTOSENTEZ VE KEMOSENTEZ ─────────────────────────────────────────
  {
    id: 'photo-calvin',
    unit: 'fotosentez-ve-kemosentez',
    unitTitle: 'Fotosentez ve Kemosentez',
    lessonId: 'fotosentez-ve-kemosentez/02-calvin-dongusu',
    difficulty: 1,
    build: (rng) => {
      const g = rng.pick([1, 2, 3]);
      const atp = 18 * g;
      const { choices, answer } = packChoices(
        rng,
        atp,
        [
          { val: 12 * g, diag: '$12$ sayısı harcanan **NADPH** miktarıdır; harcanan **ATP** sayısı $18$/glikozdur!' },
          { val: 6 * g, diag: '$6$ sayısı tutulan $\\text{CO}_2$ miktarıdır!' },
          { val: 32 * g, diag: '$32$ ATP hücresel solunum verimidir, Calvin döngüsü maliyeti $18\\ \\text{ATP}$’dir.' },
        ],
        'ATP',
        0,
      );
      return {
        tag: 'Calvin Döngüsü ATP Maliyeti',
        diagram: { type: 'bio-photo', co2: 6 * g },
        prompt: `Calvin döngüsünde **$${g}$ molekül glikoz** ($${6 * g}\\ \\text{CO}_2$) sentezlemek için toplam kaç molekül **ATP** harcanır?`,
        hint: '1 Glikoz için: 6 CO₂ + 18 ATP + 12 NADPH.',
        choices,
        answer,
        steps: [`Harcanan ATP $= 18 \\times ${g} = ${atp}\\ \\text{ATP}$ (ve $12 \\times ${g} = ${12 * g}\\ \\text{NADPH}$).`],
        mistakeNote: 'Calvin döngüsü ışıktan bağımsız adını taşısa da ışıktan gelen ATP ve NADPH bitince karanlıkta hızla durur.',
      };
    },
  },
  {
    id: 'photo-green',
    unit: 'fotosentez-ve-kemosentez',
    unitTitle: 'Fotosentez ve Kemosentez',
    lessonId: 'fotosentez-ve-kemosentez/01-klorofil-ve-isiga-bagimli-tepkimeler',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Mor–mavi ve kırmızı ışığı yüksek oranda soğurur; yeşil ışığı en az soğurup yansıttığı için fotosentez yeşilde en yavaştır',
        [
          { text: 'Yapraklar yeşil olduğu için fotosentez en hızlı yeşil ışıkta gerçekleşir', diag: 'Tam tersi! Yeşil görünmesinin sebebi yeşil ışığı soğuramayıp yansıtmasıdır!' },
          { text: 'Tüm dalga boylarında fotosentez hızı birebir eşittir', diag: 'Engelmann deneyi mor–mavi ve kırmızıda en yüksek, yeşilde en düşük hızı kanıtladı!' },
          { text: 'Klorofil yalnızca kızılötesi ışığı soğurur', diag: 'Klorofil görünür ışıkta (400–700 nm) özellikle 430–450 nm ve 660–680 nm piklerinde çalışır.' },
        ],
      );
      return {
        tag: 'Klorofil Soğurma & Engelmann Spektrumu',
        prompt: `Bitki yapraklarının gözümüze **yeşil** görünmesi ile fotosentez hızının dalga boyuna bağlılığı arasındaki doğru ilişki hangisidir?`,
        hint: 'Bir pigment soğuramadığı ışığı yansıtır!',
        choices,
        answer,
        steps: ['Klorofil mor–mavi ve kırmızıyı soğurur, yeşili yansıtır → fotosentez yeşilde en düşüktür.'],
        mistakeNote: 'Engelmann (1883) ipliksi alg ve oksijen seven bakterilerle bu gerçeği görsel olarak kanıtladı.',
      };
    },
  },
  {
    id: 'photo-chemo',
    unit: 'fotosentez-ve-kemosentez',
    unitTitle: 'Fotosentez ve Kemosentez',
    lessonId: 'fotosentez-ve-kemosentez/03-c3-c4-cam-bitkileri-ve-kemosentez',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Kemosentezde ışık ve klorofil kullanılmaz; enerji inorganik maddelerin (H₂S, NH₃, Fe²⁺) oksidasyonundan sağlanır',
        [
          { text: 'Kemosentezde CO₂ kullanılmaz ve besin üretilmez', diag: 'Kemosentez de ototrof bir süreçtir; CO₂ özümlemesiyle organik besin üretir!' },
          { text: 'Kemosentez yalnızca yeşil bitkilerin kloroplastında gerçekleşir', diag: 'Kemosentez yalnızca belirli prokaryotlarda (bakteri ve arkeler) görülür!' },
          { text: 'Kemosentez gece durur', diag: 'Işığa bağımlı olmadığı için gece–gündüz kesintisiz (derin okyanus bacalarında bile) sürer!' },
        ],
      );
      return {
        tag: 'Fotosentez vs. Kemosentez Farkı',
        prompt: `Derin okyanus hidrotermal bacalarında yaşayan bakterilerin gerçekleştirdiği **kemosentezi** fotosentezden ayıran temel fark nedir?`,
        hint: 'Enerji kaynağı güneş ışığı değil, kimyasal oksidasyondur.',
        choices,
        answer,
        steps: ['Kemosentezde klorofil ve ışık yoktur; enerji inorganik oksidasyondan elde edilir.'],
        mistakeNote: 'Kemosentezde açığa çıkan oksijen atmosfere verilmez, kendi oksidasyon tepkimelerinde tüketilir.',
      };
    },
  },

  // ── 6. HÜCRE DÖNGÜSÜ, MİTOZ VE MAYOZ ────────────────────────────────────
  {
    id: 'div-mitosis-count',
    unit: 'hucre-dongusu-mitoz-ve-mayoz',
    unitTitle: 'Hücre Döngüsü, Mitoz ve Mayoz',
    lessonId: 'hucre-dongusu-mitoz-ve-mayoz/02-mitoz-bolunme-ve-eseysiz-ureme',
    difficulty: 1,
    build: (rng) => {
      const n2 = rng.pick([16, 24, 32, 46]);
      const ans = 2 * n2;
      const { choices, answer } = packChoices(
        rng,
        ans,
        [
          { val: n2, diag: 'Metafazdaki kromozom sayısını verdin; Anafazda kardeş kromatitler ayrılıp her biri ayrı kromozom sayılır ($2\\times$)!' },
          { val: n2 / 2, diag: 'Yarıya bölme mayozda ($n$) olur; mitoz Anafazında kromozom sayısı geçici olarak iki katına çıkar!' },
          { val: 4 * n2, diag: 'İki katına çıkar ($2 \\times 2n$), dört katına değil!' },
        ],
        'kromozom',
        0,
      );
      return {
        tag: 'Mitoz Anafaz Kromozom Sayısı',
        diagram: { type: 'bio-mitosis', n2, phase: 'Anafaz' },
        prompt: `Diploit kromozom sayısı **$2n = ${n2}$** olan bir vücut hücresinin **mitoz Anafaz** evresinde geçici olarak toplam kaç kromozom bulunur?`,
        hint: 'Anafazda sentromerler bölünür ve her kardeş kromatit artık bağımsız bir kromozom sayılır.',
        choices,
        answer,
        steps: [`Anafazda kromozom sayısı geçici olarak $2 \\times ${n2} = ${ans}$ olur; sitokinezle her yavru hücre tekrar $${n2}$ kromozom alır.`],
        mistakeNote: 'Mitoz sonunda kromozom sayısı değişmez ($2n \\to 2n$), yalnızca Anafazda geçici olarak $4n$ görünür.',
      };
    },
  },
  {
    id: 'div-meiosis-gamete',
    unit: 'hucre-dongusu-mitoz-ve-mayoz',
    unitTitle: 'Hücre Döngüsü, Mitoz ve Mayoz',
    lessonId: 'hucre-dongusu-mitoz-ve-mayoz/03-mayoz-krossing-over-ve-cesitlilik',
    difficulty: 2,
    build: (rng) => {
      const n = rng.pick([4, 6, 8, 12]);
      const { choices, answer } = packChoices(
        rng,
        n,
        [
          { val: 2 * n, diag: 'Bu diploit ($2n$) ana hücrenin kromozom sayısıdır; mayoz kromozom sayısını yarıya indirir ($n$)!' },
          { val: 4 * n, diag: '4 katı değil, yarısı ($n$) olmalıdır!' },
          { val: n / 2, diag: 'Mayoz kromozom sayısını yalnızca bir kez (Mayoz I’de) yarıya indirir: $2n \\to n$.' },
        ],
        'kromozom',
        0,
      );
      return {
        tag: 'Mayoz & Haploit Gamet Kromozom Sayısı',
        prompt: `Eşey ana hücresinde **$2n = ${2 * n}$** kromozom bulunan bir canlıda, mayoz bölünme sonucu oluşan her bir **gamette** kaç kromozom bulunur?`,
        hint: 'Mayoz I’de homolog kromozomlar ayrıldığı için kromozom sayısı $2n \\to n$ şeklinde yarıya iner.',
        choices,
        answer,
        steps: [`$n = \\frac{2n}{2} = \\frac{${2 * n}}{2} = ${n}$ kromozom.`],
        mistakeNote: 'Mayoz II kromozom sayısını bir daha yarıya indirmez; yalnızca kardeş kromatitleri ayırır.',
      };
    },
  },
  {
    id: 'div-p53',
    unit: 'hucre-dongusu-mitoz-ve-mayoz',
    unitTitle: 'Hücre Döngüsü, Mitoz ve Mayoz',
    lessonId: 'hucre-dongusu-mitoz-ve-mayoz/01-hucre-dongusu-ve-kanser-biyolojisi',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'DNA hasarı algılandığında hücre döngüsünü G₁ kontrol noktasında durdurur, onarım başarısızsa apoptozu (programlı ölüm) başlatır',
        [
          { text: 'Hücre bölünmesini sürekli hızlandırarak tümör oluşumunu tetikler', diag: 'p53 bir proto-onkogen değil, TÜMÖR BASKILAYICI gendir ("genomun bekçisi")!' },
          { text: 'İğ ipliklerini oluşturarak kromozomları kutuplara çeker', diag: 'İğ iplikleri mikrotübüllerden oluşur; p53 bir transkripsiyon faktörüdür.' },
          { text: 'Sadece mayozda krossing-overi yönetir', diag: 'p53 tüm somatik hücre döngülerinde DNA bütünlüğünü denetler.' },
        ],
      );
      return {
        tag: 'Tümör Baskılayıcı Gen: p53',
        prompt: `"Genomun bekçisi" olarak bilinen **p53** proteininin sağlıklı bir hücredeki temel görevi nedir?`,
        hint: 'İnsan kanserlerinin yarısından fazlasında p53 geni mutasyona uğramıştır.',
        choices,
        answer,
        steps: ['p53 DNA hasarında $G_1$ kontrol noktasını durdurur; onarım mümkün değilse apoptozu tetikler.'],
        mistakeNote: 'p53 bozulduğunda hasarlı DNA’lı hücreler bölünmeye devam ederek kansere yol açar.',
      };
    },
  },

  // ── 7. MENDEL GENETİĞİ VE KALITIM ───────────────────────────────────────
  {
    id: 'gen-punnett',
    unit: 'mendel-genetigi-ve-kalitim',
    unitTitle: 'Mendel Genetiği ve Kalıtım',
    lessonId: 'mendel-genetigi-ve-kalitim/01-mendel-yasalari-ve-punnett-karesi',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { p1: 'Aa', p2: 'Aa', ask: 'çekinik fenotipli (aa)', pct: 25, w1: 50, w2: 75, w3: 0 },
        { p1: 'Aa', p2: 'Aa', ask: 'baskın fenotipli (AA veya Aa)', pct: 75, w1: 50, w2: 25, w3: 100 },
        { p1: 'Aa', p2: 'aa', ask: 'çekinik fenotipli (aa)', pct: 50, w1: 25, w2: 75, w3: 100 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.pct,
        [
          { val: cfg.w1, diag: 'Punnett karesindeki 4 kutucuğu ($2\\times 2$) tek tek yazıp istenen genotipleri say!' },
          { val: cfg.w2, diag: 'Baskın ve çekinik oranlarını ters aldın!' },
          { val: cfg.w3, diag: 'Her iki ebeveynden gelen gamet olasılıklarını tekrar çarp.' },
        ],
        '%',
        0,
      );
      return {
        tag: 'Monohibrit Punnett Olasılığı',
        diagram: { type: 'bio-punnett', p1: cfg.p1, p2: cfg.p2 },
        prompt: `Genotipleri **$${cfg.p1} \\times ${cfg.p2}$** olan iki bireyin çaprazlanmasından doğacak bir yavrunun **${cfg.ask}** olma olasılığı yüzde kaçtır?`,
        hint: '2×2 Punnett karesinde her kutucuk %25 (1/4) olasılık taşır.',
        choices,
        answer,
        steps: [`$${cfg.p1} \\times ${cfg.p2}$ çaprazlamasında istenen olasılık **$\\%${cfg.pct}$**’tir.`],
        mistakeNote: 'Her doğum bağımsız bir olaydır; önceki çocukların genotipi sonraki olasılığı değiştirmez.',
      };
    },
  },
  {
    id: 'gen-abo',
    unit: 'mendel-genetigi-ve-kalitim',
    unitTitle: 'Mendel Genetiği ve Kalıtım',
    lessonId: 'mendel-genetigi-ve-kalitim/02-es-baskinlik-cok-alellilik-ve-kan-gruplari',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Eş baskınlık (kodominantlık): Iᴬ ve Iᴮ alellerinin her ikisi de alyuvar zarında kendi antijenini üretir',
        [
          { text: 'Eksik baskınlık: A ve B karışıp ara bir C antijeni oluşturur', diag: 'Eksik baskınlıkta ara fenotip (pembe çiçek) çıkar; AB kan grubunda hem A hem B antijeni BİRLİKTE ifade edilir!' },
          { text: 'Çekinik kalıtım: AB grubu sadece mutasyonla oluşur', diag: 'Iᴬ ve Iᴮ, i (0) aleline baskın, birbirine ise eş baskındır.' },
          { text: 'X’e bağlı kalıtım: Sadece erkeklerde görülür', diag: 'ABO kan grubu geni otozomal (9. kromozom) üzerinde taşınır.' },
        ],
      );
      return {
        tag: 'ABO Kan Grupları & Eş Baskınlık',
        prompt: `Genotipi **$I^A I^B$** olan bir bireyin **AB kan grubuna** sahip olması hangi genetik kalıtım ilkesinin klasik örneğidir?`,
        hint: 'Alyuvar zarında hem A hem B antijeni eksiksiz şekilde birlikte bulunur.',
        choices,
        answer,
        steps: ['$I^A$ ve $I^B$ alelleri birbirine karşı **eş baskındır (kodominant)**; ikisi birden fenotipte görünür.'],
        mistakeNote: 'AB kan grubunun plazmasında anti-A ve anti-B antikoru bulunmaz.',
      };
    },
  },
  {
    id: 'gen-xlinked',
    unit: 'mendel-genetigi-ve-kalitim',
    unitTitle: 'Mendel Genetiği ve Kalıtım',
    lessonId: 'mendel-genetigi-ve-kalitim/03-eseye-bagli-kalitim-ve-soyagaci',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packChoices(
        rng,
        50,
        [
          { val: 25, diag: '%25 tüm çocuklar içindeki "renk körü erkek" oranıdır; soru ERKEK çocuklar arasındaki olasılığı soruyor!' },
          { val: 0, diag: 'Taşıyıcı anne ($X^R X^r$) %50 olasılıkla $X^r$ alelini oğluna verir!' },
          { val: 100, diag: 'Anne homozigot hasta ($X^r X^r$) değil, taşıyıcıdır ($X^R X^r$).' },
        ],
        '%',
        0,
      );
      return {
        tag: 'X’e Bağlı Çekinik Kalıtım (Renk Körlüğü)',
        prompt: `Kırmızı–yeşil renk körlüğü bakımından **taşıyıcı bir anne ($X^R X^r$)** ile **sağlıklı bir babanın ($X^R Y$)** doğacak **erkek çocuklarının** renk körü olma olasılığı yüzde kaçtır?`,
        hint: 'Erkek çocuk Y’yi babadan, tek X’ini anneden ($X^R$ veya $X^r$) alır.',
        choices,
        answer,
        steps: ['Erkek çocukların genotipleri: $X^R Y$ (%50 sağlıklı) ve $X^r Y$ (**%50 renk körü**).'],
        mistakeNote: 'Erkeklerde tek X kromozomu bulunduğu için X’e bağlı çekinik hastalıklar erkeklerde çok daha sık görülür.',
      };
    },
  },

  // ── 8. DNA REPLİKASYONU VE KROMOZOMLAR ──────────────────────────────────
  {
    id: 'dna-chargaff',
    unit: 'dna-replikasyonu-ve-kromozomlar',
    unitTitle: 'DNA Replikasyonu ve Kromozomlar',
    lessonId: 'dna-replikasyonu-ve-kromozomlar/01-dna-cift-sarmali-ve-nukleik-asitler',
    difficulty: 1,
    build: (rng) => {
      const a = rng.pick([18, 22, 28, 32]);
      const g = 50 - a;
      const { choices, answer } = packChoices(
        rng,
        g,
        [
          { val: a, diag: 'Bu Timin ($T = A$) oranıdır! Soru Guanin ($G$) oranını soruyor.' },
          { val: 100 - 2 * a, diag: 'Bu $G + C$ toplamıdır; yalnızca Guanin için ikiye böl ($G = C$)!' },
          { val: 100 - a, diag: 'Toplam %100 içinde $A$ ile $T$ eşit olduğu için önce $2A$’yı çıkarıp ikiye bölmelisin!' },
        ],
        '%',
        0,
      );
      return {
        tag: 'Chargaff Kuralı (Baz Yüzdeleri)',
        diagram: { type: 'bio-dna', aPct: a },
        prompt: `Çift sarmallı bir DNA molekülünde **Adenin (A)** bazlarının oranı **$\\%${a}$** ise **Guanin (G)** bazlarının oranı yüzde kaçtır?`,
        hint: 'Çift sarmalda $A = T$, $G = C$ ve $A + G = 50\\%$.',
        choices,
        answer,
        steps: [`$A + G = 50\\% \\implies G = 50 - ${a} = ${g}\\%$.`],
        mistakeNote: 'Yüksek G≡C oranı (3 hidrojen bağı) DNA’nın erime sıcaklığını ($T_m$) yükseltir.',
      };
    },
  },
  {
    id: 'dna-hbonds',
    unit: 'dna-replikasyonu-ve-kromozomlar',
    unitTitle: 'DNA Replikasyonu ve Kromozomlar',
    lessonId: 'dna-replikasyonu-ve-kromozomlar/01-dna-cift-sarmali-ve-nukleik-asitler',
    difficulty: 2,
    build: (rng) => {
      const at = rng.pick([100, 150, 200]);
      const gc = rng.pick([100, 200, 300]);
      const h = 2 * at + 3 * gc;
      const { choices, answer } = packChoices(
        rng,
        h,
        [
          { val: 3 * at + 2 * gc, diag: 'Hidrojen bağı sayılarını ters aldın: $A=T$ arasında $2$, $G\\equiv C$ arasında $3$ hidrojen bağı vardır!' },
          { val: 2 * (at + gc), diag: '$G\\equiv C$ çiftlerinde $2$ değil, $3$ hidrojen bağı bulunur!' },
          { val: at + gc, diag: 'Bu yalnızca toplam baz çifti sayısıdır; $2(A\\text{–}T) + 3(G\\text{–}C)$ hesapla.' },
        ],
        'H-bağı',
        0,
      );
      return {
        tag: 'DNA Hidrojen Bağı Hesabı',
        prompt: `Çift sarmallı bir DNA parçasında **$${at}$ adet A=T çifti** ve **$${gc}$ adet G≡C çifti** bulunmaktadır. Bu DNA’daki toplam zayıf **hidrojen bağı** sayısı kaçtır?`,
        hint: 'Her A=T çiftinde 2, her G≡C çiftinde 3 hidrojen bağı vardır.',
        choices,
        answer,
        steps: [`$\\text{H-bağı} = 2(${at}) + 3(${gc}) = ${2 * at} + ${3 * gc} = ${h}$.`],
        mistakeNote: 'Baz çifti sayısı $N = \\text{AT} + \\text{GC}$, toplam nükleotit sayısı ise $2N$’dir.',
      };
    },
  },
  {
    id: 'dna-frameshift',
    unit: 'dna-replikasyonu-ve-kromozomlar',
    unitTitle: 'DNA Replikasyonu ve Kromozomlar',
    lessonId: 'dna-replikasyonu-ve-kromozomlar/03-telomerler-ve-mutasyonlar',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Çerçeve kayması (frameshift) mutasyonu: ekleme noktasından sonraki tüm üçlü kodon okuma çerçevesi bozulur',
        [
          { text: 'Sessiz mutasyon: protein dizisi hiç değişmez', diag: 'Sessiz mutasyon yalnızca tek bir baz değişimiyle aynı amino asidin kodlanmasıdır!' },
          { text: 'Sadece tek bir amino asit değişir, geri kalanı normal kalır', diag: 'Bu tek baz değişimi (yanlış anlamlı mutasyon) etkisidir; +1 baz eklenmesi tüm çerçeveyi kaydırır!' },
          { text: 'DNA replikasyonu tamamen durur', diag: 'Replikasyon devam eder ama üretilen protein genellikle işlevsizleşir veya erken DUR kodonu oluşur.' },
        ],
      );
      return {
        tag: 'Çerçeve Kayması (Frameshift) Mutasyonu',
        prompt: `Bir genin kodlayan bölgesinin başlangıcına **tek bir nükleotit (+1 baz)** eklenmesi protein sentezi üzerinde neden genellikle tek baz değişiminden çok daha yıkıcı etki yapar?`,
        hint: 'Genetik kod üçerli (triplet) okunur; 3’ün katı olmayan bir ekleme veya silme neyi bozar?',
        choices,
        answer,
        steps: ['+1 baz eklenmesi **okuma çerçevesini kaydırır** ve o noktadan sonraki tüm kodonları değiştirir (çoğunlukla erken DUR kodonu doğurur).'],
        mistakeNote: '3 veya 6 nükleotit (3’ün katı) eklenirse çerçeve kaymaz, yalnızca 1–2 amino asit eklenir.',
      };
    },
  },

  // ── 9. GEN İFADESİ VE PROTEİN SENTEZİ ───────────────────────────────────
  {
    id: 'expr-mrna-len',
    unit: 'gen-ifadesi-ve-protein-sentezi',
    unitTitle: 'Gen İfadesi ve Protein Sentezi',
    lessonId: 'gen-ifadesi-ve-protein-sentezi/02-genetik-kod-ve-translasyon',
    difficulty: 1,
    build: (rng) => {
      const aa = rng.pick([49, 99, 149, 199]);
      const nt = (aa + 1) * 3;
      const { choices, answer } = packChoices(
        rng,
        nt,
        [
          { val: aa * 3, diag: 'Dur (stop) kodonunu ($+1$ kodon = $+3$ nükleotit) unuttun! Dur kodonu amino asit kodlamaz ama mRNA’da yer alır.' },
          { val: aa + 1, diag: 'Bu kodon sayısıdır; nükleotit sayısı için $3$ ile çarp!' },
          { val: (aa + 1) * 6, diag: 'Bu çift sarmallı DNA’daki toplam nükleotit sayısıdır; soru tek zincirli mRNA’yı soruyor!' },
        ],
        'nükleotit',
        0,
      );
      return {
        tag: 'mRNA Nükleotit & Kodon Hesabı',
        diagram: { type: 'bio-codon', codons: aa },
        prompt: `**$${aa}$ amino asitlik** bir polipeptidin sentezine kalıplık eden olgun mRNA’nın kodlayan bölgesinde (DUR kodonu dâhil) en az kaç **nükleotit** bulunur?`,
        hint: 'Toplam kodon = (amino asit sayısı) + 1 (DUR kodonu); her kodon 3 nükleotittir.',
        choices,
        answer,
        steps: [`Kodon sayısı $= ${aa} + 1 = ${aa + 1} \\implies$ Nükleotit $= 3 \\times ${aa + 1} = ${nt}$.`],
        mistakeNote: 'DUR kodonları (UAA, UAG, UGA) amino asit şifrelemez, tRNA bağlamaz; salıverme faktörü bağlar.',
      };
    },
  },
  {
    id: 'expr-splicing',
    unit: 'gen-ifadesi-ve-protein-sentezi',
    unitTitle: 'Gen İfadesi ve Protein Sentezi',
    lessonId: 'gen-ifadesi-ve-protein-sentezi/01-santral-dogma-ve-transkripsiyon',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Alternatif kırpılma (splicing) ile tek bir genden farklı ekzon kombinasyonlarıyla birden fazla protein izoformu üretilebilir',
        [
          { text: 'Her gen mutlaka yalnızca tek bir protein çeşidi üretebilir', diag: 'İnsan genomunda ~20.000 gen olmasına rağmen alternatif splicing ile 100.000+ farklı protein üretilir!' },
          { text: 'İntronlar doğrudan ribozomda amino aside çevrilir', diag: 'İntronlar çekirdekte spliseozom tarafından kesilip atılır!' },
          { text: 'Splicing yalnızca prokaryot bakterilerde görülür', diag: 'İntronlar ve alternatif splicing ökaryotlara özgüdür.' },
        ],
      );
      return {
        tag: 'Alternatif Splicing & Proteom Çeşitliliği',
        prompt: `İnsan genomunda yalnızca yaklaşık $20\\,000$ protein kodlayan gen bulunmasına karşın $100\\,000$’den fazla farklı protein üretilebilmesinin temel mekanizması nedir?`,
        hint: 'Pre-mRNA işlenirken hangi ekzonların birleştirileceği dokuya göre değişebilir.',
        choices,
        answer,
        steps: ['**Alternatif splicing** farklı ekzon kombinasyonları seçerek tek genden çok sayıda farklı protein izoformu üretir.'],
        mistakeNote: 'Ayrıca translasyon sonrası modifikasyonlar (fosforilasyon, glikozilasyon) çeşitliliği daha da artırır.',
      };
    },
  },
  {
    id: 'expr-lac',
    unit: 'gen-ifadesi-ve-protein-sentezi',
    unitTitle: 'Gen İfadesi ve Protein Sentezi',
    lessonId: 'gen-ifadesi-ve-protein-sentezi/03-gen-duzenlenmesi-lac-operon-ve-epigenetik',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Glikoz YOK, Laktoz VAR (LacI baskılayıcısı ayrılır ve yüksek cAMP–CAP kompleksi transkripsiyonu hızlandırır)',
        [
          { text: 'Glikoz VAR, Laktoz VAR', diag: 'Glikoz varken cAMP düşüktür; bakteri ucuz yakıt olan glikozu tercih eder ve lac operonu çok düşük çalışır!' },
          { text: 'Glikoz YOK, Laktoz YOK', diag: 'Laktoz yoksa LacI baskılayıcısı operatöre yapışır ve RNA polimerazı bloke eder!' },
          { text: 'Glikoz VAR, Laktoz YOK', diag: 'Bu durumda operon tamamen kapalıdır.' },
        ],
      );
      return {
        tag: 'E. coli lac Operonu Kontrolü',
        prompt: `*E. coli* bakterisinde **lac operonu** yapısal genlerinin (laktoz sindirim enzimleri) **maksimum hızda** ifade edildiği ortam koşulu hangisidir?`,
        hint: 'Hem frenin (LacI) bırakılması hem de gaz pedalına (CAP–cAMP) basılması gerekir.',
        choices,
        answer,
        steps: ['Laktoz VAR → LacI operatörden ayrılır; Glikoz YOK → cAMP yükselip CAP’ı aktive eder → **maksimum transkripsiyon**.'],
        mistakeNote: 'lac operonu indüklenebilir (laktozla açılan) bir operondur.',
      };
    },
  },

  // ── 10. BİYOTEKNOLOJİ VE GENETİK MÜHENDİSLİĞİ ───────────────────────────
  {
    id: 'bio-pcr-math',
    unit: 'biyoteknoloji-ve-genetik-muhendisligi',
    unitTitle: 'Biyoteknoloji ve Genetik Mühendisliği',
    lessonId: 'biyoteknoloji-ve-genetik-muhendisligi/01-pcr-ve-jel-elektroforezi',
    difficulty: 1,
    build: (rng) => {
      const n = rng.pick([6, 8, 10]);
      const copies = Math.pow(2, n);
      const { choices, answer } = packChoices(
        rng,
        copies,
        [
          { val: 2 * n, diag: 'Doğrusal ($2n$) hesapladın! PCR her döngüde ikiye katlanan ÜSTEL ($2^n$) çoğalma yapar!' },
          { val: Math.pow(2, n - 1), diag: 'Bir döngü eksik hesapladın ($2^{n-1}$ yerine $2^n$).' },
          { val: n * n, diag: '$n^2$ değil, $2^n$ formülünü kullan!' },
        ],
        'kopya',
        0,
      );
      return {
        tag: 'PCR Üstel DNA Çoğaltma (2ⁿ)',
        diagram: { type: 'bio-pcr', cycles: n },
        prompt: `Başlangıçta **$1$ adet** hedef DNA molekülü ile başlatılan bir PCR tepkimesinde **$n = ${n}$ döngü** tamamlandığında teorik olarak kaç kopya DNA oluşur?`,
        hint: 'Her döngüde DNA sayısı 2 katına çıkar: $N = N_0 \\cdot 2^n$.',
        choices,
        answer,
        steps: [`$N = 1 \\times 2^{${n}} = ${copies}$ kopya.`],
        mistakeNote: '30 döngü sonunda tek bir DNA’dan $2^{30} \\approx 1$ milyar kopya elde edilir!',
      };
    },
  },
  {
    id: 'bio-gel',
    unit: 'biyoteknoloji-ve-genetik-muhendisligi',
    unitTitle: 'Biyoteknoloji ve Genetik Mühendisliği',
    lessonId: 'biyoteknoloji-ve-genetik-muhendisligi/01-pcr-ve-jel-elektroforezi',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        '250 bp’lik en küçük parça artı (+) anoda en yakın konuma kadar en hızlı göç eder',
        [
          { text: '2000 bp’lik en büyük parça daha ağır olduğu için en uzağa gider', diag: 'Jel gözenekleri elek gibi çalışır; büyük parçalar takılıp yavaş kalır, KÜÇÜK parçalar en hızlı ilerler!' },
          { text: 'Tüm parçalar aynı hızda gider, sadece yüklerine göre ayrılır', diag: 'DNA’nın yük/kütle oranı sabittir; ayrımı tamamen molekül BÜYÜKLÜĞÜ (bp) belirler.' },
          { text: 'DNA pozitif yüklü olduğu için eksi (−) katoda göçer', diag: 'DNA fosfat grupları nedeniyle NEGATİF yüklüdür ve (+) anoda göçer.' },
        ],
      );
      return {
        tag: 'Agaroz Jel Elektroforezi Göç Hızı',
        prompt: `Uzunlukları $250\\ \\text{bp}$, $800\\ \\text{bp}$ ve $2000\\ \\text{bp}$ olan üç DNA parçası agaroz jel elektroforezine yüklendiğinde hangisi kuyucuktan en uzağa ilerler?`,
        hint: 'Negatif yüklü DNA (+) uca çekilir; jel ağı bir moleküler elek gibidir.',
        choices,
        answer,
        steps: ['En küçük parça (**$250\\ \\text{bp}$**) jel gözeneklerinden en az dirençle geçerek (+) anoda en yakın banda ulaşır.'],
        mistakeNote: 'Bilinmeyen DNA parçalarının uzunluğu yan sütuna yüklenen DNA merdiveni (ladder) ile karşılaştırılarak bulunur.',
      };
    },
  },
  {
    id: 'bio-plasmid',
    unit: 'biyoteknoloji-ve-genetik-muhendisligi',
    unitTitle: 'Biyoteknoloji ve Genetik Mühendisliği',
    lessonId: 'biyoteknoloji-ve-genetik-muhendisligi/02-rekombinant-dna-ve-klonlama',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Restriksiyon endonükleazı keser, DNA ligaz fosfodiester bağlarıyla yapıştırır',
        [
          { text: 'DNA ligaz keser, restriksiyon enzimi yapıştırır', diag: 'Görevleri ters aldın! Restriksiyon enzimi moleküler makas, DNA ligaz moleküler yapıştırıcıdır!' },
          { text: 'Taq polimeraz plazmiti kesip yapıştırır', diag: 'Taq polimeraz PCR’da ısıya dayanıklı DNA sentez enzimidir.' },
          { text: 'Helikaz geni plazmite diker', diag: 'Helikaz hidrojen bağlarını açar, kovalent birleştirme yapmaz.' },
        ],
      );
      return {
        tag: 'Rekombinant DNA Enzimleri',
        prompt: `İnsan insülin genini bakteri plazmitine aktarmak (rekombinant DNA oluşturmak) için gereken **"moleküler makas"** ve **"moleküler yapıştırıcı"** enzimler sırasıyla hangileridir?`,
        hint: 'Aynı yapışkan uçları (sticky ends) oluşturup ardından şeker-fosfat omurgasını kapatmalısın.',
        choices,
        answer,
        steps: ['**Restriksiyon endonükleazı** palindromik diziden keser; **DNA ligaz** parçaları kovalent bağla birleştirir.'],
        mistakeNote: 'Hem hedef gen hem plazmit aynı restriksiyon enzimiyle kesilmelidir ki yapışkan uçlar eşleşsin.',
      };
    },
  },

  // ── 11. EVRİM VE DOĞAL SEÇİLİM ──────────────────────────────────────────
  {
    id: 'evo-hw',
    unit: 'evrim-ve-dogal-secilim',
    unitTitle: 'Evrim ve Doğal Seçilim',
    lessonId: 'evrim-ve-dogal-secilim/02-hardy-weinberg-ve-populasyon-genetigi',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { q: 0.3, q2: 0.09, hetPct: 42, pPct: 70 },
        { q: 0.4, q2: 0.16, hetPct: 48, pPct: 60 },
        { q: 0.2, q2: 0.04, hetPct: 32, pPct: 80 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.hetPct,
        [
          { val: Math.round(cfg.q * 100), diag: 'Bu çekinik alel frekansı $q$ değeridir! Heterozigot oranı $2pq$ ile bulunur.' },
          { val: cfg.hetPct / 2, diag: '2 katsayısını unuttun! Heterozigot frekansı $pq$ değil, $2pq$’dur!' },
          { val: Math.round((1 - cfg.q) * (1 - cfg.q) * 100), diag: 'Bu homozigot baskın ($p^2$) oranıdır; soru heterozigot ($2pq$) soruyor.' },
        ],
        '%',
        0,
      );
      return {
        tag: 'Hardy–Weinberg Taşıyıcı (2pq) Hesabı',
        diagram: { type: 'bio-hw', q2: cfg.q2 },
        prompt: `Hardy–Weinberg dengesindeki bir popülasyonda çekinik fenotipli ($aa$) bireylerin oranı **$\\%${Math.round(cfg.q2 * 100)}$** ($q^2 = ${fmt(cfg.q2, 2)}$) ise, heterozigot taşıyıcı ($Aa$) bireylerin oranı yüzde kaçtır?`,
        hint: 'Önce $q = \\sqrt{q^2}$ bul, sonra $p = 1 - q$ ve $2pq$ hesapla!',
        choices,
        answer,
        steps: [`$q = \\sqrt{${fmt(cfg.q2, 2)}} = ${fmt(cfg.q, 1)} \\implies p = ${fmt(1 - cfg.q, 1)} \\implies 2pq = 2(${fmt(1 - cfg.q, 1)})(${fmt(cfg.q, 1)}) = \\%${cfg.hetPct}$.`],
        mistakeNote: 'Çekinik bireylerden ($q^2$) yola çıkılır; çünkü baskın fenotip hem $AA$ hem $Aa$ içerir.',
      };
    },
  },
  {
    id: 'evo-selection',
    unit: 'evrim-ve-dogal-secilim',
    unitTitle: 'Evrim ve Doğal Seçilim',
    lessonId: 'evrim-ve-dogal-secilim/01-dogal-secilim-ve-adaptasyon',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Yönlü seçilim: koyu ağaç kabuklarında önceden var olan koyu renkli bireyler daha az avlandığı için popülasyon koyuya kayar',
        [
          { text: 'Güveler bilinçli olarak kanatlarını siyaha boyayıp bunu yavrularına aktarır', diag: 'Lamarckçı "kazanılmış özelliklerin kalıtımı" yanlıştır! Doğal seçilim popülasyonda ZATEN var olan kalıtsal varyasyonlar arasından eler.' },
          { text: 'Dengeleyici seçilim: ortalama gri renk korunur', diag: 'Ortalama bir uca doğru kaydığı için bu yönlü seçilimdir!' },
          { text: 'Bireysel mutasyon aynı güve içinde anında gerçekleşir', diag: 'Evrim bireyde değil, kuşaklar boyunca POPÜLASYON düzeyinde gerçekleşir.' },
        ],
      );
      return {
        tag: 'Doğal Seçilim & Sanayi Melanizmi',
        prompt: `Sanayi Devrimi sırasında kömür isiyle kararan ağaç gövdelerinde koyu renkli benekli güvelerin oranının hızla artması nasıl açıklanır?`,
        hint: 'Doğal seçilim yeni özellik "icat etmez", mevcut kalıtsal çeşitliliği eler.',
        choices,
        answer,
        steps: ['Koyu kabukta koyu güveler kuşlardan daha iyi gizlenir ve daha çok yavru bırakır (**yönlü doğal seçilim**).'],
        mistakeNote: 'Hava temizlenip ağaçlar yeniden açıldığında açık renkli güveler tekrar baskın hâle gelmiştir.',
      };
    },
  },
  {
    id: 'evo-speciation',
    unit: 'evrim-ve-dogal-secilim',
    unitTitle: 'Evrim ve Doğal Seçilim',
    lessonId: 'evrim-ve-dogal-secilim/03-turler-turlesme-ve-filogenetik-agaclar',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Allopatrik türleşme: coğrafi bariyer gen akışını keser ve iki popülasyon bağımsız evrimleşerek üreme izolasyonu kazanır',
        [
          { text: 'Simpatrik türleşme: aynı ortamda fiziksel engel olmadan ayrılma', diag: 'Soruda fiziksel bir coğrafi bariyer (ada/kanyon) olduğu için allopatrik türleşmedir!' },
          { text: 'Konverjans (yakınsak evrim): akraba olmayan türlerin benzemesi', diag: 'Burada tek bir ata türün iki yeni türe ayrılması (ıraksama) söz konusudur.' },
          { text: 'Yapay seçilim', diag: 'İnsan müdahalesi olmadan doğal coğrafi ayrılma yaşanmaktadır.' },
        ],
      );
      return {
        tag: 'Allopatrik Türleşme & Üreme İzolasyonu',
        prompt: `Deniz seviyesinin yükselmesiyle iki ayrı adaya bölünen tek bir kertenkele popülasyonunun binlerce yıl sonra artık çiftleşemeyen iki ayrı türe dönüşmesine ne ad verilir?`,
        hint: 'Yunanca "allo" (farklı) + "patra" (vatan/coğrafya).',
        choices,
        answer,
        steps: ['Fiziksel coğrafi bariyerin gen akışını kesmesiyle oluşan türleşme **allopatrik türleşmedir**.'],
        mistakeNote: 'Biyolojik tür tanımına göre iki grup doğada verimli döller veremiyorsa artık ayrı türlerdir.',
      };
    },
  },

  // ── 12. MİKROORGANİZMALAR VE VİRÜSLER ───────────────────────────────────
  {
    id: 'mic-virus',
    unit: 'mikroorganizmalar-ve-virusler',
    unitTitle: 'Mikroorganizmalar ve Virüsler',
    lessonId: 'mikroorganizmalar-ve-virusler/03-virusler-litik-ve-lizojenik-dongu',
    difficulty: 1,
    build: (rng) => {
      const cycle = rng.pick<'Litik' | 'Lizojenik'>(['Litik', 'Lizojenik']);
      const ans = cycle === 'Litik'
        ? 'Virüs konak metabolizmasını ele geçirir, hızla yeni fajlar üretir ve konak hücreyi parçalayarak (lizis) dışarı çıkar'
        : 'Viral DNA konak kromozomuna profaj olarak yerleşir ve hücreyi parçalamadan bölünmelerle sessizce aktarılır';
      const { choices, answer } = packTextChoices(rng, ans, [
        { text: cycle === 'Litik' ? 'Viral DNA konak kromozomuna profaj olarak gizlenir' : 'Konak hücre anında parçalanır', diag: 'Litik (parçalayan) ile lizojenik (profaj/sessiz) döngüleri karıştırdın!' },
        { text: 'Virüs kendi ribozomunda ATP sentezler', diag: 'Virüslerin ribozomu, enzimi ve metabolizması yoktur; zorunlu hücre içi parazittir!' },
        { text: 'Virüs antibiyotikle kolayca öldürülür', diag: 'Antibiyotikler virüslere kesinlikle etki etmez.' },
      ]);
      return {
        tag: `Bakteriyofaj ${cycle} Döngüsü`,
        diagram: { type: 'bio-virus', cycle },
        prompt: `Bir bakteriyofajın **${cycle.toLowerCase()} döngüsü** için doğru açıklama hangisidir?`,
        hint: cycle === 'Litik' ? '"Lizis" parçalanma demektir.' : 'Profaj konak DNA’sına entegre olur.',
        choices,
        answer,
        steps: [ans],
        mistakeNote: 'UV ışığı veya hücresel stres lizojenik profajı uyandırıp litik döngüyü başlatabilir.',
      };
    },
  },
  {
    id: 'mic-antibiotic',
    unit: 'mikroorganizmalar-ve-virusler',
    unitTitle: 'Mikroorganizmalar ve Virüsler',
    lessonId: 'mikroorganizmalar-ve-virusler/01-bakteriler-gram-boyama-ve-antibiyotik-direnci',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Antibiyotik duyarlı bakterileri öldürür; rastgele mutasyonla veya plazmit (konjugasyon) yoluyla dirençli olanlar hayatta kalıp çoğalır',
        [
          { text: 'Antibiyotik bakterilerde bilinçli olarak direnç mutasyonu yaratır', diag: 'Antibiyotik mutasyon yaratmaz; önceden var olan dirençli bireyleri seçen bir SEÇİLİM BASKISIDIR!' },
          { text: 'İnsan bağışıklık sistemi antibiyotiğe alışır', diag: 'Direnç kazanan insan vücudu değil, bakteri popülasyonudur!' },
          { text: 'Antibiyotik bakterilerin çekirdek zarını kalınlaştırır', diag: 'Bakteriler prokaryottur, çekirdek zarları yoktur.' },
        ],
      );
      return {
        tag: 'Antibiyotik Direncinin Evrimi',
        prompt: `Gereksiz veya yarım bırakılan antibiyotik kullanımının **antibiyotiğe dirençli bakteri** suşlarını hızla artırmasının biyolojik mekanizması nedir?`,
        hint: 'Doğal seçilim + plazmit aktarımı (konjugasyon).',
        choices,
        answer,
        steps: ['Duyarlı bakteriler elenirken dirençli mutantlar rekabetsiz çoğalır ve direnç plazmitlerini konjugasyonla yayar.'],
        mistakeNote: 'Gram negatif bakteriler dış lipopolisakkarit zarları nedeniyle birçok antibiyotiğe doğal olarak daha dirençlidir.',
      };
    },
  },
  {
    id: 'mic-archaea',
    unit: 'mikroorganizmalar-ve-virusler',
    unitTitle: 'Mikroorganizmalar ve Virüsler',
    lessonId: 'mikroorganizmalar-ve-virusler/02-arkeler-ve-ekstremofiller',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Hücre duvarlarında peptidoglikan bulunmaz, zar lipitleri dallanmış eter bağlıdır ve ekstrem ortamlarda yaşayabilirler',
        [
          { text: 'Ökaryotik çekirdek zarına ve mitokondriye sahiptirler', diag: 'Arkeler prokaryottur; zarlı organel ve çekirdek taşımazlar.' },
          { text: 'Hepsi insanlarda ölümcül hastalıklara yol açan patojenlerdir', diag: 'Bilinen hiçbir arke türü insanlarda patojen değildir!' },
          { text: 'Sadece fotosentez yaparak enerji üretirler', diag: 'Arkeler kemosentez, metanojenez gibi çok çeşitli metabolizmalara sahiptir.' },
        ],
      );
      return {
        tag: 'Arkeler (Archaea) & Ekstremofiller',
        prompt: `Kaynar hidrotermal bacalarda ($100^\\circ\\text{C}$) veya aşırı tuzlu göllerde yaşayabilen **arkeleri** bakterilerden ayıran temel özellik nedir?`,
        hint: 'Peptidoglikan yok, eter bağlı dayanıklı zar lipitleri var!',
        choices,
        answer,
        steps: ['Arkelerde peptidoglikan yoktur; eter bağlı zar lipitleri ve ısıya dayanıklı enzimleri ekstrem yaşamı mümkün kılar.'],
        mistakeNote: 'Moleküler genetikte (histon benzeri proteinler ve RNA polimeraz) arkeler bakterilerden çok ökaryotlara yakındır.',
      };
    },
  },

  // ── 13. PROTİSTA, MANTARLAR VE HAYVANLAR ────────────────────────────────
  {
    id: 'div-heart',
    unit: 'protista-mantarlar-ve-hayvanlar',
    unitTitle: 'Protista, Mantarlar ve Hayvanlar',
    lessonId: 'protista-mantarlar-ve-hayvanlar/03-hayvanlar-alemi-omurgasizlar-ve-omurgalilar',
    difficulty: 1,
    build: (rng) => {
      const chambers = rng.pick<2 | 3 | 4>([2, 3, 4]);
      const ans = chambers === 2 ? 'Balıklar (tek dolaşım; kalpten yalnızca kirli kan geçer)'
        : chambers === 3 ? 'Amfibiler / Kurbağalar (2 kulakçık + 1 karıncık; karıncıkta kısmi karışma)'
        : 'Kuşlar ve Memeliler (temiz ve kirli kan tamamen ayrılır; yüksek sıcakkanlı metabolizma)';
      const { choices, answer } = packTextChoices(rng, ans, [
        { text: chambers === 2 ? 'Kuşlar ve Memeliler' : 'Balıklar', diag: 'Balık = 2 odacık, Amfibi = 3 odacık, Kuş/Memeli = 4 odacık!' },
        { text: chambers === 3 ? 'Kuşlar ve Memeliler' : 'Amfibiler (Kurbağalar)', diag: 'Kalp odacık sayısını omurgalı sınıflarıyla eşleştir!' },
        { text: 'Böcekler (açık dolaşım)', diag: 'Böcekler omurgasızdır ve kapalı odacıklı omurgalı kalbine sahip değildir.' },
      ]);
      return {
        tag: 'Omurgalılarda Kalp Odacığı Evrimi',
        diagram: { type: 'bio-heart', chambers },
        prompt: `Diyagramda gösterilen **$${chambers}$ odacıklı kalp** yapısı hangi omurgalı grubuna aittir?`,
        hint: 'Balık (2) → Amfibi (3) → Kuş & Memeli (4).',
        choices,
        answer,
        steps: [`$${chambers}$ odacıklı kalp: **${ans}**.`],
        mistakeNote: 'Sürüngenlerin çoğunda yarım perdeli 3 odacıklı, timsahlarda ise 4 odacıklı (Panizza kanallı) kalp bulunur.',
      };
    },
  },
  {
    id: 'div-myco',
    unit: 'protista-mantarlar-ve-hayvanlar',
    unitTitle: 'Protista, Mantarlar ve Hayvanlar',
    lessonId: 'protista-mantarlar-ve-hayvanlar/02-mantarlar-hifler-ve-mikoriza',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Mutualizm: mantar hifleri bitkiye su ve fosfor/mineral sağlar; bitki ise mantara fotosentez ürünü organik şeker verir',
        [
          { text: 'Parazitlik: mantar bitkinin köklerini öldürür', diag: 'Mikoriza kara bitkilerinin ~%90’ında görülen karşılıklı yarar (mutualizm) ortaklığıdır!' },
          { text: 'Mantar bitki yerine fotosentez yapar', diag: 'Mantarlar klorofilsiz heterotroflardır, fotosentez yapamazlar!' },
          { text: 'Mantar bitkiye sadece oksijen üretir', diag: 'Mantar solunum yapar, oksijen üretmez; topraktan su ve fosfat emer.' },
        ],
      );
      return {
        tag: 'Bitki–Mantar Mikoriza Simbiyozu',
        prompt: `Kara bitkilerinin büyük çoğunluğunun kökleriyle mantar hifleri arasında kurulan **mikoriza** ilişkisi nasıl işler?`,
        hint: 'İki taraf da kazanır (mutualizm): biri mineral/su, diğeri şeker verir.',
        choices,
        answer,
        steps: ['Mantar hif ağı emilim yüzeyini yüzlerce kat artırır (fosfor/su → bitkiye); bitki şeker sağlar (glikoz → mantara).'],
        mistakeNote: 'Mantar hücre duvarı selüloz değil **kitin** yapılıdır ve depo karbonhidratı nişasta değil **glikojendir**.',
      };
    },
  },
  {
    id: 'div-protist',
    unit: 'protista-mantarlar-ve-hayvanlar',
    unitTitle: 'Protista, Mantarlar ve Hayvanlar',
    lessonId: 'protista-mantarlar-ve-hayvanlar/01-protistler-ve-endosimbiyotik-cesitlilik',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Kontraktil (kasılgan) koful atım hızı artar; hipotonik tatlı sudan ozmozla giren fazla suyu ATP harcayarak dışarı atar',
        [
          { text: 'Kontraktil koful durur çünkü tatlı su hipertoniktir', diag: 'Tatlı su hücre içine göre HİPOTONİKTİR; su sürekli içeri girdiği için koful daha hızlı çalışır!' },
          { text: 'Hücre duvarı sayesinde su almadan şişer', diag: 'Paramesyumda selüloz hücre duvarı yoktur; patlamayı önleyen kontraktil kofullardır.' },
          { text: 'ATP harcamadan pasif olarak suyu dışarı atar', diag: 'Kontraktil koful aktif pompa gibi ATP harcar; oksijen kesilirse hücre şişip patlar!' },
        ],
      );
      return {
        tag: 'Tatlı Su Protistlerinde Ozmoregülasyon',
        prompt: `Hafif tuzlu sudan **saf tatlı suya** alınan bir *Paramesyum* hücresinde **kontraktil koful** etkinliği nasıl değişir?`,
        hint: 'Ortam daha hipotonik hâle geldiğinde hücre içine ozmozla giren su artar!',
        choices,
        answer,
        steps: ['Tatlı su daha hipotonik olduğundan su girişi artar → **kontraktil koful daha sık kasılır** ve daha çok ATP harcar.'],
        mistakeNote: 'Deniz (tuzlu su) protistlerinde ortam izotonik olduğu için kontraktil koful genellikle bulunmaz.',
      };
    },
  },

  // ── 14. BİTKİ YAPISI VE MADDE TAŞIMA ────────────────────────────────────
  {
    id: 'plt-stoma',
    unit: 'bitki-yapisi-ve-tasima',
    unitTitle: 'Bitki Yapısı ve Madde Taşıma',
    lessonId: 'bitki-yapisi-ve-tasima/02-terleme-kohezyon-ve-stoma-hareketi',
    difficulty: 1,
    build: (rng) => {
      const open = rng.pick([true, false]);
      const ans = open
        ? 'Bekçi hücrelerine aktif K⁺ girişi → ozmozla su girişi → turgor basıncı artar ve stoma açılır'
        : 'K⁺ çıkışı ve absisik asit (ABA) sinyali → bekçi hücreleri su kaybeder → turgor düşer ve stoma kapanır';
      const { choices, answer } = packTextChoices(rng, ans, [
        { text: open ? 'Bekçi hücreleri su kaybedip büzülünce stoma açılır' : 'Bekçi hücreleri su alıp şişince stoma kapanır', diag: 'Stoma bekçi hücreleri ŞİŞTİĞİNDE (turgor) açılır, SU KAYBETTİĞİNDE (flasid) kapanır!' },
        { text: 'Stomalar sadece gece oksijen almak için açılır', diag: 'C₃ bitkilerinde stomalar gündüz CO₂ almak için açılır, gece kapanır (CAM hariç).' },
        { text: 'Stoma hareketi ksilem basıncıyla kontrol edilir', diag: 'Stoma hareketi doğrudan bekçi hücrelerinin K⁺ ve ozmotik turgor değişimine bağlıdır.' },
      ]);
      return {
        tag: open ? 'Stoma Açılma Mekanizması' : 'Kuraklıkta Stoma Kapanması',
        diagram: { type: 'bio-stoma', open },
        prompt: `Bir C₃ bitkisinin yaprağında stomanın **${open ? 'gündüz açılmasını' : 'kuraklıkta kapanmasını'}** sağlayan doğru mekanizma hangisidir?`,
        hint: open ? 'K⁺ içeri → su içeri → yüksek turgor!' : 'ABA hormonu → K⁺ dışarı → su dışarı!',
        choices,
        answer,
        steps: [ans],
        mistakeNote: 'Bekçi hücrelerinin iç çeperi dış çeperden kalın olduğu için şişince dışa doğru yaylanıp ortayı açarlar.',
      };
    },
  },
  {
    id: 'plt-xylem',
    unit: 'bitki-yapisi-ve-tasima',
    unitTitle: 'Bitki Yapısı ve Madde Taşıma',
    lessonId: 'bitki-yapisi-ve-tasima/02-terleme-kohezyon-ve-stoma-hareketi',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Terleme–kohezyon–gerilim mekanizması (yapraklardan buharlaşan su, hidrojen bağlı su sütununu pasif olarak yukarı çeker)',
        [
          { text: 'Ksilem hücrelerinin ATP harcayarak suyu yukarı pompalaması', diag: 'Olgun ksilem boruları ÖLÜ hücrelerdir, ATP harcayamazlar!' },
          { text: 'Sadece kök basıncının suyu 100 metre yukarı itmesi', diag: 'Kök basıncı suyu yalnızca birkaç metre itebilir; uzun ağaçlarda ana güç terleme–kohezyondur.' },
          { text: 'Floemde şeker akışının suyu yukarı taşıması', diag: 'Su ve mineraller ksilemde taşınır.' },
        ],
      );
      return {
        tag: 'Ksilemde Suyun Yükselmesi (Terleme–Kohezyon)',
        prompt: `$80\\ \\text{m}$ boyundaki bir ağacın köklerinden en tepedeki yapraklara kadar suyun taşınmasını sağlayan **en güçlü** mekanizma nedir?`,
        hint: 'Güneş enerjisiyle yapraktan su buharlaşır, kohezyon su sütununu kopmadan çeker.',
        choices,
        answer,
        steps: ['**Terleme–kohezyon–gerilim** güneş enerjisini kullanan pasif bir çekim yaratır ve bitkiye hiç ATP maliyeti çıkarmaz.'],
        mistakeNote: 'Adhezyon (su–ksilem duvarı çekimi) su sütununun yerçekimiyle geri kaymasını önler.',
      };
    },
  },
  {
    id: 'plt-phloem',
    unit: 'bitki-yapisi-ve-tasima',
    unitTitle: 'Bitki Yapısı ve Madde Taşıma',
    lessonId: 'bitki-yapisi-ve-tasima/03-floemde-basinc-akis-teorisi',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Kaynak (yaprak) bölgesinde aktif sükroz yüklenmesi ksilemden ozmozla su çeker; yüksek hidrostatik basınç çözeltiyi havuza (kök/meyve) iter',
        [
          { text: 'Floemde şeker yalnızca yukarıdan aşağıya yerçekimiyle akar', diag: 'Floem ÇİFT YÖNLÜDÜR: ilkbaharda kök (kaynak) → tomurcuk (havuz) yönünde yukarı da taşır!' },
          { text: 'Floem boruları ölü hücrelerdir ve ATP harcanmaz', diag: 'Floem kalburlu boruları ve arkadaş hücreleri CANLIDIR; sükroz yüklemede ATP harcanır.' },
          { text: 'Su floemden buharlaşarak şekeri çeker', diag: 'Buharlaşma ksilemdeki terleme mekanizmasıdır; floemde basınç–akış işler.' },
        ],
      );
      return {
        tag: 'Floemde Münch Basınç–Akış Hipotezi',
        prompt: `Bitkilerde organik besinlerin (sükroz) **floem** içinde kaynaktan havuza taşınmasını açıklayan **basınç–akış hipotezi** nasıl çalışır?`,
        hint: 'Aktif sükroz yükleme → ozmozla su girişi → yüksek turgor basıncı → havuza akış.',
        choices,
        answer,
        steps: ['Kaynakta yükselen turgor basıncı ile havuzda düşen basınç arasındaki fark kütlesel akışı (bulk flow) yürütür.'],
        mistakeNote: 'Arkadaş hücreleri çekirdekli yapılarıyla çekirdeksiz kalburlu borulara ATP ve protein desteği verir.',
      };
    },
  },

  // ── 15. BİTKİ HORMONLARI VE ÜREME ───────────────────────────────────────
  {
    id: 'rep-pperiod',
    unit: 'bitki-hormonlari-ve-ureme',
    unitTitle: 'Bitki Hormonları ve Üreme',
    lessonId: 'bitki-hormonlari-ve-ureme/03-tohum-cimlenmesi-ve-fotoperiyodizm',
    difficulty: 1,
    build: (rng) => {
      const flash = rng.pick([true, false]);
      const ans = flash
        ? 'Kısa gün bitkisi ÇİÇEK AÇMAZ, uzun gün bitkisi ÇİÇEK AÇAR (flaş uzun geceyi iki kısa geceye böler)'
        : 'Kısa gün bitkisi ÇİÇEK AÇAR, uzun gün bitkisi ÇİÇEK AÇMAZ (kesintisiz uzun gece 14 saat > 10 saat)';
      const { choices, answer } = packTextChoices(rng, ans, [
        { text: flash ? 'Kısa gün bitkisi çiçek açar, uzun gün açmaz' : 'Uzun gün bitkisi çiçek açar, kısa gün açmaz', diag: 'Çiçeklenmeyi belirleyen gündüz değil, KESİNTİSİZ GECE uzunluğudur!' },
        { text: 'Her iki bitki de çiçek açar', diag: 'Kısa gün (uzun gece) ve uzun gün (kısa gece) bitkileri zıt gece eşiklerine tepki verir.' },
        { text: 'Işık flaşı bitkileri etkilemez', diag: '660 nm kırmızı ışık flaşı fitokromu $P_r \\to P_{fr}$ dönüştürüp gece sayacını sıfırlar!' },
      ]);
      return {
        tag: 'Fotoperiyodizm & Gece Ortası Işık Flaşı',
        diagram: { type: 'bio-pperiod', nightH: 14, flash },
        prompt: `Kritik gece uzunluğu **$10$ saat** olan bir kısa gün ve bir uzun gün bitkisi, **$10$ saat gündüz / $14$ saat gece** döngüsüne konuluyor${flash ? ' ve **gecenin tam ortasında 1 dakikalık kırmızı ışık flaşı** veriliyor' : ' (kesintisiz karanlık)'}. Ne gözlenir?`,
        hint: flash ? '14 saatlik gece ortadan bölününce 7+7 saatlik iki KISA geceye dönüşür!' : '14 saat kesintisiz gece > 10 saat kritik gece.',
        choices,
        answer,
        steps: [ans],
        mistakeNote: 'Kırmızı ışık flaşının hemen ardından uzak kırmızı (730 nm) ışık verilirse etki geri çevrilir!',
      };
    },
  },
  {
    id: 'rep-doublefert',
    unit: 'bitki-hormonlari-ve-ureme',
    unitTitle: 'Bitki Hormonları ve Üreme',
    lessonId: 'bitki-hormonlari-ve-ureme/02-cicek-yapisi-ve-cifte-dollenme',
    difficulty: 2,
    build: (rng) => {
      const n = rng.pick([7, 10, 12, 14]);
      const endo = 3 * n;
      const { choices, answer } = packChoices(
        rng,
        endo,
        [
          { val: 2 * n, diag: 'Bu zigotun ($2n$) kromozom sayısıdır! Endosperm $1\\text{ sperm }(n) + 2\\text{ polar çekirdek }(2n) = 3n$’dir!' },
          { val: n, diag: 'Bu polen veya yumurta hücresinin ($n$) kromozom sayısıdır!' },
          { val: 4 * n, diag: 'Endosperm $4n$ değil, triploit ($3n$) yapıdadır.' },
        ],
        'kromozom',
        0,
      );
      return {
        tag: 'Çifte Döllenme & Endosperm Ploidisi (3n)',
        prompt: `Yaprak hücresinde **$2n = ${2 * n}$** kromozom bulunan çiçekli bir bitkide, çifte döllenme sonucu oluşan **endosperm (besi doku)** hücreleri kaç kromozomludur?`,
        hint: 'Önce $n$ değerini bul, sonra endosperm $= 3n$ hesapla!',
        choices,
        answer,
        steps: [`$2n = ${2 * n} \\implies n = ${n} \\implies \\text{Endosperm} = 3n = ${endo}$ kromozom.`],
        mistakeNote: 'Çifte döllenme kapalı tohumlulara (angiosperm) özgüdür; zigot ($2n$) embriyoyu, endosperm ($3n$) besin deposunu oluşturur.',
      };
    },
  },
  {
    id: 'rep-auxin',
    unit: 'bitki-hormonlari-ve-ureme',
    unitTitle: 'Bitki Hormonları ve Üreme',
    lessonId: 'bitki-hormonlari-ve-ureme/01-bitki-hormonlari-ve-fototropizma',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Oksin gölge tarafta birikir, gölge taraftaki hücreler daha fazla uzadığı için gövde ışığa doğru bükülür',
        [
          { text: 'Oksin ışıklı tarafta birikip ışıklı tarafı hızla uzatır', diag: 'Işıklı taraf daha çok uzasaydı bitki ışıktan KAÇARDI! Işığa eğilmek için gölge tarafın uzaması gerekir.' },
          { text: 'Işık gövde ucundaki oksini tamamen yok eder', diag: 'Oksin yok olmaz, lateral taşınmayla gölge tarafa yeniden dağılır.' },
          { text: 'Etilen gazı gövdeyi ışığa büker', diag: 'Etilen meyve olgunlaşması ve yaprak dökülmesinden sorumludur; fototropizmayı oksin (IAA) yönetir.' },
        ],
      );
      return {
        tag: 'Oksin Hormonu & Pozitif Fototropizma',
        prompt: `Pencere kenarındaki bir saksı bitkisinin gövdesinin güneşe doğru bükülmesinin (**pozitif fototropizma**) hücresel nedeni nedir?`,
        hint: 'Bir çubuğun sağa bükülmesi için hangi tarafının daha uzun olması gerekir?',
        choices,
        answer,
        steps: ['Oksin gölge tarafa göçer → gölge tarafta asit büyümesiyle hücreler daha çok uzar → gövde ışığa yönelir.'],
        mistakeNote: 'Darwin’in koleoptil ucunu ışık geçirmez başlıkla kapattığı deneyde bitki bükülmemiştir; ışığı algılayan yer uçtur.',
      };
    },
  },

  // ── 16. SİNİR SİSTEMİ VE DUYU ORGANLARI ─────────────────────────────────
  {
    id: 'nerv-actpot',
    unit: 'sinir-sistemi-ve-duyu-organlari',
    unitTitle: 'Sinir Sistemi ve Duyu Organları',
    lessonId: 'sinir-sistemi-ve-duyu-organlari/01-noron-ve-aksiyon-potansiyeli',
    difficulty: 1,
    build: (rng) => {
      const phase = rng.pick<'Depolarizasyon' | 'Repolarizasyon'>(['Depolarizasyon', 'Repolarizasyon']);
      const ans = phase === 'Depolarizasyon'
        ? 'Voltaj kapılı Na⁺ kanalları açılır ve Na⁺ iyonları hücre içine akar (−70 mV → +40 mV)'
        : 'Na⁺ kanalları kapanır, voltaj kapılı K⁺ kanalları açılır ve K⁺ iyonları hücre dışına çıkar (+40 mV → −70 mV)';
      const { choices, answer } = packTextChoices(rng, ans, [
        { text: phase === 'Depolarizasyon' ? 'K⁺ iyonları hücre dışına çıkar' : 'Na⁺ iyonları hücre içine girer', diag: 'Depolarizasyon = Na⁺ İÇERİ; Repolarizasyon = K⁺ DIŞARI!' },
        { text: 'Na⁺/K⁺ pompası tüm iyonları eşitler', diag: 'Hızlı aksiyon potansiyeli tepesini pasif iyon kanalları oluşturur; pompa sonrasında dengeyi korur.' },
        { text: 'Ca²⁺ iyonları aksondan dışarı çıkar', diag: 'Ca²⁺ akson ucunda (sinapsta) kesecik ekzositozunu tetikler.' },
      ]);
      return {
        tag: `Aksiyon Potansiyeli: ${phase}`,
        diagram: { type: 'bio-actpot', phase },
        prompt: `Bir nöronun aksiyon potansiyeli sırasında **${phase.toLowerCase()}** evresini oluşturan temel iyon hareketi hangisidir?`,
        hint: phase === 'Depolarizasyon' ? 'Hücre içi negatiften pozitife yükseliyor → hangi pozitif iyon içeri girer?' : 'Hücre içi tekrar negatife dönüyor → hangi pozitif iyon dışarı çıkar?',
        choices,
        answer,
        steps: [ans],
        mistakeNote: 'Eşik değer (−55 mV) aşılırsa aksiyon potansiyeli hep aynı genlikte (+40 mV) doğar ("Ya Hep Ya Hiç" yasası).',
      };
    },
  },
  {
    id: 'nerv-synapse',
    unit: 'sinir-sistemi-ve-duyu-organlari',
    unitTitle: 'Sinir Sistemi ve Duyu Organları',
    lessonId: 'sinir-sistemi-ve-duyu-organlari/02-sinaps-iletisi-ve-norotransmitterler',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Akson ucuna Ca²⁺ girişi → sinaptik keseciklerin ekzositozla nörotransmitter salması → reseptöre bağlanma',
        [
          { text: 'Elektrik akımının sinaps boşluğundan doğrudan zıplaması', diag: 'İnsan beynindeki sinapsların büyük çoğunluğu KİMYASAL sinapstır; iletim nörotransmitterlerle sağlanır!' },
          { text: 'Nörotransmitterlerin dendritten aksona ters yönde akması', diag: 'Sinaps iletisi daima tek yönlüdür: Akson ucu → Sinaps boşluğu → Hedef dendrit.' },
          { text: 'Miyelin kılıfın nörotransmitter salgılaması', diag: 'Nörotransmitterler akson ucundaki sinaptik keseciklerden ekzositozla salınır.' },
        ],
      );
      return {
        tag: 'Kimyasal Sinaps İletisi',
        prompt: `Bir aksiyon potansiyeli akson ucuna ulaştığında kimyasal sinapstan komşu nörona sinyal nasıl aktarılır?`,
        hint: 'Kalsiyum (Ca²⁺) tetiği çeker, kesecikler ekzositoz yapar!',
        choices,
        answer,
        steps: ['Voltaj kapılı $\\text{Ca}^{2+}$ girişi kesecikleri zarla kaynaştırır; salınan nörotransmitterler hedef reseptör iyon kanallarını açar.'],
        mistakeNote: 'Sinapsta kimyasal difüzyon gerçekleştiği için sinaptik iletim akson içi elektriksel iletimden daha yavaştır.',
      };
    },
  },
  {
    id: 'nerv-eye',
    unit: 'sinir-sistemi-ve-duyu-organlari',
    unitTitle: 'Sinir Sistemi ve Duyu Organları',
    lessonId: 'sinir-sistemi-ve-duyu-organlari/03-merkezi-sinir-sistemi-ve-duyu-organlari',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Miyop (uzağı net görememe) — kalın kenarlı (ıraksak) mercek kullanılır',
        [
          { text: 'Hipermetrop (yakını net görememe) — kalın kenarlı mercek kullanılır', diag: 'Hipermetropta görüntü retinanın ARKASINA düşer ve ince kenarlı (yakınsak) mercekle düzeltilir!' },
          { text: 'Miyop — ince kenarlı (yakınsak) mercek kullanılır', diag: 'İnce kenarlı mercek ışınları daha da öne toplar, miyopu kötüleştirir! Kalın kenarlı gerekir.' },
          { text: 'Astigmat — düzlem ayna kullanılır', diag: 'Astigmat kornea eğriliği bozukluğudur ve silindirik mercekle düzeltilir.' },
        ],
      );
      return {
        tag: 'Göz Kusurları & Mercek Düzeltmesi',
        prompt: `Göz küresinin önden arkaya normalden uzun olması nedeniyle görüntünün **retinanın önüne** düştüğü göz kusuru ve düzeltici merceği hangisidir?`,
        hint: 'Işınlar erken odaklanıyor → onları biraz açıp geriye (retinaya) itmek gerekir!',
        choices,
        answer,
        steps: ['Görüntü retina önünde → **Miyop** → ışınları hafifçe açan **kalın kenarlı (ıraksak) mercek**.'],
        mistakeNote: 'Pratik kodlama: MİYOP = M(erkek? hayır) "ÖN"de odak + KALIN kenarlı; HİPERMETROP = "ARKA"da odak + İNCE kenarlı.',
      };
    },
  },

  // ── 17. ENDOKRİN SİSTEM VE HOMEOSTAZİ ───────────────────────────────────
  {
    id: 'endo-glucose',
    unit: 'endokrin-sistem-ve-homeostazi',
    unitTitle: 'Endokrin Sistem ve Homeostazi',
    lessonId: 'endokrin-sistem-ve-homeostazi/03-kan-sekeri-insulin-glukagon-ve-diyabet',
    difficulty: 1,
    build: (rng) => {
      const level = rng.pick<'Yüksek' | 'Düşük'>(['Yüksek', 'Düşük']);
      const ans = level === 'Yüksek'
        ? 'İnsülin salgılanır; glikoz hücrelere alınır ve karaciğerde glikojen olarak depolanır'
        : 'Glukagon salgılanır; karaciğerdeki glikojen parçalanarak (glikojenoliz) kana glikoz verilir';
      const { choices, answer } = packTextChoices(rng, ans, [
        { text: level === 'Yüksek' ? 'Glukagon salgılanır ve kan şekeri daha da artırılır' : 'İnsülin salgılanır ve kan şekeri düşürülür', diag: 'İnsülin kan şekerini DÜŞÜRÜR, glukagon ise YÜKSELTİR (antagonist çift)!' },
        { text: 'Kalsitonin salgılanarak şeker kemiğe depolanır', diag: 'Kalsitonin kan kalsiyumunu düzenler, glikozu değil.' },
        { text: 'ADH salgılanarak şeker idrarla atılır', diag: 'ADH böbreklerde suyun geri emilimini düzenler.' },
      ]);
      return {
        tag: `Kan Şekeri Homeostazisi (${level} Glikoz)`,
        diagram: { type: 'bio-glucose', level },
        prompt: `Sağlıklı bir bireyde kan glikoz düzeyi normalin **${level === 'Yüksek' ? 'üzerine çıktığında (yemek sonrası)' : 'altına indiğinde (uzun açlık)'}** pankreas nasıl yanıt verir?`,
        hint: level === 'Yüksek' ? 'İnsülin şekeri "içeri" (hücreye) alır.' : 'Glukagon "glikoz gittiğinde" (açlıkta) devreye girer.',
        choices,
        answer,
        steps: [ans],
        mistakeNote: 'Tip 1 diyabette pankreas beta hücreleri tahrip olduğu için insülin üretilemez; Tip 2’de ise hedef hücrelerde insülin direnci gelişir.',
      };
    },
  },
  {
    id: 'endo-thyroid',
    unit: 'endokrin-sistem-ve-homeostazi',
    unitTitle: 'Endokrin Sistem ve Homeostazi',
    lessonId: 'endokrin-sistem-ve-homeostazi/01-hormonlar-ve-geri-bildirim-mekanizmalari',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Tiroksin azalır → hipofiz üzerindeki negatif geri bildirim freni kalkar → TSH yükselir ve tiroit bezi büyür (guatr)',
        [
          { text: 'Tiroksin artar ve TSH sıfırlanır', diag: 'İyot tiroksin molekülünün yapı taşıdır; iyot yoksa tiroksin üretilemez, AZALIR!' },
          { text: 'Hem tiroksin hem TSH düşer', diag: 'Tiroksin düşünce hipofiz daha çok TSH salgılayarak tiroidi zorlar!' },
          { text: 'İyot eksikliği yalnızca kemikleri etkiler', diag: 'İyot tiroit hormonlarının (T₃ ve T₄) sentezi için zorunludur.' },
        ],
      );
      return {
        tag: 'Hipotalamus–Hipofiz–Tiroit Negatif Geri Bildirimi',
        prompt: `Beslenmesinde uzun süre **iyot eksikliği** yaşayan bir bireyde kan **tiroksin** ve **TSH** düzeyleri nasıl değişir?`,
        hint: 'Tiroksin üretilemezse hipofizi durduracak "negatif geri bildirim" sinyali kesilir!',
        choices,
        answer,
        steps: ['İyot eksik → Tiroksin ↓ → Negatif geri bildirim yok → Hipofiz TSH ↑↑ → Tiroit büyür (**basit guatr**).'],
        mistakeNote: 'Sofra tuzlarına iyot eklenmesi basit guatrı önlemek için en etkili halk sağlığı uygulamasıdır.',
      };
    },
  },
  {
    id: 'endo-stress',
    unit: 'endokrin-sistem-ve-homeostazi',
    unitTitle: 'Endokrin Sistem ve Homeostazi',
    lessonId: 'endokrin-sistem-ve-homeostazi/02-hipofiz-tiroit-ve-stres-hormonlari',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Kalp atışı ve kan şekeri artar, bronşlar genişler, göz bebekleri büyür; sindirim ve bağırsak hareketleri yavaşlar',
        [
          { text: 'Sindirim hızlanır, kalp atışı yavaşlar', diag: 'Bu PARASEMPATİK (dinlen ve sindir) tepkisidir! Adrenalin sempatik (savaş ya da kaç) tepkisini tetikler!' },
          { text: 'Göz bebekleri küçülür ve kan şekeri düşer', diag: 'Tehlike anında daha fazla ışık ve kaslara acil glikoz gerekir: göz bebekleri büyür, şeker yükselir!' },
          { text: 'Tüm organlar aynı anda yavaşlar', diag: 'Kan akışı sindirimden çekilip iskelet kaslarına ve kalbe yönlendirilir.' },
        ],
      );
      return {
        tag: 'Adrenalin & Savaş-ya-da-Kaç Tepkisi',
        prompt: `Ani bir tehlike karşısında böbrek üstü bezi özünden (medulla) kana hızla **adrenalin (epinefrin)** salgılandığında vücutta hangi tepkiler görülür?`,
        hint: 'Aslandan kaçarken hangisine acil ihtiyacın var: kaslara kan/şeker mi, yoksa öğle yemeğini sindirmek mi?',
        choices,
        answer,
        steps: ['Sempatik uyarı + adrenalin: Nabız ↑, kan şekeri ↑, bronşlar genişler, sindirim ↓.'],
        mistakeNote: 'Uzun süreli kronik streste ise böbrek üstü kabuğundan (korteks) **kortizol** salgılanır.',
      };
    },
  },

  // ── 18. DESTEK, HAREKET VE KAS FİZYOLOJİSİ ──────────────────────────────
  {
    id: 'musc-sarcom',
    unit: 'destek-hareket-ve-kas-fizyolojisi',
    unitTitle: 'Destek, Hareket ve Kas Fizyolojisi',
    lessonId: 'destek-hareket-ve-kas-fizyolojisi/02-kas-cesitleri-ve-sarkomer-yapisi',
    difficulty: 1,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'A bandı (miyozin boyu) ve aktin boyu SABİT kalır; I bandı, H bandı ve sarkomer boyu KISALIR',
        [
          { text: 'A bandı kısalır, H bandı genişler', diag: 'A bandı miyozin ipliğinin boyuna eşittir ve kasılma sırasında ASLA kısalmaz!' },
          { text: 'Z çizgileri birbirinden uzaklaşır', diag: 'Kasılma sırasında aktinler merkeze kaydığı için Z çizgileri birbirine YAKLAŞIR!' },
          { text: 'Kasın toplam hacmi yarıya iner', diag: 'Kas kasılırken boyu kısalır ama eni kalınlaştığı için toplam kas hacmi değişmez!' },
        ],
      );
      return {
        tag: 'Huxley Kayan İplikler & Sarkomer Bantları',
        diagram: { type: 'bio-sarcom', contracted: true },
        prompt: `Çizgili bir iskelet kası **kasılırken** sarkomerdeki bantların ve protein ipliklerinin boyunda nasıl bir değişim gözlenir?`,
        hint: 'Protein iplikleri (aktin ve miyozin) büzülmez, yalnızca birbirinin içine kayar!',
        choices,
        answer,
        steps: ['Z çizgileri yaklaşır → Sarkomer, I bandı ve H bandı kısalır; **A bandı, aktin ve miyozin boyu değişmez**.'],
        mistakeNote: 'Sınavların klasik sorusudur: "Kasılırken değişmeyenler = A bandı, aktin boyu, miyozin boyu, kas hacmi!"',
      };
    },
  },
  {
    id: 'musc-ca',
    unit: 'destek-hareket-ve-kas-fizyolojisi',
    unitTitle: 'Destek, Hareket ve Kas Fizyolojisi',
    lessonId: 'destek-hareket-ve-kas-fizyolojisi/03-kas-kasilmasi-atp-ve-kalsiyum',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Hem kasılma (miyozin başlarının aktini çekmesi) hem gevşeme (Ca²⁺’un sarkoplazmik retikuluma aktif pompalanması ve miyozinin ayrılması) için ATP harcanır',
        [
          { text: 'ATP yalnızca kasılma sırasında harcanır, gevşeme tamamen pasiftir', diag: 'Büyük tuzak! Ölüm katılığı (rigor mortis) ATP bittiğinde miyozin başlarının aktinden AYRILAMAMASI yüzünden oluşur!' },
          { text: 'Kas hücreleri ATP kullanmaz, sadece kreatin fosfatla çalışır', diag: 'Kreatin fosfat doğrudan kasılma yapmaz; ADP’den hızla ATP yeniler.' },
          { text: 'Sadece düz kaslar ATP harcar', diag: 'Tüm kas çeşitleri (çizgili, düz, kalp) hem kasılma hem gevşemede ATP harcar.' },
        ],
      );
      return {
        tag: 'Kas Kasılması, Gevşemesi & Ölüm Katılığı (ATP)',
        prompt: `İskelet kasında **ATP** tüketimi ve **ölüm katılığı (rigor mortis)** ile ilgili doğru ifade hangisidir?`,
        hint: 'Miyozin başının aktinden kopabilmesi için yeni bir ATP molekülünün bağlanması şarttır!',
        choices,
        answer,
        steps: ['ATP hem kasılmada hem gevşemede ($\text{Ca}^{2+}$ geri pompalama + çapraz köprü ayrılması) zorunludur.'],
        mistakeNote: 'Egzersizde enerji kullanım sırası: Hazır ATP → Kreatin Fosfat → Glikojen (oksijenli solunum / laktik fermantasyon).',
      };
    },
  },
  {
    id: 'musc-bone',
    unit: 'destek-hareket-ve-kas-fizyolojisi',
    unitTitle: 'Destek, Hareket ve Kas Fizyolojisi',
    lessonId: 'destek-hareket-ve-kas-fizyolojisi/01-iskelet-sistemi-kemik-ve-eklemler',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Osteoblastlar yeni kemik dokusu yapar (kalsitonin destekler); osteoklastlar kemiği yıkıp kana Ca²⁺ verir (parathormon uyarır)',
        [
          { text: 'Osteoklastlar kemik yapar, osteoblastlar kemik yıkar', diag: 'Pratik kodlama: OsteoBlast = Build (inşa eder), OsteoKlast = Kırar/yıkar!' },
          { text: 'Kemikler tamamen ölü kalsiyum bloklarıdır, hiç yenilenmez', diag: 'Kemik canlı ve damarlı bir bağ dokusudur; iskeletimiz yaklaşık her 7–10 yılda tamamen yenilenir.' },
          { text: 'D vitamini kemikten kalsiyum çalar', diag: 'D vitamini bağırsaklardan kalsiyum emilimini artırarak kemik mineralleşmesini destekler.' },
        ],
      );
      return {
        tag: 'Kemik Yenilenmesi: Osteoblast vs. Osteoklast',
        prompt: `Kemik dokusunun yaşam boyu yenilenmesi ve kan kalsiyum dengesinde **osteoblast** ile **osteoklast** hücrelerinin rolleri nedir?`,
        hint: '"Blast" yapım (build), "Klast" yıkım (kırma)!',
        choices,
        answer,
        steps: ['Osteoblast = kemik yapımı; Osteoklast = kemik yıkımı (kan $\\text{Ca}^{2+}$ düzenlenmesi).'],
        mistakeNote: 'Yaşlılıkta osteoklast etkinliği osteoblastı geçtiğinde kemik yoğunluğu azalır (**osteoporoz**).',
      };
    },
  },

  // ── 19. SİNDİRİM SİSTEMİ VE BESLENME ────────────────────────────────────
  {
    id: 'dig-organ',
    unit: 'sindirim-sistemi-ve-beslenme',
    unitTitle: 'Sindirim Sistemi ve Beslenme',
    lessonId: 'sindirim-sistemi-ve-beslenme/01-mekanik-ve-kimyasal-sindirim-enzimleri',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { organ: 'Ağız' as const, ph: 7, ans: 'Nişasta ve glikojen (tükürük amilazı / pityalin ile maltoz ve dekstrine)', w1: 'Proteinler (pepsin ile)', w2: 'Trigliserit yağlar (lipaz ile)', w3: 'Selüloz (selülaz ile)' },
        { organ: 'Mide' as const, ph: 2, ans: 'Proteinler (asidik ortamda aktifleşen pepsin ile küçük polipeptitlere)', w1: 'Nişasta (amilaz ile)', w2: 'Yağlar (safra ile kimyasal)', w3: 'DNA ve RNA (nükleaz ile)' },
        { organ: 'İnce Bağırsak' as const, ph: 8, ans: 'Karbonhidrat, protein, yağ ve nükleik asitlerin TAMAMI (pankreas + bağırsak enzimleri)', w1: 'Yalnızca su ve mineraller', w2: 'Yalnızca proteinler', w3: 'Kimyasal sindirim olmaz, sadece emilim olur' },
      ]);
      const { choices, answer } = packTextChoices(rng, cfg.ans, [
        { text: cfg.w1, diag: 'Ağızda karbonhidrat, midede protein, ince bağırsakta tüm besinler kimyasal sindirime uğrar!' },
        { text: cfg.w2, diag: 'Her sindirim organının optimum pH ve enzim profilini kontrol et!' },
        { text: cfg.w3, diag: 'İnsanlarda selülozu sindiren enzim yoktur; ince bağırsak ise kimyasal sindirimin ana merkezidir.' },
      ]);
      return {
        tag: `${cfg.organ} Kimyasal Sindirimi (pH ≈ ${cfg.ph})`,
        diagram: { type: 'bio-digest', organ: cfg.organ, ph: cfg.ph },
        prompt: `İnsan sindirim sisteminde **${cfg.organ}** ($\\text{pH} \\approx ${cfg.ph}$) ortamında kimyasal olarak sindirilen temel besin grubu hangisidir?`,
        hint: 'Ağız = Nişasta (pH 7), Mide = Protein (pH 2), İnce Bağırsak = Hepsi (pH 8).',
        choices,
        answer,
        steps: [`**${cfg.organ}** ($\\text{pH} \\approx ${cfg.ph}$): ${cfg.ans}.`],
        mistakeNote: 'Mide asidi (HCl) tükürük amilazını denatüre ettiği için nişasta sindirimi midede durur, ince bağırsakta pankreas amilazıyla devam eder.',
      };
    },
  },
  {
    id: 'dig-bile',
    unit: 'sindirim-sistemi-ve-beslenme',
    unitTitle: 'Sindirim Sistemi ve Beslenme',
    lessonId: 'sindirim-sistemi-ve-beslenme/02-karaciger-pankreas-ve-safra',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Safra sıvısı sindirim enzimi İÇERMEZ; büyük yağ damlalarını küçük damlacıklara bölerek (emülsifikasyon) pankreas lipazının yüzey alanını artırır',
        [
          { text: 'Safra kesesi safra üretir ve yağları kimyasal olarak gliserole parçalar', diag: 'İki tuzak birden! 1) Safrayı safra kesesi değil KARACİĞER üretir (kese sadece depolar), 2) Safra kimyasal değil MEKANİK sindirim yapar!' },
          { text: 'Safra mide asidini artırır', diag: 'Safra bazik (alkali) yapısıyla onikiparmak bağırsağında asidik kimusu nötralize etmeye yardımcı olur.' },
          { text: 'Safra proteinlerin sindirimini başlatır', diag: 'Safra yağların mekanik emülsifikasyonundan sorumludur.' },
        ],
      );
      return {
        tag: 'Karaciğer, Safra & Yağ Emülsifikasyonu',
        prompt: `Karaciğerde üretilip safra kesesinde depolanan **safra sıvısının** sindirimdeki gerçek görevi nedir?`,
        hint: 'Safra = biyolojik deterjan (enzimsiz mekanik parçalama)!',
        choices,
        answer,
        steps: ['Safra enzim içermez; yağları emülsifiye edip lipaz enziminin tepkime hızını katlar.'],
        mistakeNote: 'Safra tuzları ayrıca yağda çözünen A, D, E, K vitaminlerinin emilimini kolaylaştırır.',
      };
    },
  },
  {
    id: 'dig-villus',
    unit: 'sindirim-sistemi-ve-beslenme',
    unitTitle: 'Sindirim Sistemi ve Beslenme',
    lessonId: 'sindirim-sistemi-ve-beslenme/03-ince-bagirsakta-emilim-ve-mikrobiyota',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Glikoz ve amino asitler kan kılcalları → kapı toplardamarı → karaciğer; yağlar (şilomikron) ise lenf kılcalı → göğüs kanalı yoluyla taşınır',
        [
          { text: 'Tüm sindirim ürünleri doğrudan aort atardamarına emilir', diag: 'Emilim kılcal damarlarla olur; üstelik suda çözünenler kan, yağlar ise lenf yolunu izler!' },
          { text: 'Glikoz lenf kılcalıyla, yağlar kapı toplardamarıyla taşınır', diag: 'İki yolu tam ters aldın! Suda çözünenler (glikoz, AA, B/C) = Kan; Yağlar (şilomikron, A/D/E/K) = Lenf!' },
          { text: 'Emilimin %95’i midede gerçekleşir', diag: 'Besin emiliminin neredeyse tamamı villus ve mikrovilluslarla kaplı ince bağırsakta gerçekleşir.' },
        ],
      );
      return {
        tag: 'Villus Emilim Rotaları: Kan vs. Lenf',
        prompt: `İnce bağırsak villuslarından emilen **glikoz/amino asitler** ile **yağ sindirim ürünlerinin (şilomikron)** kana karışma yolları nasıl ayrılır?`,
        hint: 'Karaciğere ilk uğrayanlar kan yoluyla, kalbe sol köprücük altından katılanlar lenf yoluyla gider.',
        choices,
        answer,
        steps: ['Glikoz & Amino Asit → Kan kılcalı → Kapı toplardamarı → Karaciğer; Şilomikron → Lenf kılcalı (lakteal) → Göğüs kanalı.'],
        mistakeNote: 'İki yol ilk kez kalbin sağ kulakçığında (alt ve üst ana toplardamarların birleştiği yerde) buluşur.',
      };
    },
  },

  // ── 20. DOLAŞIM VE BAĞIŞIKLIK SİSTEMİ ───────────────────────────────────
  {
    id: 'circ-co',
    unit: 'dolasim-ve-bagisiklik-sistemi',
    unitTitle: 'Dolaşım ve Bağışıklık Sistemi',
    lessonId: 'dolasim-ve-bagisiklik-sistemi/01-kalp-dongusu-ve-kan-basinci',
    difficulty: 1,
    build: (rng) => {
      const cfg = rng.pick([
        { hr: 70, sv: 70, co: 4.9 },
        { hr: 80, sv: 75, co: 6.0 },
        { hr: 120, sv: 100, co: 12.0 },
      ]);
      const { choices, answer } = packChoices(
        rng,
        cfg.co,
        [
          { val: Number((cfg.co / 2).toFixed(1)), diag: 'İkiye bölmene gerek yok: $\\text{CO} = \\text{HR} \\times \\text{SV} / 1000$!' },
          { val: Number((cfg.co * 2).toFixed(1)), diag: 'İkiyle çarptın; $\\text{HR} \\times \\text{SV}$ doğrudan dakika hacmini ($\\text{mL/dk}$) verir!' },
          { val: Number(((cfg.hr + cfg.sv) / 20).toFixed(1)), diag: 'Toplama değil çarpma yapmalısın: $\\text{CO} = \\text{HR} \\times \\text{SV}$.' },
        ],
        'L/dk',
        1,
      );
      return {
        tag: 'Kalp Debisi (Cardiac Output) Hesabı',
        diagram: { type: 'bio-cardiac', hr: cfg.hr, sv: cfg.sv },
        prompt: `Kalp atım hızı **$\\text{HR} = ${cfg.hr}\\ \\text{atım/dk}$** ve atım hacmi **$\\text{SV} = ${cfg.sv}\\ \\text{mL}$** olan bir bireyin **kalp debisi ($\\text{CO}$)** kaç $\\text{L/dk}$’dır?`,
        hint: '$\\text{CO} = \\text{HR} \\times \\text{SV}$ ($1\\ \\text{L} = 1000\\ \\text{mL}$).',
        choices,
        answer,
        steps: [`$\\text{CO} = ${cfg.hr} \\times ${cfg.sv} = ${cfg.hr * cfg.sv}\\ \\text{mL/dk} = ${fmt(cfg.co, 1)}\\ \\text{L/dk}$.`],
        mistakeNote: 'Egzersiz sırasında hem nabız hem atım hacmi artarak kalp debisi $5\\ \\text{L/dk}$’dan $20\\text{–}25\\ \\text{L/dk}$’ya çıkabilir!',
      };
    },
  },
  {
    id: 'circ-bohr',
    unit: 'dolasim-ve-bagisiklik-sistemi',
    unitTitle: 'Dolaşım ve Bağışıklık Sistemi',
    lessonId: 'dolasim-ve-bagisiklik-sistemi/02-kan-dokusu-hemoglobin-ve-lenf-sistemi',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Eğri sağa kayar (Bohr etkisi): hemoglobinin O₂ ilgisi azalır ve aktif kasa daha fazla O₂ bırakılır',
        [
          { text: 'Eğri sola kayar ve hemoglobin O₂’yi hiç bırakmaz', diag: 'Sola kayma düşük sıcaklık/yüksek pH’ta (akciğerlerde veya fetal hemoglobinde) olur; asidik kasta sağa kayar!' },
          { text: 'pH düşüşü hemoglobini etkilemez', diag: 'Artan H⁺ ve CO₂ hemoglobinin yapısını değiştirerek O₂ bırakımını hızlandırır (Bohr etkisi).' },
          { text: 'Hemoglobin oksijen yerine yalnızca azot taşır', diag: 'Hemoglobin 4 hem grubuyla tersinir olarak O₂ bağlar.' },
        ],
      );
      return {
        tag: 'Hemoglobin O₂ Ayrışma Eğrisi & Bohr Etkisi',
        prompt: `Hızlı koşan bir sporcunun bacak kaslarında $\\text{CO}_2$ ve laktik asit birikip kan **pH’ı $7{,}4$’ten $7{,}2$’ye düştüğünde** hemoglobin $\\text{O}_2$ ayrışma eğrisine ne olur?`,
        hint: 'Asidik, sıcak ve aktif çalışan kasın oksijene acil ihtiyacı vardır!',
        choices,
        answer,
        steps: ['Düşük pH ve yüksek sıcaklık eğriyi **sağa kaydırır (Bohr etkisi)** → aktif kasa daha çok $\\text{O}_2$ teslim edilir.'],
        mistakeNote: 'Fetal hemoglobin (HbF) eğrisi anneden sola kayıktır; bu sayede fetüs plasentadan annenin oksijenini kolayca çeker.',
      };
    },
  },
  {
    id: 'circ-vaccine',
    unit: 'dolasim-ve-bagisiklik-sistemi',
    unitTitle: 'Dolaşım ve Bağışıklık Sistemi',
    lessonId: 'dolasim-ve-bagisiklik-sistemi/03-bagisiklik-sistemi-ve-asilar',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Aşı aktif yapay bağışıklık sağlar (kendi bellek B/T hücrelerimizi üretir, uzun ömürlü); serum ise hazır antikor verir (pasif bağışıklık, kısa süreli)',
        [
          { text: 'Aşı hazır antikor içerir ve sadece tedavi için kullanılır', diag: 'Hazır antikor içeren ve tedavi amaçlı acil verilen SERUMDUR! Aşı zayıflatılmış/mRNA antijen içerir ve koruyucudur!' },
          { text: 'Serum ömür boyu süren bağışıklık belleği oluşturur', diag: 'Serumda vücudun kendi B hücreleri uyarılmadığı için bellek hücresi oluşmaz; koruma haftalarla sınırlıdır.' },
          { text: 'Aşı ve serum tamamen aynı biyolojik mekanizmadır', diag: 'Aşı = Aktif (uzun süreli, koruyucu), Serum = Pasif (kısa süreli, tedavi edici).' },
        ],
      );
      return {
        tag: 'Aşı (Aktif) vs. Serum (Pasif) Bağışıklık',
        prompt: `Bağışıklık sisteminde **aşı** ile **serum** arasındaki temel biyolojik fark hangisidir?`,
        hint: 'Aşı bağışıklık sistemine "antrenman" yaptırır; serum acil "hazır destek" verir.',
        choices,
        answer,
        steps: ['**Aşı** → antijen verir → aktif bağışıklık + bellek hücresi (uzun süreli); **Serum** → hazır antikor verir → pasif bağışıklık (kısa süreli).'],
        mistakeNote: 'İkincil yanıt (bellek hücreleri sayesinde) birincil yanıttan hem günlerce daha hızlı hem 10–100 kat daha güçlüdür.',
      };
    },
  },

  // ── 21. SOLUNUM VE BOŞALTIM SİSTEMİ ─────────────────────────────────────
  {
    id: 'excr-nephron',
    unit: 'solunum-ve-bosaltim-sistemi',
    unitTitle: 'Solunum ve Boşaltım Sistemi',
    lessonId: 'solunum-ve-bosaltim-sistemi/02-nefron-suzulme-geri-emilim-ve-salgilama',
    difficulty: 1,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Proksimal tüp — sağlıklı bireyde süzülen glikoz ve amino asitlerin %100’ü burada kana geri emilir',
        [
          { text: 'Glomerulus — glikoz hiç süzülmez', diag: 'Glikoz küçük moleküldür ve glomerulustan Bowman kapsülüne kolayca süzülür; sonra proksimal tüpte %100 geri emilir!' },
          { text: 'Toplama kanalı — glikoz yalnızca ADH ile emilir', diag: 'ADH toplama kanalında suyu geri emer; glikoz çok daha önce proksimal tüpte tamamen emilir.' },
          { text: 'İdrar kesesi — mesane duvarı glikozu emer', diag: 'Mesane yalnızca idrarı depolar, geri emilim yapmaz.' },
        ],
      );
      return {
        tag: 'Nefronda Glikozun %100 Geri Emilimi',
        diagram: { type: 'bio-nephron', stage: 'Proksimal Tüp' },
        prompt: `Sağlıklı bir insanın böbrek nefronunda Bowman kapsülüne süzülen **glikoz ve amino asitlerin %100’ü** hangi nefron bölümünde kana geri emilir?`,
        hint: 'Bowman kapsülünden hemen sonra gelen ilk kıvrımlı borucuk!',
        choices,
        answer,
        steps: ['**Proksimal tüp** aktif taşıma ve sekonder aktif taşıma ile glikozun tamamını geri kurtarır.'],
        mistakeNote: 'Kan şekeri böbrek eşik değerini (~180 mg/dL) aşarsa (diyabet) taşıyıcılar doyar ve idrarda glikoz görülür.',
      };
    },
  },
  {
    id: 'excr-boyle',
    unit: 'solunum-ve-bosaltim-sistemi',
    unitTitle: 'Solunum ve Boşaltım Sistemi',
    lessonId: 'solunum-ve-bosaltim-sistemi/01-akciger-mekanigi-ve-gaz-alisverisi',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Diyafram kası kasılıp düzleşir, kaburgalar yukarı kalkar → göğüs hacmi artar → akciğer içi basınç düşer ve hava içeri dolar',
        [
          { text: 'Akciğer kasları doğrudan kasılıp havayı emer', diag: 'Akciğerlerin kendi iskelet kası yoktur! Havayı çeken diyafram ve kaburgalar arası kaslardır.' },
          { text: 'Diyafram gevşeyip kubbeleşir → hacim artar', diag: 'Diyafram gevşediğinde yukarı kubbeleşir, göğüs hacmini KÜÇÜLTÜR ve nefes vermeyi (ekspirasyon) sağlar!' },
          { text: 'Akciğer içi basınç dış atmosferden yüksek hâle gelir', diag: 'Hava yüksek basınçtan düşük basınca akar; nefes almak için iç basınç dışarıdan DÜŞÜK olmalıdır.' },
        ],
      );
      return {
        tag: 'Soluk Alma (İnspirasyon) & Boyle Yasası',
        prompt: `İnsanda **soluk alma (inspirasyon)** sırasında havanın akciğerlere dolmasını sağlayan fiziksel mekanizma hangisidir?`,
        hint: 'Boyle Yasası ($P \\cdot V = \\text{sabit}$): Hacim büyürse basınç düşer!',
        choices,
        answer,
        steps: ['Diyafram kasılır (düzleşir) → $V \\uparrow \\implies P_{\\text{iç}} < P_{\\text{atm}}$ → hava alveollere akar.'],
        mistakeNote: 'Alveollerdeki $\\text{O}_2$ ve $\\text{CO}_2$ değişimi ATP harcanmadan tamamen pasif **difüzyonla** (kısmi basınç farkıyla) olur.',
      };
    },
  },
  {
    id: 'excr-adh',
    unit: 'solunum-ve-bosaltim-sistemi',
    unitTitle: 'Solunum ve Boşaltım Sistemi',
    lessonId: 'solunum-ve-bosaltim-sistemi/03-ozmoregulasyon-adh-ve-aldosteron',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Kan ozmolaritesi artar → hipofiz arka lobundan ADH salgısı artar → toplama kanalından su geri emilimi yükselir → az ve derişik (koyu) idrar oluşur',
        [
          { text: 'ADH salgısı durur ve bol sulu idrar çıkarılır', diag: 'Bol sulu idrar aşırı su içildiğinde (düşük ADH) olur! Susuzlukta vücut suyu tutmak için ADH’ı ARTIRIR!' },
          { text: 'Aldosteron suyu dışarı atar', diag: 'Aldosteron $\\text{Na}^+$ geri emilimini (ve beraberinde suyu) artırarak kan basıncını korur.' },
          { text: 'Glomerulus süzülmesi tamamen durur', diag: 'Böbrek süzmeye devam eder ama ADH toplama kanalında akuaporinlerle suyu geri çeker.' },
        ],
      );
      return {
        tag: 'ADH (Vazopressin) & Su Dengesi',
        prompt: `Sıcak bir yaz gününde saatlerce su içmeden koşan ve çok terleyen bir sporcuda **ADH hormonu** ve **idrar özellikleri** nasıl değişir?`,
        hint: 'Vücut su kaybettiğinde suyu içeride tutacak "su koruyucu" hormonu devreye sokar!',
        choices,
        answer,
        steps: ['Terleme → Kan ozmolaritesi ↑ → **ADH ↑** → Akuaporinler açılır → Su geri emilir → **Az ve yoğun (hipertonik) idrar**.'],
        mistakeNote: 'Alkol ADH salgısını baskıladığı için böbreklerden aşırı su kaybına ve dehidrasyona yol açar.',
      };
    },
  },

  // ── 22. ÜREME VE EMBRİYONİK GELİŞİM ─────────────────────────────────────
  {
    id: 'dev-lh',
    unit: 'ureme-ve-embriyonik-gelisim',
    unitTitle: 'Üreme ve Embriyonik Gelişim',
    lessonId: 'ureme-ve-embriyonik-gelisim/01-gametogenez-ve-menstrual-dongu-hormonlari',
    difficulty: 1,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        '14. günde ani LH (Luteinize Edici Hormon) zirvesi — olgun folikülün çatlayıp yumurtayı bırakmasını (ovülasyon) tetikler',
        [
          { text: 'Progesteronun 14. günde aniden sıfırlanması', diag: 'Progesteron ovülasyon SONRASINDA (luteal fazda) korpus luteum tarafından salgılanıp yükselir!' },
          { text: '1. günde FSH’ın tamamen kesilmesi', diag: 'FSH döngünün başında (folikül evresinde) yeni foliküllerin büyümesini uyarır.' },
          { text: 'Adrenalin zirvesi', diag: 'Ovülasyonu hipofiz ön lobundan salgılanan LH zirvesi tetikler.' },
        ],
      );
      return {
        tag: 'Menstrual Döngü & 14. Gün Ovülasyon Zirvesi',
        diagram: { type: 'bio-menstr', day: 14 },
        prompt: `28 günlük tipik bir menstrual döngüde yaklaşık **14. günde ovülasyonu (yumurtlamayı)** doğrudan tetikleyen hormonal olay nedir?`,
        hint: 'Grafikte 14. günde en keskin tepeyi yapan hipofiz hormonu!',
        choices,
        answer,
        steps: ['Yükselen östrojenin pozitif geri bildirimiyle oluşan ani **LH zirvesi** ovülasyonu ve korpus luteum oluşumunu başlatır.'],
        mistakeNote: 'Döllenme olmazsa korpus luteum geriler, progesteron düşer ve endometriyum dökülür (menstrüasyon).',
      };
    },
  },
  {
    id: 'dev-germ',
    unit: 'ureme-ve-embriyonik-gelisim',
    unitTitle: 'Üreme ve Embriyonik Gelişim',
    lessonId: 'ureme-ve-embriyonik-gelisim/02-dollenme-segmentasyon-ve-gastrulasyon',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { layer: 'Ektoderm', ans: 'Beyin, omurilik (sinir sistemi) ve deri epidermisi', w1: 'Kalp, kaslar ve kemikler', w2: 'Akciğer ve bağırsak iç yüzeyi', w3: 'Yalnızca alyuvarlar' },
        { layer: 'Mezoderm', ans: 'İskelet kasları, kemikler, kalp, kan damarları ve böbrekler', w1: 'Sinir sistemi ve saç', w2: 'Mide ve bağırsak iç epitel tabakası', w3: 'Yalnızca göz merceği' },
        { layer: 'Endoderm', ans: 'Sindirim ve solunum kanallarının iç epitel örtüsü, karaciğer ve pankreas', w1: 'Beyin ve omurilik', w2: 'İskelet kemikleri ve kalp kası', w3: 'Deri epidermisi ve tırnaklar' },
      ]);
      const { choices, answer } = packTextChoices(rng, cfg.ans, [
        { text: cfg.w1, diag: 'Ektoderm (dış) = sinir/deri; Mezoderm (orta) = kas/kemik/dolaşım; Endoderm (iç) = sindirim/solunum iç yüzeyi!' },
        { text: cfg.w2, diag: 'Germ tabakalarının iç–orta–dış yerleşimini hatırla!' },
        { text: cfg.w3, diag: 'Her tabaka birden fazla büyük organ sistemini oluşturur.' },
      ]);
      return {
        tag: `Gastrulasyon: ${cfg.layer} Tabakası`,
        prompt: `Embriyonik gastrulasyon sonucu oluşan **${cfg.layer}** germ tabakasından aşağıdaki yapılardan hangileri gelişir?`,
        hint: 'Ekto = dış, Mezo = orta, Endo = iç boru (sindirim/solunum)!',
        choices,
        answer,
        steps: [`**${cfg.layer}** → ${cfg.ans}.`],
        mistakeNote: 'Segmentasyon (zigot → morula → blastula) sırasında hücre sayısı hızla artar ama embriyonun toplam hacmi büyümez.',
      };
    },
  },
  {
    id: 'dev-stem',
    unit: 'ureme-ve-embriyonik-gelisim',
    unitTitle: 'Üreme ve Embriyonik Gelişim',
    lessonId: 'ureme-ve-embriyonik-gelisim/03-plasenta-kok-hucreler-ve-fetal-gelisim',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Tüm vücut hücreleri aynı DNA’ya sahiptir; farklılaşma her dokuda farklı gen setlerinin açılıp kapatılmasıyla (diferansiyel gen ifadesi) gerçekleşir',
        [
          { text: 'Nöronlar kas genlerini, kas hücreleri nöron genlerini DNA’larından siler', diag: 'Hücreler DNA’larını kaybetmez! Klon koyun Dolly’nin tek bir erişkin meme hücresinden doğması tüm DNA’nın korunduğunu kanıtladı!' },
          { text: 'Her organ farklı kromozom sayısına sahiptir', diag: 'Tüm somatik vücut hücrelerimiz $2n = 46$ kromozomlu aynı genomu taşır.' },
          { text: 'Farklılaşmayı yalnızca mitokondri sayısı belirler', diag: 'Farklılaşmayı transkripsiyon faktörleri ve epigenetik gen düzenlemesi yönetir.' },
        ],
      );
      return {
        tag: 'Hücresel Farklılaşma & Kök Hücreler',
        prompt: `Tek bir zigottan türeyen bir insan **nöronu** ile bir **karaciğer hücresinin** yapı ve görevce tamamen farklı olmasının moleküler nedeni nedir?`,
        hint: 'Aynı yemek kitabına (DNA) sahipler ama farklı sayfaları (genleri) okuyorlar!',
        choices,
        answer,
        steps: ['Genom aynıdır; **diferansiyel gen ifadesi** (farklı genlerin transkripsiyonu) hücre tiplerini yaratır.'],
        mistakeNote: 'Embriyonik kök hücreler pluripotenttir; erişkin kemik iliği kök hücreleri ise multipotenttir.',
      };
    },
  },

  // ── 23. POPÜLASYON VE KOMÜNİTE EKOLOJİSİ ─────────────────────────────────
  {
    id: 'eco-logistic',
    unit: 'populasyon-ve-komunite-ekolojisi',
    unitTitle: 'Popülasyon ve Komünite Ekolojisi',
    lessonId: 'populasyon-ve-komunite-ekolojisi/01-populasyon-dinamigi-j-ve-s-buyume',
    difficulty: 1,
    build: (rng) => {
      const K = rng.pick([400, 600, 1000, 1200]);
      const half = K / 2;
      const { choices, answer } = packChoices(
        rng,
        half,
        [
          { val: K, diag: '$N = K$ noktasında taşıma kapasitesi dolmuştur ve büyüme hızı ($dN/dt$) SIFIRDIR!' },
          { val: K / 4, diag: 'Maksimum lojistik büyüme hızı $K/4$’te değil, tam ortada ($K/2$) gerçekleşir!' },
          { val: 2 * K, diag: 'Popülasyon uzun vadede taşıma kapasitesinin ($K$) iki katına çıkamaz.' },
        ],
        'birey',
        0,
      );
      return {
        tag: 'Lojistik (S) Büyüme & Maksimum Artış (K/2)',
        diagram: { type: 'bio-popgrow', K },
        prompt: `Taşıma kapasitesi **$K = ${K}$ birey** olan bir gölde lojistik (S tipi) büyüyen balık popülasyonunun **büyüme hızı ($dN/dt$)** hangi birey sayısında en yüksektir?`,
        hint: 'Lojistik denklem $dN/dt = rN(1 - N/K)$ simetrik bir paraboldür; zirvesi $K/2$’dedir!',
        choices,
        answer,
        steps: [`Maksimum büyüme hızı $N = \\frac{K}{2} = \\frac{${K}}{2} = ${half}$ bireyde gerçekleşir.`],
        mistakeNote: 'Sürdürülebilir balıkçılıkta popülasyonun $K/2$ civarında tutulması maksimum yenilenme hızı sağlar.',
      };
    },
  },
  {
    id: 'eco-symbiosis',
    unit: 'populasyon-ve-komunite-ekolojisi',
    unitTitle: 'Popülasyon ve Komünite Ekolojisi',
    lessonId: 'populasyon-ve-komunite-ekolojisi/02-av-avci-dinamigi-ve-simbiyoz',
    difficulty: 2,
    build: (rng) => {
      const cfg = rng.pick([
        { pair: 'Mutualizm (+/+)', ans: 'Liken (alg fotosentezle besin verir, mantar su ve mineral sağlar)', w1: 'Ökse otu ve elma ağacı (+/−)', w2: 'Köpekbalığı ve vantuzlu remora balığı (+/0)', w3: 'Aslan ve ceylan' },
        { pair: 'Kommensalizm (+/0)', ans: 'Köpekbalığına tutunup artıklarla beslenen remora balığı (köpekbalığı etkilenmez)', w1: 'Baklagil ve Rhizobium bakterisi (+/+)', w2: 'Sivrisinek ve insan (+/−)', w3: 'Vaşak ve tavşan' },
      ]);
      const { choices, answer } = packTextChoices(rng, cfg.ans, [
        { text: cfg.w1, diag: 'Mutualizm (+/+), Kommensalizm (+/0), Parazitizm (+/−) işaretlerini kontrol et!' },
        { text: cfg.w2, diag: 'İki tarafın kâr/zarar/nötr durumunu tekrar eşleştir!' },
        { text: cfg.w3, diag: 'Bu bir av–avcı (predasyon) ilişkisidir.' },
      ]);
      return {
        tag: `Simbiyotik İlişkiler: ${cfg.pair}`,
        prompt: `Aşağıdaki türler arası etkileşimlerden hangisi **${cfg.pair}** ilişkisine örnektir?`,
        hint: 'Mutualizm: ikisi de yarar (+/+); Kommensalizm: biri yarar, diğeri nötr (+/0); Parazitizm: (+/−).',
        choices,
        answer,
        steps: [`**${cfg.pair}**: ${cfg.ans}.`],
        mistakeNote: 'Amensalizmde (−/0) bir tür diğerine zarar verirken kendisi etkilenmez (ör. ceviz ağacının juglon salgılaması).',
      };
    },
  },
  {
    id: 'eco-succession',
    unit: 'populasyon-ve-komunite-ekolojisi',
    unitTitle: 'Popülasyon ve Komünite Ekolojisi',
    lessonId: 'populasyon-ve-komunite-ekolojisi/03-komunite-yapisi-ekolojik-nis-ve-suksesyon',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Birincil süksesyon toprağın hiç olmadığı çıplak kaya/lavda likenlerle başlar (yüzyıllar sürer); ikincil süksesyon toprağın kaldığı yangın/sel alanında çok daha hızlı gelişir',
        [
          { text: 'Birincil süksesyon her zaman orman yangınından sonra başlar', diag: 'Yangın sonrası toprak hâlâ vardır → İKİNCİL süksesyon! Birincil süksesyon toprak yokken (buzul çekilmesi, volkanik ada) başlar!' },
          { text: 'İkincil süksesyonda likenler kayayı bin yılda toprağa çevirir', diag: 'Toprak oluşumu birincil süksesyonun öncü (liken/yosun) aşamasıdır.' },
          { text: 'Süksesyon boyunca biyoçeşitlilik sürekli azalır', diag: 'Öncü evreden klimaks komüniteye doğru biyokütle ve tür çeşitliliği artar.' },
        ],
      );
      return {
        tag: 'Birincil vs. İkincil Ekolojik Süksesyon',
        prompt: `Ekolojide **birincil süksesyon** ile **ikincil süksesyon** arasındaki en temel fark nedir?`,
        hint: 'Başlangıçta TOPRAK var mı, yok mu?',
        choices,
        answer,
        steps: ['Toprak YOK (çıplak kaya) → **Birincil süksesyon**; Toprak VAR (yangın sonrası) → **İkincil süksesyon**.'],
        mistakeNote: 'Süksesyonun dengeli ve olgun son aşamasına **klimaks komünite** denir.',
      };
    },
  },

  // ── 24. EKOSİSTEM EKOLOJİSİ VE BİYOÇEŞİTLİLİK ────────────────────────────
  {
    id: 'sys-pyramid',
    unit: 'ekosistem-ekolojisi-ve-biyocesitlilik',
    unitTitle: 'Ekosistem Ekolojisi ve Biyoçeşitlilik',
    lessonId: 'ekosistem-ekolojisi-ve-biyocesitlilik/01-besin-zinciri-ve-yuzde-on-enerji-piramidi',
    difficulty: 1,
    build: (rng) => {
      const prod = rng.pick([10000, 20000, 50000, 80000]);
      const ans = prod / 100;
      const { choices, answer } = packChoices(
        rng,
        ans,
        [
          { val: prod / 10, diag: 'Bu 1. tüketicilerin (otçullar) enerjisidir! Soru 2. tüketicileri ($\\times 0{,}1 \\times 0{,}1 = \\div 100$) soruyor!' },
          { val: prod / 1000, diag: 'Bir basamak fazla böldün (bu 3. tüketicilerin enerjisidir)!' },
          { val: prod * 0.9, diag: '%90 aktarılan değil, ısı olarak KAYBEDİLEN enerjidir; yalnızca %10 aktarılır!' },
        ],
        'kcal',
        0,
      );
      return {
        tag: 'Lindeman %10 Ekolojik Enerji Yasası',
        diagram: { type: 'bio-pyramid', prod },
        prompt: `Üreticiler basamağında **$${prod.toLocaleString('en-US').replace(/,/g, '\\,')}\\ \\text{kcal}$** enerji bulunan bir ekosistemde, %10 yasasına göre **ikincil tüketicilere** (etçiller) kaç $\\text{kcal}$ enerji ulaşır?`,
        hint: 'Her basamakta enerjinin %90’ı ısı/solunumla kaybolur, yalnızca %10’u bir üste geçer.',
        choices,
        answer,
        steps: [`Üretici ($${prod}$) $\\xrightarrow{\\times 0{,}1}$ 1. Tüketici ($${prod / 10}$) $\\xrightarrow{\\times 0{,}1}$ 2. Tüketici (**$${ans}\\ \\text{kcal}$**).`],
        mistakeNote: 'Enerji yukarı çıktıkça azalırken DDT/cıva gibi zehirli maddelerin derişimi tam tersine **biyolojik birikimle** katlanarak artar!',
      };
    },
  },
  {
    id: 'sys-nitrogen',
    unit: 'ekosistem-ekolojisi-ve-biyocesitlilik',
    unitTitle: 'Ekosistem Ekolojisi ve Biyoçeşitlilik',
    lessonId: 'ekosistem-ekolojisi-ve-biyocesitlilik/02-madde-donguleri-karbon-ve-azot',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Denitrifikasyon bakterileri topraktaki nitratı (NO₃⁻) tekrar atmosferik azot gazına (N₂) dönüştürerek döngüyü kapatır',
        [
          { text: 'Azot fiksasyonu nitratı N₂ gazına çevirir', diag: 'Azot fiksasyonu tam tersidir: atmosferdeki $N_2$’yi toprağa ($NH_4^+$) bağlar!' },
          { text: 'Bitkiler havadaki N₂ gazını doğrudan yapraklarıyla emer', diag: 'Atmosfer %78 azot olmasına rağmen bitkiler $N_2$’yi doğrudan kullanamaz; bakterilerin ürettiği $NH_4^+$ ve $NO_3^-$’ü köklerle alır!' },
          { text: 'Nitrifikasyon toprağı azotça fakirleştirir', diag: 'Nitrifikasyon amonyağı ($NH_4^+$) bitkilerin çok sevdiği nitrata ($NO_3^-$) dönüştürerek toprağı zenginleştirir.' },
        ],
      );
      return {
        tag: 'Azot Döngüsü Basamakları',
        prompt: `Doğadaki **azot döngüsünde** toprağın azotunu azaltıp serbest **$\\text{N}_2$ gazını** atmosfere geri döndüren basamak hangisidir?`,
        hint: 'Fiksasyon ve nitrifikasyon toprağa kazandırır; "de-" öneki geri gönderir!',
        choices,
        answer,
        steps: ['**Denitrifikasyon** ($\\text{NO}_3^- \\to \\text{N}_2$) oksijensiz toprakta yürür ve azotu atmosfere iade eder.'],
        mistakeNote: 'Azot amino asitlerin ve nükleik asitlerin (DNA/RNA) vazgeçilmez elementidir.',
      };
    },
  },
  {
    id: 'sys-keystone',
    unit: 'ekosistem-ekolojisi-ve-biyocesitlilik',
    unitTitle: 'Ekosistem Ekolojisi ve Biyoçeşitlilik',
    lessonId: 'ekosistem-ekolojisi-ve-biyocesitlilik/03-biyocesitlilik-iklim-krizi-ve-koruma-biyolojisi',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Deniz samurları avlanınca deniz kestaneleri kontrolsüz çoğalır ve dev kelp yosun ormanlarını tamamen yiyerek ekosistemi çökertir (trofik şelale)',
        [
          { text: 'Deniz samurları yok olunca kelp yosun ormanları daha gür büyür', diag: 'Samur → Deniz kestanesi → Kelp! Samur gidince kestane patlar ve kelp ormanları YOK OLUR!' },
          { text: 'Tek bir türün kaybı besin ağını hiç etkilemez', diag: 'Kilit taşı türlerin kaybı tüm alt basamaklarda zincirleme **trofik şelaleye** yol açar.' },
          { text: 'Deniz samurları üretici bir bitki türüdür', diag: 'Deniz samuru üst düzey bir avcı memelidir ve klasik bir kilit taşı türdür.' },
        ],
      );
      return {
        tag: 'Kilit Taşı Tür & Trofik Şelale',
        prompt: `Pasifik kıyılarındaki dev kelp yosun ormanlarında **kilit taşı tür** olan **deniz samurlarının** aşırı avlanmayla yok olması ekosistemi nasıl etkiler?`,
        hint: 'Besin zinciri: Kelp yosunu ← Deniz kestanesi ← Deniz samuru.',
        choices,
        answer,
        steps: ['Samur ↓ → Kestane ↑↑ → Kelp ormanı ↓↓ → Tüm kıyı biyoçeşitliliği çöker (**trofik şelale**).'],
        mistakeNote: 'Yellowstone Parkı’na kurtların geri getirilmesi de benzer bir pozitif trofik şelaleyle nehir kıyılarını canlandırmıştır.',
      };
    },
  },

  // ── 25. NÖROBİLİM VE SİSTEM BİYOLOJİSİ ──────────────────────────────────
  {
    id: 'neuro-circad',
    unit: 'norobilim-ve-sistem-biyolojisi',
    unitTitle: 'Nörobilim ve Sistem Biyolojisi',
    lessonId: 'norobilim-ve-sistem-biyolojisi/02-sirkadiyen-ritim-ve-biyolojik-saat',
    difficulty: 1,
    build: (rng) => {
      const blueLight = rng.pick([true, false]);
      const ans = blueLight
        ? 'Mavi ışık retina aracılığıyla hipotalamustaki SCN saatini gündüz sanmaya ikna eder; epifizden melatonin salgısı baskılanır ve uykuya dalma gecikir'
        : 'Karanlıkta SCN baskıyı kaldırır; epifiz bezinden melatonin salgısı artar ve vücut derin uykuya hazırlanır';
      const { choices, answer } = packTextChoices(rng, ans, [
        { text: blueLight ? 'Mavi ışık melatonin salgısını artırıp anında uyutur' : 'Karanlıkta melatonin tamamen durur', diag: 'Mavi ışık (~460–480 nm) melatonini BASKILAR; karanlık ise melatonini ARTIRIR!' },
        { text: 'Sirkadiyen saat yalnızca böbrekler tarafından yönetilir', diag: 'Ana sirkadiyen saat hipotalamustaki **suprakiazmatik çekirdektir (SCN)**.' },
        { text: 'Işık biyolojik saati hiç etkilemez', diag: 'Işık, sirkadiyen saati her gün 24 saate kalibre eden en güçlü dış uyarandır (zeitgeber).' },
      ]);
      return {
        tag: 'Sirkadiyen Ritim, SCN & Melatonin',
        diagram: { type: 'bio-circad', blueLight },
        prompt: `Gece saat $23{:}00$’te **${blueLight ? 'parlak telefon/ekran mavi ışığına maruz kalındığında' : 'karanlık bir odada dinlenildiğinde'}** biyolojik saat (SCN) ve **melatonin** hormonu nasıl tepki verir?`,
        hint: 'Melatonin "karanlık hormonu"dur.',
        choices,
        answer,
        steps: [ans],
        mistakeNote: '2017 Nobel Tıp Ödülü sirkadiyen saati yöneten moleküler geri bildirim döngüsünün (PER/TIM genleri) keşfine verilmiştir.',
      };
    },
  },
  {
    id: 'neuro-ltp',
    unit: 'norobilim-ve-sistem-biyolojisi',
    unitTitle: 'Nörobilim ve Sistem Biyolojisi',
    lessonId: 'norobilim-ve-sistem-biyolojisi/01-sinaptik-plastisite-ogrenme-ve-bellek',
    difficulty: 2,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Tekrarlı eşzamanlı ateşleme NMDA kanallarından Ca²⁺ girişini tetikler, postsinaptik zara yeni AMPA reseptörleri eklenir ve sinaptik bağlantı kalıcı güçlenir (LTP)',
        [
          { text: 'Öğrenme sırasında beyin yeni nöronlar yerine sadece yağ dokusu üretir', diag: 'Öğrenmenin temel mekanizması mevcut nöronlar arasındaki sinapsların güçlenmesi ve yeniden kablolanmasıdır (sinaptik plastisite)!' },
          { text: 'Tek gecelik yoğun ezber, aralıklı tekrardan daha güçlü LTP oluşturur', diag: 'Aralıklı tekrar (spaced repetition) ve uyku sırasındaki bellek pekiştirmesi çok daha kalıcı LTP sağlar!' },
          { text: 'Erişkin beyninde sinapslar hiç değişmez', diag: 'Sinaptik plastisite yaşam boyu devam eder.' },
        ],
      );
      return {
        tag: 'Hebbian Öğrenme & Uzun Dönemli Güçlenme (LTP)',
        prompt: `Yeni bir dil veya biyoloji kavramı öğrenirken hipokampüsteki nöronlar arasında gerçekleşen **Uzun Dönemli Güçlenme (LTP)** mekanizması nedir?`,
        hint: '"Birlikte ateşlenen nöronlar birlikte bağlanır" (Donald Hebb).',
        choices,
        answer,
        steps: ['Eşzamanlı uyarı → NMDA $\\text{Ca}^{2+}$ girişi → yeni AMPA reseptörleri → daha güçlü sinaps (**LTP**).'],
        mistakeNote: 'Uyku sırasında hipokampüs günün anılarını kortekse aktararak kalıcı belleğe dönüştürür.',
      };
    },
  },
  {
    id: 'neuro-omics',
    unit: 'norobilim-ve-sistem-biyolojisi',
    unitTitle: 'Nörobilim ve Sistem Biyolojisi',
    lessonId: 'norobilim-ve-sistem-biyolojisi/03-omik-bilimler-ve-sistem-biyolojisi',
    difficulty: 3,
    build: (rng) => {
      const { choices, answer } = packTextChoices(
        rng,
        'Genomik (tüm DNA) → Transkriptomik (tüm mRNA) → Proteomik (tüm proteinler) → Metabolomik (tüm küçük metabolitler)',
        [
          { text: 'Proteomik DNA’yı, genomik proteinleri inceler', diag: 'Genom = DNA, Transkriptom = mRNA, Proteom = Protein, Metabolom = Metabolitler!' },
          { text: 'Sistem biyolojisi yalnızca tek bir enzimi izole incelemeyi savunur', diag: 'Sistem biyolojisi tek tek parçalar yerine gen ve protein ağlarının **bütüncül (emergent)** davranışını inceler!' },
          { text: 'Transkriptom her dokuda ömür boyu tamamen aynıdır', diag: 'Genom (DNA) tüm dokularda aynıdır ama transkriptom (aktif mRNA’lar) dokuya ve zamana göre sürekli değişir.' },
        ],
      );
      return {
        tag: 'Omik Bilimler & Sistem Biyolojisi',
        prompt: `Modern sistem biyolojisinde santral dogma boyunca ilerleyen **omik katmanlarının** doğru sıralaması ve kapsamı hangisidir?`,
        hint: 'DNA → mRNA → Protein → Metabolitler sırasını omik adlarıyla eşleştir!',
        choices,
        answer,
        steps: ['**Genomik** (DNA) → **Transkriptomik** (mRNA) → **Proteomik** (Protein) → **Metabolomik** (Metabolit).'],
        mistakeNote: 'Üç genin birbirini sırayla baskıladığı *repressilator* ağı, biyolojik saatlerin nasıl kendiliğinden salınım ürettiğini gösterir.',
      };
    },
  },
];

export function updateTheta(theta: number, diff: Difficulty, correct: boolean): number {
  const expected = 1 / (1 + Math.exp(-(theta - diff) * 1.4));
  const next = theta + 0.55 * ((correct ? 1 : 0) - expected);
  return Math.max(0.8, Math.min(3.2, Number(next.toFixed(2))));
}

export function computeSatScore(records: { difficulty: Difficulty; correct: boolean; usedHint: boolean }[]) {
  if (!records.length) return { sat: 200, pct: 0, rank: '🧫 Biyoloji Çırağı' };
  let earned = 0, maxPts = 0;
  for (const r of records) {
    const w = r.difficulty === 1 ? 1.0 : r.difficulty === 2 ? 1.35 : 1.75;
    maxPts += w;
    if (r.correct) earned += r.usedHint ? w * 0.85 : w;
  }
  const sat = Math.round((200 + (earned / maxPts) * 600) / 10) * 10;
  const pct = Math.round((records.filter((r) => r.correct).length / records.length) * 100);
  const rank =
    sat >= 740 ? '🏆 Nobel Fizyoloji/Tıp Adayı'
      : sat >= 640 ? '🧬 Moleküler Biyolog'
      : sat >= 520 ? '🔬 Laboratuvar Araştırmacısı'
      : sat >= 380 ? '🌿 Doğa Gözlemcisi'
      : '🧫 Biyoloji Çırağı';
  return { sat, pct, rank };
}

export function generateNextQuestion(
  rng: Rng,
  allowedUnits: string[],
  theta: number,
  adaptive: boolean,
  usedIds: Set<string>,
): GeneratedQuestion {
  const pool = GENERATORS.filter((g) => allowedUnits.length === 0 || allowedUnits.includes(g.unit));
  const fresh = pool.filter((g) => !usedIds.has(g.id));
  const candidates = fresh.length > 0 ? fresh : pool;
  const targetDiff: Difficulty = adaptive ? (theta < 1.55 ? 1 : theta > 2.35 ? 3 : 2) : (rng.int(1, 3) as Difficulty);
  const exact = candidates.filter((g) => g.difficulty === targetDiff);
  const near = candidates.filter((g) => Math.abs(g.difficulty - targetDiff) <= 1);
  const chosen = exact.length > 0 ? rng.pick(exact) : near.length > 0 ? rng.pick(near) : rng.pick(candidates);
  usedIds.add(chosen.id);
  const body = chosen.build(rng);
  return { id: chosen.id, unit: chosen.unit, unitTitle: chosen.unitTitle, lessonId: chosen.lessonId, difficulty: chosen.difficulty, ...body };
}
