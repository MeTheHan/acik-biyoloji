// Açık Biyoloji — Prosedürel Sınav Motoru için Dinamik SVG Diyagram Üreticisi

export type DiagramSpec =
  | { type: 'bio-enzyme'; optT: number; curT: number }
  | { type: 'bio-cell'; kind: 'Prokaryot' | 'Bitki' | 'Hayvan' }
  | { type: 'bio-osmosis'; cellPct: number; envPct: number }
  | { type: 'bio-atp'; gluc: number; aerobic: boolean }
  | { type: 'bio-photo'; co2: number }
  | { type: 'bio-mitosis'; n2: number; phase: string }
  | { type: 'bio-punnett'; p1: string; p2: string }
  | { type: 'bio-dna'; aPct: number }
  | { type: 'bio-codon'; codons: number }
  | { type: 'bio-pcr'; cycles: number }
  | { type: 'bio-hw'; q2: number }
  | { type: 'bio-virus'; cycle: 'Litik' | 'Lizojenik' }
  | { type: 'bio-heart'; chambers: 2 | 3 | 4 }
  | { type: 'bio-stoma'; open: boolean }
  | { type: 'bio-pperiod'; nightH: number; flash: boolean }
  | { type: 'bio-actpot'; phase: 'Depolarizasyon' | 'Repolarizasyon' }
  | { type: 'bio-glucose'; level: 'Yüksek' | 'Düşük' }
  | { type: 'bio-sarcom'; contracted: boolean }
  | { type: 'bio-digest'; organ: 'Ağız' | 'Mide' | 'İnce Bağırsak'; ph: number }
  | { type: 'bio-cardiac'; hr: number; sv: number }
  | { type: 'bio-nephron'; stage: string }
  | { type: 'bio-menstr'; day: number }
  | { type: 'bio-popgrow'; K: number }
  | { type: 'bio-pyramid'; prod: number }
  | { type: 'bio-circad'; blueLight: boolean };

const svgWrap = (inner: string, w = 420, h = 185, label = 'Biyoloji soru diyagramı') =>
  `<svg class="q-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="af-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" />
      </marker>
    </defs>
    ${inner}
  </svg>`;

const f = (n: number) => String(Number(n.toFixed(2))).replace('.', ',');

