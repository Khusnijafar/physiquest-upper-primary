import {
  Chapter,
  ExplorerAvatar,
  MatchBlitzRound,
  QuizQuestion,
  SequencingChallenge,
} from '../types/curriculum';

// =========================================================================
// 1. UNLOCKABLE EXPLORER AVATARS & TITLES (Unlocked automatically via XP!)
// =========================================================================
export const EXPLORER_AVATARS: ExplorerAvatar[] = [
  {
    id: 'globe-kid',
    emoji: '🌏',
    minXp: 0,
    title: { en: 'Junior Explorer', id: 'Penjelajah Cilik' },
    tagline: { en: 'Curious eyes ready to explore IPAS!', id: 'Siap menjelajahi alam & budaya Nusantara!' },
    bg: 'bg-[#FFF3CC]',
  },
  {
    id: 'eco-detective',
    emoji: '🌱',
    minXp: 100,
    title: { en: 'Eco Detective', id: 'Detektif Ekosistem' },
    tagline: { en: 'Protector of plants, rivers & rice fields!', id: 'Penjaga tumbuhan, sungai & sawah hijau!' },
    bg: 'bg-[#E5F6DF]',
  },
  {
    id: 'circuit-pro',
    emoji: '⚡',
    minXp: 200,
    title: { en: 'Circuit Engineer', id: 'Insinyur Sirkuit' },
    tagline: { en: 'Lights up parallel circuits with ease!', id: 'Jagoan rangkaian seri, paralel & energi!' },
    bg: 'bg-[#FFF0DB]',
  },
  {
    id: 'nusantara-cap',
    emoji: '🧭',
    minXp: 350,
    title: { en: 'Nusantara Captain', id: 'Kapten Nusantara' },
    tagline: { en: 'Navigates WIB, WITA, WIT & ASEAN!', id: 'Menguasai zona waktu, sejarah & budaya!' },
    bg: 'bg-[#E3F1FA]',
  },
  {
    id: 'young-scientist',
    emoji: '🔬',
    minXp: 500,
    title: { en: 'Fair-Test Scientist', id: 'Ilmuwan Muda' },
    tagline: { en: 'Master of Cambridge Scientific Enquiry!', id: 'Ahli eksperimen uji adil & data akurat!' },
    bg: 'bg-[#EDE9FE]',
  },
  {
    id: 'bio-doctor',
    emoji: '🫀',
    minXp: 700,
    title: { en: 'Junior Biologist', id: 'Dokter Biologi Cilik' },
    tagline: { en: 'Knows every beat of the human body!', id: 'Paham sistem pernapasan, darah & gerak!' },
    bg: 'bg-[#FEE2E2]',
  },
  {
    id: 'space-voyager',
    emoji: '🪐',
    minXp: 900,
    title: { en: 'Space Voyager', id: 'Astronot IPAS' },
    tagline: { en: 'Orbits the Sun and decodes seasons!', id: 'Menjelajah tata surya & perubahan musim!' },
    bg: 'bg-[#DBEAFE]',
  },
  {
    id: 'grand-scholar',
    emoji: '🏆',
    minXp: 1200,
    title: { en: 'Grand IPAS Scholar', id: 'Cendekia IPAS Juara' },
    tagline: { en: 'Legend of Grades 4, 5 & 6 IPAS!', id: 'Legenda IPAS SD Kelas 4, 5 & 6!' },
    bg: 'bg-[#F7CB3D]',
  },
];

export function getActiveAvatar(xp: number, selectedId?: string): ExplorerAvatar {
  const chosen = EXPLORER_AVATARS.find((a) => a.id === selectedId && xp >= a.minXp);
  if (chosen) return chosen;
  // Fallback to highest unlocked avatar
  const unlocked = EXPLORER_AVATARS.filter((a) => xp >= a.minXp);
  return unlocked[unlocked.length - 1] || EXPLORER_AVATARS[0];
}

// =========================================================================
// 2. DAILY IPAS QUEST & STREAK HELPERS (Deterministic per calendar day!)
// =========================================================================
export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayDateKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d);
}

