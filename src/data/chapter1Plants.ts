import { Chapter } from '../types/curriculum';

export const CHAPTER_1_PLANTS: Chapter = {
  id: 'plants-photosynthesis',
  number: 1,
  grade: 4,
  strand: 'biology',
  slug: 'plants-photosynthesis',
  title: {
    en: 'Plants, Photosynthesis & Life Cycles',
    id: 'Tumbuhan, Fotosintesis & Perkembangbiakan',
  },
  subtitle: {
    en: 'Master plant organs, roots & leaf veins, solar photosynthesis, flower anatomy, pollination vs. fertilisation, seed dispersal, life cycles & vegetative propagation!',
    id: 'Kuasai bagian tubuh tumbuhan, jenis akar & tulang daun, fotosintesis, anatomi bunga, penyerbukan vs. pembuahan, penyebaran biji, siklus hidup & perkembangbiakan vegetatif!',
  },
  gradeTag: {
    en: 'Grade 4 • Cambridge Stage 4–5 Biology (0097)',
    id: 'Kelas 4 SD • IPAS Biologi (Fase B — Bab 1)',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 4 (Fase B) Bab 1: Plants, Source of Life on Earth — Topics A (Plant Parts), B (Photosynthesis) & C (Plant Reproduction)',
    id: 'Kurikulum Merdeka IPAS Kelas 4 (Fase B) Bab 1: Tumbuhan, Sumber Kehidupan di Bumi — Topik A (Bagian Tubuh), Topik B (Fotosintesis) & Topik C (Perkembangbiakan)',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Science (0097) Stage 4–5 Biology: Flower Parts (5Bs.01), Life Cycles (5Bp.02), Pollination & Seed Dispersal (5Bp.03), Germination vs. Growth (5Bp.04) & Fair Testing',
    id: 'Cambridge Primary Science (0097) Stage 4–5 Biologi: Struktur Bunga (5Bs.01), Siklus Hidup (5Bp.02), Penyerbukan & Penyebaran Biji (5Bp.03), Perkecambahan vs. Pertumbuhan (5Bp.04) & Uji Adil',
  },
  image: '/images/ch-plants.jpg',
  themeColor: '#3A7D34',
  accentBg: 'from-[#579B3C] to-[#245728]',
  badgeBg: 'bg-[#E5F6DF] text-[#1D5A20] border-[#3A7D34]',
  emoji: '🌻',
  learningGoals: [
    {
      en: 'Compare root types (taproot vs. fibrous), stem types & transport tubes (xylem vs. phloem), and all 4 leaf venation patterns.',
      id: 'Membandingkan jenis akar (tunggang vs. serabut), jenis batang & pembuluh angkut (xilem vs. floem), serta 4 bentuk tulang daun.',
    },
    {
      en: 'Explain photosynthesis (Sunlight + Water + CO₂ → Glucose + O₂), prove it scientifically, and contrast it with plant respiration.',
      id: 'Menjelaskan reaksi fotosintesis (Cahaya + Air + CO₂ → Karbohidrat + O₂), cara membuktikannya, dan bedanya dengan respirasi tumbuhan.',
    },
    {
      en: 'Label every part of a complete flower (sepals, petals, stamen/anther, pistil/stigma/ovary/ovule) and state its exact job.',
      id: 'Mengidentifikasi semua bagian bunga sempurna (kelopak, mahkota, benang sari, putik, bakal buah & bakal biji) beserta fungsinya.',
    },
    {
      en: 'Distinguish Pollination from Fertilisation, compare insect- vs. wind-pollinated flowers, and explain all 4 seed dispersal strategies.',
      id: 'Membedakan Penyerbukan dan Pembuahan, membandingkan bunga penyerbukan serangga vs. angin, serta 4 cara penyebaran biji.',
    },
    {
      en: 'Compare Germination conditions (Water, Warmth, Oxygen — no light yet!) vs. Healthy Growth, and contrast Flowering vs. Non-Flowering (Spore) plants.',
      id: 'Membedakan syarat Perkecambahan (Air, Hangat, Oksigen — belum butuh cahaya!) vs. Pertumbuhan, serta tumbuhan berbunga vs. berspora.',
    },
    {
      en: 'Classify Natural & Artificial Vegetative Reproduction (shoots, bulbs, rhizomes, runners, air-layering/cangkok, cuttings/stek) and run a Cambridge Fair Test.',
      id: 'Mengelompokkan perkembangbiakan Vegetatif Alami & Buatan (tunas, umbi, rimpang, geragih, cangkok, stek) serta merancang Uji Adil Cambridge.',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1: PLANT BODY PARTS, ROOTS, XYLEM/PHLOEM & 4 LEAF VENATIONS
    // =========================================================================
    {
      id: 'pl-1',
      title: {
        en: 'Plant Body Parts: Roots, Stems (Xylem/Phloem) & Leaf Veins',
        id: 'Bagian Tubuh Tumbuhan: Jenis Akar, Batang (Xilem/Floem) & Tulang Daun',
      },
      badge: { en: 'Plant Anatomy', id: 'Anatomi Tumbuhan' },
      standardTag: {
        en: 'Merdeka Bab 1 Topik A • Cambridge Stage 4–5 Biology',
        id: 'Merdeka Bab 1 Topik A • Cambridge Biologi Stage 4–5',
      },
      diagramId: 'plant-organs-types',
      body: {
        en: 'Every flowering plant works like a well-organized city! ROOTS (Akar) anchor the plant against wind and drink water + dissolved minerals through millions of tiny root hairs. STEMS (Batang) act as a two-lane highway: XYLEM tubes pump water UP from roots to leaves, while PHLOEM tubes deliver freshly cooked sugar food from leaves to every organ. LEAVES (Daun) spread wide like green solar panels supported by veins (tulang daun) in 4 distinct patterns!',
        id: 'Setiap tumbuhan berbunga bekerja seperti kota yang sangat teratur! AKAR menopang tumbuhan agar kokoh dan menyerap air + mineral lewat jutaan rambut akar halus. BATANG menjadi jalan tol dua arah: pembuluh XILEM mengangkut air NAIK dari akar ke daun, sedangkan pembuluh FLOEM menyalurkan hasil fotosintesis dari daun ke seluruh tubuh. DAUN membentang seperti panel surya hijau dengan 4 pola tulang daun yang khas!',
      },
      keyPoints: [
        {
          emoji: '🥕',
          label: { en: 'Taproot vs. Fibrous Root', id: 'Akar Tunggang vs. Akar Serabut' },
          detail: {
            en: 'Taproots (Akar Tunggang) have 1 thick main root reaching deep — found in dicots like mango, carrot & beans. Fibrous roots (Akar Serabut) form a dense web near the surface — found in monocots like rice, corn & coconut!',
            id: 'Akar Tunggang punya 1 akar utama besar menghujam dalam (dikotil: mangga, wortel, kacang). Akar Serabut berupa serabut halus menyebar (monokotil: padi, jagung, kelapa)!',
          },
        },
        {
          emoji: '🌳',
          label: { en: 'Special Roots & 3 Stem Types', id: 'Akar Khusus & 3 Jenis Batang' },
          detail: {
            en: 'Special roots include aerial roots (akar gantung beringin), breathing roots (akar napas mangrove/bakau), and storage roots (cassava). Stems come in Woody (berkayu: teak/mango), Herbaceous (basah: spinach/banana), and Grass/Hollow (rumput: rice/bamboo).',
            id: 'Ada akar khusus: akar gantung (beringin), akar napas (bakau/mangrove), dan umbi akar (singkong). Jenis batang: Berkayu (mangga, jati), Basah (bayam, pisang), dan Batang Rumput berongga (padi, bambu).',
          },
        },
        {
          emoji: '💧',
          label: { en: 'Xylem vs. Phloem Highway', id: 'Pembuluh Xilem vs. Floem' },
          detail: {
            en: 'XYLEM carries water & minerals ONE-WAY upward from roots to leaves. PHLOEM carries glucose food in ALL directions from leaves to roots, stems & fruits!',
            id: 'XILEM mengangkut air & zat hara SATU ARAH ke atas (akar → daun). FLOEM menyalurkan makanan hasil fotosintesis ke SEGALA ARAH (daun → akar, batang & buah)!',
          },
        },
        {
          emoji: '🍃',
          label: { en: '4 Leaf Venation Patterns', id: '4 Bentuk Tulang Daun' },
          detail: {
            en: '1) Pinnate/Menyirip (mango, guava — like fish bones); 2) Palmate/Menjari (papaya, cassava — like hand fingers); 3) Parallel/Sejajar (rice, corn, coconut); 4) Curved/Melengkung (betel/sirih, water hyacinth).',
            id: '1) Menyirip (mangga, jambu); 2) Menjari (pepaya, singkong); 3) Sejajar (padi, jagung, kelapa); 4) Melengkung (daun sirih, eceng gondok).',
          },
        },
      ],
      miniActivity: {
        title: {
          en: 'Hands-On Mini Lab: Watch Xylem Drink Colored Water!',
          id: 'Eksperimen Mini di Rumah: Lihat Xilem Minum Air Berwarna!',
        },
        materials: {
          en: 'Materials: 1 fresh white mustard (sawi putih) or celery stalk, 1 clear glass of water, 5 drops of red/blue food coloring.',
          id: 'Alat & Bahan: 1 batang sawi putih atau seledri segar, 1 gelas bening berisi air, 5 tetes pewarna makanan merah/biru.',
        },
        steps: [
          {
            en: 'Trim 1 cm off the bottom of the stalk and place it upright inside the colored water.',
            id: 'Potong 1 cm pangkal batang sawi/seledri lalu celupkan tegak ke dalam gelas air berwarna.',
          },
          {
            en: 'Wait 4–6 hours in a bright spot and observe the veins inside the leaves turning red or blue!',
            id: 'Tunggu 4–6 jam di tempat terang lalu amati urat/tulang daun yang ikut berubah merah atau biru!',
          },
          {
            en: 'Slice the stem crosswise — the tiny colored dots you see are the XYLEM water tubes!',
            id: 'Iris melintang batangnya — titik-titik berwarna kecil yang terlihat itulah pembuluh XILEM!',
          },
        ],
      },
      realWorldExample: {
        en: 'Mangrove trees (pohon bakau) along Indonesia’s coasts grow breathing roots sticking UP out of muddy saltwater so roots still get oxygen at low tide!',
        id: 'Pohon bakau (mangrove) di pesisir pantai Indonesia menumbuhkan akar napas yang mencuat ke atas lumpur agar tetap mendapat oksigen saat air surut!',
      },
      funFact: {
        en: 'A single large rain tree (pohon trembesi) can drink over 300 liters of groundwater every sunny day and cool the street beneath it like a natural AC!',
        id: 'Satu pohon besar seperti trembesi dapat menyerap lebih dari 300 liter air tanah per hari dan mendinginkan udara sekitar bagaikan AC alami!',
      },
      quickCheck: {
        question: {
          en: 'Which pair matches the plant with BOTH its root type and leaf venation correctly?',
          id: 'Pasangan manakah yang tepat antara jenis tumbuhan, jenis akar, dan bentuk tulang daunnya?',
        },
        options: [
          { en: 'Rice (Padi) → Fibrous roots & Parallel veins', id: 'Padi → Akar serabut & Tulang daun sejajar' },
          { en: 'Mango (Mangga) → Fibrous roots & Parallel veins', id: 'Mangga → Akar serabut & Tulang daun sejajar' },
          { en: 'Papaya (Pepaya) → Fibrous roots & Curved veins', id: 'Pepaya → Akar serabut & Tulang daun melengkung' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Monocots like rice, corn, and coconut have fibrous roots (akar serabut) AND parallel leaf veins (tulang daun sejajar)!',
          id: 'Tumbuhan monokotil seperti padi, jagung, dan kelapa memiliki akar serabut sekaligus tulang daun sejajar!',
        },
      },
    },

    // =========================================================================
    // LESSON 2: PHOTOSYNTHESIS, EQUATION, PROOF & VS. PLANT RESPIRATION
    // =========================================================================
    {
      id: 'pl-2',
      title: {
        en: 'Photosynthesis: Nature’s Solar Kitchen & Scientific Proof',
        id: 'Fotosintesis: Dapur Tenaga Surya Alam & Cara Membuktikannya',
      },
      badge: { en: 'Core Process', id: 'Proses Inti' },
      standardTag: {
        en: 'Merdeka Bab 1 Topik B • Cambridge Primary Science',
        id: 'Merdeka Bab 1 Topik B • Cambridge Sains Dasar',
      },
      diagramId: 'leaf-photosynthesis-3d',
      body: {
        en: 'Unlike humans and animals that must hunt or buy meals, green plants are PRODUCERS that cook their own food via PHOTOSYNTHESIS! Inside leaf cells, green CHLOROPHYLL traps SUNLIGHT energy, microscopic pores called STOMATA inhale CARBON DIOXIDE (CO₂), and roots supply WATER (H₂O). The reaction: Sunlight + Water + CO₂ → Carbohydrates (Glucose/Starch) + Oxygen (O₂)! Extra food is stored as starch (amilum) in fruits, seeds, roots (cassava), or stems (potatoes).',
        id: 'Berbeda dengan manusia dan hewan yang harus mencari makan, tumbuhan hijau adalah PRODUSEN yang memasak makanannya sendiri lewat FOTOSINTESIS! Di dalam daun, KLOROFIL hijau menangkap energi CAHAYA MATAHARI, pori-pori STOMATA menyerap KARBON DIOKSIDA (CO₂), dan akar memasok AIR (H₂O). Reaksinya: Cahaya Matahari + Air + CO₂ → Karbohidrat (Glukosa/Amilum) + Oksigen (O₂)! Sisa makanan disimpan sebagai cadangan di buah, biji, umbi akar (singkong), atau umbi batang (kentang).',
      },
      keyPoints: [
        {
          emoji: '☀️',
          label: { en: '3 Raw Ingredients (Inputs)', id: '3 Bahan Baku Utama (Masukan)' },
          detail: {
            en: '1) Light Energy (from Sun or bright grow lamp), 2) Water absorbed by roots via xylem, 3) Carbon Dioxide (CO₂) entering leaf stomata.',
            id: '1) Energi Cahaya (Matahari/lampu khusus), 2) Air diserap akar lewat xilem, 3) Gas Karbon Dioksida (CO₂) masuk lewat stomata daun.',
          },
        },
        {
          emoji: '🫧',
          label: { en: '2 Life-Giving Products (Outputs)', id: '2 Hasil Penopang Kehidupan (Keluaran)' },
          detail: {
            en: '1) Carbohydrates/Glucose (food for growth & stored as sweet fruit/starch), 2) Oxygen gas (O₂) released into the sky for every breathing creature!',
            id: '1) Karbohidrat/Glukosa (energi tumbuh & disimpan di buah/umbi), 2) Gas Oksigen (O₂) dilepas ke udara untuk bernapas semua makhluk hidup!',
          },
        },
        {
          emoji: '🧪',
          label: { en: 'How Scientists Prove Photosynthesis', id: '2 Bukti Ilmiah Fotosintesis' },
          detail: {
            en: '1) Ingenhousz Bubble Test: Fresh water plants in sunlight release sparkling O₂ bubbles. 2) Sachs Iodine Test: A sunlit leaf turns dark blue-black with iodine (proving starch!), while a foil-covered part stays brown!',
            id: '1) Uji Ingenhousz: Daun segar di air di bawah matahari menghasilkan gelembung O₂. 2) Uji Sachs (Yodium): Daun kena cahaya berubah biru-kehitaman saat ditetesi yodium (bukti ada karbohidrat/amilum!), sedangkan bagian tertutup kertas timah tetap cokelat!',
          },
        },
        {
          emoji: '🌍',
          label: { en: 'Why Plants Are Earth’s Lungs', id: 'Mengapa Hutan Disebut Paru-Paru Dunia' },
          detail: {
            en: 'Tropical rainforests in Kalimantan, Sumatra & Papua absorb millions of tons of heat-trapping CO₂ while generating clean oxygen and starting every land food chain!',
            id: 'Hutan hujan tropis Kalimantan, Sumatra & Papua menyerap jutaan ton gas rumah kaca CO₂, memasok oksigen bersih, dan menjadi sumber energi pertama rantai makanan!',
          },
        },
      ],
      comparisonTable: {
        title: {
          en: 'Photosynthesis vs. Plant Respiration (Don’t Mix Them Up!)',
          id: 'Perbedaan Fotosintesis vs. Respirasi (Pernapasan) Tumbuhan',
        },
        headers: [
          { en: 'Feature', id: 'Aspek' },
          { en: '☀️ Photosynthesis (Making Food)', id: '☀️ Fotosintesis (Memasak Makanan)' },
          { en: '🌙 Respiration (Using Energy)', id: '🌙 Respirasi (Bernapas)' },
        ],
        rows: [
          [
            { en: 'When does it happen?', id: 'Kapan terjadi?' },
            { en: 'Only when LIGHT is present (Daytime)', id: 'Hanya saat ada CAHAYA (Siang hari)' },
            { en: 'ALL the time — Day AND Night (24 hours!)', id: 'SEPANJANG WAKTU — Siang DAN Malam!' },
          ],
          [
            { en: 'Gas absorbed (In)', id: 'Gas yang diserap' },
            { en: 'Carbon Dioxide (CO₂)', id: 'Karbon Dioksida (CO₂)' },
            { en: 'Oxygen (O₂)', id: 'Oksigen (O₂)' },
          ],
          [
            { en: 'Gas released (Out)', id: 'Gas yang dilepaskan' },
            { en: 'Oxygen (O₂) ✨', id: 'Oksigen (O₂) ✨' },
            { en: 'Carbon Dioxide (CO₂) + Water vapor', id: 'Karbon Dioksida (CO₂) + Uap air' },
          ],
          [
            { en: 'Main purpose', id: 'Tujuan utama' },
            { en: 'Build & store food (Glucose/Starch)', id: 'Membuat & menyimpan makanan (Karbohidrat)' },
            { en: 'Release energy from food to grow & repair', id: 'Melepas energi dari makanan agar tumbuhan tumbuh' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: 'Myth: "Plants eat soil through their roots to get their food!"',
          id: 'Mitos: "Tumbuhan memakan tanah lewat akar sebagai makanan utamanya!"',
        },
        truth: {
          en: 'Science Truth: Roots ONLY absorb water and tiny dissolved minerals (like vitamins). Over 90% of a tree’s actual food and wood comes from CO₂ gas in air + water combined by sunlight inside the leaves!',
          id: 'Fakta Sains: Akar HANYA menyerap air dan sedikit mineral (ibarat vitamin). Makanan sejati tumbuhan dimasak sendiri di daun dari gas CO₂ di udara + air dengan bantuan sinar matahari!',
        },
      },
      miniActivity: {
        title: {
          en: '5-Minute Sunlight Oxygen Bubble Watch (Ingenhousz Mini-Test)',
          id: 'Pengamatan 5 Menit: Gelembung Oksigen Daun (Mini Uji Ingenhousz)',
        },
        materials: {
          en: 'Materials: 2 clear bowls of tap water, 2 fresh green leaves just plucked from a yard plant.',
          id: 'Alat & Bahan: 2 mangkuk bening berisi air, 2 helai daun hijau segar yang baru dipetik.',
        },
        steps: [
          {
            en: 'Submerge Leaf A in Bowl 1 and place it directly under bright morning sunlight.',
            id: 'Rendam Daun A di Mangkuk 1 lalu taruh langsung di bawah cahaya matahari pagi yang cerah.',
          },
          {
            en: 'Submerge Leaf B in Bowl 2 and place it inside a dark shaded cupboard (Fair Test comparison!).',
            id: 'Rendam Daun B di Mangkuk 2 lalu taruh di dalam ruang/lemari gelap (pembanding Uji Adil!).',
          },
          {
            en: 'After 20 minutes, compare both leaves: Leaf A will be dotted with tiny silvery OXYGEN bubbles!',
            id: 'Setelah 20 menit, bandingkan keduanya: permukaan Daun A akan dipenuhi gelembung kecil OKSIGEN!',
          },
        ],
      },
      realWorldExample: {
        en: 'Farmers prune crowded branches on mango and rambutan trees so sunlight reaches inner leaves, boosting photosynthesis and making the fruit sweeter!',
        id: 'Petani memangkas dahan mangga atau rambutan yang terlalu rimbun agar sinar matahari menyinari daun bagian dalam sehingga fotosintesis optimal dan buah lebih manis!',
      },
      funFact: {
        en: 'The word "Photo" means LIGHT and "Synthesis" means PUTTING TOGETHER — literally "building food from light"! Even tiny green ocean algae do over half of Earth’s photosynthesis!',
        id: 'Kata "Foto" artinya CAHAYA dan "Sintesis" artinya MENYUSUN! Bahkan alga hijau mikroskopis di lautan menghasilkan lebih dari setengah oksigen Bumi!',
      },
      quickCheck: {
        question: {
          en: 'During the Sachs experiment, one half of a green leaf is covered with black aluminum foil for 2 days in sunlight, then tested with iodine. What happens?',
          id: 'Pada uji daun Sachs, separuh daun hijau ditutup kertas timah hitam selama 2 hari di tempat terang lalu ditetesi yodium. Apa hasilnya?',
        },
        options: [
          { en: 'Only the UNCOVERED sunlit half turns blue-black (starch made by photosynthesis!)', id: 'Hanya bagian TERBUKA kena cahaya yang jadi biru-kehitaman (mengandung karbohidrat/amilum!)' },
          { en: 'Only the covered dark half turns blue-black.', id: 'Hanya bagian tertutup gelap yang berubah biru-kehitaman.' },
          { en: 'The whole leaf turns into water.', id: 'Seluruh daun berubah menjadi air.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Light is required to make starch (carbohydrates) — the covered part could not photosynthesize!',
          id: 'Cahaya matahari mutlak diperlukan untuk membentuk amilum (karbohidrat) — bagian tertutup tidak bisa berfotosintesis!',
        },
      },
    },

    // =========================================================================
    // LESSON 3: COMPLETE FLOWER ANATOMY (CAMBRIDGE 5Bs.01 + MERDEKA)
    // =========================================================================
    {
      id: 'pl-3',
      title: {
        en: 'Complete Flower Anatomy: Inside Nature’s Seed Factory',
        id: 'Anatomi Bunga Sempurna: Mengenal Bagian Jantan & Betina',
      },
      badge: { en: 'Cambridge 5Bs.01', id: 'Biologi Cambridge 5Bs.01' },
      standardTag: {
        en: 'Merdeka Bab 1 Topik C • Cambridge 5Bs.01 Flower Parts',
        id: 'Merdeka Bab 1 Topik C • Cambridge 5Bs.01 Struktur Bunga',
      },
      diagramId: 'flower-anatomy',
      body: {
        en: 'Flowers are not just pretty decorations — they are the REPRODUCTIVE ORGANS of flowering plants! A COMPLETE FLOWER (Bunga Sempurna) has both male and female parts inside one bloom: green SEPALS protect the bud, colorful PETALS invite pollinators, the male STAMEN produces golden pollen grains, and the female PISTIL (Carpel) catches pollen and houses tiny OVULES inside the OVARY that will grow into future seeds and fruit!',
        id: 'Bunga bukan sekadar hiasan cantik — bunga adalah ALAT PERKEMBANGBIAKAN tumbuhan berbunga! BUNGA SEMPURNA memiliki alat kelamin jantan dan betina sekaligus dalam satu kuntum: KELOPAK hijau melindungi kuncup, MAHKOTA berwarna cerah memikat serangga, BENANG SARI (jantan) menghasilkan serbuk sari, dan PUTIK (betina) menangkap serbuk sari serta melindungi bakal biji di dalam bakal buah!',
      },
      keyPoints: [
        {
          emoji: '🌿',
          label: { en: 'Sepals (Kelopak) & Pedicel (Tangkai)', id: 'Kelopak & Tangkai Bunga' },
          detail: {
            en: 'The Pedicel holds the flower up to sunlight & pollinators. Green Sepals wrap around the unopened flower bud like a protective helmet!',
            id: 'Tangkai menopang bunga pada batang. Kelopak hijau membungkus dan melindungi bunga saat masih kuncup bagai helm pelindung!',
          },
        },
        {
          emoji: '🌸',
          label: { en: 'Petals (Mahkota) & Nectar', id: 'Mahkota Bunga & Nektar' },
          detail: {
            en: 'Brightly colored, sweet-smelling petals act like neon billboards guiding bees, butterflies, and sunbirds right to the sugary nectar reward!',
            id: 'Mahkota warna-warni dan beraroma harum bertindak seperti papan iklan alam yang memandu lebah, kupu-kupu, dan burung madu menuju nektar manis!',
          },
        },
        {
          emoji: '🌼',
          label: { en: 'Male Part: Stamen (Benang Sari)', id: 'Alat Jantan: Benang Sari (Stamen)' },
          detail: {
            en: 'Made of 2 parts: the thin stalk called FILAMENT (tangkai sari) holding up the powdery ANTHER (kepala sari) where yellow pollen grains are made!',
            id: 'Terdiri dari 2 bagian: TANGKAI SARI (filamen) yang menyangga KEPALA SARI (anther) tempat serbuk sari kuning dihasilkan!',
          },
        },
        {
          emoji: '🌺',
          label: { en: 'Female Part: Pistil / Carpel (Putik)', id: 'Alat Betina: Putik (Pistil/Carpel)' },
          detail: {
            en: 'Made of 4 parts: sticky STIGMA (kepala putik) on top, tube-like STYLE (tangkai putik), swollen OVARY (bakal buah → becomes Fruit), and tiny OVULES (bakal biji → become Seeds)!',
            id: 'Terdiri dari 4 bagian: KEPALA PUTIK (stigma) yang lengket, TANGKAI PUTIK (style), BAKAL BUAH (ovary → jadi Buah), dan BAKAL BIJI (ovule → jadi Biji)!',
          },
        },
      ],
      miniActivity: {
        title: {
          en: 'Classroom Lab: Observe a Hibiscus (Kembang Sepatu) Flower!',
          id: 'Praktik Kelas/Rumah: Amati Bagian Bunga Kembang Sepatu!',
        },
        materials: {
          en: 'Materials: 1 fallen hibiscus (kembang sepatu) or lily flower, magnifying glass (optional), white sheet of paper.',
          id: 'Alat & Bahan: 1 kuntum bunga kembang sepatu (hibiscus) yang mekar, kaca pembesar (opsional), kertas putih.',
        },
        steps: [
          {
            en: 'Count the green sepals at the base and the 5 large colorful petals.',
            id: 'Hitung kelopak hijau di pangkal bunga dan 5 helai mahkota besar berwarna cerah.',
          },
          {
            en: 'Spot the tall central column: notice dozens of tiny yellow anthers dusting golden pollen onto your fingertip!',
            id: 'Amati tiang tengah bunga: lihat puluhan kepala sari kuning yang menempelkan serbuk sari halus di jarimu!',
          },
          {
            en: 'Look at the very tip — those 5 fuzzy red velvet pads are the sticky STIGMAS (kepala putik)!',
            id: 'Lihat ujung paling atasnya — 5 bantalan merah berbulu halus itu adalah KEPALA PUTIK yang lengket!',
          },
        ],
      },
      realWorldExample: {
        en: 'Hibiscus (kembang sepatu), mango, and chili blossoms are COMPLETE flowers (both male & female parts). Corn (jagung) and salak have SEPARATE male and female flowers (bunga tidak sempurna)!',
        id: 'Kembang sepatu, mangga, dan cabai termasuk BUNGA SEMPURNA (punya benang sari & putik sekaligus). Jagung, labu, dan salak punya bunga jantan dan betina terpisah (bunga tidak sempurna)!',
      },
      funFact: {
        en: 'Indonesia’s Rafflesia arnoldii in Bengkulu produces the largest single flower on Earth (up to 1 meter wide!) — and smells like rotting meat to attract flies instead of bees!',
        id: 'Rafflesia arnoldii di Bengkulu adalah bunga tunggal terbesar di dunia (diameter hingga 1 meter!) — baunya seperti daging busuk khusus untuk memikat lalat penyerbuk!',
      },
      quickCheck: {
        question: {
          en: 'After fertilisation, which two flower parts transform into the FRUIT and the SEEDS?',
          id: 'Setelah terjadi pembuahan, dua bagian bunga manakah yang berubah menjadi BUAH dan BIJI?',
        },
        options: [
          { en: 'Ovary → Fruit, and Ovules → Seeds!', id: 'Bakal buah (Ovary) → Buah, dan Bakal biji (Ovule) → Biji!' },
          { en: 'Petals → Fruit, and Sepals → Seeds!', id: 'Mahkota → Buah, dan Kelopak → Biji!' },
          { en: 'Anther → Fruit, and Stem → Seeds!', id: 'Kepala sari → Buah, dan Batang → Biji!' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The swollen ovary wall grows into fleshy fruit while fertilized ovules inside harden into seeds!',
          id: 'Dinding bakal buah membesar menjadi daging buah sementara bakal biji di dalamnya berkembang menjadi biji!',
        },
      },
    },

    // =========================================================================
    // LESSON 4: POLLINATION VS. FERTILISATION & POLLINATORS
    // =========================================================================
    {
      id: 'pl-4',
      title: {
        en: 'Pollination vs. Fertilisation & Natural Pollinators',
        id: 'Penyerbukan vs. Pembuahan & Perantara Alami',
      },
      badge: { en: 'Reproduction', id: 'Perkembangbiakan' },
      standardTag: {
        en: 'Merdeka Bab 1 Topik C • Cambridge 5Bp.02 & 5Bp.03',
        id: 'Merdeka Bab 1 Topik C • Cambridge 5Bp.02 & 5Bp.03',
      },
      body: {
        en: 'Making a seed takes TWO separate steps! Step 1 — POLLINATION (Penyerbukan): pollen moves from the male anther to the sticky female stigma (carried by insects, wind, birds, bats, or human farmers). Step 2 — FERTILISATION (Pembuahan): a tiny pollen tube grows down the style into the ovary so the male pollen nucleus joins the female egg cell inside the ovule! Only AFTER fertilisation can a seed begin to form.',
        id: 'Terbentuknya biji memerlukan DUA tahap berbeda! Tahap 1 — PENYERBUKAN (Pollination): jatuhnya serbuk sari dari kepala sari ke kepala putik (dibantu serangga, angin, burung, kelelawar, atau manusia). Tahap 2 — PEMBUAHAN (Fertilisation): serbuk sari membentuk tabung menuju bakal buah lalu sel kelamin jantan menyatu dengan sel telur di dalam bakal biji! Baru SETELAH pembuahan, biji dan buah mulai tumbuh.',
      },
      keyPoints: [
        {
          emoji: '1️⃣',
          label: { en: 'Self-Pollination (Penyerbukan Sendiri)', id: 'Penyerbukan Sendiri (Autogami)' },
          detail: {
            en: 'Pollen lands on the stigma of the EXACT SAME flower (e.g., peas, rice, tomatoes).',
            id: 'Serbuk sari jatuh ke kepala putik pada SATU BUNGA yang sama (contoh: kacang polong, padi, tomat).',
          },
        },
        {
          emoji: '2️⃣',
          label: { en: 'Neighbor Pollination (Tetangga)', id: 'Penyerbukan Tetangga (Geitonogami)' },
          detail: {
            en: 'Pollen moves to a different flower, but still on the SAME tree/plant (e.g., corn/jagung).',
            id: 'Serbuk sari jatuh ke bunga lain, tetapi masih pada SATU POHON yang sama (contoh: jagung).',
          },
        },
        {
          emoji: '3️⃣',
          label: { en: 'Cross-Pollination (Penyerbukan Silang)', id: 'Penyerbukan Silang (Alogami)' },
          detail: {
            en: 'Pollen travels to a flower on a DIFFERENT plant of the SAME species — creates stronger seeds!',
            id: 'Serbuk sari pindah ke bunga di POHON LAIN yang sejenis — menghasilkan keturunan lebih kuat!',
          },
        },
        {
          emoji: '4️⃣',
          label: { en: 'Hybrid Pollination (Bastar)', id: 'Penyerbukan Bastar (Hibridogami)' },
          detail: {
            en: 'Pollen crosses between two DIFFERENT varieties of a species (e.g., red rose × white rose!).',
            id: 'Serbuk sari berasal dari varietas BERBEDA (misalnya mawar merah disilangkan dengan mawar putih!).',
          },
        },
      ],
      comparisonTable: {
        title: {
          en: 'Cambridge Classic: Insect-Pollinated vs. Wind-Pollinated Flowers',
          id: 'Perbandingan Ciri Bunga Penyerbukan Serangga vs. Angin (Standar Cambridge)',
        },
        headers: [
          { en: 'Flower Trait', id: 'Ciri Bunga' },
          { en: '🐝 Insect-Pollinated (Entomogami)', id: '🐝 Dibantu Serangga (Mawar, Mangga)' },
          { en: '🌬️ Wind-Pollinated (Anemogami)', id: '🌬️ Dibantu Angin (Padi, Jagung, Rumput)' },
        ],
        rows: [
          [
            { en: 'Petals & Scent', id: 'Mahkota & Aroma' },
            { en: 'Large, bright colors & fragrant scent + sweet nectar', id: 'Besar, berwarna mencolok, harum & punya nektar manis' },
            { en: 'Tiny, dull green/brown, NO scent & NO nectar', id: 'Kecil, tidak mencolok, tidak harum & tanpa nektar' },
          ],
          [
            { en: 'Pollen Grains', id: 'Serbuk Sari' },
            { en: 'Sticky or spiky so pollen clings to bee legs', id: 'Lengket/kasar agar mudah menempel di bulu serangga' },
            { en: 'Millions of ultra-light, smooth, dry grains carried by breeze', id: 'Sangat banyak, ringan, halus & kering mudah tertiup angin' },
          ],
          [
            { en: 'Anther & Stigma', id: 'Kepala Sari & Putik' },
            { en: 'Tucked neatly inside petals where insects brush past', id: 'Berada di dalam bunga agar tersentuh tubuh serangga' },
            { en: 'Dangling outside with feathery stigmas like nets to catch airborne pollen!', id: 'Menjulur keluar & kepala putik berbulu untuk menangkap serbuk terbang!' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: 'Myth: "Pollination and Fertilisation are the exact same step!"',
          id: 'Mitos: "Penyerbukan dan Pembuahan adalah hal yang sama!"',
        },
        truth: {
          en: 'Cambridge Truth: POLLINATION is only the delivery (pollen landing on stigma). FERTILISATION happens LATER deep inside the ovary when pollen joins the ovule!',
          id: 'Fakta Sains: PENYERBUKAN hanyalah tahap sampainya serbuk sari di kepala putik. PEMBUAHAN terjadi SETELAHNYA di dalam bakal buah saat sel sari menyatu dengan sel telur!',
        },
      },
      realWorldExample: {
        en: 'Vanilla orchids (vanili) and salak ponds in Indonesia often rely on HUMAN pollination (antropogami) where farmers gently transfer pollen by hand using a tiny bamboo stick!',
        id: 'Tanaman vanili dan salak di Indonesia sering dibantu PENYERBUKAN MANUSIA (antropogami) — petani memindahkan serbuk sari memakai tusuk bambu halus!',
      },
      funFact: {
        en: 'Bees can see Ultraviolet (UV) "runway stripes" on flower petals that are completely invisible to human eyes — pointing straight to the nectar!',
        id: 'Lebah mampu melihat garis "landasan" sinar ultraviolet pada mahkota bunga yang tak terlihat mata manusia, menunjuk langsung ke arah nektar!',
      },
      quickCheck: {
        question: {
          en: 'You discover a wild meadow plant with tiny dull green flowers, NO nectar, feathery stigmas, and clouds of lightweight pollen. How is it pollinated?',
          id: 'Kamu menemukan tanaman padang rumput berbunga kecil hijau pucat, tanpa nektar, putik berbulu, dan serbuk sari sangat ringan. Bagaimana penyerbukannya?',
        },
        options: [
          { en: 'By the WIND (Anemogami)', id: 'Dibantu ANGIN (Wind-pollinated)' },
          { en: 'By Honeybees', id: 'Dibantu Lebah Madu' },
          { en: 'By Hummingbirds', id: 'Dibantu Burung Madu' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'No bright petals or nectar + lightweight pollen + feathery net-like stigmas are classic wind-pollination adaptations!',
          id: 'Tanpa mahkota cerah/nektar + serbuk sari ringan + putik berbulu penangkap angin adalah ciri khas penyerbukan angin!',
        },
      },
    },

    // =========================================================================
    // LESSON 5: SEED DISPERSAL — 4 CLEVER TRAVEL STRATEGIES
    // =========================================================================
    {
      id: 'pl-5',
      title: {
        en: 'Seed Dispersal: 4 Smart Ways Plants Travel Far!',
        id: 'Penyebaran Biji: 4 Strategi Cerdas Tumbuhan Menjelajah!',
      },
      badge: { en: 'Nature Engineering', id: 'Rekayasa Alam' },
      standardTag: {
        en: 'Merdeka Bab 1 Topik C • Cambridge 5Bp.03 Seed Adaptations',
        id: 'Merdeka Bab 1 Topik C • Cambridge 5Bp.03 Adaptasi Biji',
      },
      body: {
        en: 'Why can’t baby seeds just grow right underneath their mother tree? Because they would be trapped in her shadow and have to fight over water, sunlight, and soil minerals (COMPETITION)! To give seedlings their own sunny territory, flowering plants evolved 4 ingenious SEED DISPERSAL methods: Wind, Water, Animals, and Mechanical Explosion!',
        id: 'Mengapa biji tidak boleh jatuh menumpuk tepat di bawah pohon induknya? Karena tunas baru akan kekurangan cahaya dan saling berebut air serta zat hara (PERSAINGAN/KOMPETISI)! Maka tumbuhan mengembangkan 4 cara cerdas PENYEBARAN BIJI agar anaknya tumbuh di lahan baru: lewat Angin, Air, Hewan, dan Letupan Mekanis!',
      },
      comparisonTable: {
        title: {
          en: '4 Seed Dispersal Methods, Adaptations & Indonesian Examples',
          id: '4 Cara Penyebaran Biji, Ciri Adaptasi & Contoh di Indonesia',
        },
        headers: [
          { en: 'Dispersal Agent', id: 'Perantara' },
          { en: 'Special Seed Adaptation', id: 'Ciri Khusus Biji/Buah' },
          { en: 'Real-World Examples', id: 'Contoh Tumbuhan' },
        ],
        rows: [
          [
            { en: '🌬️ Wind (Anemokori)', id: '🌬️ Angin (Anemokori)' },
            { en: 'Ultra-light with fluffy parachutes or helicopter wings', id: 'Sangat ringan, bersayap seperti baling-baling atau berbulu parasut' },
            { en: 'Dandelion, Kapok (kapuk randu), Mahogany (mahoni), Maple', id: 'Dandelion, Kapuk randu, Biji mahoni bersayap, Angsana' },
          ],
          [
            { en: '🌊 Water (Hidrokori)', id: '🌊 Air (Hidrokori)' },
            { en: 'Waterproof skin + hollow fibrous air pockets so it floats!', id: 'Kulit kedap air + sabut berongga udara agar mengapung!' },
            { en: 'Coconut (kelapa), Mangrove (bakau), Water lily (teratai)', id: 'Kelapa, Buah bakau (mangrove), Biji teratai' },
          ],
          [
            { en: '🐒 Animals (Zookori)', id: '🐒 Hewan (Zookori)' },
            { en: 'A) Sweet fleshy fruit eaten & seeds pooped out; B) Sticky hooks clinging to fur!', id: 'A) Buah manis dimakan lalu biji keluar lewat kotoran; B) Duri kait menempel di bulu/baju!' },
            { en: 'Guava (jambu), Coffee (luwak), Papaya, Burdock & Rumput jarum', id: 'Jambu biji, Kopi (musang luwak), Pepaya, Rumput jarum/biji berduri' },
          ],
          [
            { en: '💥 Explosion (Autokori)', id: '💥 Letupan (Autokori)' },
            { en: 'Dry seed pod builds tension, snaps open & catapults seeds outward!', id: 'Kulit polong kering menegang lalu pecah melontarkan biji jauh!' },
            { en: 'Balsam (pacar air), Rubber tree (karet), Pea & Soybean pods', id: 'Pacar air, Buah karet, Kacang polong & kedelai kering' },
          ],
        ],
      },
      realWorldExample: {
        en: 'Indonesia’s famous Kopi Luwak happens thanks to animal seed dispersal: civet cats (musang luwak) eat ripe red coffee berries, digest the sweet pulp, and disperse the intact coffee beans!',
        id: 'Kopi Luwak khas Indonesia terjadi berkat penyebaran biji oleh hewan (zookori): musang luwak memakan buah kopi matang manis lalu mengeluarkan biji kopinya utuh!',
      },
      funFact: {
        en: 'Velcro straps on kids’ sneakers and backpacks were invented in 1941 by Swiss engineer George de Mestral after studying hooked burdock seeds clinging to his dog’s fur under a microscope!',
        id: 'Perekat Velcro pada sepatu dan tas diciptakan tahun 1941 oleh insinyur Swiss yang meneliti biji berduri kait menempel di bulu anjingnya lewat mikroskop!',
      },
      quickCheck: {
        question: {
          en: 'Touch a ripe balsam (pacar air) fruit pod and it suddenly bursts open, flinging seeds 1 meter away! Which dispersal method is this?',
          id: 'Saat buah pacar air yang matang disentuh, kulitnya tiba-tiba pecah melontarkan bijinya sejauh 1 meter! Cara penyebaran apakah ini?',
        },
        options: [
          { en: 'Mechanical Explosion / Bursting (Autokori)', id: 'Letupan / Pecah Sendiri (Autokori)' },
          { en: 'Water Dispersal (Hidrokori)', id: 'Penyebaran lewat Air (Hidrokori)' },
          { en: 'Wind Parachute (Anemokori)', id: 'Penyebaran lewat Angin (Anemokori)' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Balsam (pacar air) and rubber tree pods snap open explosively to launch seeds away from the parent!',
          id: 'Buah pacar air dan buah karet pecah melontarkan biji secara mekanis (autokori) agar tersebar jauh!',
        },
      },
    },

    // =========================================================================
    // LESSON 6: GERMINATION, 5-STAGE LIFE CYCLE & NON-FLOWERING PLANTS (SPORES)
    // =========================================================================
    {
      id: 'pl-6',
      title: {
        en: 'Germination, 5-Stage Life Cycle & Non-Flowering Plants',
        id: 'Perkecambahan, Siklus Hidup 5 Tahap & Tumbuhan Tak Berbunga',
      },
      badge: { en: 'Cambridge 5Bp.01–04', id: 'Biologi Cambridge 5Bp.01–04' },
      standardTag: {
        en: 'Cambridge 5Bp.01, 5Bp.02 & 5Bp.04 • Merdeka IPAS Fase B',
        id: 'Cambridge 5Bp.01, 5Bp.02 & 5Bp.04 • Merdeka IPAS Fase B',
      },
      diagramId: 'plant-life-cycle',
      body: {
        en: 'Every seed is a tiny sleeping spaceship carrying a baby plant (EMBRYO) and a packed lunchbox (COTYLEDON / keping biji)! When the right conditions wake it up, GERMINATION (Perkecambahan) begins: first a root pushes DOWN for water, then a shoot pushes UP toward sunlight! Once green leaves unfold, the seedling starts photosynthesis, matures into an adult flowering plant, reproduces, and repeats the Life Cycle. And remember: NOT all plants make flowers — ferns (pakis) and mosses (lumut) reproduce with microscopic SPORES!',
        id: 'Setiap biji adalah kapsul tidur kecil berisi calon tumbuhan (EMBRIO) dan bekal makanan (KOTILEDON / keping biji)! Saat kondisi tepat membangunkannya, terjadilah PERKECAMBAHAN: akar pertama tumbuh ke BAWAH mencari air, lalu tunas batang naik ke ATAS mencari cahaya! Begitu daun hijau mekar, tumbuhan muda mulai berfotosintesis hingga dewasa berbunga dan mengulangi Siklus Hidup. Ingat juga: TIDAK semua tumbuhan berbunga — paku (pakis) dan lumut berkembang biak dengan SPORA!',
      },
      comparisonTable: {
        title: {
          en: 'Cambridge Exam Secret: Germination vs. Healthy Growth Conditions!',
          id: 'Rahasia Ujian Cambridge: Syarat Perkecambahan vs. Pertumbuhan Dewasa!',
        },
        headers: [
          { en: 'Condition', id: 'Faktor Kondisi' },
          { en: '🌱 For GERMINATION (Seed Sprouting)', id: '🌱 Untuk PERKECAMBAHAN (Biji Mulai Tumbuh)' },
          { en: '🌿 For HEALTHY GROWTH (After Leaves Appear)', id: '🌿 Untuk PERTUMBUHAN SEHAT (Setelah Berdaun)' },
        ],
        rows: [
          [
            { en: '💧 Water', id: '💧 Air' },
            { en: 'YES — softens seed coat & activates embryo!', id: 'WAJIB — melunakkan kulit biji & membangunkan embrio!' },
            { en: 'YES — needed for photosynthesis & upright stems', id: 'WAJIB — bahan fotosintesis & menjaga batang tegak' },
          ],
          [
            { en: '🌡️ Warmth', id: '🌡️ Suhu Hangat' },
            { en: 'YES — freezing cold keeps seeds asleep!', id: 'WAJIB — suhu terlalu ekstrem menghentikan pertumbuhan' },
            { en: 'YES — ideal temperature keeps leaf enzymes active', id: 'WAJIB — suhu sesuai membuat proses sel lancar' },
          ],
          [
            { en: '🌬️ Air (O₂ / CO₂)', id: '🌬️ Udara (O₂ / CO₂)' },
            { en: 'YES — Oxygen (O₂) for seed respiration', id: 'WAJIB — Oksigen (O₂) untuk respirasi biji' },
            { en: 'YES — CO₂ for photosynthesis + O₂ for respiration', id: 'WAJIB — CO₂ untuk fotosintesis + O₂ untuk bernapas' },
          ],
          [
            { en: '☀️ Sunlight', id: '☀️ Cahaya Matahari' },
            { en: 'NOT NEEDED YET! Seeds sprout underground using stored food!', id: 'BELUM DIBUTUHKAN! Biji berkecambah di gelap pakai bekal kotiledon!' },
            { en: 'ESSENTIAL! Leaves must have light to make food!', id: 'WAJIB MUTLAK! Daun butuh cahaya untuk fotosintesis!' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '🌻',
          label: { en: 'Flowering Plants (Tumbuhan Berbunga)', id: 'Tumbuhan Berbunga (Angiospermae)' },
          detail: {
            en: 'Produce flowers, fruits & seeds — mango, rice, sunflower, chili, orchids, and rose.',
            id: 'Menghasilkan bunga, buah & biji — contoh: mangga, padi, bunga matahari, cabai, anggrek, mawar.',
          },
        },
        {
          emoji: '🌿',
          label: { en: 'Non-Flowering Plants (Tak Berbunga)', id: 'Tumbuhan Tidak Berbunga (Spora & Runjung)' },
          detail: {
            en: 'Ferns (tumbuhan paku) & Mosses (lumut) have NO flowers — they release tiny dust-like SPORES under their leaves! Pine trees (pinus) make seeds inside woody CONES (runjung), not flowers.',
            id: 'Tumbuhan paku (pakis) & lumut TIDAK berbunga — berkembang biak dengan SPORA halus di balik daun! Pohon pinus/cemara menghasilkan biji terbuka di dalam RUNJUNG (kerucut kayu).',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: 'Myth: "A mung bean seed cannot germinate inside a dark soil pot because there is no sunlight!"',
          id: 'Mitos: "Biji kacang hijau tidak bisa berkecambah di dalam tanah gelap karena tidak ada cahaya matahari!"',
        },
        truth: {
          en: 'Cambridge 5Bp.04 Truth: Seeds germinate happily in the dark as long as they have WATER, WARMTH, and OXYGEN! They eat stored food inside their cotyledon first, and only need sunlight once green leaves open!',
          id: 'Fakta Cambridge 5Bp.04: Biji justru biasa berkecambah di tanah gelap asal ada AIR, SUHU HANGAT, dan OKSIGEN! Cadangan makanan di kotiledon cukup sampai daun hijau muncul!',
        },
      },
      miniActivity: {
        title: {
          en: 'Seed Explorer: Peek Inside a Soaked Kidney or Mung Bean!',
          id: 'Detektif Biji: Intip Isi Biji Kacang Merah / Kacang Hijau!',
        },
        materials: {
          en: 'Materials: 3 kidney beans (kacang merah) or green beans soaked overnight in warm water.',
          id: 'Alat & Bahan: 3 butir kacang merah atau kacang hijau yang direndam semalaman di air hangat.',
        },
        steps: [
          {
            en: 'Gently peel off the soft outer SEED COAT (kulit biji) with your fingers.',
            id: 'Kupas perlahan KULIT BIJI luar yang sudah lunak dengan jarimu.',
          },
          {
            en: 'Split the two fleshy halves open — those are the 2 COTYLEDONS (food lunchbox for the baby plant!).',
            id: 'Belah dua keping bijinya — itulah KOTILEDON (bekal makanan untuk embrio!).',
          },
          {
            en: 'Spot the tiny curved white EMBRYO nestled inside, ready to sprout its first root and shoot!',
            id: 'Temukan EMBRIO putih kecil di dalamnya yang siap tumbuh menjadi akar dan tunas pertama!',
          },
        ],
      },
      realWorldExample: {
        en: 'Bean sprouts (tauge) sold in Indonesian traditional markets are grown in shady dark containers kept moist and warm — proving seeds germinate without sunlight!',
        id: 'Tauge (kecambah kacang hijau) di pasar tradisional Indonesia sengaja ditumbuhkan di wadah gelap yang lembap dan hangat — bukti nyata biji berkecambah tanpa sinar matahari!',
      },
      funFact: {
        en: 'Scientists once sprouted a 2,000-year-old ancient date palm seed found in a dry desert fortress — as soon as they added water and warmth, it woke up and grew into a tree!',
        id: 'Ilmuwan pernah menumbuhkan biji kurma purba berusia 2.000 tahun yang tersimpan kering — begitu diberi air dan suhu hangat, biji itu bangun dan tumbuh menjadi pohon!',
      },
      quickCheck: {
        question: {
          en: 'Which group of plants does NOT produce flowers and instead reproduces using microscopic spores?',
          id: 'Kelompok tumbuhan manakah yang TIDAK menghasilkan bunga melainkan berkembang biak dengan spora halus?',
        },
        options: [
          { en: 'Ferns (Tumbuhan Paku) & Mosses (Lumut)', id: 'Tumbuhan Paku (Pakis) & Lumut' },
          { en: 'Mango & Hibiscus', id: 'Mangga & Kembang Sepatu' },
          { en: 'Rice & Corn', id: 'Padi & Jagung' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Ferns and mosses are non-flowering plants (Cambridge 5Bp.01) that disperse dust-like spores instead of seeds!',
          id: 'Paku dan lumut adalah tumbuhan tidak berbunga yang melepaskan spora dari kotak spora di bawah daunnya!',
        },
      },
    },

    // =========================================================================
    // LESSON 7: VEGETATIVE REPRODUCTION — NATURAL & ARTIFICIAL (MERDEKA!)
    // =========================================================================
    {
      id: 'pl-7',
      title: {
        en: 'Vegetative Reproduction: Growing New Plants Without Seeds!',
        id: 'Perkembangbiakan Vegetatif: Alami & Buatan (Tanpa Biji!)',
      },
      badge: { en: 'Kurikulum Merdeka Wajib', id: 'Kurikulum Merdeka IPAS' },
      standardTag: {
        en: 'Merdeka IPAS Kelas 4 Bab 1 Topik C • Perkembangbiakan Vegetatif',
        id: 'Merdeka IPAS Kelas 4 Bab 1 Topik C • Vegetatif Alami & Buatan',
      },
      body: {
        en: 'Not every new plant starts from a flower and a seed! Many plants grow brand-new identical clones directly from their own roots, stems, or leaves — called VEGETATIVE REPRODUCTION (Perkembangbiakan Vegetatif). It happens in two ways: NATURAL VEGETATIVE (Vegetatif Alami — happens by itself in nature) and ARTIFICIAL VEGETATIVE (Vegetatif Buatan — helped by farmers & gardeners to grow sweet fruit trees much faster!).',
        id: 'Tidak semua tumbuhan baru berasal dari bunga dan biji! Banyak tumbuhan tumbuh menjadi tanaman baru yang sifatnya persis sama langsung dari akar, batang, atau daunnya — disebut PERKEMBANGBIAKAN VEGETATIF (tak kawin). Ada dua jenis: VEGETATIF ALAMI (terjadi sendiri di alam) dan VEGETATIF BUATAN (dibantu manusia/petani agar pohon cepat berbuah manis!).',
      },
      comparisonTable: {
        title: {
          en: 'Complete Guide: Natural vs. Artificial Vegetative Methods (Merdeka IPAS)',
          id: 'Panduan Lengkap: Cara Vegetatif Alami vs. Vegetatif Buatan',
        },
        headers: [
          { en: 'Category', id: 'Kelompok' },
          { en: 'Method (Cara)', id: 'Cara Perkembangbiakan' },
          { en: 'Indonesian Examples', id: 'Contoh Tumbuhan' },
        ],
        rows: [
          [
            { en: '🌿 Natural (Alami)', id: '🌿 Vegetatif Alami' },
            { en: 'Shoots (Tunas) & Leaf-edge Shoots (Tunas Adventif)', id: 'Tunas & Tunas Adventif (di tepi daun)' },
            { en: 'Banana (pisang), Bamboo (bambu); Kalanchoe (cocor bebek)', id: 'Pisang, Bambu; Cocor bebek (tunas di tepi daun!)' },
          ],
          [
            { en: '🌿 Natural (Alami)', id: '🌿 Vegetatif Alami' },
            { en: 'Bulbs (Umbi Lapis), Stem Tubers (Umbi Batang), Root Tubers (Umbi Akar)', id: 'Umbi Lapis, Umbi Batang & Umbi Akar' },
            { en: 'Shallot/Onion (bawang), Potato (kentang), Carrot/Cassava (wortel/singkong)', id: 'Bawang merah (lapis), Kentang (batang), Wortel & Dahlia (akar)' },
          ],
          [
            { en: '🌿 Natural (Alami)', id: '🌿 Vegetatif Alami' },
            { en: 'Rhizomes (Rimpang/Akar Tinggal) & Runners (Geragih/Stolon)', id: 'Rimpang (Rizoma) & Geragih (Stolon)' },
            { en: 'Ginger, Turmeric, Galangal (jahe, kunyit, lengkuas); Strawberry (stroberi)', id: 'Jahe, Kunyit, Lengkuas (rimpang); Stroberi & Pegagan (geragih)' },
          ],
          [
            { en: '🧑‍🌾 Artificial (Buatan)', id: '🧑‍🌾 Vegetatif Buatan' },
            { en: 'Air-Layering (Cangkok) — wrap peeled woody branch with damp soil', id: 'Mencangkok — kupas kulit batang berkayu lalu bungkus tanah lembap' },
            { en: 'Mango (mangga), Guava (jambu air), Rambutan, Orange (jeruk)', id: 'Mangga, Jambu air, Rambutan, Jeruk (batang berkambium!)' },
          ],
          [
            { en: '🧑‍🌾 Artificial (Buatan)', id: '🧑‍🌾 Vegetatif Buatan' },
            { en: 'Stem Cuttings (Stek), Ground Layering (Merunduk) & Budding (Okulasi)', id: 'Stek Batang, Merunduk & Okulasi (Menempel mata tunas)' },
            { en: 'Cassava & Rose (stek), Alamanda (merunduk), Sweet Mango (okulasi)', id: 'Singkong, Tebu & Mawar (stek); Alamanda (merunduk); Mangga unggul (okulasi)' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '⚡',
          label: { en: 'Big Advantage of Cangkok (Air-Layering)', id: 'Keunggulan Mencangkok' },
          detail: {
            en: 'Fruits grow MUCH FASTER than planting from seed, and the fruit tastes 100% identical to the sweet parent tree!',
            id: 'Pohon jauh LEBIH CEPAT BERBUAH dibanding dari biji, dan rasa buahnya 100% sama manisnya dengan pohon induk!',
          },
        },
        {
          emoji: '⚠️',
          label: { en: 'Trade-Off of Cangkok (Important!)', id: 'Kelemahan Mencangkok (Sering Keluar di Ujian!)' },
          detail: {
            en: 'Air-layered trees only grow shallow fibrous roots (no deep taproot!), so they topple more easily in strong storms than seed-grown trees.',
            id: 'Pohon hasil cangkok hanya punya akar serabut (bukan akar tunggang yang dalam!), sehingga lebih mudah tumbang saat angin kencang.',
          },
        },
      ],
      realWorldExample: {
        en: 'Indonesian jamu spices — ginger (jahe), turmeric (kunyit), and kencur — are all underground horizontal stems called RHIZOMES (rimpang) that sprout new shoots from every joint!',
        id: 'Rempah jamu khas Indonesia — jahe, kunyit, lengkuas, dan kencur — semuanya berkembang biak dengan RIMPANG (akar tinggal), yakni batang beruas di dalam tanah!',
      },
      funFact: {
        en: 'A single leaf of Cocor Bebek (Kalanchoe) placed on damp soil will sprout a whole row of baby plants right along its notched leaf edges (tunas adventif)!',
        id: 'Sehelai daun Cocor Bebek yang diletakkan di tanah lembap akan menumbuhkan deretan tanaman bayi di sepanjang lekukan pinggir daunnya (tunas adventif)!',
      },
      quickCheck: {
        question: {
          en: 'Why do farmers love propagating sweet mango trees using Cangkok (air-layering)?',
          id: 'Mengapa petani suka memperbanyak pohon mangga manis dengan cara MENCANGKOK?',
        },
        options: [
          { en: 'It bears fruit faster & tastes identical to the parent tree!', id: 'Lebih cepat berbuah dan sifat buahnya sama persis dengan induk!' },
          { en: 'It gives the tree a deeper taproot than a seed.', id: 'Menghasilkan akar tunggang yang jauh lebih dalam dari biji.' },
          { en: 'It works on rice and grass stems.', id: 'Bisa diterapkan pada batang padi dan rumput.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Cangkok creates an exact clone of a woody tree that fruits much sooner — though its roots are shallower than a seed-grown tree!',
          id: 'Cangkok menghasilkan tanaman baru yang sifatnya sama persis dengan induk & cepat berbuah — meski perakarannya tidak sekuat hasil biji!',
        },
      },
    },
  ],
  videos: [
    {
      id: 'vid-photo-binocs',
      youtubeId: 'D1Ymc311XS8',
      title: { en: 'Photosynthesis — How Plants Make Food!', id: 'Fotosintesis — Bagaimana Tumbuhan Membuat Makanan!' },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '4 min',
      summary: {
        en: 'Dr. Binocs zooms inside a green leaf to show chlorophyll, stomata, sunlight, water, and oxygen bubbles in action!',
        id: 'Dr. Binocs mengajak kita masuk ke dalam daun hijau melihat kerja klorofil, stomata, cahaya matahari, air, dan oksigen!',
      },
      watchQuestions: [
        { en: 'What 3 ingredients do green plants need for photosynthesis?', id: '3 bahan utama apa yang dibutuhkan tumbuhan untuk fotosintesis?' },
        { en: 'What green pigment inside leaves traps sunlight energy?', id: 'Zat hijau daun apa yang menangkap energi cahaya matahari?' },
        { en: 'Which helpful gas do plants release into the air for us to breathe?', id: 'Gas bermanfaat apa yang dilepaskan tumbuhan ke udara untuk kita hirup?' },
      ],
    },
    {
      id: 'vid-plantparts-binocs',
      youtubeId: 'p3St51F4kE8',
      title: { en: 'Parts Of A Plant — Roots, Stems, Leaves & Flowers!', id: 'Bagian-Bagian Tumbuhan — Akar, Batang, Daun & Bunga!' },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '4 min',
      summary: {
        en: 'Meet every part of a flowering plant and see how roots, stems, leaves, flowers, and seeds work together!',
        id: 'Kenali setiap bagian tumbuhan berbunga serta cara kerja akar, batang, daun, bunga, dan biji!',
      },
      watchQuestions: [
        { en: 'How do roots keep a tall tree from blowing over in strong wind?', id: 'Bagaimana akar menjaga pohon tinggi tidak tumbang ditiup angin kencang?' },
        { en: 'What is the main job of the plant stem?', id: 'Apa tugas utama batang tumbuhan?' },
        { en: 'Why are flower petals often brightly colored and fragrant?', id: 'Mengapa mahkota bunga sering berwarna cerah dan harum?' },
      ],
    },
  ],
  fairTest: {
    investigationTitle: {
      en: 'Sunlight vs. Darkness Mung Bean Sprout Fair Test (Cambridge TWS)',
      id: 'Uji Adil Pertumbuhan Kecambah Kacang Hijau di Tempat Terang vs. Gelap',
    },
    question: {
      en: 'How does sunlight affect the leaf color, stem strength, and height of mung bean (kacang hijau) seedlings after germination?',
      id: 'Bagaimana cahaya matahari memengaruhi warna daun, kekokohan batang, dan tinggi kecambah kacang hijau setelah berkecambah?',
    },
    changeVar: {
      en: 'Light condition ONLY (Pot A on a bright sunny windowsill vs. Pot B inside a closed dark cupboard)',
      id: 'HANYA kondisi cahaya (Pot A di dekat jendela cerah vs. Pot B di dalam lemari gelap tertutup)',
    },
    measureVar: {
      en: 'Leaf color (green vs. pale yellow), stem thickness, and daily height (cm) recorded in a 7-day observation table',
      id: 'Warna daun (hijau vs. kuning pucat), ketebalan batang, dan tinggi harian (cm) dicatat di tabel pengamatan 7 hari',
    },
    keepSameVars: [
      { en: 'Same number (5) and batch of identical mung bean seeds', id: 'Jumlah (5) dan jenis biji kacang hijau yang sama persis' },
      { en: 'Same volume of water (20 mL) measured with a syringe every morning', id: 'Volume air penyiraman yang sama (20 mL) tiap pagi' },
      { en: 'Same pot size, cotton base, and room temperature', id: 'Ukuran pot, media kapas, dan suhu ruangan yang sama' },
    ],
    predictionPrompt: {
      en: 'I predict BOTH pots will germinate (because seeds only need water, warmth & oxygen!), then Pot A in sunlight will turn bright green and sturdy while Pot B turns tall, pale yellow, and weak!',
      id: 'Aku memprediksi KEDUA pot akan berkecambah (karena biji hanya butuh air, hangat & O₂!), lalu Pot A di tempat terang berdaun hijau kokoh sedangkan Pot B pucat kuning dan lemah!',
    },
    conclusion: {
      en: 'Germination does NOT require light, but healthy plant growth DOES! Sunlight is essential to form chlorophyll and produce food via photosynthesis.',
      id: 'Perkecambahan BELUM membutuhkan cahaya, tetapi pertumbuhan sehat WAJIB butuh cahaya matahari agar daun membentuk klorofil dan berfotosintesis!',
    },
  },
  vocab: [
    {
      termEn: 'Photosynthesis', termId: 'Fotosintesis', pronunciation: '/ˌfəʊ.təʊˈsɪn.θə.sɪs/',
      definition: { en: 'The process where green plants use sunlight, water, and CO₂ to make glucose food and release oxygen.', id: 'Proses tumbuhan hijau memakai cahaya matahari, air, dan CO₂ untuk membuat karbohidrat dan melepaskan oksigen.' },
      example: { en: 'Leaves carry out photosynthesis whenever light shines.', id: 'Daun melakukan fotosintesis saat ada cahaya.' },
      emoji: '🌿',
    },
    {
      termEn: 'Chlorophyll', termId: 'Klorofil', pronunciation: '/ˈklɒr.ə.fɪl/',
      definition: { en: 'The green pigment inside leaves that traps sunlight energy for photosynthesis.', id: 'Zat hijau daun yang menangkap energi cahaya matahari untuk fotosintesis.' },
      example: { en: 'Chlorophyll gives healthy leaves their bright green color.', id: 'Klorofil memberi warna hijau cerah pada daun yang sehat.' },
      emoji: '🍃',
    },
    {
      termEn: 'Stomata', termId: 'Stomata (Mulut Daun)', pronunciation: '/stəʊˈmɑː.tə/',
      definition: { en: 'Microscopic pores on leaves where gases (CO₂, O₂, water vapor) enter and exit.', id: 'Pori-pori mikroskopis pada daun tempat keluar-masuk gas CO₂, O₂, dan uap air.' },
      example: { en: 'Plants take in carbon dioxide through their stomata.', id: 'Tumbuhan menyerap karbon dioksida melalui stomata.' },
      emoji: '🔍',
    },
    {
      termEn: 'Taproot & Fibrous Root', termId: 'Akar Tunggang & Serabut', pronunciation: '/ˈtæp.ruːt / ˈfaɪ.brəs/',
      definition: { en: 'Taproot has one deep main root (mango, carrot); fibrous roots spread like a fine web (rice, corn).', id: 'Akar tunggang punya satu akar utama dalam (mangga, wortel); akar serabut menyebar halus (padi, jagung).' },
      example: { en: 'Mango trees anchor firmly with deep taproots.', id: 'Pohon mangga berdiri kokoh dengan akar tunggang yang dalam.' },
      emoji: '🥕',
    },
    {
      termEn: 'Xylem & Phloem', termId: 'Xilem & Floem', pronunciation: '/ˈzaɪ.ləm / ˈfləʊ.əm/',
      definition: { en: 'Transport tubes in stems: Xylem moves water UP from roots; Phloem delivers food from leaves everywhere.', id: 'Pembuluh angkut di batang: Xilem membawa air NAIK dari akar; Floem menyalurkan makanan dari daun ke seluruh tubuh.' },
      example: { en: 'Colored water rises through celery xylem tubes.', id: 'Air berwarna naik melalui pembuluh xilem pada seledri.' },
      emoji: '🎋',
    },
    {
      termEn: 'Stamen (Anther)', termId: 'Benang Sari (Kepala Sari)', pronunciation: '/ˈsteɪ.mən/',
      definition: { en: 'The male reproductive organ of a flower whose anther produces yellow pollen grains.', id: 'Alat kelamin jantan bunga yang kepala sarinya menghasilkan serbuk sari.' },
      example: { en: 'Pollen dusts off the stamen onto visiting bees.', id: 'Serbuk sari menempel dari benang sari ke tubuh lebah.' },
      emoji: '🌼',
    },
    {
      termEn: 'Pistil / Carpel', termId: 'Putik', pronunciation: '/ˈpɪs.tɪl/',
      definition: { en: 'The female organ at a flower’s center containing the sticky stigma, style, ovary, and ovules.', id: 'Alat kelamin betina di tengah bunga terdiri dari kepala putik, tangkai putik, bakal buah, dan bakal biji.' },
      example: { en: 'Pollen lands on the sticky top of the pistil.', id: 'Serbuk sari menempel pada kepala putik yang lengket.' },
      emoji: '🌺',
    },
    {
      termEn: 'Pollination', termId: 'Penyerbukan', pronunciation: '/ˌpɒl.ɪˈneɪ.ʃən/',
      definition: { en: 'The transfer of pollen from a male anther to a female stigma by insects, wind, water, or animals.', id: 'Perpindahan serbuk sari dari kepala sari ke kepala putik dengan bantuan serangga, angin, atau hewan.' },
      example: { en: 'Wind carries pollen across rice paddies for pollination.', id: 'Angin menerbangkan serbuk sari di sawah padi untuk penyerbukan.' },
      emoji: '🐝',
    },
    {
      termEn: 'Fertilisation', termId: 'Pembuahan', pronunciation: '/ˌfɜː.tɪ.laɪˈzeɪ.ʃən/',
      definition: { en: 'The joining of male pollen with a female egg inside the ovule so a seed and fruit can form.', id: 'Peleburan sel kelamin jantan (serbuk sari) dengan sel telur di bakal biji membentuk biji dan buah.' },
      example: { en: 'Fertilisation happens inside the ovary after pollination.', id: 'Pembuahan terjadi di dalam bakal buah setelah penyerbukan.' },
      emoji: '🍎',
    },
    {
      termEn: 'Seed Dispersal', termId: 'Penyebaran Biji', pronunciation: '/dɪˈspɜː.səl/',
      definition: { en: 'Spreading seeds away from the parent plant by wind, water, animals, or explosion to reduce competition.', id: 'Perpindahan biji menjauhi induk lewat angin, air, hewan, atau letupan agar tidak saling berebut nutrisi.' },
      example: { en: 'Floating coconuts use ocean waves for seed dispersal.', id: 'Kelapa menggunakan ombak laut untuk penyebaran biji.' },
      emoji: '🥥',
    },
    {
      termEn: 'Germination', termId: 'Perkecambahan', pronunciation: '/ˌdʒɜː.mɪˈneɪ.ʃən/',
      definition: { en: 'When a dormant seed sprouts its first root and shoot using water, warmth, and oxygen (no light needed yet!).', id: 'Saat biji bangun menumbuhkan akar dan tunas pertama dengan air, suhu hangat, dan oksigen.' },
      example: { en: 'Warm damp cotton triggers mung bean germination in 2 days.', id: 'Kapas basah dan hangat memicu perkecambahan kacang hijau dalam 2 hari.' },
      emoji: '🌱',
    },
    {
      termEn: 'Cotyledon', termId: 'Kotiledon (Keping Biji)', pronunciation: '/ˌkɒt.ɪˈliː.dən/',
      definition: { en: 'The stored food supply inside a seed that feeds the baby embryo before green leaves unfold.', id: 'Cadangan makanan di dalam biji yang memberi energi embrio sebelum daun hijau mekar.' },
      example: { en: 'A bean splits into two plump cotyledons.', id: 'Biji kacang merah terbelah menjadi dua keping kotiledon.' },
      emoji: '🌰',
    },
    {
      termEn: 'Spore', termId: 'Spora', pronunciation: '/spɔːr/',
      definition: { en: 'Tiny dust-like reproductive cells produced by non-flowering plants such as ferns and mosses.', id: 'Sel reproduksi super halus yang dihasilkan tumbuhan tidak berbunga seperti paku dan lumut.' },
      example: { en: 'Brown dots under fern leaves release millions of spores.', id: 'Bintik cokelat di balik daun pakis melepaskan jutaan spora.' },
      emoji: '🪴',
    },
    {
      termEn: 'Vegetative Reproduction', termId: 'Perkembangbiakan Vegetatif', pronunciation: '/ˈvedʒ.ɪ.tə.tɪv/',
      definition: { en: 'Growing identical new plants WITHOUT seeds using shoots, bulbs, rhizomes, cuttings (stek), or air-layering (cangkok).', id: 'Menghasilkan tumbuhan baru TANPA biji lewat tunas, umbi, rimpang, stek, atau mencangkok.' },
      example: { en: 'Ginger spreads via rhizomes and cassava grows from stem cuttings.', id: 'Jahe tumbuh dari rimpang dan singkong ditanam lewat stek batang.' },
      emoji: '🌾',
    },
  ],
  quiz: [
    {
      id: 'q-pl-1', chapterId: 'plants-photosynthesis', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which gas do green plants RELEASE into the atmosphere during daytime photosynthesis?', id: 'Gas apakah yang DILEPASKAN tumbuhan hijau ke udara saat fotosintesis siang hari?' },
      options: [
        { en: 'Oxygen (O₂)', id: 'Oksigen (O₂)' },
        { en: 'Carbon Monoxide', id: 'Karbon Monoksida' },
        { en: 'Helium', id: 'Helium' },
        { en: 'Smoke', id: 'Asap' },
      ],
      correctIndex: 0,
      explanation: { en: 'Plants absorb CO₂ and release fresh Oxygen (O₂) that humans and animals need to breathe!', id: 'Tumbuhan menyerap CO₂ dan melepaskan Oksigen (O₂) segar yang dibutuhkan manusia dan hewan!' },
    },
    {
      id: 'q-pl-2', chapterId: 'plants-photosynthesis', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Inside a plant stem, what is the specific job of the XYLEM vs. PHLOEM tubes?', id: 'Di dalam batang tumbuhan, apa tugas khusus pembuluh XILEM vs. FLOEM?' },
      options: [
        { en: 'Xylem pumps water & minerals UP from roots; Phloem delivers food from leaves everywhere.', id: 'Xilem mengangkut air & mineral NAIK dari akar; Floem menyalurkan hasil fotosintesis dari daun ke seluruh tubuh.' },
        { en: 'Xylem carries pollen; Phloem anchors roots.', id: 'Xilem membawa serbuk sari; Floem menopang akar.' },
        { en: 'Phloem pumps water UP; Xylem attracts bees.', id: 'Floem memompa air ke atas; Xilem menarik lebah.' },
        { en: 'Both tubes only exist inside flower petals.', id: 'Kedua pembuluh hanya ada di mahkota bunga.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Remember: Phloem starts with the "F" sound → carries FOOD; Xylem carries water & minerals upward!', id: 'Ingat cepat: Xilem mengangkut air & mineral naik ke daun; Floem menyalurkan makanan ke seluruh bagian tumbuhan!' },
    },
    {
      id: 'q-pl-3', chapterId: 'plants-photosynthesis', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which plant has PALMATE (menjari) leaf veins shaped like fingers on a hand?', id: 'Tumbuhan manakah yang memiliki bentuk tulang daun MENJARI seperti jari tangan?' },
      options: [
        { en: 'Papaya & Cassava (Pepaya & Singkong)', id: 'Pepaya & Singkong' },
        { en: 'Rice & Corn (Padi & Jagung)', id: 'Padi & Jagung' },
        { en: 'Betel leaf (Sirih)', id: 'Daun sirih' },
        { en: 'Mango & Guava (Mangga & Jambu)', id: 'Mangga & Jambu' },
      ],
      correctIndex: 0,
      explanation: { en: 'Papaya and cassava leaves spread out like 5+ fingers (menjari); rice/corn are parallel (sejajar), mango is pinnate (menyirip), and sirih is curved (melengkung)!', id: 'Pepaya dan singkong bertulang daun menjari; padi/jagung sejajar; mangga menyirip; daun sirih melengkung!' },
    },
    {
      id: 'q-pl-4', chapterId: 'plants-photosynthesis', type: 'concept', difficulty: 'Scientist',
      question: { en: 'In a complete flower, what happens during POLLINATION vs. FERTILISATION?', id: 'Pada bunga sempurna, apa perbedaan PENYERBUKAN dan PEMBUAHAN?' },
      options: [
        { en: 'Pollination delivers pollen from anther to stigma; Fertilisation happens later when pollen joins the ovule inside the ovary.', id: 'Penyerbukan adalah jatuhnya serbuk sari ke kepala putik; Pembuahan adalah peleburan sel sari dengan sel telur di bakal biji.' },
        { en: 'Fertilisation happens before pollination.', id: 'Pembuahan terjadi lebih dulu sebelum penyerbukan.' },
        { en: 'They are two names for leaf photosynthesis.', id: 'Keduanya nama lain untuk fotosintesis daun.' },
        { en: 'Pollination only happens in ferns and mosses.', id: 'Penyerbukan hanya terjadi pada paku dan lumut.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge key concept: Pollination is pollen landing on the stigma; Fertilisation is the fusion of male and female cells inside the ovule!', id: 'Konsep kunci Cambridge: Penyerbukan adalah sampainya serbuk sari di putik, baru dilanjutkan Pembuahan di dalam bakal biji!' },
    },
    {
      id: 'q-pl-5', chapterId: 'plants-photosynthesis', type: 'application', difficulty: 'Scientist',
      question: { en: 'A wild grass plant has tiny green flowers with NO scent, NO nectar, dangling anthers, and feathery stigmas. How is it pollinated?', id: 'Rumput liar berbunga hijau kecil tanpa bau, tanpa nektar, benang sari menjulur, dan putik berbulu. Bagaimana penyerbukannya?' },
      options: [
        { en: 'By the Wind (Anemogami)', id: 'Oleh Angin (Anemogami)' },
        { en: 'By Butterflies', id: 'Oleh Kupu-kupu' },
        { en: 'By Honeybees', id: 'Oleh Lebah Madu' },
        { en: 'By Ocean Waves', id: 'Oleh Ombak Laut' },
      ],
      correctIndex: 0,
      explanation: { en: 'Wind-pollinated flowers don’t waste energy on bright petals or nectar — instead they dangle anthers and use feathery net-like stigmas!', id: 'Bunga yang dibantu angin tidak butuh mahkota cerah/nektar — kepala sari menjulur dan kepala putik berbulu menangkap serbuk terbang!' },
    },
    {
      id: 'q-pl-6', chapterId: 'plants-photosynthesis', type: 'application', difficulty: 'Scientist',
      question: { en: 'Why does a coconut have a thick fibrous hollow husk?', id: 'Mengapa buah kelapa memiliki sabut tebal yang berongga udara?' },
      options: [
        { en: 'So it floats on ocean waves for water seed dispersal (Hidrokori).', id: 'Agar mengapung di ombak laut untuk penyebaran biji lewat air (Hidrokori).' },
        { en: 'So butterflies can carry it into the clouds.', id: 'Agar kupu-kupu bisa membawanya terbang.' },
        { en: 'To attract magnets.', id: 'Untuk menarik magnet.' },
        { en: 'Because coconuts grow underground.', id: 'Karena kelapa tumbuh di bawah tanah.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Air pockets inside the waterproof fibrous husk give coconuts buoyancy to float across seas to new beaches!', id: 'Rongga udara di sabut membuat kelapa mengapung melintasi laut menuju pantai baru!' },
    },
    {
      id: 'q-pl-7', chapterId: 'plants-photosynthesis', type: 'concept', difficulty: 'Explorer',
      question: { en: 'After fertilisation in a mango blossom, which flower part swells into the sweet fleshy mango FRUIT?', id: 'Setelah pembuahan pada bunga mangga, bagian bunga manakah yang membesar menjadi daging BUAH mangga?' },
      options: [
        { en: 'The Ovary (Bakal buah)', id: 'Bakal buah (Ovary)' },
        { en: 'The Sepals (Kelopak)', id: 'Kelopak bunga (Sepals)' },
        { en: 'The Anther (Kepala sari)', id: 'Kepala sari (Anther)' },
        { en: 'The Pedicel (Tangkai)', id: 'Tangkai bunga (Pedicel)' },
      ],
      correctIndex: 0,
      explanation: { en: 'The ovary wall develops into the fruit while the fertilized ovule inside becomes the seed!', id: 'Bakal buah (ovary) berkembang menjadi buah, sedangkan bakal biji (ovule) di dalamnya menjadi biji!' },
    },
    {
      id: 'q-pl-8', chapterId: 'plants-photosynthesis', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'A mung bean seed needs THREE conditions to start germinating underground. Which one is NOT needed until green leaves appear?', id: 'Biji kacang hijau butuh TIGA kondisi untuk mulai berkecambah. Manakah yang BELUM dibutuhkan sampai daun hijau muncul?' },
      options: [
        { en: 'Sunlight (seeds use stored cotyledon food first!)', id: 'Cahaya matahari (biji memakai cadangan makanan di kotiledon dulu!)' },
        { en: 'Water', id: 'Air' },
        { en: 'Warmth (suitable temperature)', id: 'Suhu hangat yang sesuai' },
        { en: 'Air (Oxygen)', id: 'Udara (Oksigen)' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge 5Bp.04: Seeds germinate in dark soil using water, warmth, and oxygen — sunlight is only required once green leaves open for photosynthesis!', id: 'Cambridge 5Bp.04: Biji berkecambah di tanah gelap dengan air, hangat & oksigen — cahaya baru dibutuhkan SETELAH daun hijau muncul!' },
    },
    {
      id: 'q-pl-9', chapterId: 'plants-photosynthesis', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Why must seeds disperse far away from their parent tree?', id: 'Mengapa biji perlu tersebar menjauhi pohon induknya?' },
      options: [
        { en: 'To reduce competition for sunlight, water, space, and soil minerals.', id: 'Mengurangi persaingan memperebutkan cahaya matahari, air, ruang, dan zat hara.' },
        { en: 'So seeds never receive rain.', id: 'Agar biji tidak terkena hujan.' },
        { en: 'Because parent trees eat their own seeds.', id: 'Karena induk pohon memakan bijinya.' },
        { en: 'To avoid oxygen.', id: 'Agar terhindar dari oksigen.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Spreading out gives young seedlings open space, sunlight, and minerals to grow strong!', id: 'Tersebar jauh memberi ruang terbuka, cahaya, dan mineral cukup bagi tunas baru!' },
    },
    {
      id: 'q-pl-10', chapterId: 'plants-photosynthesis', type: 'concept', difficulty: 'Scientist',
      question: { en: 'How do non-flowering plants like ferns (pakis) and mosses (lumut) reproduce?', id: 'Bagaimana tumbuhan tidak berbunga seperti tumbuhan paku (pakis) dan lumut berkembang biak?' },
      options: [
        { en: 'By releasing tiny dust-like SPORES instead of seeds.', id: 'Dengan melepaskan SPORA halus (bukan biji).' },
        { en: 'By producing giant sweet mangoes.', id: 'Dengan menghasilkan buah mangga besar.' },
        { en: 'Only by human cangkok (air-layering).', id: 'Hanya lewat cangkok manusia.' },
        { en: 'They never reproduce.', id: 'Mereka tidak berkembang biak.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge 5Bp.01: Not all plants produce flowers — ferns and mosses reproduce with microscopic spores!', id: 'Cambridge 5Bp.01: Tidak semua tumbuhan berbunga — paku dan lumut memakai spora!' },
    },
    {
      id: 'q-pl-11', chapterId: 'plants-photosynthesis', type: 'application', difficulty: 'Explorer',
      question: { en: 'Ginger (jahe), turmeric (kunyit), and galangal (lengkuas) reproduce naturally using which vegetative structure?', id: 'Jahe, kunyit, dan lengkuas berkembang biak secara vegetatif alami menggunakan?' },
      options: [
        { en: 'Rhizomes / Underground stems (Rimpang / Akar tinggal)', id: 'Rimpang / Akar tinggal (Rizoma)' },
        { en: 'Leaf-edge adventitious shoots (Tunas adventif)', id: 'Tunas adventif tepi daun' },
        { en: 'Floating coconuts', id: 'Buah mengapung' },
        { en: 'Wind-dispersed cones', id: 'Runjung pinus' },
      ],
      correctIndex: 0,
      explanation: { en: 'Indonesian jamu spices (jahe, kunyit, lengkuas, kencur) grow horizontally underground as jointed rhizomes (rimpang)!', id: 'Rempah jahe, kunyit, lengkuas, dan kencur berkembang biak dengan batang bawah tanah yang disebut rimpang (rizoma)!' },
    },
    {
      id: 'q-pl-12', chapterId: 'plants-photosynthesis', type: 'application', difficulty: 'Scientist',
      question: { en: 'What is ONE drawback (weakness) of growing a mango tree by Cangkok (air-layering) compared to planting a seed?', id: 'Apa SATU kelemahan menanam pohon mangga hasil CANGKOK dibanding menanam dari biji?' },
      options: [
        { en: 'Its roots are fibrous and shallower, so it can topple more easily in strong wind.', id: 'Perakarannya serabut dan lebih dangkal sehingga lebih mudah tumbang saat angin kencang.' },
        { en: 'Its fruit tastes sour even if the parent tree is sweet.', id: 'Buahnya berubah masam meski induknya manis.' },
        { en: 'It takes 30 years longer to produce fruit.', id: 'Membutuhkan waktu 30 tahun lebih lama untuk berbuah.' },
        { en: 'It cannot perform photosynthesis.', id: 'Tidak bisa melakukan fotosintesis.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cangkok produces fast, identical sweet fruit, but lacks the deep anchor of a seed-grown taproot!', id: 'Cangkok memang cepat berbuah dan persis induk, tetapi akarnya serabut (bukan tunggang) sehingga kurang kokoh menahan angin kencang!' },
    },
    {
      id: 'q-pl-13', chapterId: 'plants-photosynthesis', type: 'cambridge-enquiry', difficulty: 'Scientist',
      question: { en: 'A class puts Plant X on a sunny desk and Plant Y in a dark closet (both watered equally). After 10 days, Plant Y turns pale yellow. Why?', id: 'Kelas 4 menaruh Tanaman X di tempat terang dan Tanaman Y di lemari gelap (disiram sama). Setelah 10 hari Tanaman Y pucat kuning. Mengapa?' },
      options: [
        { en: 'Without sunlight, Plant Y cannot make chlorophyll or food via photosynthesis.', id: 'Tanpa cahaya matahari, Tanaman Y tak bisa membentuk klorofil dan berfotosintesis.' },
        { en: 'Plant Y received too much oxygen.', id: 'Tanaman Y kelebihan oksigen.' },
        { en: 'Closets remove gravity from roots.', id: 'Lemari menghilangkan gravitasi.' },
        { en: 'Water turns leaves yellow in the dark.', id: 'Air mengubah daun jadi kuning.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Sunlight is essential for chlorophyll production and healthy leaf photosynthesis!', id: 'Cahaya matahari mutlak dibutuhkan untuk pembentukan klorofil dan fotosintesis!' },
    },
    {
      id: 'q-pl-14', chapterId: 'plants-photosynthesis', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'Rina wants to test whether warm water helps beans germinate faster than cold water. To keep it a FAIR TEST, what must she change ONLY?', id: 'Rina ingin menguji apakah suhu hangat mempercepat perkecambahan kacang dibanding suhu dingin. Agar UJI ADIL, apa SATU hal yang boleh ia ubah?' },
      options: [
        { en: 'Only the temperature — keeping seed type, seed count, pot size, and water volume identical!', id: 'Hanya suhu — sedangkan jenis biji, jumlah biji, ukuran pot, dan volume air harus sama persis!' },
        { en: 'Change both temperature AND use mango seeds in one pot and rice in the other.', id: 'Ubah suhu sekaligus pakai biji mangga di pot A dan padi di pot B.' },
        { en: 'Pour 100 mL water in the warm pot and 0 mL in the cold pot.', id: 'Tuang 100 mL air di pot hangat dan 0 mL di pot dingin.' },
        { en: 'Change every variable at once.', id: 'Ubah semua variabel sekaligus.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Golden Rule of Cambridge Fair Testing: change ONLY the independent variable (temperature) and control all other variables!', id: 'Aturan Emas Uji Adil Cambridge: ubah HANYA variabel bebas (suhu) dan jaga semua variabel lain tetap sama!' },
    },
    {
      id: 'q-pl-15', chapterId: 'plants-photosynthesis', type: 'concept', difficulty: 'Master',
      question: { en: 'Which statement about Photosynthesis and Plant Respiration is 100% TRUE?', id: 'Pernyataan manakah tentang Fotosintesis dan Respirasi (Pernapasan) tumbuhan yang 100% BENAR?' },
      options: [
        { en: 'Plants photosynthesize when there is light, AND respire (breathe) 24 hours a day—both day and night!', id: 'Tumbuhan berfotosintesis saat ada cahaya, DAN tetap berespirasi (bernapas) selama 24 jam siang maupun malam!' },
        { en: 'Plants only respire in sunlight and stop breathing at night.', id: 'Tumbuhan hanya bernapas saat ada matahari dan berhenti di malam hari.' },
        { en: 'Plants never need oxygen for respiration.', id: 'Tumbuhan tidak pernah membutuhkan oksigen.' },
        { en: 'Photosynthesis happens in the dark underground.', id: 'Fotosintesis berlangsung di bawah tanah yang gelap.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Every living plant cell respires 24/7 to turn glucose into usable growth energy, while photosynthesis runs whenever light strikes chlorophyll!', id: 'Sel tumbuhan terus bernapas (respirasi) 24 jam agar hidup & tumbuh, sedangkan fotosintesis bekerja saat ada cahaya!' },
    },
  ],
  trueFalse: [
    { id: 'tf-pl-1', statement: { en: 'Plants absorb Oxygen and release Carbon Dioxide during bright daytime photosynthesis.', id: 'Tumbuhan menyerap Oksigen dan melepaskan Karbon Dioksida saat fotosintesis siang hari.' }, isTrue: false, explanation: { en: 'FALSE! During photosynthesis plants take IN Carbon Dioxide (CO₂) and release OXYGEN (O₂)!', id: 'SALAH! Saat fotosintesis tumbuhan menyerap Karbon Dioksida (CO₂) dan melepaskan OKSIGEN (O₂)!' } },
    { id: 'tf-pl-2', statement: { en: 'Xylem tubes transport water upward from roots, while Phloem delivers food made in leaves.', id: 'Pembuluh xilem mengangkut air naik dari akar, sedangkan floem menyalurkan makanan dari daun.' }, isTrue: true, explanation: { en: 'TRUE! Xylem carries water & minerals upward; Phloem carries glucose food to all plant organs!', id: 'BENAR! Xilem mengangkut air & mineral ke daun, lalu floem membagikan makanan ke seluruh tubuh!' } },
    { id: 'tf-pl-3', statement: { en: 'Plants eat soil through their roots as their main food source.', id: 'Tumbuhan memakan tanah lewat akar sebagai makanan utamanya.' }, isTrue: false, explanation: { en: 'FALSE! Roots absorb water & trace minerals; plants manufacture their own food inside leaves via photosynthesis!', id: 'SALAH! Akar menyerap air & mineral; makanan sejati tumbuhan dibuat sendiri di daun lewat fotosintesis!' } },
    { id: 'tf-pl-4', statement: { en: 'Rice (padi) and corn (jagung) have fibrous roots and parallel leaf veins.', id: 'Padi dan jagung memiliki akar serabut dan tulang daun sejajar.' }, isTrue: true, explanation: { en: 'TRUE! Both are monocot plants with fibrous roots (akar serabut) and parallel veins (sejajar)!', id: 'BENAR! Keduanya tumbuhan monokotil berakar serabut dan bertulang daun sejajar!' } },
    { id: 'tf-pl-5', statement: { en: 'After fertilisation, the flower’s OVARY grows into the fruit and OVULES become seeds.', id: 'Setelah pembuahan, bakal buah (ovary) berkembang menjadi buah dan bakal biji (ovule) menjadi biji.' }, isTrue: true, explanation: { en: 'TRUE! That is how blossoms turn into mangoes, apples, and tomatoes!', id: 'BENAR! Begitulah bunga berubah menjadi buah mangga, apel, dan tomat!' } },
    { id: 'tf-pl-6', statement: { en: 'A bean seed MUST have bright sunlight before it can start germinating.', id: 'Biji kacang WAJIB mendapat sinar matahari terik sebelum bisa mulai berkecambah.' }, isTrue: false, explanation: { en: 'FALSE! Seeds only need Water, Warmth, and Oxygen to germinate — sunlight is needed once green leaves sprout!', id: 'SALAH! Biji hanya butuh Air, Hangat & Oksigen untuk berkecambah — cahaya baru dibutuhkan saat daun hijau muncul!' } },
    { id: 'tf-pl-7', statement: { en: 'Ferns (pakis) and mosses (lumut) reproduce using tiny spores instead of flowers.', id: 'Tumbuhan paku (pakis) dan lumut berkembang biak menggunakan spora, bukan bunga.' }, isTrue: true, explanation: { en: 'TRUE! They are classic non-flowering plants (Cambridge 5Bp.01)!', id: 'BENAR! Keduanya tumbuhan tidak berbunga yang melepaskan spora!' } },
    { id: 'tf-pl-8', statement: { en: 'Wind-pollinated flowers usually have giant bright colorful petals and lots of sweet nectar.', id: 'Bunga yang penyerbukannya dibantu angin biasanya punya mahkota besar mencolok dan banyak nektar manis.' }, isTrue: false, explanation: { en: 'FALSE! Bright petals & nectar attract INSECTS. Wind-pollinated flowers (rice, grass) are tiny, dull, and produce clouds of light pollen!', id: 'SALAH! Mahkota cerah & nektar untuk memikat SERANGGA. Bunga penyerbukan angin kecil, tidak mencolok, dan serbuk sarinya ringan!' } },
    { id: 'tf-pl-9', statement: { en: 'Cocor bebek grows baby plants along the edges of its leaves (adventitious shoots).', id: 'Tanaman cocor bebek menumbuhkan tunas anakan di tepi daunnya (tunas adventif).' }, isTrue: true, explanation: { en: 'TRUE! Leaf-edge adventitious shoots are a famous example of natural vegetative reproduction!', id: 'BENAR! Tunas adventif daun cocor bebek adalah contoh populer vegetatif alami!' } },
    { id: 'tf-pl-10', statement: { en: 'Dandelion seeds have fluffy parachutes for dispersal by ocean waves.', id: 'Biji dandelion memiliki bulu parasut halus agar disebarkan oleh ombak laut.' }, isTrue: false, explanation: { en: 'FALSE! Fluffy parachutes are adapted for WIND dispersal (anemokori)!', id: 'SALAH! Bulu parasut ringan dirancang untuk penyebaran lewat ANGIN (anemokori)!' } },
  ],
  matchPairs: [
    { id: 'm-pl-1', left: { en: 'Taproot (Akar Tunggang)', id: 'Akar Tunggang' }, right: { en: 'One deep strong main root (mango, carrot)', id: '1 akar utama kuat & dalam (mangga, wortel)' } },
    { id: 'm-pl-2', left: { en: 'Xylem & Phloem', id: 'Xilem & Floem' }, right: { en: 'Tubes moving water UP & food everywhere', id: 'Pembuluh angkut air NAIK & makanan ke seluruh tubuh' } },
    { id: 'm-pl-3', left: { en: 'Stomata (Mulut Daun)', id: 'Stomata' }, right: { en: 'Tiny leaf pores exchanging CO₂ and O₂', id: 'Pori kecil daun tempat keluar-masuk CO₂ & O₂' } },
    { id: 'm-pl-4', left: { en: 'Anther → Stigma', id: 'Kepala Sari → Kepala Putik' }, right: { en: 'Pollination step (before fertilisation)', id: 'Proses Penyerbukan (sebelum pembuahan)' } },
    { id: 'm-pl-5', left: { en: 'Ovary & Ovules', id: 'Bakal Buah & Bakal Biji' }, right: { en: 'Develop into Fruit & Seeds after fertilisation', id: 'Berkembang menjadi Buah & Biji usai pembuahan' } },
    { id: 'm-pl-6', left: { en: 'Water + Warmth + O₂', id: 'Air + Suhu Hangat + O₂' }, right: { en: '3 conditions needed for Seed Germination', id: '3 syarat utama Perkecambahan Biji' } },
    { id: 'm-pl-7', left: { en: 'Ferns & Mosses (Spores)', id: 'Pakis & Lumut (Spora)' }, right: { en: 'Non-flowering plants reproducing via spores', id: 'Tumbuhan tak berbunga berkembang biak dengan spora' } },
    { id: 'm-pl-8', left: { en: 'Cangkok & Rhizome', id: 'Cangkok & Rimpang' }, right: { en: 'Vegetative growth without planting seeds', id: 'Perkembangbiakan vegetatif tanpa biji' } },
  ],
};
