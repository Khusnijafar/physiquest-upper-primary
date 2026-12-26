import { Chapter } from '../types/curriculum';

// Standardized to Kurikulum Merdeka IPAS Kelas 4 (Fase B) Bab 6 & 7 (Indonesiaku Kaya Budaya & Bagaimana Mendapatkan Semua Keperluan Kita?)
// × Cambridge Primary Global Perspectives (Stage 4–5: Cultural Identity, Sustainability, Smart Choices, Economic Interdependence & Financial Literacy)
export const CHAPTER_4_CULTURE_ECONOMY: Chapter = {
  id: 'culture-economy',
  number: 4,
  grade: 4,
  strand: 'social',
  slug: 'culture-economy-needs',
  title: {
    en: 'Cultural Diversity, Needs & Economy',
    id: 'Keragaman Budaya, Kebutuhan & Ekonomi',
  },
  subtitle: {
    en: 'Explore 3D Nusantara heritage houses, local wisdom, Needs vs. Wants priority scales, Barter → Rupiah → QRIS, and village-to-city supply chains!',
    id: 'Jelajahi arsitektur 3D rumah adat Nusantara, kearifan lokal, skala prioritas kebutuhan, Barter → Rupiah → QRIS, dan rantai ekonomi desa-kota!',
  },
  gradeTag: {
    en: 'Grade 4 • IPAS Social Studies × Cambridge Global Perspectives (Stage 4–5)',
    id: 'Kelas 4 SD • IPAS Bab 6–7 (Fase B) × Cambridge Global Perspectives',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 4 Bab 6 (Topik A–C: Rich Indonesian Culture) & Bab 7 (Topik A–C: Needs, Money & Trade)',
    id: 'Kurikulum Merdeka IPAS Kelas 4 Bab 6 (Topik A–C: Indonesiaku Kaya Budaya) & Bab 7 (Topik A–C: Kebutuhan, Uang & Jual Beli)',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Global Perspectives: Cultural Heritage, Environmental Adaptation, Needs vs. Wants, Supply Chains & Financial Literacy',
    id: 'Cambridge Global Perspectives: Warisan Budaya, Adaptasi Lingkungan, Kebutuhan vs. Keinginan, Rantai Ekonomi & Literasi Keuangan',
  },
  image: '/images/ch-culture.jpg',
  themeColor: '#D95B24',
  accentBg: 'from-[#EE7B24] to-[#B84710]',
  badgeBg: 'bg-[#FFF0DB] text-[#B84710] border-[#EE7B24]',
  emoji: '🎭',
  learningGoals: [
    {
      en: 'Analyze how Indonesia’s diverse traditional houses, dances, arts, and UNESCO heritage reflect nature and unite under Bhinneka Tunggal Ika (Merdeka Bab 6 Topik B).',
      id: 'Menganalisis bagaimana keragaman rumah adat, tarian, seni, dan warisan UNESCO mencerminkan alam Nusantara dalam semangat Bhinneka Tunggal Ika (Merdeka Bab 6 Topik B).',
    },
    {
      en: 'Evaluate Indonesian local wisdom (Subak, Sasi, Lubuk Larangan, Gotong Royong) and practical ways students preserve cultural heritage (Merdeka Bab 6 Topik A & C).',
      id: 'Mengevaluasi kearifan lokal Indonesia (Subak, Sasi, Lubuk Larangan, Gotong Royong) serta cara nyata siswa melestarikan budaya (Merdeka Bab 6 Topik A & C).',
    },
    {
      en: 'Classify Primary, Secondary, and Tertiary needs and build a Priority Scale (Urgent vs. Important) considering age, climate, and profession (Merdeka Bab 7 Topik A).',
      id: 'Mengelompokkan Kebutuhan Primer, Sekunder, dan Tersier serta menyusun Skala Prioritas berdasarkan urgensi, usia, iklim, dan profesi (Merdeka Bab 7 Topik A).',
    },
    {
      en: 'Trace the evolution from Barter → Commodity Money → Coins/Rupiah (3D authenticity check) → Digital QRIS, and map Production–Distribution–Consumption chains (Merdeka Bab 7 Topik B–C).',
      id: 'Melacak perkembangan Barter → Uang Barang → Rupiah (cek keaslian 3D) → QRIS digital, serta memetakan rantai Produksi–Distribusi–Konsumsi & literasi keuangan anak (Merdeka Bab 7 Topik B–C).',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1: BHINNEKA TUNGGAL IKA & 3D TRADITIONAL HOUSES CUTAWAY
    // =========================================================================
    {
      id: 'ce-1',
      title: {
        en: '1. Bhinneka Tunggal Ika & Smart Nusantara Architecture',
        id: '1. Bhinneka Tunggal Ika & Arsitektur Cerdas Rumah Adat',
      },
      badge: { en: 'Lesson 1 • Cultural Heritage', id: 'Pelajaran 1 • Kekayaan Budaya' },
      standardTag: {
        en: 'Merdeka IPAS Kls 4 Bab 6 Topik B • Cambridge GP: Cultural Identity',
        id: 'Merdeka IPAS Kls 4 Bab 6 Topik B • Cambridge GP: Identitas Budaya',
      },
      diagramId: 'culture-houses-3d',
      body: {
        en: 'Indonesia spans over 17,000 islands, 1,300+ ethnic groups (suku bangsa), and 700+ regional languages — all united by our national motto "Bhinneka Tunggal Ika" (Unity in Diversity, from Empu Tantular’s Sutasoma book). Look closely at Indonesian traditional houses: they are not just beautiful art — they are brilliant climate engineering! In hot, rainy Sumatra and Kalimantan, tall wooden stilts (rumah panggung) cool the floor with breezy air and protect families from floods. High in Papua’s cold mountains, round thatched Honai huts trap cozy hearth warmth inside!',
        id: 'Indonesia membentang di 17.000+ pulau, 1.300+ suku bangsa, dan 700+ bahasa daerah — semuanya dipersatukan semboyan "Bhinneka Tunggal Ika" (Berbeda-beda tetapi tetap satu jua, dari Kitab Sutasoma karya Empu Tantular). Perhatikan rumah adat Nusantara: bukan sekadar indah, tetapi juga rekayasa iklim yang cerdas! Di Sumatera dan Kalimantan yang panas-lembap, rumah panggung berkolong mengalirkan angin sejuk sekaligus aman dari banjir. Di pegunungan dingin Papua, Rumah Honai berkubah jerami tebal menjaga kehangatan perapian tetap terperangkap di dalam!',
      },
      keyPoints: [
        {
          emoji: '🏠',
          label: { en: 'Rumah Gadang (West Sumatra)', id: 'Rumah Gadang (Sumatera Barat)' },
          detail: {
            en: 'Multi-peaked buffalo-horn "gonjong" roof sheds heavy monsoon rain rapidly; raised stilts joined with wooden pegs cool the hall and flex safely during earthquakes.',
            id: 'Atap "gonjong" melengkung mengalirkan hujan deras dengan cepat; tiang panggung bersambung pasak kayu mendinginkan ruangan dan lentur tahan gempa.',
          },
        },
        {
          emoji: '🏕️',
          label: { en: 'Rumah Honai (Papua Highlands)', id: 'Rumah Honai (Pegunungan Papua)' },
          detail: {
            en: 'Compact circular timber walls + thick straw dome + central indoor hearth retain cozy heat during chilly 15°C mountain nights.',
            id: 'Dinding kayu melingkar tanpa jendela besar + atap jerami tebal + tungku tengah menjaga ruangan tetap hangat di malam dingin pegunungan.',
          },
        },
        {
          emoji: '🌍',
          label: { en: 'UNESCO World Heritage', id: 'Warisan Budaya Dunia UNESCO' },
          detail: {
            en: 'Indonesia’s global treasures include Batik, Wayang Kulit, Angklung, Tari Saman, Subak Bali, Kapal Pinisi, Pencak Silat, Gamelan, and Jamu!',
            id: 'Warisan Takbenda UNESCO dari Indonesia meliputi Batik, Wayang Kulit, Angklung, Tari Saman, Subak Bali, Kapal Pinisi, Pencak Silat, Gamelan, dan Jamu!',
          },
        },
      ],
      comparisonTable: {
        title: { en: '5 Iconic Nusantara Traditional Houses & Climate Science', id: '5 Rumah Adat Nusantara & Kecerdasan Adaptasi Alam' },
        headers: [
          { en: 'Traditional House', id: 'Rumah Adat' },
          { en: 'Province / Ethnic Group', id: 'Daerah / Suku' },
          { en: 'Smart Adaptation to Nature', id: 'Adaptasi Cerdas terhadap Alam' },
        ],
        rows: [
          [
            { en: 'Rumah Gadang', id: 'Rumah Gadang' },
            { en: 'West Sumatra (Minangkabau)', id: 'Sumatera Barat (Minangkabau)' },
            { en: 'Steep curved gonjong roof sheds rain; wooden stilts cool & survive quakes', id: 'Atap gonjong curam mengalirkan hujan; panggung kayu sejuk & tahan gempa' },
          ],
          [
            { en: 'Rumah Honai', id: 'Rumah Honai' },
            { en: 'Highland Papua (Dani)', id: 'Pegunungan Papua (Dani)' },
            { en: 'Compact dome & straw roof trap cozy fireplace heat against cold wind', id: 'Kubah mungil & atap jerami mengunci panas tungku melawan angin dingin' },
          ],
          [
            { en: 'Rumah Joglo', id: 'Rumah Joglo' },
            { en: 'Central Java & DIY (Javanese)', id: 'Jawa Tengah & DIY (Jawa)' },
            { en: 'High pyramid roof + open pendopo porch lets tropical breeze circulate freely', id: 'Atap limas tinggi + pendopo terbuka melancarkan sirkulasi angin tropis' },
          ],
          [
            { en: 'Rumah Tongkonan', id: 'Rumah Tongkonan' },
            { en: 'South Sulawesi (Toraja)', id: 'Sulawesi Selatan (Toraja)' },
            { en: 'Boat-shaped overhanging bamboo roof shades wooden walls from sun & storms', id: 'Atap lengkung perahu menjorok melindungi dinding kayu dari terik & badai' },
          ],
          [
            { en: 'Rumah Betang', id: 'Rumah Betang' },
            { en: 'Kalimantan (Dayak)', id: 'Kalimantan (Dayak)' },
            { en: 'Long high stilt house (3–5 m up) protects extended clans from river floods', id: 'Rumah panjang bertiang tinggi (3–5 m) melindungi keluarga besar dari banjir sungai' },
          ],
        ],
      },
      realWorldExample: {
        en: 'Modern green architects study Rumah Joglo and Rumah Gadang to build naturally cool buildings that need less air conditioning!',
        id: 'Arsitek ramah lingkungan modern mempelajari Rumah Joglo dan Rumah Gadang untuk merancang bangunan sejuk alami yang hemat listrik AC!',
      },
      misconceptionAlert: {
        myth: {
          en: '"Traditional culture means outdated or unscientific!"',
          id: '"Budaya tradisional itu kuno dan ketinggalan zaman!"',
        },
        truth: {
          en: 'Ancient Indonesian houses, Subak irrigation, and herbal Jamu use timeless ecological engineering still studied worldwide!',
          id: 'Rumah adat, irigasi Subak, dan Jamu Nusantara memakai sains ekologi cerdas yang masih dipelajari ilmuwan dunia!',
        },
      },
      funFact: {
        en: 'Rumah Gadang beams are joined with wooden pegs (pasak) instead of iron nails so the whole structure flexes safely during earthquakes!',
        id: 'Balok kayu Rumah Gadang disambung memakai pasak kayu tanpa paku besi sehingga struktur rumah bisa bergoyang lentur dan aman saat gempa!',
      },
      quickCheck: {
        question: {
          en: 'Why does Papua’s Rumah Honai have a round dome straw roof and almost no large windows?',
          id: 'Mengapa Rumah Honai di Papua berbentuk kubah beratap jerami tebal dan hampir tanpa jendela besar?',
        },
        options: [
          { en: 'To trap cozy warmth inside against cold mountain highland winds.', id: 'Untuk menahan kehangatan di dalam ruangan agar tahan terhadap dinginnya pegunungan.' },
          { en: 'Because Papua has zero wood or trees.', id: 'Karena di Papua tidak ada kayu atau pohon.' },
          { en: 'To make it float on ocean waves.', id: 'Supaya bisa mengapung di ombak laut.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Correct! Honai’s dome shape resists mountain gusts and traps warm air from the indoor hearth!',
          id: 'Tepat! Bentuk kubah Honai menahan hembusan angin gunung dan mengunci udara hangat dari perapian!',
        },
      },
    },

    // =========================================================================
    // LESSON 2: LOCAL WISDOM (KEARIFAN LOKAL) & PRESERVING CULTURE
    // =========================================================================
    {
      id: 'ce-2',
      title: {
        en: '2. Local Wisdom (Kearifan Lokal) & Keeping Heritage Alive',
        id: '2. Kearifan Lokal Nusantara & Cara Melestarikan Budaya',
      },
      badge: { en: 'Lesson 2 • Sustainability', id: 'Pelajaran 2 • Kearifan Lokal' },
      standardTag: {
        en: 'Merdeka IPAS Kls 4 Bab 6 Topik A & C • Cambridge GP: Sustainability',
        id: 'Merdeka IPAS Kls 4 Bab 6 Topik A & C • Cambridge GP: Keberlanjutan',
      },
      body: {
        en: 'LOCAL WISDOM (Kearifan Lokal) is community knowledge, rules, and habits passed down across generations so humans live peacefully with nature and neighbors. From Bali’s Subak water canals to Maluku’s Sasi ocean-rest tradition, Indonesian local wisdom protects rivers, forests, and fish populations long before modern laws existed! Meanwhile, cultural mixing (Akulturasi) enriched Indonesia with delicious dishes like Soto, Bakso, and Batik Pesisir. Every Upper Primary student is a guardian of this living treasure!',
        id: 'KEARIFAN LOKAL adalah nilai, aturan adat, dan kebiasaan turun-temurun agar masyarakat hidup rukun bersama alam dan sesama. Dari saluran air Subak di Bali hingga tradisi Sasi laut di Maluku, kearifan lokal Nusantara telah menjaga sungai, hutan, dan populasi ikan jauh sebelum hukum modern ada! Sementara percampuran budaya (Akulturasi) memperkaya kuliner seperti Soto, Bakso, dan Batik Pesisir. Setiap siswa SD adalah penjaga warisan berharga ini!',
      },
      comparisonTable: {
        title: { en: 'Indonesian Local Wisdom Protecting Nature & Harmony', id: 'Kearifan Lokal Nusantara Penjaga Alam & Kerukunan' },
        headers: [
          { en: 'Local Wisdom', id: 'Kearifan Lokal' },
          { en: 'Region', id: 'Asal Daerah' },
          { en: 'How It Protects Nature / Community', id: 'Manfaat bagi Alam & Masyarakat' },
        ],
        rows: [
          [
            { en: 'Subak Irrigation', id: 'Sistem Irigasi Subak' },
            { en: 'Bali', id: 'Bali' },
            { en: 'Fairly shares mountain spring water among terraced rice farms (Tri Hita Karana)', id: 'Membagi air irigasi sawah terasering secara adil dan gotong royong (Tri Hita Karana)' },
          ],
          [
            { en: 'Sasi Laut & Sasi Hutan', id: 'Tradisi Sasi Laut/Hutan' },
            { en: 'Maluku & Papua', id: 'Maluku & Papua' },
            { en: 'Temporarily bans harvesting fish/fruit so marine life & reefs regrow richly!', id: 'Larangan panen sementara agar ikan, terumbu karang, dan hasil hutan pulih lestari!' },
          ],
          [
            { en: 'Lubuk Larangan', id: 'Lubuk Larangan' },
            { en: 'West Sumatra & Jambi', id: 'Sumatera Barat & Jambi' },
            { en: 'Protects river fish zones until community harvest day — prevents overfishing', id: 'Menjaga zona ikan sungai hingga hari panen bersama — mencegah kepunahan ikan' },
          ],
          [
            { en: 'Gotong Royong / Mapalus', id: 'Gotong Royong / Mapalus' },
            { en: 'All Indonesia (e.g. Minahasa)', id: 'Seluruh Indonesia (misal Minahasa)' },
            { en: 'Neighbors unite voluntarily to clean canals, build halls, or harvest crops together', id: 'Warga bersatu sukarela membersihkan saluran, membangun fasilitas, atau panen bersama' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '🎭',
          label: { en: 'How Students Preserve Culture', id: 'Cara Siswa Melestarikan Budaya' },
          detail: {
            en: 'Play traditional games (Congklak, Engklek), wear Batik proudly, learn polite regional phrases, and respect friends of every ethnicity & faith!',
            id: 'Mainkan permainan tradisional (Congklak, Engklek), bangga memakai Batik, pelajari bahasa daerah, dan hormati teman lintas suku & agama!',
          },
        },
        {
          emoji: '🤝',
          label: { en: 'Cambridge Global Perspective', id: 'Perspektif Global Cambridge' },
          detail: {
            en: 'Learning from another culture enriches your mind — mocking accents or customs weakens community unity.',
            id: 'Mengenal budaya daerah lain memperluas wawasan — mengejek logat atau adat memecah persatuan.',
          },
        },
      ],
      miniActivity: {
        title: { en: 'Family Heritage Interview', id: 'Wawancara Warisan Keluarga' },
        materials: { en: 'Notebook & pencil', id: 'Buku catatan & pensil' },
        steps: [
          { en: 'Ask your parents or grandparents about 1 regional proverb, traditional snack, or childhood game from their hometown.', id: 'Tanyakan pada orang tua atau kakek-nenek tentang 1 peribahasa daerah, jajanan tradisional, atau permainan masa kecil mereka.' },
          { en: 'Write down its origin province and why it was meaningful for their community.', id: 'Catat provinsi asalnya dan makna positif di balik tradisi tersebut.' },
          { en: 'Share your favorite discovery with classmates during Bhinneka Tunggal Ika show-and-tell!', id: 'Ceritakan temuan menarikmu kepada teman sekelas saat sesi berbagi budaya!' },
        ],
      },
      realWorldExample: {
        en: 'Scientists found coral reefs protected by Maluku’s Sasi Laut tradition hold significantly larger, healthier fish populations than unprotected waters!',
        id: 'Para ilmuwan menemukan terumbu karang yang dilindungi adat Sasi Laut di Maluku memiliki populasi ikan jauh lebih besar dan sehat!',
      },
      funFact: {
        en: 'Indonesia’s Angklung bamboo orchestra holds a Guinness World Record with over 15,000 musicians playing together in harmony!',
        id: 'Pertunjukan orkestra bambu Angklung Indonesia pernah memecahkan rekor dunia Guinness dengan lebih dari 15.000 pemain secara harmonis!',
      },
      quickCheck: {
        question: {
          en: 'How does the Maluku & Papua tradition of "Sasi Laut" help marine ecosystems stay sustainable?',
          id: 'Bagaimana tradisi "Sasi Laut" di Maluku dan Papua membantu ekosistem laut tetap lestari?',
        },
        options: [
          { en: 'It sets temporary no-harvest seasons so fish and shellfish grow big and reproduce safely.', id: 'Menetapkan masa larangan tangkap sementara agar ikan dan kerang tumbuh besar dan berkembang biak.' },
          { en: 'It catches every fish in one day.', id: 'Menangkap semua ikan dalam satu hari saja.' },
          { en: 'It pours factory waste into reefs.', id: 'Membuang limbah ke terumbu karang.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spot on! Sasi Laut is brilliant community-led ocean conservation — giving nature time to recover!',
          id: 'Tepat sekali! Sasi Laut adalah konservasi laut berbasis adat yang cerdas — memberi waktu bagi alam untuk pulih!',
        },
      },
    },

    // =========================================================================
    // LESSON 3: NEEDS VS WANTS & PRIORITY SCALE (3D PYRAMID DIAGRAM)
    // =========================================================================
    {
      id: 'ce-3',
      title: {
        en: '3. Needs vs. Wants & Building a Priority Scale',
        id: '3. Kebutuhan vs. Keinginan & Skala Prioritas',
      },
      badge: { en: 'Lesson 3 • Smart Choices', id: 'Pelajaran 3 • Skala Prioritas' },
      standardTag: {
        en: 'Merdeka IPAS Kls 4 Bab 7 Topik A • Cambridge GP: Decision Making',
        id: 'Merdeka IPAS Kls 4 Bab 7 Topik A • Cambridge GP: Pengambilan Keputusan',
      },
      diagramId: 'economy-needs-pyramid-3d',
      body: {
        en: 'Human desires are unlimited, yet our money and time are LIMITED! That is why Kurikulum Merdeka teaches the 3 levels of Needs AND the PRIORITY SCALE (Skala Prioritas). PRIMARY NEEDS (Primer) are essential for survival: Food/Water (Pangan), Clothing (Sandang), and Shelter (Papan). SECONDARY NEEDS (Sekunder) improve daily life and education (schoolbooks, desk, bicycle, glasses). TERTIARY WANTS (Tersier) are luxury extras (rare collectible toys, expensive gadgets). Always satisfy URGENT Primary Needs first!',
        id: 'Keinginan manusia tidak terbatas, sedangkan uang dan waktu kita TERBATAS! Itulah sebabnya Kurikulum Merdeka mengajarkan 3 tingkat Kebutuhan dan SKALA PRIORITAS. KEBUTUHAN PRIMER wajib untuk bertahan hidup: Pangan (makanan/air), Sandang (pakaian), dan Papan (rumah). KEBUTUHAN SEKUNDER menunjang kenyamanan dan belajar (buku sekolah, meja belajar, sepeda, kacamata). KEBUTUHAN TERSIER bersifat kemewahan/keinginan (mainan koleksi mahal, gawai mewah). Selalu dahulukan kebutuhan yang PENTING & MENDESAK!',
      },
      keyPoints: [
        {
          emoji: '🧭',
          label: { en: '4 Factors Shaping Needs', id: '4 Faktor Pembeda Kebutuhan' },
          detail: {
            en: '1) Age (baby milk vs. Grade 4 books), 2) Profession (doctor stethoscope vs. builder helmet), 3) Climate (thick coat in Dieng vs. cotton shirt in Bali), 4) Income.',
            id: '1) Usia (susu bayi vs. buku kelas 4), 2) Profesi (stetoskop dokter vs. helm proyek), 3) Iklim (jaket tebal di Dieng vs. kaos tipis di pantai), 4) Pendapatan.',
          },
        },
        {
          emoji: '📊',
          label: { en: '4-Box Priority Matrix', id: 'Matriks Skala Prioritas' },
          detail: {
            en: '(1) Important & Urgent → Do NOW! (medicine, broken rain boots), (2) Important & Not Urgent → Save & Plan, (3) Less Important → Keep simple, (4) Not Important → Delay!',
            id: '(1) Penting & Mendesak → Dahulukan SEKARANG (obat, sepatu robek), (2) Penting & Tidak Mendesak → Tabung & Rencanakan, (3) Kurang Penting → Sederhanakan, (4) Tidak Penting → Tunda!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '"A laptop or bicycle is ALWAYS a Tertiary luxury!"',
          id: '"Sepeda atau laptop SELALU barang mewah (Tersier)!"',
        },
        truth: {
          en: 'Needs depend on a person’s role! For a courier a bicycle is an essential work tool, and for a designer a laptop is a primary livelihood need!',
          id: 'Tingkatan kebutuhan bergantung profesi! Bagi kurir sepeda adalah alat kerja utama; bagi desainer laptop adalah sarana utama mencari nafkah!',
        },
      },
      realWorldExample: {
        en: 'If your school raincoat tears right during rainy season while a limited-edition keychain goes on sale, Priority Scale puts the raincoat #1 (Important & Urgent)!',
        id: 'Jika jas hujan sekolah robek tepat di musim hujan sementara ada gantungan kunci edisi terbatas diskon, Skala Prioritas menempatkan jas hujan di urutan #1 (Penting & Mendesak)!',
      },
      funFact: {
        en: 'Economists call having limited money to satisfy unlimited desires "Scarcity" (Kelangkaan) — smart budgeting turns scarcity into smart choices!',
        id: 'Ahli ekonomi menyebut keterbatasan sumber daya/uang dibanding keinginan tak terbatas sebagai "Kelangkaan" — skala prioritas membantu kita mengatasinya!',
      },
      quickCheck: {
        question: {
          en: 'Nadia has Rp 60.000. Tomorrow is a math test and her only pencil case broke, her shoes are fine, and she spots a Rp 55.000 plushie. What belongs in Priority #1 (Important & Urgent)?',
          id: 'Nadia punya Rp 60.000. Besok ada ulangan matematika dan alat tulisnya habis/hilang, sementara ada boneka lucu Rp 55.000. Mana yang masuk Prioritas #1 (Penting & Mendesak)?',
        },
        options: [
          { en: 'Buying pencils, eraser & ruler for tomorrow’s test first, then saving the rest.', id: 'Membeli pensil, penghapus & penggaris untuk ulangan besok dahulu, lalu menabung sisanya.' },
          { en: 'Buying the Rp 55.000 plushie immediately.', id: 'Langsung membeli boneka Rp 55.000.' },
          { en: 'Spending everything on candy.', id: 'Menghabiskan semuanya untuk permen.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Awesome Priority Scale thinking! Essential school tools for tomorrow are Important & Urgent!',
          id: 'Keputusan Skala Prioritas yang hebat! Alat tulis untuk ulangan besok bersifat Penting & Mendesak!',
        },
      },
    },

    // =========================================================================
    // LESSON 4: BARTER -> COMMODITY MONEY -> RUPIAH (3D) -> DIGITAL QRIS
    // =========================================================================
    {
      id: 'ce-4',
      title: {
        en: '4. From Barter to Rupiah Banknotes & Digital QRIS',
        id: '4. Sejarah Uang: Barter, Rupiah (Cek 3D) & QRIS Digital',
      },
      badge: { en: 'Lesson 4 • History of Money', id: 'Pelajaran 4 • Sejarah Transaksi' },
      standardTag: {
        en: 'Merdeka IPAS Kls 4 Bab 7 Topik B • Cambridge GP: Evolution of Trade',
        id: 'Merdeka IPAS Kls 4 Bab 7 Topik B • Cambridge GP: Evolusi Transaksi',
      },
      body: {
        en: 'Long before coins existed, humans swapped goods directly through BARTER (e.g., trading 3 fish for a basket of bananas). Barter had big problems: (1) BOTH sides had to want each other’s exact item at the same time (double coincidence of wants), (2) it was hard to divide a live cow to buy one mango, and (3) fresh goods spoil! So societies invented MONEY: first Commodity Money (salt blocks, cowrie shells), then Metal Coins (gold/silver), then Paper Banknotes (Indonesia’s Rupiah, issued by Bank Indonesia), and today Cashless Digital Payments (QRIS & e-wallets)!',
        id: 'Jauh sebelum uang ada, manusia bertukar barang langsung lewat BARTER (misal menukar 3 ikan dengan sesisir pisang). Barter punya kendala besar: (1) kedua pihak harus saling menginginkan barang lawan di saat bersamaan, (2) sulit membagi barang hidup (misal sapi untuk membeli 1 mangga), dan (3) bahan makanan mudah busuk! Maka lahirlah UANG: mulai Uang Barang (garam, kerang), Uang Logam (emas/perak), Uang Kertas (Rupiah oleh Bank Indonesia), hingga Pembayaran Digital nontunai (QRIS & dompet digital)!',
      },
      comparisonTable: {
        title: { en: 'Evolution of Trade: Barter to Digital QRIS', id: 'Evolusi Alat Transaksi: Barter hingga QRIS Digital' },
        headers: [
          { en: 'Era / Payment Form', id: 'Tahap / Alat Bayar' },
          { en: 'Examples', id: 'Contoh' },
          { en: 'Key Advantage / Limit', id: 'Kelebihan / Keterbatasan' },
        ],
        rows: [
          [
            { en: '1. Barter', id: '1. Barter' },
            { en: 'Swapping rice for fish', id: 'Menukar beras dengan ikan' },
            { en: 'No money needed, BUT hard to match exact wants & fair value', id: 'Tanpa uang, TETAPI sulit menyamakan kebutuhan & nilai tukar' },
          ],
          [
            { en: '2. Commodity Money', id: '2. Uang Barang' },
            { en: 'Cowrie shells, salt, tea bricks', id: 'Kulit kerang, balok garam, teh' },
            { en: 'Widely valued locally, yet heavy or fragile to carry far', id: 'Diterima luas di daerahnya, namun berat atau mudah rusak' },
          ],
          [
            { en: '3. Cash (Uang Kartal)', id: '3. Uang Kartal (Logam & Kertas)' },
            { en: 'Rp 1.000 coin to Rp 100.000 note', id: 'Koin Rp 1.000 hingga kertas Rp 100.000' },
            { en: 'Portable, divisible, official legal tender with security features', id: 'Ringan, mudah dibagi, alat bayar sah dengan fitur pengaman' },
          ],
          [
            { en: '4. Digital / Cashless', id: '4. Uang Elektronik & QRIS' },
            { en: 'QRIS scan, e-toll card, debit card', id: 'Scan QRIS, kartu e-toll, kartu debit' },
            { en: 'Super fast & exact change, needs internet/PIN safety with parents!', id: 'Cepat & pas tanpa kembalian, wajib aman jaga PIN bersama orang tua!' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '💵',
          label: { en: '3 Main Functions of Money', id: '3 Fungsi Utama Uang' },
          detail: {
            en: '(1) Medium of Exchange (alat tukar), (2) Unit of Value (alat ukur harga — e.g. Rp 5.000), (3) Store of Value (alat penyimpan kekayaan / tabungan).',
            id: '(1) Alat Tukar, (2) Satuan Hitung / Pengukur Nilai (misal harga Rp 5.000), (3) Alat Penyimpan Nilai (tabungan).',
          },
        },
        {
          emoji: '🔍',
          label: { en: 'Bank Indonesia 3D Authenticity Check', id: 'Cek Keaslian Rupiah 3D Bank Indonesia' },
          detail: {
            en: 'DILIHAT (color-shifting security thread & sharp print), DIRABA (raised tactile ink on numbers & heroes), DITERAWANG (hero watermark & complete BI logo toward light)!',
            id: 'DILIHAT (benang pengaman berubah warna & cetakan tajam), DIRABA (angka & pahlawan terasa kasar timbul), DITERAWANG (tanda air pahlawan & logo BI utuh saat diterawang)!',
          },
        },
      ],
      realWorldExample: {
        en: 'QRIS (Quick Response Code Indonesian Standard) lets street Bakso stalls, bookstores, and rural farmers accept digital payments from ANY bank or e-wallet app with one single QR code!',
        id: 'QRIS (Quick Response Code Indonesian Standard) membuat warung bakso, toko buku, hingga petani desa bisa menerima pembayaran dari aplikasi bank/dompet digital mana saja cukup dengan satu kode QR!',
      },
      funFact: {
        en: 'Roman soldiers were sometimes paid in salt — that is why the English word "salary" comes from the Latin word "salarium" (salt money)!',
        id: 'Prajurit Romawi kuno pernah menerima bayaran berupa garam — itulah asal kata bahasa Inggris "salary" (gaji) dari bahasa Latin "salarium"!',
      },
      quickCheck: {
        question: {
          en: 'According to Bank Indonesia, what does the "3D" method to check genuine Rupiah banknotes stand for?',
          id: 'Menurut Bank Indonesia, apa kepanjangan cara "3D" untuk memeriksa keaslian uang kertas Rupiah?',
        },
        options: [
          { en: 'Dilihat (Look), Diraba (Feel), Diterawang (Hold to Light).', id: 'Dilihat, Diraba, Diterawang.' },
          { en: 'Dilipat (Fold), Dibasahi (Wet), Dipotong (Cut).', id: 'Dilipat, Dibasahi, Dipotong.' },
          { en: 'Disimpan, Dibuang, Ditukar.', id: 'Disimpan, Dibuang, Ditukar.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Yes! Always check genuine Rupiah by Dilihat, Diraba, Diterawang — and treat banknotes neatly (5J: Jangan dilipat, dicoret, distapler, diremas, dibasahi)!',
          id: 'Benar! Cek keaslian Rupiah dengan Dilihat, Diraba, Diterawang — serta rawat uang dengan baik (jangan dilipat, dicoret, distapler, diremas, atau dibasahi)!',
        },
      },
    },

    // =========================================================================
    // LESSON 5: ECONOMIC SUPPLY CHAIN (3D CUTAWAY DIORAMA)
    // =========================================================================
    {
      id: 'ce-5',
      title: {
        en: '5. Economic Chain: Production, Distribution & Consumption',
        id: '5. Rantai Kegiatan Ekonomi: Produksi, Distribusi & Konsumsi',
      },
      badge: { en: 'Lesson 5 • Supply Chain', id: 'Pelajaran 5 • Rantai Ekonomi' },
      standardTag: {
        en: 'Merdeka IPAS Kls 4 Bab 7 Topik C • Cambridge GP: Interdependence',
        id: 'Merdeka IPAS Kls 4 Bab 7 Topik C • Cambridge GP: Saling Ketergantungan',
      },
      diagramId: 'economy-supply-chain-3d',
      body: {
        en: 'Every bowl of warm rice, pencil, or school uniform travels through a 3-stage ECONOMIC CHAIN! (1) PRODUCTION (Produksi) creates physical GOODS (barang — rice, batik, bread) or helpful SERVICES (jasa — teaching, medical care, haircuts). The workers are PRODUCERS. (2) DISTRIBUTION (Distribusi) transports and sells those goods from makers to buyers using trucks, ships, wholesalers, and shops — done by DISTRIBUTORS. (3) CONSUMPTION (Konsumsi) is using or enjoying the goods and services — done by CONSUMERS!',
        id: 'Setiap mangkuk nasi hangat, pensil, atau seragam sekolah melewati 3 tahap RANTAI EKONOMI! (1) PRODUKSI menghasilkan BARANG fisik (beras, batik, roti) atau JASA bermanfaat (mengajar, berobat, potong rambut) oleh PRODUSEN. (2) DISTRIBUSI mengangkut dan menyalurkan barang dari pembuat ke pembeli lewat truk, kapal, agen, dan toko oleh DISTRIBUTOR. (3) KONSUMSI memakai atau menikmati barang dan jasa oleh KONSUMEN!',
      },
      keyPoints: [
        {
          emoji: '🚚',
          label: { en: 'Direct vs. Indirect Distribution', id: 'Distribusi Langsung vs. Tidak Langsung' },
          detail: {
            en: 'Buying warm tempe straight from the maker = Direct Distribution. Buying boxed milk shipped factory → wholesaler truck → shop = Indirect Distribution!',
            id: 'Membeli tempe langsung dari rumah perajin = Distribusi Langsung. Membeli susu kotak lewat pabrik → agen → minimarket = Distribusi Tidak Langsung!',
          },
        },
        {
          emoji: '🔄',
          label: { en: 'One Person Plays Multiple Roles!', id: 'Satu Orang Bisa Berperan Ganda!' },
          detail: {
            en: 'A rice farmer is a PRODUCER when growing paddy, yet becomes a CONSUMER when buying school shoes or visiting a dentist!',
            id: 'Petani padi adalah PRODUSEN saat bertani, namun menjadi KONSUMEN saat membeli sepatu sekolah atau periksa ke dokter gigi!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '"Only big factories are Producers!"',
          id: '"Hanya pabrik besar yang disebut Produsen!"',
        },
        truth: {
          en: 'Teachers, doctors, bus drivers, musicians, and home bakers are ALL Producers — they produce valuable Services (Jasa) or craft Goods!',
          id: 'Guru, dokter, sopir bus, musisi, dan pembuat kue rumahan SEMUANYA adalah Produsen penghasil Jasa maupun Barang!',
        },
      },
      realWorldExample: {
        en: 'In an archipelago like Indonesia, cargo ships (Tol Laut), cold-box vans, and village cooperatives are vital Distributors connecting outer-island fishers and farmers to cities!',
        id: 'Di negara kepulauan seperti Indonesia, kapal kargo (Tol Laut), mobil boks es, dan koperasi desa adalah Distributor penting yang menghubungkan nelayan/petani ke kota!',
      },
      funFact: {
        en: 'Even a single wooden pencil connects dozens of workers worldwide: forestry workers (cedar wood), graphite miners, rubber farmers (eraser), metalworkers, factory printers, and bookstore clerks!',
        id: 'Satu batang pensil kayu saja melibatkan puluhan pekerja: penebang kayu lestari, penambang grafit, petani karet (penghapus), pabrik rakit, truk ekspedisi, hingga penjaga toko buku!',
      },
      quickCheck: {
        question: {
          en: 'A carpenter builds wooden school desks (A), a cargo truck delivers them to SD Nusantara (B), and Grade 4 students sit and study at them (C). Which sequence matches A → B → C?',
          id: 'Pengrajin kayu membuat meja sekolah (A), truk ekspedisi mengantarnya ke SD Nusantara (B), dan siswa kelas 4 memakainya belajar (C). Urutan peran A → B → C yang tepat adalah:',
        },
        options: [
          { en: 'Producer → Distributor → Consumer', id: 'Produsen → Distributor → Konsumen' },
          { en: 'Consumer → Producer → Distributor', id: 'Konsumen → Produsen → Distributor' },
          { en: 'Distributor → Consumer → Producer', id: 'Distributor → Konsumen → Produsen' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spot on! Maker = Producer, Delivery Truck = Distributor, Students using the desk = Consumers!',
          id: 'Tepat sekali! Pengrajin = Produsen, Truk pengantar = Distributor, Siswa pengguna meja = Konsumen!',
        },
      },
    },

    // =========================================================================
    // LESSON 6: TRADITIONAL, MODERN & DIGITAL MARKETS (UMKM LOKAL)
    // =========================================================================
    {
      id: 'ce-6',
      title: {
        en: '6. Traditional Markets, Supermarkets & Local UMKM',
        id: '6. Pasar Tradisional, Pasar Modern & Mendukung UMKM Lokal',
      },
      badge: { en: 'Lesson 6 • Trade & Community', id: 'Pelajaran 6 • Pasar & UMKM' },
      standardTag: {
        en: 'Merdeka IPAS Kls 4 Bab 7 Topik C • Cambridge GP: Local Communities',
        id: 'Merdeka IPAS Kls 4 Bab 7 Topik C • Cambridge GP: Komunitas Lokal',
      },
      body: {
        en: 'A MARKET (Pasar) is any place — physical OR digital — where sellers and buyers meet to exchange goods and services! In Indonesia, you will discover three lively market types: (1) TRADITIONAL MARKETS (Pasar Tradisional) with fresh local produce and friendly bargaining (tawar-menawar), (2) MODERN MARKETS (Supermarket/Minimarket) with fixed price tags and self-service aisles, and (3) DIGITAL MARKETPLACES online! Supporting small neighborhood makers — called UMKM (Usaha Mikro, Kecil, dan Menengah) — strengthens families right in your town!',
        id: 'PASAR adalah tempat bertemunya penjual dan pembeli — baik secara langsung maupun daring — untuk bertransaksi barang dan jasa! Di Indonesia ada tiga jenis pasar utama: (1) PASAR TRADISIONAL dengan hasil bumi segar dan interaksi tawar-menawar ramah, (2) PASAR MODERN (Supermarket/Minimarket) dengan label harga pasti dan swalayan, serta (3) PASAR DIGITAL (Online Marketplace)! Membeli karya perajin lokal — disebut UMKM (Usaha Mikro, Kecil, dan Menengah) — menggerakkan ekonomi keluarga di sekitar kita!',
      },
      comparisonTable: {
        title: { en: 'Comparing Indonesia’s 3 Market Types', id: 'Perbandingan 3 Jenis Pasar di Indonesia' },
        headers: [
          { en: 'Market Type', id: 'Jenis Pasar' },
          { en: 'Pricing Style', id: 'Sistem Harga' },
          { en: 'Key Strength', id: 'Keunggulan Utama' },
        ],
        rows: [
          [
            { en: 'Traditional Market (Pasar Tradisional)', id: 'Pasar Tradisional' },
            { en: 'Friendly bargaining (Tawar-menawar)', id: 'Bisa tawar-menawar langsung' },
            { en: 'Fresh village harvests, warm social bonds, supports local farmers & UMKM', id: 'Hasil bumi segar langsung dari desa, akrab, membantu petani & UMKM lokal' },
          ],
          [
            { en: 'Modern Market (Supermarket)', id: 'Pasar Modern (Swalayan)' },
            { en: 'Fixed printed price tags (Harga pasti)', id: 'Harga pasti tertera pada label' },
            { en: 'Clean air-conditioned aisles, clear expiry dates, quick barcode checkout', id: 'Rapi, nyaman, tanggal kedaluwarsa jelas, pembayaran cepat di kasir' },
          ],
          [
            { en: 'Online Marketplace (Pasar Digital)', id: 'Pasar Digital / Online' },
            { en: 'Fixed or promo voucher', id: 'Harga tertera / voucher promo' },
            { en: 'Connects artisans across islands — kids must ALWAYS shop with parent supervision!', id: 'Menghubungkan perajin lintas pulau — anak WAJIB didampingi orang tua saat belanja!' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '🇮🇩',
          label: { en: 'Bangga Buatan Indonesia (Support Local UMKM)', id: 'Bangga Buatan Indonesia (Dukung UMKM Lokal)' },
          detail: {
            en: 'Buying local batik, tempe, bamboo crafts, and fruit chips keeps money circulating in Indonesian communities and lowers transport carbon emissions!',
            id: 'Membeli batik, tempe, kerajinan bambu, dan buah lokal menggerakkan roda ekonomi bangsa sekaligus hemat bahan bakar pengiriman jarak jauh!',
          },
        },
      ],
      realWorldExample: {
        en: 'At Yogyakarta’s Pasar Beringharjo or Bali’s Pasar Badung, travelers and locals meet batik weavers and spice farmers face to face!',
        id: 'Di Pasar Beringharjo Yogyakarta atau Pasar Badung Bali, pembeli bisa berinteraksi langsung dengan perajin batik dan petani rempah!',
      },
      funFact: {
        en: 'Kalimantan’s Banjarmasin is famous for its Floating Market (Pasar Terapung) where sellers paddle wooden jukung boats loaded with tropical fruit at sunrise!',
        id: 'Banjarmasin di Kalimantan Selatan terkenal dengan Pasar Terapung, tempat penjual mendayung perahu kayu jukung penuh buah segar sejak subuh!',
      },
      quickCheck: {
        question: {
          en: 'What is a key difference between shopping at a Traditional Market vs. a Modern Supermarket?',
          id: 'Apa perbedaan utama antara berbelanja di Pasar Tradisional dibanding Pasar Modern (Supermarket)?',
        },
        options: [
          { en: 'Traditional markets allow friendly price bargaining directly with sellers; supermarkets use fixed price tags.', id: 'Di pasar tradisional pembeli bisa tawar-menawar langsung dengan penjual; di pasar modern harga sudah pasti pada label.' },
          { en: 'Supermarkets only accept barter.', id: 'Supermarket hanya menerima sistem barter.' },
          { en: 'Traditional markets never sell fresh fruit or vegetables.', id: 'Pasar tradisional tidak pernah menjual sayur atau buah segar.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Correct! Traditional markets feature direct bargaining and social interaction, while modern supermarkets feature fixed price tags and self-service!',
          id: 'Benar! Pasar tradisional berciri interaksi tawar-menawar langsung, sedangkan pasar modern berlabel harga pasti dan swalayan!',
        },
      },
    },

    // =========================================================================
    // LESSON 7: KID FINANCIAL LITERACY & ECO-SMART CONSUMERS
    // =========================================================================
    {
      id: 'ce-7',
      title: {
        en: '7. Kid Financial Literacy & Becoming a Wise Consumer',
        id: '7. Literasi Keuangan Anak & Menjadi Konsumen Bijak',
      },
      badge: { en: 'Lesson 7 • Life Skill', id: 'Pelajaran 7 • Menabung Cerdas' },
      standardTag: {
        en: 'Merdeka Profil Pelajar Pancasila • Cambridge GP: Financial & Eco Literacy',
        id: 'Merdeka Profil Pelajar Pancasila • Cambridge GP: Literasi Keuangan & Ekologi',
      },
      body: {
        en: 'Being a smart Grade 4 citizen is not only about knowing economics — it is about practicing it! Try the kid-friendly 50–30–20 Allowance Rule: set aside ~50% for daily Needs (healthy snacks, school supplies), ~30% for Savings (Tabungan toward a big goal like a book or bicycle), and ~20% for Sharing (Berbagi) or Fun Wants! A wise consumer also checks expiry dates, compares quality over flashy ads, and brings a reusable tote bag to cut plastic waste!',
        id: 'Menjadi pelajar kelas 4 yang hebat bukan cuma hafal teori ekonomi — tetapi mempraktikkannya! Coba aturan uang saku 50–30–20: sisihkan sekitar 50% untuk Kebutuhan harian (bekal sehat, alat tulis), 30% untuk Tabungan (demi cita-cita seperti buku atau sepeda), dan 20% untuk Berbagi atau Keinginan kecil! Konsumen bijak juga memeriksa tanggal kedaluwarsa, tidak mudah tergoda iklan, dan membawa tas belanja ulang-pakai agar ramah lingkungan!',
      },
      keyPoints: [
        {
          emoji: '🐷',
          label: { en: '4 Habits of a Wise Consumer', id: '4 Kebiasaan Konsumen Cerdas' },
          detail: {
            en: '1) Check Needs vs. Wants before paying, 2) Inspect expiry dates & BPOM/Halal labels, 3) Save FIRST when receiving allowance, 4) Bring a reusable bottle & cloth bag!',
            id: '1) Cek Kebutuhan vs. Keinginan sebelum membayar, 2) Periksa tanggal kedaluwarsa & label BPOM/Halal, 3) Sisihkan tabungan DI AWAL, 4) Bawa botol minum & tas kain!',
          },
        },
        {
          emoji: '📺',
          label: { en: 'Spot Persuasive Ads (10-Second Pause!)', id: 'Cermati Iklan (Jeda 10 Detik!)' },
          detail: {
            en: 'Colorful cartoon ads make Wants feel like Needs. Pause 10 seconds and ask: "Do I truly need this, or do I just want it right now?"',
            id: 'Iklan warna-warni membuat Keinginan terasa seperti Kebutuhan. Berhenti 10 detik dan tanya diri sendiri: "Apakah aku benar-benar butuh ini?"',
          },
        },
      ],
      miniActivity: {
        title: { en: '3-Jar Allowance Challenge', id: 'Tantangan 3 Celengan Cerdas' },
        materials: { en: '3 clean recycled jars, paper labels, markers', id: '3 toples bersih bekas, kertas label, spidol warna' },
        steps: [
          { en: 'Label Jar 1 "NEEDS (50%)", Jar 2 "SAVINGS (30%)", and Jar 3 "SHARING & FUN (20%)".', id: 'Beri label Toples 1 "KEBUTUHAN (50%)", Toples 2 "TABUNGAN (30%)", dan Toples 3 "BERBAGI & KEINGINAN (20%)".' },
          { en: 'When receiving weekly allowance, put your Savings coins into Jar 2 FIRST!', id: 'Saat menerima uang saku mingguan, masukkan uang ke Toples 2 (Tabungan) TERLEBIH DAHULU!' },
          { en: 'Track how fast Jar 2 grows over 4 weeks toward your dream book or sports gear!', id: 'Catat pertumbuhan Toples 2 selama 4 minggu demi mewujudkan buku atau alat olahraga impianmu!' },
        ],
      },
      realWorldExample: {
        en: 'Saving just Rp 5.000 per school day adds up to Rp 100.000 in just 20 school days — enough for a brand-new encyclopedia or football!',
        id: 'Menabung Rp 5.000 saja per hari sekolah terkumpul menjadi Rp 100.000 hanya dalam 20 hari sekolah — cukup untuk membeli ensiklopedia baru atau bola sepak!',
      },
      funFact: {
        en: 'Indonesia celebrates "Hari Indonesia Menabung" every August 20 to inspire students from Sabang to Merauke to build smart saving habits early!',
        id: 'Indonesia memperingati "Hari Indonesia Menabung" setiap 20 Agustus untuk mendorong pelajar dari Sabang sampai Merauke rajin menabung sejak dini!',
      },
      quickCheck: {
        question: {
          en: 'When is the smartest moment to set aside money into your savings jar (tabungan)?',
          id: 'Kapan waktu paling cerdas untuk menyisihkan uang ke dalam celengan tabunganmu?',
        },
        options: [
          { en: 'Right at the start as soon as you receive your allowance — BEFORE spending on wants!', id: 'Segera di awal begitu menerima uang saku — SEBELUM dibelanjakan untuk keinginan!' },
          { en: 'Only if leftover coins happen to fall on the floor.', id: 'Hanya kalau kebetulan ada koin sisa di akhir minggu.' },
          { en: 'Never — spend everything on the first day.', id: 'Tidak usah menabung — habiskan semua di hari pertama.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Golden financial habit! Saving FIRST ensures your big goals always grow steadily!',
          id: 'Kebiasaan finansial emas! Menabung di awal memastikan cita-citamu selalu terwujud pasti!',
        },
      },
    },
  ],
  videos: [
    {
      id: 'vid-needs-wants',
      youtubeId: 'FpNyTKgi1Io',
      title: { en: 'Economics for Kids: Needs and Wants', id: 'Ekonomi untuk Anak: Kebutuhan vs. Keinginan' },
      channel: 'Teaching Without Frills',
      duration: '3 min',
      summary: {
        en: 'A bright, easy-to-follow upper-primary lesson showing how to tell essential Needs apart from fun Wants when making smart choices!',
        id: 'Video cerah dan mudah dipahami tentang cara membedakan Kebutuhan pokok dan Keinginan saat mengambil keputusan!',
      },
      watchQuestions: [
        { en: 'What makes a NEED different from a WANT?', id: 'Apa yang membedakan KEBUTUHAN dari KEINGINAN?' },
        { en: 'Name 2 Needs and 2 Wants from your own daily life!', id: 'Sebutkan 2 Kebutuhan dan 2 Keinginan dalam keseharianmu!' },
        { en: 'Why is prioritizing Needs important when we have a limited budget?', id: 'Mengapa mendahulukan Kebutuhan itu penting saat uang terbatas?' },
      ],
    },
    {
      id: 'vid-prod-cons',
      youtubeId: 'PAbBd0UjPzE',
      title: { en: 'Producers and Consumers — Social Studies for Kids', id: 'Produsen dan Konsumen — Pelajaran IPS untuk Anak' },
      channel: 'Kids Academy',
      duration: '4 min',
      summary: {
        en: 'Discover how bakers, farmers, builders, and shoppers work together as Producers and Consumers in every community!',
        id: 'Pelajari bagaimana pembuat roti, petani, dan pembeli saling bekerja sama sebagai Produsen dan Konsumen di masyarakat!',
      },
      watchQuestions: [
        { en: 'Can the exact same person be BOTH a producer and a consumer?', id: 'Bisakah orang yang sama berperan sebagai produsen SEKALIGUS konsumen?' },
        { en: 'What is the difference between Goods (Barang) and Services (Jasa)?', id: 'Apa perbedaan antara Barang dan Jasa?' },
        { en: 'Who connects producers in villages with consumers in big cities?', id: 'Siapa yang menghubungkan produsen di desa dengan konsumen di kota besar?' },
      ],
    },
  ],
  fairTest: {
    investigationTitle: {
      en: 'Cambridge Global Perspectives Enquiry: Tracing Your Lunchbox Supply Chain!',
      id: 'Penyelidikan Sosial Cambridge: Melacak Rantai Ekonomi Bekal Sekolahmu!',
    },
    question: {
      en: 'How many producers, distributors, and natural regions work together to bring a local snack (like tempe/banana chips) vs. an imported factory snack to your desk?',
      id: 'Berapa banyak produsen, distributor, dan daerah yang bekerja sama menghadirkan camilan UMKM lokal (misal keripik pisang/tempe) dibanding camilan kemasan pabrik jarak jauh?',
    },
    changeVar: {
      en: 'Source type: 1 locally produced UMKM traditional snack vs. 1 long-distance factory-packaged snack',
      id: 'Jenis sumber: 1 jajanan UMKM lokal sekitar vs. 1 camilan kemasan pabrik jarak jauh',
    },
    measureVar: {
      en: 'Number of steps in the Production → Distribution → Consumption chain, price per serving, and packaging waste layers',
      id: 'Jumlah tahap rantai Produksi → Distribusi → Konsumsi, harga per porsi, serta jumlah lapis sampah kemasan',
    },
    keepSameVars: [
      { en: 'Use the exact same observation checklist (origin city, ingredients, packaging, seller type)', id: 'Gunakan lembar cek pengamatan yang sama (kota asal, bahan, kemasan, jenis penjual)' },
      { en: 'Compare similar portion weights (~100 g)', id: 'Bandingkan berat porsi yang sebanding (~100 g)' },
    ],
    predictionPrompt: {
      en: 'I predict the local UMKM snack travels through a shorter distribution chain, uses less plastic, and directly supports neighborhood families!',
      id: 'Aku memprediksi camilan UMKM lokal memiliki rantai distribusi lebih singkat, lebih sedikit plastik, dan langsung membantu ekonomi warga sekitar!',
    },
    conclusion: {
      en: 'Tracing real supply chains reveals how communities depend on one another — empowering us to choose fresh, fair, eco-friendly local products!',
      id: 'Melacak rantai pasok nyata menunjukkan betapa masyarakat saling bergantung — mendorong kita memilih produk lokal yang segar, adil, dan ramah lingkungan!',
    },
  },
  vocab: [
    {
      termEn: 'Bhinneka Tunggal Ika',
      termId: 'Bhinneka Tunggal Ika',
      pronunciation: '/bɪˈneɪ.kə ˈtʊŋ.ɡəl ˈiː.kə/',
      definition: { en: 'Indonesia’s national motto meaning "Unity in Diversity" — many cultures united as one nation.', id: 'Semboyan bangsa Indonesia yang artinya "Berbeda-beda tetapi tetap satu jua".' },
      example: { en: 'Friends from Java, Sumatra, Bali, and Papua live Bhinneka Tunggal Ika at school!', id: 'Teman dari Jawa, Sumatera, Bali, dan Papua mengamalkan Bhinneka Tunggal Ika di sekolah!' },
      emoji: '🇮🇩',
    },
    {
      termEn: 'Local Wisdom',
      termId: 'Kearifan Lokal',
      pronunciation: '/ˈləʊ.kəl ˈwɪz.dəm/',
      definition: { en: 'Traditional community knowledge & customs passed down to live harmoniously with nature.', id: 'Nilai, adat, dan pengetahuan turun-temurun masyarakat yang selaras dengan alam.' },
      example: { en: 'Bali’s Subak irrigation and Maluku’s Sasi Laut are brilliant local wisdom.', id: 'Irigasi Subak di Bali dan Sasi Laut di Maluku adalah kearifan lokal yang hebat.' },
      emoji: '🌾',
    },
    {
      termEn: 'Subak',
      termId: 'Subak (Bali)',
      pronunciation: '/ˈsuː.bɑːk/',
      definition: { en: 'Bali’s UNESCO-recognized cooperative system sharing mountain water fairly across rice terraces.', id: 'Sistem irigasi sawah gotong royong khas Bali yang diakui Warisan Dunia UNESCO.' },
      example: { en: 'Subak keeps Balinese terraced paddies green and prevents water disputes.', id: 'Subak menjaga sawah terasering Bali tetap subur dan adil membagi air.' },
      emoji: '💧',
    },
    {
      termEn: 'Primary Need',
      termId: 'Kebutuhan Primer',
      pronunciation: '/ˈpraɪ.mə.ri niːd/',
      definition: { en: 'Essential basics required to survive: nutritious food/water (pangan), clothing (sandang), and shelter (papan).', id: 'Kebutuhan pokok wajib untuk bertahan hidup: pangan, sandang, dan papan.' },
      example: { en: 'Clean drinking water and healthy rice meals are primary needs.', id: 'Air minum bersih dan makanan bergizi adalah kebutuhan primer.' },
      emoji: '🍚',
    },
    {
      termEn: 'Secondary Need',
      termId: 'Kebutuhan Sekunder',
      pronunciation: '/ˈsek.ən.dər.i niːd/',
      definition: { en: 'Helpful items that improve daily comfort, learning, and health after primary needs are met.', id: 'Kebutuhan penunjang kenyamanan, pendidikan, dan kesehatan setelah primer terpenuhi.' },
      example: { en: 'School textbooks, study desks, and bicycles are secondary needs.', id: 'Buku pelajaran, meja belajar, dan sepeda adalah kebutuhan sekunder.' },
      emoji: '📚',
    },
    {
      termEn: 'Tertiary Want',
      termId: 'Kebutuhan Tersier (Keinginan)',
      pronunciation: '/ˈtɜː.ʃər.i wɒnt/',
      definition: { en: 'Luxury extras or collectible wishes you can live happily without.', id: 'Barang mewah atau keinginan pelengkap yang tidak wajib untuk bertahan hidup.' },
      example: { en: 'A rare collectible toy or diamond watch is a tertiary want.', id: 'Mainan koleksi langka atau jam berlian adalah kebutuhan tersier.' },
      emoji: '💎',
    },
    {
      termEn: 'Priority Scale',
      termId: 'Skala Prioritas',
      pronunciation: '/praɪˈɒr.ə.ti skeɪl/',
      definition: { en: 'Ranking needs from most urgent & important down to least urgent when money is limited.', id: 'Urutan pemenuhan kebutuhan dari yang paling penting & mendesak hingga yang bisa ditunda.' },
      example: { en: 'Using a priority scale puts medicine ahead of buying stickers.', id: 'Skala prioritas mendahulukan obat saat sakit daripada membeli stiker.' },
      emoji: '📊',
    },
    {
      termEn: 'Barter',
      termId: 'Barter',
      pronunciation: '/ˈbɑː.tər/',
      definition: { en: 'Trading goods directly for other goods without using money.', id: 'Tukar-menukar barang secara langsung tanpa memakai uang.' },
      example: { en: 'Ancient villagers traded fish for bananas by barter.', id: 'Masyarakat kuno menukar ikan dengan pisang secara barter.' },
      emoji: '🤝',
    },
    {
      termEn: 'Currency (Rupiah)',
      termId: 'Mata Uang (Rupiah)',
      pronunciation: '/ˈkʌr.ən.si/',
      definition: { en: 'Official government-issued money accepted everywhere as a standard medium of exchange.', id: 'Alat pembayaran sah suatu negara yang diterima luas sebagai alat tukar.' },
      example: { en: 'Check genuine Indonesian Rupiah banknotes with 3D: Dilihat, Diraba, Diterawang.', id: 'Periksa keaslian uang kertas Rupiah dengan cara 3D: Dilihat, Diraba, Diterawang.' },
      emoji: '💵',
    },
    {
      termEn: 'Digital Payment (QRIS)',
      termId: 'Pembayaran Digital (QRIS)',
      pronunciation: '/ˈdɪdʒ.ɪ.təl ˈpeɪ.mənt/',
      definition: { en: 'Cashless payment using electronic QR codes, cards, or bank apps.', id: 'Pembayaran nontunai praktis memakai pindai kode QR, kartu, atau dompet digital.' },
      example: { en: 'Parents scan a QRIS code at a bookstore to pay the exact price cashlessly.', id: 'Orang tua memindai QRIS di toko buku untuk membayar tepat tanpa uang kembalian.' },
      emoji: '📱',
    },
    {
      termEn: 'Producer',
      termId: 'Produsen',
      pronunciation: '/prəˈdjuː.sər/',
      definition: { en: 'A person or business creating physical goods or providing helpful services.', id: 'Pihak yang menghasilkan barang atau menyediakan layanan jasa.' },
      example: { en: 'Farmers, batik artisans, doctors, and teachers are all producers.', id: 'Petani, perajin batik, dokter, dan guru semuanya adalah produsen.' },
      emoji: '🎨',
    },
    {
      termEn: 'Distributor',
      termId: 'Distributor',
      pronunciation: '/dɪˈstrɪb.jʊ.tər/',
      definition: { en: 'A person or company transporting and selling goods from producers to consumers.', id: 'Pihak yang menyalurkan barang dari produsen hingga sampai ke tangan konsumen.' },
      example: { en: 'Cargo ships, delivery trucks, and neighborhood shops act as distributors.', id: 'Kapal kargo, truk ekspedisi, dan warung berperan sebagai distributor.' },
      emoji: '🚚',
    },
    {
      termEn: 'Consumer',
      termId: 'Konsumen',
      pronunciation: '/kənˈsjuː.mər/',
      definition: { en: 'A person who buys, eats, wears, or uses goods and services.', id: 'Pihak yang membeli, memakai, atau menikmati barang dan jasa.' },
      example: { en: 'Students wearing uniforms and enjoying lunch are consumers.', id: 'Siswa yang memakai seragam dan menyantap makan siang adalah konsumen.' },
      emoji: '🛍️',
    },
    {
      termEn: 'Goods & Services',
      termId: 'Barang & Jasa',
      pronunciation: '/ɡʊdz ænd ˈsɜː.vɪsɪz/',
      definition: { en: 'Goods are tangible objects you can touch; Services are helpful skills/actions done for others.', id: 'Barang adalah benda berwujud fisik; Jasa adalah layanan/keahlian bermanfaat.' },
      example: { en: 'A soccer ball is a Good; coaching a soccer team is a Service.', id: 'Bola sepak adalah Barang; melatih tim sepak bola adalah Jasa.' },
      emoji: '🏪',
    },
  ],
  quiz: [
    {
      id: 'q-ce-1',
      chapterId: 'culture-economy',
      type: 'concept',
      difficulty: 'Explorer',
      question: { en: 'What does Indonesia’s national motto "Bhinneka Tunggal Ika" mean?', id: 'Apa arti semboyan nasional Indonesia "Bhinneka Tunggal Ika"?' },
      options: [
        { en: 'Unity in Diversity (Different yet still one).', id: 'Berbeda-beda tetapi tetap satu jua.' },
        { en: 'Everyone must speak only one regional language.', id: 'Semua harus memakai satu bahasa daerah saja.' },
        { en: 'Trade only using gold coins.', id: 'Berdagang hanya memakai koin emas.' },
        { en: 'Every island has identical climate and houses.', id: 'Setiap pulau memiliki iklim dan rumah adat yang sama.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Bhinneka Tunggal Ika (from Empu Tantular’s Sutasoma) celebrates Indonesia’s rich ethnicities and cultures united in harmony!', id: 'Bhinneka Tunggal Ika (dari Kitab Sutasoma karya Empu Tantular) merayakan keberagaman bangsa Indonesia yang tetap bersatu!' },
    },
    {
      id: 'q-ce-2',
      chapterId: 'culture-economy',
      type: 'application',
      difficulty: 'Explorer',
      question: { en: 'Which traditional house comes from West Sumatra (Minangkabau) with tall curved buffalo-horn "gonjong" roofs?', id: 'Rumah adat manakah yang berasal dari Sumatera Barat (Minangkabau) dengan atap melengkung "gonjong" bagai tanduk kerbau?' },
      options: [
        { en: 'Rumah Gadang', id: 'Rumah Gadang' },
        { en: 'Rumah Honai', id: 'Rumah Honai' },
        { en: 'Rumah Joglo', id: 'Rumah Joglo' },
        { en: 'Rumah Betang', id: 'Rumah Betang' },
      ],
      correctIndex: 0,
      explanation: { en: 'Rumah Gadang is the iconic earthquake-resilient stilt house of Minangkabau, West Sumatra!', id: 'Rumah Gadang adalah rumah panggung ikonik tahan gempa khas suku Minangkabau, Sumatera Barat!' },
    },
    {
      id: 'q-ce-3',
      chapterId: 'culture-economy',
      type: 'application',
      difficulty: 'Scientist',
      question: { en: 'Why are Dayak Rumah Betang in Kalimantan and Rumah Gadang in Sumatra built high on wooden stilts (rumah panggung)?', id: 'Mengapa Rumah Betang di Kalimantan dan Rumah Gadang di Sumatera dibangun tinggi di atas tiang kayu (rumah panggung)?' },
      options: [
        { en: 'To stay safe from tropical river floods, keep away wild animals, and allow cool air to flow underneath.', id: 'Agar aman dari banjir sungai, terlindung dari hewan liar, dan mengalirkan udara sejuk di kolong rumah.' },
        { en: 'To trap snow on the roof.', id: 'Untuk menahan tumpukan salju di atap.' },
        { en: 'Because there is no ground soil in Sumatra or Kalimantan.', id: 'Karena tidak ada tanah daratan di Sumatera dan Kalimantan.' },
        { en: 'To make it impossible to enter the house.', id: 'Agar rumah tidak bisa dimasuki.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Stilt architecture is brilliant tropical climate adaptation — cool, breezy, and flood-safe!', id: 'Arsitektur rumah panggung adalah adaptasi iklim tropis yang cerdas — sejuk dan aman banjir!' },
    },
    {
      id: 'q-ce-4',
      chapterId: 'culture-economy',
      type: 'concept',
      difficulty: 'Explorer',
      question: { en: 'Bali’s UNESCO-recognized local wisdom for fairly sharing mountain irrigation water across rice terraces is called:', id: 'Kearifan lokal Bali yang diakui UNESCO untuk membagi air irigasi sawah terasering secara adil adalah:' },
      options: [
        { en: 'Subak', id: 'Subak' },
        { en: 'Honai', id: 'Honai' },
        { en: 'Wayang', id: 'Wayang' },
        { en: 'Barter', id: 'Barter' },
      ],
      correctIndex: 0,
      explanation: { en: 'Subak combines sustainable farming with community harmony (Tri Hita Karana)!', id: 'Subak memadukan pertanian berkelanjutan dengan keharmonisan masyarakat (Tri Hita Karana)!' },
    },
    {
      id: 'q-ce-5',
      chapterId: 'culture-economy',
      type: 'cambridge-enquiry',
      difficulty: 'Scientist',
      question: { en: 'Coastal villages in Maluku practice "Sasi Laut", temporarily closing fishing zones for months. What scientific result does this local wisdom achieve?', id: 'Desa pesisir Maluku menjalankan tradisi "Sasi Laut" dengan menutup zona tangkap ikan selama berbulan-bulan. Hasil ilmiah apa yang dicapai?' },
      options: [
        { en: 'Fish and shellfish grow larger and reproduce, preventing overfishing so future harvests stay abundant.', id: 'Ikan dan kerang tumbuh besar dan berkembang biak, mencegah penangkapan berlebih agar panen masa depan melimpah.' },
        { en: 'Ocean water evaporates faster.', id: 'Air laut menguap lebih cepat.' },
        { en: 'All coral reefs turn into sand.', id: 'Semua terumbu karang berubah menjadi pasir.' },
        { en: 'Boats stop floating.', id: 'Perahu berhenti mengapung.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Sasi Laut is an inspiring model of sustainable marine conservation led by local communities!', id: 'Sasi Laut adalah teladan konservasi laut berkelanjutan berbasis masyarakat lokal!' },
    },
    {
      id: 'q-ce-6',
      chapterId: 'culture-economy',
      type: 'concept',
      difficulty: 'Explorer',
      question: { en: 'Which group lists ONLY Primary Needs (Kebutuhan Primer — Pangan, Sandang, Papan)?', id: 'Kelompok manakah yang HANYA memuat Kebutuhan Primer (Pangan, Sandang, Papan)?' },
      options: [
        { en: 'Healthy food, clean water, everyday clothes, and a safe home.', id: 'Makanan sehat, air bersih, pakaian sehari-hari, dan rumah tinggal.' },
        { en: 'Video game console, luxury watch, and sports car.', id: 'Konsol game, jam tangan mewah, dan mobil sport.' },
        { en: 'Skateboard, comic books, and toy drone.', id: 'Papan seluncur, komik, dan drone mainan.' },
        { en: 'Theme park ticket and souvenir keychain.', id: 'Tiket taman hiburan dan gantungan kunci suvenir.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Food/water (Pangan), clothing (Sandang), and shelter (Papan) are essential Primary Needs for human survival!', id: 'Pangan, sandang, dan papan adalah 3 Kebutuhan Primer pokok agar manusia bertahan hidup sehat!' },
    },
    {
      id: 'q-ce-7',
      chapterId: 'culture-economy',
      type: 'cambridge-enquiry',
      difficulty: 'Scientist',
      question: { en: 'A thick wool coat is a vital Need for a child living in chilly Dieng highlands, while a light cotton shirt suits a child in sunny Surabaya. Which factor explains this difference?', id: 'Jaket tebal sangat dibutuhkan anak di pegunungan Dieng yang dingin, sedangkan kaos katun tipis cocok di Surabaya yang panas. Faktor apa penyebab perbedaan kebutuhan ini?' },
      options: [
        { en: 'Natural environment & climate (Keadaan alam dan iklim).', id: 'Keadaan alam dan iklim tempat tinggal.' },
        { en: 'The invention of QRIS.', id: 'Penemuan sistem QRIS.' },
        { en: 'The color of Rupiah notes.', id: 'Warna uang kertas Rupiah.' },
        { en: 'Whether they use barter.', id: 'Apakah mereka memakai barter.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Climate, age, profession, and income all shape what counts as an essential need for different people!', id: 'Iklim, usia, profesi, dan pendapatan memengaruhi jenis kebutuhan yang utama bagi tiap orang!' },
    },
    {
      id: 'q-ce-8',
      chapterId: 'culture-economy',
      type: 'application',
      difficulty: 'Scientist',
      question: { en: 'Rafi saved Rp 100.000. He needs new school rain boots (Rp 85.000) because rainy season started, AND wants a collector jersey (Rp 120.000). Using a Priority Scale, what should Rafi do?', id: 'Rafi menabung Rp 100.000. Ia butuh sepatu hujan sekolah (Rp 85.000) karena musim hujan tiba, DAN ingin jersey koleksi (Rp 120.000). Menurut Skala Prioritas, apa pilihan terbaik?' },
      options: [
        { en: 'Buy the school rain boots first (Important & Urgent) and save the remaining Rp 15.000!', id: 'Membeli sepatu hujan sekolah dulu (Penting & Mendesak) dan menabung sisa Rp 15.000!' },
        { en: 'Spend all Rp 100.000 on snacks right away.', id: 'Menghabiskan seluruh Rp 100.000 untuk jajan.' },
        { en: 'Go barefoot to school in the rain.', id: 'Ke sekolah tanpa alas kaki saat hujan.' },
        { en: 'Borrow money carelessly without a plan.', id: 'Berutang tanpa rencana mengembalikan.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Smart budgeting! Always prioritize Important & Urgent Needs before Tertiary Wants!', id: 'Pengaturan keuangan cerdas! Selalu dahulukan kebutuhan Penting & Mendesak sebelum keinginan!' },
    },
    {
      id: 'q-ce-9',
      chapterId: 'culture-economy',
      type: 'concept',
      difficulty: 'Explorer',
      question: { en: 'Why did humans eventually replace BARTER with MONEY (Uang)?', id: 'Mengapa manusia akhirnya mengganti sistem BARTER dengan UANG?' },
      options: [
        { en: 'Barter required both people to want each other’s exact item at the same time and made fair division hard.', id: 'Barter mengharuskan kedua pihak saling cocok barang tukarnya di saat bersamaan dan sulit dibagi secara adil.' },
        { en: 'Because paper existed before farms.', id: 'Karena kertas ada sebelum pertanian.' },
        { en: 'Because people stopped needing food.', id: 'Karena manusia berhenti butuh makanan.' },
        { en: 'Because goods could no longer be carried.', id: 'Karena barang tidak bisa diangkat lagi.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Money solves the "double coincidence of wants" problem and acts as a portable, divisible standard of value!', id: 'Uang mengatasi kesulitan mencari pasangan tukar yang cocok serta mudah dibawa dan dibagi nilainya!' },
    },
    {
      id: 'q-ce-10',
      chapterId: 'culture-economy',
      type: 'application',
      difficulty: 'Scientist',
      question: { en: 'A cashier holds a Rp 50.000 Rupiah banknote up to the light to view the hero watermark and touches the raised numbers. What Bank Indonesia authenticity check is she using?', id: 'Kasir menerawang uang kertas Rp 50.000 ke cahaya untuk melihat tanda air pahlawan dan meraba angka timbulnya. Metode cek keaslian Bank Indonesia apa yang ia pakai?' },
      options: [
        { en: '3D: Dilihat, Diraba, Diterawang (Look, Feel, Hold to Light).', id: '3D: Dilihat, Diraba, Diterawang.' },
        { en: 'Barter verification.', id: 'Verifikasi barter.' },
        { en: 'Subak water test.', id: 'Uji air Subak.' },
        { en: 'QRIS barcode scan.', id: 'Pindai QRIS.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Correct! Dilihat, Diraba, Diterawang (3D) is Bank Indonesia’s official method to verify genuine Rupiah notes!', id: 'Benar! Dilihat, Diraba, Diterawang (3D) adalah metode resmi Bank Indonesia untuk mengecek keaslian Rupiah!' },
    },
    {
      id: 'q-ce-11',
      chapterId: 'culture-economy',
      type: 'application',
      difficulty: 'Explorer',
      question: { en: 'Farmers harvest mangoes in Probolinggo, a cargo van delivers them to Jakarta markets, and Dina enjoys mango juice. What economic role is the CARGO VAN DRIVER?', id: 'Petani memanen mangga di Probolinggo, mobil boks mengantarnya ke pasar Jakarta, lalu Dina minum jus mangga. Apa peran SOPIR MOBIL BOKS?' },
      options: [
        { en: 'Distributor (Distribusi)', id: 'Distributor (Distribusi)' },
        { en: 'Consumer (Konsumsi)', id: 'Konsumen (Konsumsi)' },
        { en: 'Primary Need', id: 'Kebutuhan Primer' },
        { en: 'Only raw material', id: 'Hanya bahan baku' },
      ],
      correctIndex: 0,
      explanation: { en: 'Farmer = Producer, Cargo Driver = Distributor, Dina = Consumer!', id: 'Petani = Produsen, Sopir Pengantar = Distributor, Dina = Konsumen!' },
    },
    {
      id: 'q-ce-12',
      chapterId: 'culture-economy',
      type: 'application',
      difficulty: 'Explorer',
      question: { en: 'Which group of professions produces valuable SERVICES (Jasa) rather than manufacturing physical goods?', id: 'Kelompok pekerjaan manakah yang menghasilkan JASA dibandingkan membuat barang fisik?' },
      options: [
        { en: 'Doctor, Teacher, Dentist, and Bus Driver.', id: 'Dokter, Guru, Dokter Gigi, dan Sopir Bus.' },
        { en: 'Rice farmer, carpenter, and shoe factory worker.', id: 'Petani padi, pengrajin mebel, dan pekerja pabrik sepatu.' },
        { en: 'Batik weaver and pottery maker.', id: 'Perajin batik dan pembuat gerabah.' },
        { en: 'Baker and fisherman.', id: 'Pembuat roti dan nelayan.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Doctors, teachers, dentists, and drivers help people using specialized skills and care — that is a Service (Jasa)!', id: 'Dokter, guru, dokter gigi, dan sopir melayani masyarakat lewat keahlian — itulah Jasa!' },
    },
    {
      id: 'q-ce-13',
      chapterId: 'culture-economy',
      type: 'cambridge-enquiry',
      difficulty: 'Scientist',
      question: { en: 'Ibu Sari weaves Batik cloth in Pekalongan (Producer), and later buys fresh spinach at the morning market. Is Ibu Sari STILL only a Producer when buying spinach?', id: 'Ibu Sari membatik kain di Pekalongan (Produsen), lalu siang harinya membeli bayam segar di pasar. Apakah Ibu Sari tetap disebut Produsen saat membeli bayam?' },
      options: [
        { en: 'No — when buying spinach for her family’s meal, Ibu Sari acts as a CONSUMER!', id: 'Tidak — saat membeli dan menyantap bayam untuk keluarga, Ibu Sari berperan sebagai KONSUMEN!' },
        { en: 'Yes — a producer can never be a consumer.', id: 'Ya — seorang produsen tidak pernah menjadi konsumen.' },
        { en: 'She becomes a currency note.', id: 'Ia berubah menjadi mata uang.' },
        { en: 'Neither producer nor consumer.', id: 'Bukan produsen maupun konsumen.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Every human plays multiple economic roles depending on the activity: Producer at work, Consumer when shopping!', id: 'Setiap orang menjalankan peran ganda sesuai kegiatannya: Produsen saat berkarya, Konsumen saat berbelanja!' },
    },
    {
      id: 'q-ce-14',
      chapterId: 'culture-economy',
      type: 'application',
      difficulty: 'Master',
      question: { en: 'Why does buying fresh fruit chips from a local Indonesian UMKM artisan benefit both the community and the environment?', id: 'Mengapa membeli keripik buah dari perajin UMKM lokal Indonesia menguntungkan masyarakat sekaligus lingkungan?' },
      options: [
        { en: 'It supports neighborhood families directly AND uses a shorter transport chain with less fuel emissions!', id: 'Membantu penghasilan keluarga sekitar secara langsung SEKALIGUS rantai pengiriman lebih pendek sehingga hemat bahan bakar!' },
        { en: 'It prevents people from ever going to school.', id: 'Mencegah orang pergi ke sekolah.' },
        { en: 'It replaces all currency with shells.', id: 'Mengganti semua uang dengan kulit kerang.' },
        { en: 'It eliminates the need for clean water.', id: 'Menghilangkan kebutuhan air bersih.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge Global Perspectives win! Supporting local UMKM strengthens local livelihoods and shrinks carbon footprints!', id: 'Pilihan bijak perspektif global! Mendukung UMKM lokal menguatkan ekonomi daerah dan mengurangi jejak karbon!' },
    },
    {
      id: 'q-ce-15',
      chapterId: 'culture-economy',
      type: 'cambridge-enquiry',
      difficulty: 'Master',
      question: { en: 'Using the 50–30–20 Kid Allowance Rule on Rp 20.000 weekly pocket money, what is the wisest way to allocate it?', id: 'Dengan aturan uang saku 50–30–20 pada uang jajan Rp 20.000 per minggu, pembagian manakah yang paling bijak?' },
      options: [
        { en: 'Rp 10.000 for daily Needs, Rp 6.000 into Savings first, and Rp 4.000 for Sharing or small Fun Wants.', id: 'Rp 10.000 untuk Kebutuhan harian, Rp 6.000 langsung ditabung di awal, dan Rp 4.000 untuk Berbagi atau jajan kecil.' },
        { en: 'Rp 20.000 for collectible stickers on Monday morning.', id: 'Rp 20.000 langsung habis untuk stiker koleksi di hari Senin pagi.' },
        { en: 'Rp 0 for Needs and Rp 20.000 for sugary soda.', id: 'Rp 0 untuk Kebutuhan dan Rp 20.000 untuk minuman bersoda.' },
        { en: 'Hide the money and forget about school supplies.', id: 'Mengabaikan keperluan alat tulis sekolah.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Brilliant financial literacy! Covering Needs, saving steadily right away, and leaving room to share builds lifelong wisdom!', id: 'Literasi keuangan hebat! Memenuhi kebutuhan, rutin menabung di awal, dan berbagi melatih kemandirian sejak kecil!' },
    },
  ],
  trueFalse: [
    {
      id: 'tf-ce-1',
      statement: { en: 'Food, clean water, clothing, and shelter are Primary Needs (Pangan, Sandang, Papan).', id: 'Makanan, air bersih, pakaian, dan rumah adalah Kebutuhan Primer (Pangan, Sandang, Papan).' },
      isTrue: true,
      explanation: { en: 'TRUE! Humans must fulfill Primary Needs first to live safely and healthily.', id: 'BENAR! Manusia wajib memenuhi Kebutuhan Primer terlebih dahulu untuk hidup sehat dan aman.' },
    },
    {
      id: 'tf-ce-2',
      statement: { en: 'A teacher working in a school is ONLY a consumer of education, never a producer.', id: 'Guru yang mengajar di sekolah HANYA berperan sebagai konsumen, bukan produsen.' },
      isTrue: false,
      explanation: { en: 'FALSE! A teacher is a PRODUCER of valuable educational Services (Jasa)!', id: 'SALAH! Guru adalah PRODUSEN layanan Jasa pendidikan yang sangat berharga!' },
    },
    {
      id: 'tf-ce-3',
      statement: { en: 'Barter requires paying with Rupiah paper banknotes and QRIS codes.', id: 'Sistem barter mewajibkan pembayaran memakai uang kertas Rupiah dan kode QRIS.' },
      isTrue: false,
      explanation: { en: 'FALSE! Barter is swapping goods directly WITHOUT using any money!', id: 'SALAH! Barter adalah tukar-menukar barang secara langsung TANPA memakai uang!' },
    },
    {
      id: 'tf-ce-4',
      statement: { en: 'Rumah Honai in highland Papua uses a dome straw roof to trap cozy warmth inside.', id: 'Rumah Honai di pegunungan Papua memakai atap jerami berkubah untuk menjaga kehangatan di dalam.' },
      isTrue: true,
      explanation: { en: 'TRUE! Its compact dome resists chilly mountain winds and holds hearth heat inside!', id: 'BENAR! Bentuk kubah mungilnya menahan angin gunung dan menjaga panas perapian tetap hangat!' },
    },
    {
      id: 'tf-ce-5',
      statement: { en: 'Buying tempe directly from the neighbor who made it is an example of Direct Distribution.', id: 'Membeli tempe langsung dari rumah tetangga yang membuatnya adalah contoh Distribusi Langsung.' },
      isTrue: true,
      explanation: { en: 'TRUE! Direct Distribution flows straight from Producer to Consumer with zero middlemen!', id: 'BENAR! Distribusi Langsung menyalurkan barang langsung dari Produsen ke Konsumen tanpa perantara!' },
    },
    {
      id: 'tf-ce-6',
      statement: { en: 'Indonesia only has 3 regional languages across all of its islands.', id: 'Indonesia hanya memiliki 3 bahasa daerah di seluruh pulau-pulaunya.' },
      isTrue: false,
      explanation: { en: 'FALSE! Indonesia has OVER 700 regional languages, unified by Bahasa Indonesia!', id: 'SALAH! Indonesia memiliki LEBIH DARI 700 bahasa daerah yang dipersatukan oleh Bahasa Indonesia!' },
    },
    {
      id: 'tf-ce-7',
      statement: { en: 'Sasi Laut in Maluku helps ocean fish recover by setting temporary no-harvest periods.', id: 'Tradisi Sasi Laut di Maluku membantu ikan laut pulih melalui masa larangan tangkap sementara.' },
      isTrue: true,
      explanation: { en: 'TRUE! Sasi Laut is respected worldwide as sustainable community ocean stewardship!', id: 'BENAR! Sasi Laut diakui dunia sebagai kearifan lokal konservasi laut berkelanjutan!' },
    },
    {
      id: 'tf-ce-8',
      statement: { en: 'In a modern supermarket, shoppers normally bargain over prices on every barcode tag.', id: 'Di supermarket (pasar modern), pembeli biasanya melakukan tawar-menawar pada setiap label barcode.' },
      isTrue: false,
      explanation: { en: 'FALSE! Supermarkets use fixed prices; friendly bargaining happens in Traditional Markets!', id: 'SALAH! Supermarket menerapkan harga pasti; tawar-menawar khas terjadi di Pasar Tradisional!' },
    },
    {
      id: 'tf-ce-9',
      statement: { en: 'Bank Indonesia’s 3D check (Dilihat, Diraba, Diterawang) helps verify genuine Rupiah banknotes.', id: 'Cara 3D Bank Indonesia (Dilihat, Diraba, Diterawang) membantu mengecek keaslian uang kertas Rupiah.' },
      isTrue: true,
      explanation: { en: 'TRUE! Looking at security thread, feeling raised print, and checking the watermark verify real Rupiah!', id: 'BENAR! Melihat benang pengaman, meraba cetakan timbul, dan menerawang tanda air membuktikan Rupiah asli!' },
    },
    {
      id: 'tf-ce-10',
      statement: { en: 'A wise consumer should always buy flashy advertised toys first before school needs.', id: 'Konsumen bijak sebaiknya selalu membeli mainan iklan yang menarik dulu sebelum kebutuhan sekolah.' },
      isTrue: false,
      explanation: { en: 'FALSE! Wise consumers follow a Priority Scale: essential Needs and Savings come BEFORE Wants!', id: 'SALAH! Konsumen bijak mengikuti Skala Prioritas: Kebutuhan pokok dan Tabungan didahulukan sebelum Keinginan!' },
    },
  ],
  matchPairs: [
    { id: 'm-ce-1', left: { en: 'Rumah Gadang (Sumbar)', id: 'Rumah Gadang (Sumbar)' }, right: { en: 'Curved gonjong roof & cool stilt hall', id: 'Atap gonjong & rumah panggung sejuk' } },
    { id: 'm-ce-2', left: { en: 'Rumah Honai (Papua)', id: 'Rumah Honai (Papua)' }, right: { en: 'Warm thatched dome for cold highlands', id: 'Kubah jerami hangat di pegunungan dingin' } },
    { id: 'm-ce-3', left: { en: 'Subak (Bali)', id: 'Subak (Bali)' }, right: { en: 'UNESCO cooperative rice-terrace irrigation', id: 'Kearifan lokal irigasi sawah UNESCO' } },
    { id: 'm-ce-4', left: { en: 'Sasi Laut (Maluku)', id: 'Sasi Laut (Maluku)' }, right: { en: 'Seasonal no-harvest rule protecting fish', id: 'Larangan panen sementara penjaga ikan laut' } },
    { id: 'm-ce-5', left: { en: 'Primary Need (Primer)', id: 'Kebutuhan Primer' }, right: { en: 'Nutritious food, clothing & safe home', id: 'Pangan, sandang & papan wajib hidup' } },
    { id: 'm-ce-6', left: { en: 'Barter → QRIS', id: 'Barter → QRIS' }, right: { en: 'Direct goods swap → Cashless QR scan', id: 'Tukar barang langsung → Pindai QR nontunai' } },
    { id: 'm-ce-7', left: { en: 'Producer (Produsen)', id: 'Produsen' }, right: { en: 'Farmer, batik artisan, doctor & teacher', id: 'Petani, perajin batik, dokter & guru' } },
    { id: 'm-ce-8', left: { en: 'Distributor', id: 'Distributor' }, right: { en: 'Cargo truck, ship & market shopkeeper', id: 'Truk kargo, kapal & pedagang pasar' } },
  ],
};