/** Picks 3 deterministic questions for today: 1 Grade 4 + 1 Grade 5 + 1 Grade 6! */
export function getDailyQuestQuestions(chapters: Chapter[], dateKey = getLocalDateKey()): QuizQuestion[] {
  let seed = 0;
  for (let i = 0; i < dateKey.length; i++) {
    seed = (seed * 31 + dateKey.charCodeAt(i)) % 100003;
  }
  const picks: QuizQuestion[] = [];
  ([4, 5, 6] as const).forEach((grade, idx) => {
    const pool = chapters.filter((c) => c.grade === grade).flatMap((c) => c.quiz);
    if (pool.length > 0) {
      const q = pool[(seed + idx * 17) % pool.length];
      picks.push(q);
    }
  });
  return picks;
}

// =========================================================================
// 3. INTERACTIVE SEQUENCING CHALLENGES (10 Bilingual IPAS Process Orders!)
// =========================================================================
export const SEQUENCING_CHALLENGES: SequencingChallenge[] = [
  {
    id: 'seq-photosynthesis',
    grade: 4,
    strand: 'biology',
    title: { en: 'How Photosynthesis Works', id: 'Urutan Proses Fotosintesis Tumbuhan' },
    prompt: {
      en: 'Arrange the 4 steps of how a green plant makes its own food from START to FINISH!',
      id: 'Susun 4 langkah bagaimana tumbuhan hijau memasak makanannya dari AWAL hingga AKHIR!',
    },
    steps: [
      { id: 'p1', emoji: '🌱', text: { en: 'Roots absorb water & minerals from the soil', id: 'Akar menyerap air & mineral dari tanah' } },
      { id: 'p2', emoji: '🎋', text: { en: 'Stem carries water upward to the green leaves', id: 'Batang mengangkut air ke atas menuju daun hijau' } },
      { id: 'p3', emoji: '☀️', text: { en: 'Chlorophyll traps sunlight & mixes water with CO₂', id: 'Klorofil menangkap sinar matahari & mencampur air + CO₂' } },
      { id: 'p4', emoji: '🫧', text: { en: 'Leaves produce glucose food & release Oxygen (O₂)!', id: 'Daun menghasilkan makanan (glukosa) & melepaskan Oksigen (O₂)!' } },
    ],
    explanation: {
      en: 'Water travels Roots → Stem → Leaves, where sunlight powers photosynthesis into food + Oxygen!',
      id: 'Air mengalir dari Akar → Batang → Daun, lalu sinar matahari mengubahnya jadi makanan + Oksigen!',
    },
  },
  {
    id: 'seq-matter-heating',
    grade: 4,
    strand: 'matter-earth',
    title: { en: 'Heating Ice to Steam', id: 'Pemanasan Es Batu Menjadi Uap Air' },
    prompt: {
      en: 'Order what happens to water particles from COLDEST (−10°C) to HOTTEST (110°C)!',
      id: 'Urutkan perubahan partikel air dari suhu TERDINGIN (−10°C) hingga TERPANAS (110°C)!',
    },
    steps: [
      { id: 'm1', emoji: '🧊', text: { en: 'Solid Ice (−10°C): particles locked tightly in place', id: 'Es Padat (−10°C): partikel rapat & hanya bergetar' } },
      { id: 'm2', emoji: '🫠', text: { en: 'Melting (0°C): ice absorbs heat & turns into liquid', id: 'Mencair (0°C): es menyerap kalor & berubah jadi cair' } },
      { id: 'm3', emoji: '💧', text: { en: 'Warm Liquid (50°C): particles slide freely past each other', id: 'Air Hangat (50°C): partikel meluncur bebas mengikuti wadah' } },
      { id: 'm4', emoji: '♨️', text: { en: 'Boiling Steam (100°C+): gas particles zoom far apart!', id: 'Uap Mendidih (100°C+): partikel gas melesat berjauhan!' } },
    ],
    explanation: {
      en: 'Adding heat energy gives particles more speed: Solid → Melting → Liquid → Boiling Gas!',
      id: 'Menambah panas memberi energi gerak lebih besar: Padat → Mencair → Cair → Mendidih jadi Gas!',
    },
  },
  {
    id: 'seq-supply-chain',
    grade: 4,
    strand: 'social',
    title: { en: 'From Paddy Field to Dinner Table', id: 'Alur Kegiatan Ekonomi Padi hingga Nasi' },
    prompt: {
      en: 'Put the Indonesian economic Supply Chain in order from farmer to family!',
      id: 'Urutkan rantai kegiatan ekonomi Indonesia dari petani sampai ke meja makan!',
    },
    steps: [
      { id: 'e1', emoji: '🌾', text: { en: 'Production: Farmers grow, harvest & mill paddy into rice', id: 'Produksi: Petani menanam, memanen & menggiling padi jadi beras' } },
      { id: 'e2', emoji: '🚚', text: { en: 'Distribution: Trucks deliver rice sacks to city markets', id: 'Distribusi: Truk mengantar karung beras ke pasar kota' } },
      { id: 'e3', emoji: '🏪', text: { en: 'Retail Trade: Market vendors weigh & sell rice to families', id: 'Perdagangan: Pedagang menimbang & menjual beras ke pembeli' } },
      { id: 'e4', emoji: '🍚', text: { en: 'Consumption: Families cook & enjoy warm Nasi Uduk!', id: 'Konsumsi: Keluarga memasak & menyantap nasi hangat!' } },
    ],
    explanation: {
      en: 'Every everyday product flows through Production (creating) → Distribution (delivering) → Consumption (using)!',
      id: 'Setiap barang kebutuhan melewati Produksi (membuat) → Distribusi (menyalurkan) → Konsumsi (memakai)!',
    },
  },
  {
    id: 'seq-water-cycle',
    grade: 5,
    strand: 'matter-earth',
    title: { en: 'Earth’s Endless Water Cycle', id: 'Urutan Siklus Air di Bumi' },
    prompt: {
      en: 'Order the 4 stages of the Water Cycle starting from sunlight warming the ocean!',
      id: 'Urutkan 4 tahap Siklus Air dimulai dari panas Matahari yang menghangatkan lautan!',
    },
    steps: [
      { id: 'w1', emoji: '☀️', text: { en: 'Evaporation: Sun turns ocean water into rising vapor', id: 'Evaporasi: Matahari menguapkan air laut naik ke langit' } },
      { id: 'w2', emoji: '☁️', text: { en: 'Condensation: Cool sky turns vapor into cloud droplets', id: 'Kondensasi: Udara dingin mengubah uap jadi awan' } },
      { id: 'w3', emoji: '🌧️', text: { en: 'Precipitation: Heavy droplets fall to Earth as rain', id: 'Presipitasi: Titik air berat jatuh ke Bumi sebagai hujan' } },
      { id: 'w4', emoji: '🌳', text: { en: 'Infiltration & Collection: Water soaks into soil & flows to sea', id: 'Infiltrasi & Aliran: Air meresap ke tanah & mengalir ke laut' } },
    ],
    explanation: {
      en: 'Evaporation → Condensation → Precipitation → Infiltration keeps Earth’s freshwater recycled continuously!',
      id: 'Evaporasi → Kondensasi → Presipitasi → Infiltrasi mendaur ulang air tawar di Bumi terus-menerus!',
    },
  },
  {
    id: 'seq-food-chain',
    grade: 5,
    strand: 'biology',
    title: { en: 'Rice-Field Food Chain Energy Flow', id: 'Aliran Energi Rantai Makanan Sawah' },
    prompt: {
      en: 'Order how energy passes from Sunlight all the way up to the Apex Predator!',
      id: 'Urutkan perpindahan energi dari Matahari hingga ke Predator Puncak di sawah!',
    },
    steps: [
      { id: 'f1', emoji: '☀️', text: { en: 'Sunlight gives energy to green plants', id: 'Cahaya Matahari memberi energi untuk tumbuhan hijau' } },
      { id: 'f2', emoji: '🌾', text: { en: 'Producer: Rice Plant (Padi) makes food', id: 'Produsen: Tanaman Padi membuat makanan sendiri' } },
      { id: 'f3', emoji: '🐭', text: { en: 'Consumer I (Herbivore): Field Rat eats rice grains', id: 'Konsumen I (Herbivora): Tikus sawah memakan bulir padi' } },
      { id: 'f4', emoji: '🐍', text: { en: 'Consumer II (Carnivore): Rice-Field Snake eats rat', id: 'Konsumen II (Karnivora): Ular sawah memangsa tikus' } },
      { id: 'f5', emoji: '🦅', text: { en: 'Apex Predator: Eagle hunts the snake!', id: 'Predator Puncak: Elang memangsa ular!' } },
    ],
    explanation: {
      en: 'Every food chain starts with Sunlight → Producer → Herbivore → Carnivore → Apex Predator!',
      id: 'Rantai makanan selalu dimulai dari Matahari → Produsen → Herbivora → Karnivora → Predator Puncak!',
    },
  },
  {
    id: 'seq-sound-speed',
    grade: 5,
    strand: 'physics',
    title: { en: 'Sound Speed Race Across Mediums', id: 'Urutan Kecepatan Rambat Bunyi' },
    prompt: {
      en: 'Rank these mediums from FASTEST sound speed (#1) down to SILENT (#4)!',
      id: 'Urutkan medium perambatan bunyi dari PALING CEPAT (#1) sampai HENING (#4)!',
    },
    steps: [
      { id: 's1', emoji: '🔩', text: { en: 'Solid Steel (~5,000 m/s) — particles tightly packed!', id: 'Benda Padat / Baja (~5.000 m/s) — partikel sangat rapat!' } },
      { id: 's2', emoji: '🌊', text: { en: 'Liquid Water (~1,480 m/s) — particles close together', id: 'Zat Cair / Air (~1.480 m/s) — partikel cukup dekat' } },
      { id: 's3', emoji: '🌬️', text: { en: 'Gas / Air (~340 m/s) — particles spread far apart', id: 'Gas / Udara (~340 m/s) — partikel berjauhan' } },
      { id: 's4', emoji: '🌌', text: { en: 'Outer Space Vacuum (0 m/s) — zero particles, silent!', id: 'Ruang Hampa (0 m/s) — tanpa partikel, tak ada bunyi!' } },
    ],
    explanation: {
      en: 'Tighter particles pass vibrations faster: Solid > Liquid > Gas > Vacuum (no sound at all)!',
      id: 'Partikel yang lebih rapat meneruskan getaran lebih cepat: Padat > Cair > Gas > Ruang Hampa!',
    },
  },
  {
    id: 'seq-breathing',
    grade: 6,
    strand: 'biology',
    title: { en: 'Journey of One Fresh Breath', id: 'Jalur Udara Pernapasan Manusia' },
    prompt: {
      en: 'Trace oxygen from outside air all the way into your bloodstream!',
      id: 'Lacak jalur oksigen dari udara luar hingga masuk ke pembuluh darah!',
    },
    steps: [
      { id: 'b1', emoji: '👃', text: { en: 'Nose filters dust & warms fresh incoming air', id: 'Hidung menyaring debu & menghangatkan udara masuk' } },
      { id: 'b2', emoji: '🌬️', text: { en: 'Trachea (windpipe) guides air down toward the chest', id: 'Trakea (tenggorokan) menyalurkan udara ke dada' } },
      { id: 'b3', emoji: '🌿', text: { en: 'Bronchi split air into left & right lungs', id: 'Bronkus membagi aliran udara ke paru kiri & kanan' } },
      { id: 'b4', emoji: '🫧', text: { en: 'Alveoli swap Oxygen (O₂) into blood & CO₂ out!', id: 'Alveolus menukar Oksigen (O₂) ke darah & buang CO₂!' } },
    ],
    explanation: {
      en: 'Air travels Nose → Trachea → Bronchi → Alveoli, where O₂ enters red blood cells!',
      id: 'Udara mengalir lewat Hidung → Trakea → Bronkus → Alveolus tempat pertukaran O₂ dan CO₂!',
    },
  },
  {
    id: 'seq-digestion',
    grade: 6,
    strand: 'biology',
    title: { en: 'Apple’s Journey Through Digestion', id: 'Perjalanan Makanan di Sistem Pencernaan' },
    prompt: {
      en: 'Order the 5 organs food passes through after you take a bite!',
      id: 'Urutkan 5 organ pencernaan yang dilewati makanan setelah kamu mengunyah!',
    },
    steps: [
      { id: 'd1', emoji: '👄', text: { en: 'Mouth: teeth chew food & saliva softens starch', id: 'Mulut: gigi mengunyah & air liur melunakkan makanan' } },
      { id: 'd2', emoji: '⬇️', text: { en: 'Esophagus pushes food smoothly downward (peristalsis)', id: 'Kerongkongan mendorong makanan turun (gerak peristaltik)' } },
      { id: 'd3', emoji: '🧪', text: { en: 'Stomach acid churns food & kills germs', id: 'Lambung mengaduk makanan dengan asam & membunuh kuman' } },
      { id: 'd4', emoji: '✨', text: { en: 'Small Intestine absorbs nutrients into the blood!', id: 'Usus Halus menyerap sari-sari makanan ke dalam darah!' } },
      { id: 'd5', emoji: '💧', text: { en: 'Large Intestine absorbs leftover water', id: 'Usus Besar menyerap sisa air sebelum dibuang' } },
    ],
    explanation: {
      en: 'Mouth → Esophagus → Stomach → Small Intestine (nutrients!) → Large Intestine (water)!',
      id: 'Mulut → Kerongkongan → Lambung → Usus Halus (serap sari) → Usus Besar (serap air)!',
    },
  },
  {
    id: 'seq-timezones',
    grade: 6,
    strand: 'social',
    title: { en: 'Sunrise Across Indonesia (East → West)', id: 'Urutan Matahari Terbit di Indonesia' },
    prompt: {
      en: 'Because Earth spins West → East, order which Indonesian time zone greets sunrise FIRST to LAST!',
      id: 'Karena Bumi berotasi Barat → Timur, urutkan zona waktu Indonesia yang menyambut fajar PALING AWAL hingga TERAKHIR!',
    },
    steps: [
      { id: 't1', emoji: '🌅', text: { en: 'WIT (UTC+9 — Papua & Maluku): Sunrise FIRST!', id: 'WIT (UTC+9 — Papua & Maluku): Terbit PALING AWAL!' } },
      { id: 't2', emoji: '🌤️', text: { en: 'WITA (UTC+8 — Bali, Sulawesi, Kaltim): 1 hour later', id: 'WITA (UTC+8 — Bali, Sulawesi, Kaltim): 1 jam kemudian' } },
      { id: 't3', emoji: '🏙️', text: { en: 'WIB (UTC+7 — Sumatra, Java, Kalbar): 2 hours after WIT', id: 'WIB (UTC+7 — Sumatra, Jawa, Kalbar): 2 jam setelah WIT' } },
    ],
    explanation: {
      en: 'Eastern Indonesia (WIT) is ahead by +1 hour over WITA and +2 hours over WIB!',
      id: 'Wilayah Timur (WIT) lebih cepat 1 jam dari WITA dan 2 jam lebih awal dari WIB!',
    },
  },
  {
    id: 'seq-enquiry',
    grade: 5,
    strand: 'physics',
    title: { en: 'Cambridge Scientific Enquiry Cycle', id: '5 Langkah Investigasi Ilmiah Cambridge' },
    prompt: {
      en: 'Put the 5 steps of a real Cambridge science investigation in logical order!',
      id: 'Urutkan 5 langkah investigasi ilmiah Cambridge dari awal sampai akhir!',
    },
    steps: [
      { id: 'c1', emoji: '👀', text: { en: 'Observe & Ask a testable question', id: 'Amati & Ajukan pertanyaan yang bisa diuji' } },
      { id: 'c2', emoji: '💭', text: { en: 'Predict what will happen using science clues', id: 'Prediksi hasil menggunakan petunjuk sains' } },
      { id: 'c3', emoji: '⚖️', text: { en: 'Run a Fair Test (change ONLY 1 variable!)', id: 'Lakukan Uji Adil (ubah SATU variabel saja!)' } },
      { id: 'c4', emoji: '📏', text: { en: 'Measure & record accurate results in a table', id: 'Ukur & catat data hasil secara teliti di tabel' } },
      { id: 'c5', emoji: '💡', text: { en: 'Conclude & explain WHY based on evidence!', id: 'Simpulkan & jelaskan MENGAPA berdasarkan bukti!' } },
    ],
    explanation: {
      en: 'Observe → Predict → Fair Test → Measure → Conclude is how scientists worldwide discover truth!',
      id: 'Amati → Prediksi → Uji Adil → Ukur → Simpulkan adalah metode ilmiah ilmuwan di seluruh dunia!',
    },
  },
];

