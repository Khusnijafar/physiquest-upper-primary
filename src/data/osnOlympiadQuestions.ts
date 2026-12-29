import { OsnCategory, OsnQuestion, OsnTier } from '../types/curriculum';

export const OSN_CATEGORY_META: Record<
  OsnCategory,
  { emoji: string; label: { en: string; id: string }; pillClass: string; shortLabel: { en: string; id: string } }
> = {
  biology: {
    emoji: '🧬',
    label: { en: 'Olympiad Biology', id: 'Biologi Olimpiade' },
    shortLabel: { en: 'Biology', id: 'Biologi' },
    pillClass: 'bg-[#E5F6DF] text-[#1D5A20] border-[#3A7D34]',
  },
  chemistry: {
    emoji: '🧪',
    label: { en: 'Chemistry & Matter', id: 'Kimia & Materi' },
    shortLabel: { en: 'Chemistry', id: 'Kimia' },
    pillClass: 'bg-[#FCE7F3] text-[#9D174D] border-[#DB2777]',
  },
  physics: {
    emoji: '⚡',
    label: { en: 'Olympiad Physics', id: 'Fisika Olimpiade' },
    shortLabel: { en: 'Physics', id: 'Fisika' },
    pillClass: 'bg-[#FFF3CC] text-[#8E5300] border-[#E5A910]',
  },
  'earth-enquiry': {
    emoji: '🌍',
    label: { en: 'Earth, Space & Enquiry', id: 'Bumi, Antariksa & Uji Ilmiah' },
    shortLabel: { en: 'Earth & Enquiry', id: 'Bumi & Uji Ilmiah' },
    pillClass: 'bg-[#E3F1FA] text-[#1D476E] border-[#224E7A]',
  },
};

export const OSN_TIER_META: Record<
  OsnTier,
  { emoji: string; label: { en: string; id: string }; badgeClass: string }
> = {
  kabupaten: {
    emoji: '🥉',
    label: { en: 'District Level (OSN-K)', id: 'Tingkat Kabupaten (OSN-K)' },
    badgeClass: 'bg-[#E5F6DF] text-[#1D5A20] border-[#3A7D34]',
  },
  provinsi: {
    emoji: '🥈',
    label: { en: 'Provincial Level (OSN-P)', id: 'Tingkat Provinsi (OSN-P)' },
    badgeClass: 'bg-[#FFF0DB] text-[#9A3412] border-[#EE7B24]',
  },
  'nasional-imso': {
    emoji: '🥇',
    label: { en: 'National / IMSO Level', id: 'Tingkat Nasional / IMSO' },
    badgeClass: 'bg-[#FEF3C7] text-[#92400E] border-[#D97706]',
  },
};

