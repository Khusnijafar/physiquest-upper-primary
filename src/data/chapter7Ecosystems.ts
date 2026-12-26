import { Chapter } from '../types/curriculum';

// Standardized to Kurikulum Merdeka IPAS Kelas 5 (Fase C) Bab 2 (Harmoni dalam Ekosistem: Topik A–C) & Bab 4 (Berkenalan dengan Bumi Kita: Siklus Air & Lapisan Bumi)
// × Cambridge Primary Science (0097) Stage 4–6 Ecology & Earth (4Be.01–03, 5Be.01–03, 5ESc.01, 6Be.01–02)
export const CHAPTER_7_ECOSYSTEMS: Chapter = {
  id: 'ecosystems-earth',
  number: 7,
  grade: 5,
  strand: 'biology',
  slug: 'ecosystems-food-webs-water-cycle',
  title: {
    en: 'Ecosystems, Food Webs & Water Cycle',
    id: 'Ekosistem, Jaring Makanan & Siklus Air',
  },
  subtitle: {
    en: 'Explore 3D rice-field food webs, symbiosis partnerships, bioaccumulation, and a 3D cutaway mountain-to-ocean Water Cycle!',
    id: 'Jelajahi jaring makanan sawah 3D, simbiosis, bioakumulasi, dan diorama 3D cutaway Siklus Air dari laut hingga air tanah!',
  },
  gradeTag: {
    en: 'Grade 5 • Cambridge Stage 4–6 Ecology & Earth (5ESc & 6Be)',
    id: 'Kelas 5 SD • IPAS Bab 2 & 4 (Fase C) × Cambridge Ecology & Earth',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 5 Bab 2 (Harmony in Ecosystems) & Bab 4 (Our Earth, Layers & Water Cycle)',
    id: 'Kurikulum Merdeka IPAS Kelas 5 Bab 2 (Harmoni dalam Ekosistem) & Bab 4 (Berkenalan dengan Bumi Kita & Siklus Air)',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Science (0097): 4Be.01–03, 5Be.01–03 (Habitats), 5ESc.01 (Water Cycle), 6Be.01–02 (Food Webs & Bioaccumulation)',
    id: 'Cambridge Primary Science (0097): 4Be.01–03, 5Be.01–03 (Habitat), 5ESc.01 (Siklus Air), 6Be.01–02 (Jaring Makanan & Bioakumulasi)',
  },
  image: '/images/ch-ecosystems.svg',
  themeColor: '#2B7A4B',
  accentBg: 'from-[#3A8E5B] to-[#1D5A36]',
  badgeBg: 'bg-[#E3F6EB] text-[#185631] border-[#2B7A4B]',
  emoji: '🐸',
  learningGoals: [
    {
      en: 'Classify Biotic and Abiotic components and compare adaptations across major Indonesian ecosystems (4Be.01 • 5Be.01).',
      id: 'Membedakan komponen Biotik dan Abiotik serta membandingkan adaptasi di berbagai ekosistem khas Indonesia (4Be.01 • 5Be.01).',
    },
    {
      en: 'Construct Food Chains, Energy Pyramids, and Food Webs using accurate energy-transfer arrows and explain domino effects when a species is disrupted (Merdeka Bab 2 • 6Be.01).',
      id: 'Menyusun Rantai Makanan, Piramida Energi, dan Jaring-Jaring Makanan beserta arah panah energi dan dampak gangguan ekosistem (Merdeka Bab 2 • 6Be.01).',
    },
    {
      en: 'Distinguish Mutualism (+/+), Commensalism (+/0), and Parasitism (+/−), and explain how toxic microplastics build up in food chains (Bioaccumulation • 6Be.02).',
      id: 'Membedakan Simbiosis Mutualisme (+/+), Komensalisme (+/0), dan Parasitisme (+/−), serta bahaya penumpukan racun/mikroplastik (Bioakumulasi • 6Be.02).',
    },
    {
      en: 'Trace Earth’s solar-driven Water Cycle (Evaporation, Transpiration, Condensation, Precipitation, Infiltration) and prove why forest soil prevents floods (Merdeka Bab 4 • 5ESc.01).',
      id: 'Melacak Siklus Air Bumi (Evaporasi, Transpirasi, Kondensasi, Presipitasi, Infiltrasi) serta membuktikan peran pohon dan biopori mencegah banjir (Merdeka Bab 4 • 5ESc.01).',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1: BIOTIC VS ABIOTIC & INDONESIAN ECOSYSTEMS
    // =========================================================================
    {
      id: 'ec-1',
      title: {
        en: '1. Biotic vs. Abiotic & Indonesia’s Living Ecosystems',
        id: '1. Komponen Biotik–Abiotik & Ragam Ekosistem Nusantara',
      },
      badge: { en: 'Lesson 1 • Ecosystem Basics', id: 'Pelajaran 1 • Dasar Ekosistem' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 2 • Cambridge 4Be.01 & 5Be.01',
        id: 'Merdeka IPAS Kls 5 Bab 2 • Cambridge 4Be.01 & 5Be.01',
      },
      body: {
        en: 'An ECOSYSTEM is a living neighborhood where organisms interact closely with each other and their non-living environment! Every ecosystem combines two halves: BIOTIC components (all living things: plants, animals, fungi, bacteria) and ABIOTIC components (non-living nature: sunlight, water, air, soil, rocks, temperature). Ecologists organize life from smallest to largest: 1 INDIVIDUAL (one frog) → POPULATION (a group of frogs) → COMMUNITY (frogs + rice + fish + snakes) → ECOSYSTEM (living community + sunlight, water & mud)!',
        id: 'EKOSISTEM adalah interaksi timbal balik antara makhluk hidup dengan lingkungannya! Setiap ekosistem tersusun atas dua komponen: BIOTIK (semua makhluk hidup: tumbuhan, hewan, jamur, bakteri) dan ABIOTIK (komponen tak hidup: cahaya matahari, air, udara, tanah, batu, suhu). Urutan tingkat organisasi ekosistem dari terkecil ke terbesar: 1 INDIVIDU (satu katak) → POPULASI (sekumpulan katak) → KOMUNITAS (katak + padi + ikan + ular) → EKOSISTEM (komunitas hidup + air, cahaya & tanah)!',
      },
      comparisonTable: {
        title: { en: '4 Iconic Indonesian Ecosystems & Key Organisms', id: '4 Ekosistem Khas Indonesia & Makhluk Hidup Utamanya' },
        headers: [
          { en: 'Indonesian Ecosystem', id: 'Ekosistem Nusantara' },
          { en: 'Key Abiotic Factors', id: 'Faktor Abiotik Utama' },
          { en: 'Signature Biotic Wildlife', id: 'Komponen Biotik Khas' },
        ],
        rows: [
          [
            { en: 'Rice Paddy (Sawah)', id: 'Ekosistem Sawah' },
            { en: 'Warm sunlight, shallow irrigated water, rich mud', id: 'Sinar matahari, air irigasi dangkal, lumpur subur' },
            { en: 'Rice plants, grasshoppers, field rats, frogs, rice snakes, eagles', id: 'Padi, belalang, tikus sawah, katak, ular sawah, burung elang' },
          ],
          [
            { en: 'Tropical Rainforest (Hutan Hujan)', id: 'Hutan Hujan Tropis' },
            { en: 'High rainfall, humid air, fertile leaf-litter humus', id: 'Curah hujan tinggi, udara lembap, tanah humus subur' },
            { en: 'Tall canopy trees, orangutans, hornbills, orchids, fungi', id: 'Pohon tinggi, orangutan, burung rangkong, anggrek, jamur' },
          ],
          [
            { en: 'Mangrove Coast (Hutan Bakau)', id: 'Ekosistem Mangrove (Bakau)' },
            { en: 'Brackish salty-fresh tidal water, soft coastal mud', id: 'Air payau pasang-surut, lumpur pesisir pantai' },
            { en: 'Stilt-rooted mangrove trees, mudskippers, crabs, herons', id: 'Pohon bakau berakar tunjang, ikan glodok, kepiting, bangau' },
          ],
          [
            { en: 'Coral Reef (Terumbu Karang)', id: 'Terumbu Karang (Raja Ampat)' },
            { en: 'Clear warm salty sunlit ocean water', id: 'Air laut asin jernih, hangat & tembus sinar matahari' },
            { en: 'Coral polyps, clownfish, sea anemones, sea turtles, reef sharks', id: 'Karang hidup, ikan badut, anemon laut, penyu, hiu karang' },
          ],
        ],
      },
      realWorldExample: {
        en: 'Indonesia sits at the heart of the world’s "Coral Triangle" (including Raja Ampat, Papua) — home to more than 75% of all reef-building coral species on Earth!',
        id: 'Indonesia terletak di jantung "Segitiga Terumbu Karang Dunia" (seperti Raja Ampat, Papua) — rumah bagi lebih dari 75% spesies terumbu karang di seluruh Bumi!',
      },
      funFact: {
        en: 'Even a single tiny puddle or a rotting log in your school garden is a miniature ecosystem buzzing with moss, ants, woodlice, and fungi!',
        id: 'Bahkan genangan air kecil atau batang kayu lapuk di taman sekolah adalah ekosistem mini lengkap dengan lumut, semut, kutu kayu, dan jamur!',
      },
      quickCheck: {
        question: {
          en: 'Which list contains ONLY ABIOTIC (non-living) components of a rice-field ecosystem?',
          id: 'Daftar manakah yang HANYA memuat komponen ABIOTIK (tak hidup) di ekosistem sawah?',
        },
        options: [
          { en: 'Sunlight, irrigation water, mud, and air temperature.', id: 'Cahaya matahari, air irigasi, tanah lumpur, dan suhu udara.' },
          { en: 'Rice plants, frogs, dragonflies, and soil bacteria.', id: 'Tanaman padi, katak, capung, dan bakteri tanah.' },
          { en: 'Sunlight, snakes, rocks, and water.', id: 'Cahaya matahari, ular, batu, dan air.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spot on! Sunlight, water, mud, and temperature are non-living Abiotic factors that allow Biotic life to thrive!',
          id: 'Tepat sekali! Cahaya, air, tanah, dan suhu adalah komponen tak hidup (Abiotik) penopang makhluk hidup!',
        },
      },
    },

    // =========================================================================
    // LESSON 2: FOOD CHAINS, ENERGY ARROWS & THE 10% ENERGY PYRAMID
    // =========================================================================
    {
      id: 'ec-2',
      title: {
        en: '2. Food Chains, Energy Arrows & The Energy Pyramid',
        id: '2. Rantai Makanan, Arah Panah Energi & Piramida Energi',
      },
      badge: { en: 'Lesson 2 • Energy Transfer', id: 'Pelajaran 2 • Aliran Energi' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 2 Topik A • Cambridge 4Be.03 & 6Be.01',
        id: 'Merdeka IPAS Kls 5 Bab 2 Topik A • Cambridge 4Be.03 & 6Be.01',
      },
      body: {
        en: 'Every living organism needs ENERGY to grow and move — and almost ALL ecosystem energy starts from the SUN! A FOOD CHAIN traces energy step-by-step: (1) PRODUCER (green plants making food by photosynthesis) → (2) PRIMARY CONSUMER / Konsumen I (herbivore eating plants) → (3) SECONDARY CONSUMER / Konsumen II (carnivore/omnivore) → (4) TERTIARY / APEX PREDATOR (top hunter) → (5) DECOMPOSERS (fungi, bacteria & earthworms recycling dead remains back into rich soil nutrients!).',
        id: 'Setiap makhluk hidup membutuhkan ENERGI untuk tumbuh dan bergerak — dan hampir SELURUH energi ekosistem berawal dari MATAHARI! RANTAI MAKANAN melacak energi tahap demi tahap: (1) PRODUSEN (tumbuhan hijau berfotosintesis) → (2) KONSUMEN I (herbivora pemakan tumbuhan) → (3) KONSUMEN II (karnivora/omnivora) → (4) KONSUMEN PUNCAK (predator atas) → (5) PENGURAI / DEKOMPOSER (jamur, bakteri & cacing mengembalikan zat hara ke tanah!).',
      },
      keyPoints: [
        {
          emoji: '➡️',
          label: { en: 'Cambridge Golden Arrow Rule!', id: 'Aturan Emas Arah Panah Cambridge!' },
          detail: {
            en: 'In `Rice → Mouse → Snake → Eagle`, every arrow means "transfers energy to" ("is eaten by")! NEVER draw arrows backwards from predator to prey!',
            id: 'Pada `Padi → Tikus → Ular → Elang`, tanda panah (→) berarti "mengalirkan energi ke" ("dimakan oleh")! JANGAN pernah membalik arah panah!',
          },
        },
        {
          emoji: '🔺',
          label: { en: 'Why Energy Shrinks Up the Pyramid (10% Rule!)', id: 'Mengapa Piramida Energi Mengerucut ke Atas?' },
          detail: {
            en: 'Each living organism uses ~90% of its food energy for breathing, moving, and body heat — passing only ~10% to the predator that eats it! That is why a healthy rice field needs THOUSANDS of rice plants at the wide base to support just 1 or 2 eagles at the top!',
            id: 'Tiap makhluk memakai ~90% energinya untuk bernapas, bergerak, dan panas tubuh — hanya ~10% yang berpindah ke pemangsanya! Itulah mengapa ekosistem butuh RIBUAN tanaman padi di dasar piramida untuk menopang hanya 1–2 ekor elang di puncak!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '"Top predators like eagles are the most numerous animals because they are the strongest!"',
          id: '"Predator puncak seperti elang jumlahnya paling banyak karena paling kuat!"',
        },
        truth: {
          en: 'Actually PRODUCERS (plants) MUST be the most abundant! Because energy decreases at every step up the Energy Pyramid, apex predators have the SMALLEST population!',
          id: 'Justru PRODUSEN (tumbuhan) yang jumlahnya PALING BANYAK! Karena energi berkurang di tiap tingkat Piramida Energi, populasi predator puncak justru PALING SEDIKIT!',
        },
      },
      realWorldExample: {
        en: 'Watch mushrooms sprouting on a damp fallen mango branch after rain — those decomposers are breaking tough wood back into rich humus so new seedlings can grow!',
        id: 'Amati jamur yang tumbuh di dahan kayu lapuk setelah hujan — pengurai itu sedang mengembalikan kayu mati menjadi humus subur bagi tunas baru!',
      },
      funFact: {
        en: 'Without microscopic soil bacteria and fungi decomposers, Earth would be buried under mountains of fallen leaves and dead logs that never rot!',
        id: 'Tanpa pengurai bakteri dan jamur tanah, permukaan Bumi akan tertimbun tumpukan daun gugur dan batang kayu yang tak pernah lapuk!',
      },
      quickCheck: {
        question: {
          en: 'In the food chain `Seaweed → Small Fish → Tuna → Shark`, what does the arrow `Small Fish → Tuna` represent?',
          id: 'Pada rantai makanan `Rumput Laut → Ikan Kecil → Tuna → Hiu`, apa arti tanda panah `Ikan Kecil → Tuna`?',
        },
        options: [
          { en: 'Energy transfers from the Small Fish into the Tuna (Small Fish is eaten by Tuna).', id: 'Energi berpindah dari Ikan Kecil ke Ikan Tuna (Ikan Kecil dimakan oleh Tuna).' },
          { en: 'Small fish hunt and eat giant tuna.', id: 'Ikan kecil memangsa ikan tuna besar.' },
          { en: 'Tuna gives photosynthesis energy to small fish.', id: 'Ikan tuna memberi energi fotosintesis ke ikan kecil.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spot on! Food-chain arrows ALWAYS point from food → eater, showing exact direction of energy transfer!',
          id: 'Tepat sekali! Panah rantai makanan SELALU menunjuk dari makanan → pemakan, menunjukkan arah aliran energi!',
        },
      },
    },

    // =========================================================================
    // LESSON 3: 3D RICE-FIELD FOOD WEB & ECOSYSTEM BALANCE (3D CUTAWAY DIORAMA)
    // =========================================================================
    {
      id: 'ec-3',
      title: {
        en: '3. 3D Cutaway Rice-Field Food Web & Domino Balance',
        id: '3. Diorama 3D Jaring Makanan Sawah & Keseimbangan Ekosistem',
      },
      badge: { en: 'Lesson 3 • Food Webs', id: 'Pelajaran 3 • Jaring Makanan' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 2 Topik B & C • Cambridge 6Be.01',
        id: 'Merdeka IPAS Kls 5 Bab 2 Topik B & C • Cambridge 6Be.01',
      },
      diagramId: 'eco-foodweb-3d',
      body: {
        en: 'In real nature, animals rarely eat just ONE single food! When several overlapping food chains interconnect inside the same habitat, they form a FOOD WEB (Jaring-Jaring Makanan). Look at an Indonesian rice paddy: rice plants feed BOTH grasshoppers AND field rats; frogs eat grasshoppers; snakes hunt BOTH frogs AND rats; eagles swoop down on BOTH snakes AND rats; and underground mushrooms & earthworms recycle every organism back into fertile soil! Because every link is connected, disturbing ONE population triggers a dramatic domino effect!',
        id: 'Di alam nyata, hewan jarang hanya makan SATU jenis makanan! Gabungan beberapa rantai makanan yang saling terhubung dalam satu habitat membentuk JARING-JARING MAKANAN. Di sawah Indonesia: padi dimakan belalang DAN tikus; katak memakan belalang; ular sawah memangsa katak DAN tikus; elang menyambar ular DAN tikus; sementara jamur dan cacing di dalam tanah menguraikan semuanya menjadi humus subur! Karena semua saling terkait, gangguan pada SATU populasi saja menimbulkan efek domino!',
      },
      keyPoints: [
        {
          emoji: '⚖️',
          label: { en: 'Domino Effect Example: What If Snakes Disappear?', id: 'Efek Domino: Bagaimana Jika Ular Sawah Diburu Habis?' },
          detail: {
            en: 'Fewer snakes → Field rats have fewer predators and EXPLODE in number → Hungry rats devour farmers’ rice harvest → Eagles also lose an important food source!',
            id: 'Ular berkurang drastis → Tikus sawah kehilangan pemangsa dan MELEDAK jumlahnya → Panen padi petani habis dimakan hama tikus → Elang ikut kekurangan makanan!',
          },
        },
        {
          emoji: '🦉',
          label: { en: 'Eco-Smart Farming in Java (Barn Owls / Tyto alba!)', id: 'Pertanian Ramah Lingkungan: Burung Hantu Penjaga Sawah!' },
          detail: {
            en: 'Many Indonesian farming villages build cozy wooden nest boxes in rice paddies to welcome barn owls (Tyto alba) — natural predators that control rats cleanly WITHOUT toxic chemical poisons!',
            id: 'Banyak desa petani di Jawa membangun rumah burung hantu (Tyto alba) di tengah sawah — predator alami pengendali hama tikus TANPA racun pestisida berbahaya!',
          },
        },
      ],
      realWorldExample: {
        en: 'Test the snake–rat–rice domino effect yourself inside Chapter 7’s Virtual Lab (`3. Virtual Lab` → `🌾 Food Web Balance`)!',
        id: 'Uji sendiri efek domino ular–tikus–padi secara langsung di tab `3. Virtual Lab` → `🌾 Food Web Balance` Bab 7!',
      },
      funFact: {
        en: 'A single healthy barn owl family living near rice fields can naturally catch more than 1,000 crop-eating field rats in a single year!',
        id: 'Satu keluarga burung hantu sawah (Tyto alba) mampu memangsa lebih dari 1.000 ekor tikus sawah dalam setahun secara alami!',
      },
      quickCheck: {
        question: {
          en: 'In an Indonesian rice paddy food web, why do wise farmers protect harmless rice-field snakes and barn owls?',
          id: 'Pada jaring makanan sawah Indonesia, mengapa petani bijak menjaga kelestarian ular sawah dan burung hantu?',
        },
        options: [
          { en: 'They act as natural predators keeping crop-eating field rat populations balanced.', id: 'Keduanya berperan sebagai pemangsa alami yang menjaga populasi hama tikus tetap terkendali.' },
          { en: 'They pollinate rice flowers like honeybees.', id: 'Keduanya membantu penyerbukan bunga padi seperti lebah.' },
          { en: 'They turn mud into rainwater.', id: 'Keduanya mengubah lumpur menjadi air hujan.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Biological balance! Keeping natural predators healthy protects farmers’ harvests without chemical pollution!',
          id: 'Keseimbangan hayati! Menjaga predator alami melindungi panen petani tanpa mencemari sawah dengan racun!',
        },
      },
    },

    // =========================================================================
    // LESSON 4: SYMBIOSIS (INTERACTIVE 3D SYMBIOSIS EXPLORER)
    // =========================================================================
    {
      id: 'ec-4',
      title: {
        en: '4. Symbiosis: Mutualism, Commensalism & Parasitism',
        id: '4. Simbiosis: Mutualisme, Komensalisme & Parasitisme',
      },
      badge: { en: 'Lesson 4 • Living Partnerships', id: 'Pelajaran 4 • Interaksi Simbiosis' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 2 • Interaksi Antarmakhluk Hidup',
        id: 'Merdeka IPAS Kls 5 Bab 2 • 3 Jenis Simbiosis Ekosistem',
      },
      diagramId: 'eco-symbiosis-3d',
      body: {
        en: 'In nature, different species often live side-by-side in close partnerships called SYMBIOSIS! Ecologists sort symbiosis into 3 clear patterns using plus (+), zero (0), and minus (−) signs: (1) MUTUALISM (+ / +) where BOTH partners win, (2) COMMENSALISM (+ / 0) where ONE wins while the host feels ZERO harm or benefit, and (3) PARASITISM (+ / −) where ONE steals nutrients/blood while HARMING its host!',
        id: 'Di alam, dua makhluk hidup berbeda jenis sering menjalin hubungan sangat erat bernama SIMBIOSIS! Ilmuwan mengelompokkannya menjadi 3 pola dengan tanda (+), (0), dan (−): (1) MUTUALISME (+ / +) saat KEDUANYA untung, (2) KOMENSALISME (+ / 0) saat SATU untung sementara inangnya TIDAK dirugikan maupun diuntungkan, dan (3) PARASITISME (+ / −) saat SATU mengambil untung sambil MERUGIKAN inangnya!',
      },
      comparisonTable: {
        title: { en: '3 Types of Symbiosis with Indonesian Nature Examples', id: 'Perbandingan 3 Jenis Simbiosis & Contoh Alami Nusantara' },
        headers: [
          { en: 'Symbiosis Type', id: 'Jenis Simbiosis' },
          { en: 'Outcome Score', id: 'Dampak (+ / 0 / −)' },
          { en: 'Classic Examples', id: 'Contoh Terkenal' },
        ],
        rows: [
          [
            { en: 'Mutualism (Mutualisme)', id: 'Mutualisme' },
            { en: 'Both benefit (+ / +)', id: 'Keduanya untung (+ / +)' },
            { en: 'Starling bird & buffalo, Bee & flower, Clownfish & sea anemone', id: 'Burung jalak & kerbau, Lebah & bunga, Ikan badut & anemon laut' },
          ],
          [
            { en: 'Commensalism (Komensalisme)', id: 'Komensalisme' },
            { en: 'One benefits, host unaffected (+ / 0)', id: 'Satu untung, inang netral (+ / 0)' },
            { en: 'Orchid on mango branch, Remora fish swimming beside shark', id: 'Anggrek menempel di dahan mangga, Ikan remora di dekat hiu' },
          ],
          [
            { en: 'Parasitism (Parasitisme)', id: 'Parasitisme' },
            { en: 'Parasite wins, host harmed (+ / −)', id: 'Parasit untung, inang rugi (+ / −)' },
            { en: 'Rafflesia arnoldii on Tetrastigma vine, Mistletoe (Benalu), Mosquito & human', id: 'Bunga Rafflesia pada akar liana, Benalu di pohon mangga, Nyamuk & manusia' },
          ],
        ],
      },
      realWorldExample: {
        en: 'Indonesia’s giant Rafflesia arnoldii flower in Bengkulu rainforests has NO green leaves or roots — it is a parasitic plant tapping water & sugar from a forest vine host!',
        id: 'Bunga raksasa Rafflesia arnoldii di hutan Bengkulu tidak punya daun hijau untuk fotosintesis — ia hidup sebagai parasit yang menyerap sari makanan dari tumbuhan inang liana!',
      },
      funFact: {
        en: 'Even inside YOUR OWN human tummy live billions of friendly gut bacteria in Mutualism (+ / +) — they get a warm home while helping digest food and make vitamins!',
        id: 'Di dalam usus besarmu pun hidup miliaran bakteri baik dalam Simbiosis Mutualisme (+ / +) — mereka mendapat tempat tinggal sementara membantumu menghasilkan vitamin K!',
      },
      quickCheck: {
        question: {
          en: 'A wild orchid perches high on a mango tree branch to reach bright sunlight while making its own food by photosynthesis. Which symbiosis is this?',
          id: 'Anggrek liar menempel di dahan tinggi pohon mangga agar terjangkau sinar matahari, namun tetap berfotosintesis sendiri tanpa mencuri makanan mangga. Simbiosis apa ini?',
        },
        options: [
          { en: 'Commensalism (+ / 0) — the orchid benefits while the mango tree is unharmed.', id: 'Komensalisme (+ / 0) — anggrek untung mendapat cahaya dan pohon mangga tidak dirugikan.' },
          { en: 'Parasitism (+ / −) — the orchid kills the mango tree.', id: 'Parasitisme (+ / −) — anggrek merugikan pohon mangga.' },
          { en: 'Mutualism (+ / +) — the orchid feeds the mango tree.', id: 'Mutualisme (+ / +) — anggrek memberi makan pohon mangga.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spot on! Orchids only borrow space (Commensalism), unlike Benalu (mistletoe) which pierces the tree’s phloem to steal sap (Parasitism)!',
          id: 'Tepat! Anggrek hanya menumpang tempat (Komensalisme), berbeda dari Benalu yang menusuk batang untuk mencuri makanan inang (Parasitisme)!',
        },
      },
    },

    // =========================================================================
    // LESSON 5: 3D CUTAWAY WATER CYCLE (MERDEKA BAB 4 & CAMBRIDGE 5ESc.01!)
    // =========================================================================
    {
      id: 'ec-5',
      title: {
        en: '5. 3D Cutaway Water Cycle: From Ocean to Clouds & Aquifers!',
        id: '5. Diorama 3D Cutaway Siklus Air: Laut, Awan, Hujan & Air Tanah!',
      },
      badge: { en: 'Lesson 5 • Earth’s Water Cycle', id: 'Pelajaran 5 • Siklus Air Bumi' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 4 Topik B • Cambridge 5ESc.01',
        id: 'Merdeka IPAS Kls 5 Bab 4 Topik B • Cambridge 5ESc.01',
      },
      diagramId: 'eco-watercycle-3d',
      body: {
        en: 'Earth never makes brand-new water — instead, the SUN’s heat energy recycles the exact same water endlessly through the WATER CYCLE (Siklus Air)! (1) EVAPORATION (Evaporasi): sunlight heats oceans, rivers, and lakes so liquid turns into invisible rising water vapor. (2) TRANSPIRATION (Transpirasi): rainforest trees release extra water vapor through tiny leaf stomata! (3) CONDENSATION (Kondensasi): high in the chilly sky, vapor cools back into tiny water droplets forming CLOUDS. (4) PRECIPITATION (Presipitasi): heavy droplets fall as rain or snow. (5) INFILTRATION & RUNOFF: forest soil soaks rainwater underground into blue AQUIFERS (air tanah) while rivers flow smoothly back to the sea!',
        id: 'Bumi tidak pernah menciptakan air baru — energi panas MATAHARI mendaur ulang air yang sama terus-menerus dalam SIKLUS AIR! (1) EVAPORASI: panas matahari menguapkan air laut, sungai, dan danau menjadi uap air naik ke langit. (2) TRANSPIRASI: pepohonan hutan ikut melepaskan uap air lewat stomata daun! (3) KONDENSASI: di langit tinggi yang dingin, uap air mengembun menjadi jutaan titik air membentuk AWAN. (4) PRESIPITASI: titik air berat jatuh ke Bumi sebagai hujan/salju. (5) INFILTRASI & ALIRAN: tanah hutan menyerap air hujan menjadi cadangan AIR TANAH sementara sungai mengalir kembali ke laut!',
      },
      keyPoints: [
        {
          emoji: '🌍',
          label: { en: 'Earth’s 3 Outer Spheres (Merdeka Bab 4 Topik A)', id: '3 Lapisan Luar Bumi (Litosfer, Hidrosfer, Atmosfer)' },
          detail: {
            en: 'The Water Cycle connects all 3 outer spheres: HYDROSPHERE (oceans, rivers & groundwater), ATMOSPHERE (air & clouds), and LITHOSPHERE (mountains, rocks & soil)!',
            id: 'Siklus Air menghubungkan ketiga lapisan luar Bumi: HIDROSFER (laut, sungai & air tanah), ATMOSFER (udara & awan), dan LITOSFER (gunung, batuan & tanah)!',
          },
        },
        {
          emoji: '💧',
          label: { en: 'Why Saving Freshwater Matters', id: 'Mengapa Kita Wajib Menghemat Air Bersih' },
          detail: {
            en: 'Even though 71% of Earth is water, 97% is salty ocean and ~2% is frozen glaciers — leaving LESS THAN 1% easily available as liquid freshwater for 8 billion humans!',
            id: 'Walau 71% Bumi tertutup air, 97% berupa air laut asin dan ~2% membeku di kutub — tersisa KURANG DARI 1% air tawar cair bagi seluruh umat manusia!',
          },
        },
      ],
      realWorldExample: {
        en: 'When rain falls on a lush mountain forest like Mount Gede Pangrango in West Java, spongy tree roots soak water deep into underground aquifers that supply clean spring water even during the dry season!',
        id: 'Saat hujan turun di hutan pegunungan seperti Gunung Gede Pangrango, akar pepohonan menyerap air ke lapisan air tanah yang memasok mata air jernih bahkan saat musim kemarau!',
      },
      funFact: {
        en: 'One single giant tropical rainforest tree can pump over 400 liters of water vapor into the sky every sunny day through Transpiration — creating "flying rivers" of rain clouds!',
        id: 'Satu pohon besar di hutan hujan tropis dapat menguapkan lebih dari 400 liter air ke langit tiap hari cerah lewat Transpirasi — membentuk "sungai awan terbang"!',
      },
      quickCheck: {
        question: {
          en: 'Which energy source powers Evaporation and keeps Earth’s Water Cycle running non-stop?',
          id: 'Sumber energi manakah yang menggerakkan Evaporasi dan menjaga Siklus Air Bumi terus berputar tanpa henti?',
        },
        options: [
          { en: 'Heat and light energy from the Sun.', id: 'Energi panas dan cahaya dari Matahari.' },
          { en: 'Ocean fish swimming upward.', id: 'Gerakan ikan berenang ke permukaan.' },
          { en: 'Concrete roads heating underground rocks.', id: 'Jalan beton memanaskan batuan bawah tanah.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Solar thermal energy evaporates ocean & river water to start the entire Water Cycle!',
          id: 'Energi panas Matahari menguapkan air laut dan sungai sebagai penggerak utama Siklus Air!',
        },
      },
    },

    // =========================================================================
    // LESSON 6: BIOACCUMULATION, MICROPLASTICS & ECOSYSTEM STEWARDSHIP
    // =========================================================================
    {
      id: 'ec-6',
      title: {
        en: '6. Bioaccumulation, Plastic Pollution & Protecting Nature',
        id: '6. Bioakumulasi Racun, Polusi Plastik & Pelestarian Alam',
      },
      badge: { en: 'Lesson 6 • Cambridge 6Be.02', id: 'Pelajaran 6 • Bahaya Polusi' },
      standardTag: {
        en: 'Cambridge 6Be.02 (Toxic Substances in Food Chains) • Merdeka Bab 2 Topik C',
        id: 'Cambridge 6Be.02 (Bioakumulasi Rantai Makanan) • Merdeka Bab 2 Topik C',
      },
      body: {
        en: 'What happens when toxic farm pesticides or tiny ocean MICROPLASTICS enter a food chain? Unlike food energy (which shrinks up the pyramid), persistent toxins CANNOT be broken down — so they BUILD UP more and more at every step! Scientists call this BIOACCUMULATION (Bioakumulasi). One plankton absorbs 1 tiny toxin speck → a small fish eats 5 plankton (5× toxin!) → a tuna eats 5 small fish (25× toxin!) → a sea eagle or human eating tuna receives a dangerous concentrated dose!',
        id: 'Apa jadinya jika pestisida kimia beracun atau MIKROPLASTIK laut masuk ke rantai makanan? Berbeda dari energi makanan yang makin kecil, zat beracun sulit terurai sehingga justru MENUMPUK semakin pekat di tiap tingkat! Ilmuwan menyebutnya BIOAKUMULASI. Satu plankton menyerap 1 butir racun → ikan kecil makan 5 plankton (5× racun!) → ikan tuna makan 5 ikan kecil (25× racun!) → elang laut atau manusia di puncak menerima dosis racun paling berbahaya!',
      },
      keyPoints: [
        {
          emoji: '🌊',
          label: { en: 'Protecting Indonesia’s Mangroves, Coral Reefs & Rivers', id: 'Aksi Nyata Menjaga Mangrove, Karang & Sungai Nusantara' },
          detail: {
            en: '1) Bring a reusable bottle & cloth bag (3R: Reduce, Reuse, Recycle!), 2) Never toss plastic wrappers into drains/rivers, 3) Support mangrove replanting along coasts, 4) Prefer natural pest control over heavy chemical sprays!',
            id: '1) Bawa botol minum & tas kain (3R: Reduce, Reuse, Recycle!), 2) Jangan buang sampah plastik ke selokan/sungai, 3) Dukung penanaman bakau (mangrove) pesisir, 4) Gunakan pengendalian hama alami ramah lingkungan!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '"Dropping just a tiny bit of plastic or pesticide into a river only hurts the tiny plankton!"',
          id: '"Membuang sedikit plastik atau racun ke sungai hanya memengaruhi ikan kecil saja!"',
        },
        truth: {
          en: 'Because of BIOACCUMULATION, toxins multiply up every link of the food web — hurting big predator fish, seabirds, and even humans at the top!',
          id: 'Akibat BIOAKUMULASI, racun menumpuk berlipat ganda di tiap tingkat jaring makanan — paling parah merugikan predator puncak hingga manusia!',
        },
      },
      realWorldExample: {
        en: 'Test how microplastic concentration jumps from 1× in Plankton up to 125× in Sea Eagles inside Chapter 7’s upgraded Virtual Lab (`☣️ Bioaccumulation` tab)!',
        id: 'Lihat sendiri bagaimana kadar mikroplastik melonjak dari 1× di Plankton hingga 125× di Elang Laut pada tab baru `☣️ Bioaccumulation` di Virtual Lab Bab 7!',
      },
      funFact: {
        en: 'Mangrove forests store up to 4 times more carbon dioxide per hectare than land rainforests — making Indonesian mangroves global climate superheroes!',
        id: 'Hutan mangrove menyimpan karbon dioksida hingga 4 kali lebih banyak per hektare dibanding hutan darat — menjadikan mangrove Indonesia pahlawan iklim dunia!',
      },
      quickCheck: {
        question: {
          en: 'In an ocean food chain (`Plankton → Sardine → Tuna → Sea Eagle`) polluted by toxic mercury or microplastics, which organism ends up with the HIGHEST concentration of toxins?',
          id: 'Pada rantai makanan laut (`Plankton → Ikan Sarden → Tuna → Elang Laut`) yang tercemar racun/mikroplastik, makhluk mana yang menimbun kadar racun PALING TINGGI?',
        },
        options: [
          { en: 'The Sea Eagle (Apex Predator at the top of the food chain).', id: 'Elang Laut (Predator Puncak di tingkat teratas rantai makanan).' },
          { en: 'Only the Plankton at the bottom.', id: 'Hanya Plankton di bagian paling bawah.' },
          { en: 'The toxins vanish completely inside sardines.', id: 'Racunnya menghilang total di tubuh sarden.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Cambridge 6Be.02 mastery! Toxins accumulate and magnify at each step, hitting top predators hardest!',
          id: 'Hebat! Melalui Bioakumulasi, racun menumpuk berlipat ganda di tiap tingkat sehingga paling pekat di predator puncak!',
        },
      },
    },

    // =========================================================================
    // LESSON 7: CAMBRIDGE FAIR TEST — SOIL INFILTRATION & FLOOD PREVENTION
    // =========================================================================
    {
      id: 'ec-7',
      title: {
        en: '7. Cambridge Fair Test: Forest Soil vs. Concrete Flood Test',
        id: '7. Uji Adil Cambridge: Daya Serap Tanah Hutan vs. Beton Kota',
      },
      badge: { en: 'Lesson 7 • Flood Science', id: 'Pelajaran 7 • Uji Adil Banjir' },
      standardTag: {
        en: 'Cambridge Scientific Enquiry (5TWSp & 5ESc) • Merdeka Biopori',
        id: 'Cambridge Scientific Enquiry • Solusi Banjir & Biopori Merdeka',
      },
      body: {
        en: 'Why do tropical cities with concrete roads flood rapidly during heavy storms while forest hills stay steady? We can test this with a classic Cambridge FAIR TEST! Pour the exact same 200 mL of simulated "rainwater" onto 4 different surface trays tilted at the same 10° slope: (1) Lush Forest Humus with Tree Roots, (2) Grass Turf Lawn, (3) Bare Compacted Clay, and (4) Sealed Concrete Slab — then measure how much water soaks IN (Infiltration) vs. rushes OFF (Flood Runoff)!',
        id: 'Mengapa kota penuh beton cepat kebanjiran saat hujan deras sementara bukit berhutan tetap aman? Kita bisa membuktikannya dengan UJI ADIL Cambridge! Tuangkan volume "hujan" yang sama persis (200 mL) ke 4 baki permukaan dengan kemiringan sama 10°: (1) Tanah Humus Hutan berakar, (2) Rumput Taman, (3) Tanah Liat Gundul, dan (4) Lapisan Beton — lalu ukur berapa mL air yang meresap (Infiltrasi) vs. mengalir deras di permukaan (Limpasan Banjir)!',
      },
      comparisonTable: {
        title: { en: 'Sample Fair-Test Results: 200 mL Simulated Rainwater Test', id: 'Contoh Data Uji Adil: Daya Serap 200 mL Air Hujan Buatan' },
        headers: [
          { en: 'Ground Surface (Change)', id: 'Permukaan Tanah (Diubah)' },
          { en: 'Water Absorbed (Infiltration)', id: 'Air Meresap (Infiltrasi)' },
          { en: 'Surface Flood Runoff', id: 'Limpasan Permukaan (Banjir)' },
        ],
        rows: [
          [
            { en: 'Forest Humus + Roots + Biopori', id: 'Tanah Humus Hutan + Akar + Biopori' },
            { en: '170 mL (85% soaked cleanly!)', id: '170 mL (85% meresap jernih!)' },
            { en: '30 mL (Clear slow trickle)', id: '30 mL (Aliran kecil jernih)' },
          ],
          [
            { en: 'Green Grass Garden', id: 'Halaman Rumput Hijau' },
            { en: '130 mL (65% absorbed)', id: '130 mL (65% meresap)' },
            { en: '70 mL (Low runoff)', id: '70 mL (Limpasan kecil)' },
          ],
          [
            { en: 'Bare Deforested Clay', id: 'Tanah Gundul Tanpa Pohon' },
            { en: '45 mL (22% absorbed)', id: '45 mL (22% meresap)' },
            { en: '155 mL (Muddy erosion!)', id: '155 mL (Keruh & rawan longsor!)' },
          ],
          [
            { en: 'Sealed Solid Concrete', id: 'Beton / Aspal Padat' },
            { en: '0 mL (0% — Blocked!)', id: '0 mL (0% — Tertutup rapat!)' },
            { en: '200 mL (100% instant flash flood!)', id: '200 mL (100% langsung tergenang banjir!)' },
          ],
        ],
      },
      miniActivity: {
        title: { en: 'Schoolyard Biopori & Mini Terrarium Challenge', id: 'Proyek Mini Siklus Air & Lubang Biopori Sekolah' },
        materials: { en: '1 clear jar, 100 mL water, plastic wrap, rubber band, small pebble', id: '1 toples kaca bening, 100 mL air, plastik penutup, karet gelang, kerikil kecil' },
        steps: [
          { en: 'Pour 100 mL warm water into the clear jar and seal the top tightly with plastic wrap + rubber band.', id: 'Tuangkan 100 mL air hangat ke toples bening lalu tutup rapat dengan plastik bening & karet gelang.' },
          { en: 'Place a small pebble in the center of the plastic lid and set the jar in bright sunlight for 30 minutes.', id: 'Letakkan kerikil kecil di tengah plastik tutup lalu jemur di bawah sinar matahari selama 30 menit.' },
          { en: 'Watch Evaporation fog the lid, Condensation form droplets, and "mini rain" Precipitation drip straight back down!', id: 'Amati Evaporasi mengembunkan plastik, Kondensasi membentuk titik air, dan "hujan mini" Presipitasi menetes kembali!' },
        ],
      },
      realWorldExample: {
        en: 'Indonesian schools and neighborhoods drill cylindrical BIOPORI holes filled with fallen leaves into yards — earthworms tunnel out from the leaves creating tiny channels that drink rainwater fast!',
        id: 'Banyak sekolah dan perumahan di Indonesia membuat LUBANG RESAPAN BIOPORI berisi daun kering — cacing tanah membuat pori-pori alami sehingga air hujan cepat meresap menjadi cadangan air tanah!',
      },
      funFact: {
        en: 'Just ONE square meter of healthy green soil with earthworm tunnels can soak up dozens of liters of tropical monsoon rain per hour!',
        id: 'Satu meter persegi tanah hijau sehat berlubang cacing mampu menyerap puluhan liter air hujan tropis setiap jam!',
      },
      quickCheck: {
        question: {
          en: 'Look at the Fair-Test table above: why did the Bare Deforested Clay tray produce muddy runoff while the Forest Humus tray stayed clear and absorbed 170 mL?',
          id: 'Lihat tabel Uji Adil di atas: mengapa baki Tanah Gundul menghasilkan limpasan keruh sedangkan Tanah Hutan menyerap 170 mL dengan jernih?',
        },
        options: [
          { en: 'Plant roots hold soil firmly against erosion and porous humus absorbs rainwater like a sponge.', id: 'Akar tumbuhan mengikat tanah agar tidak longsor/erosi dan humus berpori menyerap air hujan seperti spons.' },
          { en: 'Forest soil evaporates 100% of rain in 1 second.', id: 'Tanah hutan menguapkan 100% hujan dalam 1 detik.' },
          { en: 'Because concrete absorbs more water than trees.', id: 'Karena beton menyerap air lebih banyak daripada pohon.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Exactly! Tree roots anchor soil against landslides while spongy porous humus maximizes clean Infiltration!',
          id: 'Tepat sekali! Akar pohon menahan erosi & longsor sementara humus berpori memaksimalkan Infiltrasi air bersih!',
        },
      },
    },
  ],
  videos: [
    {
      id: 'vid-foodchain-cck',
      youtubeId: 'MuKs9o1s8h8',
      title: { en: 'Fabulous Food Chains — Producers, Consumers & Energy!', id: 'Rantai Makanan Hebat — Produsen, Konsumen & Energi!' },
      channel: 'Crash Course Kids',
      duration: '4 min',
      summary: { en: 'Sabrina explains how solar energy moves from plants up through herbivores, carnivores, and decomposers in living ecosystems!', id: 'Penjelasan seru tentang aliran energi matahari dari tumbuhan ke herbivora, karnivora, hingga pengurai di ekosistem!' },
      watchQuestions: [
        { en: 'Where does almost all energy in a food chain originally come from?', id: 'Dari manakah asal mula hampir seluruh energi dalam rantai makanan?' },
        { en: 'Why are green plants called "Producers"?', id: 'Mengapa tumbuhan hijau disebut "Produsen"?' },
        { en: 'What vital job do Decomposers perform at the end of a food chain?', id: 'Apa tugas penting Pengurai di akhir rantai makanan?' },
      ],
    },
    {
      id: 'vid-watercycle-binocs',
      youtubeId: 'ncORPosDrjI',
      title: { en: 'The Water Cycle — Evaporation, Condensation & Rain!', id: 'Siklus Air — Evaporasi, Kondensasi & Hujan!' },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '3 min',
      summary: { en: 'Follow a water droplet’s magical journey with Dr. Binocs as it rises into clouds, falls as rain, and returns to rivers and seas!', id: 'Ikuti petualangan tetes air bersama Dr. Binocs naik menjadi awan, turun sebagai hujan, dan kembali ke sungai serta laut!' },
      watchQuestions: [
        { en: 'What energy source heats ocean water to start Evaporation?', id: 'Sumber energi apa yang memanaskan air laut untuk memulai Evaporasi?' },
        { en: 'How do fluffy clouds form high up in the cool sky?', id: 'Bagaimana awan terbentuk di langit yang sejuk?' },
        { en: 'Why does rainwater soaking into soil (Infiltration) help prevent floods?', id: 'Mengapa air hujan yang meresap ke tanah (Infiltrasi) membantu mencegah banjir?' },
      ],
    },
  ],
  fairTest: {
    investigationTitle: {
      en: 'Cambridge Fair Test: Forest Soil vs. Concrete Rainwater Infiltration',
      id: 'Uji Adil Cambridge: Perbandingan Daya Serap Air Hutan vs. Beton',
    },
    question: {
      en: 'How does changing ground surface cover (forest humus, grass, bare clay, concrete) affect how much rainwater infiltrates vs. runs off as floodwater?',
      id: 'Bagaimana perbedaan penutup permukaan tanah (humus hutan, rumput, tanah gundul, beton) memengaruhi volume air hujan yang meresap vs. limpasan banjir?',
    },
    changeVar: {
      en: 'Ground surface material in the tray (Forest Humus, Grass Turf, Bare Clay, Concrete)',
      id: 'Jenis penutup permukaan tanah di baki (Humus Hutan, Rumput, Tanah Gundul, Beton)',
    },
    measureVar: {
      en: 'Volume of water infiltrated (mL) vs. surface flood runoff collected in a measuring cylinder (mL)',
      id: 'Volume air meresap (mL) vs. limpasan banjir permukaan yang tertampung di gelas ukur (mL)',
    },
    keepSameVars: [
      { en: 'Exact same volume of simulated rainwater (200 mL) poured at the same steady rate', id: 'Volume air hujan buatan yang sama persis (200 mL) dituang dengan kecepatan sama' },
      { en: 'Exact same tray size and same 10° slope angle', id: 'Ukuran baki dan sudut kemiringan yang sama persis (10°)' },
      { en: 'Exact same waiting time (3 minutes) before reading the measuring cylinder', id: 'Waktu tunggu pengukuran yang sama (3 menit)' },
    ],
    predictionPrompt: {
      en: 'I predict Forest Humus with roots will infiltrate the most clear water while Concrete will create 100% instant flood runoff!',
      id: 'Aku memprediksi Tanah Humus Hutan berakar menyerap air jernih terbanyak sedangkan Beton menghasilkan 100% limpasan banjir langsung!',
    },
    conclusion: {
      en: 'Tree roots, spongy humus, and Biopori channels maximize clean groundwater infiltration and hold soil against erosion — keeping cities safe from floods!',
      id: 'Akar pohon, humus berpori, dan lubang Biopori memaksimalkan infiltrasi air tanah dan menahan erosi — menjaga kota aman dari banjir!',
    },
  },
  vocab: [
    { termEn: 'Ecosystem', termId: 'Ekosistem', pronunciation: '/ˈiː.kəʊˌsɪs.təm/', definition: { en: 'A living community interacting with non-living abiotic factors in a habitat.', id: 'Hubungan timbal balik antara makhluk hidup (biotik) dan lingkungan tak hidup (abiotik).' }, example: { en: 'Raja Ampat coral reefs are a vibrant marine ecosystem.', id: 'Terumbu karang Raja Ampat adalah ekosistem laut yang kaya.' }, emoji: '🪸' },
    { termEn: 'Biotic & Abiotic', termId: 'Biotik & Abiotik', pronunciation: '/baɪˈɒt.ɪk/', definition: { en: 'Biotic = all living things; Abiotic = non-living factors (sunlight, water, soil, temperature).', id: 'Biotik = semua makhluk hidup; Abiotik = faktor tak hidup (cahaya, air, tanah, suhu).' }, example: { en: 'Frogs are biotic; pond water is abiotic.', id: 'Katak adalah biotik; air kolam adalah abiotik.' }, emoji: '🐸' },
    { termEn: 'Producer', termId: 'Produsen', pronunciation: '/prəˈdjuː.sər/', definition: { en: 'Green plants & algae that trap sunlight via photosynthesis to form the base of every food web.', id: 'Tumbuhan hijau & alga yang berfotosintesis sebagai dasar semua jaring makanan.' }, example: { en: 'Rice plants (Padi) are the main producer in Indonesian paddies.', id: 'Tanaman padi adalah produsen utama di ekosistem sawah.' }, emoji: '🌾' },
    { termEn: 'Food Web', termId: 'Jaring-Jaring Makanan', pronunciation: '/fuːd web/', definition: { en: 'Many overlapping food chains interconnected inside one ecosystem.', id: 'Gabungan beberapa rantai makanan yang saling terhubung dalam satu ekosistem.' }, example: { en: 'Snakes eat both frogs and rats in a rice-field food web.', id: 'Ular memakan katak sekaligus tikus di jaring makanan sawah.' }, emoji: '🕸️' },
    { termEn: 'Energy Pyramid', termId: 'Piramida Energi', pronunciation: '/ˈen.ə.dʒi ˈpɪr.ə.mɪd/', definition: { en: 'Diagram showing only ~10% of energy passes up each level from wide plant base to few top predators.', id: 'Diagram yang menunjukkan hanya ~10% energi naik tiap tingkat dari produsen melimpah ke sedikit predator puncak.' }, example: { en: 'An energy pyramid explains why eagles are far rarer than rice plants.', id: 'Piramida energi menjelaskan mengapa elang jauh lebih sedikit daripada padi.' }, emoji: '🔺' },
    { termEn: 'Decomposer', termId: 'Pengurai / Dekomposer', pronunciation: '/ˌdiː.kəmˈpəʊ.zər/', definition: { en: 'Fungi, bacteria, and earthworms breaking dead matter back into fertile soil humus.', id: 'Jamur, bakteri, dan cacing yang menguraikan sisa makhluk hidup kembali menjadi zat hara.' }, example: { en: 'Mushrooms decompose fallen leaves into rich soil nutrients.', id: 'Jamur menguraikan daun gugur menjadi humus subur.' }, emoji: '🍄' },
    { termEn: 'Mutualism', termId: 'Simbiosis Mutualisme', pronunciation: '/ˈmjuː.tʃu.ə.lɪ.zəm/', definition: { en: 'Symbiosis where BOTH species benefit (+ / +).', id: 'Hubungan dua makhluk hidup yang saling menguntungkan (+ / +).' }, example: { en: 'Starling birds eating buffalo ticks is classic mutualism.', id: 'Burung jalak memakan kutu kerbau adalah simbiosis mutualisme.' }, emoji: '🐃' },
    { termEn: 'Commensalism', termId: 'Simbiosis Komensalisme', pronunciation: '/kəˈmen.sə.lɪ.zəm/', definition: { en: 'Symbiosis where ONE benefits while the host is neither helped nor harmed (+ / 0).', id: 'Hubungan satu pihak untung sementara inangnya tidak dirugikan maupun diuntungkan (+ / 0).' }, example: { en: 'Orchids perched on mango tree branches show commensalism.', id: 'Anggrek yang menempel di dahan mangga adalah komensalisme.' }, emoji: '🌺' },
    { termEn: 'Parasitism', termId: 'Simbiosis Parasitisme', pronunciation: '/ˈpær.ə.saɪ.tɪ.zəm/', definition: { en: 'Symbiosis where one organism benefits by HARMING its host (+ / −).', id: 'Hubungan satu pihak untung sambil MERUGIKAN inangnya (+ / −).' }, example: { en: 'Benalu (mistletoe) stealing sap from mango trees is parasitism.', id: 'Benalu yang mengisap sari makanan pohon mangga adalah parasitisme.' }, emoji: '🦟' },
    { termEn: 'Evaporation & Transpiration', termId: 'Evaporasi & Transpirasi', pronunciation: '/ɪˌvæp.əˈreɪ.ʃən/', definition: { en: 'Sun warming liquid water from oceans (Evaporation) & trees releasing vapor from leaves (Transpiration).', id: 'Penguapan air laut/sungai oleh Matahari (Evaporasi) & penguapan air dari daun tumbuhan (Transpirasi).' }, example: { en: 'Rainforest trees boost clouds via transpiration.', id: 'Pohon hutan memperkaya awan hujan lewat transpirasi.' }, emoji: '☀️' },
    { termEn: 'Condensation', termId: 'Kondensasi (Mengembun)', pronunciation: '/ˌkɒn.denˈseɪ.ʃən/', definition: { en: 'Cooling rising water vapor turning back into tiny cloud droplets high in the sky.', id: 'Uap air yang mendingin di langit tinggi lalu mengembun membentuk awan.' }, example: { en: 'Clouds appear in the sky because of condensation.', id: 'Awan terbentuk di langit akibat proses kondensasi.' }, emoji: '☁️' },
    { termEn: 'Precipitation', termId: 'Presipitasi (Hujan)', pronunciation: '/prɪˌsɪp.ɪˈteɪ.ʃən/', definition: { en: 'Heavy cloud droplets falling back to Earth as rain, hail, or snow.', id: 'Turunnya air dari awan ke permukaan Bumi berupa hujan, hujan es, atau salju.' }, example: { en: 'Monsoon rainstorms bring heavy precipitation across Indonesia.', id: 'Musim penghujan membawa presipitasi tinggi di Indonesia.' }, emoji: '🌧️' },
    { termEn: 'Infiltration & Aquifer', termId: 'Infiltrasi & Air Tanah', pronunciation: '/ˌɪn.fɪlˈtreɪ.ʃən/', definition: { en: 'Rainwater soaking through soil & rocks into underground groundwater reserves.', id: 'Peresapan air hujan melewati tanah & batuan menuju cadangan air tanah (akuifer).' }, example: { en: 'Tree roots and Biopori holes boost clean infiltration.', id: 'Akar pohon dan lubang Biopori mempercepat infiltrasi air bersih.' }, emoji: '🌳' },
    { termEn: 'Bioaccumulation', termId: 'Bioakumulasi', pronunciation: '/ˌbaɪ.əʊ.əˌkjuː.mjʊˈleɪ.ʃən/', definition: { en: 'Build-up of persistent toxins or microplastics growing more concentrated up a food chain.', id: 'Penumpukan racun atau mikroplastik yang makin pekat di setiap tingkat rantai makanan.' }, example: { en: 'Bioaccumulation puts apex sea eagles and tuna at high risk from pollution.', id: 'Bioakumulasi membuat ikan tuna dan elang laut paling berisiko terkena racun plastik.' }, emoji: '☣️' },
  ],
  quiz: [
    {
      id: 'q-ec-1', chapterId: 'ecosystems-earth', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which sequence shows a CORRECT rice-field food chain with accurate energy-transfer arrows?', id: 'Urutan manakah yang menunjukkan rantai makanan sawah dan arah panah energi yang BENAR?' },
      options: [
        { en: 'Rice plant → Grasshopper → Frog → Snake → Eagle', id: 'Padi → Belalang → Katak → Ular → Elang' },
        { en: 'Eagle → Snake → Frog → Rice plant', id: 'Elang → Ular → Katak → Padi' },
        { en: 'Frog → Rice plant → Eagle → Grasshopper', id: 'Katak → Padi → Elang → Belalang' },
        { en: 'Snake → Grasshopper → Sun → Rice plant', id: 'Ular → Belalang → Matahari → Padi' },
      ],
      correctIndex: 0,
      explanation: { en: 'Food chains always begin with a green Producer (Rice), with arrows pointing from food → eater!', id: 'Rantai makanan selalu berawal dari Produsen hijau (Padi), dengan panah menunjuk dari yang dimakan → pemakan!' },
    },
    {
      id: 'q-ec-2', chapterId: 'ecosystems-earth', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which group lists ONLY Abiotic (non-living) components of a pond ecosystem?', id: 'Kelompok manakah yang HANYA memuat komponen Abiotik (tak hidup) di ekosistem kolam?' },
      options: [
        { en: 'Sunlight, water, temperature, and smooth pebbles.', id: 'Cahaya matahari, air, suhu, dan batu kerikil.' },
        { en: 'Frogs, water lilies, fish, and dragonflies.', id: 'Katak, teratai, ikan, dan capung.' },
        { en: 'Soil bacteria, algae, and rocks.', id: 'Bakteri tanah, alga, dan batu.' },
        { en: 'Turtles, snails, and sand.', id: 'Kura-kura, siput, dan pasir.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Sunlight, water, temperature, and rocks are all non-living Abiotic factors!', id: 'Cahaya, air, suhu, dan batu semuanya komponen tak hidup (Abiotik)!' },
    },
    {
      id: 'q-ec-3', chapterId: 'ecosystems-earth', type: 'concept', difficulty: 'Scientist',
      question: { en: 'In an Energy Pyramid, why must there be THOUSANDS of rice plants to support just 1 or 2 eagles at the top?', id: 'Pada Piramida Energi, mengapa harus ada RIBUAN tanaman padi untuk menopang hanya 1–2 ekor elang di puncak?' },
      options: [
        { en: 'Each level uses ~90% of its energy for life activities, passing only ~10% up to the next predator.', id: 'Setiap tingkat memakai ~90% energinya untuk aktivitas hidup dan hanya meneruskan ~10% ke tingkat atasnya.' },
        { en: 'Eagles eat rice stalks directly every morning.', id: 'Elang memakan batang padi secara langsung tiap pagi.' },
        { en: 'Energy doubles every time an animal is eaten.', id: 'Energi berlipat dua setiap kali hewan dimakan.' },
        { en: 'Plants do not need sunlight.', id: 'Tumbuhan tidak membutuhkan cahaya matahari.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Because energy shrinks sharply up the Energy Pyramid (~10% per step), producers must outnumber top predators vastly!', id: 'Karena energi terus berkurang di tiap jenjang Piramida Energi (~10% per tingkat), produsen harus jauh lebih banyak daripada predator puncak!' },
    },
    {
      id: 'q-ec-4', chapterId: 'ecosystems-earth', type: 'cambridge-enquiry', difficulty: 'Scientist',
      question: { en: 'In the food web `Rice → Field Rat → Rice Snake → Eagle`, what happens FIRST if hunters remove almost all Rice Snakes?', id: 'Pada jaring makanan `Padi → Tikus Sawah → Ular Sawah → Elang`, apa dampak PERTAMA jika pemburu menghabiskan hampir semua Ular Sawah?' },
      options: [
        { en: 'Field rat populations explode rapidly and destroy farmers’ rice crops!', id: 'Populasi tikus sawah meledak drastis dan merusak panen padi petani!' },
        { en: 'Rice crops suddenly grow ten times faster.', id: 'Panen padi mendadak tumbuh sepuluh kali lebih subur.' },
        { en: 'Eagles turn into herbivores.', id: 'Elang berubah menjadi herbivora pemakan rumput.' },
        { en: 'Rain stops falling in the village.', id: 'Hujan berhenti turun di desa.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Removing a key predator causes a prey explosion (domino effect) that disrupts the entire ecosystem!', id: 'Hilangnya pemangsa utama memicu ledakan hama mangsa (efek domino) yang merusak keseimbangan sawah!' },
    },
    {
      id: 'q-ec-5', chapterId: 'ecosystems-earth', type: 'concept', difficulty: 'Scientist',
      question: { en: 'What essential job do Mushrooms, Soil Bacteria, and Earthworms perform in every ecosystem?', id: 'Peran penting apakah yang dijalankan Jamur, Bakteri Tanah, dan Cacing Tanah di setiap ekosistem?' },
      options: [
        { en: 'Decomposers — breaking dead leaves & organisms back into fertile nutrients for plants.', id: 'Pengurai (Dekomposer) — menguraikan sisa makhluk hidup kembali menjadi zat hara subur bagi tumbuhan.' },
        { en: 'Apex predators hunting hawks.', id: 'Predator puncak pemburu elang.' },
        { en: 'Blocking groundwater infiltration.', id: 'Menghalangi peresapan air tanah.' },
        { en: 'Producing plastic waste.', id: 'Menghasilkan limbah plastik.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Decomposers close nature’s nutrient loop so dead organic matter becomes rich humus!', id: 'Pengurai menutup siklus nutrisi alam sehingga daun gugur dan sisa organik kembali jadi humus subur!' },
    },
    {
      id: 'q-ec-6', chapterId: 'ecosystems-earth', type: 'application', difficulty: 'Explorer',
      question: { en: 'An orchid grows high on a mango tree branch to get sunlight without stealing food from the mango tree. Which symbiosis is this?', id: 'Anggrek menempel di dahan mangga agar mendapat cahaya tanpa mencuri makanan pohon mangga. Simbiosis apakah ini?' },
      options: [
        { en: 'Commensalism (+ / 0)', id: 'Komensalisme (+ / 0)' },
        { en: 'Parasitism (+ / −)', id: 'Parasitisme (+ / −)' },
        { en: 'Mutualism (+ / +)', id: 'Mutualisme (+ / +)' },
        { en: 'Bioaccumulation', id: 'Bioakumulasi' },
      ],
      correctIndex: 0,
      explanation: { en: 'Orchid gains sunlight (+), mango tree is neither helped nor harmed (0) = Commensalism!', id: 'Anggrek untung mendapat tempat terang (+), pohon mangga tidak dirugikan (0) = Komensalisme!' },
    },
    {
      id: 'q-ec-7', chapterId: 'ecosystems-earth', type: 'application', difficulty: 'Explorer',
      question: { en: 'Which pair is a classic example of MUTUALISM (+ / +) where BOTH living things benefit?', id: 'Pasangan manakah yang merupakan contoh SIMBIOSIS MUTUALISME (+ / +) di mana keduanya saling diuntungkan?' },
      options: [
        { en: 'Starling bird eating itchy ticks off a water buffalo’s back (or Bee & Flower).', id: 'Burung jalak memakan kutu di punggung kerbau (atau Lebah & Bunga).' },
        { en: 'Mosquito drinking human blood.', id: 'Nyamuk mengisap darah manusia.' },
        { en: 'Benalu (mistletoe) stealing sap from a mango tree.', id: 'Benalu menyerap sari makanan dari pohon mangga.' },
        { en: 'Remora fish gliding beside a shark.', id: 'Ikan remora berenang dekat ikan hiu.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Starling gets a meal (+) and buffalo gets clean tick-free skin (+) = Mutualism!', id: 'Burung jalak kenyang (+) dan kerbau bersih dari kutu (+) = Mutualisme!' },
    },
    {
      id: 'q-ec-8', chapterId: 'ecosystems-earth', type: 'application', difficulty: 'Scientist',
      question: { en: 'Bengkulu’s giant Rafflesia arnoldii has no green leaves and taps water & sugar directly from a jungle host vine. Which symbiosis is this?', id: 'Bunga raksasa Rafflesia arnoldii di Bengkulu tidak berdaun hijau dan menyerap air & gula dari tumbuhan inang liana. Simbiosis apakah ini?' },
      options: [
        { en: 'Parasitism (+ / −)', id: 'Simbiosis Parasitisme (+ / −)' },
        { en: 'Mutualism (+ / +)', id: 'Simbiosis Mutualisme (+ / +)' },
        { en: 'Commensalism (+ / 0)', id: 'Simbiosis Komensalisme (+ / 0)' },
        { en: 'Transpiration', id: 'Transpirasi' },
      ],
      correctIndex: 0,
      explanation: { en: 'Rafflesia steals nutrients (+) while weakening its host vine (−) = Parasitism!', id: 'Rafflesia menyerap nutrisi (+) sambil merugikan inang liana (−) = Parasitisme!' },
    },
    {
      id: 'q-ec-9', chapterId: 'ecosystems-earth', type: 'concept', difficulty: 'Explorer',
      question: { en: 'In Earth’s Water Cycle, which stage cools invisible water vapor high in the sky back into visible clouds?', id: 'Pada Siklus Air Bumi, tahap manakah yang mendinginkan uap air di langit tinggi menjadi titik air pembentuk awan?' },
      options: [
        { en: 'Condensation (Kondensasi / Pengembunan)', id: 'Kondensasi (Pengembunan)' },
        { en: 'Evaporation (Evaporasi)', id: 'Evaporasi (Penguapan)' },
        { en: 'Precipitation (Presipitasi)', id: 'Presipitasi (Hujan)' },
        { en: 'Infiltration (Infiltrasi)', id: 'Infiltrasi (Peresapan)' },
      ],
      correctIndex: 0,
      explanation: { en: 'Condensation chills rising vapor into millions of microscopic cloud droplets!', id: 'Kondensasi mendinginkan uap air menjadi jutaan titik air halus yang berkumpul membentuk awan!' },
    },
    {
      id: 'q-ec-10', chapterId: 'ecosystems-earth', type: 'concept', difficulty: 'Scientist',
      question: { en: 'What is the scientific term for forest trees releasing water vapor into the atmosphere through tiny leaf stomata?', id: 'Apa istilah ilmiah untuk proses pepohonan hutan melepaskan uap air ke udara melalui stomata daun?' },
      options: [
        { en: 'Transpiration (Transpirasi)', id: 'Transpirasi (Transpiration)' },
        { en: 'Infiltration (Infiltrasi)', id: 'Infiltrasi' },
        { en: 'Parasitism (Parasitisme)', id: 'Parasitisme' },
        { en: 'Bioaccumulation', id: 'Bioakumulasi' },
      ],
      correctIndex: 0,
      explanation: { en: 'Trees act like giant living water pumps — Transpiration adds massive moisture to form rain clouds!', id: 'Pepohonan bekerja seperti pompa uap raksasa — Transpirasi menyumbang banyak uap air pembentuk awan hujan!' },
    },
    {
      id: 'q-ec-11', chapterId: 'ecosystems-earth', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which outer sphere of Earth includes ALL oceans, rivers, lakes, glaciers, and underground aquifers?', id: 'Lapisan luar Bumi manakah yang mencakup SELURUH lautan, sungai, danau, gletser, dan air tanah?' },
      options: [
        { en: 'Hydrosphere (Hidrosfer)', id: 'Hidrosfer (Hydrosphere)' },
        { en: 'Lithosphere (Litosfer)', id: 'Litosfer (Lithosphere)' },
        { en: 'Atmosphere (Atmosfer)', id: 'Atmosfer (Atmosphere)' },
        { en: 'Inner Core (Inti Dalam)', id: 'Inti Dalam' },
      ],
      correctIndex: 0,
      explanation: { en: 'Hydrosphere = water, Lithosphere = land/rock, Atmosphere = protective blanket of air!', id: 'Hidrosfer = perairan, Litosfer = daratan/batuan, Atmosfer = lapisan udara!' },
    },
    {
      id: 'q-ec-12', chapterId: 'ecosystems-earth', type: 'application', difficulty: 'Scientist',
      question: { en: 'Why does paving yards completely with concrete and cutting urban trees cause worse street flooding during monsoon storms?', id: 'Mengapa menutup seluruh halaman dengan beton dan menebang pohon kota memperparah banjir saat hujan deras?' },
      options: [
        { en: 'Solid concrete blocks INFILTRATION so rainwater cannot soak into groundwater and rushes over streets!', id: 'Beton menutup jalur INFILTRASI sehingga air hujan gagal meresap ke air tanah dan langsung menggenangi jalan!' },
        { en: 'Concrete creates extra rain clouds overnight.', id: 'Beton menciptakan awan hujan tambahan.' },
        { en: 'Trees drink all sunlight from clouds.', id: 'Pohon menyerap semua cahaya dari awan.' },
        { en: 'Concrete stops Earth’s gravity.', id: 'Beton menghentikan gravitasi Bumi.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Forest soil, tree roots, and Biopori holes act like natural sponges soaking rain cleanly into aquifers!', id: 'Tanah hijau, akar pohon, dan lubang Biopori bertindak seperti spons alami yang menyerap hujan ke cadangan air tanah!' },
    },
    {
      id: 'q-ec-13', chapterId: 'ecosystems-earth', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'In a marine food chain (`Plankton → Small Fish → Tuna → Sea Eagle`) exposed to toxic pesticides, WHY does the Sea Eagle suffer the worst poisoning?', id: 'Pada rantai makanan laut (`Plankton → Ikan Kecil → Tuna → Elang Laut`) yang tercemar pestisida beracun, MENGAPA Elang Laut mengalami keracunan terparah?' },
      options: [
        { en: 'Bioaccumulation — persistent toxins cannot break down and multiply in concentration at every step up the food chain!', id: 'Bioakumulasi — racun sulit terurai sehingga menumpuk berlipat ganda di tiap jenjang rantai makanan!' },
        { en: 'Because sea eagles drink more ocean water than plankton.', id: 'Karena elang laut meminum lebih banyak air laut daripada plankton.' },
        { en: 'Because toxins only stick to bird feathers.', id: 'Karena racun hanya menempel di bulu burung.' },
        { en: 'Because plankton destroy all toxins instantly.', id: 'Karena plankton langsung memusnahkan semua racun.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge 6Be.02 key concept: Bioaccumulation magnifies toxic substances all the way up to apex predators!', id: 'Konsep kunci Cambridge 6Be.02: Bioakumulasi melipatgandakan kadar racun hingga paling berbahaya di predator puncak!' },
    },
    {
      id: 'q-ec-14', chapterId: 'ecosystems-earth', type: 'application', difficulty: 'Scientist',
      question: { en: 'How do coastal Mangrove forests (Hutan Bakau) protect Indonesian island villages AND marine biodiversity at the same time?', id: 'Bagaimana Hutan Bakau (Mangrove) melindungi desa pesisir Indonesia SEKALIGUS menjaga keanekaragaman hayati laut?' },
      options: [
        { en: 'Tangled stilt roots absorb big ocean waves against erosion AND shelter baby fish, crabs & shrimp!', id: 'Akar tunjangnya yang rapat meredam ombak & abrasi SEKALIGUS menjadi tempat berlindung anak ikan, kepiting & udang!' },
        { en: 'Mangroves freeze salty seawater into ice.', id: 'Bakau membekukan air laut menjadi es.' },
        { en: 'Mangroves chase away all rainfall.', id: 'Bakau mengusir seluruh awan hujan.' },
        { en: 'Mangroves only grow on snowy mountain peaks.', id: 'Bakau hanya tumbuh di puncak gunung bersalju.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Mangroves are natural coastal shields, baby-fish nurseries, and powerhouse carbon absorbers!', id: 'Mangrove adalah perisai alami pantai, rumah asuh anak ikan, sekaligus penyerap karbon yang luar biasa!' },
    },
    {
      id: 'q-ec-15', chapterId: 'ecosystems-earth', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'In a Fair Test comparing rainwater infiltration on Forest Soil vs. Concrete, Tari pours 200 mL on a flat Forest tray (0° slope) yet 400 mL on a steep Concrete tray (30° slope). Why is this test UNFAIR?', id: 'Pada Uji Adil peresapan hujan di Tanah Hutan vs. Beton, Tari menuang 200 mL di baki Hutan datar (0°) tetapi 400 mL di baki Beton miring (30°). Mengapa uji ini TIDAK ADIL?' },
      options: [
        { en: 'She changed THREE variables (surface, water volume, AND slope)! Water volume and slope MUST stay controlled.', id: 'Ia mengubah TIGA variabel sekaligus (permukaan, volume air, DAN kemiringan)! Volume air dan sudut kemiringan WAJIB sama.' },
        { en: 'Because concrete should always receive twice as much water.', id: 'Karena beton memang harus disiram dua kali lebih banyak.' },
        { en: 'Because soil tests never use measuring cylinders.', id: 'Karena uji tanah tidak memakai gelas ukur.' },
        { en: 'It actually IS a completely fair test.', id: 'Sebenarnya percobaan itu sudah 100% adil.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge Fair Test discipline: change ONLY ground surface cover while keeping water volume (200 mL) and slope (10°) identical!', id: 'Disiplin Uji Adil Cambridge: ubah HANYA jenis permukaan tanah sambil menjaga volume air (200 mL) dan kemiringan (10°) sama persis!' },
    },
  ],
  trueFalse: [
    { id: 'tf-ec-1', statement: { en: 'In a food chain, arrows point from the organism being eaten toward the eater (direction of energy flow).', id: 'Pada rantai makanan, panah mengarah dari makhluk yang dimakan menuju pemakannya (arah aliran energi).' }, isTrue: true, explanation: { en: 'TRUE! Grass → Cow means energy transfers from grass into the cow!', id: 'BENAR! Rumput → Sapi berarti energi mengalir dari rumput ke sapi!' } },
    { id: 'tf-ec-2', statement: { en: 'Earth’s water runs out permanently once rain falls back into the ocean.', id: 'Air di Bumi habis permanen setelah hujan jatuh kembali ke lautan.' }, isTrue: false, explanation: { en: 'FALSE! Solar heat endlessly evaporates ocean water back into clouds in the Water Cycle!', id: 'SALAH! Panas Matahari terus menguapkan air laut kembali jadi awan dalam Siklus Air!' } },
    { id: 'tf-ec-3', statement: { en: 'Bees and flowering plants have a Mutualism (+ / +) relationship.', id: 'Lebah dan bunga menjalin simbiosis Mutualisme (+ / +).' }, isTrue: true, explanation: { en: 'TRUE! Bees get sweet nectar while flowers get pollinated!', id: 'BENAR! Lebah mendapat nektar manis dan bunga terbantu penyerbukannya!' } },
    { id: 'tf-ec-4', statement: { en: 'Sunlight, water, and soil temperature are examples of BIOTIC components.', id: 'Cahaya matahari, air, dan suhu tanah adalah contoh komponen BIOTIK.' }, isTrue: false, explanation: { en: 'FALSE! Sunlight, water, and temperature are non-living = ABIOTIC components!', id: 'SALAH! Cahaya, air, dan suhu adalah benda tak hidup = komponen ABIOTIK!' } },
    { id: 'tf-ec-5', statement: { en: 'Mangrove trees protect coastal villages from erosion AND shelter baby fish and crabs.', id: 'Hutan bakau (mangrove) melindungi pesisir dari abrasi SEKALIGUS menjadi rumah anak ikan dan kepiting.' }, isTrue: true, explanation: { en: 'TRUE! Tangled mangrove roots trap sediment, calm waves, and nurture marine life!', id: 'BENAR! Akar bakau menahan tanah pantai, meredam ombak, dan melindungi biota laut muda!' } },
    { id: 'tf-ec-6', statement: { en: 'Without decomposers, fallen leaves and dead organisms would never recycle back into soil nutrients.', id: 'Tanpa pengurai, daun gugur dan sisa makhluk hidup tidak akan terurai kembali menjadi zat hara tanah.' }, isTrue: true, explanation: { en: 'TRUE! Fungi, bacteria, and earthworms are nature’s vital nutrient recyclers!', id: 'BENAR! Jamur, bakteri, dan cacing adalah pendaur ulang nutrisi terpenting di alam!' } },
    { id: 'tf-ec-7', statement: { en: 'In an Energy Pyramid, apex predators outnumber green plant producers.', id: 'Pada Piramida Energi, jumlah predator puncak jauh lebih banyak daripada tumbuhan produsen.' }, isTrue: false, explanation: { en: 'FALSE! Green plant Producers form the widest base and vastly outnumber top predators!', id: 'SALAH! Tumbuhan Produsen membentuk dasar piramida terlebar dan jumlahnya jauh lebih banyak daripada predator puncak!' } },
    { id: 'tf-ec-8', statement: { en: 'Bioaccumulation causes toxic pesticides or microplastics to become MORE concentrated near the top of a food chain.', id: 'Bioakumulasi menyebabkan racun pestisida atau mikroplastik makin PEKAT di puncak rantai makanan.' }, isTrue: true, explanation: { en: 'TRUE! Persistent toxins build up at every link, threatening apex predators and humans!', id: 'BENAR! Racun yang sulit terurai menumpuk di tiap tingkat sehingga mengancam predator puncak & manusia!' } },
    { id: 'tf-ec-9', statement: { en: 'Drilling Biopori infiltration holes filled with organic leaves helps cities soak up rainwater and prevent floods.', id: 'Membuat lubang resapan Biopori berisi daun kering membantu kota menyerap air hujan dan mencegah banjir.' }, isTrue: true, explanation: { en: 'TRUE! Biopori & earthworms open porous soil channels boosting clean groundwater infiltration!', id: 'BENAR! Biopori dan cacing tanah membuka pori resapan sehingga air hujan masuk ke air tanah!' } },
    { id: 'tf-ec-10', statement: { en: 'An orchid perched on a mango tree branch is a Parasite stealing the mango tree’s food.', id: 'Bunga anggrek yang menempel di dahan mangga adalah Parasit yang mencuri makanan pohon mangga.' }, isTrue: false, explanation: { en: 'FALSE! Orchids photosynthesize their own food (Commensalism); Benalu (mistletoe) is the Parasite!', id: 'SALAH! Anggrek membuat makanannya sendiri (Komensalisme); yang Parasit adalah Benalu!' } },
  ],
  matchPairs: [
    { id: 'm-ec-1', left: { en: 'Producer (Produsen)', id: 'Produsen' }, right: { en: 'Green plants capturing sunlight', id: 'Tumbuhan hijau penangkap matahari' } },
    { id: 'm-ec-2', left: { en: 'Decomposer (Pengurai)', id: 'Pengurai' }, right: { en: 'Fungi, bacteria & worms making humus', id: 'Jamur, bakteri & cacing pembuat humus' } },
    { id: 'm-ec-3', left: { en: 'Mutualism (+ / +)', id: 'Mutualisme (+ / +)' }, right: { en: 'Starling & buffalo / Clownfish & anemone', id: 'Jalak & kerbau / Ikan badut & anemon' } },
    { id: 'm-ec-4', left: { en: 'Commensalism (+ / 0)', id: 'Komensalisme (+ / 0)' }, right: { en: 'Orchid on mango branch / Remora & shark', id: 'Anggrek di pohon mangga / Remora & hiu' } },
    { id: 'm-ec-5', left: { en: 'Parasitism (+ / −)', id: 'Parasitisme (+ / −)' }, right: { en: 'Rafflesia / Benalu / Mosquito & human', id: 'Rafflesia / Benalu / Nyamuk & manusia' } },
    { id: 'm-ec-6', left: { en: 'Evaporation → Condensation', id: 'Evaporasi → Kondensasi' }, right: { en: 'Sun warms ocean → Vapor forms clouds', id: 'Matahari menguapkan laut → Awan terbentuk' } },
    { id: 'm-ec-7', left: { en: 'Infiltration & Biopori', id: 'Infiltrasi & Biopori' }, right: { en: 'Rain soaks into aquifers preventing floods', id: 'Hujan meresap ke air tanah cegah banjir' } },
    { id: 'm-ec-8', left: { en: 'Bioaccumulation', id: 'Bioakumulasi' }, right: { en: 'Toxins magnify up to apex predators', id: 'Racun menumpuk pekat di predator puncak' } },
  ],
};
