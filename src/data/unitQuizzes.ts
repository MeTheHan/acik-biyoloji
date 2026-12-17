// Açık Biyoloji — Ünite rozetleri ve ünite sonu 3 soruluk karma testler
export interface UnitQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const unitBadges: Record<string, { title: string; icon: string }> = {
  'yasamin-temelleri-ve-biyomolekuller': { title: 'Biyomolekül Mimarı', icon: '💧' },
  'hucre-yapisi-ve-organeller': { title: 'Hücre Kâşifi', icon: '🧫' },
  'hucre-zari-ve-madde-tasinimi': { title: 'Ozmoz Ustası', icon: '🫧' },
  'hucresel-solunum-ve-fermantasyon': { title: 'ATP Mühendisi', icon: '⚡' },
  'fotosentez-ve-kemosentez': { title: 'Klorofil Stratejisti', icon: '🌿' },
  'hucre-dongusu-mitoz-ve-mayoz': { title: 'Kromozom Koreografı', icon: '🔄' },
  'mendel-genetigi-ve-kalitim': { title: 'Kalıtım Dedektifi', icon: '🌱' },
  'dna-replikasyonu-ve-kromozomlar': { title: 'Sarmal Koruyucusu', icon: '🧬' },
  'gen-ifadesi-ve-protein-sentezi': { title: 'Santral Dogma Ustası', icon: '🧪' },
  'biyoteknoloji-ve-genetik-muhendisligi': { title: 'CRISPR Mühendisi', icon: '✂️' },
  'evrim-ve-dogal-secilim': { title: 'Evrim Kâşifi', icon: '🦎' },
  'mikroorganizmalar-ve-virusler': { title: 'Mikrobiyoloji Uzmanı', icon: '🦠' },
  'protista-mantarlar-ve-hayvanlar': { title: 'Biyoçeşitlilik Bilgini', icon: '🍄' },
  'bitki-yapisi-ve-tasima': { title: 'Botanik Mimarı', icon: '🌳' },
  'bitki-hormonlari-ve-ureme': { title: 'Flora Fizyoloğu', icon: '🌻' },
  'sinir-sistemi-ve-duyu-organlari': { title: 'Nöro-Kâşif', icon: '🧠' },
  'endokrin-sistem-ve-homeostazi': { title: 'Homeostazi Ustası', icon: '⚖️' },
  'destek-hareket-ve-kas-fizyolojisi': { title: 'Kinesiyoloji Mimarı', icon: '💪' },
  'sindirim-sistemi-ve-beslenme': { title: 'Enzim & Beslenme Uzmanı', icon: '🍽️' },
  'dolasim-ve-bagisiklik-sistemi': { title: 'İmmünoloji Muhafızı', icon: '❤️' },
  'solunum-ve-bosaltim-sistemi': { title: 'Nefron & Alveol Ustası', icon: '🫁' },
  'ureme-ve-embriyonik-gelisim': { title: 'Gelişim Biyoloğu', icon: '👶' },
  'populasyon-ve-komunite-ekolojisi': { title: 'Popülasyon Dinamikçisi', icon: '🐺' },
  'ekosistem-ekolojisi-ve-biyocesitlilik': { title: 'Biyosfer Koruyucusu', icon: '🌍' },
  'norobilim-ve-sistem-biyolojisi': { title: 'Sistem Biyolojisi Vizyoneri', icon: '🌌' },
};