export const OSN_OLYMPIAD_QUESTIONS: OsnQuestion[] = [
  // =========================================================================
  // TIER 1: OSN KABUPATEN / OSN-K (15 BALANCED HOTS — 6 Bio, 3 Chem, 4 Phys, 2 Earth)
  // =========================================================================
  {
    id: 'osn-01',
    code: 'OSN-01',
    category: 'biology',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Cell Biology • Plant vs. Animal Cell Microscope Slide', id: 'Biologi Sel • Pengamatan Sel Tumbuhan vs. Sel Hewan' },
    visualId: 'chart-plant-vs-animal-cell',
    stem: {
      en: 'Ridwan observes two microscope slides as illustrated above. Cell X shows a rigid outer wall, green chloroplasts, and one huge central vacuole, whereas Cell Y has a flexible membrane with no cell wall and no chloroplasts. Which conclusion is MOST ACCURATE?',
      id: 'Ridwan mengamati dua preparat mikroskopis seperti gambar di atas. Sel X memiliki dinding sel kaku, kloroplas hijau, dan satu vakuola besar, sedangkan Sel Y bermembran lentur tanpa dinding sel maupun kloroplas. Kesimpulan manakah yang PALING TEPAT?',
    },
    options: [
      {
        en: 'Cell X is an animal cheek cell and Cell Y is a leaf cell.',
        id: 'Sel X adalah sel pipi hewan dan Sel Y adalah sel daun tumbuhan.',
      },
      {
        en: 'Cell X is a plant cell capable of photosynthesis, while Cell Y is an animal cell.',
        id: 'Sel X adalah sel tumbuhan yang mampu berfotosintesis, sedangkan Sel Y adalah sel hewan.',
      },
      {
        en: 'Both Cell X and Cell Y are viruses that lack a nucleus.',
        id: 'Sel X maupun Sel Y adalah virus yang tidak memiliki inti sel.',
      },
      {
        en: 'Cell Y can perform photosynthesis faster because it has no rigid cell wall.',
        id: 'Sel Y dapat berfotosintesis lebih cepat karena tidak memiliki dinding sel kaku.',
      },
    ],
    correctIndex: 1,
    hintStep: {
      en: 'Focus on TWO unique organelles found ONLY in plants: the rigid Cell Wall (giving fixed box shape) and green Chloroplasts (containing chlorophyll for photosynthesis)!',
      id: 'Perhatikan DUA ciri khas yang HANYA dimiliki sel tumbuhan: Dinding Sel kaku (bentuk kotak tetap) dan Kloroplas hijau (mengandung klorofil untuk fotosintesis)!',
    },
    solutionStep: {
      en: 'Cell X displays a rigid cell wall, chloroplasts, and a large central vacuole — the three unmistakable trademarks of a PLANT cell! Cell Y has only a flexible cell membrane, a nucleus, and small vacuoles, confirming it is an ANIMAL cell.',
      id: 'Sel X memperlihatkan dinding sel kaku, kloroplas, dan vakuola besar — tiga ciri khas utama SEL TUMBUHAN! Sel Y hanya punya membran sel lentur, inti sel, dan vakuola kecil sehingga pasti SEL HEWAN.',
    },
    osnTrick: {
      en: 'OSN-K Microscope Rule: See Boxy Wall + Green Chloroplasts = PLANT cell! Flexible round blob with no wall = ANIMAL cell!',
      id: 'Trik Cepat OSN-K: Lihat bentuk kotak berdinding + kloroplas hijau = Sel TUMBUHAN! Bentuk lentur tanpa dinding sel/kloroplas = Sel HEWAN!',
    },
  },
  {
    id: 'osn-02',
    code: 'OSN-02',
    category: 'biology',
    tier: 'kabupaten',
    format: 'short-answer',
    shortAnswerType: 'text',
    topicTag: { en: 'Plant Anatomy • Gas Exchange Pores on Leaves', id: 'Anatomi Tumbuhan • Pori Pertukaran Gas di Daun' },
    stem: {
      en: 'During bright daytime photosynthesis, green leaves absorb Carbon Dioxide (CO₂) from the air and release Oxygen (O₂) and water vapor through thousands of microscopic adjustable pores mostly on the underside of the leaf. What is the scientific name of these leaf pores (1 word)?',
      id: 'Saat fotosintesis siang hari, daun hijau menyerap Karbon Dioksida (CO₂) dari udara serta melepaskan Oksigen (O₂) dan uap air melalui ribuan pori mikroskopis yang dapat membuka-menutup di permukaan bawah daun. Apa nama ilmiah pori-pori daun tersebut (1 kata)?',
    },
    acceptedAnswers: ['stomata', 'stoma', 'mulut daun'],
    unitLabel: { en: 'Scientific Term', id: 'Istilah Biologi' },
    placeholder: { en: 'Type 1 word (e.g. Stomata)', id: 'Ketik 1 kata (mis. Stomata)' },
    hintStep: {
      en: 'Think of the tiny "mouths" on the lower leaf epidermis guarded by two kidney-shaped guard cells (sel penjaga)!',
      id: 'Ingat nama ilmiah "mulut daun" pada lapisan epidermis bawah daun yang dijaga oleh dua sel penjaga (guard cells)!',
    },
    solutionStep: {
      en: 'STOMATA (singular: stoma) are microscopic pores surrounded by guard cells that open in daylight to let CO₂ enter for photosynthesis and close during extreme heat to prevent excessive water loss (transpiration)!',
      id: 'STOMATA (mulut daun) adalah pori mikroskopis yang diapit sel penjaga; terbuka saat terang agar CO₂ masuk untuk fotosintesis, dan menutup saat sangat terik agar tumbuhan tidak kehilangan terlalu banyak air (transpirasi)!',
    },
    osnTrick: {
      en: 'Compare 2 Plant Gas Pores for OSN: Leaf pores = STOMATA • Woody stem pores = LENTICELS (Lentisel)!',
      id: 'Hafalan Pasangan OSN: Pori napas di DAUN = STOMATA • Pori napas di BATANG BERKAYU = LENTISEL!',
    },
  },
  {
    id: 'osn-03',
    code: 'OSN-03',
    category: 'chemistry',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Chemistry • pH Scale & Acid Neutralization', id: 'Kimia Dasar • Skala pH & Netralisasi Asam' },
    visualId: 'chart-ph-scale',
    stem: {
      en: 'Study the 0–14 pH scale above. A patient suffers painful heartburn because their stomach produces too much strong hydrochloric acid (HCl, pH 1–2). Why does swallowing an antacid tablet (pH 9–10) relieve the pain quickly?',
      id: 'Perhatikan skala pH 0–14 di atas. Seorang pasien sakit maag karena lambungnya menghasilkan terlalu banyak asam klorida (HCl, pH 1–2). Mengapa minum obat maag/antasida (pH 9–10) dapat meredakan nyeri tersebut dengan cepat?',
    },
    options: [
      {
        en: 'Antacid is an even stronger acid (pH 0) that dissolves stomach acid.',
        id: 'Antasida adalah asam yang jauh lebih kuat (pH 0) untuk melarutkan asam lambung.',
      },
      {
        en: 'Antacid turns stomach acid into solid plastic.',
        id: 'Antasida mengubah asam lambung menjadi padatan plastik.',
      },
      {
        en: 'Antacid is a weak BASE (alkaline) that reacts with excess stomach ACID to neutralize it toward safe neutral pH (forming salt + water).',
        id: 'Antasida bersifat BASA lemah yang bereaksi menetralkan kelebihan ASAM lambung menuju pH lebih netral (membentuk garam + air).',
      },
      {
        en: 'Antacid lowers stomach temperature to 0°C so acid freezes.',
        id: 'Antasida menurunkan suhu lambung hingga 0°C agar asam membeku.',
      },
    ],
    correctIndex: 2,
    hintStep: {
      en: 'Look at the pH scale: pH 1–2 is ACIDIC, while pH 9–10 is BASIC (Alkaline). What happens chemically when an Acid meets a Base?',
      id: 'Lihat posisi skala pH: pH 1–2 adalah ASAM, sedangkan pH 9–10 adalah BASA. Reaksi apa yang terjadi saat Asam bertemu Basa?',
    },
    solutionStep: {
      en: 'Acid (pH < 7) + Base (pH > 7) → Salt + Water (Neutralization Reaction!). Antacid medicine contains mild bases such as Magnesium Hydroxide Mg(OH)₂ that gently raise the overly acidic stomach pH back toward comfort.',
      id: 'Asam (pH < 7) + Basa (pH > 7) → Garam + Air (Reaksi Netralisasi!). Obat maag (antasida) mengandung basa lemah seperti Magnesium Hidroksida Mg(OH)₂ yang menetralkan kelebihan asam lambung HCl.',
    },
    osnTrick: {
      en: 'OSN Chemistry pH Rule: pH < 7 = Acid (sour/corrosive), pH = 7 = Neutral (pure water), pH > 7 = Base (bitter/slippery). Neutralize acid using a weak base — NEVER drink strong acid!',
      id: 'Aturan Emas Kimia pH: pH < 7 = Asam, pH = 7 = Netral, pH > 7 = Basa. Untuk menetralkan asam (maag/tanah asam/sengatan semut) selalu pakai BASA lemah!',
    },
  },
  {
    id: 'osn-04',
    code: 'OSN-04',
    category: 'biology',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Plant Growth • Etiolation Data Analysis', id: 'Pertumbuhan Tumbuhan • Analisis Etiolasi' },
    visualId: 'chart-plant-growth',
    stem: {
      en: 'Analyze the 14-day mung bean bar graph above. Surprisingly, Pot A kept in total darkness (0h sunlight) grew TALLER (21 cm) than Pot C in healthy sunlight (18 cm), yet Pot A had a thin, weak, pale-yellow stem. What biological phenomenon explains Pot A?',
      id: 'Amati diagram batang kecambah kacang hijau hari ke-14 di atas. Uniknya, Pot A di tempat gelap total (0 jam cahaya) tumbuh LEBIH TINGGI (21 cm) dibanding Pot C di tempat terang (18 cm), tetapi batangnya kurus, lemah, dan kuning pucat. Fenomena biologi apa yang menjelaskan Pot A?',
    },
    options: [
      {
        en: 'Etiolation — without sunlight, growth hormone (auxin) rapidly stretches the stem upward to search for light while chlorophyll cannot develop.',
        id: 'Etiolasi — tanpa cahaya, hormon pertumbuhan (auksin) memacu pemanjangan batang cepat mencari cahaya, tetapi klorofil tidak terbentuk.',
      },
      {
        en: 'Photosynthesis works faster in total darkness than in bright sunlight.',
        id: 'Fotosintesis berlangsung lebih cepat di ruang gelap total dibanding di bawah matahari.',
      },
      {
        en: 'Sunlight destroys plant cells so Pot C grew shorter.',
        id: 'Sinar matahari merusak sel tumbuhan sehingga Pot C menjadi lebih pendek.',
      },
      {
        en: 'Pot A accidentally turned into a fungus that does not need light.',
        id: 'Pot A berubah menjadi jamur yang tidak memerlukan cahaya.',
      },
    ],
    correctIndex: 0,
    hintStep: {
      en: 'Does taller automatically mean healthier? Notice the color ("pale yellow") and strength ("thin & weak") of Pot A!',
      id: 'Apakah lebih tinggi otomatis lebih sehat? Perhatikan ciri warna ("kuning pucat") dan batang ("kurus & lemah") pada Pot A!',
    },
    solutionStep: {
      en: 'In darkness, the plant hormone auxin stays active and stretches cells rapidly (etiolation) so the sprout tries to reach sunlight before its seed food runs out. However, without light, chlorophyll cannot form and photosynthesis cannot make new food, leaving the plant weak and yellow.',
      id: 'Di tempat gelap, hormon auksin bekerja sangat aktif memanjangkan sel batang (etiolasi) agar kecambah cepat mencari cahaya sebelum cadangan makanan bijinya habis. Tanpa cahaya, klorofil gagal terbentuk sehingga daun pucat dan batang rapuh.',
    },
    osnTrick: {
      en: 'Classic OSN Trap: Never assume "dark sprout = short"! Dark sprouts grow TALLER at first (etiolation) before wilting — healthy sunlit plants are sturdy, green, and leafy!',
      id: 'Jebakan Klasik OSN: Jangan terkecoh mengira kecambah gelap itu pendek! Justru di awal kecambah gelap tumbuh LEBIH TINGGI (etiolasi) namun pucat dan lemah!',
    },
  },
  {
    id: 'osn-05',
    code: 'OSN-05',
    category: 'chemistry',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Chemistry • Physical Change vs. Chemical Change', id: 'Kimia Materi • Perubahan Fisika vs. Perubahan Kimia' },
    dataTable: {
      caption: { en: 'Four Everyday Matter Changes Observed in Science Lab', id: 'Empat Peristiwa Perubahan Materi di Laboratorium IPA' },
      headers: [
        { en: 'Event', id: 'Peristiwa' },
        { en: 'Observation', id: 'Pengamatan' },
      ],
      rows: [
        [{ en: '(1) Candle wax melting', id: '(1) Lilin dipanaskan meleleh' }, { en: 'Solid wax becomes liquid wax, hardens again when cooled', id: 'Lilin padat mencair, kembali padat saat dingin' }],
        [{ en: '(2) Iron nail rusting', id: '(2) Paku besi berkarat' }, { en: 'Shiny gray iron forms brittle reddish-brown iron oxide', id: 'Besi abu mengilap berubah jadi karat cokelat rapuh' }],
        [{ en: '(3) Salt dissolving in water', id: '(3) Garam dilarutkan di air' }, { en: 'Water tastes salty; salt crystals return upon evaporation', id: 'Air terasa asin; kristal garam kembali jika air diuapkan' }],
        [{ en: '(4) Milk souring into yogurt', id: '(4) Susu difermentasi jadi yogurt' }, { en: 'Sweet milk forms new lactic acid & cannot revert to fresh milk', id: 'Susu manis membentuk asam laktat baru & tak bisa kembali' }],
      ],
    },
    stem: {
      en: 'Examine the 4 events in the lab table above. Which pair represents CHEMICAL CHANGES (producing brand-new substances that cannot simply be reversed by cooling or drying)?',
      id: 'Perhatikan 4 peristiwa pada tabel di atas. Pasangan nomor manakah yang merupakan PERUBAHAN KIMIA (menghasilkan zat baru dan tidak dapat kembali hanya dengan pendinginan/penguapan)?',
    },
    options: [
      { en: '(1) and (3)', id: '(1) dan (3)' },
      { en: '(1) and (2)', id: '(1) dan (2)' },
      { en: '(2) and (3)', id: '(2) dan (3)' },
      { en: '(2) and (4)', id: '(2) dan (4)' },
    ],
    correctIndex: 3,
    hintStep: {
      en: 'Ask ONE key Chemistry question for each event: "Was a BRAND-NEW chemical substance formed?" Melting and dissolving keep the exact same molecules!',
      id: 'Ajukan SATU pertanyaan Kimia pada tiap nomor: "Apakah terbentuk ZAT BARU?" Mencair dan melarut tidak mengubah jenis molekul zatnya!',
    },
    solutionStep: {
      en: '(1) Melting wax and (3) Dissolving salt are PHYSICAL changes — wax is still wax and salt is still salt (reversible!). (2) Rusting forms Iron Oxide (new reddish brittle substance) and (4) Fermentation creates Lactic Acid (new sour substance) — both are CHEMICAL changes!',
      id: '(1) Lilin meleleh dan (3) Garam melarut adalah perubahan FISIKA — jenis zat tetap sama dan mudah kembali! (2) Besi berkarat membentuk oksida besi baru dan (4) Fermentasi susu membentuk asam laktat baru — keduanya perubahan KIMIA!',
    },
    osnTrick: {
      en: '4 Instant Clues of Chemical Change: Burning/Ash, Rusting/Corrosion, Fermentation/Rotting, Gas Bubbles/Color Shift + New Substance! Note: Candle WAX melting = Physical, Candle WICK burning = Chemical!',
      id: '4 Kata Kunci Perubahan Kimia: Dibakar (abu), Berkarat, Fermentasi/Membusuk, Timbul Gas/Endapan Baru! Awas jebakan OSN: Lilin MELELEH = Fisika, sumbu lilin TERBAKAR = Kimia!',
    },
  },
  {
    id: 'osn-06',
    code: 'OSN-06',
    category: 'physics',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Heat & Phase Change • Ice Heating Curve', id: 'Kalor & Wujud • Grafik Pemanasan Es Batu' },
    visualId: 'chart-heating-curve',
    stem: {
      en: 'Study the heating curve of ice above. Between minute 2 and minute 6 (segment B–C), the burner keeps supplying steady heat, yet the thermometer stays flat at 0°C. What is happening during segment B–C?',
      id: 'Perhatikan grafik pemanasan es batu di atas. Antara menit ke-2 hingga menit ke-6 (ruas B–C), api kompor terus memberi panas, tetapi suhu tetap mendatar di 0°C. Apa yang sebenarnya terjadi pada ruas B–C?',
    },
    options: [
      {
        en: 'The burner accidentally turned off between minute 2 and minute 6.',
        id: 'Api kompor mati sementara antara menit ke-2 sampai menit ke-6.',
      },
      {
        en: 'The ice is melting into liquid water — absorbed heat energy is used to break solid bonds rather than raise temperature.',
        id: 'Es sedang mencair menjadi air — kalor yang diserap dipakai memutus ikatan padat, bukan menaikkan suhu.',
      },
      {
        en: 'The water is already boiling into steam at 0°C.',
        id: 'Air sudah mendidih menjadi uap air pada suhu 0°C.',
      },
      {
        en: 'The thermometer is broken because ice can never stay at 0°C.',
        id: 'Termometer rusak karena es tidak pernah bisa berada di suhu 0°C.',
      },
    ],
    correctIndex: 1,
    hintStep: {
      en: 'Look at the temperature of segment B–C (0°C): 0°C is the exact melting point of pure ice!',
      id: 'Perhatikan suhu pada ruas mendatar B–C (0°C): 0°C adalah titik lebur tepat es murni!',
    },
    solutionStep: {
      en: 'From A to B (−10°C → 0°C), heat warms solid ice. From B to C (0°C flat), every joule of heat becomes latent heat of melting to loosen rigid solid particles into liquid water, so temperature stays constant until ALL ice has melted at point C!',
      id: 'Dari A ke B (−10°C → 0°C), kalor menaikkan suhu es. Di ruas B–C (tetap 0°C), seluruh kalor dipakai sebagai kalor lebur untuk mengubah wujud es padat menjadi air cair sehingga suhu tidak naik sampai seluruh es mencair di titik C!',
    },
    osnTrick: {
      en: 'OSN Rule: On ANY heating/cooling curve, a FLAT horizontal segment ALWAYS means a phase change (melting at 0°C or boiling at 100°C)!',
      id: 'Trik Cepat OSN: Pada grafik suhu vs. waktu, garis MENDATAR selalu berarti sedang terjadi PERUBAHAN WUJUD (melebur di 0°C atau mendidih di 100°C)!',
    },
  },
  {
    id: 'osn-07',
    code: 'OSN-07',
    category: 'biology',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Photosynthesis • Sachs Iodine Starch Test', id: 'Fotosintesis • Uji Sachs & Larutan Lugol' },
    dataTable: {
      caption: { en: 'Results of Sachs Leaf Starch Experiment (Dripped with Lugol / Iodine)', id: 'Hasil Percobaan Sachs Uji Amilum Daun (Ditetesi Larutan Lugol / Yodium)' },
      headers: [
        { en: 'Leaf Half', id: 'Bagian Daun' },
        { en: 'Sunlight Exposure', id: 'Paparan Cahaya' },
        { en: 'Color After Iodine Drop', id: 'Warna Setelah Ditetesi Lugol' },
      ],
      rows: [
        [{ en: 'Uncovered Half', id: 'Bagian Terbuka' }, { en: 'Full morning sun', id: 'Sinar matahari penuh' }, { en: 'Dark Blue-Black', id: 'Biru Tua Kehitaman' }],
        [{ en: 'Aluminum-Foil Covered Half', id: 'Bagian Tertutup Aluminium Foil' }, { en: 'Blocked (0% light)', id: 'Tertutup (0% cahaya)' }, { en: 'Pale Yellow-Brown', id: 'Kuning Kecokelatan Pucat' }],
      ],
    },
    stem: {
      en: 'In a classic Sachs experiment, a green leaf is half-covered with aluminum foil before sunrise, plucked at noon, boiled in water, decolorized in warm alcohol, and tested with iodine (Lugol). What does the dark blue-black color on the uncovered half prove?',
      id: 'Pada percobaan Sachs, separuh daun ditutup aluminium foil sejak fajar, dipetik siang hari, direbus air, dilarutkan klorofilnya dengan alkohol hangat, lalu ditetesi Lugol/yodium. Apa yang dibuktikan warna biru tua kehitaman pada bagian terbuka?',
    },
    options: [
      {
        en: 'Aluminum foil permanently destroys leaf cells.',
        id: 'Aluminium foil merusak seluruh sel daun secara permanen.',
      },
      {
        en: 'Boiling water turns every plant part blue-black even without light.',
        id: 'Air mendidih otomatis mengubah semua bagian daun menjadi biru kehitaman.',
      },
      {
        en: 'Sunlight is required for photosynthesis to produce starch (amilum) inside green leaves.',
        id: 'Cahaya matahari mutlak diperlukan pada fotosintesis untuk menghasilkan zat tepung (amilum) di daun hijau.',
      },
      {
        en: 'Photosynthesis produces Oxygen only in the dark.',
        id: 'Fotosintesis menghasilkan Oksigen hanya di tempat gelap.',
      },
    ],
    correctIndex: 2,
    hintStep: {
      en: 'Remember what Lugol/Iodine solution detects in biology labs: it turns DARK BLUE-BLACK specifically when STARCH (amilum) is present!',
      id: 'Ingat fungsi larutan Lugol/yodium di lab biologi: berubah warna menjadi BIRU TUA KEHITAMAN khusus bila ada kandungan AMILUM (zat tepung)!',
    },
    solutionStep: {
      en: 'Only the sunlit half performed photosynthesis and stored glucose as starch (amilum), reacting with Lugol/Iodine to turn dark blue-black. Boiling kills cells and softens membranes; warm alcohol dissolves green chlorophyll so the color change is clearly visible!',
      id: 'Hanya bagian daun yang terkena cahaya yang berfotosintesis dan membentuk amilum sehingga bereaksi biru kehitaman dengan Lugol. Merebus air mematikan sel, sedangkan alkohol hangat melarutkan klorofil agar perubahan warna terlihat jelas!',
    },
    osnTrick: {
      en: 'Memorize the 2 Classic Photosynthesis Experiments for OSN: Sachs (Lugol/Iodine) proves STARCH + LIGHT; Ingenhousz (Hydrilla bubbles underwater) proves OXYGEN!',
      id: 'Hafalan Wajib OSN: Percobaan Sachs (Lugol) membuktikan AMILUM + CAHAYA; Percobaan Ingenhousz (gelembung Hydrilla) membuktikan OKSIGEN!',
    },
  },
  {
    id: 'osn-08',
    code: 'OSN-08',
    category: 'biology',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Human Anatomy • Heart Chamber Wall Thickness', id: 'Anatomi Manusia • Ketebalan Otot Ruang Jantung' },
    visualId: 'chart-blood-heart',
    stem: {
      en: 'Examine the 4-chamber human heart cross-section above. Which chamber has the THICKEST muscular wall, and WHY does human anatomy need it to be so strong?',
      id: 'Perhatikan penampang 4 ruang jantung manusia di atas. Ruang jantung manakah yang memiliki lapisan dinding otot PALING TEBAL, dan MENGAPA struktur tubuh kita memerlukannya?',
    },
    options: [
      {
        en: 'Left Ventricle (Bilik Kiri) — because it must pump O₂-rich blood at high pressure all the way from head to toes across the entire body!',
        id: 'Bilik Kiri (Left Ventricle) — karena harus memompa darah kaya O₂ bertekanan tinggi ke seluruh tubuh dari ujung kepala hingga ujung kaki!',
      },
      {
        en: 'Right Atrium (Serambi Kanan) — because it pumps blood out through the skin.',
        id: 'Serambi Kanan — karena memompa darah langsung keluar lewat kulit.',
      },
      {
        en: 'Left Atrium (Serambi Kiri) — because it stores food nutrients from the stomach.',
        id: 'Serambi Kiri — karena menyimpan cadangan makanan dari lambung.',
      },
      {
        en: 'Right Ventricle (Bilik Kanan) — because the lungs are located down in the feet.',
        id: 'Bilik Kanan — karena letak paru-paru sangat jauh di telapak kaki.',
      },
    ],
    correctIndex: 0,
    hintStep: {
      en: 'Compare pumping distance: Atria only push blood one inch down to the ventricles; Right Ventricle pumps right next door to the lungs; Left Ventricle pumps to the ENTIRE body!',
      id: 'Bandingkan jarak pompanya: Serambi hanya mendorong darah turun ke bilik; Bilik Kanan hanya ke paru-paru di sebelahnya; Bilik Kiri harus mendorong darah ke SELURUH tubuh!',
    },
    solutionStep: {
      en: 'The LEFT VENTRICLE (Bilik Kiri) has the thickest cardiac muscle wall (about 3× thicker than the Right Ventricle!) so it can generate strong blood pressure to push oxygenated blood through the Aorta to every organ from the brain down to the toes!',
      id: 'BILIK KIRI (Left Ventricle) memiliki dinding otot jantung paling tebal (sekitar 3× lebih tebal dari Bilik Kanan!) agar mampu menghasilkan tekanan pompa sangat kuat lewat Aorta menuju otak hingga ujung kaki!',
    },
    osnTrick: {
      en: 'OSN-K 2025 Favorite: Structure ALWAYS matches Function! Thickest heart muscle = Bilik Kiri (pumps farthest: whole body); Medium = Bilik Kanan (to lungs); Thinnest = Serambi (just receives blood)!',
      id: 'Prinsip Emas Biologi OSN: Struktur SELALU cocok dengan Fungsi! Otot tertebal = Bilik Kiri (ke seluruh tubuh); Sedang = Bilik Kanan (ke paru-paru); Tertipis = Serambi!',
    },
  },
  {
    id: 'osn-09',
    code: 'OSN-09',
    category: 'chemistry',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Matter Properties • Density & Floating Table', id: 'Sifat Zat • Tabel Massa Jenis & Terapung' },
    dataTable: {
      caption: { en: 'Mass & Volume Measurements of 4 Mystery Blocks (Water density = 1.0 g/cm³)', id: 'Data Massa & Volume 4 Balok Misterius (Massa jenis air = 1,0 g/cm³)' },
      headers: [
        { en: 'Block', id: 'Balok' },
        { en: 'Mass (g)', id: 'Massa (g)' },
        { en: 'Volume (cm³)', id: 'Volume (cm³)' },
      ],
      rows: [
        [{ en: 'Block A', id: 'Balok A' }, { en: '30 g', id: '30 g' }, { en: '40 cm³', id: '40 cm³' }],
        [{ en: 'Block B', id: 'Balok B' }, { en: '45 g', id: '45 g' }, { en: '30 cm³', id: '30 cm³' }],
        [{ en: 'Block C', id: 'Balok C' }, { en: '24 g', id: '24 g' }, { en: '30 cm³', id: '30 cm³' }],
        [{ en: 'Block D', id: 'Balok D' }, { en: '60 g', id: '60 g' }, { en: '50 cm³', id: '50 cm³' }],
      ],
    },
    stem: {
      en: 'All four mystery blocks in the table above are gently dropped into a tank of pure water (density = 1.0 g/cm³). Which TWO blocks will FLOAT?',
      id: 'Keempat balok pada tabel di atas dimasukkan perlahan ke dalam tangki air murni (massa jenis = 1,0 g/cm³). DUA balok manakah yang akan TERAPUNG?',
    },
    options: [
      { en: 'Block B and Block D', id: 'Balok B dan Balok D' },
      { en: 'Block A and Block C', id: 'Balok A dan Balok C' },
      { en: 'Block A and Block B', id: 'Balok A dan Balok B' },
      { en: 'Block C and Block D', id: 'Balok C dan Balok D' },
    ],
    correctIndex: 1,
    hintStep: {
      en: 'Calculate density = Mass ÷ Volume (ρ = m / V) for each block. Objects float in water when their density is LESS than 1.0 g/cm³!',
      id: 'Hitung massa jenis = Massa ÷ Volume (ρ = m / V) tiap balok. Benda terapung di air jika massa jenisnya KURANG dari 1,0 g/cm³!',
    },
    solutionStep: {
      en: 'Block A: 30 ÷ 40 = 0.75 g/cm³ (< 1.0, FLOATS!). Block B: 45 ÷ 30 = 1.50 g/cm³ (sinks). Block C: 24 ÷ 30 = 0.80 g/cm³ (< 1.0, FLOATS!). Block D: 60 ÷ 50 = 1.20 g/cm³ (sinks). Thus A and C float!',
      id: 'Balok A: 30 ÷ 40 = 0,75 g/cm³ (< 1,0, TERAPUNG!). Balok B: 45 ÷ 30 = 1,50 g/cm³ (tenggelam). Balok C: 24 ÷ 30 = 0,80 g/cm³ (< 1,0, TERAPUNG!). Balok D: 60 ÷ 50 = 1,20 g/cm³ (tenggelam). Jadi A dan C terapung!',
    },
    osnTrick: {
      en: 'Super-Fast Shortcut: In pure water (1.0 g/cm³), you don’t even need division! Simply check if Mass (g) < Volume (cm³) → FLOATS! Only A (30 < 40) and C (24 < 30) pass!',
      id: 'Trik Super Cepat: Untuk air murni (1,0 g/cm³), tak perlu membagi! Cek saja apakah angka Massa < Volume → pasti TERAPUNG! Hanya A (30 < 40) dan C (24 < 30)!',
    },
  },
  {
    id: 'osn-10',
    code: 'OSN-10',
    category: 'biology',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Microbiology & Health • Antibiotics vs. Bacteria & Viruses', id: 'Mikrobiologi & Kesehatan • Antibiotik untuk Bakteri vs. Virus' },
    dataTable: {
      caption: { en: 'Common Infectious Diseases & Their Causative Microbes', id: 'Daftar Penyakit Menular & Mikroorganisme Penyebabnya' },
      headers: [
        { en: 'Disease', id: 'Penyakit' },
        { en: 'Causative Microbe', id: 'Penyebab Utama' },
        { en: 'Microbe Type', id: 'Kelompok' },
      ],
      rows: [
        [{ en: 'Dengue Fever (DBD)', id: 'Demam Berdarah (DBD)' }, { en: 'Dengue virus', id: 'Virus Dengue' }, { en: 'Virus', id: 'Virus' }],
        [{ en: 'Influenza (Flu)', id: 'Influenza (Flu)' }, { en: 'Influenza virus', id: 'Virus Influenza' }, { en: 'Virus', id: 'Virus' }],
        [{ en: 'Tuberculosis (TBC)', id: 'Tuberkulosis (TBC)' }, { en: 'Mycobacterium tuberculosis', id: 'Mycobacterium tuberculosis' }, { en: 'Bacterium', id: 'Bakteri' }],
        [{ en: 'Ringworm (Kurap)', id: 'Kurap / Panu' }, { en: 'Dermatophyte mold', id: 'Jamur kulit' }, { en: 'Fungus', id: 'Jamur' }],
      ],
    },
    stem: {
      en: 'Doctors strictly warn that ANTIBIOTIC medicines work ONLY against bacterial infections (never viruses or fungi). Based on the medical table above, which disease is appropriately treated with a prescribed antibiotic?',
      id: 'Dokter mengingatkan bahwa obat ANTIBIOTIK HANYA efektif membasmi infeksi bakteri (tidak mempan pada virus maupun jamur). Berdasarkan tabel di atas, penyakit manakah yang tepat diobati dengan antibiotik resep dokter?',
    },
    options: [
      { en: 'Dengue Fever (DBD)', id: 'Demam Berdarah Dengue (DBD)' },
      { en: 'Influenza (Common Flu)', id: 'Influenza (Flu biasa)' },
      { en: 'Ringworm skin infection', id: 'Kurap / panu kulit' },
      { en: 'Tuberculosis (TBC)', id: 'Tuberkulosis (TBC)' },
    ],
    correctIndex: 3,
    hintStep: {
      en: 'Check column 3 ("Microbe Type"): antibiotics attack bacterial cell walls and bacterial ribosomes — which row is caused by a BACTERIUM?',
      id: 'Cek kolom ke-3 ("Kelompok"): antibiotik menyerang dinding sel bakteri — baris penyakit mana yang disebabkan oleh BAKTERI?',
    },
    solutionStep: {
      en: 'Tuberculosis (TBC) — along with Typhoid (Salmonella typhi) — is caused by BACTERIA, so prescribed antibiotics cure it! Dengue and Flu are caused by VIRUSES (treated with rest, hydration, vaccines for prevention), and Ringworm is a FUNGUS (treated with antifungal cream).',
      id: 'Tuberkulosis (TBC) — seperti juga Tifus (Salmonella typhi) — disebabkan oleh BAKTERI sehingga tepat diobati antibiotik! DBD dan Flu disebabkan VIRUS (antibiotik tidak mempan!), sedangkan panu/kurap disebabkan JAMUR (pakai antijamur).',
    },
    osnTrick: {
      en: 'OSN-K 2025 Health Rule: ANTIBIOTIC = BACTERIA ONLY (TBC, Typhoid, Strep throat)! Viral diseases (Flu, DBD, Measles, Polio) are prevented by VACCINES, NEVER cured by antibiotics!',
      id: 'Aturan Emas OSN Kesehatan: ANTIBIOTIK khusus BAKTERI (TBC, Tifus)! Penyakit VIRUS (Flu, DBD, Campak, Polio) dicegah dengan VAKSINASI, bukan antibiotik!',
    },
  },
  {
    id: 'osn-11',
    code: 'OSN-11',
    category: 'physics',
    tier: 'kabupaten',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Simple Machines • Lever Equilibrium', id: 'Pesawat Sederhana • Hitung Tuas' },
    visualId: 'chart-lever-beam',
    stem: {
      en: 'A heavy crate with weight W = 60 N rests on a balanced lever at load arm Lb = 2 m from the fulcrum. If you push down at effort arm Lk = 6 m on the opposite side, what minimum effort force F (in Newtons) balances the crate?',
      id: 'Sebuah peti bermassa dengan berat beban W = 60 N diletakkan pada tuas berjarak lengan beban Lb = 2 m dari titik tumpu. Jika kamu menekan pada lengan kuasa Lk = 6 m di sisi satunya, berapa gaya kuasa minimum F (dalam Newton) agar tuas seimbang?',
    },
    acceptedAnswers: ['20', '20.0', '20,0'],
    unitLabel: { en: 'N (Newtons)', id: 'N (Newton)' },
    placeholder: { en: 'Type number (e.g. 20)', id: 'Ketik angka (mis. 20)' },
    hintStep: {
      en: 'Use the Lever Law: Effort Force × Effort Arm = Load × Load Arm (F × Lk = W × Lb).',
      id: 'Gunakan rumus keseimbangan tuas: Gaya Kuasa × Lengan Kuasa = Beban × Lengan Beban (F × Lk = W × Lb).',
    },
    solutionStep: {
      en: 'F × 6 m = 60 N × 2 m → F × 6 = 120 → F = 120 ÷ 6 = 20 N. Because the effort arm is 3× longer than the load arm (Mechanical Advantage = 6/2 = 3), you only need one-third of the crate’s weight!',
      id: 'F × 6 m = 60 N × 2 m → F × 6 = 120 → F = 120 ÷ 6 = 20 N. Karena lengan kuasa 3× lebih panjang dari lengan beban (Keuntungan Mekanis = 6/2 = 3), gaya yang dibutuhkan cukup sepertiga berat beban!',
    },
    osnTrick: {
      en: 'Fast Check: Mechanical Advantage KM = Lk / Lb = 6 / 2 = 3. Divide the load immediately: 60 ÷ 3 = 20 N!',
      id: 'Trik Cepat OSN: Cari Keuntungan Mekanis dulu: KM = Lk / Lb = 6 / 2 = 3, lalu langsung bagi beban: 60 ÷ 3 = 20 N!',
    },
  },
  {
    id: 'osn-12',
    code: 'OSN-12',
    category: 'physics',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Sound Speed Across Mediums Data Table', id: 'Kecepatan Rambat Bunyi di Berbagai Medium' },
    dataTable: {
      caption: { en: 'Approximate Speed of Sound in Different Mediums', id: 'Perkiraan Cepat Rambat Bunyi pada Berbagai Medium' },
      headers: [
        { en: 'Medium', id: 'Medium' },
        { en: 'State', id: 'Wujud' },
        { en: 'Sound Speed (m/s)', id: 'Cepat Rambat (m/s)' },
      ],
      rows: [
        [{ en: 'Steel Ship Hull', id: 'Lambung Kapal Baja' }, { en: 'Solid', id: 'Padat' }, { en: '5,000 m/s', id: '5.000 m/s' }],
        [{ en: 'Seawater', id: 'Air Laut' }, { en: 'Liquid', id: 'Cair' }, { en: '1,500 m/s', id: '1.500 m/s' }],
        [{ en: 'Warm Air', id: 'Udara Hangat' }, { en: 'Gas', id: 'Gas' }, { en: '340 m/s', id: '340 m/s' }],
        [{ en: 'Outer Space', id: 'Ruang Hampa' }, { en: 'Vacuum', id: 'Hampa' }, { en: '0 m/s', id: '0 m/s' }],
      ],
    },
    stem: {
      en: 'A sonar buoy 1,500 m away emits a loud metallic clang both underwater and in the air at the exact same instant. A scuba diver underwater hears the clang after 1.0 second, while a boater in the air hears it roughly 4.4 seconds later. Why does the diver hear it over 3 seconds sooner?',
      id: 'Pelampung sonar berjarak 1.500 m membunyikan dentuman bersamaan di dalam air dan di udara. Penyelam di bawah air mendengarnya dalam 1,0 detik, sedangkan pelaut di udara baru mendengarnya sekitar 4,4 detik. Mengapa penyelam mendengarnya lebih dari 3 detik lebih cepat?',
    },
    options: [
      {
        en: 'Sound waves travel fastest where there are no particles at all.',
        id: 'Gelombang bunyi merambat paling cepat jika tidak ada partikel sama sekali.',
      },
      {
        en: 'Human ears magically double sound speed when wet.',
        id: 'Telinga manusia otomatis menggandakan kecepatan bunyi saat basah.',
      },
      {
        en: 'Liquid seawater particles are packed much closer together than air molecules, passing mechanical sound vibrations over 4× faster!',
        id: 'Partikel zat cair (air laut) tersusun jauh lebih rapat dibanding gas udara, sehingga meneruskan getaran bunyi lebih dari 4× lebih cepat!',
      },
      {
        en: 'Air completely blocks sound from reaching boats.',
        id: 'Udara menahan bunyi sepenuhnya sehingga tidak sampai ke perahu.',
      },
    ],
    correctIndex: 2,
    hintStep: {
      en: 'Compare the particle arrangement of Solid (5,000 m/s) > Liquid (1,500 m/s) > Gas (340 m/s) > Vacuum (0 m/s).',
      id: 'Bandingkan kerapatan partikel Padat (5.000 m/s) > Cair (1.500 m/s) > Gas (340 m/s) > Hampa (0 m/s).',
    },
    solutionStep: {
      en: 'Sound is a mechanical vibration transferred from particle to particle. In seawater (1,500 m/s), t = 1,500 / 1,500 = 1.0 s. In air (340 m/s), t = 1,500 / 340 ≈ 4.41 s — because gas molecules are far apart, collisions take much longer!',
      id: 'Bunyi adalah gelombang mekanik yang merambat lewat tumbukan partikel. Di air laut: t = 1.500 / 1.500 = 1,0 s. Di udara: t = 1.500 / 340 ≈ 4,41 s — karena partikel gas berjauhan, getaran diteruskan jauh lebih lambat!',
    },
    osnTrick: {
      en: 'Never mix up Light vs Sound speed! LIGHT slows down in water/glass (fastest in vacuum); SOUND speeds up in water/steel (0 m/s in vacuum)!',
      id: 'Awas Tertukar di OSN! CAHAYA paling cepat di ruang hampa & melambat di air/kaca; sebaliknya BUNYI 0 m/s di hampa & paling cepat di zat PADAT!',
    },
  },
  {
    id: 'osn-13',
    code: 'OSN-13',
    category: 'earth-enquiry',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Fair Test • Electromagnet Controlled Experiment', id: 'Uji Adil • Tabel Eksperimen Elektromagnet' },
    dataTable: {
      caption: { en: 'Bima’s 4 Electromagnet Trials Lifting Steel Paperclips', id: 'Data 4 Percobaan Elektromagnet Bima Mengangkat Klip Baja' },
      headers: [
        { en: 'Trial', id: 'Uji' },
        { en: 'Batteries', id: 'Baterai' },
        { en: 'Wire Coils', id: 'Lilitan' },
        { en: 'Core Material', id: 'Inti Batang' },
        { en: 'Clips Lifted', id: 'Klip Terangkat' },
      ],
      rows: [
        [{ en: 'Trial 1', id: 'Uji 1' }, { en: '1 (1.5V)', id: '1 (1,5V)' }, { en: '20 turns', id: '20 lilitan' }, { en: 'Iron nail', id: 'Paku besi' }, { en: '4 clips', id: '4 klip' }],
        [{ en: 'Trial 2', id: 'Uji 2' }, { en: '1 (1.5V)', id: '1 (1,5V)' }, { en: '40 turns', id: '40 lilitan' }, { en: 'Iron nail', id: 'Paku besi' }, { en: '9 clips', id: '9 klip' }],
        [{ en: 'Trial 3', id: 'Uji 3' }, { en: '2 (3.0V)', id: '2 (3,0V)' }, { en: '40 turns', id: '40 lilitan' }, { en: 'Plastic rod', id: 'Batang plastik' }, { en: '0 clips', id: '0 klip' }],
        [{ en: 'Trial 4', id: 'Uji 4' }, { en: '2 (3.0V)', id: '2 (3,0V)' }, { en: '40 turns', id: '40 lilitan' }, { en: 'Iron nail', id: 'Paku besi' }, { en: '17 clips', id: '17 klip' }],
      ],
    },
    stem: {
      en: 'Which pair of trials in Bima’s table provides a VALID Fair Test specifically proving that increasing the NUMBER OF WIRE COILS strengthens an electromagnet?',
      id: 'Pasangan percobaan manakah pada tabel Bima yang merupakan Uji Adil (Fair Test) yang SAH untuk membuktikan bahwa menambah JUMLAH LILITAN memperkuat elektromagnet?',
    },
    options: [
      { en: 'Trial 1 and Trial 4', id: 'Uji 1 dan Uji 4' },
      { en: 'Trial 1 and Trial 2', id: 'Uji 1 dan Uji 2' },
      { en: 'Trial 2 and Trial 3', id: 'Uji 2 dan Uji 3' },
      { en: 'Trial 3 and Trial 4', id: 'Uji 3 dan Uji 4' },
    ],
    correctIndex: 1,
    hintStep: {
      en: 'In a Fair Test, ONLY ONE variable (Wire Coils) may change between the two trials — Batteries and Core Material MUST stay identical!',
      id: 'Pada Uji Adil, HANYA SATU variabel (Jumlah Lilitan) yang boleh berbeda — Jumlah Baterai dan Inti Batang WAJIB sama persis!',
    },
    solutionStep: {
      en: 'Compare Trial 1 vs. Trial 2: both use 1 battery and an Iron nail, changing ONLY wire coils (20 → 40 turns) and lifting 4 → 9 clips! (Trial 1 vs 4 changes BOTH batteries and coils, which is unfair; Trial 3 vs 4 tests Core Material: Plastic vs Iron).',
      id: 'Bandingkan Uji 1 vs. Uji 2: keduanya memakai 1 baterai dan paku besi, HANYA mengubah lilitan (20 → 40) sehingga klip naik 4 → 9! (Uji 1 vs 4 mengubah dua variabel sekaligus sehingga tidak adil; Uji 3 vs 4 menguji pengaruh bahan inti).',
    },
    osnTrick: {
      en: 'Cambridge & OSN Fair-Test Scan: Cross out any pair where 2 columns change at once. You want the exact pair where ONLY the tested column differs!',
      id: 'Trik Cepat Fair Test: Langsung coret pasangan yang mengubah 2 kolom sekaligus! Cari pasangan yang HANYA berbeda di kolom yang ditanyakan!',
    },
  },
  {
    id: 'osn-14',
    code: 'OSN-14',
    category: 'earth-enquiry',
    tier: 'kabupaten',
    format: 'mcq',
    topicTag: { en: 'Water Cycle & Urban Flood Hydrology', id: 'Siklus Air & Daya Serap Tanah (Infiltrasi)' },
    dataTable: {
      caption: { en: 'Time for 200 mL of Water to Drain Through Equal Surface Samples', id: 'Waktu 200 mL Air Meresap Menembus Berbagai Permukaan' },
      headers: [
        { en: 'Surface Sample', id: 'Jenis Permukaan' },
        { en: 'Drain Time (200 mL)', id: 'Waktu Resap (200 mL)' },
        { en: 'Surface Runoff (%)', id: 'Air Limpasan (%)' },
      ],
      rows: [
        [{ en: 'Coarse Sand', id: 'Pasir Kasar' }, { en: '12 seconds', id: '12 detik' }, { en: '5%', id: '5%' }],
        [{ en: 'Forest Loam + Roots', id: 'Tanah Humus Hutan + Akar' }, { en: '45 seconds', id: '45 detik' }, { en: '15%', id: '15%' }],
        [{ en: 'Dense Clay', id: 'Tanah Liat Padat' }, { en: '320 seconds', id: '320 detik' }, { en: '65%', id: '65%' }],
        [{ en: 'Solid Concrete Asphalt', id: 'Beton Aspal Rapat' }, { en: 'Does not drain', id: 'Tidak meresap' }, { en: '100%', id: '100%' }],
      ],
    },
    stem: {
      en: 'A hillside village replaces its forest loam with solid concrete parking lots. Using the drainage table above, what is the TWO-FOLD hydrological consequence during heavy monsoon rain?',
      id: 'Sebuah desa lereng mengganti tanah humus hutan dengan pelataran beton aspal rapat. Berdasarkan tabel di atas, apa DUA dampak hidrologis utamanya saat hujan deras musim penghujan?',
    },
    options: [
      {
        en: 'Groundwater reserves double while rivers dry out immediately during storms.',
        id: 'Cadangan air tanah berlipat ganda sementara sungai mengering saat hujan deras.',
      },
      {
        en: 'Concrete absorbs rainwater faster than coarse sand.',
        id: 'Beton menyerap air hujan lebih cepat daripada pasir kasar.',
      },
      {
        en: 'Evaporation stops completely across the entire ocean.',
        id: 'Evaporasi di seluruh lautan terhenti sepenuhnya.',
      },
      {
        en: 'Infiltration drops to nearly 0% (depleting dry-season groundwater) while surface runoff spikes toward 100% (triggering flash floods).',
        id: 'Infiltrasi turun mendekati 0% (cadangan air tanah kemarau menipis) sementara aliran permukaan melonjak 100% (memicu banjir bandang).',
      },
    ],
    correctIndex: 3,
    hintStep: {
      en: 'Look at the Concrete Asphalt row: Drain Time = "Does not drain" (zero infiltration!) and Surface Runoff = 100%!',
      id: 'Cek baris Beton Aspal Rapat: Waktu Resap = Tidak meresap (infiltrasi nol) dan Air Limpasan = 100%!',
    },
    solutionStep: {
      en: 'Water that cannot infiltrate into soil pores cannot recharge underground aquifers (causing dry wells in the dry season) AND instead rushes downhill over concrete as 100% surface runoff, overwhelming drains and causing flash floods! Solutions include biopore holes (lubang biopori), paving blocks, and green spaces.',
      id: 'Air yang gagal meresap (infiltrasi) tidak dapat mengisi akuifer air tanah (sumur kering saat kemarau) DAN langsung mengalir deras di permukaan beton (100% limpasan) hingga memicu banjir! Solusinya adalah lubang biopori, sumur resapan, dan ruang terbuka hijau.',
    },
    osnTrick: {
      en: 'OSN Ecology Keyword: Biopores (Lubang Biopori) & Grass Paving Blocks restore INFILTRATION — always pair "Flooding" + "Low Groundwater" as twin effects of concrete sealing!',
      id: 'Kata Kunci OSN Ekologi: Betonisasi selalu menimbulkan DUA akibat kembar: Banjir saat hujan + Kekeringan air tanah saat kemarau!',
    },
  },
  {
    id: 'osn-15',
    code: 'OSN-15',
    category: 'physics',
    tier: 'kabupaten',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Measurement • Graduated Cylinder & Meniscus', id: 'Alat Ukur • Gelas Ukur & Meniskus' },
    visualId: 'chart-meniscus',
    stem: {
      en: 'A student measures an irregular coral stone using a graduated cylinder. The bottom of the concave water meniscus reads 45 mL before placing the stone, and rises to 72 mL when the stone is completely submerged. What is the volume of the stone in cm³? (Recall: 1 mL = 1 cm³)',
      id: 'Seorang siswa mengukur volume batu karang tak beraturan memakai gelas ukur. Dasar meniskus cekung air terbaca 45 mL sebelum batu dimasukkan, lalu naik menjadi 72 mL saat batu tercelup penuh. Berapakah volume batu tersebut dalam cm³? (Ingat: 1 mL = 1 cm³)',
    },
    acceptedAnswers: ['27', '27.0', '27,0'],
    unitLabel: { en: 'cm³', id: 'cm³' },
    placeholder: { en: 'Type number', id: 'Ketik angka' },
    hintStep: {
      en: 'The displaced water volume equals the exact volume of the submerged stone: V_stone = V_final − V_initial.',
      id: 'Kenaikan permukaan air sama persis dengan volume batu yang masuk: V_batu = V_akhir − V_awal.',
    },
    solutionStep: {
      en: 'V_stone = 72 mL − 45 mL = 27 mL. Since 1 mL equals 1 cm³, the exact volume of the irregular coral stone is 27 cm³.',
      id: 'V_batu = 72 mL − 45 mL = 27 mL. Karena 1 mL = 1 cm³, maka volume batu karang tersebut adalah 27 cm³.',
    },
    osnTrick: {
      en: 'OSN Lab Rule: Always read clear water at the BOTTOM of the concave meniscus with eyes strictly level, and remember 1 mL = 1 cm³ and 1 L = 1,000 cm³!',
      id: 'Trik Lab OSN: Selalu baca air jernih di DASAR lengkungan meniskus sejajar mata, dan hafal 1 mL = 1 cm³ serta 1 liter = 1.000 cm³!',
    },
  },

  // =========================================================================
  // TIER 2: OSN PROVINSI / OSN-P (15 BALANCED HOTS — 6 Bio, 2 Chem, 5 Phys, 2 Earth)
  // =========================================================================
  {
    id: 'osn-16',
    code: 'OSN-16',
    category: 'biology',
    tier: 'provinsi',
    format: 'mcq',
    topicTag: { en: 'Ecology • Food Web Trophic Cascade', id: 'Ekologi • Efek Domino Jaring Makanan' },
    visualId: 'chart-foodweb-ripple',
    stem: {
      en: 'In the sawah food web diagram above, illegal hunting wipes out 90% of the Snake population. What is the MOST LIKELY chain reaction during the next harvest season?',
      id: 'Pada diagram jaring makanan sawah di atas, perburuan liar memusnahkan 90% populasi Ular. Apa reaksi berantai yang PALING MUNGKIN terjadi pada musim panen berikutnya?',
    },
    options: [
      {
        en: 'Rice harvests double because snakes used to eat rice grains.',
        id: 'Panen Padi berlipat ganda karena ular biasa memakan bulir padi.',
      },
      {
        en: 'Field Rat and Frog populations surge (fewer predators), Eagles decline (less food), and Rice harvests drop sharply as Rats devour crops!',
        id: 'Populasi Tikus dan Katak melonjak (predator berkurang), Elang menurun (kurang mangsa), dan panen Padi anjlok parah dimakan Tikus!',
      },
      {
        en: 'Eagle populations double immediately with zero snakes left.',
        id: 'Populasi Elang langsung berlipat ganda saat ular habis.',
      },
      {
        en: 'Nothing changes in the ecosystem because every species is independent.',
        id: 'Tidak ada yang berubah di ekosistem karena setiap hewan berdiri sendiri.',
      },
    ],
    correctIndex: 1,
    hintStep: {
      en: 'Check BOTH directions of arrows touching Snakes: who gets eaten BY snakes (Rats & Frogs), and who EATS snakes (Eagles)?',
      id: 'Cek DUA arah panah yang menyentuh Ular: siapa yang DIMAKAN ular (Tikus & Katak), dan siapa yang MEMAKAN ular (Elang)?',
    },
    solutionStep: {
      en: 'Snakes eat Rats and Frogs → losing 90% of snakes causes Rats and Frogs to boom! Eagles rely on Snakes → Eagle numbers drop. Meanwhile booming Field Rats eat huge amounts of Rice, severely hurting farmers’ harvests!',
      id: 'Ular memangsa Tikus & Katak → ular habis 90% membuat Tikus & Katak meledak! Elang kehilangan makanan → Elang menurun. Ledakan hama Tikus langsung melahap tanaman Padi sehingga petani gagal panen!',
    },
    osnTrick: {
      en: 'Trophic Arrow Rule: When a species drops, arrows POINTING INTO it surge (prey ↑), and arrows POINTING OUT OF it drop (predators ↓)!',
      id: 'Trik Panah Ekologi: Jika satu hewan turun, panah yang MASUK ke dia (mangsanya) akan NAIK, dan panah yang KELUAR dari dia (pemangsanya) akan TURUN!',
    },
  },
  {
    id: 'osn-17',
    code: 'OSN-17',
    category: 'biology',
    tier: 'provinsi',
    format: 'short-answer',
    shortAnswerType: 'text',
    topicTag: { en: 'Life Cycles • Incomplete Metamorphosis (Hemimetabola)', id: 'Daur Hidup • Metamorfosis Tidak Sempurna' },
    visualId: 'chart-metamorphosis',
    stem: {
      en: 'Study the metamorphosis diagram above. Grasshoppers, cockroaches, and dragonflies undergo INCOMPLETE metamorphosis (Egg → Stage X → Adult) with NO pupa stage. What is the scientific name of Stage X (the wingless young insect that looks like a miniature adult)?',
      id: 'Perhatikan bagan metamorfosis di atas. Belalang, kecoak, dan capung mengalami metamorfosis TIDAK SEMPURNA (Telur → Tahap X → Imago) tanpa fase pupa/kepompong. Apa nama ilmiah Tahap X (serangga muda mirip induk tetapi belum bersayap penuh)?',
    },
    acceptedAnswers: ['nimfa', 'nymph', 'nymphae', 'nimpha'],
    unitLabel: { en: 'Biology Term', id: 'Istilah Biologi' },
    placeholder: { en: 'e.g. Nymph / Nimfa', id: 'mis. Nimfa' },
    hintStep: {
      en: 'Complete metamorphosis has Larva + Pupa. Incomplete metamorphosis skips pupa and goes straight from Egg → N____ → Adult (Imago)!',
      id: 'Metamorfosis sempurna punya Larva + Pupa. Metamorfosis tidak sempurna tanpa pupa: Telur → N____ → Imago (Dewasa)!',
    },
    solutionStep: {
      en: 'Stage X is called a NYMPH (Nimfa)! A nymph resembles a tiny version of the adult insect without full wings or reproductive organs, and molts (sheds its exoskeleton) several times until becoming a winged adult (imago).',
      id: 'Tahap X adalah NIMFA (Nymph)! Nimfa bentuknya sudah mirip serangga dewasa namun bertubuh kecil dan belum bersayap sempurna; ia berganti kulit (ekdisis) berkali-kali hingga menjadi imago dewasa.',
    },
    osnTrick: {
      en: 'OSN-P 2025 Exact Term: Holometabola (Complete) = Egg → Larva → Pupa → Imago (Butterfly, Mosquito, Beetle); Hemimetabola (Incomplete) = Egg → NYMPH (Nimfa) → Imago (Grasshopper, Cockroach, Dragonfly)!',
      id: 'Istilah Resmi OSN-P 2025: Holometabola (Sempurna) ada Larva & Pupa; Hemimetabola (Tidak Sempurna) punya NIMFA tanpa Pupa (Belalang, Kecoak, Jangkrik, Capung)!',
    },
  },
  {
    id: 'osn-18',
    code: 'OSN-18',
    category: 'chemistry',
    tier: 'provinsi',
    format: 'mcq',
    topicTag: { en: 'Food Chemistry • Lab Reagent Nutrient Tests', id: 'Kimia Pangan • Uji Zat Makanan (Lugol, Biuret, Benedict)' },
    dataTable: {
      caption: { en: 'Student Lab Test Results on Mystery Food Sample M', id: 'Hasil Uji Reagen Kimia terhadap Sampel Makanan M' },
      headers: [
        { en: 'Lab Reagent', id: 'Reagen / Uji' },
        { en: 'Target Nutrient', id: 'Zat yang Diuji' },
        { en: 'Result on Sample M', id: 'Hasil pada Sampel M' },
      ],
      rows: [
        [{ en: 'Lugol (Iodine)', id: 'Larutan Lugol' }, { en: 'Starch (Amilum)', id: 'Amilum / Pati' }, { en: 'Stays yellowish-brown (Negative)', id: 'Tetap kuning kecokelatan (Negatif)' }],
        [{ en: 'Biuret Solution', id: 'Larutan Biuret' }, { en: 'Protein', id: 'Protein' }, { en: 'Turns bright PURPLE (Positive!)', id: 'Berubah UNGU terang (Positif!)' }],
        [{ en: 'Benedict + Heating', id: 'Benedict + Panaskan' }, { en: 'Reducing Sugar (Glucose)', id: 'Glukosa / Gula' }, { en: 'Stays sky-blue (Negative)', id: 'Tetap biru muda (Negatif)' }],
        [{ en: 'Greasy Brown Paper', id: 'Oles Kertas Buram' }, { en: 'Fat / Lipid', id: 'Lemak' }, { en: 'Leaves translucent oily spot (Positive!)', id: 'Menjadi transparan berminyak (Positif!)' }],
      ],
    },
    stem: {
      en: 'Based on the 4 chemical food reagent tests above, Sample M tested positive ONLY with Biuret (purple) and Brown Paper (translucent spot). Which everyday food is MOST LIKELY Sample M?',
      id: 'Berdasarkan hasil 4 uji kimia makanan di atas, Sampel M hanya positif pada uji Biuret (berubah ungu) dan kertas buram (transparan). Bahan makanan manakah yang PALING MUNGKIN merupakan Sampel M?',
    },
    options: [
      { en: 'Plain boiled white rice (almost pure starch)', id: 'Nasi putih rebus (didominasi amilum)' },
      { en: 'Sweet sugarcane syrup (almost pure glucose)', id: 'Sirup gula tebu (didominasi glukosa)' },
      { en: 'Fried egg yolk & roasted peanuts (rich in BOTH Protein & Fat!)', id: 'Telur goreng & kacang tanah panggang (kaya PROTEIN & LEMAK!)' },
      { en: 'Distilled pure water (zero nutrients)', id: 'Air suling murni (tanpa zat gizi)' },
    ],
    correctIndex: 2,
    hintStep: {
      en: 'Read the TWO positive rows carefully: Biuret turning PURPLE proves PROTEIN, and translucent greasy paper proves FAT (Lipid)!',
      id: 'Baca DUA baris yang positif: Biuret menjadi UNGU artinya ada PROTEIN, dan kertas buram transparan artinya ada LEMAK!',
    },
    solutionStep: {
      en: 'Sample M has no starch (Lugol stayed brown) and no glucose (Benedict stayed blue), eliminating rice and sugar syrup. Turning Biuret purple confirms PROTEIN, and making paper translucent confirms FAT — matching egg & peanuts!',
      id: 'Sampel M tidak mengandung amilum (Lugol negatif) maupun glukosa (Benedict negatif), sehingga bukan nasi atau sirup gula. Uji Biuret ungu membuktikan PROTEIN dan kertas buram transparan membuktikan LEMAK — cocok dengan telur & kacang!',
    },
    osnTrick: {
      en: 'Must-Memorize OSN Food Reagent Trio: LUGOL → Blue-Black = Starch • BIURET → Purple = Protein • BENEDICT (+ heat) → Brick-Red = Glucose • Paper → Translucent = Fat!',
      id: 'Hafalan Wajib Uji Makanan OSN: LUGOL (Biru Hitam) = Amilum • BIURET (Ungu) = Protein • BENEDICT + panas (Merah Bata) = Glukosa • Kertas Buram (Transparan) = Lemak!',
    },
  },
  {
    id: 'osn-19',
    code: 'OSN-19',
    category: 'biology',
    tier: 'provinsi',
    format: 'mcq',
    topicTag: { en: 'Taxonomy • Dichotomous Identification Key', id: 'Klasifikasi • Kunci Determinasi Dikotom' },
    visualId: 'chart-dichotomous-key',
    stem: {
      en: 'Follow the vertebrate dichotomous key diagram above carefully: Has Backbone → 1b. Cold-Blooded → 2a. Dry scaly skin and breathes solely with lungs → ANIMAL X. Which Indonesian native animal matches ANIMAL X?',
      id: 'Ikuti diagram kunci determinasi vertebrata di atas dengan teliti: Bertulang Belakang → 1b. Berdarah Dingin → 2a. Kulit bersisik kering & bernapas khusus dengan paru-paru → HEWAN X. Hewan asli Indonesia manakah yang tepat sebagai HEWAN X?',
    },
    options: [
      { en: 'Javan Hawk-Eagle (Bird / Aves)', id: 'Elang Jawa (Aves / Burung)' },
      { en: 'Sumatran Tiger (Mammal)', id: 'Harimau Sumatera (Mamalia)' },
      { en: 'Green Tree Frog (Amphibian)', id: 'Katak Pohon Hijau (Amfibi)' },
      { en: 'Komodo Dragon (Reptile)', id: 'Komodo (Reptilia)' },
    ],
    correctIndex: 3,
    hintStep: {
      en: 'Eliminate warm-blooded animals (Mammals & Birds) first, then check which cold-blooded class has DRY SCALES and LUNGS (not moist slimy skin)!',
      id: 'Coret dulu hewan berdarah panas (Mamalia & Burung), lalu cek kelas berdarah dingin mana yang berkulit SISIK KERING & berparu-paru (bukan kulit lembap)!',
    },
    solutionStep: {
      en: 'Tiger (mammal) and Eagle (bird) are warm-blooded (1a). Frogs are cold-blooded amphibians with moist skin (2b). Only the Komodo Dragon is a cold-blooded REPTILE with dry tough scales that breathes strictly using lungs (2a)!',
      id: 'Harimau (mamalia) dan Elang (burung) berdarah panas (1a). Katak adalah amfibi berkulit lembap (2b). Hanya Komodo yang merupakan REPTILIA berdarah dingin bersisik kering dan bernapas dengan paru-paru (2a)!',
    },
    osnTrick: {
      en: 'OSN Vertebrate 5-Class Cheat Sheet: Warm-blooded = Mammals & Birds ONLY; Cold-blooded = Fish (gills), Amphibians (moist skin), Reptiles (dry scales + lungs)!',
      id: 'Hafalan 5 Kelas Vertebrata OSN: Berdarah panas HANYA Mamalia & Burung; Berdarah dingin = Ikan (insang), Amfibi (kulit lembap), Reptil (sisik kering + paru)!',
    },
  },
  {
    id: 'osn-20',
    code: 'OSN-20',
    category: 'biology',
    tier: 'provinsi',
    format: 'mcq',
    topicTag: { en: 'Human Body • Exercise Physiology Data', id: 'Tubuh Manusia • Tabel Detak Jantung & Napas' },
    dataTable: {
      caption: { en: 'Nadia’s Heartbeat & Breathing Rate Before, During, and After Jogging', id: 'Data Detak Jantung & Frekuensi Napas Nadia Sebelum, Saat, dan Sesudah Lari' },
      headers: [
        { en: 'Activity State', id: 'Kondisi Aktivitas' },
        { en: 'Heart Rate (bpm)', id: 'Detak Jantung (/menit)' },
        { en: 'Breathing Rate (/min)', id: 'Napas (/menit)' },
      ],
      rows: [
        [{ en: 'Sitting Quietly', id: 'Duduk Istirahat' }, { en: '72 bpm', id: '72 kali/menit' }, { en: '16 /min', id: '16 kali/menit' }],
        [{ en: 'Jogging (5 min)', id: 'Lari Ringan (5 menit)' }, { en: '138 bpm', id: '138 kali/menit' }, { en: '34 /min', id: '34 kali/menit' }],
        [{ en: 'Rest Recovery (5 min)', id: 'Pemulihan (5 menit)' }, { en: '84 bpm', id: '84 kali/menit' }, { en: '19 /min', id: '19 kali/menit' }],
      ],
    },
    stem: {
      en: 'Based on Nadia’s physiological data table above, why do BOTH heart rate and breathing rate jump sharply together during jogging?',
      id: 'Berdasarkan tabel data fisiologi Nadia di atas, mengapa detak jantung DAN frekuensi pernapasan sama-sama melonjak tajam secara bersamaan saat berlari?',
    },
    options: [
      {
        en: 'Active leg muscles burn more energy, requiring faster Oxygen (O₂) delivery via blood and faster Carbon Dioxide (CO₂) removal through the lungs.',
        id: 'Otot aktif membutuhkan energi lebih besar, sehingga paru-paru dan jantung bekerja lebih cepat memasok Oksigen (O₂) dan membuang Karbon Dioksida (CO₂).',
      },
      {
        en: 'Running makes the heart shrink so it has to beat faster.',
        id: 'Berlari membuat ukuran jantung mengecil sehingga harus berdetak lebih cepat.',
      },
      {
        en: 'The stomach needs extra oxygen to digest breakfast during running.',
        id: 'Lambung membutuhkan lebih banyak oksigen untuk mencerna sarapan saat berlari.',
      },
      {
        en: 'Breathing rate rises only to cool down Nadia’s shoes.',
        id: 'Frekuensi napas naik semata-mata untuk mendinginkan sepatu Nadia.',
      },
    ],
    correctIndex: 0,
    hintStep: {
      en: 'Connect TWO organ systems together: Lungs bring in O₂ (and remove CO₂), while the Heart pumps that O₂-rich blood to working muscles!',
      id: 'Hubungkan DUA sistem organ sekaligus: Paru-paru mengambil O₂ (membuang CO₂), sedangkan Jantung memompa darah kaya O₂ itu menuju sel otot!',
    },
    solutionStep: {
      en: 'During exercise, muscle cells perform faster cellular respiration (Glucose + O₂ → Energy + CO₂ + Water). The lungs inhale faster (16 → 34/min) to gather O₂ and expel CO₂, while the heart pumps faster (72 → 138 bpm) to transport blood rapidly between lungs and muscles!',
      id: 'Saat berlari, sel otot melakukan respirasi sel lebih cepat (Glukosa + O₂ → Energi + CO₂ + Air). Paru-paru bernapas lebih cepat (16 → 34/menit) untuk mengambil O₂ & membuang CO₂, sementara jantung memompa lebih cepat (72 → 138/menit) mengantar darah ke otot!',
    },
    osnTrick: {
      en: 'IMSO / Cambridge Tip: Always link Breathing + Circulation + Cellular Energy together — questions love testing how two body systems cooperate!',
      id: 'Trik OSN & IMSO: Selalu hubungkan kerja sama Paru-Paru + Jantung + Energi Otot — soal olimpiade suka menguji keterkaitan antar sistem organ!',
    },
  },
  {
    id: 'osn-21',
    code: 'OSN-21',
    category: 'biology',
    tier: 'provinsi',
    format: 'mcq',
    topicTag: { en: 'Biotechnology • Helpful Food Microorganisms', id: 'Bioteknologi Pangan • Mikroorganisme Fermentasi' },
    dataTable: {
      caption: { en: 'Traditional Indonesian Fermented Foods & Microorganisms', id: 'Produk Bioteknologi Pangan Tradisional & Mikroorganismenya' },
      headers: [
        { en: 'Food Product', id: 'Produk Pangan' },
        { en: 'Raw Ingredient', id: 'Bahan Baku' },
        { en: 'Helpful Microorganism', id: 'Mikroorganisme Berperan' },
      ],
      rows: [
        [{ en: 'Tempe', id: 'Tempe' }, { en: 'Boiled Soybeans', id: 'Kedelai Rebus' }, { en: 'Rhizopus oryzae (Fungus / Mold)', id: 'Jamur Rhizopus oryzae' }],
        [{ en: 'Tape Singkong', id: 'Tape Singkong' }, { en: 'Steamed Cassava', id: 'Singkong Kukus' }, { en: 'Saccharomyces cerevisiae (Yeast)', id: 'Ragi Saccharomyces cerevisiae' }],
        [{ en: 'Yogurt', id: 'Yogurt' }, { en: 'Fresh Milk', id: 'Susu Segar' }, { en: 'Lactobacillus bulgaricus (Bacteria)', id: 'Bakteri Lactobacillus bulgaricus' }],
      ],
    },
    stem: {
      en: 'Using the biotechnology table above, which statement accurately compares how these helpful microbes transform everyday raw ingredients into nutritious foods?',
      id: 'Berdasarkan tabel bioteknologi di atas, pernyataan manakah yang PALING TEPAT membandingkan peran mikroorganisme menguntungkan tersebut?',
    },
    options: [
      {
        en: 'All three fermented foods are made exclusively by viruses.',
        id: 'Ketiga makanan fermentasi tersebut seluruhnya dibuat menggunakan virus.',
      },
      {
        en: 'Tempe is bound by white fungal threads (Rhizopus), Tape uses yeast (Saccharomyces) to turn starch sweet, and Yogurt uses bacteria (Lactobacillus) to turn milk tangily thick.',
        id: 'Tempe direkatkan benang jamur (Rhizopus), Tape memanfaatkan ragi (Saccharomyces) mengubah pati jadi manis, dan Yogurt memakai bakteri (Lactobacillus) mengasamkan susu.',
      },
      {
        en: 'Lactobacillus is a mushroom that binds soybeans into tempe.',
        id: 'Lactobacillus adalah jamur yang merekatkan biji kedelai menjadi tempe.',
      },
      {
        en: 'Fermentation destroys all nutrients so humans cannot eat fermented foods.',
        id: 'Fermentasi merusak seluruh gizi sehingga makanan fermentasi tidak bisa dimakan.',
      },
    ],
    correctIndex: 1,
    hintStep: {
      en: 'Match each microbe type cleanly: Rhizopus = Mold (Tempe), Saccharomyces = Yeast (Tape/Bread), Lactobacillus = Bacteria (Yogurt)!',
      id: 'Cocokkan jenis tiap mikroba: Rhizopus = Jamur kapang (Tempe), Saccharomyces = Ragi (Tape/Roti), Lactobacillus = Bakteri (Yogurt)!',
    },
    solutionStep: {
      en: 'Conventional biotechnology harnesses living fungi and bacteria to improve taste, digestibility, and shelf life: Rhizopus hyphae weave soybeans into protein-rich Tempe; Saccharomyces yeast ferments cassava starch into sweet Tape (and makes bread dough rise with CO₂!); Lactobacillus converts milk lactose into lactic acid for Yogurt!',
      id: 'Bioteknologi konvensional memanfaatkan jamur dan bakteri baik untuk meningkatkan rasa dan nilai cerna: hifa jamur Rhizopus mengikat kedelai jadi Tempe; ragi Saccharomyces memecah pati singkong jadi Tape (dan mengembangkan roti dengan CO₂!); bakteri Lactobacillus mengubah laktosa susu jadi asam laktat pada Yogurt!',
    },
    osnTrick: {
      en: 'OSN Biology Favorite: Memorize the "3 Golden Microbes" — Tempe = Rhizopus, Tape/Bread = Saccharomyces, Yogurt = Lactobacillus (Lacto = milk)!',
      id: 'Hafalan Wajib Biologi OSN: "Tiga Mikroba Emas" — Tempe = Rhizopus, Tape/Roti = Saccharomyces, Yogurt = Lactobacillus (Lacto = susu)!',
    },
  },
  {
    id: 'osn-22',
    code: 'OSN-22',
    category: 'biology',
    tier: 'provinsi',
    format: 'mcq',
    topicTag: { en: 'Human Homeostasis • Sweating & Thermoregulation', id: 'Homeostasis Manusia • Keringat & Pengaturan Suhu Tubuh' },
    stem: {
      en: 'When Sinta plays outdoors under midday tropical heat, her skin turns slightly pink (surface blood vessels widen) and beads of sweat appear across her forehead. How does sweating cool her body back toward 37°C?',
      id: 'Saat Sinta bermain di luar di bawah terik matahari siang, kulitnya sedikit memerah (pembuluh darah permukaan melebar) dan keringat keluar di dahinya. Bagaimana keringat membantu mendinginkan tubuh Sinta kembali ke sekitar 37°C?',
    },
    options: [
      {
        en: 'Sweat freezes on the skin surface like ice cubes.',
        id: 'Keringat membeku di permukaan kulit seperti balok es.',
      },
      {
        en: 'Sweat blocks all oxygen from entering the body.',
        id: 'Keringat menutup seluruh oksigen agar tidak masuk ke tubuh.',
      },
      {
        en: 'Sweat EVAPORATES into vapor by absorbing excess heat energy from Sinta’s skin, while widened skin blood vessels radiate heat outward!',
        id: 'Keringat MENGUAP dengan menyerap kelebihan kalor dari kulit Sinta, sementara pelebaran pembuluh darah kulit mempercepat pelepasan panas ke udara!',
      },
      {
        en: 'Sweating stops the heart from pumping warm blood.',
        id: 'Berkeringat menghentikan jantung memompa darah hangat.',
      },
    ],
    correctIndex: 2,
    hintStep: {
      en: 'Connect Biology + Physics! Remember that EVAPORATION (liquid → gas) ALWAYS ABSORBS heat from whatever surface it evaporates from!',
      id: 'Hubungkan Biologi + Kalor! Ingat bahwa PENGUAPAN (cair → gas) selalu MENYERAP kalor dari permukaan tempat ia menguap!',
    },
    solutionStep: {
      en: 'Humans are warm-blooded (homeothermic, ~37°C). In hot weather, the brain triggers vasodilation (widening skin blood vessels to carry heat to the surface) and sweat glands release water; as sweat EVAPORATES, it carries away thermal energy, cooling the skin!',
      id: 'Manusia berdarah panas (~37°C). Saat kepanasan, otak melebarkan pembuluh darah kulit (vasodilatasi) agar panas mudah dilepas, dan kelenjar keringat mengeluarkan air; ketika keringat MENGUAP, kalor dari kulit terserap pergi sehingga tubuh kembali sejuk!',
    },
    osnTrick: {
      en: 'OSN-P 2025 Homeostasis Pair: TOO HOT → Sweat + Vasodilation (wide vessels) + Less urine • TOO COLD → Shivering (muscles make heat) + Vasoconstriction (narrow vessels) + More urine!',
      id: 'Pasangan Homeostasis OSN-P 2025: KEPANASAN → Berkeringat + Pembuluh kulit melebar + Urin sedikit • KEDINGINAN → Menggigil + Pembuluh menyempit + Sering buang air kecil!',
    },
  },
  {
    id: 'osn-23',
    code: 'OSN-23',
    category: 'chemistry',
    tier: 'provinsi',
    format: 'short-answer',
    shortAnswerType: 'text',
    topicTag: { en: 'Chemistry Lab • Mixture Separation by Boiling Point', id: 'Kimia Pemisahan Campuran • Perbedaan Titik Didih' },
    visualId: 'chart-distillation',
    stem: {
      en: 'Study the chemistry lab apparatus above separating pure drinkable fresh water from salty seawater: the mixture is heated to 100°C so water turns to steam, passes through a cooled condenser back into pure liquid droplets, while salt remains behind. What is the scientific name of this separation method (1 word)?',
      id: 'Perhatikan rangkaian alat kimia di atas yang memisahkan air tawar murni dari air laut: campuran dipanaskan 100°C hingga air menguap, melewati kondensor pendingin hingga mengembun menetes sebagai air murni, sementara garam tertinggal di labu. Apa nama ilmiah metode pemisahan campuran ini (1 kata)?',
    },
    acceptedAnswers: ['distilasi', 'destilasi', 'penyulingan', 'distillation'],
    unitLabel: { en: 'Chemistry Method', id: 'Metode Kimia' },
    placeholder: { en: 'e.g. Distillation / Distilasi', id: 'mis. Distilasi' },
    hintStep: {
      en: 'Remember the 5 classic mixture-separation methods: Filtration (particle size), Evaporation/Crystallization (keeps salt), Sublimation (camphor), Chromatography (ink colors), and D___________ (evaporate + condense to collect pure liquid)!',
      id: 'Ingat 5 metode pemisahan campuran: Filtrasi (saring), Evaporasi/Kristalisasi (ambil garam), Sublimasi (kapur barus), Kromatografi (warna tinta), dan D________ / Penyulingan (uapkan + embunkan untuk ambil cairan murni)!',
    },
    solutionStep: {
      en: 'DISTILLATION (Distilasi / Penyulingan) separates mixtures based on differences in BOILING POINT by boiling the liquid into vapor and then cooling/condensing the vapor back into pure distillate (used for seawater desalination, essential oils, and crude oil refining)!',
      id: 'DISTILASI (Penyulingan) memisahkan campuran berdasarkan perbedaan TITIK DIDIH lewat proses penguapan dilanjutkan pengembunan di kondensor (dipakai untuk memperoleh air tawar murni dari air laut, minyak atsiri, dan pengolahan minyak bumi)!',
    },
    osnTrick: {
      en: 'OSN Separation Cheat Sheet: Want SALT only → Evaporation/Crystallization • Want PURE WATER from saltwater → DISTILLATION • Separate sand + water → Filtration • Separate marker ink dyes → Chromatography!',
      id: 'Trik Pemisahan Campuran OSN: Ambil GARAM saja → Evaporasi/Kristalisasi • Ambil AIR MURNI dari air laut → DISTILASI • Pasir + air → Filtrasi • Warna tinta spidol → Kromatografi!',
    },
  },
  {
    id: 'osn-24',
    code: 'OSN-24',
    category: 'physics',
    tier: 'provinsi',
    format: 'mcq',
    topicTag: { en: 'Circuits • Mixed Series–Parallel Fault Analysis', id: 'Listrik • Analisis Gangguan Rangkaian Campuran' },
    visualId: 'chart-mixed-circuit',
    stem: {
      en: 'Examine the mixed 4-bulb circuit diagram above. Bulb L1 sits on the main branch; the wire then splits into an upper branch (L2) and a lower branch (L3 and L4 in series). If Bulb L3 suddenly burns out and breaks, which bulbs STAY LIT?',
      id: 'Perhatikan diagram rangkaian campuran 4 lampu di atas. Lampu L1 berada di jalur utama; kabel lalu bercabang menjadi cabang atas (L2) dan cabang bawah (L3 dan L4 seri). Jika Lampu L3 tiba-tiba putus, lampu mana saja yang TETAP MENYALA?',
    },
    options: [
      { en: 'ALL four bulbs go off immediately.', id: 'SEMUA 4 lampu langsung padam.' },
      { en: 'Only L2 stays lit; L1, L3, and L4 go off.', id: 'Hanya L2 yang menyala; L1, L3, dan L4 padam.' },
      { en: 'L1 and L2 stay lit; L3 and L4 go off.', id: 'L1 dan L2 tetap menyala; L3 dan L4 padam.' },
      { en: 'L1, L2, and L4 stay lit; only L3 goes off.', id: 'L1, L2, dan L4 tetap menyala; hanya L3 yang padam.' },
    ],
    correctIndex: 2,
    hintStep: {
      en: 'Trace closed loops starting from the 6V battery! Can current still leave the battery, pass through L1, pass through L2, and return to the battery?',
      id: 'Telusuri jalur tertutup mulai dari baterai 6V! Apakah arus masih bisa melewati L1 lalu berbelok lewat cabang atas L2 kembali ke baterai?',
    },
    solutionStep: {
      en: 'Breaking L3 opens ONLY the lower parallel branch, so L4 (in series with L3) also goes dark. However, the complete closed loop Battery → L1 → L2 → Battery remains completely intact, so L1 and L2 stay brightly lit!',
      id: 'Putusnya L3 hanya memutus cabang paralel bawah sehingga L4 (yang seri dengan L3) ikut padam. Namun jalur tertutup Baterai → L1 → L2 → Baterai masih utuh, sehingga L1 dan L2 tetap menyala!',
    },
    osnTrick: {
      en: 'Finger-Trace Method: Put your finger on the battery "+" and trace EVERY unbroken path back to "−". Every bulb on an unbroken loop lights up; any bulb on a broken branch turns off!',
      id: 'Trik Telusur Jari: Letakkan jari di kutub baterai lalu telusuri jalur utuh yang kembali ke baterai. Lampu di jalur utuh MENYALA; yang di cabang putus PADAM!',
    },
  },
  {
    id: 'osn-25',
    code: 'OSN-25',
    category: 'physics',
    tier: 'provinsi',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Acoustics • Echo Distance Calculation', id: 'Akustik • Hitung Jarak Tebing Gema' },
    visualId: 'chart-echo-cliff',
    stem: {
      en: 'A scout stands facing a steep rock canyon wall and blows a whistle. She hears the clear reflected echo exactly 3.0 seconds later. Given the speed of sound in air is 340 m/s, how far away is the rock cliff (in meters)?',
      id: 'Seorang pramuka menghadap tebing batu curam dan meniup peluit. Ia mendengar gema pantulannya tepat 3,0 detik kemudian. Jika cepat rambat bunyi di udara 340 m/s, berapakah jarak tebing batu tersebut (dalam meter)?',
    },
    acceptedAnswers: ['510', '510.0', '510,0'],
    unitLabel: { en: 'm (meters)', id: 'm (meter)' },
    placeholder: { en: 'Type number', id: 'Ketik angka' },
    hintStep: {
      en: 'Remember! In 3.0 seconds, sound traveled TWO ways: to the cliff AND back to the scout! Use s = (v × t) ÷ 2.',
      id: 'Ingat! Dalam 3,0 detik, bunyi menempuh DUA kali jarak (pergi ke tebing + pulang ke telinga)! Pakai rumus s = (v × t) ÷ 2.',
    },
    solutionStep: {
      en: 'Total round-trip distance = 340 m/s × 3.0 s = 1,020 m. Divide by 2 to get the one-way cliff distance: s = 1,020 ÷ 2 = 510 m!',
      id: 'Jarak tempuh bolak-balik = 340 m/s × 3,0 s = 1.020 m. Bagi 2 untuk memperoleh jarak tebing satu arah: s = 1.020 ÷ 2 = 510 m!',
    },
    osnTrick: {
      en: 'Top OSN Trap: 1,020 m is ALWAYS a distractor in MCQ! Whenever you see "echo" (gema) or "sonar ocean depth" (kedalaman laut), ALWAYS divide by 2!',
      id: 'Jebakan Terpopuler OSN: Angka 1.020 m adalah jebakan lupa bagi 2! Setiap ada kata "gema", "pantulan", atau "sonar kedalaman laut", WAJIB dibagi 2!',
    },
  },
  {
    id: 'osn-26',
    code: 'OSN-26',
    category: 'physics',
    tier: 'provinsi',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Thermometry • Celsius to Réaumur Conversion', id: 'Suhu • Konversi Termometer Celcius ke Réaumur' },
    visualId: 'chart-thermometer-scales',
    stem: {
      en: 'A science beaker of warm water measures exactly 40°C on a Celsius thermometer (0°C to 100°C). What temperature does it read on a Réaumur thermometer (0°R to 80°R)?',
      id: 'Gelas kimia berisi air hangat menunjukkan suhu tepat 40°C pada termometer Celcius (skala 0°C–100°C). Berapakah suhu yang terbaca pada termometer skala Réaumur (0°R–80°R)?',
    },
    acceptedAnswers: ['32', '32.0', '32,0'],
    unitLabel: { en: '°R (Réaumur)', id: '°R (Réaumur)' },
    placeholder: { en: 'Type number', id: 'Ketik angka' },
    hintStep: {
      en: 'The ratio of Celsius to Réaumur intervals is 100 : 80 = 5 : 4. So T_R = (4 / 5) × T_C!',
      id: 'Perbandingan skala Celcius dan Réaumur adalah 100 : 80 = 5 : 4. Jadi T_R = (4 / 5) × T_C!',
    },
    solutionStep: {
      en: 'T_R = (4 / 5) × 40°C = 4 × (40 ÷ 5) = 4 × 8 = 32°R!',
      id: 'T_R = (4 / 5) × 40°C = 4 × (40 ÷ 5) = 4 × 8 = 32°R!',
    },
    osnTrick: {
      en: 'Golden OSN Scale Ratio: C : R : (F − 32) = 5 : 4 : 9! Notice 40°C is 40% of boiling (100°C), and 40% of 80°R is immediately 32°R!',
      id: 'Rasio Emas OSN: C : R : (F − 32) = 5 : 4 : 9! Trik super cepat: 40 ÷ 5 = 8, kalikan 4 langsung dapat 32°R (dan ke Fahrenheit: 8 × 9 + 32 = 104°F)!',
    },
  },
  {
    id: 'osn-27',
    code: 'OSN-27',
    category: 'physics',
    tier: 'provinsi',
    format: 'mcq',
    topicTag: { en: 'Thermal Expansion • Bimetallic Strip Bending', id: 'Pemuaian Kalor • Pembengkokan Keping Bimetal' },
    stem: {
      en: 'A bimetallic strip inside an electric iron is made by riveting a top strip of BRASS tightly to a bottom strip of IRON. When heated by the same temperature rise, Brass expands MORE than Iron. Which direction does the straight strip bend when heated?',
      id: 'Keping bimetal pada setrika listrik dibuat dengan menyatukan logam KUNINGAN di sisi atas dan BESI di sisi bawah. Saat dipanaskan, Kuningan memuai LEBIH PANJANG daripada Besi. Ke arah mana keping lurus ini melengkung saat dipanaskan?',
    },
    options: [
      {
        en: 'It bends UPWARD toward the Brass side.',
        id: 'Melengkung ke ATAS menuju arah logam Kuningan.',
      },
      {
        en: 'It stays completely straight and simply gets thicker.',
        id: 'Tetap lurus sempurna dan hanya bertambah tebal.',
      },
      {
        en: 'Both metals shrink when heated.',
        id: 'Kedua logam justru menyusut saat dipanaskan.',
      },
      {
        en: 'It bends DOWNWARD toward the Iron side (because the longer Brass top curves around the outside).',
        id: 'Melengkung ke BAWAH menuju arah logam Besi (karena Kuningan yang lebih panjang berada di sisi luar lengkungan).',
      },
    ],
    correctIndex: 3,
    hintStep: {
      en: 'Picture a running track curve: the OUTER lane is always LONGER than the INNER lane! Which metal becomes longer when heated?',
      id: 'Bayangkan lintasan lari melengkung: lintasan LUAR selalu LEBIH PANJANG dari lintasan DALAM! Logam mana yang lebih panjang saat dipanaskan?',
    },
    solutionStep: {
      en: 'Since Brass expands more, Brass becomes the LONGER outer arc while Iron forms the SHORTER inner arc — forcing the strip to curve toward the Iron side (downward)! That bending automatically opens the thermostat switch in irons when hot!',
      id: 'Karena Kuningan memuai lebih panjang, Kuningan membentuk busur LUAR yang lebih panjang sedangkan Besi berada di busur DALAM yang lebih pendek — sehingga bimetal melengkung ke arah Besi (bawah) untuk memutus sakelar setrika otomatis!',
    },
    osnTrick: {
      en: 'Unforgettable OSN Rule: Heated bimetal ALWAYS bends toward the SMALLER expansion metal (Besi); Cooled bimetal bends toward the LARGER expansion metal!',
      id: 'Hafalan Sakti Bimetal OSN: DIPANASKAN → melengkung ke koefisien muai KECIL (Besi); DIDINGINKAN → melengkung ke koefisien muai BESAR!',
    },
  },
  {
    id: 'osn-28',
    code: 'OSN-28',
    category: 'physics',
    tier: 'provinsi',
    format: 'mcq',
    topicTag: { en: 'Solid Pressure • P = F / A Adaptation', id: 'Tekanan Zat Padat • P = F / A pada Makhluk Hidup' },
    stem: {
      en: 'A 20 N duck and a 20 N chicken stand on identical wet mud. The duck’s wide webbed feet have a total contact area of 0.01 m², while the chicken’s narrow toes touch only 0.002 m². Which bird exerts LESS pressure on the mud, and by how many times?',
      id: 'Seekor bebek (berat 20 N) dan seekor ayam (berat 20 N) berdiri di lumpur sawah yang sama. Selaput kaki lebar bebek memiliki luas kontak total 0,01 m², sedangkan jari sempit ayam hanya 0,002 m². Unggas manakah yang memberi tekanan LEBIH KECIL ke lumpur, dan berapa kali lipat lebih kecil?',
    },
    options: [
      {
        en: 'The duck exerts 5× LESS pressure (2,000 Pa vs. 10,000 Pa), keeping it from sinking into mud!',
        id: 'Bebek memberi tekanan 5× LEBIH KECIL (2.000 Pa vs. 10.000 Pa), sehingga tidak terperosok di lumpur!',
      },
      {
        en: 'The chicken exerts 5× LESS pressure because its feet are smaller.',
        id: 'Ayam memberi tekanan 5× lebih kecil karena kakinya lebih sempit.',
      },
      {
        en: 'Both birds exert identical pressure because both weigh 20 N.',
        id: 'Keduanya memberi tekanan sama besar karena beratnya sama-sama 20 N.',
      },
      {
        en: 'The duck exerts 5× MORE pressure so it sinks deeper.',
        id: 'Bebek memberi tekanan 5× lebih besar sehingga terperosok lebih dalam.',
      },
    ],
    correctIndex: 0,
    hintStep: {
      en: 'Use the Pressure formula P = F ÷ A (Force divided by Area). Bigger contact area A means SMALLER pressure P!',
      id: 'Gunakan rumus Tekanan P = F ÷ A (Gaya dibagi Luas bidang tekan). Makin besar luas A, tekanan P makin KECIL!',
    },
    solutionStep: {
      en: 'Duck: P = 20 N ÷ 0.01 m² = 2,000 Pa. Chicken: P = 20 N ÷ 0.002 m² = 10,000 Pa. Because 0.01 is 5× larger than 0.002, the duck creates 5× lower pressure and walks cleanly over muddy rice fields without sinking!',
      id: 'Bebek: P = 20 ÷ 0,01 = 2.000 Pa. Ayam: P = 20 ÷ 0,002 = 10.000 Pa. Karena luas selaput bebek 5× lebih lebar, tekanannya 5× lebih kecil sehingga bebek tidak terperosok di lumpur sawah!',
    },
    osnTrick: {
      en: 'Same physics explains sharp knives (tiny area → huge pressure to cut) vs. camel wide footpads & snowshoes (huge area → tiny pressure to avoid sinking)!',
      id: 'Konsep sama sering keluar di OSN: Pisau tajam (luas kecil → tekanan besar untuk memotong) vs. kaki bebek/unta/sepatu salju (luas besar → tekanan kecil agar tak ambles)!',
    },
  },
  {
    id: 'osn-29',
    code: 'OSN-29',
    category: 'earth-enquiry',
    tier: 'provinsi',
    format: 'mcq',
    topicTag: { en: 'Astronomy • Jovian Gas Giants & Galilean Moons', id: 'Astronomi • Planet Gas Raksasa & Satelit Galileo' },
    stem: {
      en: 'In 1610, Galileo Galilei pointed his telescope at Jupiter and discovered four giant moons (Io, Europa, Ganymede, and Callisto). In our Solar System, which group lists ONLY the four Outer / Jovian Gas & Ice Giant planets located beyond the Asteroid Belt?',
      id: 'Pada tahun 1610, Galileo Galilei mengamati Jupiter lewat teleskop dan menemukan 4 satelit raksasa (Io, Europa, Ganymede, dan Callisto). Di Tata Surya kita, kelompok manakah yang HANYA berisi keempat planet Luar / Raksasa Gas & Es di luar Sabuk Asteroid?',
    },
    options: [
      { en: 'Mercury, Venus, Earth, and Mars', id: 'Merkurius, Venus, Bumi, dan Mars' },
      { en: 'Jupiter, Saturn, Uranus, and Neptune', id: 'Jupiter, Saturnus, Uranus, dan Neptunus' },
      { en: 'Earth, Mars, Jupiter, and Saturn', id: 'Bumi, Mars, Jupiter, dan Saturnus' },
      { en: 'Venus, Mars, Uranus, and Pluto', id: 'Venus, Mars, Uranus, dan Pluto' },
    ],
    correctIndex: 1,
    hintStep: {
      en: 'Remember where the Main Asteroid Belt sits: strictly between MARS (last rocky inner planet) and JUPITER (first giant outer planet)!',
      id: 'Ingat batas Sabuk Asteroid utama: berada tepat di antara MARS (planet dalam berbatu terakhir) dan JUPITER (planet luar gas pertama)!',
    },
    solutionStep: {
      en: 'The 4 Inner / Terrestrial rocky planets are Mercury, Venus, Earth, and Mars. Beyond the Asteroid Belt lie the 4 Outer / Jovian giant planets: JUPITER, SATURN (Gas Giants), URANUS, and NEPTUNE (Ice Giants) — all huge, ringed, and orbited by many moons!',
      id: '4 Planet Dalam (Terestrial/Berbatu) = Merkurius, Venus, Bumi, Mars. Di luar Sabuk Asteroid terdapat 4 Planet Luar (Jovian/Gas & Es) = JUPITER, SATURNUS, URANUS, dan NEPTUNUS — berukuran raksasa, bercincin, dan memiliki banyak satelit!',
    },
    osnTrick: {
      en: 'OSN-K 2025 Astronomy Combo: Asteroid Belt separates Mars & Jupiter • 4 Galilean Moons of Jupiter = Io, Europa, Ganymede (largest moon in Solar System!), Callisto!',
      id: 'Kombo Astronomi OSN 2025: Sabuk Asteroid di antara Mars & Jupiter • 4 Satelit Galileo Jupiter = Io, Europa, Ganymede (terbesar di Tata Surya!), Callisto!',
    },
  },
  {
    id: 'osn-30',
    code: 'OSN-30',
    category: 'earth-enquiry',
    tier: 'provinsi',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Earth Rotation • Indonesia Time Zone Flight Math', id: 'Rotasi Bumi • Hitung Zona Waktu Penerbangan' },
    stem: {
      en: 'A direct airplane departs Jakarta (WIB, UTC+7) at 08:00 WIB and flies nonstop for exactly 5 hours to Jayapura, Papua (WIT, UTC+9). At what LOCAL 24-hour clock hour (WIT, whole number) does the airplane touch down in Jayapura?',
      id: 'Pesawat langsung berangkat dari Jakarta (WIB, UTC+7) pukul 08.00 WIB dan terbang nonstop tepat 5 jam menuju Jayapura, Papua (WIT, UTC+9). Pada pukul berapakah waktu lokal Jayapura (WIT, tulis angka jam 24-jam) pesawat mendarat?',
    },
    acceptedAnswers: ['15', '15:00', '15.00'],
    unitLabel: { en: 'WIT (24h clock)', id: 'WIT (format 24 jam)' },
    placeholder: { en: 'e.g. 15', id: 'mis. 15' },
    hintStep: {
      en: 'Do it in TWO calm steps: (1) Add the 5-hour flight duration in WIB first; (2) Convert WIB → WIT by adding +2 hours!',
      id: 'Kerjakan dalam DUA langkah tenang: (1) Tambahkan dulu lama terbang 5 jam dalam WIB; (2) Konversi WIB → WIT dengan menambah +2 jam!',
    },
    solutionStep: {
      en: 'Step 1 (Arrival in WIB): 08:00 WIB + 5 hours = 13:00 WIB. Step 2 (Convert WIB UTC+7 to WIT UTC+9): 13:00 + 2 hours = 15:00 WIT!',
      id: 'Langkah 1 (Tiba dalam WIB): 08.00 WIB + 5 jam = 13.00 WIB. Langkah 2 (Ubah WIB ke WIT +2 jam): 13.00 + 2 jam = 15.00 WIT!',
    },
    osnTrick: {
      en: 'Time-Zone Flight Hack: Flying EAST (WIB → WIT) = ADD time difference (+2h); Flying WEST (WIT → WIB) = SUBTRACT (−2h)! Always add flight duration first!',
      id: 'Trik Terbang Lintas Zona: Terbang ke TIMUR (WIB → WIT) = TAMBAH selisih (+2 jam); Terbang ke BARAT (WIT → WIB) = KURANGI (−2 jam)!',
    },
  },

  // =========================================================================
  // TIER 3: OSN NASIONAL & IMSO (15 BALANCED ELITE HOTS — 6 Bio, 3 Chem, 5 Phys, 1 Earth)
  // =========================================================================
  {
    id: 'osn-31',
    code: 'OSN-31',
    category: 'biology',
    tier: 'nasional-imso',
    format: 'mcq',
    topicTag: { en: 'Double Circulation • Exact Red Blood Cell Pathway', id: 'Peredaran Darah Ganda • Rute Tepat Sel Darah Merah' },
    stem: {
      en: 'Trace ONE red blood cell carrying waste Carbon Dioxide (CO₂) starting inside the RIGHT VENTRICLE (Bilik Kanan) of a human heart. What is the EXACT order of the next structures it travels through to pick up fresh Oxygen and race toward the brain?',
      id: 'Lacak SATU sel darah merah pembawa Karbon Dioksida (CO₂) dimulai dari BILIK KANAN (Right Ventricle) jantung manusia. Urutan tepat organ/pembuluh manakah yang dilewatinya untuk mengambil Oksigen segar lalu meluncur menuju otak?',
    },
    options: [
      {
        en: 'Aorta → Brain → Left Atrium → Lungs → Right Atrium',
        id: 'Aorta → Otak → Serambi Kiri → Paru-Paru → Serambi Kanan',
      },
      {
        en: 'Pulmonary Vein → Lungs → Pulmonary Artery → Right Atrium → Aorta',
        id: 'Vena Pulmonalis → Paru-Paru → Arteri Pulmonalis → Serambi Kanan → Aorta',
      },
      {
        en: 'Pulmonary Artery → Lungs (Alveoli) → Pulmonary Vein → Left Atrium → Left Ventricle → Aorta',
        id: 'Arteri Pulmonalis → Paru-Paru (Alveolus) → Vena Pulmonalis → Serambi Kiri → Bilik Kiri → Aorta',
      },
      {
        en: 'Left Ventricle → Vena Cava → Small Intestine → Lungs → Right Atrium',
        id: 'Bilik Kiri → Vena Kava → Usus Halus → Paru-Paru → Serambi Kanan',
      },
    ],
    correctIndex: 2,
    hintStep: {
      en: 'Remember the golden naming rule: ARTERY = Always AWAY from the heart! VEIN = Always back INTO the heart! Which vessel leaves the Right Ventricle toward the Lungs?',
      id: 'Ingat aturan emas nama pembuluh: ARTERI = KELUAR dari jantung! VENA = MASUK kembali ke jantung! Pembuluh apa yang keluar dari Bilik Kanan menuju Paru-Paru?',
    },
    solutionStep: {
      en: 'From Right Ventricle (CO₂-rich) → leaves via Pulmonary ARTERY → reaches Lungs (Alveoli swap CO₂ for fresh O₂!) → returns via Pulmonary VEIN → enters Left Atrium → drops into thick Left Ventricle → rockets out through the Aorta to the brain & whole body!',
      id: 'Dari Bilik Kanan (kaya CO₂) → keluar lewat ARTERI Pulmonalis → ke Paru-Paru (Alveolus menukar CO₂ jadi O₂!) → kembali lewat VENA Pulmonalis → masuk Serambi Kiri → turun ke Bilik Kiri → dipompa kuat lewat Aorta menuju otak & seluruh tubuh!',
    },
    osnTrick: {
      en: 'Top OSN Biology Trap: Pulmonary Artery is the ONLY artery carrying O₂-poor blood, and Pulmonary Vein is the ONLY vein carrying O₂-rich blood! Remember "Artery = Away" instead of color!',
      id: 'Jebakan Terkenal OSN Biologi: Arteri Pulmonalis adalah SATU-SATUNYA arteri pembawa darah kaya CO₂, dan Vena Pulmonalis adalah SATU-SATUNYA vena pembawa darah kaya O₂!',
    },
  },
  {
    id: 'osn-32',
    code: 'OSN-32',
    category: 'biology',
    tier: 'nasional-imso',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Ecology • Trophic Energy Pyramid (10% Rule)', id: 'Ekologi • Piramida Energi & Aturan 10% Trofik' },
    visualId: 'chart-energy-pyramid',
    stem: {
      en: 'Examine the Ecosystem Energy Pyramid above. Green rice plants (Producers) capture 10,000 kcal of chemical energy. Following the Ecological 10% Rule (90% is used for life processes & lost as heat at every step), how many kcal of energy reach Consumer II (Frogs)?',
      id: 'Perhatikan Piramida Energi Ekosistem di atas. Tanaman padi (Produsen) menyimpan energi kimia 10.000 kkal. Mengikuti Aturan Ekologi 10% (90% terpakai aktivitas & lepas sebagai panas di tiap tingkat), berapa kkal energi yang sampai ke Konsumen II (Katak)?',
    },
    acceptedAnswers: ['100', '100.0', '100,0'],
    unitLabel: { en: 'kcal (kkal)', id: 'kkal' },
    placeholder: { en: 'Type number (e.g. 100)', id: 'Ketik angka (mis. 100)' },
    hintStep: {
      en: 'Each time you step UP one trophic level, divide energy by 10 (keep 10%): Producers 10,000 → Consumer I 1,000 → Consumer II = ?',
      id: 'Setiap naik satu tingkat piramida, energi dibagi 10 (hanya 10% yang berpindah): Produsen 10.000 → Konsumen I 1.000 → Konsumen II = ?',
    },
    solutionStep: {
      en: 'Producers = 10,000 kcal → Consumer I (10%) = 1,000 kcal → Consumer II (10% of 1,000) = 100 kcal → Consumer III (10% of 100) = 10 kcal! That is why top predators like Eagles always have far smaller populations than plants!',
      id: 'Produsen = 10.000 kkal → Konsumen I (10%) = 1.000 kkal → Konsumen II (10% × 1.000) = 100 kkal → Konsumen III = 10 kkal! Itulah sebabnya jumlah predator puncak seperti Elang selalu paling sedikit di alam!',
    },
    osnTrick: {
      en: 'Fast 10% Pyramid Hack: Simply chop off ONE zero per level moving UP (10,000 → 1,000 → 100 → 10)!',
      id: 'Trik Kilat Piramida 10%: Cukup coret SATU angka nol setiap naik 1 tingkat (10.000 → 1.000 → 100 → 10)!',
    },
  },
  {
    id: 'osn-33',
    code: 'OSN-33',
    category: 'chemistry',
    tier: 'nasional-imso',
    format: 'mcq',
    topicTag: { en: 'Chemistry Enquiry • Natural Acid–Base Indicators', id: 'Kimia Dasar • Indikator Alami Asam & Basa' },
    dataTable: {
      caption: { en: 'Indicator Color Chart for Acid, Neutral & Base Liquids', id: 'Tabel Perubahan Warna Indikator untuk Larutan Asam, Netral & Basa' },
      headers: [
        { en: 'Indicator', id: 'Indikator' },
        { en: 'Acid (Lime Juice)', id: 'Asam (Jeruk Nipis)' },
        { en: 'Neutral (Pure Water)', id: 'Netral (Air Murni)' },
        { en: 'Base (Soap Water)', id: 'Basa (Air Sabun)' },
      ],
      rows: [
        [{ en: 'Turmeric Extract (Kunyit)', id: 'Ekstrak Kunyit' }, { en: 'Bright Yellow', id: 'Kuning Cerah' }, { en: 'Yellow', id: 'Kuning' }, { en: 'Reddish-Brown', id: 'Merah Kecokelatan' }],
        [{ en: 'Red Litmus Paper', id: 'Lakmus Merah' }, { en: 'Stays Red', id: 'Tetap Merah' }, { en: 'Stays Red', id: 'Tetap Merah' }, { en: 'Turns Blue', id: 'Berubah Biru' }],
        [{ en: 'Blue Litmus Paper', id: 'Lakmus Biru' }, { en: 'Turns Red', id: 'Berubah Merah' }, { en: 'Stays Blue', id: 'Tetap Biru' }, { en: 'Stays Blue', id: 'Tetap Biru' }],
      ],
    },
    stem: {
      en: 'In an IMSO lab test, Mystery Liquid Q turns yellow turmeric extract deep reddish-brown AND turns red litmus paper bright blue. Which everyday household liquid is Mystery Liquid Q?',
      id: 'Pada uji lab olimpiade, Cairan Misterius Q mengubah ekstrak kunyit menjadi merah kecokelatan DAN membirukan kertas lakmus merah. Cairan rumah tangga manakah Cairan Misterius Q?',
    },
    options: [
      { en: 'Sour vinegar solution (Acid)', id: 'Larutan cuka makan (Asam)' },
      { en: 'Fresh squeezed lemon juice (Acid)', id: 'Perasan air jeruk lemon (Asam)' },
      { en: 'Distilled pure water (Neutral)', id: 'Air suling murni (Netral)' },
      { en: 'Baking soda / soapy dishwater (Alkaline / Base)', id: 'Larutan soda kue / air sabun (Basa)' },
    ],
    correctIndex: 3,
    hintStep: {
      en: 'Look across the table: which column matches BOTH "Reddish-Brown" (turmeric) AND "Turns Blue" (red litmus)?',
      id: 'Baca mendatar di tabel: kolom sifat mana yang cocok untuk kunyit "Merah Kecokelatan" SEKALIGUS lakmus merah "Berubah Biru"?',
    },
    solutionStep: {
      en: 'Both indicators confirm Mystery Liquid Q is a BASE (Alkaline)! Vinegar and lemon juice are acids (turn blue litmus red); pure water is neutral (no change). Only baking soda / soapy water is a Base!',
      id: 'Kedua indikator membuktikan Cairan Q bersifat BASA! Cuka dan jeruk adalah asam (memerahkan lakmus biru); air murni netral. Hanya larutan soda kue / air sabun yang bersifat Basa!',
    },
    osnTrick: {
      en: 'Instant Litmus Memory: "BA-sa → BI-ru" (Bases turn litmus BLUE) and "Asam → meRah" (Acids turn litmus RED)! Turmeric turns reddish-brown ONLY in Bases!',
      id: 'Hafalan Kilat Lakmus: "BA-sa → mem-BI-rukan lakmus", "A-sam → me-me-Rah-kan lakmus"! Kunyit berubah merah bata khusus di larutan BASA!',
    },
  },
  {
    id: 'osn-34',
    code: 'OSN-34',
    category: 'biology',
    tier: 'nasional-imso',
    format: 'mcq',
    topicTag: { en: 'Human Digestion • Site of Starch vs. Protein Enzymes', id: 'Pencernaan • Lokasi Enzim Pati vs. Protein' },
    stem: {
      en: 'For lunch, Arif eats steamed white rice (rich in starch) and grilled tuna (rich in protein). In which EXACT pair of organs does CHEMICAL digestion of rice START and CHEMICAL digestion of tuna START?',
      id: 'Saat makan siang, Arif menyantap nasi putih (kaya amilum/pati) dan ikan tuna panggang (kaya protein). Di pasangan organ manakah pencernaan KIMIAWI nasi DIMULAI dan pencernaan KIMIAWI ikan tuna DIMULAI?',
    },
    options: [
      {
        en: 'Rice (starch) starts in the MOUTH (salivary amylase); Tuna (protein) starts in the STOMACH (pepsin enzyme).',
        id: 'Nasi (amilum) dimulai di MULUT (enzim amilase/ptialin); Ikan tuna (protein) dimulai di LAMBUNG (enzim pepsin).',
      },
      {
        en: 'Both rice and tuna start chemical digestion inside the esophagus.',
        id: 'Nasi maupun ikan tuna sama-sama memulai pencernaan kimiawi di kerongkongan.',
      },
      {
        en: 'Tuna (protein) starts in the MOUTH; Rice (starch) starts in the LARGE INTESTINE.',
        id: 'Ikan tuna (protein) dimulai di MULUT; Nasi (amilum) dimulai di USUS BESAR.',
      },
      {
        en: 'Neither rice nor tuna undergoes chemical digestion until reaching the colon.',
        id: 'Keduanya tidak dicerna secara kimiawi hingga tiba di usus besar.',
      },
    ],
    correctIndex: 0,
    hintStep: {
      en: 'Match the 3 starting sites: Starch → Saliva (Mouth); Protein → Acid + Pepsin (Stomach); Fat → Bile + Lipase (Small Intestine)!',
      id: 'Ingat 3 lokasi awal kimiawi: Karbohidrat/Amilum → Air liur (Mulut); Protein → Pepsin (Lambung); Lemak → Empedu + Lipase (Usus Halus)!',
    },
    solutionStep: {
      en: 'Saliva contains amylase (ptialin) which starts breaking starch into maltose right in the MOUTH (that is why chewing plain rice longer tastes subtly sweet!). Protein has no mouth enzyme — its chemical breakdown begins in the STOMACH via pepsin + HCl!',
      id: 'Air liur mengandung enzim ptialin/amilase yang mulai memecah amilum nasi di MULUT (itu sebabnya nasi yang dikunyah lama terasa agak manis!). Protein tidak dicerna kimiawi di mulut, melainkan dimulai di LAMBUNG oleh enzim pepsin + HCl!',
    },
    osnTrick: {
      en: 'OSN Digestion Golden Map: Mouth = Starch (Amylase) • Stomach = Protein (Pepsin + HCl) • Small Intestine = ALL 3 (Amylase, Trypsin, Lipase + Villi absorption)!',
      id: 'Peta Emas Pencernaan OSN: Mulut = Amilum (Ptialin) • Lambung = Protein (Pepsin + HCl) • Usus Halus = Semuanya + Lemak (Empedu + Lipase)!',
    },
  },
  {
    id: 'osn-35',
    code: 'OSN-35',
    category: 'biology',
    tier: 'nasional-imso',
    format: 'mcq',
    topicTag: { en: 'Optics & Human Eye • Myopia Correction', id: 'Optik Mata • Cacat Mata Miopi & Lensa Kacamata' },
    stem: {
      en: 'Raka reads his book comfortably up close, but distant words on the classroom whiteboard look blurry. An eye exam shows that distant light rays focus IN FRONT OF his retina instead of right on it. What eye defect does Raka have, and which spectacle lens corrects it?',
      id: 'Raka dapat membaca buku dekat dengan jelas, tetapi tulisan di papan tulis jauh tampak buram. Pemeriksaan menunjukkan bayangan benda jauh jatuh DI DEPAN retina. Gangguan mata apa yang dialami Raka, dan lensa kacamata apa yang tepat menolongnya?',
    },
    options: [
      {
        en: 'Hypermetropia (Farsightedness / Rabun Dekat) — corrected with a CONVEX (plus) lens.',
        id: 'Hipermetropi (Rabun Dekat) — ditolong menggunakan lensa CEMBUNG (plus).',
      },
      {
        en: 'Myopia (Nearsightedness / Rabun Jauh) — corrected with a CONCAVE (diverging / minus) lens.',
        id: 'Miopi (Rabun Jauh) — ditolong menggunakan lensa CEKUNG (divergen / minus).',
      },
      {
        en: 'Color blindness — corrected with a flat plane mirror.',
        id: 'Buta warna — ditolong menggunakan cermin datar.',
      },
      {
        en: 'Myopia — corrected with a CONVEX (converging / plus) lens.',
        id: 'Miopi — ditolong menggunakan lensa CEMBUNG (konvergen / plus).',
      },
    ],
    correctIndex: 1,
    hintStep: {
      en: 'Light is bending TOO SOON (focusing in front of the retina). You need a lens that slightly SPREADS rays outward so focus shifts backward onto the retina!',
      id: 'Cahaya memfokus TERLALU CEPAT (di depan retina). Dibutuhkan lensa yang sedikit MENYEBARKAN sinar agar titik fokus mundur tepat ke retina!',
    },
    solutionStep: {
      en: 'Focusing in front of the retina = Myopia (Rabun Jauh / cannot see far clearly). A CONCAVE (minus) diverging lens spreads incoming parallel rays slightly before they enter the eye lens, moving the crisp image backward right onto the retina!',
      id: 'Bayangan jatuh di depan retina = Miopi (Rabun Jauh). Lensa CEKUNG (minus / divergen) sedikit menyebarkan sinar sejajar sebelum masuk ke lensa mata sehingga bayangan mundur jatuh tajam tepat di retina!',
    },
    osnTrick: {
      en: 'Easy Mnemonic: MI-O-PI → MI-nus → Cekung (focus IN FRONT); HI-permetropi → Plus → Cembung (focus BEHIND retina)!',
      id: 'Jembatan Keledai OSN: MIopi = kacamata MInus = lensa Cekung (bayangan di DEPAN retina); Hipermetropi = Plus = Cembung (bayangan di BELAKANG retina)!',
    },
  },
  {
    id: 'osn-36',
    code: 'OSN-36',
    category: 'chemistry',
    tier: 'nasional-imso',
    format: 'mcq',
    topicTag: { en: 'Environmental Chemistry • Plastic Burning, CO₂ & Greenhouse Effect', id: 'Kimia Lingkungan • Pembakaran Plastik, CO₂ & Efek Rumah Kaca' },
    stem: {
      en: 'Residents in a village routinely burn plastic packaging in open yards, while nearby peat forest fires burn for weeks. Which environmental chemistry impact accurately explains why BOTH actions severely harm human health and Earth’s climate?',
      id: 'Warga suatu desa terbiasa membakar sampah plastik di pekarangan terbuka, sementara kebakaran hutan gambut di dekatnya berlangsung berminggu-minggu. Dampak kimia lingkungan manakah yang PALING TEPAT menjelaskan bahaya keduanya bagi kesehatan dan iklim Bumi?',
    },
    options: [
      {
        en: 'Burning plastics produces fresh Oxygen (O₂) and cools down global temperatures.',
        id: 'Pembakaran plastik menghasilkan Oksigen (O₂) segar dan mendinginkan suhu Bumi.',
      },
      {
        en: 'Plastic ash turns instantly into healthy organic compost within one hour.',
        id: 'Abu plastik langsung berubah menjadi pupuk kompos organik sehat dalam satu jam.',
      },
      {
        en: 'Open combustion releases toxic gases (dioxins, CO) that damage lungs AND massive Carbon Dioxide (CO₂) that traps infrared heat, accelerating global warming!',
        id: 'Pembakaran terbuka melepas gas beracun (dioksin, CO) perusak paru-paru SEKALIGUS gas Karbon Dioksida (CO₂) yang memerangkap panas dan memperparah pemanasan global!',
      },
      {
        en: 'Forest fires remove Carbon Dioxide from the atmosphere permanently.',
        id: 'Kebakaran hutan menyerap Karbon Dioksida dari atmosfer secara permanen.',
      },
    ],
    correctIndex: 2,
    hintStep: {
      en: 'Think about the chemical products of incomplete burning of carbon-based materials (wood & plastic): Carbon Dioxide (CO₂ greenhouse gas), Carbon Monoxide (CO), and toxic dioxin fumes!',
      id: 'Ingat hasil reaksi kimia pembakaran bahan berkarbon (kayu & plastik): gas rumah kaca CO₂, gas beracun CO, serta asap dioksin berbahaya!',
    },
    solutionStep: {
      en: 'Plastics are petroleum polymers; burning them in open fires releases carcinogenic dioxins, particulate soot (PM2.5), and Carbon Monoxide (CO) causing respiratory illness, while both plastic burning and forest fires pump huge CO₂ into the atmosphere, strengthening the Greenhouse Effect! Better solution: Reduce, Reuse, Recycle (3R) & Waste Banks.',
      id: 'Plastik terbuat dari polimer minyak bumi; membakarnya secara terbuka melepas gas dioksin karsinogenik, jelaga PM2.5, dan CO yang merusak pernapasan, sekaligus bersama kebakaran hutan menyumbang CO₂ pemicu Pemanasan Global! Solusi tepatnya adalah 3R (Reduce, Reuse, Recycle) dan Bank Sampah.',
    },
    osnTrick: {
      en: 'OSN-K/Final 2025 Climate Chemistry: Main Greenhouse Gases = CO₂ (burning fossil fuels/forests) & Methane CH₄ (rotting waste/livestock); Toxic incomplete-burning gas = Carbon Monoxide (CO)!',
      id: 'Kimia Iklim OSN 2025: Gas Rumah Kaca utama = CO₂ (pembakaran/hutan) & Metana CH₄; Gas beracun pembakaran tidak sempurna = Karbon Monoksida (CO)!',
    },
  },
  {
    id: 'osn-37',
    code: 'OSN-37',
    category: 'biology',
    tier: 'nasional-imso',
    format: 'mcq',
    topicTag: { en: 'Adaptation & Biogeography • Morphological, Physiological & Behavioral', id: 'Adaptasi & Biogeografi • Morfologi, Fisiologi & Tingkah Laku' },
    stem: {
      en: 'Biologists classify survival adaptations into Structural/Morphological (body shape), Physiological (internal body chemistry), and Behavioral (actions). Which choice pairs an Indonesian Wallacea endemic animal with BOTH a behavioral adaptation AND a structural/physiological adaptation accurately?',
      id: 'Ahli biologi membagi adaptasi menjadi Morfologi (bentuk tubuh), Fisiologi (fungsi kimiawi organ dalam), dan Tingkah Laku (kebiasaan). Pilihan manakah yang memasangkan satwa endemik Wallacea Indonesia dengan adaptasi TINGKAH LAKU dan MORFOLOGI/FISIOLOGI secara tepat?',
    },
    options: [
      {
        en: 'Polar Bear: thick white fur in East Nusa Tenggara.',
        id: 'Beruang Kutub: bulu putih tebal yang hidup liar di Nusa Tenggara Timur.',
      },
      {
        en: 'Sumatran Tiger: migrates underwater to Antarctica every winter.',
        id: 'Harimau Sumatera: bermigrasi berenang ke Antarktika tiap musim dingin.',
      },
      {
        en: 'Komodo Dragon: grows green leaves on its back for photosynthesis.',
        id: 'Komodo: menumbuhkan daun hijau di punggung untuk berfotosintesis.',
      },
      {
        en: 'Komodo Dragon: basks in morning sun to warm its cold-blooded body (behavioral) + serrated teeth & venomous saliva to subdue prey (morphological/physiological).',
        id: 'Komodo: berjemur di matahari pagi menghangatkan tubuh berdarah dingin (tingkah laku) + gigi bergerigi & kelenjar bisa pelumpuh mangsa (morfologi/fisiologi).',
      },
    ],
    correctIndex: 3,
    hintStep: {
      en: 'First confirm which animal is truly endemic to Indonesia’s WALLACEA zone (Komodo Dragon, Anoa, Babirusa), then verify each adaptation type!',
      id: 'Pastikan dulu hewan mana yang benar-benar endemik zona WALLACEA Indonesia (Komodo, Anoa, Babirusa), lalu cek jenis adaptasinya!',
    },
    solutionStep: {
      en: 'Komodo Dragons are iconic Wallacea endemics (NTT). Because reptiles are cold-blooded, morning sunbathing is a classic BEHAVIORAL adaptation to raise body temperature; their curved serrated teeth (morphological) and toxic venom glands (physiological) help capture large prey!',
      id: 'Komodo adalah ikon endemik Wallacea (NTT). Karena reptil berdarah dingin, berjemur di pagi hari adalah adaptasi TINGKAH LAKU untuk menghangatkan tubuh; gigi bergerigi tajam (morfologi) dan kelenjar bisa (fisiologi) membantunya melumpuhkan mangsa!',
    },
    osnTrick: {
      en: 'Quick 3-Adaptation Filter: Visible body part = Morphological (beak, webbed feet); Hidden organ/enzyme/urine/venom = Physiological; Habit/action = Behavioral (basking, migration, pretending dead)!',
      id: 'Filter 3 Adaptasi OSN: Bentuk luar terlihat = Morfologi (paruh, selaput); Kimia organ dalam/urin/bisa = Fisiologi; Kebiasaan/aksi = Tingkah Laku (berjemur, hibernasi, autotomi)!',
    },
  },
  {
    id: 'osn-38',
    code: 'OSN-38',
    category: 'chemistry',
    tier: 'nasional-imso',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Food Chemistry • Porang Glucomannan & Calorie Calculation', id: 'Kimia Pangan • Serat Glukomanan Porang & Hitung Kalori' },
    dataTable: {
      caption: { en: 'Nutritional Comparison per 100 Grams Cooked Portion (Indonesian Porang Research)', id: 'Perbandingan Nilai Gizi per 100 Gram Porsi Matang (Riset Umbi Porang Indonesia)' },
      headers: [
        { en: 'Staple Food', id: 'Bahan Pangan' },
        { en: 'Main Carbohydrate', id: 'Zat Utama' },
        { en: 'Energy per 100 g', id: 'Energi per 100 g' },
      ],
      rows: [
        [{ en: 'Cooked White Rice', id: 'Nasi Putih Matang' }, { en: 'Digestible Starch', id: 'Amilum / Pati' }, { en: '130 kcal', id: '130 kkal' }],
        [{ en: 'Porang Shirataki Rice', id: 'Beras Shirataki Porang' }, { en: 'Glucomannan Water-Soluble Fiber', id: 'Serat Larut Glukomanan' }, { en: '20 kcal', id: '20 kkal' }],
      ],
    },
    stem: {
      en: 'Indonesian porang tubers contain glucomannan fiber used to make low-calorie shirataki rice. Using the nutrition table above, how many TOTAL KILOCALORIES (kcal) are saved if an athlete replaces 300 grams of cooked white rice with 300 grams of porang shirataki rice?',
      id: 'Umbi porang khas Indonesia kaya serat larut glukomanan yang diolah menjadi beras shirataki rendah kalori. Berdasarkan tabel gizi di atas, berapa TOTAL KILOKALORI (kkal) yang dihemat jika seseorang mengganti 300 gram nasi putih matang dengan 300 gram beras shirataki porang?',
    },
    acceptedAnswers: ['330', '330.0', '330,0'],
    unitLabel: { en: 'kcal (kkal)', id: 'kkal' },
    placeholder: { en: 'Type number (e.g. 330)', id: 'Ketik angka (mis. 330)' },
    hintStep: {
      en: 'Find the calorie difference per 100 g first (130 − 20 = 110 kcal per 100 g), then multiply by 3 because 300 g = 3 × 100 g!',
      id: 'Hitung dulu selisih kalori tiap 100 gram (130 − 20 = 110 kkal per 100 g), lalu kalikan 3 karena 300 g = 3 × 100 g!',
    },
    solutionStep: {
      en: 'White rice (300 g) = 3 × 130 = 390 kcal. Shirataki rice (300 g) = 3 × 20 = 60 kcal. Calories saved = 390 − 60 = 330 kcal! (Fun OSN-Final fact: raw porang must be washed thoroughly before cooking to remove itchy calcium oxalate crystals!).',
      id: 'Nasi putih (300 g) = 3 × 130 = 390 kkal. Beras shirataki (300 g) = 3 × 20 = 60 kkal. Selisih kalori yang dihemat = 390 − 60 = 330 kkal! (Fakta OSN Final 2025: umbi porang mentah wajib dicuci bersih sebelum diolah untuk menghilangkan kristal asam oksalat penyebab gatal!).',
    },
    osnTrick: {
      en: 'Fast Math Check: Always scale from "per 100 g" by dividing target mass by 100 (300 ÷ 100 = 3), then multiply the difference (110 × 3 = 330 kcal)!',
      id: 'Trik Hitung Cepat Tabel Gizi: Bagi berat yang ditanya dengan 100 (300 ÷ 100 = 3), lalu langsung kalikan selisihnya (110 × 3 = 330 kkal)!',
    },
  },
  {
    id: 'osn-39',
    code: 'OSN-39',
    category: 'biology',
    tier: 'nasional-imso',
    format: 'mcq',
    topicTag: { en: 'Public Health Biology • Arthropod Vectors & 3M Plus Dengue Control', id: 'Biologi Kesehatan • Vektor Arthropoda & Pencegahan DBD 3M Plus' },
    stem: {
      en: 'Dengue Fever (DBD) surges across Indonesian cities every rainy season. Knowing the exact biology of the vector mosquito Aedes aegypti, which prevention action breaks its life cycle MOST EFFECTIVELY?',
      id: 'Kasus Demam Berdarah Dengue (DBD) melonjak di berbagai kota Indonesia setiap musim hujan. Berdasarkan biologi nyamuk vektor Aedes aegypti, tindakan pencegahan manakah yang PALING EFEKTIF memutus siklus hidupnya?',
    },
    options: [
      {
        en: 'Applying 3M Plus (draining water tubs, tightly covering clean water containers, recycling rain-catching cans/tires) because Aedes aegypti lays eggs specifically in CLEAR standing water!',
        id: 'Menerapkan 3M Plus (menguras bak mandi, menutup rapat penampungan air bersih, mendaur ulang kaleng/ban bekas) karena Aedes aegypti bertelur khusus di genangan AIR JERNIH!',
      },
      {
        en: 'Drinking antibiotics daily during rainy months.',
        id: 'Minum obat antibiotik setiap hari selama musim hujan.',
      },
      {
        en: 'Pouring muddy gutter sludge into clean bath tubs because Aedes aegypti only breeds in dirty sewer mud.',
        id: 'Membuang lumpur got ke bak mandi karena Aedes aegypti hanya bertelur di air selokan kotor.',
      },
      {
        en: 'Keeping windows open at sunrise when Aedes aegypti sleeps forever.',
        id: 'Membuka jendela lebar saat pagi karena Aedes aegypti tidak aktif di pagi hari.',
      },
    ],
    correctIndex: 0,
    hintStep: {
      en: 'Recall two critical OSN facts about Aedes aegypti: it breeds in CLEAR trapped rainwater (not dirty sewers) and bites actively in the MORNING and LATE AFTERNOON!',
      id: 'Ingat dua ciri khas OSN tentang Aedes aegypti: bertelur di genangan AIR JERNIH (bukan air got keruh) dan aktif menggigit pada PAGI serta SORE hari!',
    },
    solutionStep: {
      en: 'Aedes aegypti mosquitoes lay eggs just above the waterline of CLEAR standing water (flower vases, bath tubs, used tires, cans). Practicing 3M Plus (Menguras, Menutup, Mendaur ulang + Abate/larva-eating fish) destroys eggs and larvae before they emerge as adult biting mosquitoes!',
      id: 'Nyamuk Aedes aegypti bertelur di dinding genangan AIR JERNIH (bak mandi, vas bunga, ban/kaleng bekas hujan). Gerakan 3M Plus (Menguras, Menutup, Mendaur ulang + bubuk abate/ikan cupang pemakan jentik) memutus siklus jentik sebelum jadi nyamuk dewasa!',
    },
    osnTrick: {
      en: 'OSN-K 2025 Vector Table: Dengue (DBD) = Aedes aegypti (clear water, day biter) • Malaria = Anopheles (marshes/swamps, night biter) • Typhoid/Diarrhea = Housefly (mechanical food vector)!',
      id: 'Tabel Vektor OSN 2025: DBD = Nyamuk Aedes aegypti (air jernih, pagi/sore) • Malaria = Nyamuk Anopheles (rawa, malam) • Diare/Tifus = Lalat rumah!',
    },
  },
  {
    id: 'osn-40',
    code: 'OSN-40',
    category: 'physics',
    tier: 'nasional-imso',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Simple Machines • Pulley Mechanical Advantage', id: 'Pesawat Sederhana • Sistem Katrol Majemuk' },
    visualId: 'chart-pulley-system',
    stem: {
      en: 'Examine the frictionless pulley system above consisting of one movable pulley holding a 120 N rice sack and one fixed redirect pulley overhead. What downward pulling force F (in Newtons) lifts the 120 N rice sack steadily?',
      id: 'Perhatikan sistem katrol tanpa gesekan di atas yang terdiri dari satu katrol bebas penopang karung beras 120 N dan satu katrol tetap pengarah di atas. Berapakah gaya tarik ke bawah F (dalam Newton) untuk mengangkat karung 120 N?',
    },
    acceptedAnswers: ['60', '60.0', '60,0'],
    unitLabel: { en: 'N (Newtons)', id: 'N (Newton)' },
    placeholder: { en: 'Type number', id: 'Ketik angka' },
    hintStep: {
      en: 'Count ONLY the rope segments pulling UPWARD directly on the movable pulley holding the sack (do NOT count the final downward pull rope)!',
      id: 'Hitung HANYA jumlah tali yang menarik KE ATAS menopang katrol bebas pembawa karung (jangan hitung tali tarik akhir ke bawah)!',
    },
    solutionStep: {
      en: 'Two vertical rope segments lift the movable pulley upward, so Mechanical Advantage KM = 2 (the top fixed pulley only redirects the pull downward conveniently without multiplying force). Therefore, F = W ÷ KM = 120 N ÷ 2 = 60 N!',
      id: 'Ada 2 utas tali penopang yang menarik katrol bebas ke atas sehingga Keuntungan Mekanis KM = 2 (katrol tetap atas hanya mengubah arah tarikan ke bawah agar nyaman). Maka F = W ÷ KM = 120 N ÷ 2 = 60 N!',
    },
    osnTrick: {
      en: 'IMSO Pulley Secret: Fixed pulley alone = KM 1 (direction helper only); Single movable pulley = KM 2; Count upward ropes attached to the moving block = KM!',
      id: 'Rahasia Katrol OSN/IMSO: Katrol tetap saja KM = 1; Katrol bebas tunggal KM = 2; Trik kilat: hitung jumlah tali yang menopang beban/katrol bebas = KM!',
    },
  },
  {
    id: 'osn-41',
    code: 'OSN-41',
    category: 'physics',
    tier: 'nasional-imso',
    format: 'mcq',
    topicTag: { en: 'Thermal Conduction • Metal Conductivity Race Table', id: 'Konduksi Kalor • Tabel Daya Hantar Logam & Isolator' },
    dataTable: {
      caption: { en: 'Time for Identical Butter Pats to Melt on Top of Four 15 cm Rods Placed in 90°C Water', id: 'Waktu Mentega Meleleh di Ujung Atas 4 Batang 15 cm yang Dicelup ke Air 90°C' },
      headers: [
        { en: 'Rod Label', id: 'Kode Batang' },
        { en: 'Butter Melt Time', id: 'Waktu Mentega Meleleh' },
      ],
      rows: [
        [{ en: 'Rod W', id: 'Batang W' }, { en: '18 seconds', id: '18 detik' }],
        [{ en: 'Rod X', id: 'Batang X' }, { en: '31 seconds', id: '31 detik' }],
        [{ en: 'Rod Y', id: 'Batang Y' }, { en: '64 seconds', id: '64 detik' }],
        [{ en: 'Rod Z', id: 'Batang Z' }, { en: 'Over 300 seconds (still solid)', id: '> 300 detik (masih padat)' }],
      ],
    },
    stem: {
      en: 'The four rods tested in the thermal conduction table above are made of Copper, Aluminum, Iron, and Glass (in mixed order). Based on the melt times, which materials match Rod W and Rod Z?',
      id: 'Keempat batang pada tabel uji konduksi kalor di atas terbuat dari Tembaga, Aluminium, Besi, dan Kaca (urutan diacak). Berdasarkan waktu leleh mentega, bahan apakah Batang W dan Batang Z?',
    },
    options: [
      { en: 'Rod W = Glass; Rod Z = Copper.', id: 'Batang W = Kaca; Batang Z = Tembaga.' },
      { en: 'Rod W = Copper (fastest conductor); Rod Z = Glass (thermal insulator).', id: 'Batang W = Tembaga (konduktor tercepat); Batang Z = Kaca (isolator panas).' },
      { en: 'Rod W = Iron; Rod Z = Aluminum.', id: 'Batang W = Besi; Batang Z = Aluminium.' },
      { en: 'All four rods conduct heat at identical speed.', id: 'Keempat batang menghantarkan panas dengan kecepatan sama.' },
    ],
    correctIndex: 1,
    hintStep: {
      en: 'SHORTER melt time means heat zipped up the rod FASTER (better conductor)! Rank conductivity: Copper > Aluminum > Iron >> Glass.',
      id: 'Waktu leleh LEBIH SINGKAT berarti panas merambat LEBIH CEPAT (konduktor lebih unggul)! Urutan daya hantar: Tembaga > Aluminium > Besi >> Kaca.',
    },
    solutionStep: {
      en: 'Rod W melted butter fastest (18 s) → Copper (best thermal conductor among the 4!). Rod X (31 s) → Aluminum; Rod Y (64 s) → Iron; Rod Z (> 300 s, still solid) → Glass (poor conductor / thermal insulator)!',
      id: 'Batang W melelehkan mentega tercepat (18 detik) → Tembaga (konduktor panas terbaik di antara keempatnya!). Batang X → Aluminium; Batang Y → Besi; Batang Z (> 300 detik) → Kaca (isolator panas)!',
    },
    osnTrick: {
      en: 'Watch Inverse Logic: FASTEST conductor = SMALLEST time number! And remember the top metallic conductor order: Silver > Copper > Gold > Aluminum > Iron!',
      id: 'Awas Logika Terbalik: Konduktor TERBAIK memiliki angka waktu TERKECIL! Urutan logam konduktor terbaik: Perak > Tembaga > Emas > Aluminium > Besi!',
    },
  },
  {
    id: 'osn-42',
    code: 'OSN-42',
    category: 'physics',
    tier: 'nasional-imso',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Optics • Plane Mirror Reflection Angle Trap', id: 'Optik • Sudut Pemantulan & Garis Normal' },
    visualId: 'chart-reflection-angle',
    stem: {
      en: 'Study the laser reflection diagram above carefully! The incoming laser beam makes an angle of 30° with the FLAT MIRROR SURFACE (not with the normal line). What is the true ANGLE OF REFLECTION r (in degrees) measured from the perpendicular Normal Line?',
      id: 'Perhatikan gambar pemantulan sinar laser di atas dengan sangat teliti! Sinar datang membentuk sudut 30° terhadap PERMUKAAN CERMIN DATAR (bukan terhadap garis normal). Berapakah besar SUDUT PANTUL r (dalam derajat) diukur dari Garis Normal?',
    },
    acceptedAnswers: ['60', '60.0', '60,0'],
    unitLabel: { en: '° (degrees)', id: '° (derajat)' },
    placeholder: { en: 'Type angle', id: 'Ketik angka sudut' },
    hintStep: {
      en: 'The Normal Line is strictly 90° perpendicular to the mirror! Subtract 30° from 90° first to find the true Angle of Incidence i!',
      id: 'Garis Normal tegak lurus 90° terhadap cermin! Kurangi 90° dengan 30° dulu untuk memperoleh Sudut Datang (i) yang sesungguhnya!',
    },
    solutionStep: {
      en: 'Angle of incidence i (from Normal Line) = 90° − 30° = 60°. By the Law of Reflection, Angle of Reflection r = Angle of Incidence i = 60°!',
      id: 'Sudut datang i (dari Garis Normal) = 90° − 30° = 60°. Menurut Hukum Pemantulan Cahaya, Sudut Pantul r = Sudut Datang i = 60°!',
    },
    osnTrick: {
      en: 'Classic Optics Trap: Whenever a problem gives the angle to the MIRROR SURFACE, immediately do 90° − angle! Both i and r are ALWAYS measured from the Normal Line!',
      id: 'Jebakan Klasik Optik: Bila soal memberi sudut terhadap PERMUKAAN CERMIN, langsung hitung 90° − sudut! Sudut datang & pantul SELALU diukur dari Garis Normal!',
    },
  },
  {
    id: 'osn-43',
    code: 'OSN-43',
    category: 'physics',
    tier: 'nasional-imso',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Simple Machines • Inclined Plane Force Calculation', id: 'Pesawat Sederhana • Hitung Gaya Bidang Miring' },
    stem: {
      en: 'Workers slide a heavy 300 N cargo crate smoothly up a frictionless 6 m-long wooden ramp onto a truck platform 1.5 m high. What minimum pushing force F (in Newtons) along the ramp is needed to push the crate up?',
      id: 'Pekerja mendorong peti kargo seberat 300 N menaiki papan bidang miring licin (tanpa gesekan) sepanjang s = 6 m menuju bak truk setinggi h = 1,5 m. Berapakah gaya dorong minimum F (dalam Newton) yang diperlukan?',
    },
    acceptedAnswers: ['75', '75.0', '75,0'],
    unitLabel: { en: 'N (Newtons)', id: 'N (Newton)' },
    placeholder: { en: 'Type number', id: 'Ketik angka' },
    hintStep: {
      en: 'For an Inclined Plane: Mechanical Advantage KM = Ramp Length ÷ Height (s ÷ h). Then Force F = Weight ÷ KM!',
      id: 'Pada Bidang Miring: Keuntungan Mekanis KM = Panjang Papan ÷ Tinggi (s ÷ h). Lalu Gaya Dorong F = Berat ÷ KM!',
    },
    solutionStep: {
      en: 'KM = s ÷ h = 6 m ÷ 1.5 m = 4. That means the gentle ramp multiplies your force 4×! So minimum force F = 300 N ÷ 4 = 75 N!',
      id: 'KM = s ÷ h = 6 m ÷ 1,5 m = 4. Artinya papan miring meringankan gaya dorong 4× lipat! Jadi F = 300 N ÷ 4 = 75 N!',
    },
    osnTrick: {
      en: 'Inclined Plane Check: Pushing force MUST be smaller than the 300 N vertical lift weight! Longer ramp = gentler slope = bigger KM = smaller push force!',
      id: 'Cek Masuk Akal: Gaya dorong bidang miring WAJIB lebih kecil dari berat 300 N! Makin panjang/landai papan, makin besar KM dan makin ringan dorongannya!',
    },
  },
  {
    id: 'osn-44',
    code: 'OSN-44',
    category: 'physics',
    tier: 'nasional-imso',
    format: 'short-answer',
    shortAnswerType: 'number',
    topicTag: { en: 'Kinematics • Distance–Time Graph Average Speed', id: 'Kinematika • Grafik Jarak–Waktu & Kelajuan Rata-Rata' },
    visualId: 'chart-distance-time',
    stem: {
      en: 'Analyze the cyclist’s Distance–Time graph above. The cyclist pedals 80 m in the first 10 s, rests completely still for 5 s, then pedals another 120 m reaching 200 m at t = 25 s. What is the cyclist’s AVERAGE SPEED over the ENTIRE 25-second journey (in m/s)?',
      id: 'Analisis grafik Jarak vs. Waktu pesepeda di atas. Pesepeda mengayuh 80 m dalam 10 detik pertama, berhenti istirahat 5 detik, lalu mengayuh lagi hingga mencapai total 200 m pada t = 25 detik. Berapakah KELAJUAN RATA-RATA seluruh perjalanan 25 detik tersebut (dalam m/s)?',
    },
    acceptedAnswers: ['8', '8.0', '8,0'],
    unitLabel: { en: 'm/s', id: 'm/s' },
    placeholder: { en: 'Type number', id: 'Ketik angka' },
    hintStep: {
      en: 'Average Speed = Total Distance ÷ TOTAL Elapsed Time (INCLUDING the 5-second rest stop!).',
      id: 'Kelajuan Rata-Rata = Jarak Total ÷ WAKTU TOTAL perjalanan (TERMASUK waktu berhenti istirahat 5 detik!).',
    },
    solutionStep: {
      en: 'Total Distance = 200 m. Total Time = 25 s (from 0 s to 25 s, including the flat rest segment!). Average Speed v = 200 m ÷ 25 s = 8 m/s!',
      id: 'Jarak Total = 200 m. Waktu Total = 25 s (dari 0 s sampai 25 s, sudah termasuk ruas mendatar istirahat!). Kelajuan Rata-Rata v = 200 m ÷ 25 s = 8 m/s!',
    },
    osnTrick: {
      en: 'Elite IMSO Trap: Dividing by moving time only (200 ÷ 20 = 10 m/s) is WRONG for average speed over the full trip — rest stops ALWAYS count in total time!',
      id: 'Jebakan Kelas Nasional/IMSO: Jangan membagi dengan waktu bergerak saja (200 ÷ 20 = 10 m/s itu SALAH)! Waktu istirahat WAJIB ikut dihitung dalam total waktu!',
    },
  },
  {
    id: 'osn-45',
    code: 'OSN-45',
    category: 'earth-enquiry',
    tier: 'nasional-imso',
    format: 'mcq',
    topicTag: { en: 'Astronomy • Eclipse Geometry & Lunar Synodic Cycle', id: 'Astronomi • Geometri Gerhana & Siklus Fase Bulan' },
    stem: {
      en: 'Tonight, observers across Indonesia witness the Full Moon slowly turning glowing copper-red as it passes completely inside Earth’s dark central shadow (umbra). What exact celestial event is happening, and roughly how many days until the next NEW MOON?',
      id: 'Malam ini pengamat di seluruh Indonesia menyaksikan Bulan Purnama perlahan memerah tembaga saat masuk sepenuhnya ke dalam bayangan inti (umbra) Bumi. Peristiwa apakah ini, dan kira-kira berapa hari lagi menuju fase BULAN BARU berikutnya?',
    },
    options: [
      {
        en: 'Total Solar Eclipse (Gerhana Matahari Total); about 30 days until New Moon.',
        id: 'Gerhana Matahari Total; sekitar 30 hari lagi menuju Bulan Baru.',
      },
      {
        en: 'Total Lunar Eclipse; about 7 days until New Moon.',
        id: 'Gerhana Bulan Total; sekitar 7 hari lagi menuju Bulan Baru.',
      },
      {
        en: 'Total Lunar Eclipse (Gerhana Bulan Total); about 14–15 days until New Moon.',
        id: 'Gerhana Bulan Total; sekitar 14–15 hari lagi menuju Bulan Baru.',
      },
      {
        en: 'Earth’s axial tilt reversal; about 365 days until New Moon.',
        id: 'Pembalikan poros Bumi; sekitar 365 hari lagi menuju Bulan Baru.',
      },
    ],
    correctIndex: 2,
    hintStep: {
      en: 'Earth is blocking sunlight from hitting the Full Moon (Sun–Earth–Moon alignment). A full Moon-phase cycle takes ~29.5 days — how long is HALF a cycle (Full → New)?',
      id: 'Bumi menghalangi cahaya ke Bulan Purnama (posisi Matahari–Bumi–Bulan). Satu siklus fase Bulan adalah ~29,5 hari — berapa lama SETENGAH siklus (Purnama → Baru)?',
    },
    solutionStep: {
      en: 'When the Full Moon enters Earth’s umbra, it causes a Total Lunar Eclipse (turning copper-red because Earth’s atmosphere refracts red sunlight onto the Moon!). From Full Moon (Day ~15) to the next New Moon takes HALF of the 29.5-day synodic month ≈ 14–15 days!',
      id: 'Saat Bulan Purnama masuk penuh ke umbra Bumi, terjadi Gerhana Bulan Total (berwarna merah darah karena pembiasan cahaya merah oleh atmosfer Bumi!). Jarak dari Bulan Purnama ke Bulan Baru berikutnya adalah SEPARUH siklus 29,5 hari ≈ 14–15 hari!',
    },
    osnTrick: {
      en: 'Astronomy Cycle Rule: New Moon ↔ First Quarter = ~7 days • New Moon ↔ Full Moon = ~14.7 days • Full Cycle = 29.5 days (basis of the Hijri lunar calendar)!',
      id: 'Patokan Cepat Siklus Bulan: Baru ↔ Kuartal ≈ 7 hari • Baru ↔ Purnama ≈ 14–15 hari • 1 Siklus penuh = 29,5 hari (dasar kalender Hijriah)!',
    },
  },
];