// =========================================================================
// 4. TAP-TO-MATCH ARENA BLITZ (5 Themed Multi-Grade Matching Rounds!)
// =========================================================================
export const MATCH_BLITZ_ROUNDS: MatchBlitzRound[] = [
  {
    id: 'blitz-g4',
    emoji: '🌱',
    gradeTag: { en: 'Grade 4 IPAS Mix', id: 'Campuran IPAS Kelas 4' },
    title: { en: 'Plants, Matter, Forces & Economy', id: 'Tumbuhan, Zat, Gaya & Ekonomi' },
    pairs: [
      { id: 'g4-1', left: { en: 'Chlorophyll (Klorofil)', id: 'Klorofil' }, right: { en: 'Green pigment trapping sunlight in leaves', id: 'Zat hijau daun penangkap cahaya matahari' } },
      { id: 'g4-2', left: { en: 'Condensation (Mengembun)', id: 'Mengembun (Kondensasi)' }, right: { en: 'Gas vapor cooling back into liquid drops', id: 'Uap gas mendingin kembali menjadi titik air' } },
      { id: 'g4-3', left: { en: 'Friction (Gaya Gesek)', id: 'Gaya Gesek' }, right: { en: 'Force opposing motion between touching surfaces', id: 'Gaya penghambat gerak antar permukaan bersentuhan' } },
      { id: 'g4-4', left: { en: 'Primary Need (Kebutuhan Primer)', id: 'Kebutuhan Primer' }, right: { en: 'Food, clean water, clothing & shelter', id: 'Pangan, air bersih, sandang & papan' } },
      { id: 'g4-5', left: { en: 'Pollination (Penyerbukan)', id: 'Penyerbukan' }, right: { en: 'Pollen transferred by bees/wind to make seeds', id: 'Serbuk sari jatuh ke kepala putik membentuk biji' } },
      { id: 'g4-6', left: { en: 'Newton (N)', id: 'Newton (N)' }, right: { en: 'Standard scientific unit for measuring force', id: 'Satuan baku internasional untuk mengukur gaya' } },
    ],
  },
  {
    id: 'blitz-g5',
    emoji: '🧭',
    gradeTag: { en: 'Grade 5 IPAS Mix', id: 'Campuran IPAS Kelas 5' },
    title: { en: 'Light, Sound, Ecosystems & Magnets', id: 'Cahaya, Bunyi, Ekosistem & Magnet' },
    pairs: [
      { id: 'g5-1', left: { en: 'Opaque Material (Benda Opak)', id: 'Benda Opak / Gelap' }, right: { en: 'Blocks light completely and casts a dark shadow', id: 'Menghalangi cahaya sepenuhnya dan membentuk bayangan gelap' } },
      { id: 'g5-2', left: { en: 'High Pitch (Nada Tinggi)', id: 'Nada Tinggi (Frekuensi Tinggi)' }, right: { en: 'Created by very fast vibrations (high Hz)', id: 'Dihasilkan oleh getaran benda yang sangat cepat' } },
      { id: 'g5-3', left: { en: 'Mutualism (Mutualisme)', id: 'Simbiosis Mutualisme' }, right: { en: 'Both organisms benefit (e.g. bee & flower)', id: 'Kedua makhluk hidup saling diuntungkan (lebah & bunga)' } },
      { id: 'g5-4', left: { en: 'Like Poles (Kutub Senama)', id: 'Kutub Senama (U–U / S–S)' }, right: { en: 'Repel and push each other apart', id: 'Saling tolak-menolak menjauh' } },
      { id: 'g5-5', left: { en: 'Prism Dispersion (Penguraian)', id: 'Dispersi Prisma' }, right: { en: 'Splits white light into 7 rainbow colors', id: 'Menguraikan cahaya putih jadi 7 warna pelangi' } },
      { id: 'g5-6', left: { en: 'Decomposer (Pengurai)', id: 'Pengurai / Dekomposer' }, right: { en: 'Fungi & bacteria recycling dead matter into soil', id: 'Jamur & bakteri mengurai sisa makhluk jadi humus' } },
    ],
  },
  {
    id: 'blitz-g6',
    emoji: '🚀',
    gradeTag: { en: 'Grade 6 IPAS Mix', id: 'Campuran IPAS Kelas 6' },
    title: { en: 'Body, Circuits, Space & Indonesia', id: 'Tubuh, Listrik, Antariksa & Nusantara' },
    pairs: [
      { id: 'g6-1', left: { en: 'Alveoli (Alveolus)', id: 'Alveolus Paru-Paru' }, right: { en: 'Tiny air sacs swapping O₂ and CO₂ in lungs', id: 'Kantung udara kecil tempat pertukaran O₂ dan CO₂' } },
      { id: 'g6-2', left: { en: 'Parallel Circuit (Paralel)', id: 'Rangkaian Paralel' }, right: { en: 'Separate branches — if 1 bulb breaks, others stay ON', id: 'Jalur bercabang — 1 lampu padam, lainnya tetap menyala' } },
      { id: 'g6-3', left: { en: 'Earth’s 23.5° Tilt (Kemiringan)', id: 'Kemiringan Poros Bumi 23,5°' }, right: { en: 'True cause of seasons around the world', id: 'Penyebab utama terjadinya pergantian musim' } },
      { id: 'g6-4', left: { en: '17 August 1945', id: '17 Agustus 1945' }, right: { en: 'Indonesia’s Independence Proclamation Day', id: 'Hari Proklamasi Kemerdekaan Republik Indonesia' } },
      { id: 'g6-5', left: { en: 'Radiation (Radiasi)', id: 'Perpindahan Kalor Radiasi' }, right: { en: 'Heat waves traveling through empty space from the Sun', id: 'Pancaran panas tanpa zat perantara dari Matahari' } },
      { id: 'g6-6', left: { en: 'Graphite (Grafit Pensil)', id: 'Grafit Isi Pensil' }, right: { en: 'Surprise non-metal material that conducts electricity', id: 'Bahan non-logam unik yang bisa menghantarkan listrik' } },
    ],
  },
  {
    id: 'blitz-nusantara',
    emoji: '🏛️',
    gradeTag: { en: 'IPS Nusantara Special', id: 'Spesial IPS Nusantara' },
    title: { en: 'Culture, Heritage & Geography Match', id: 'Jodohkan Budaya, Warisan & Geografi' },
    pairs: [
      { id: 'nu-1', left: { en: 'Rumah Gadang', id: 'Rumah Gadang' }, right: { en: 'Minangkabau traditional house (West Sumatra)', id: 'Rumah adat beratap gonjong dari Sumatera Barat' } },
      { id: 'nu-2', left: { en: 'Subak System', id: 'Sistem Irigasi Subak' }, right: { en: 'UNESCO cooperative rice-terrace irrigation in Bali', id: 'Sistem pengairan sawah terasering gotong-royong Bali' } },
      { id: 'nu-3', left: { en: 'Phinisi Ship', id: 'Kapal Pinisi' }, right: { en: 'Master wooden sailing vessel from South Sulawesi', id: 'Kapal layar kayu legendaris pelaut Sulawesi Selatan' } },
      { id: 'nu-4', left: { en: 'Honai House', id: 'Rumah Adat Honai' }, right: { en: 'Warm dome-shaped wooden house in Papua highlands', id: 'Rumah kayu bulat beratap jerami pegunungan Papua' } },
      { id: 'nu-5', left: { en: 'WIB / WITA / WIT', id: 'WIB / WITA / WIT' }, right: { en: 'Indonesia’s 3 official time zones (UTC+7, +8, +9)', id: '3 zona waktu resmi Indonesia selisih masing-masing 1 jam' } },
      { id: 'nu-6', left: { en: 'ASEAN (1967)', id: 'ASEAN (1967)' }, right: { en: 'Southeast Asian nations alliance co-founded by Indonesia', id: 'Organisasi kerja sama Asia Tenggara yang didirikan Indonesia' } },
    ],
  },
  {
    id: 'blitz-enquiry',
    emoji: '🔬',
    gradeTag: { en: 'Cambridge Lab Skills', id: 'Keahlian Lab Cambridge' },
    title: { en: 'Variables, Tools & Measurement Units', id: 'Variabel, Alat Ukur & Satuan Sains' },
    pairs: [
      { id: 'enq-1', left: { en: 'Independent Variable', id: 'Variabel Bebas (Diubah)' }, right: { en: 'The ONLY factor you intentionally change in a Fair Test', id: 'SATU-SATUNYA faktor yang sengaja diubah dalam Uji Adil' } },
      { id: 'enq-2', left: { en: 'Control Variables', id: 'Variabel Kontrol (Tetap)' }, right: { en: 'Factors kept identical so the experiment stays fair', id: 'Faktor yang dijaga sama persis agar percobaan adil' } },
      { id: 'enq-3', left: { en: 'Thermometer (°C)', id: 'Termometer (°C)' }, right: { en: 'Measures temperature (0°C freezing, 100°C boiling)', id: 'Mengukur suhu benda (0°C beku, 100°C didih air)' } },
      { id: 'enq-4', left: { en: 'Force Meter / Spring Scale', id: 'Dinamometer / Neraca Pegas' }, right: { en: 'Measures pull force or weight in Newtons (N)', id: 'Mengukur gaya tarik atau berat dalam satuan Newton (N)' } },
      { id: 'enq-5', left: { en: 'Anomalous Result', id: 'Data Anomali' }, right: { en: 'Odd measurement caused by error — repeat to verify!', id: 'Hasil aneh akibat kelalaian — perlu diuji ulang!' } },
      { id: 'enq-6', left: { en: 'Hertz (Hz)', id: 'Hertz (Hz)' }, right: { en: 'Unit measuring sound vibration frequency (pitch)', id: 'Satuan frekuensi getaran bunyi penentu tinggi nada' } },
    ],
  },
];