export const unitQuizzes: Record<string, UnitQuestion[]> = {
  'yasamin-temelleri-ve-biyomolekuller': [
    { q: 'Buzun sıvı sudan daha az yoğun olup göllerin yüzeyinde yüzmesinin moleküler nedeni nedir?', options: ['Buzun kovalent bağlarının kopması', 'Donarken hidrojen bağlarının geniş boşluklu altıgen kristal kafes oluşturması', 'Buzun tuz içermesi', 'Suyun apolar olması'], answer: 1, explanation: '0 °C’ta hidrojen bağları molekülleri sabit mesafede tutarak açık altıgen kafes kurar; hacim artar, yoğunluk düşer.' },
    { q: '$50$ amino asitlik tek bir polipeptit zinciri sentezlenirken (dehidrasyon) kaç molekül su ($\\text{H}_2\\text{O}$) açığa çıkar?', options: ['50', '49', '51', '25'], answer: 1, explanation: '$n$ monomer bağlanırken $n - 1$ peptit bağı kurulur ve $n - 1 = 49$ molekül su çıkar.' },
    { q: 'Bir enzimin sıcaklığı $75^\\circ\\text{C}$’ye çıkarıldığında aktivitesinin kalıcı olarak sıfırlanmasına ne ad verilir?', options: ['İnhibisyon', 'Denatürasyon (3B aktif bölge yapısının bozulması)', 'Hidroliz', 'Ozmoz'], answer: 1, explanation: 'Aşırı ısı zayıf bağları kırarak enzimin 3 boyutlu aktif bölgesini geri dönüşümsüz bozar.' },
  ],
  'hucre-yapisi-ve-organeller': [
    { q: 'Endosimbiyoz teorisinin mitokondri ve kloroplastın eski bakteriler olduğuna dair en güçlü kanıtı hangisidir?', options: ['Tek zarlı olmaları', 'Çift zarlı olmaları, kendi halkasal DNA’ları ve 70S ribozomları bulunması', 'Hücre duvarı taşımaları', 'Sadece hayvanlarda bulunmaları'], answer: 1, explanation: 'Çift zar, halkasal DNA ve bakteriyel 70S ribozomlar endosimbiyozun doğrudan kanıtıdır.' },
    { q: 'Hücre dışına salgılanacak bir proteinin (ör. insülin) izlediği doğru organel sırası hangisidir?', options: ['Lizozom → Mitokondri → Zar', 'Granüllü ER → Taşıma Keseciği → Golgi → Ekzositoz', 'Golgi → Çekirdek → Ribozom', 'Koful → Peroksizom → ER'], answer: 1, explanation: 'Granüllü ER’de sentezlenen protein Golgi’de paketlenip salgı keseciğiyle ekzositozla dışarı verilir.' },
    { q: 'Hem prokaryot hem ökaryot tüm canlı hücrelerde ortak olarak bulunan organel hangisidir?', options: ['Mitokondri', 'Golgi', 'Ribozom', 'Lizozom'], answer: 2, explanation: 'Zarsız ribozom tüm canlılarda protein sentezini yürüten evrensel yapıdır.' },
  ],
  'hucre-zari-ve-madde-tasinimi': [
    { q: 'Saf suya (hipotonik ortam) konulan bir alyuvar hücresinin su alıp patlamasına ne ad verilir?', options: ['Plazmoliz', 'Hemoliz', 'Turgor', 'Endositoz'], answer: 1, explanation: 'Hücre duvarı olmayan hayvan hücresi hipotonik ortamda aşırı su alıp şişerek patlar (hemoliz).' },
    { q: 'Bitki hücresi çok tuzlu (hipertonik) bir çözeltiye konduğunda ne gözlenir?', options: ['Turgor hâline geçer', 'Su kaybedip zarı çeperden ayrılır (plazmoliz)', 'Hemoliz olur', 'Hiç değişmez'], answer: 1, explanation: 'Hipertonik ortamda su hücre dışına çıkar, koful küçülür ve hücre zarı çeperden uzaklaşır (plazmoliz).' },
    { q: '$\\text{Na}^+/\\text{K}^+$ pompası her $1\\ \\text{ATP}$ harcadığında iyonları hangi yönde taşır?', options: ['3 Na⁺ içeri, 2 K⁺ dışarı', '3 Na⁺ dışarı, 2 K⁺ içeri', '2 Na⁺ dışarı, 2 K⁺ içeri', 'ATP harcamadan pasif taşır'], answer: 1, explanation: '3 pozitif yük dışarı, 2 pozitif yük içeri pompalandığı için hücre içi negatif polarize kalır.' },
  ],
  'hucresel-solunum-ve-fermantasyon': [
    { q: 'Hem oksijenli solunumda hem fermantasyonda ortak gerçekleşen ve sitoplazmada yürüyen ilk evre hangisidir?', options: ['Krebs döngüsü', 'Glikoliz', 'ETS', 'Calvin döngüsü'], answer: 1, explanation: 'Glikoliz tüm canlılarda sitoplazmada oksijensiz olarak gerçekleşir ve net $2\\ \\text{ATP}$ üretir.' },
    { q: 'Oksijenli solunumda ETS sonunda elektronları ve protonları kabul edip suyu ($\\text{H}_2\\text{O}$) oluşturan son elektron alıcısı nedir?', options: ['$\\text{CO}_2$', '$\\text{O}_2$', 'Pirüvat', 'Glikoz'], answer: 1, explanation: 'Oksijen ($\\text{O}_2$) yüksek elektronegatifliği sayesinde ETS’nin son elektron alıcısıdır.' },
    { q: 'Fermantasyonda glikoliz sonrası pirüvatın laktik aside veya etil alkole indirgenmesinin temel amacı nedir?', options: ['Ekstra 30 ATP üretmek', '$\\text{NADH}$’ı yükseltgeyip glikolizin sürmesi için $\\text{NAD}^+$’ı yenilemek', 'Oksijen üretmek', 'DNA eşlemek'], answer: 1, explanation: '$\\text{NAD}^+$ yenilenmezse glikoliz durur ve hücre hiç ATP üretemez!' },
  ],
  'fotosentez-ve-kemosentez': [
    { q: 'Fotosentezde atmosfere verilen oksijenin ($\\text{O}_2$) atomik kaynağı hangi moleküldür?', options: ['$\\text{CO}_2$', '$\\text{H}_2\\text{O}$ (suyun fotolizi)', 'Glikoz', 'Klorofil'], answer: 1, explanation: '$^{18}\\text{O}$ izotop deneyleri çıkan $\\text{O}_2$’nin tamamen $\\text{H}_2\\text{O}$’nun parçalanmasından geldiğini kanıtlamıştır.' },
    { q: 'Calvin döngüsünde $1$ mol glikoz ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) sentezlemek için kaç mol $\\text{CO}_2$, ATP ve NADPH harcanır?', options: ['6 CO₂, 18 ATP, 12 NADPH', '1 CO₂, 2 ATP, 2 NADPH', '6 CO₂, 6 ATP, 6 NADPH', '12 CO₂, 32 ATP, 2 NADPH'], answer: 0, explanation: 'Her $\\text{CO}_2$ için $3\\ \\text{ATP}$ ve $2\\ \\text{NADPH}$ gerekir; $6\\ \\text{CO}_2$ için $18\\ \\text{ATP}$ ve $12\\ \\text{NADPH}$.' },
    { q: 'Kaktüs gibi CAM bitkileri çölde su kaybını önlemek için stomalarını ne zaman açar?', options: ['Öğle sıcağında', 'Gece serinliğinde (CO₂’yi organik asit olarak depolar)', 'Hiç açmaz', 'Sadece yağmurda'], answer: 1, explanation: 'CAM bitkileri gece $\\text{CO}_2$ alıp malik asit olarak biriktirir, gündüz stomalar kapalıyken Calvin’i çalıştırır.' },
  ],
  'hucre-dongusu-mitoz-ve-mayoz': [
    { q: 'Hücre döngüsünde DNA’nın kendini eşleyerek miktarını $2C$’den $4C$’ye çıkardığı interfaz alt evresi hangisidir?', options: ['$G_1$ evresi', '$S$ (Sentez) evresi', '$G_2$ evresi', 'Metafaz'], answer: 1, explanation: 'DNA replikasyonu interfazın $S$ (sentez) alt evresinde gerçekleşir.' },
    { q: 'Mayoz bölünmede kalıtsal çeşitliliği artıran **krossing-over (parça değişimi)** hangi evrede gerçekleşir?', options: ['Profaz I', 'Metafaz II', 'Anafaz II', 'Telofaz I'], answer: 0, explanation: 'Homolog kromozomlar Profaz I’de sinapsis yapıp tetrat oluşturur ve kardeş olmayan kromatitler arasında krossing-over gerçekleşir.' },
    { q: '$2n = 46$ kromozomlu bir insan hücresinin mitoz **Anafaz** evresinde geçici olarak toplam kaç kromozom sayılır?', options: ['23', '46', '92', '184'], answer: 2, explanation: 'Anafazda kardeş kromatitler ayrılıp her biri bağımsız kromozom sayıldığı için kromozom sayısı geçici olarak $2 \\times 46 = 92$ olur.' },
  ],
  'mendel-genetigi-ve-kalitim': [
    { q: 'İki heterozigot bireyin ($Aa \\times Aa$) çaprazlanması sonucu çekinik fenotipli ($aa$) birey oluşma olasılığı nedir?', options: ['1/2', '1/4 (%25)', '3/4 (%75)', '1/16'], answer: 1, explanation: 'Punnett karesi $AA, Aa, Aa, aa$ verir; çekinik ($aa$) olasılık $1/4$’tür.' },
    { q: 'Genotipi $I^A i$ olan anne ile $I^B i$ olan babanın çocuklarında kaç farklı ABO kan grubu fenotipi görülebilir?', options: ['1', '2', '3', '4 (A, B, AB ve 0 hepsi)'], answer: 3, explanation: 'Çaprazlamadan $I^A I^B$ (AB), $I^A i$ (A), $I^B i$ (B) ve $ii$ (0) — 4 fenotipin tamamı oluşabilir!' },
    { q: 'X’e bağlı çekinik bir özellik olan kırmızı–yeşil renk körlüğü bakımından sağlıklı bir babanın ($X^R Y$) kızı renk körü olabilir mi?', options: ['Evet, anne taşıyıcıysa', 'Hayır, kız mutlaka babadan baskın $X^R$ alelini alır', 'Sadece %50 olasılıkla', 'Evet, mutasyonsuz da olur'], answer: 1, explanation: 'Kız çocuk X kromozomlarından birini mutlaka babadan alır; baba $X^R Y$ olduğu için kız en fazla taşıyıcı ($X^R X^r$) olur.' },
  ],
  'dna-replikasyonu-ve-kromozomlar': [
    { q: 'Çift sarmallı bir DNA molekülünde Adenin oranı $\\%20$ ise Guanin (G) oranı yüzde kaçtır?', options: ['%20', '%30', '%40', '%60'], answer: 1, explanation: 'Chargaff kuralı: $A = T = 20\\% \\implies G + C = 60\\% \\implies G = 30\\%$.' },
    { q: 'Meselson ve Stahl’ın $^{15}\\text{N}/^{14}\\text{N}$ deneyi DNA replikasyonunun hangi modelle gerçekleştiğini kanıtlamıştır?', options: ['Tam korunumlu', 'Yarı korunumlu (semikonservatif)', 'Parçalı (dispersif)', 'Rastgele'], answer: 1, explanation: '1. nesilde %100 melez ($^{15}\\text{N}/^{14}\\text{N}$) bant oluşması yarı korunumlu modeli kanıtladı.' },
    { q: 'Replikasyon çatalında kesintili (lagging) zincirde $5’ \\to 3’$ yönünde sentezlenen kısa parçalara ne ad verilir?', options: ['İntron', 'Okazaki parçaları', 'Kodon', 'Telomer'], answer: 1, explanation: 'DNA polimeraz yalnızca $5’ \\to 3’$ sentez yapabildiği için kesintili zincirde Okazaki parçaları oluşur ve DNA ligazla birleştirilir.' },
  ],
  'gen-ifadesi-ve-protein-sentezi': [
    { q: 'Ökaryotlarda pre-mRNA işlenirken kesilip atılan kodlamayan bölgeler ile birleştirilen kodlayan bölgeler sırasıyla nedir?', options: ['Ekzonlar atılır, intronlar birleşir', 'İntronlar atılır, ekzonlar birleşir', 'Kodonlar atılır, antikodonlar birleşir', 'Promotörler birleşir'], answer: 1, explanation: 'Spliseozom intronları çıkarır, ekzonları birleştirerek olgun mRNA’yı oluşturur.' },
    { q: 'mRNA üzerinde protein sentezini başlatan ve Metiyonin amino asidini kodlayan evrensel başlangıç kodonu hangisidir?', options: ['UAA', 'UAG', 'AUG', 'UGA'], answer: 2, explanation: '$5’\\text{-AUG-}3’$ başlangıç kodonudur; UAA, UAG ve UGA dur (stop) kodonlarıdır.' },
    { q: '*E. coli*’de **lac operonu** hangi ortam koşulunda en yüksek hızda transkripsiyon yapar?', options: ['Glikoz VAR, Laktoz YOK', 'Glikoz YOK, Laktoz VAR', 'Glikoz VAR, Laktoz VAR', 'İkisi de YOK'], answer: 1, explanation: 'Laktoz baskılayıcıyı (LacI) kaldırır, glikoz yokluğu ise cAMP’yi artırıp CAP aktivatörünü bağlar → maksimum transkripsiyon!' },
  ],
  'biyoteknoloji-ve-genetik-muhendisligi': [
    { q: 'Tek bir çift sarmallı DNA molekülünden $10$ döngü PCR sonunda teorik olarak kaç kopya DNA elde edilir?', options: ['20', '100', '1024 ($2^{10}$)', '512'], answer: 2, explanation: 'PCR her döngüde DNA sayısını ikiye katlar: $N = N_0 \\cdot 2^n = 1 \\cdot 2^{10} = 1024$.' },
    { q: 'Agaroz jel elektroforezinde negatif yüklü DNA parçaları hangi kutba doğru göçer ve hangileri daha hızlı ilerler?', options: ['Katoda (−), büyük parçalar hızlı', 'Anoda (+), küçük parçalar daha hızlı', 'Anoda (+), büyük parçalar daha hızlı', 'Yüksüz oldukları için hareket etmez'], answer: 1, explanation: 'Fosfat omurgası negatif yüklü olan DNA artı (+) uca göçer; küçük parçalar jel gözeneklerinden daha kolay ve hızlı geçer.' },
    { q: 'CRISPR-Cas9 sisteminde Cas9 enzimini kesilecek hedef DNA dizisine rehberlik ederek yönlendiren molekül nedir?', options: ['DNA ligaz', 'Rehber RNA (gRNA)', 'Taq polimeraz', 'Plazmit'], answer: 1, explanation: 'gRNA hedef diziye baz eşleşmesiyle bağlanır ve PAM (NGG) yanında Cas9’un çift zincir kesimi yapmasını sağlar.' },
  ],
  'evrim-ve-dogal-secilim': [
    { q: 'Hardy–Weinberg dengesindeki bir popülasyonda çekinik fenotipli ($aa$) bireylerin oranı $\\%16$ ($q^2 = 0{,}16$) ise heterozigot taşıyıcı ($2pq$) oranı kaçtır?', options: ['%16', '%36', '%48', '%64'], answer: 2, explanation: '$q = \\sqrt{0{,}16} = 0{,}4 \\implies p = 0{,}6 \\implies 2pq = 2(0{,}6)(0{,}4) = 0{,}48$ (%48).' },
    { q: 'Coğrafi bir bariyerin (ör. yeni oluşan bir kanyon veya ada) bir popülasyonu ikiye bölmesiyle ortaya çıkan türleşme biçimi nedir?', options: ['Simpatrik türleşme', 'Allopatrik türleşme', 'Yapay seçilim', 'Mutasyon'], answer: 1, explanation: 'Fiziksel coğrafi izolasyon gen akışını keser ve **allopatrik türleşmeye** yol açar.' },
    { q: 'İnsan yenidoğan doğum ağırlığında hem çok düşük hem çok yüksek ağırlıklı bebeklerin hayatta kalma oranının daha düşük olması hangi seçilim türüdür?', options: ['Yönlü seçilim', 'Dengeleyici (stabilize edici) seçilim', 'Dallandırıcı seçilim', 'Genetik sürüklenme'], answer: 1, explanation: 'İki aşırı ucu eleyip ortalama fenotipi koruyan seçilim **dengeleyici seçilimdir**.' },
  ],
  'mikroorganizmalar-ve-virusler': [
    { q: 'Antibiyotikler (ör. penisilin) neden bakteriyel enfeksiyonları iyileştirirken grip veya COVID-19 gibi viral hastalıklara etki etmez?', options: ['Virüsler çok büyük olduğu için', 'Virüslerin peptidoglikan hücre duvarı, ribozomu ve kendi metabolizması olmadığı için', 'Virüsler sadece bitkilerde yaşadığı için', 'Antibiyotikler sadece mantarları öldürür'], answer: 1, explanation: 'Antibiyotikler bakteriyel hücre duvarını veya 70S ribozomları hedefler; virüslerde bunların hiçbiri yoktur.' },
    { q: 'Bakteriyofajın DNA’sını konak bakteri kromozomuna **profaj** olarak entegre edip hücreyi hemen patlatmadan çoğaldığı döngü hangisidir?', options: ['Litik döngü', 'Lizojenik döngü', 'Endositoz', 'Fermantasyon'], answer: 1, explanation: 'Lizojenik döngüde viral DNA konak genomuyla birlikte sessizce kopyalanır; stres altında litik döngüye geçebilir.' },
    { q: 'Arkeleri (Archaea) bakterilerden ayıran en belirgin yapısal özelliklerden biri hangisidir?', options: ['Çekirdek zarına sahip olmaları', 'Hücre duvarlarında peptidoglikan bulunmaması ve eter bağlı zar lipitleri', 'Mitokondri taşımaları', 'Çok hücreli olmaları'], answer: 1, explanation: 'Arkeler prokaryottur ama peptidoglikansız duvarları ve ısıya dayanıklı eter bağlı zar lipitleriyle ekstrem koşullarda yaşarlar.' },
  ],
  'protista-mantarlar-ve-hayvanlar': [
    { q: 'Tatlı suda yaşayan *Paramesyum*’un ozmozla içine sürekli giren fazla suyu ATP harcayarak dışarı pompalamasını sağlayan yapı nedir?', options: ['Kloroplast', 'Kontraktil (kasılgan) koful', 'Lizozom', 'Yalancı ayak'], answer: 1, explanation: 'Tatlı su hipotoniktir; kontraktil koful suyu aktif olarak atarak hücrenin hemoliz olmasını önler.' },
    { q: 'Mantarların bitki değil ayrı bir âlem olmasının en temel iki biyolojik nedeni hangisidir?', options: ['Fotosentez yapmaları ve selüloz duvar', 'Heterotrof olmaları ve hücre duvarlarının kitin yapılı olması', 'Prokaryot olmaları', 'Hareketli olmaları'], answer: 1, explanation: 'Mantarlar klorofilsiz heterotroflardır (dış sindirim) ve duvarları selüloz değil **kitin** içerir.' },
    { q: 'Memeli ve kuşların 4 odacıklı kalbinin sıcakkanlı (endotermik) yüksek metabolizmayı desteklemesinin nedeni nedir?', options: ['Oksijence zengin ve fakir kanın hiç karışmadan tamamen ayrılması', 'Kalbin hiç kasılmaması', 'Sadece tek dolaşım olması', 'Aort basıncının sıfır olması'], answer: 0, explanation: 'Tam bölünmüş 4 odacıklı kalp dokulara en yüksek oksijen basıncıyla saf temiz kan gönderir.' },
  ],
  'bitki-yapisi-ve-tasima': [
    { q: 'Ksilem (odun boruları) ile floem (soymuk boruları) arasındaki temel yön ve canlılık farkı nedir?', options: ['Ksilem çift yönlü canlı, floem tek yönlü ölüdür', 'Ksilem kökten yaprağa tek yönlü (ölü), floem kaynak–havuz arası çift yönlü (canlı) taşır', 'İkisi de sadece su taşır', 'İkisi de ölü hücredir'], answer: 1, explanation: 'Ksilem ölü trakeit/trake borularıyla su ve minerali tek yönlü yukarı; canlı floem ise organik besini çift yönlü taşır.' },
    { q: 'Stoma bekçi hücrelerinin gündüz açılmasını doğrudan tetikleyen ozmotik olay nedir?', options: ['Bekçi hücrelerine aktif K⁺ girişi → suyun ozmozla girmesi → turgor artışı', 'Bekçi hücrelerinin plazmoliz olması', 'Kloroplastların ölmesi', 'Kök basıncının sıfırlanması'], answer: 0, explanation: 'K⁺ birikimi bekçi hücrelerini hipertonik yapar; su içeri girer ve iç çeper kalınlığı nedeniyle stoma açıklığı açılır.' },
    { q: 'Floemde şekerin yapraktan köke veya meyveye taşınmasını açıklayan Münch **basınç–akış hipotezinde** akışı iten güç nedir?', options: ['Terleme çekimi', 'Kaynak (yüksek turgor) ile havuz (düşük turgor) arasındaki hidrostatik basınç farkı', 'Yerçekimi', 'Rüzgâr'], answer: 1, explanation: 'Kaynağa aktif sükroz yüklenmesi ksilemden ozmozla su çeker, turgor basıncı yükselir ve çözelti havuza doğru akar.' },
  ],
  'bitki-hormonlari-ve-ureme': [
    { q: 'Tek yönden ışık alan bir filiz (koleoptil) ucunda **oksin** hormonu nasıl dağılır ve gövde neden ışığa yönelir?', options: ['Işıklı tarafta birikip orayı uzatır', 'Gölge tarafta birikip gölge taraf hücrelerini daha fazla uzatarak gövdeyi ışığa büker', 'Işıkta tamamen yok olur', 'Kök ucuna kaçar'], answer: 1, explanation: 'Oksin gölge tarafa göçer; gölge taraf hücreleri daha hızlı uzadığı için filiz ışığa doğru bükülür (pozitif fototropizma).' },
    { q: 'Kapalı tohumlularda (angiosperm) **çifte döllenme** sonucunda oluşan zigot ve besin dokusu (endosperm) sırasıyla hangi ploididedir?', options: ['n ve 2n', '2n (zigot) ve 3n (endosperm)', '3n ve 2n', '2n ve 2n'], answer: 1, explanation: '1. sperm ($n$) + yumurta ($n$) = zigot ($2n$); 2. sperm ($n$) + 2 polar çekirdek ($n+n$) = triploit endosperm ($3n$).' },
    { q: 'Kritik gece uzunluğu $10$ saat olan bir **kısa gün bitkisinin** $14$ saatlik gecesinin tam ortasında kısa bir kırmızı ışık flaşı verilirse ne olur?', options: ['Daha hızlı çiçek açar', 'Kesintisiz gece 7+7 saate bölündüğü için çiçek AÇMAZ', 'Yapraklarını döker', 'Uzun gün bitkisine dönüşür'], answer: 1, explanation: 'Çiçeklenmeyi kontrol eden şey kesintisiz gece uzunluğudur; kırmızı ışık flaşı $P_r \\to P_{fr}$ dönüşümüyle geceyi ikiye böler!' },
  ],
  'sinir-sistemi-ve-duyu-organlari': [
    { q: 'Bir nöronun aksiyon potansiyeli sırasında zar potansiyelinin $-70\\ \\text{mV}$’tan $+40\\ \\text{mV}$’a hızla yükselmesine (**depolarizasyon**) hangi iyon hareketi yol açar?', options: ['$\\text{K}^+$ iyonlarının hücre dışına çıkışı', 'Voltaj kapılı $\\text{Na}^+$ kanallarının açılıp $\\text{Na}^+$’un hızla hücre içine girmesi', '$\\text{Cl}^-$ iyonlarının hücre dışına çıkışı', 'ATP sentazın durması'], answer: 1, explanation: 'Eşik değer ($-55\\ \\text{mV}$) aşılınca voltaj kapılı $\\text{Na}^+$ kanalları açılır ve $\\text{Na}^+$ akını depolarizasyonu yaratır.' },
    { q: 'Miyelin kılıflı bir aksonda impulsun miyelinsiz aksona göre onlarca kat hızlı iletilmesinin nedeni nedir?', options: ['Aksonun daha ince olması', 'Atlamalı iletim (aksiyon potansiyelinin yalnızca Ranvier boğumlarında yenilenmesi)', 'Kimyasal sinaps bulunması', 'Daha az $\\text{Na}^+$ kullanması'], answer: 1, explanation: 'Miyelin yalıtım sağlar; elektriksel sinyal bir Ranvier boğumundan diğerine atlayarak ($100+\\ \\text{m/s}$) ilerler.' },
    { q: 'Görüntünün retinanın **önüne** düştüğü **miyop** göz kusuru hangi tür mercekle düzeltilir?', options: ['İnce kenarlı (yakınsak) mercek', 'Kalın kenarlı (ıraksak) mercek', 'Düzlem ayna', 'Silindirik mercek'], answer: 1, explanation: 'Kalın kenarlı ıraksak mercek ışınları hafifçe açarak odak noktasını geriye, tam retina üzerine taşır.' },
  ],
  'endokrin-sistem-ve-homeostazi': [
    { q: 'Yemek sonrası yükselen kan şekerini normale düşürmek için pankreasın beta hücrelerinden salgılanan hormon hangisidir?', options: ['Glukagon', 'İnsülin', 'Adrenalin', 'Kortizol'], answer: 1, explanation: 'İnsülin glikozun hücrelere girişini ve karaciğer/kasta glikojen olarak depolanmasını uyarır.' },
    { q: 'İyot eksikliğinde tiroit bezi yeterli **tiroksin** üretemediğinde hipofizden salgılanan **TSH** düzeyi nasıl değişir ve ne oluşur?', options: ['TSH düşer, tiroit küçülür', 'Negatif geri bildirim kalktığı için TSH sürekli artar ve tiroit büyür (basit guatr)', 'TSH hiç değişmez', 'İnsülin artar'], answer: 1, explanation: 'Tiroksin azalınca hipofiz freni kalkar; yüksek TSH tiroit bezini sürekli uyararak büyümesine (guatr) neden olur.' },
    { q: 'Doğum sırasında rahim kasılmalarının hipofizden daha fazla **oksitosin** salgılatıp kasılmaları giderek artırması hangi mekanizmadır?', options: ['Negatif geri bildirim', 'Pozitif geri bildirim', 'Ozmoregülasyon', 'Fermantasyon'], answer: 1, explanation: 'Sonucun kendi nedenini güçlendirdiği (doğum bitene kadar tırmanan) döngü **pozitif geri bildirimdir**.' },
  ],
  'destek-hareket-ve-kas-fizyolojisi': [
    { q: 'Huxley’in **kayan iplikler hipotezine** göre çizgili bir kas kasılırken sarkomerde boyu **kesinlikle değişmeyen** bölge hangisidir?', options: ['I bandı', 'H bandı', 'A bandı (miyozin ipliğinin boyu)', 'İki Z çizgisi arası'], answer: 2, explanation: 'Aktin ve miyozin ipliklerinin kendi boyu değişmez; yalnızca birbiri üzerinde kayarlar. Bu yüzden A bandı sabit kalır!' },
    { q: 'Çizgili kasın kasılması sırasında aktin üzerindeki miyozin bağlanma bölgelerini açmak için sarkoplazmik retikulumdan salınan iyon hangisidir?', options: ['$\\text{Na}^+$', '$\\text{Ca}^{2+}$', '$\\text{Fe}^{2+}$', '$\\text{Cl}^-$'], answer: 1, explanation: '$\\text{Ca}^{2+}$ troponine bağlanarak tropomiyozini kaydırır ve aktin–miyozin çapraz köprülerinin kurulmasını sağlar.' },
    { q: 'Kan $\\text{Ca}^{2+}$ düzeyi düştüğünde kemik yıkımını (osteoklastları) uyararak kana kalsiyum geçmesini sağlayan hormon hangisidir?', options: ['Kalsitonin', 'Parathormon (PTH)', 'İnsülin', 'Oksitosin'], answer: 1, explanation: 'Parathormon kan kalsiyumunu yükseltir; kalsitonin ise tam tersi yönde kemikte depolanmayı artırır.' },
  ],
  'sindirim-sistemi-ve-beslenme': [
    { q: 'Proteinlerin kimyasal sindiriminin ilk kez başladığı organ ve burada $\\text{pH} \\approx 2$ ortamında çalışan enzim hangisidir?', options: ['Ağız — Amilaz', 'Mide — Pepsin', 'İnce bağırsak — Lipaz', 'Kalın bağırsak — Maltaz'], answer: 1, explanation: 'Midede HCl’nin aktifleştirdiği pepsin proteini polipeptitlere parçalar.' },
    { q: 'Karaciğerin ürettiği **safra sıvısı** sindirimde hangi görevi üstlenir?', options: ['Yağları kimyasal olarak yağ asitlerine hidroliz eder', 'Hiç enzim içermez; yağları mekanik olarak küçük damlacıklara ayırır (emülsifikasyon)', 'Proteinleri sindirir', 'Nişastayı maltoza çevirir'], answer: 1, explanation: 'Safra enzim içermez! Yağları emülsifiye ederek pankreas lipazının etki yüzeyini kat kat artırır.' },
    { q: 'İnce bağırsak villuslarından emilen **yağ asitleri ve gliserol** (şilomikron hâlinde) dolaşıma ilk olarak hangi yolla katılır?', options: ['Kapı toplardamarı → Karaciğer', 'Lenf kılcalları (lakteal) → Göğüs kanalı → Sol köprücük altı toplardamarı', 'Akciğer atardamarı', 'Böbrek atardamarı'], answer: 1, explanation: 'Glikoz ve amino asitler kan kılcalıyla karaciğere giderken, şilomikron yağlar lenf kılcallarından taşınır.' },
  ],
  'dolasim-ve-bagisiklik-sistemi': [
    { q: 'Kalp hızı $75\\ \\text{atım/dk}$ ve her atımda pompalanan kan hacmi (atım hacmi) $80\\ \\text{mL}$ olan bir bireyin **kalp debisi** kaç $\\text{L/dk}$’dır?', options: ['4,0 L/dk', '5,0 L/dk', '6,0 L/dk', '7,5 L/dk'], answer: 2, explanation: '$\\text{CO} = 75 \\times 80\\ \\text{mL/dk} = 6000\\ \\text{mL/dk} = 6{,}0\\ \\text{L/dk}$.' },
    { q: 'Yoğun egzersiz yapan bir kas dokusunda $\\text{CO}_2$ artıp kan pH’ı düştüğünde hemoglobin $\\text{O}_2$ ayrışma eğrisinin sağa kaymasına (**Bohr etkisi**) ne sonuç doğurur?', options: ['Hemoglobin oksijeni daha sıkı tutar', 'Hemoglobin aktif kasa çok daha kolay ve fazla $\\text{O}_2$ bırakır', 'Hemoglobin parçalanır', 'Kalp durur'], answer: 1, explanation: 'Bohr etkisi, metabolik olarak en çok oksijene ihtiyaç duyan asidik dokulara otomatik olarak daha fazla $\\text{O}_2$ teslim edilmesini sağlar.' },
    { q: 'Aşılanmış bir bireyin gerçek patojenle karşılaştığında hastalanmadan kurtulmasını sağlayan **ikincil bağışıklık yanıtının** temel aktörleri kimlerdir?', options: ['Yalnızca alyuvarlar', 'Bellek (hafıza) B ve T lenfositleri', 'Trombositler', 'Safra tuzları'], answer: 1, explanation: 'Bellek lenfositleri patojeni anında tanıyıp saatler içinde çok yüksek düzeyde IgG antikoru üretir.' },
  ],
  'solunum-ve-bosaltim-sistemi': [
    { q: 'Nefes alma (inspirasyon) sırasında diyafram kasıldığında göğüs boşluğu hacmi ve akciğer içi basınç nasıl değişir?', options: ['Hacim azalır, basınç artar', 'Hacim artar, basınç dış atmosferden düşük hâle gelir ve hava içeri dolar', 'İkisi de değişmez', 'Diyafram kubbeleşir'], answer: 1, explanation: 'Boyle yasası ($P \\cdot V = \\text{sabit}$): Diyafram düzleşip göğüs hacmini artırınca iç basınç düşer ve hava akciğerlere akar.' },
    { q: 'Sağlıklı bir insanın böbrek nefronunda glomerulustan süzülen **glikozun** yüzde kaçı proksimal tüpte kana geri emilir?', options: ['%0', '%50', '%90', '%100'], answer: 3, explanation: 'Sağlıklı bireylerde glikoz ve amino asitlerin %100’ü proksimal tüpte geri emilir; idrarda glikoz görülmesi diyabet belirtisidir.' },
    { q: 'Aşırı terleyip susuz kalan bir kişinin kan ozmolaritesi yükseldiğinde hipofizden salgılanan **ADH** nefron toplama kanalında ne yapar?', options: ['Su emilimini durdurup bol sulu idrar çıkarır', 'Akuaporin su kanallarını artırarak suyun geri emilimini yükseltir ve koyu/az idrar oluşturur', 'Glikozu idrara atar', 'Tansiyonu sıfırlar'], answer: 1, explanation: 'ADH (antidiüretik hormon) toplama kanalının su geçirgenliğini artırarak vücutta su tutulmasını sağlar.' },
  ],
  'ureme-ve-embriyonik-gelisim': [
    { q: '28 günlük tipik bir menstrual döngüde yaklaşık **14. günde ovülasyonu (yumurtlamayı)** doğrudan tetikleyen ani hormon zirvesi hangisidir?', options: ['Progesteron düşüşü', 'LH (Luteinize Edici Hormon) zirvesi', 'ADH artışı', 'İnsülin zirvesi'], answer: 1, explanation: 'Yüksek östrojenin pozitif geri bildirimiyle oluşan ani **LH zirvesi** olgun folikülün çatlayıp yumurtayı bırakmasını sağlar.' },
    { q: 'Embriyonik gastrulasyon evresinde oluşan **ektoderm** germ tabakasından hangi organ sistemleri gelişir?', options: ['Sinir sistemi (beyin/omurilik) ve deri epidermisi', 'Kas, kemik ve dolaşım sistemi', 'Sindirim ve solunum sistemi iç epitel tabakaları', 'Yalnızca böbrekler'], answer: 0, explanation: 'Ektoderm → sinir sistemi & epidermis; Mezoderm → kas, kemik, kan, böbrek; Endoderm → sindirim & solunum iç yüzeyi.' },
    { q: 'Hem embriyonun tüm hücre tiplerini hem de plasenta gibi embriyo dışı dokuları oluşturabilen (ör. zigot ve ilk blastomerler) en yüksek kök hücre gücü nedir?', options: ['Multipotent', 'Pluripotent', 'Totipotent', 'Unipotent'], answer: 2, explanation: 'Totipotent hücre tek başına eksiksiz bir organizma ve plasentayı oluşturabilir.' },
  ],
  'populasyon-ve-komunite-ekolojisi': [
    { q: 'Sınırlı kaynakların bulunduğu bir ortamda **lojistik (S tipi)** büyüyen bir popülasyonun büyüme hızı ($dN/dt$) hangi nüfus düzeyinde en yüksektir?', options: ['N = 0’da', 'Taşıma kapasitesinin yarısında ($N = K/2$)', 'Taşıma kapasitesine ulaştığında ($N = K$)', 'Her zaman sabittir'], answer: 1, explanation: '$dN/dt = rN(1 - N/K)$ parabolü $N = K/2$ noktasında maksimum değerine ulaşır; $N = K$’da sıfırlanır.' },
    { q: 'İki farklı türün aynı sınırlı ekolojik nişi süresiz olarak paylaşamayıp birinin elenmesi veya kaynak bölüşümüne gitmesi hangi ilkedir?', options: ['Hardy–Weinberg ilkesi', 'Gause’un rekabetçi dışlama ilkesi', 'Bohr etkisi', 'Chargaff kuralı'], answer: 1, explanation: 'Rekabetçi dışlama ilkesine göre aynı nişteki iki türden biri üstün gelir veya niş farklılaşması (kaynak paylaşımı) gelişir.' },
    { q: 'Orman yangını sonrası toprağın ve tohum bankasının hâlâ mevcut olduğu bir alanda ekosistemin yeniden ormana dönüşmesi hangi süksesyon türüdür?', options: ['Birincil süksesyon', 'İkincil süksesyon', 'Biyolojik birikim', 'Allopatrik türleşme'], answer: 1, explanation: 'Toprağın önceden hazır olduğu yangın/sel sonrası yenilenme **ikincil süksesyondur** ve birincile göre çok daha hızlıdır.' },
  ],
  'ekosistem-ekolojisi-ve-biyocesitlilik': [
    { q: 'Üreticiler (bitkiler) basamağında **$50\\,000\\ \\text{kcal}$** enerji bulunan bir ekosistemde, %10 enerji yasasına göre **ikincil tüketicilere** (3. trofik düzey) kaç $\\text{kcal}$ enerji aktarılır?', options: ['5000 kcal', '500 kcal', '50 kcal', '25 000 kcal'], answer: 1, explanation: 'Üretici ($50\\,000$) → Birincil tüketici ($5\\,000$) → İkincil tüketici ($500\\ \\text{kcal}$).' },
    { q: 'Atmosferdeki serbest azot gazını ($\\text{N}_2$) bitkilerin kullanabileceği amonyuma ($\\text{NH}_4^+$) dönüştüren baklagil kök yumru bakterilerinin (Rhizobium) yaptığı işlem nedir?', options: ['Denitrifikasyon', 'Azot fiksasyonu (bağlanması)', 'Fotosentez', 'Fermantasyon'], answer: 1, explanation: 'Azot bağlayıcı bakteriler $\\text{N}_2$’deki güçlü üçlü bağı kırarak biyolojik olarak kullanılabilir azota dönüştürür.' },
    { q: 'Biyokütlesi küçük olmasına karşın ekosistemden çıkarıldığında tüm besin ağının çökmesine (trofik şelale) yol açan deniz samuru veya kurt gibi türlere ne ad verilir?', options: ['İstilacı tür', 'Kilit taşı tür (keystone species)', 'Ayrıştırıcı', 'Endemik bitki'], answer: 1, explanation: 'Kilit taşı türler av popülasyonlarını dengede tutarak tüm ekosistemin biyoçeşitliliğini korur.' },
  ],
  'norobilim-ve-sistem-biyolojisi': [
    { q: 'Hebb kuralına ("Birlikte ateşlenen nöronlar birlikte bağlanır") dayanan ve öğrenme–belleğin hücresel temelini oluşturan sinaptik güçlenme mekanizması nedir?', options: ['Uzun dönemli güçlenme (LTP)', 'Apoptoz', 'Plazmoliz', 'Hemoliz'], answer: 0, explanation: 'Tekrarlı uyarım postsinaptik zara daha fazla AMPA reseptörü ekleyerek sinaptik bağlantıyı kalıcı güçlendirir (LTP).' },
    { q: 'Memelilerde 24 saatlik **sirkadiyen ritmi** yöneten ana biyolojik saat beyinde nerede bulunur ve gece mavi ekran ışığı hangi hormonu baskılar?', options: ['Beyincik — Adrenalin', 'Hipotalamus (SCN) — Melatonin', 'Omurilik soğanı — İnsülin', 'Hipofiz — Tiroksin'], answer: 1, explanation: 'Suprakiazmatik çekirdek (SCN) gözden gelen mavi ışık sinyaliyle epifiz bezinden uyku hormonu **melatonin** salgısını baskılar.' },
    { q: 'Bir hücredeki tüm mRNA transkriptlerinin aynı anda dizilenip analiz edilmesini inceleyen omik bilim dalı hangisidir?', options: ['Genomik', 'Transkriptomik', 'Proteomik', 'Metabolomik'], answer: 1, explanation: 'DNA = Genomik, mRNA = Transkriptomik, Protein = Proteomik, Küçük metabolitler = Metabolomik.' },
  ],
};