export function renderDiagram(spec?: DiagramSpec): string {
  if (!spec) return '';

  switch (spec.type) {
    case 'bio-enzyme': {
      const { optT, curT } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="56" y1="138" x2="370" y2="138" stroke="var(--text-muted)" stroke-width="1.8" />
        <line x1="56" y1="24" x2="56" y2="138" stroke="var(--text-muted)" stroke-width="1.8" />
        <path d="M 64 136 Q 170 28, 224 34 Q 266 42, 286 136" fill="var(--primary)" opacity="0.16" stroke="var(--primary)" stroke-width="3" />
        <line x1="216" y1="34" x2="216" y2="138" stroke="#e64980" stroke-width="1.6" stroke-dasharray="4 3" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="216" y="154" fill="#e64980">Optimum: ${optT} °C</text>
          <text x="320" y="94" fill="#c92a2a">Denatürasyon (${curT} °C)</text>
          <text x="210" y="174" fill="var(--text-muted)">Enzim Tepkime Hızı – Sıcaklık Eğrisi</text>
        </g>
      `, 420, 185, 'Enzim sıcaklık aktivite diyagramı');
    }

    case 'bio-cell': {
      const { kind } = spec;
      const isPlant = kind === 'Bitki';
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        ${isPlant
          ? '<rect x="120" y="28" width="180" height="114" rx="14" fill="#2b8a3e" opacity="0.15" stroke="#2b8a3e" stroke-width="4" /><rect x="128" y="36" width="164" height="98" rx="10" fill="none" stroke="#40c057" stroke-width="2" />'
          : '<ellipse cx="210" cy="85" rx="86" ry="54" fill="var(--primary)" opacity="0.14" stroke="var(--primary)" stroke-width="3" />'}
        ${kind !== 'Prokaryot'
          ? '<circle cx="182" cy="84" r="24" fill="#6741d9" opacity="0.25" stroke="#6741d9" stroke-width="2.2" /><text x="182" y="88" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui" fill="#6741d9">Çekirdek</text>'
          : '<path d="M175,82 C185,62 215,62 225,82 C235,102 195,112 185,92 Z" fill="none" stroke="#e64980" stroke-width="2.5" /><text x="210" y="118" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui" fill="#e64980">Halkasal DNA (Nükleoid)</text>'}
        ${isPlant ? '<ellipse cx="250" cy="72" rx="22" ry="12" fill="#2b8a3e" opacity="0.45" /><text x="250" y="76" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Kloroplast</text>' : ''}
        <text x="210" y="168" text-anchor="middle" font-size="12.5" font-weight="800" font-family="system-ui" fill="var(--text-muted)">Hücre Tipi Karşılaştırması: ${kind} Hücresi</text>
      `, 420, 185, 'Hücre yapısı diyagramı');
    }

    case 'bio-osmosis': {
      const { cellPct, envPct } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="70" y="24" width="280" height="120" rx="14" fill="#1971c2" opacity="0.12" stroke="#1971c2" stroke-width="2.2" />
        <circle cx="210" cy="84" r="42" fill="#e64980" opacity="0.22" stroke="#e64980" stroke-width="2.8" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="80" fill="var(--text)">Hücre İçi</text>
          <text x="210" y="98" fill="#c92a2a">%${f(cellPct, 1)} Tuz</text>
          <text x="116" y="50" fill="#1971c2">Ortam: %${f(envPct, 1)}</text>
          <text x="210" y="168" fill="var(--text-muted)">Ozmoz: Su net olarak hangi yöne (İçeri / Dışarı) hareket eder?</text>
        </g>
      `, 420, 185, 'Ozmoz ve tonisite diyagramı');
    }

    case 'bio-atp': {
      const { gluc, aerobic } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="34" y="48" width="110" height="68" rx="10" fill="#f59f00" opacity="0.18" stroke="#f59f00" stroke-width="2.2" />
        <rect x="166" y="48" width="104" height="68" rx="10" fill="${aerobic ? '#2b8a3e' : '#e64980'}" opacity="0.18" stroke="${aerobic ? '#2b8a3e' : '#e64980'}" stroke-width="2.2" />
        <rect x="292" y="48" width="96" height="68" rx="10" fill="#1971c2" opacity="0.18" stroke="#1971c2" stroke-width="2.2" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="89" y="86" fill="#e67700">${gluc} Glikoz</text>
          <text x="218" y="80" fill="${aerobic ? '#2b8a3e' : '#e64980'}">${aerobic ? 'O₂ VAR' : 'O₂ YOK'}</text>
          <text x="218" y="98" font-size="11" fill="var(--text-muted)">${aerobic ? 'Mitokondri' : 'Fermantasyon'}</text>
          <text x="340" y="86" fill="#1971c2">? ATP</text>
          <text x="210" y="156" fill="var(--text-muted)">Hücresel Solunum Enerji Bilançosu</text>
        </g>
      `, 420, 185, 'Hücresel solunum ATP bilançosu diyagramı');
    }

    case 'bio-photo': {
      const { co2 } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <circle cx="210" cy="84" r="48" fill="#2b8a3e" opacity="0.14" stroke="#2b8a3e" stroke-width="2.8" stroke-dasharray="6 4" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="78" fill="#2b8a3e">Calvin Döngüsü</text>
          <text x="210" y="98" fill="var(--text)">${co2} CO₂ girişi</text>
          <text x="86" y="86" fill="#f59f00">? ATP</text>
          <text x="334" y="86" fill="#1971c2">? NADPH</text>
          <text x="210" y="164" fill="var(--text-muted)">Stroma Karbon Bilançosu (1 CO₂ → 3 ATP + 2 NADPH)</text>
        </g>
      `, 420, 185, 'Calvin döngüsü ATP ve NADPH diyagramı');
    }

    case 'bio-mitosis': {
      const { n2, phase } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <ellipse cx="210" cy="88" rx="120" ry="56" fill="#9c36b5" opacity="0.12" stroke="#9c36b5" stroke-width="2.5" />
        <line x1="210" y1="32" x2="210" y2="144" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4 4" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="76" fill="#9c36b5">Evre: ${phase}</text>
          <text x="210" y="100" fill="var(--text)">Diploit Hücre: 2n = ${n2}</text>
          <text x="210" y="166" fill="var(--text-muted)">Hücre Bölünmesi Kromozom & DNA Takibi</text>
        </g>
      `, 420, 185, 'Hücre bölünmesi evre diyagramı');
    }

    case 'bio-punnett': {
      const { p1, p2 } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="145" y="46" width="130" height="96" rx="8" fill="none" stroke="var(--border)" stroke-width="2" />
        <line x1="210" y1="46" x2="210" y2="142" stroke="var(--border)" stroke-width="2" />
        <line x1="145" y1="94" x2="275" y2="94" stroke="var(--border)" stroke-width="2" />
        <g font-size="13" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="177" y="36" fill="#2b8a3e">${p1[0]}</text>
          <text x="242" y="36" fill="#2b8a3e">${p1[1]}</text>
          <text x="130" y="74" fill="#d9480f">${p2[0]}</text>
          <text x="130" y="122" fill="#d9480f">${p2[1]}</text>
          <text x="177" y="74" fill="var(--text)">?</text>
          <text x="242" y="74" fill="var(--text)">?</text>
          <text x="177" y="122" fill="var(--text)">?</text>
          <text x="242" y="122" fill="var(--text)">?</text>
          <text x="210" y="168" fill="var(--text-muted)">Punnett Karesi (${p1} × ${p2})</text>
        </g>
      `, 420, 185, 'Punnett karesi çaprazlama diyagramı');
    }

    case 'bio-dna': {
      const { aPct } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="70" y="48" width="280" height="26" rx="6" fill="#1971c2" opacity="0.18" stroke="#1971c2" stroke-width="2" />
        <rect x="70" y="96" width="280" height="26" rx="6" fill="#2b8a3e" opacity="0.18" stroke="#2b8a3e" stroke-width="2" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="65" fill="#1971c2">A = ${aPct}%   ↔   T = ?%</text>
          <text x="210" y="113" fill="#2b8a3e">G = ?%   ↔   C = ?%</text>
          <text x="210" y="158" fill="var(--text-muted)">Chargaff Kuralı: A = T ve G = C (Toplam = %100)</text>
        </g>
      `, 420, 185, 'DNA Chargaff baz yüzdeleri diyagramı');
    }

    case 'bio-codon': {
      const { codons } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="44" y="62" width="332" height="44" rx="10" fill="#0b7285" opacity="0.14" stroke="#0b7285" stroke-width="2.2" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="88" fill="#0b7285">5' — [AUG] ··· (${codons} kodon + 1 DUR) ··· [UAA] — 3'</text>
          <text x="210" y="142" fill="var(--text)">1 Kodon = 3 Nükleotit (mRNA)</text>
          <text x="210" y="164" fill="var(--text-muted)">Santral Dogma: DNA → mRNA → Polipeptit</text>
        </g>
      `, 420, 185, 'mRNA kodon ve amino asit diyagramı');
    }

    case 'bio-pcr': {
      const { cycles } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <polyline points="55,138 125,134 195,120 265,88 345,38" fill="none" stroke="#e64980" stroke-width="3.2" />
        <circle cx="345" cy="38" r="5" fill="#e64980" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="195" y="62" fill="#e64980">PCR Üstel Çoğalma: N = N₀ · 2ⁿ</text>
          <text x="210" y="164" fill="var(--text-muted)">n = ${cycles} döngü (95 °C → 55 °C → 72 °C)</text>
        </g>
      `, 420, 185, 'PCR üstel çoğalma diyagramı');
    }

    case 'bio-hw': {
      const { q2 } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="70" y="54" width="76" height="72" rx="8" fill="#2b8a3e" opacity="0.2" stroke="#2b8a3e" stroke-width="2" />
        <rect x="172" y="34" width="76" height="92" rx="8" fill="#1971c2" opacity="0.2" stroke="#1971c2" stroke-width="2" />
        <rect x="274" y="84" width="76" height="42" rx="8" fill="#e64980" opacity="0.2" stroke="#e64980" stroke-width="2" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="108" y="95" fill="#2b8a3e">AA (p²)</text>
          <text x="210" y="85" fill="#1971c2">Aa (2pq = ?)</text>
          <text x="312" y="110" fill="#e64980">aa = %${Math.round(q2 * 100)}</text>
          <text x="210" y="160" fill="var(--text-muted)">Hardy–Weinberg Dengesi: p + q = 1, p² + 2pq + q² = 1</text>
        </g>
      `, 420, 185, 'Hardy-Weinberg popülasyon genetiği diyagramı');
    }

    case 'bio-virus': {
      const { cycle } = spec;
      const col = cycle === 'Litik' ? '#e64980' : '#ae3ec9';
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <ellipse cx="210" cy="88" rx="115" ry="50" fill="${col}" opacity="0.12" stroke="${col}" stroke-width="2.5" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="76" fill="${col}">Bakteriyofaj: ${cycle} Döngü</text>
          <text x="210" y="100" fill="var(--text)">${cycle === 'Litik' ? 'Hızlı çoğalma → Konak hücre parçalanır (Lizis)' : 'Viral DNA → Konak kromozomuna entegre (Profaj)'}</text>
          <text x="210" y="164" fill="var(--text-muted)">Virüs Yaşam Döngüsü</text>
        </g>
      `, 420, 185, 'Virüs litik ve lizojenik döngü diyagramı');
    }

    case 'bio-heart': {
      const { chambers } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="130" y="38" width="160" height="92" rx="18" fill="#e64980" opacity="0.14" stroke="#e64980" stroke-width="2.5" />
        <line x1="210" y1="38" x2="210" y2="${chambers === 4 ? 130 : chambers === 3 ? 84 : 38}" stroke="#e64980" stroke-width="2.5" />
        <line x1="130" y1="84" x2="290" y2="84" stroke="#e64980" stroke-width="2.5" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="156" fill="var(--text)">${chambers} Odacıklı Omurgalı Kalbi (${chambers === 2 ? 'Balık' : chambers === 3 ? 'Amfibi' : 'Kuş / Memeli'})</text>
        </g>
      `, 420, 185, 'Omurgalı kalp odacık diyagramı');
    }

    case 'bio-stoma': {
      const { open } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <ellipse cx="182" cy="88" rx="34" ry="52" fill="#2b8a3e" opacity="0.22" stroke="#2b8a3e" stroke-width="2.5" />
        <ellipse cx="238" cy="88" rx="34" ry="52" fill="#2b8a3e" opacity="0.22" stroke="#2b8a3e" stroke-width="2.5" />
        <ellipse cx="210" cy="88" rx="${open ? 14 : 3}" ry="30" fill="var(--bg)" stroke="#2b8a3e" stroke-width="2" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="162" fill="#2b8a3e">Stoma: ${open ? 'AÇIK (K⁺ girişi + Yüksek Turgor)' : 'KAPALI (Su kaybı / Plazmoliz)'}</text>
        </g>
      `, 420, 185, 'Stoma bekçi hücreleri diyagramı');
    }

    case 'bio-pperiod': {
      const { nightH, flash } = spec;
      const dayW = ((24 - nightH) / 24) * 320;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="50" y="64" width="${f(dayW)}" height="40" rx="4" fill="#fab005" opacity="0.7" />
        <rect x="${f(50 + dayW)}" y="64" width="${f(320 - dayW)}" height="40" rx="4" fill="#1864ab" opacity="0.75" />
        ${flash ? `<rect x="${f(50 + dayW + (320 - dayW) / 2 - 4)}" y="60" width="8" height="48" fill="#fa5252" />` : ''}
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="48" fill="var(--text)">Gündüz: ${24 - nightH} sa  |  Gece: ${nightH} sa ${flash ? '(⚡ Kırmızı Flaş!)' : ''}</text>
          <text x="210" y="150" fill="var(--text-muted)">Fotoperiyodizm (Kritik Gece Uzunluğu)</text>
        </g>
      `, 420, 185, 'Fotoperiyodizm gündüz gece diyagramı');
    }

    case 'bio-actpot': {
      const { phase } = spec;
      const isDep = phase === 'Depolarizasyon';
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="50" y1="128" x2="380" y2="128" stroke="var(--border)" stroke-dasharray="4 4" />
        <polyline points="50,128 115,128 145,112 190,34 245,146 290,128 375,128" fill="none" stroke="#7048e8" stroke-width="3.2" />
        <circle cx="${isDep ? 168 : 218}" cy="${isDep ? 72 : 90}" r="7" fill="${isDep ? '#e64980' : '#1971c2'}" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="190" y="24" fill="#7048e8">+40 mV</text>
          <text x="82" y="144" fill="var(--text-muted)">−70 mV</text>
          <text x="240" y="168" fill="${isDep ? '#e64980' : '#1971c2'}">Evre: ${phase} (Hangi iyon kanalı açık?)</text>
        </g>
      `, 420, 185, 'Nöron aksiyon potansiyeli eğrisi diyagramı');
    }

    case 'bio-glucose': {
      const { level } = spec;
      const high = level === 'Yüksek';
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="70" y="54" width="280" height="58" rx="12" fill="${high ? '#e64980' : '#1971c2'}" opacity="0.14" stroke="${high ? '#e64980' : '#1971c2'}" stroke-width="2.4" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="78" fill="${high ? '#e64980' : '#1971c2'}">Kan Glikozu: ${high ? 'YÜKSEK (Yemek Sonrası)' : 'DÜŞÜK (Uzun Açlık)'}</text>
          <text x="210" y="100" fill="var(--text)">Pankreas → Hangi Hormon? → Karaciğer</text>
          <text x="210" y="156" fill="var(--text-muted)">Kan Şekeri Negatif Geri Bildirimi (Normal: 70–100 mg/dL)</text>
        </g>
      `, 420, 185, 'Kan şekeri homeostazisi diyagramı');
    }

    case 'bio-sarcom': {
      const { contracted } = spec;
      const zOff = contracted ? 105 : 65;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="${zOff}" y1="42" x2="${zOff}" y2="128" stroke="#d9480f" stroke-width="4" />
        <line x1="${420 - zOff}" y1="42" x2="${420 - zOff}" y2="128" stroke="#d9480f" stroke-width="4" />
        <rect x="135" y="76" width="150" height="18" rx="4" fill="#7048e8" opacity="0.7" />
        <line x1="${zOff}" y1="60" x2="${zOff + 95}" y2="60" stroke="#2b8a3e" stroke-width="4" />
        <line x1="${420 - zOff}" y1="60" x2="${420 - zOff - 95}" y2="60" stroke="#2b8a3e" stroke-width="4" />
        <line x1="${zOff}" y1="110" x2="${zOff + 95}" y2="110" stroke="#2b8a3e" stroke-width="4" />
        <line x1="${420 - zOff}" y1="110" x2="${420 - zOff - 95}" y2="110" stroke="#2b8a3e" stroke-width="4" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="34" fill="#7048e8">A Bandı (Miyozin Boyu)</text>
          <text x="210" y="158" fill="var(--text-muted)">Sarkomer: ${contracted ? 'KASILMIŞ (Z çizgileri yaklaştı)' : 'GEVŞEMİŞ'}</text>
        </g>
      `, 420, 185, 'Sarkomer kayan iplikler diyagramı');
    }

    case 'bio-digest': {
      const { organ, ph } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <rect x="85" y="48" width="250" height="72" rx="14" fill="#e67700" opacity="0.15" stroke="#e67700" stroke-width="2.4" />
        <g font-size="13" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="78" fill="#e67700">Organ: ${organ}</text>
          <text x="210" y="102" fill="var(--text)">Ortam pH ≈ ${ph}</text>
          <text x="210" y="158" fill="var(--text-muted)">Sindirim Kanalı Enzim & pH Eşleşmesi</text>
        </g>
      `, 420, 185, 'Sindirim organı ve pH diyagramı');
    }

    case 'bio-cardiac': {
      const { hr, sv } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <polyline points="40,95 95,95 110,82 125,95 145,95 155,108 170,38 185,120 198,95 230,95 250,74 270,95 380,95" fill="none" stroke="#e03131" stroke-width="3" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="146" fill="var(--text)">Nabız (HR) = ${hr} atım/dk  ×  Atım Hacmi (SV) = ${sv} mL</text>
          <text x="210" y="168" fill="#e03131">Kalp Debisi (CO) = ? L/dk</text>
        </g>
      `, 420, 185, 'EKG ve kalp debisi diyagramı');
    }

    case 'bio-nephron': {
      const { stage } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <circle cx="95" cy="84" r="30" fill="#e03131" opacity="0.18" stroke="#e03131" stroke-width="2.4" />
        <path d="M 125 84 L 200 84 L 200 132 L 245 132 L 245 70 L 335 70 L 335 138" fill="none" stroke="#1971c2" stroke-width="4" stroke-linecap="round" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="95" y="88" fill="#e03131">Glomerulus</text>
          <text x="222" y="154" fill="var(--text-muted)">Henle</text>
          <text x="210" y="34" fill="#1971c2">Nefron Bölgesi: ${stage}</text>
          <text x="210" y="172" fill="var(--text-muted)">Süzülme → Geri Emilim → Salgılama</text>
        </g>
      `, 420, 185, 'Böbrek nefronu şeması');
    }

    case 'bio-menstr': {
      const { day } = spec;
      const x = 50 + (day / 28) * 320;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <polyline points="50,132 140,126 195,116 210,36 225,118 290,130 370,132" fill="none" stroke="#e64980" stroke-width="3" />
        <line x1="${f(x)}" y1="28" x2="${f(x)}" y2="142" stroke="#1971c2" stroke-width="2" stroke-dasharray="4 3" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="24" fill="#e64980">LH Zirvesi (14. Gün)</text>
          <text x="210" y="164" fill="var(--text)">Menstrual Döngü — Gün: ${day} / 28</text>
        </g>
      `, 420, 185, 'Menstrual döngü LH zirvesi diyagramı');
    }

    case 'bio-popgrow': {
      const { K } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <line x1="55" y1="46" x2="370" y2="46" stroke="#e64980" stroke-width="2" stroke-dasharray="6 4" />
        <path d="M 55 142 C 130 140, 175 110, 210 92 C 245 72, 290 48, 370 46" fill="none" stroke="#2b8a3e" stroke-width="3.2" />
        <circle cx="210" cy="92" r="5.5" fill="#1971c2" />
        <g font-size="12" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="318" y="38" fill="#e64980">K = ${K}</text>
          <text x="210" y="114" fill="#1971c2">Maks. Hız: K/2 = ?</text>
          <text x="210" y="166" fill="var(--text-muted)">Lojistik (S Tipi) Popülasyon Büyümesi</text>
        </g>
      `, 420, 185, 'Lojistik S büyüme eğrisi diyagramı');
    }

    case 'bio-pyramid': {
      const { prod } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <polygon points="90,145 330,145 300,112 120,112" fill="#2b8a3e" opacity="0.24" stroke="#2b8a3e" stroke-width="2" />
        <polygon points="120,112 300,112 270,79 150,79" fill="#0ca678" opacity="0.24" stroke="#0ca678" stroke-width="2" />
        <polygon points="150,79 270,79 240,46 180,46" fill="#e67700" opacity="0.24" stroke="#e67700" stroke-width="2" />
        <g font-size="11.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="133" fill="#2b8a3e">Üreticiler: ${prod.toLocaleString('tr-TR')} kcal</text>
          <text x="210" y="100" fill="#0ca678">1. Tüketiciler (%10)</text>
          <text x="210" y="67" fill="#e67700">2. Tüketiciler: ? kcal</text>
          <text x="210" y="168" fill="var(--text-muted)">Lindeman %10 Ekolojik Enerji Yasası</text>
        </g>
      `, 420, 185, 'Ekolojik enerji piramidi diyagramı');
    }

    case 'bio-circad': {
      const { blueLight } = spec;
      return svgWrap(`
        <rect x="0" y="0" width="420" height="185" rx="12" fill="var(--bg)" />
        <circle cx="210" cy="84" r="46" fill="#5f3dc4" opacity="0.14" stroke="#5f3dc4" stroke-width="2.6" />
        <g font-size="12.5" font-weight="800" font-family="system-ui" text-anchor="middle">
          <text x="210" y="78" fill="#5f3dc4">SCN Biyolojik Saat</text>
          <text x="210" y="98" fill="${blueLight ? '#1971c2' : '#2b8a3e'}">${blueLight ? '📱 Gece Mavi Işık AÇIK' : '🌙 Karanlık Gece'}</text>
          <text x="210" y="160" fill="var(--text-muted)">24 Saatlik Sirkadiyen Ritim & Melatonin</text>
        </g>
      `, 420, 185, 'Sirkadiyen saat ve melatonin diyagramı');
    }
  }
}