// =========================================================================
// 5. GUIDED LAB QUEST METADATA (3 Quests per 12 IPAS Labs = 36 Total Quests!)
// =========================================================================
export const IPA_LAB_QUEST_IDS: Record<string, string[]> = {
  'plants-photosynthesis': ['plants-q1', 'plants-q2', 'plants-q3'],
  'states-of-matter': ['matter-q1', 'matter-q2', 'matter-q3'],
  'forces-motion': ['forces-q1', 'forces-q2', 'forces-q3'],
  'culture-economy': ['culture-q1', 'culture-q2', 'culture-q3'],
  'light-shadows': ['light-q1', 'light-q2', 'light-q3'],
  'sound-vibrations': ['sound-q1', 'sound-q2', 'sound-q3'],
  'ecosystems-earth': ['eco-q1', 'eco-q2', 'eco-q3'],
  'magnets-magnetism': ['mag-q1', 'mag-q2', 'mag-q3'],
  'human-body-systems': ['body-q1', 'body-q2', 'body-q3'],
  'electricity-circuits': ['elec-q1', 'elec-q2', 'elec-q3'],
  'energy-heat-space': ['energy-q1', 'energy-q2', 'energy-q3'],
  'indonesia-history-world': ['indo-q1', 'indo-q2', 'indo-q3'],
};

export const TOTAL_IPA_LAB_QUESTS = Object.values(IPA_LAB_QUEST_IDS).reduce(
  (sum, arr) => sum + arr.length,
  0
);
