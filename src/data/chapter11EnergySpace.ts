import { Chapter } from '../types/curriculum';

export const CHAPTER_11_ENERGY_SPACE: Chapter = {
  id: 'energy-heat-space',
  number: 11,
  grade: 6,
  strand: 'matter-earth',
  slug: 'energy-heat-space',
  title: {
    en: 'Energy, Heat & Space Physics',
    id: 'Energi, Kalor & Fisika Tata Surya',
  },
  subtitle: {
    en: 'Master energy transformations & renewables, 3 heat transfers, Earth’s rotation & seasons, all 8 planets, Moon phases, and eclipses!',
    id: 'Kuasai transformasi energi & energi terbarukan, 3 perpindahan kalor, rotasi & musim Bumi, 8 planet, fase Bulan, dan gerhana!',
  },
  gradeTag: {
    en: 'Grade 6 • Merdeka IPAS Bab 5–6 × Cambridge Stage 6 Earth & Space',
    id: 'Kelas 6 SD • Kurikulum Merdeka Bab 5–6 × Cambridge Stage 6',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 6 Bab 5 & Bab 6: Menjelajahi Bumi & Antariksa, Energi Terbarukan & Perpindahan Kalor',
    id: 'Kurikulum Merdeka IPAS Kelas 6 Bab 5 & Bab 6: Menjelajahi Bumi dan Antariksa & Energi Terbarukan',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Science (0097) 4Pf.01–04, 5ESs.01–03, 6ESs.01–03 & 6Cp.02: Energy, Thermal Conductors, Orbits, Planets, Moon Phases & Eclipses',
    id: 'Cambridge Primary Science (0097) 4Pf, 5ESs, 6ESs & 6Cp: Energi, Kalor, Rotasi/Revolusi, Planet, Fase Bulan & Gerhana',
  },
  image: '/images/ch6-energy-space.jpg',
  themeColor: '#1D3E63',
  accentBg: 'from-[#224E7A] to-[#D95B24]',
  badgeBg: 'bg-[#E3ECFA] text-[#1D3E63] border-[#224E7A]',
  emoji: '🪐',
  learningGoals: [
    {
      en: 'Apply the Law of Conservation of Energy to trace multi-step transformations and compare clean renewable energy against fossil fuels.',
      id: 'Menerapkan Hukum Kekekalan Energi untuk melacak transformasi energi serta membandingkan energi terbarukan vs. bahan bakar fosil.',
    },
    {
      en: 'Distinguish Conduction (solids), Convection (liquids/gases), and Radiation (waves across vacuum) — and explain how a vacuum thermos blocks all three.',
      id: 'Membedakan Konduksi (padat), Konveksi (cair/gas), dan Radiasi (pancaran tanpa medium) — serta cara kerja termos menahan ketiganya.',
    },
    {
      en: 'Contrast Earth’s 24-hour ROTATION (Day/Night & WIB/WITA/WIT) with Earth’s 365¼-day tilted REVOLUTION (Seasons & Leap Years).',
      id: 'Membedakan ROTASI Bumi 24 jam (Siang/Malam & WIB/WITA/WIT) dengan REVOLUSI Bumi miring 23,5° (Musim & Tahun Kabisat).',
    },
    {
      en: 'Classify the 4 Rocky Inner Planets vs. 4 Outer Giants, explain how Sun’s gravity maintains orbits, and compare Solar vs. Lunar Eclipses & Moon phases.',
      id: 'Mengelompokkan 4 Planet Dalam Berbatu vs. 4 Planet Luar Raksasa, peran gravitasi Matahari, fase Bulan, serta Gerhana Matahari vs. Bulan.',
    },
    {
      en: 'Design a Cambridge Fair Test measuring cooling temperatures (°C) to identify the strongest thermal insulator material.',
      id: 'Merancang Uji Adil Cambridge mengukur penurunan suhu (°C) guna menemukan bahan isolator panas terbaik.',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1 — LAW OF CONSERVATION OF ENERGY & RENEWABLE VS FOSSIL FUELS
    // =========================================================================
    {
      id: 'es-1',
      title: {
        en: '1. Energy Transformations & Renewable vs. Fossil Fuels',
        id: '1. Hukum Kekekalan Energi & Energi Terbarukan vs. Fosil',
      },
      badge: { en: 'IPAS Kls 6 Bab 6', id: 'IPAS Kls 6 Bab 6' },
      standardTag: {
        en: 'Merdeka IPAS Kls 6 Bab 6 • Cambridge 4Pf.01–04',
        id: 'Merdeka IPAS Kls 6 Bab 6 • Cambridge 4Pf.01–04',
      },
      body: {
        en: 'Everything that moves, shines, heats up, or makes sound runs on ENERGY! Scientists live by the LAW OF CONSERVATION OF ENERGY (Hukum Kekekalan Energi): Energy can NEVER be created from nothing or destroyed — it only TRANSFORMS from one form to another! Eat a plate of nasi goreng (Chemical energy) → pedal your bicycle (Kinetic + Body Heat)! Because fossil fuels (coal, oil, natural gas) took millions of years to form and WILL run out while releasing warming CO₂, Kurikulum Merdeka Kelas 6 challenges us to shift to clean RENEWABLE ENERGY (Solar, Wind, Hydro, Geothermal, Biomass)!',
        id: 'Segala sesuatu yang bergerak, bercahaya, menghangat, atau berbunyi membutuhkan ENERGI! Ilmuwan berpegang pada HUKUM KEKEKALAN ENERGI: Energi TIDAK dapat diciptakan maupun dimusnahkan — energi hanya BERUBAH BENTUK (transformasi)! Makan sepiring nasi goreng (Energi Kimia) → mengayuh sepeda (Energi Gerak + Panas Tubuh)! Karena bahan bakar fosil (batu bara, minyak bumi, gas alam) butuh jutaan tahun terbentuk, bakal habis, dan menghasilkan emisi CO₂, Kurikulum Merdeka Kelas 6 mengajak kita beralih ke ENERGI TERBARUKAN bersih (Surya, Angin, Air, Panas Bumi, Biomassa)!',
      },
      keyPoints: [
        {
          emoji: '🔄',
          label: { en: 'Everyday Energy Chains', id: 'Rantai Transformasi Energi Harian' },
          detail: {
            en: 'Smartphone: Chemical (battery) → Electrical → Light + Sound + Heat! Electric Rice Cooker: Electrical → Thermal! Photosynthesis: Solar Light → Chemical Food!',
            id: 'Ponsel: Kimia (baterai) → Listrik → Cahaya + Bunyi + Panas! Penanak Nasi: Listrik → Panas! Fotosintesis: Cahaya Matahari → Kimia Makanan!',
          },
        },
        {
          emoji: '🌞',
          label: { en: '5 Clean Renewable Sources', id: '5 Sumber Energi Terbarukan Bersih' },
          detail: {
            en: 'Solar (Surya), Wind (Angin/Bayu), Hydro (Air terjun/waduk), Geothermal (Panas Bumi vulkanik Indonesia!), and Biofuels/Biogas from organic waste — refill naturally forever!',
            id: 'Surya (Matahari), Angin (Bayu), Air (PLTA), Panas Bumi (Geotermal gunung api Indonesia!), dan Biogas/Biodiesel dari limbah organik — selalu tersedia alami!',
          },
        },
        {
          emoji: '⛽',
          label: { en: 'Non-Renewable Fossil Fuels', id: 'Bahan Bakar Fosil Tak Terbarukan' },
          detail: {
            en: 'Coal (Batu bara), Crude Oil/Petrol (Minyak bumi), and Natural Gas formed from ancient buried plants/microbes over 300 million years — burning them releases air pollution & greenhouse CO₂!',
            id: 'Batu bara, Minyak bumi (bensin/solar), dan Gas alam terbentuk dari fosil purba ratusan juta tahun lalu — terbatas dan pembakarannya memicu polusi serta pemanasan global!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Renewable vs. Non-Renewable Energy Sources', id: 'Perbandingan Energi Terbarukan vs. Tak Terbarukan' },
        headers: [
          { en: 'Category', id: 'Kelompok Energi' },
          { en: 'Examples in Indonesia', id: 'Contoh di Indonesia' },
          { en: 'Supply & Environment Impact', id: 'Ketersediaan & Dampak Lingkungan' },
        ],
        rows: [
          [
            { en: '🌱 Renewable (Terbarukan)', id: '🌱 Energi Terbarukan' },
            { en: 'PLTA Cirata, PLTS Surya, PLTB Sidrap, PLTP Kamojang', id: 'PLTA Cirata, PLTS Surya, PLTB Sidrap, PLTP Kamojang' },
            { en: 'Refills naturally • Clean, low carbon!', id: 'Selalu tersedia alami • Bersih & rendah karbon!' },
          ],
          [
            { en: '⛽ Non-Renewable (Fosil)', id: '⛽ Tak Terbarukan (Fosil)' },
            { en: 'Coal (Batu bara), Petrol (Bensin), Diesel, LPG', id: 'Batu bara, Bensin, Solar, Gas alam' },
            { en: 'Limited (will run out!) • Emits CO₂ & smoke', id: 'Terbatas (akan habis!) • Emisi CO₂ & asap' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“When a toy car’s battery goes dead, its energy has vanished completely out of the universe!”',
          id: '“Saat baterai mobil mainan habis, energinya musnah lenyap begitu saja dari alam semesta!”',
        },
        truth: {
          en: 'Energy NEVER disappears! Every joule of Chemical energy stored in the battery transformed into Kinetic motion, spinning Sound, and gentle Thermal warmth spreading into the room air!',
          id: 'Energi TIDAK pernah musnah! Seluruh energi Kimia di baterai berubah bentuk menjadi energi Gerak roda, energi Bunyi motor, dan sedikit energi Panas yang menyebar ke udara!',
        },
      },
      realWorldExample: {
        en: 'Because Indonesia sits on the Pacific Ring of Fire with 120+ volcanoes, Indonesia holds ~40% of the entire world’s clean Geothermal (Panas Bumi / PLTP) energy potential!',
        id: 'Karena berada di Cincin Api Pasifik dengan 120+ gunung api, Indonesia menyimpan ~40% potensi energi Panas Bumi (Geotermal / PLTP) bersih dunia!',
      },
      funFact: {
        en: 'The Sun beams MORE solar energy onto Earth in ONE single hour than all humans on Earth use in an entire YEAR!',
        id: 'Matahari memancarkan energi surya ke Bumi dalam SATU JAM saja lebih besar daripada kebutuhan energi seluruh umat manusia selama SETAHUN penuh!',
      },
      quickCheck: {
        question: {
          en: 'What is the main energy transformation inside an electric blender making avocado juice?',
          id: 'Apa transformasi energi utama di dalam blender listrik saat membuat jus alpukat?',
        },
        options: [
          { en: 'Electrical energy → Kinetic (spinning blades) + Sound + slight Heat!', id: 'Energi Listrik → Energi Gerak (pisau berputar) + Bunyi + sedikit Panas!' },
          { en: 'Light energy → Chemical energy.', id: 'Energi Cahaya → Energi Kimia.' },
          { en: 'Sound energy → Nuclear energy.', id: 'Energi Bunyi → Energi Nuklir.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Electrical current powers the internal electromagnet motor to spin blades (Kinetic) while producing Sound and slight Heat!',
          id: 'Arus listrik memutar motor elektromagnet (Energi Gerak) sambil menghasilkan Bunyi dan sedikit Panas!',
        },
      },
    },

    // =========================================================================
    // LESSON 2 — 3 HEAT TRANSFERS & 3D CUTAWAY VACUUM THERMOS FLASK!
    // =========================================================================
    {
      id: 'es-2',
      title: {
        en: '2. 3 Ways Heat Travels: Conduction, Convection, Radiation & Thermos 3D!',
        id: '2. 3 Cara Perpindahan Kalor: Konduksi, Konveksi, Radiasi & Termos 3D!',
      },
      badge: { en: '3D Cutaway Thermos', id: '3D Cutaway Termos' },
      standardTag: {
        en: 'Merdeka IPAS Kalor • Cambridge 6Cp.02 Thermal Conductors',
        id: 'Merdeka IPAS Kalor • Cambridge 6Cp.02 Konduktor Panas',
      },
      diagramId: 'space-heat-thermos-3d',
      body: {
        en: 'Heat (Thermal Energy / Kalor) ALWAYS flows naturally from HOTTER objects to COOLER objects until temperatures balance! Heat travels in 3 distinct ways: (1) CONDUCTION (Konduksi) passes heat particle-to-particle through SOLIDS without particles moving places (a metal spoon getting hot in bakso soup!). (2) CONVECTION (Konveksi) circulates heat through LIQUIDS & GASES as warm fluid rises and cooler fluid sinks (boiling water, afternoon sea breezes!). (3) RADIATION (Radiasi) shoots infrared heat waves straight through empty VACUUM SPACE (sunshine warming Earth 150 million km away)!',
        id: 'Kalor (Energi Panas) SELALU mengalir alami dari benda BERSUHU TINGGI ke benda BERSUHU RENDAH! Kalor berpindah lewat 3 cara: (1) KONDUKSI merambat lewat zat PADAT tanpa perpindahan partikel (sendok logam memanas dalam kuah bakso!). (2) KONVEKSI mengalir dalam zat CAIR & GAS saat fluida hangat naik dan fluida dingin turun (air mendidih, angin laut siang & angin darat malam!). (3) RADIASI memancar sebagai gelombang tanpa medium bahkan melewati ruang HAMPA (panas Matahari menembus antariksa ke Bumi)!',
      },
      keyPoints: [
        {
          emoji: '🥄',
          label: { en: 'Thermal Conductors vs. Insulators', id: 'Konduktor Panas vs. Isolator Panas' },
          detail: {
            en: 'Metals (copper, aluminum, steel) are fast THERMAL CONDUCTORS (used for frying pans!). Wood, plastic, wool, foam, and trapped air are THERMAL INSULATORS (pot handles & winter jackets!).',
            id: 'Logam (tembaga, aluminium, baja) adalah KONDUKTOR PANAS cepat (dasar wajan!). Kayu, plastik, wol, busa, dan rongga udara adalah ISOLATOR PANAS (gagang panci & jaket!).',
          },
        },
        {
          emoji: '🌊',
          label: { en: 'Indonesian Sea Breeze & Land Breeze', id: 'Angin Laut (Siang) & Angin Darat (Malam)' },
          detail: {
            en: 'By DAY, warm air above sunny land rises so cool Sea Breeze blows inland! By NIGHT, land cools faster while sea stays warmer → cool Land Breeze helps Indonesian fishermen sail out to sea!',
            id: 'SIANG hari darat cepat panas → udara naik → Angin Laut bertiup ke darat! MALAM hari laut masih hangat → Angin Darat bertiup ke laut membantu nelayan Indonesia berangkat melaut!',
          },
        },
        {
          emoji: '🧊',
          label: { en: 'How a Vacuum Thermos Beats All 3!', id: 'Rahasia Termos Melawan Ketiga Kalor!' },
          detail: {
            en: 'Plastic/cork stopper blocks Conduction & Convection out the top; silvered mirror glass reflects Radiation inward; empty VACUUM gap stops Conduction & Convection cold!',
            id: 'Tutup plastik/gabus menahan Konduksi & Konveksi; dinding kaca mengilap memantulkan Radiasi kembali ke dalam; ruang HAMPA (vakum) memutus Konduksi & Konveksi total!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Comparing the 3 Heat Transfer Mechanisms', id: 'Tabel Perbandingan 3 Cara Perpindahan Kalor' },
        headers: [
          { en: 'Heat Transfer', id: 'Cara Perpindahan' },
          { en: 'Medium Needed', id: 'Zat Perantara' },
          { en: 'Everyday & Nature Examples', id: 'Contoh Harian & Alam' },
        ],
        rows: [
          [
            { en: '🥄 Conduction (Konduksi)', id: '🥄 Konduksi' },
            { en: 'SOLIDS (particles vibrate in place)', id: 'Zat PADAT (partikel tak berpindah)' },
            { en: 'Hot metal spoon, ironing clothes, pan base', id: 'Sendok logam di teh panas, setrika, alas wajan' },
          ],
          [
            { en: '🍲 Convection (Konveksi)', id: '🍲 Konveksi' },
            { en: 'LIQUIDS & GASES (fluid circulates!)', id: 'Zat CAIR & GAS (partikel mengalir!)' },
            { en: 'Boiling soup, sea/land breeze, hot-air balloon', id: 'Air mendidih, angin laut/darat, balon udara' },
          ],
          [
            { en: '☀️ Radiation (Radiasi)', id: '☀️ Radiasi' },
            { en: 'NONE needed! (works in vacuum)', id: 'TANPA perantara! (tembus ruang hampa)' },
            { en: 'Sunlight hitting Earth, campfire warmth, clothes drying', id: 'Panas Matahari ke Bumi, hangat api unggun' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“A thick wool jacket makes its own heat — and cold flows from an ice cube into warm lemonade!”',
          id: '“Jaket wol menciptakan panas sendiri — dan hawa dingin mengalir dari es batu ke teh hangat!”',
        },
        truth: {
          en: 'TWO CLASSIC TRAPS: (1) Wool creates ZERO heat — it traps tiny air pockets that SLOW your own body heat from escaping! (2) “Cold” does not flow — HEAT flows from the warm lemonade INTO the ice cube, melting it!',
          id: 'DUA JEBAKAN KLASIK: (1) Jaket wol tidak bikin panas, melainkan menahan panas tubuhmu agar tidak keluar! (2) “Dingin” tidak mengalir — KALOR dari teh hangatlah yang mengalir MASUK ke es batu hingga mencair!',
        },
      },
      realWorldExample: {
        en: 'Black shirts absorb more solar Radiation and feel hotter outdoors on sunny Indonesian afternoons, whereas crisp white school shirts reflect sunlight and stay cooler!',
        id: 'Baju hitam menyerap lebih banyak Radiasi Matahari sehingga terasa lebih gerah di siang terik, sedangkan seragam putih memantulkan cahaya dan terasa lebih sejuk!',
      },
      funFact: {
        en: 'Traditional Indonesian fishermen have used nighttime Convection Land Breezes (Angin Darat) to sail out and daytime Sea Breezes (Angin Laut) to sail home for centuries!',
        id: 'Nelayan tradisional Nusantara telah memanfaatkan Konveksi Angin Darat untuk berangkat malam hari dan Angin Laut untuk pulang siang hari selama berabad-abad!',
      },
      quickCheck: {
        question: {
          en: 'Why does a vacuum thermos flask have an empty airless VACUUM gap sealed between its double glass walls?',
          id: 'Mengapa termos air panas memiliki celah RUANG HAMPA (vakum) tanpa udara di antara dinding kaca gandanya?',
        },
        options: [
          { en: 'Because Conduction and Convection BOTH need particles — so vacuum stops heat escaping!', id: 'Karena Konduksi dan Konveksi sama-sama butuh partikel — ruang hampa menghentikan keduanya!' },
          { en: 'To make the thermos heavier to carry.', id: 'Agar termos terasa lebih berat saat dibawa.' },
          { en: 'To produce extra electrical energy.', id: 'Untuk menghasilkan tambahan energi listrik.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Zero air particles = zero Conduction and zero Convection across the gap, while shiny silver walls reflect Radiation back inside!',
          id: 'Tanpa partikel = tidak ada Konduksi & Konveksi menembus celah, sementara dinding perak memantulkan Radiasi kembali ke dalam!',
        },
      },
    },

    // =========================================================================
    // LESSON 3 — EARTH'S ROTATION (24H) VS TILTED REVOLUTION (365¼ DAYS)
    // =========================================================================
    {
      id: 'es-3',
      title: {
        en: '3. Earth’s 24h Rotation (Day/Night) vs. 365¼-Day Tilted Revolution (Seasons!)',
        id: '3. Rotasi Bumi 24 Jam (Siang/Malam) vs. Revolusi Miring 23,5° (Musim & Tahun Kabisat!)',
      },
      badge: { en: 'Merdeka Bab 5 • 5ESs', id: 'Rotasi vs Revolusi Bumi' },
      standardTag: {
        en: 'Merdeka IPAS Kls 6 Bab 5 Topik A–B • Cambridge 5ESs.01–03',
        id: 'Merdeka IPAS Kls 6 Bab 5 Topik A–B • Cambridge 5ESs.01–03',
      },
      body: {
        en: 'Planet Earth performs TWO giant cosmic dances at the exact same time! First, ROTATION (Rotasi): Earth spins like a top on its tilted axis from West to East once every 23 hrs 56 min (~24 hours) — creating Day & Night, the apparent East-to-West motion of the Sun, and Indonesia’s 3 Time Zones (WIB, WITA, WIT)! Second, REVOLUTION / ORBIT (Revolusi): Earth zooms around the Sun in an ellipse once every 365¼ days (1 Year)! Because Earth’s axis stays tilted at 23.5°, Northern & Southern hemispheres take turns tilting toward the Sun — creating opposite SEASONS!',
        id: 'Planet Bumi melakukan DUA gerakan kosmik raksasa sekaligus! Pertama, ROTASI BUMI: Bumi berputar pada porosnya dari Barat ke Timur sekali setiap ~24 jam — menyebabkan pergantian Siang & Malam, gerak semu harian Matahari (terbit Timur, terbenam Barat), serta 3 Zona Waktu Indonesia (WIB, WITA, WIT)! Kedua, REVOLUSI BUMI: Bumi mengorbit Matahari dalam lintasan elips sekali setiap 365¼ hari (1 Tahun)! Karena poros Bumi miring 23,5°, belahan Utara & Selatan bergantian condong ke Matahari — menciptakan pergantian MUSIM!',
      },
      keyPoints: [
        {
          emoji: '🌅',
          label: { en: '3 Effects of Earth’s Rotation (24 hrs)', id: '3 Akibat Rotasi Bumi (24 Jam)' },
          detail: {
            en: '1. Day & Night cycle! 2. Apparent East → West motion of Sun & stars! 3. World Time Zones — every 15° longitude shifts clock time by 1 hour (WIB UTC+7, WITA UTC+8, WIT UTC+9)!',
            id: '1. Pergantian Siang & Malam! 2. Gerak semu harian Matahari (Timur → Barat)! 3. Perbedaan zona waktu — tiap 15° bujur berbeda 1 jam (WIB, WITA, WIT)!',
          },
        },
        {
          emoji: '🍂',
          label: { en: '3 Effects of Tilted Revolution (365¼ days)', id: '3 Akibat Revolusi Bumi (365¼ Hari)' },
          detail: {
            en: '1. Opposite 4 Seasons (June: North = Summer, South = Winter; Dec: reversed!) & Indonesia’s Dry/Rainy seasons! 2. Changing night constellations! 3. Leap Years (Feb 29 every 4 yrs: 4 × ¼ day = 1 full day)!',
            id: '1. Pergantian 4 Musim berlawanan (Juni: Utara Panas, Selatan Dingin; Des: sebaliknya!) & musim Kemarau/Hujan Indonesia! 2. Perubahan rasi bintang! 3. Tahun Kabisat (29 Feb tiap 4 tahun: 4 × ¼ hari = 1 hari)!',
          },
        },
        {
          emoji: '🌴',
          label: { en: 'Why Indonesia Has 2 Warm Tropical Seasons', id: 'Mengapa Indonesia Punya 2 Musim Tropis' },
          detail: {
            en: 'Straddling the Equator (Khatulistiwa), Indonesia receives abundant direct overhead sunlight all year — shifting monsoon winds bring Dry (Kemarau, Apr–Sep) & Rainy (Hujan, Oct–Mar) seasons!',
            id: 'Berada tepat di garis Khatulistiwa, Indonesia disinari Matahari langsung sepanjang tahun — angin muson membawa Musim Kemarau (Apr–Sep) & Musim Hujan (Okt–Mar)!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Earth’s Rotation vs. Earth’s Revolution (Must-Know Exam Table!)', id: 'Tabel Wajib Hafal: Rotasi Bumi vs. Revolusi Bumi' },
        headers: [
          { en: 'Feature', id: 'Aspek Pembanding' },
          { en: '🔄 Rotation (Rotasi)', id: '🔄 Rotasi Bumi' },
          { en: '🛸 Revolution / Orbit (Revolusi)', id: '🛸 Revolusi Bumi' },
        ],
        rows: [
          [
            { en: 'What Moves?', id: 'Gerakannya' },
            { en: 'Spins on its own axis (West → East)', id: 'Berputar pada porosnya (Barat → Timur)' },
            { en: 'Orbits around the Sun (elliptical)', id: 'Mengelilingi Matahari (orbit elips)' },
          ],
          [
            { en: 'Time Taken', id: 'Lama Waktu' },
            { en: '24 Hours (1 Day)', id: '24 Jam (1 Hari)' },
            { en: '365¼ Days (1 Solar Year)', id: '365¼ Hari (1 Tahun Masehi)' },
          ],
          [
            { en: 'Main Effects', id: 'Akibat Utama' },
            { en: 'Day/Night, Sun East→West, WIB/WITA/WIT', id: '4 Seasons (with 23.5° tilt), Constellations, Leap Year' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“Summer happens when Earth orbits physically closer to the Sun, and Winter happens when Earth moves far away!”',
          id: '“Musim Panas terjadi karena jarak Bumi lebih dekat ke Matahari, dan Musim Dingin saat Bumi jauh!”',
        },
        truth: {
          en: 'BIGGEST SPACE MYTH! If distance caused seasons, the WHOLE planet would have Summer at once! Instead, in December Australia has scorching Summer while Europe has snowy Winter — proving Earth’s 23.5° axial tilt (direct vs. slanted sunlight) causes seasons!',
          id: 'MITOS TERBESAR! Jika jarak penyebabnya, seluruh Bumi pasti panas bersamaan! Nyatanya saat Desember Australia Musim Panas sedangkan Eropa bersalju — bukti bahwa kemiringan poros Bumi 23,5° adalah penyebab musim!',
        },
      },
      realWorldExample: {
        en: 'Because 2024, 2028, and 2032 are divisible by 4, they are LEAP YEARS (Tahun Kabisat) with 366 days — adding February 29 to absorb the four extra ¼-day remainders!',
        id: 'Tahun 2024, 2028, dan 2032 habis dibagi 4 sehingga menjadi TAHUN KABISAT (366 hari) dengan tanggal 29 Februari untuk menampung 4 × ¼ hari sisa revolusi!',
      },
      funFact: {
        en: 'Earth zooms around the Sun at 107,000 km/h while spinning at ~1,670 km/h at the Indonesian equator — yet everything moves smoothly together so we never feel dizzy!',
        id: 'Bumi mengorbit Matahari secepat 107.000 km/jam sambil berotasi ~1.670 km/jam di Khatulistiwa Indonesia — terasa tenang karena atmosfer ikut bergerak bersama Bumi!',
      },
      quickCheck: {
        question: {
          en: 'Why do calendars add an extra day (February 29 — Leap Year / Tahun Kabisat) once every 4 years?',
          id: 'Mengapa kalender Masehi menambahkan 1 hari ekstra (29 Februari — Tahun Kabisat) setiap 4 tahun sekali?',
        },
        options: [
          { en: 'Because Earth’s orbit takes 365¼ days — four ¼-day remainders add up to 1 full day!', id: 'Karena satu revolusi Bumi butuh 365¼ hari — empat sisa ¼ hari terkumpul menjadi 1 hari penuh!' },
          { en: 'Because Earth stops rotating every fourth February.', id: 'Karena Bumi berhenti berotasi setiap Februari keempat.' },
          { en: 'Because the Moon orbits Earth only once every 4 years.', id: 'Karena Bulan mengorbit Bumi 4 tahun sekali.' },
        ],
        correctIndex: 0,
        explanation: {
          en: '¼ day × 4 years = 1 full extra calendar day, keeping our seasons aligned with the calendar!',
          id: '¼ hari × 4 tahun = 1 hari tambahan penuh agar kalender tetap selaras dengan musim!',
        },
      },
    },

    // =========================================================================
    // LESSON 4 — OUR SOLAR SYSTEM: 8 PLANETS & GRAVITY (3D INTERACTIVE!)
    // =========================================================================
    {
      id: 'es-4',
      title: {
        en: '4. Our Solar System: 4 Rocky Inner Planets vs. 4 Outer Giants!',
        id: '4. Tata Surya Kita: 4 Planet Dalam Berbatu vs. 4 Planet Luar Raksasa!',
      },
      badge: { en: '3D Solar System', id: '3D Tata Surya' },
      standardTag: {
        en: 'Merdeka IPAS Kls 6 Bab 5 Topik C • Cambridge 6ESs.01',
        id: 'Merdeka IPAS Kls 6 Bab 5 Topik C • Cambridge 6ESs.01',
      },
      diagramId: 'space-solar-system-3d',
      body: {
        en: 'At the blazing center of our Solar System shines ONE medium-sized star — the SUN (holding 99.8% of the Solar System’s entire mass!). Its mighty GRAVITY holds 8 planets in curved elliptical orbits! Between Mars and Jupiter lies the rocky Asteroid Belt, dividing the Solar System neatly into TWO families: the 4 Rocky Inner Planets (Mercury, Venus, Earth, Mars — small, dense, solid crust) and the 4 Outer Giants (Gas Giants Jupiter & Saturn + Ice Giants Uranus & Neptune — huge, cold, multi-moon worlds with rings)!',
        id: 'Di pusat Tata Surya bersinar SATU bintang raksasa — MATAHARI (menyumbang 99,8% total massa Tata Surya!). GRAVITASI Matahari yang luar biasa menjaga 8 planet beredar rapi pada orbit elips! Di antara Mars dan Jupiter terbentang Sabuk Asteroid yang membagi Tata Surya menjadi DUA kelompok: 4 Planet Dalam Berbatu (Merkurius, Venus, Bumi, Mars — kecil, padat berkerak batu) dan 4 Planet Luar Raksasa (Raksasa Gas Jupiter & Saturnus + Raksasa Es Uranus & Neptunus — sangat besar, dingin, bercincin & banyak bulan)!',
      },
      keyPoints: [
        {
          emoji: '🪨',
          label: { en: '4 Rocky Inner Planets (Planet Dalam)', id: '4 Planet Dalam (Berbatu)' },
          detail: {
            en: 'Mercury (smallest, fastest 88-day orbit!), Venus (HOTTEST 465°C due to thick CO₂ cloud blanket!), Earth (liquid oceans & life!), Mars (Red Planet with iron-oxide dust!).',
            id: 'Merkurius (terkecil, orbit tercepat 88 hari!), Venus (TERPANAS 465°C akibat selimut awan CO₂!), Bumi (air cair & kehidupan!), Mars (Planet Merah berdebu oksida besi!).',
          },
        },
        {
          emoji: '🪐',
          label: { en: '4 Giant Outer Planets (Planet Luar)', id: '4 Planet Luar (Raksasa Gas & Es)' },
          detail: {
            en: 'Jupiter (LARGEST planet, Great Red Spot storm!), Saturn (spectacular icy rings!), Uranus (tilted sideways like a rolling barrel!), Neptune (farthest, supersonic blue winds!).',
            id: 'Jupiter (TERBESAR di Tata Surya, badai Bintik Merah!), Saturnus (cincin es megah!), Uranus (berotasi miring rebah!), Neptunus (terjauh, angin biru superkencang!).',
          },
        },
        {
          emoji: '☄️',
          label: { en: 'Asteroids, Comets & Meteors', id: 'Asteroid, Komet & Meteor' },
          detail: {
            en: 'ASTEROIDS = rocky space boulders mostly between Mars & Jupiter; COMETS = icy “dirty snowballs” growing glowing tails pointing AWAY from Sun; METEOR = shooting star burning in Earth’s atmosphere (called METEORITE if a rock lands on Earth)!',
            id: 'ASTEROID = batuan luar angkasa di antara Mars–Jupiter; KOMET = bola es berekor cahaya yang selalu menjauhi Matahari; METEOR = bintang jatuh terbakar di atmosfer (disebut METEORIT jika jatuh sampai tanah)!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '“Mercury is the hottest planet in the Solar System because it orbits closest to the Sun!”',
          id: '“Merkurius adalah planet paling panas di Tata Surya karena letaknya paling dekat dengan Matahari!”',
        },
        truth: {
          en: 'SURPRISE! VENUS (2nd planet) is actually HOTTER (~465°C day AND night!) than Mercury! Mercury has almost no atmosphere so heat escapes at night, while Venus’s super-thick carbon dioxide clouds trap extreme greenhouse heat non-stop!',
          id: 'KEJUTAN! VENUS (planet ke-2) justru PALING PANAS (~465°C siang dan malam!) dibanding Merkurius! Merkurius tak punya atmosfer penahan panas saat malam, sedangkan awan tebal CO₂ Venus memerangkap efek rumah kaca ekstrem!',
        },
      },
      realWorldExample: {
        en: 'Remember all 8 planets in order from the Sun with: “My Very Excited Mother Just Served Us Noodles!” — or in Indonesian: “Me-Ve-Bu-Ma-Ju-Sa-U-Nep”!',
        id: 'Hafalkan urutan 8 planet dari Matahari dengan mudah: “Me-Ve-Bu-Ma-Ju-Sa-U-Nep” (Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus)!',
      },
      funFact: {
        en: 'Saturn’s giant gas body has such a low average density (0.69 g/cm³ — less dense than water!) that if you found a cosmic bathtub big enough, Saturn would actually FLOAT!',
        id: 'Massa jenis rata-rata Saturnus lebih kecil daripada air (0,69 g/cm³) — seandainya ada bak lautan raksasa di angkasa, planet Saturnus bakal MENGAPUNG!',
      },
      quickCheck: {
        question: {
          en: 'Where in our Solar System is the main rocky Asteroid Belt located, separating the 4 Inner Planets from the 4 Outer Giants?',
          id: 'Di antara orbit dua planet manakah terletak Sabuk Asteroid yang memisahkan 4 Planet Dalam dan 4 Planet Luar?',
        },
        options: [
          { en: 'Between Mars and Jupiter!', id: 'Di antara orbit Mars dan Jupiter!' },
          { en: 'Between Mercury and Venus.', id: 'Di antara Merkurius dan Venus.' },
          { en: 'Between Earth and the Moon.', id: 'Di antara Bumi dan Bulan.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Mars is the 4th (outermost rocky) planet and Jupiter is the 5th (innermost giant) planet — with the Asteroid Belt orbiting right between them!',
          id: 'Mars adalah planet berbatu ke-4 dan Jupiter adalah raksasa gas ke-5 — Sabuk Asteroid mengorbit tepat di antara keduanya!',
        },
      },
    },

    // =========================================================================
    // LESSON 5 — MOON PHASES, TIDES & SOLAR VS LUNAR ECLIPSES (3D CUTAWAY!)
    // =========================================================================
    {
      id: 'es-5',
      title: {
        en: '5. Moon Phases, Ocean Tides & Solar vs. Lunar Eclipses!',
        id: '5. Fase Bulan, Pasang Surut Laut & Gerhana Matahari vs. Gerhana Bulan!',
      },
      badge: { en: '3D Eclipse Simulator', id: 'Simulator 3D Gerhana' },
      standardTag: {
        en: 'Merdeka IPAS Kls 6 Bab 5 • Cambridge 6ESs.02–03',
        id: 'Merdeka IPAS Kls 6 Bab 5 • Cambridge 6ESs.02–03',
      },
      diagramId: 'space-eclipses-3d',
      body: {
        en: 'Earth’s loyal natural satellite — the MOON — emits ZERO light of its own; it glows solely by REFLECTING SUNLIGHT! As the Moon orbits Earth once every ~29.5 days (basis of the Islamic Hijriah & Lunar calendars!), we view different portions of its sunlit half — creating the 8 Moon Phases (New Moon → Waxing Crescent → First Quarter → Waxing Gibbous → Full Moon → Waning...). When Sun, Moon, and Earth line up in a straight cosmic line, straight light rays cast giant shadows across space creating breathtaking SOLAR and LUNAR ECLIPSES!',
        id: 'Satelit alami Bumi — BULAN — tidak memancarkan cahaya sendiri; ia bersinar karena MEMANTULKAN CAHAYA MATAHARI! Saat Bulan mengelilingi Bumi setiap ~29,5 hari (dasar kalender Hijriah/Komariah!), kita melihat sudut bagian terang yang berubah-ubah — melahirkan 8 Fase Bulan (Bulan Baru → Sabit → Kuartal Awal → Cembung → Purnama → Susut...). Ketika Matahari, Bulan, dan Bumi sejajar lurus, cahaya merambat lurus menciptakan bayangan gelap UMBRA & bayangan samar PENUMBRA penyebab GERHANA MATAHARI dan GERHANA BULAN!',
      },
      keyPoints: [
        {
          emoji: '🌑',
          label: { en: 'Solar Eclipse (Gerhana Matahari: S – M – E)', id: 'Gerhana Matahari (Matahari – Bulan – Bumi)' },
          detail: {
            en: 'Happens ONLY during daytime New Moon! The Moon slides BETWEEN Sun and Earth, casting a small Umbra shadow onto part of Earth (NEVER stare at the Sun directly without ISO eclipse glasses!).',
            id: 'Terjadi SIANG hari saat Bulan Baru! Bulan berada DI ANTARA Matahari dan Bumi sehingga menutupi cahaya Matahari (JANGAN menatap langsung tanpa kacamata gerhana ISO!).',
          },
        },
        {
          emoji: '🌕',
          label: { en: 'Lunar Eclipse (Gerhana Bulan: S – E – M)', id: 'Gerhana Bulan (Matahari – Bumi – Bulan)' },
          detail: {
            en: 'Happens ONLY at nighttime Full Moon! Earth sits BETWEEN Sun and Moon, casting Earth’s huge Umbra across the Moon — turning it a stunning coppery-red “Blood Moon” (100% safe to watch with bare eyes!).',
            id: 'Terjadi MALAM hari saat Bulan Purnama! Bumi berada DI ANTARA Matahari dan Bulan sehingga bayangan Bumi menutupi Bulan (100% aman dilihat langsung & sering tampak merah tembaga!).',
          },
        },
        {
          emoji: '🌊',
          label: { en: 'Moon’s Gravity Drives Ocean Tides', id: 'Gravitasi Bulan Penyebab Pasang Surut Laut' },
          detail: {
            en: 'The Moon’s gravitational pull tugs on Earth’s oceans, creating 2 High Tides (Pasang) and 2 Low Tides (Surut) along Indonesian beaches every ~24 hours!',
            id: 'Tarikan gravitasi Bulan menarik air laut Bumi, menciptakan 2 kali Air Pasang dan 2 kali Air Surut di pantai-pantai Indonesia setiap hari!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Solar Eclipse vs. Lunar Eclipse Side-by-Side', id: 'Perbandingan Gerhana Matahari vs. Gerhana Bulan' },
        headers: [
          { en: 'Feature', id: 'Perbedaan' },
          { en: '🌑 Solar Eclipse (Matahari)', id: '🌑 Gerhana Matahari' },
          { en: '🌕 Lunar Eclipse (Bulan)', id: '🌕 Gerhana Bulan' },
        ],
        rows: [
          [
            { en: 'Alignment Order', id: 'Urutan Posisi Lurus' },
            { en: 'Sun — MOON — Earth', id: 'Matahari — BULAN — Bumi' },
            { en: 'Sun — EARTH — Moon', id: 'Matahari — BUMI — Bulan' },
          ],
          [
            { en: 'Time & Moon Phase', id: 'Waktu & Fase Bulan' },
            { en: 'Daytime • New Moon (Bulan Baru)', id: 'Siang hari • Fase Bulan Baru' },
            { en: 'Nighttime • Full Moon (Purnama)', id: 'Malam hari • Fase Bulan Purnama' },
          ],
          [
            { en: 'Viewing Safety', id: 'Keamanan Melihat' },
            { en: '⚠️ MUST use certified eclipse glasses!', id: '⚠️ WAJIB pakai kacamata gerhana khusus!' },
            { en: '✅ 100% safe with naked eyes!', id: '✅ 100% aman dilihat mata telanjang!' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“Crescent and Half Moons happen because Earth’s shadow is blocking part of the Moon every night!”',
          id: '“Bulan Sabit dan Bulan Separuh terjadi karena bayangan Bumi menutupi sebagian Bulan setiap malam!”',
        },
        truth: {
          en: 'NO! Earth’s shadow ONLY falls on the Moon during a rare Lunar Eclipse! Everyday Moon Phases happen simply because we see different angles of the Moon’s sunlit side as it orbits Earth!',
          id: 'BUKAN! Bayangan Bumi HANYA jatuh ke Bulan saat Gerhana Bulan! Fase Bulan sehari-hari terjadi semata karena sudut pandang kita terhadap sisi terang Bulan yang berubah saat Bulan mengorbit Bumi!',
        },
      },
      realWorldExample: {
        en: 'Remember Indonesia’s historic Total Solar Eclipse (9 March 2016) across Sumatra, Kalimantan, Sulawesi & Maluku — daytime turned dark like twilight for 2–3 thrilling minutes!',
        id: 'Ingat Gerhana Matahari Total bersejarah di Indonesia (9 Maret 2016) yang melintasi Sumatra, Kalimantan, Sulawesi & Maluku — siang hari sempat gelap seperti senja selama 2–3 menit!',
      },
      funFact: {
        en: 'We ALWAYS see the exact same face of the Moon from Earth because the Moon takes the exact same ~27.3 days to rotate once as it takes to orbit Earth!',
        id: 'Kita SELALU melihat sisi wajah Bulan yang sama dari Bumi karena kala rotasi Bulan persis sama dengan kala revolusinya mengelilingi Bumi!',
      },
      quickCheck: {
        question: {
          en: 'What is the EXACT straight-line alignment of Sun, Earth, and Moon during a LUNAR ECLIPSE (Gerhana Bulan)?',
          id: 'Bagaimanakah urutan posisi lurus yang TEPAT antara Matahari, Bumi, dan Bulan saat terjadi GERHANA BULAN?',
        },
        options: [
          { en: 'Sun — Earth — Moon (Earth casts its shadow onto the Full Moon!)', id: 'Matahari — Bumi — Bulan (Bumi menjatuhkan bayangannya ke Bulan Purnama!)' },
          { en: 'Sun — Moon — Earth (Moon blocks the Sun).', id: 'Matahari — Bulan — Bumi (Bulan menutupi Matahari).' },
          { en: 'Moon — Sun — Earth.', id: 'Bulan — Matahari — Bumi.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'During a Lunar Eclipse, Earth sits right in the middle between the Sun and the Full Moon!',
          id: 'Saat Gerhana Bulan, Bumi berada tepat di tengah antara Matahari dan Bulan Purnama!',
        },
      },
    },

    // =========================================================================
    // LESSON 6 — INDONESIAN SATELLITES, SPACE TECH & CLIMATE PROTECTION
    // =========================================================================
    {
      id: 'es-6',
      title: {
        en: '6. Indonesian Satellites, Space Exploration & Protecting Earth’s Climate',
        id: '6. Satelit Indonesia, Penjelajahan Antariksa & Menjaga Iklim Bumi',
      },
      badge: { en: 'Space Tech & Climate', id: 'Teknologi Antariksa & Iklim' },
      standardTag: {
        en: 'Merdeka IPAS Kls 6 Bab 5–6 • Satellites & Climate',
        id: 'Merdeka IPAS Kls 6 Bab 5–6 • Satelit & Krisis Energi',
      },
      body: {
        en: 'Besides our natural Moon, thousands of human-made ARTIFICIAL SATELLITES orbit Earth powered by giant unfolding Solar Panels! Indonesia is a proud Asian space pioneer: in 1976, Indonesia became the 3rd country in the world (after the USA & Canada) to launch its own domestic communications satellite (Palapa A1), connecting 17,000 islands — followed today by SATRIA-1 beaming high-speed school internet to remote Indonesian villages! Space satellites also monitor tropical weather (BMKG), forest fires, and Earth’s warming climate so we can protect our one shared home!',
        id: 'Selain Bulan (satelit alami), ribuan SATELIT BUATAN manusia mengorbit Bumi bertenaga Panel Surya! Indonesia adalah pelopor antariksa Asia: pada tahun 1976, Indonesia menjadi negara ke-3 di dunia (setelah AS & Kanada) yang mengoperasikan satelit komunikasi domestik (Palapa A1) demi menghubungkan 17.000 pulau — dilanjutkan SATRIA-1 yang menyalurkan internet cepat ke sekolah-sekolah pelosok Nusantara! Satelit juga memantau cuaca (BMKG), titik api hutan, dan iklim Bumi agar kita bisa menjaga satu-satunya planet hunian kita!',
      },
      keyPoints: [
        {
          emoji: '🛰️',
          label: { en: '4 Jobs of Artificial Satellites', id: '4 Tugas Utama Satelit Buatan' },
          detail: {
            en: '1. Communications & Internet (Palapa, SATRIA-1)! 2. Navigation GPS maps! 3. Weather & Disaster Early Warning (BMKG cyclone & tsunami relays)! 4. Space Telescopes (Hubble & James Webb)!',
            id: '1. Komunikasi & Internet (Palapa, SATRIA-1)! 2. Navigasi peta GPS! 3. Cuaca & Peringatan Dini Bencana (BMKG)! 4. Teleskop Antariksa (Hubble & James Webb)!',
          },
        },
        {
          emoji: '🌡️',
          label: { en: 'Natural vs. Excess Greenhouse Effect', id: 'Efek Rumah Kaca Alami vs. Berlebihan' },
          detail: {
            en: 'A gentle natural layer of greenhouse gases keeps Earth cozy (~15°C instead of frozen −18°C!). Burning excess coal/oil adds too much CO₂ — overheating oceans, melting polar ice, and shifting storms!',
            id: 'Lapisan gas rumah kaca alami menjaga Bumi hangat nyaman (~15°C, tidak beku −18°C!). Pembakaran fosil berlebih menambah terlalu banyak CO₂ — memicu pemanasan global & cuaca ekstrem!',
          },
        },
        {
          emoji: '🚲',
          label: { en: 'Kids’ 4 Climate-Hero Actions', id: '4 Aksi Pahlawan Energi Anak SD' },
          detail: {
            en: 'Walk/bike short distances, switch off idle lights & AC, use LED bulbs & renewable solar gadgets, and plant shade trees that absorb CO₂!',
            id: 'Jalan kaki/bersepeda jarak dekat, matikan lampu & AC tak terpakai, pakai lampu LED/energi bersih, dan tanam pohon penyerap CO₂!',
          },
        },
      ],
      realWorldExample: {
        en: 'Every time your family checks online maps or watches a BMKG tropical storm forecast, radio signals bounce off solar-powered satellites orbiting 20,000–36,000 km above Indonesia!',
        id: 'Setiap kali keluargamu membuka peta navigasi atau melihat prakiraan hujan BMKG, sinyal radio dipantulkan satelit bertenaga surya sejauh 20.000–36.000 km di atas Indonesia!',
      },
      funFact: {
        en: 'Astronauts aboard the International Space Station (ISS) zoom around Earth once every 90 minutes — watching 16 sunrises and 16 sunsets every single day!',
        id: 'Astronot di Stasiun Luar Angkasa Internasional (ISS) mengitari Bumi tiap 90 menit — menyaksikan 16 kali Matahari terbit dan 16 kali terbenam setiap hari!',
      },
      quickCheck: {
        question: {
          en: 'How do communication satellites like Indonesia’s Palapa and SATRIA-1 generate clean electricity non-stop while orbiting in space?',
          id: 'Bagaimana satelit komunikasi seperti Palapa dan SATRIA-1 milik Indonesia menghasilkan listrik terus-menerus di luar angkasa?',
        },
        options: [
          { en: 'Large wing-like Solar Panels converting Sunlight directly into Electrical energy!', id: 'Sayap Panel Surya lebar yang mengubah cahaya Matahari langsung menjadi Energi Listrik!' },
          { en: 'Long extension cords plugged into power stations on Earth.', id: 'Kabel sambungan super panjang yang dicolok ke PLN di Bumi.' },
          { en: 'Wind turbines spinning in the vacuum of space.', id: 'Turbin angin yang berputar di ruang hampa angkasa.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'With zero clouds and zero air in orbit, unfolding Solar Panels harvest abundant Sunlight non-stop!',
          id: 'Tanpa penghalang awan di orbit angkasa, sayap Panel Surya memanen sinar Matahari melimpah secara terus-menerus!',
        },
      },
    },

    // =========================================================================
    // LESSON 7 — CAMBRIDGE FAIR TEST: BEST THERMAL INSULATOR CUP!
    // =========================================================================
    {
      id: 'es-7',
      title: {
        en: '7. Cambridge Fair Test: Which Material Is the Best Thermal Insulator?',
        id: '7. Uji Adil Cambridge: Bahan Mana Isolator Panas Terbaik?',
      },
      badge: { en: 'Cambridge Enquiry', id: 'Investigasi Ilmiah' },
      standardTag: {
        en: 'Cambridge 6Cp.02 & TWSa.01–04 • Cooling Curve Fair Test',
        id: 'Cambridge 6Cp.02 & TWSa.01–04 • Uji Adil Isolator Kalor',
      },
      body: {
        en: 'Suppose you want to engineer an eco-friendly hot-chocolate cup that keeps drinks warm the longest! How do Cambridge scientists prove whether Wool Fleece, Bubble Wrap, Paper, or Aluminum Foil is the best THERMAL INSULATOR? Run a controlled Fair Test: pour identical 200 mL of 60°C warm water into identical cups, cover every cup with identical lids, wrap each cup in ONE test material, and record temperature (°C) every 5 minutes for 20 minutes! The cup with the SMALLEST temperature drop wins!',
        id: 'Misalkan kamu merancang gelas ramah lingkungan agar cokelat panas tetap hangat paling lama! Bagaimana ilmuwan Cambridge membuktikan apakah Kain Wol, Bubble Wrap, Kertas, atau Aluminium Foil merupakan ISOLATOR PANAS terbaik? Lakukan Uji Adil: tuang volume sama (200 mL) air hangat bersuhu awal sama (60°C) ke gelas identik bertutup sama, bungkus masing-masing dengan SATU bahan uji, lalu catat suhu (°C) tiap 5 menit selama 20 menit! Gelas dengan penurunan suhu TERKECIL adalah juaranya!',
      },
      keyPoints: [
        {
          emoji: '🎛️',
          label: { en: 'Change (Independent Variable)', id: 'Ubah (Variabel Bebas)' },
          detail: {
            en: 'Type of wrapping material around the cup (Wool fleece, Bubble wrap, Paper, Aluminum foil, Bare control cup)!',
            id: 'Jenis bahan pembungkus gelas (Kain wol, Bubble wrap, Kertas, Aluminium foil, Gelas kontrol tanpa bungkus)!',
          },
        },
        {
          emoji: '🌡️',
          label: { en: 'Measure (Dependent Variable)', id: 'Ukur (Variabel Terikat)' },
          detail: {
            en: 'Water temperature in °C measured every 5 minutes with a thermometer → calculate total temperature drop (Starting °C − Final °C)!',
            id: 'Suhu air (°C) diukur tiap 5 menit dengan termometer → hitung total penurunan suhu (Suhu awal − Suhu akhir)!',
          },
        },
        {
          emoji: '🔒',
          label: { en: 'Keep Same (Control Variables)', id: 'Jaga Sama (Variabel Kontrol)' },
          detail: {
            en: 'Same starting water temperature (60°C), exact same volume (200 mL), identical cups + lids, same room air temperature, and single wrapping layer thickness!',
            id: 'Suhu awal sama (60°C), volume air sama (200 mL), gelas & tutup identik, suhu ruang sama, dan ketebalan bungkus sebanding!',
          },
        },
      ],
      miniActivity: {
        title: { en: 'Mini-Activity: Touch Test — Metal vs. Wood in the Same Room!', id: 'Aktivitas Mini: Uji Sentuh — Logam vs. Kayu di Ruangan Sama!' },
        materials: { en: '1 stainless steel spoon + 1 wooden spoon sitting on your desk at room temperature', id: '1 sendok baja tahan karat + 1 sendok kayu di atas meja pada suhu ruang yang sama' },
        steps: [
          { en: 'Hold the wooden spoon in one hand and the metal spoon in your other hand — which FEELS colder?', id: 'Pegang sendok kayu di satu tangan dan sendok logam di tangan lain — mana yang TERASA lebih dingin?' },
          { en: 'Trick reveal: BOTH spoons are the EXACT SAME room temperature (~26°C)!', id: 'Rahasianya: KEDUA sendok bersuhu ruang SAMA PERSIS (~26°C)!' },
          { en: 'Metal feels colder because it is a fast THERMAL CONDUCTOR rapidly pulling heat AWAY from your warm 37°C fingers, while wood is an insulator!', id: 'Logam terasa dingin karena ia KONDUKTOR PANAS cepat yang menyedot panas dari jarimu (37°C), sedangkan kayu adalah isolator!' },
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“Metal spoons feel colder on a desk because metal naturally has a lower temperature than wood in the same room!”',
          id: '“Sendok logam terasa lebih dingin di atas meja karena suhu logam memang lebih rendah daripada kayu!”',
        },
        truth: {
          en: 'Both sit at the EXACT same room temperature! Metal simply conducts heat out of your warm hand much faster than insulating wood!',
          id: 'Keduanya bersuhu ruangan yang SAMA PERSIS! Logam hanya menghantarkan panas keluar dari tangan hangatmu jauh lebih cepat daripada kayu!',
        },
      },
      realWorldExample: {
        en: 'Wool fleece and bubble wrap win the cooling test because they trap millions of tiny still air bubbles — and trapped still air is one of nature’s finest thermal insulators!',
        id: 'Kain wol dan bubble wrap menjuarai uji insulasi karena memerangkap jutaan kantung udara diam — dan udara diam adalah salah satu isolator panas terbaik di alam!',
      },
      funFact: {
        en: 'Polar bears and penguins survive −40°C ice using thick insulating fat layers and air-trapping fur/feathers — nature’s own wool thermos coat!',
        id: 'Beruang kutub dan penguin bertahan hidup di suhu −40°C berkat lapisan lemak tebal dan bulu pemerangkap udara — jaket termos alami!',
      },
      quickCheck: {
        question: {
          en: 'After 20 minutes in a Fair Test (starting at 60°C), Cup A (Wool) reads 52°C, Cup B (Paper) reads 44°C, and Cup C (Bare metal) reads 35°C. Which material is the BEST thermal insulator?',
          id: 'Setelah 20 menit Uji Adil (awal 60°C), Gelas A (Wol) bersuhu 52°C, Gelas B (Kertas) 44°C, dan Gelas C (Logam polos) 35°C. Bahan mana ISOLATOR PANAS TERBAIK?',
        },
        options: [
          { en: 'Cup A (Wool) — smallest temperature drop (only −8°C), slowing heat loss best!', id: 'Gelas A (Wol) — penurunan suhu terkecil (hanya −8°C), paling baik menahan panas!' },
          { en: 'Cup C (Bare metal) — biggest temperature drop (−25°C).', id: 'Gelas C (Logam polos) — penurunan suhu terbesar (−25°C).' },
          { en: 'Cup B (Paper) because 44°C is in the middle.', id: 'Gelas B (Kertas) karena 44°C ada di tengah.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The best thermal insulator loses the LEAST heat — keeping the final water temperature highest!',
          id: 'Isolator panas terbaik kehilangan panas PALING SEDIKIT sehingga suhu akhir air tetap paling tinggi!',
        },
      },
    },
  ],
  videos: [
    {
      id: 'vid-heat-transfer',
      youtubeId: 'Atnjo7dD_bA',
      title: {
        en: 'Heat Transfer — Conduction, Convection & Radiation',
        id: 'Perpindahan Kalor — Konduksi, Konveksi & Radiasi',
      },
      channel: 'Science Classroom Animation',
      duration: '3 min',
      summary: {
        en: 'Watch crystal-clear animations of how heat travels through metal handles, boiling soup currents, and glowing campfire rays!',
        id: 'Tonton animasi jernih tentang perpindahan panas melalui gagang logam, arus air mendidih, dan pancaran api unggun!',
      },
      watchQuestions: [
        { en: 'Which type of heat transfer happens when touching a hot metal pan?', id: 'Perpindahan panas jenis apa yang terjadi saat menyentuh wajan logam panas?' },
        { en: 'In convection, does warm air/water rise or sink?', id: 'Pada konveksi, apakah udara/air hangat naik atau turun?' },
        { en: 'How does heat from the Sun cross empty space to reach Earth?', id: 'Bagaimana panas Matahari melintasi ruang hampa untuk sampai ke Bumi?' },
      ],
    },
    {
      id: 'vid-solar-binocs',
      youtubeId: 'w36yxLgwUOc',
      title: {
        en: 'The Solar System — Planets, Orbits & Space Physics!',
        id: 'Tata Surya — Planet, Orbit & Fisika Antariksa!',
      },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '4 min',
      summary: {
        en: 'Blast off with Dr. Binocs to visit all 8 planets orbiting the Sun and learn awesome facts about each world!',
        id: 'Meluncur ke luar angkasa bersama Dr. Binocs mengunjungi ke-8 planet yang mengorbit Matahari!',
      },
      watchQuestions: [
        { en: 'Which 4 planets are small and rocky, and which 4 are outer giants?', id: 'Planet mana yang termasuk 4 planet dalam berbatu, dan mana 4 planet luar raksasa?' },
        { en: 'Which planet is famous for its huge icy rings?', id: 'Planet manakah yang terkenal dengan cincin esnya yang megah?' },
        { en: 'What invisible force keeps all 8 planets orbiting the Sun?', id: 'Gaya tak terlihat apa yang menjaga ke-8 planet tetap mengorbit Matahari?' },
      ],
    },
  ],
  fairTest: {
    investigationTitle: {
      en: 'Cambridge Fair Test: Best Thermal Insulator Cup for Hot Cocoa',
      id: 'Uji Adil Cambridge: Bahan Isolator Panas Terbaik untuk Minuman Hangat',
    },
    question: {
      en: 'Which wrapping material (Wool fleece, Bubble wrap, Paper, Aluminum foil, or Bare control) slows cooling of 60°C water the most over 20 minutes?',
      id: 'Bahan pembungkus manakah (Kain wol, Bubble wrap, Kertas, Aluminium foil, atau Tanpa bungkus) yang paling memperlambat pendinginan air 60°C selama 20 menit?',
    },
    changeVar: {
      en: 'Insulating material wrapped around the cup (Wool fleece, Bubble wrap, Paper, Aluminum foil, None)',
      id: 'Jenis bahan pembungkus gelas (Kain wol, Bubble wrap, Kertas, Aluminium foil, Tanpa bungkus)',
    },
    measureVar: {
      en: 'Water temperature (°C) measured every 5 minutes using a thermometer to compute total cooling drop',
      id: 'Suhu air (°C) diukur tiap 5 menit memakai termometer untuk menghitung total penurunan suhu',
    },
    keepSameVars: [
      { en: 'Same starting water temperature (60°C) and exact volume (200 mL)', id: 'Suhu awal air (60°C) dan volume tepat sama (200 mL)' },
      { en: 'Identical cups, identical sealed lids, and same room air temperature', id: 'Gelas identik, tutup gelas identik, dan diletakkan di ruangan yang sama' },
      { en: 'Read thermometer at eye level at exact 5-minute intervals', id: 'Membaca skala termometer sejajar mata tepat setiap 5 menit' },
    ],
    predictionPrompt: {
      en: 'I predict wool fleece and bubble wrap will keep water hottest because they trap tiny pockets of still air that block conduction and convection!',
      id: 'Aku memprediksi kain wol dan bubble wrap menjaga air paling panas karena memerangkap kantung udara diam penghambat kalor!',
    },
    conclusion: {
      en: 'Materials trapping air pockets (wool, bubble wrap) are top THERMAL INSULATORS showing the smallest °C drop, while bare metal conducts heat away fastest!',
      id: 'Bahan pemerangkap udara (wol, bubble wrap) adalah ISOLATOR PANAS terbaik dengan penurunan °C terkecil, sedangkan logam polos paling cepat melepas panas!',
    },
  },
  vocab: [
    { termEn: 'Energy Conservation', termId: 'Kekekalan Energi', pronunciation: '/ˌkɒn.səˈveɪ.ʃən/', definition: { en: 'Energy cannot be created or destroyed — it only transforms from one form to another.', id: 'Energi tidak dapat diciptakan atau dimusnahkan — hanya berubah bentuk.' }, example: { en: 'A solar panel transforms light energy into electrical energy.', id: 'Panel surya mengubah energi cahaya menjadi energi listrik.' }, emoji: '🔄' },
    { termEn: 'Renewable Energy', termId: 'Energi Terbarukan', pronunciation: '/rɪˈnjuː.ə.bəl/', definition: { en: 'Clean energy from natural sources that refill endlessly (solar, wind, hydro, geothermal).', id: 'Energi bersih alami yang tidak habis (surya, angin, air, panas bumi).' }, example: { en: 'Indonesia has rich geothermal and solar renewable potential.', id: 'Indonesia kaya potensi energi terbarukan panas bumi dan surya.' }, emoji: '🌱' },
    { termEn: 'Conduction', termId: 'Konduksi', pronunciation: '/kənˈdʌk.ʃən/', definition: { en: 'Heat transfer through SOLIDS via direct particle vibration without particles moving places.', id: 'Perpindahan kalor lewat zat PADAT tanpa disertai perpindahan partikelnya.' }, example: { en: 'A metal spoon heats up in hot bakso soup by conduction.', id: 'Sendok logam memanas dalam kuah bakso lewat konduksi.' }, emoji: '🥄' },
    { termEn: 'Convection', termId: 'Konveksi', pronunciation: '/kənˈvek.ʃən/', definition: { en: 'Heat transfer in LIQUIDS & GASES as warm fluid rises and cool fluid sinks.', id: 'Perpindahan kalor pada zat CAIR & GAS disertai aliran partikel fluida.' }, example: { en: 'Sea breezes and land breezes are giant natural convection loops.', id: 'Angin laut dan angin darat adalah arus konveksi alami raksasa.' }, emoji: '🍲' },
    { termEn: 'Radiation', termId: 'Radiasi', pronunciation: '/ˌreɪ.diˈeɪ.ʃən/', definition: { en: 'Heat transfer via invisible infrared waves needing NO medium — crosses empty space!', id: 'Perpindahan kalor lewat pancaran gelombang tanpa perantara — menembus ruang hampa!' }, example: { en: 'Sunlight warms planet Earth across space by radiation.', id: 'Panas Matahari mencapai Bumi melewati antariksa secara radiasi.' }, emoji: '☀️' },
    { termEn: 'Thermal Insulator', termId: 'Isolator Panas', pronunciation: '/ˈθɜː.məl/', definition: { en: 'Material that slows heat transfer (wood, wool, plastic, trapped air, vacuum).', id: 'Bahan penghambat perpindahan panas (kayu, wol, plastik, udara diam, vakum).' }, example: { en: 'Vacuum thermos walls and wooden pot handles are thermal insulators.', id: 'Dinding vakum termos dan gagang panci kayu adalah isolator panas.' }, emoji: '🧊' },
    { termEn: 'Earth’s Rotation', termId: 'Rotasi Bumi', pronunciation: '/rəʊˈteɪ.ʃən/', definition: { en: 'Earth spinning West → East on its axis every 24h, causing Day/Night & time zones.', id: 'Perputaran Bumi Barat → Timur pada porosnya tiap 24 jam, penyebab Siang/Malam & zona waktu.' }, example: { en: 'Rotation creates Indonesia’s WIB, WITA, and WIT time zones.', id: 'Rotasi menciptakan zona waktu WIB, WITA, dan WIT di Indonesia.' }, emoji: '🌍' },
    { termEn: 'Earth’s Revolution', termId: 'Revolusi Bumi', pronunciation: '/ˌrev.əˈluː.ʃən/', definition: { en: 'Earth’s 365¼-day elliptical orbit around the Sun causing years, leap years & seasons.', id: 'Peredaran Bumi mengelilingi Matahari selama 365¼ hari penyebab tahun, kabisat & musim.' }, example: { en: 'Four ¼-day orbit remainders add February 29 every Leap Year.', id: 'Empat sisa ¼ hari revolusi membentuk tanggal 29 Februari di Tahun Kabisat.' }, emoji: '🛸' },
    { termEn: 'Axial Tilt (23.5°)', termId: 'Kemiringan Poros (23,5°)', pronunciation: '/ˈæk.si.əl tɪlt/', definition: { en: '23.5° slant of Earth’s axis causing Northern & Southern hemispheres to experience opposite seasons.', id: 'Kemiringan poros Bumi 23,5° penyebab belahan Utara & Selatan mengalami musim berlawanan.' }, example: { en: 'In June, Earth’s North tilts toward the Sun for Northern Summer.', id: 'Bulan Juni, belahan Utara condong ke Matahari mengalami Musim Panas.' }, emoji: '📐' },
    { termEn: 'Inner vs. Outer Planets', termId: 'Planet Dalam vs. Luar', pronunciation: '/ˈplæn.ɪts/', definition: { en: '4 small rocky inner planets (Mercury–Mars) separated by Asteroid Belt from 4 giant outer planets (Jupiter–Neptune).', id: '4 planet dalam berbatu (Merkurius–Mars) dipisahkan Sabuk Asteroid dari 4 planet luar raksasa (Jupiter–Neptunus).' }, example: { en: 'Jupiter is the largest gas giant and Venus is the hottest planet.', id: 'Jupiter adalah planet terbesar dan Venus adalah planet terpanas.' }, emoji: '🪐' },
    { termEn: 'Moon Phases', termId: 'Fase Bulan', pronunciation: '/muːn feɪz/', definition: { en: '29.5-day cycle of changing sunlit Moon shapes seen as the Moon orbits Earth.', id: 'Siklus ~29,5 hari perubahan bentuk terang Bulan saat mengelilingi Bumi.' }, example: { en: 'The Islamic Hijriah calendar follows the Moon’s 29.5-day phases.', id: 'Kalender Hijriah mengikuti siklus fase Bulan selama ~29,5 hari.' }, emoji: '🌙' },
    { termEn: 'Solar Eclipse', termId: 'Gerhana Matahari', pronunciation: '/ˈsəʊ.lər ɪˈklɪps/', definition: { en: 'Daytime alignment Sun — Moon — Earth where Moon casts its shadow onto Earth.', id: 'Posisi lurus siang hari Matahari — Bulan — Bumi saat Bulan menutupi cahaya Matahari.' }, example: { en: 'Always wear ISO-certified eclipse glasses to view a Solar Eclipse!', id: 'Selalu pakai kacamata gerhana bersertifikat saat mengamati Gerhana Matahari!' }, emoji: '🌑' },
    { termEn: 'Lunar Eclipse', termId: 'Gerhana Bulan', pronunciation: '/ˈluː.nər ɪˈklɪps/', definition: { en: 'Nighttime Full-Moon alignment Sun — Earth — Moon where Earth shades the Moon.', id: 'Posisi lurus malam Purnama Matahari — Bumi — Bulan saat bayangan Bumi menutupi Bulan.' }, example: { en: 'During a total Lunar Eclipse, the Moon glows a safe coppery red!', id: 'Saat Gerhana Bulan Total, Bulan aman dilihat dan tampak merah tembaga!' }, emoji: '🌕' },
    { termEn: 'Artificial Satellite', termId: 'Satelit Buatan', pronunciation: '/ˈsæt.əl.aɪt/', definition: { en: 'Solar-powered human spacecraft orbiting Earth for internet, GPS, and weather forecasts.', id: 'Wahana antariksa bertenaga surya pengorbit Bumi untuk internet, GPS, dan cuaca.' }, example: { en: 'Indonesia launched Palapa A1 in 1976 and SATRIA-1 for school internet.', id: 'Indonesia meluncurkan Palapa A1 (1976) dan SATRIA-1 untuk internet sekolah.' }, emoji: '🛰️' },
  ],
  quiz: [
    {
      id: 'q-es-1', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which energy transformation occurs inside a Solar Panel (PLTS)?', id: 'Perubahan energi apakah yang terjadi di dalam Panel Surya (PLTS)?' },
      options: [
        { en: 'Light (Solar) energy → Electrical energy', id: 'Energi Cahaya (Surya) → Energi Listrik' },
        { en: 'Sound energy → Kinetic energy', id: 'Energi Bunyi → Energi Gerak' },
        { en: 'Electrical energy → Chemical energy', id: 'Energi Listrik → Energi Kimia' },
        { en: 'Magnetic energy → Sound energy', id: 'Energi Magnet → Energi Bunyi' },
      ],
      correctIndex: 0,
      explanation: { en: 'Photovoltaic solar panels convert sunlight straight into clean electrical energy!', id: 'Panel surya fotovoltaik mengubah sinar Matahari langsung menjadi listrik bersih!' },
    },
    {
      id: 'q-es-2', chapterId: 'energy-heat-space', type: 'application', difficulty: 'Explorer',
      question: { en: 'A metal spoon left standing in hot bakso soup becomes hot all the way up its handle. Which heat transfer is this?', id: 'Sendok logam yang dibiarkan dalam kuah bakso panas ikut memanas hingga ujung gagangnya. Ini perpindahan panas secara:' },
      options: [
        { en: 'Conduction (Konduksi)', id: 'Konduksi (Conduction)' },
        { en: 'Convection (Konveksi)', id: 'Konveksi (Convection)' },
        { en: 'Radiation (Radiasi)', id: 'Radiasi (Radiation)' },
        { en: 'Reflection (Pemantulan)', id: 'Pemantulan (Reflection)' },
      ],
      correctIndex: 0,
      explanation: { en: 'Heat travels particle-to-particle through the solid metal spoon by CONDUCTION!', id: 'Panas merambat dari partikel ke partikel melalui sendok logam padat secara KONDUKSI!' },
    },
    {
      id: 'q-es-3', chapterId: 'energy-heat-space', type: 'application', difficulty: 'Scientist',
      question: { en: 'How does warmth from the Sun cross 150 million km of empty airless space to reach Earth?', id: 'Bagaimana panas Matahari melintasi 150 juta km ruang hampa tanpa udara untuk sampai ke Bumi?' },
      options: [
        { en: 'Radiation (Radiasi — invisible electromagnetic heat waves needing NO medium!)', id: 'Radiasi (pancaran gelombang panas tanpa membutuhkan zat perantara!)' },
        { en: 'Conduction through air molecules.', id: 'Konduksi lewat molekul udara.' },
        { en: 'Convection ocean currents.', id: 'Arus konveksi air laut.' },
        { en: 'Magnetic friction.', id: 'Gesekan magnetik.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Only RADIATION can cross empty vacuum space because conduction & convection require matter particles!', id: 'Hanya RADIASI yang menembus ruang hampa karena konduksi & konveksi membutuhkan partikel medium!' },
    },
    {
      id: 'q-es-4', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Explorer',
      question: { en: 'What causes DAY and NIGHT on Earth every 24 hours?', id: 'Apa penyebab terjadinya SIANG dan MALAM di Bumi setiap 24 jam?' },
      options: [
        { en: 'Earth’s ROTATION spinning on its own axis (West → East).', id: 'ROTASI Bumi berputar pada porosnya sendiri (Barat → Timur).' },
        { en: 'The Moon blocking the Sun every night.', id: 'Bulan menutupi Matahari setiap malam.' },
        { en: 'Earth orbiting the Sun every day.', id: 'Bumi mengelilingi Matahari setiap hari.' },
        { en: 'The Sun switching off at bedtime.', id: 'Matahari padam di malam hari.' },
      ],
      correctIndex: 0,
      explanation: { en: 'One 24-hour spin turns each half of Earth toward the Sun (Day) and away from the Sun (Night)!', id: 'Rotasi 24 jam membuat separuh Bumi bergantian menghadap Matahari (Siang) dan membelakanginya (Malam)!' },
    },
    {
      id: 'q-es-5', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Which TWO factors together cause the 4 opposite seasons in the Northern and Southern Hemispheres?', id: 'DUA faktor manakah yang bersama-sama menyebabkan 4 musim berlawanan di Belahan Utara dan Selatan?' },
      options: [
        { en: 'Earth’s 23.5° axial tilt AND Earth’s 365¼-day orbit (revolution) around the Sun!', id: 'Kemiringan poros Bumi 23,5° DAN revolusi Bumi 365¼ hari mengelilingi Matahari!' },
        { en: 'Clouds and ocean waves.', id: 'Awan dan ombak laut.' },
        { en: 'Only the Moon’s phases.', id: 'Hanya fase Bulan.' },
        { en: 'Earth moving super close to Jupiter.', id: 'Bumi mendekati Jupiter.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Axial tilt + yearly orbit cause each hemisphere to receive direct summer sunlight and slanted winter sunlight in turn!', id: 'Kemiringan poros 23,5° + revolusi menyebabkan tiap belahan bergantian menerima sinar Matahari tegak (panas) dan miring (dingin)!' },
    },
    {
      id: 'q-es-6', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which list contains ONLY clean RENEWABLE energy sources?', id: 'Daftar manakah yang HANYA berisi sumber ENERGI TERBARUKAN bersih?' },
      options: [
        { en: 'Solar, Wind, Hydroelectric, Geothermal', id: 'Surya, Angin (Bayu), Tenaga Air, Panas Bumi' },
        { en: 'Coal, Petrol, Natural Gas', id: 'Batu bara, Bensin, Gas alam' },
        { en: 'Solar, Coal, Diesel', id: 'Surya, Batu bara, Solar' },
        { en: 'Oil, Plastic, Charcoal', id: 'Minyak bumi, Plastik, Arang' },
      ],
      correctIndex: 0,
      explanation: { en: 'Sun, wind, flowing water, and geothermal volcanic heat replenish naturally with low emissions!', id: 'Matahari, angin, aliran air, dan panas bumi selalu terbarukan secara alami serta bersih!' },
    },
    {
      id: 'q-es-7', chapterId: 'energy-heat-space', type: 'application', difficulty: 'Scientist',
      question: { en: 'Why do Indonesian fishermen use Land Breezes (Angin Darat) at night and Sea Breezes (Angin Laut) by day?', id: 'Perpindahan kalor apakah yang menggerakkan Angin Darat di malam hari dan Angin Laut di siang hari bagi nelayan Indonesia?' },
      options: [
        { en: 'Convection — warm air rises and cooler air flows sideways to replace it!', id: 'Konveksi — udara hangat naik dan udara lebih sejuk mengalir menggantikannya!' },
        { en: 'Conduction through solid ocean floors.', id: 'Konduksi lewat dasar laut padat.' },
        { en: 'Magnetic pull from iron boats.', id: 'Tarikan magnet dari kapal besi.' },
        { en: 'Sound echo waves.', id: 'Gelombang gema bunyi.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Sea breezes & land breezes are giant natural CONVECTION air loops along every tropical coastline!', id: 'Angin laut dan angin darat adalah arus KONVEKSI udara alami di seluruh pantai tropis!' },
    },
    {
      id: 'q-es-8', chapterId: 'energy-heat-space', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'Which planet is the LARGEST in our Solar System, and which invisible force keeps all 8 planets in orbit?', id: 'Planet manakah yang TERBESAR di Tata Surya, dan gaya apa yang menjaga ke-8 planet tetap di orbitnya?' },
      options: [
        { en: 'Jupiter; kept in orbit by the Sun’s enormous Gravity!', id: 'Jupiter; dijaga di orbitnya oleh Gravitasi Matahari yang sangat besar!' },
        { en: 'Mars; kept in orbit by Friction.', id: 'Mars; dijaga oleh Gaya Gesek.' },
        { en: 'Saturn; kept in orbit by Air Resistance.', id: 'Saturnus; dijaga oleh Hambatan Udara.' },
        { en: 'Earth; kept in orbit by Electricity.', id: 'Bumi; dijaga oleh Listrik.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Jupiter is the giant king of planets, and the Sun’s gravity holds every planet cleanly on its orbital path!', id: 'Jupiter adalah planet gas terbesar, dan gravitasi Matahari menahan seluruh planet di lintasan orbitnya!' },
    },
    {
      id: 'q-es-9', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Which planet is the HOTTEST (~465°C) in our Solar System — even hotter than Mercury — because of its super-thick CO₂ cloud blanket?', id: 'Planet manakah yang PALING PANAS (~465°C) di Tata Surya — bahkan lebih panas dari Merkurius — akibat selimut tebal gas CO₂?' },
      options: [
        { en: 'Venus (2nd planet from the Sun)!', id: 'Venus (planet ke-2 dari Matahari)!' },
        { en: 'Mercury (1st planet).', id: 'Merkurius (planet ke-1).' },
        { en: 'Mars (4th planet).', id: 'Mars (planet ke-4).' },
        { en: 'Neptune (8th planet).', id: 'Neptunus (planet ke-8).' },
      ],
      correctIndex: 0,
      explanation: { en: 'Venus’s runaway greenhouse atmosphere traps heat day and night, making it hotter than closer Mercury!', id: 'Atmosfer tebal CO₂ Venus memerangkap efek rumah kaca ekstrem sehingga jauh lebih panas daripada Merkurius!' },
    },
    {
      id: 'q-es-10', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Scientist',
      question: { en: 'What is the EXACT alignment of Sun, Moon, and Earth during a SOLAR ECLIPSE (Gerhana Matahari)?', id: 'Bagaimanakah urutan posisi lurus yang TEPAT saat terjadi GERHANA MATAHARI?' },
      options: [
        { en: 'Sun — Moon — Earth (during daytime New Moon!)', id: 'Matahari — Bulan — Bumi (siang hari saat Bulan Baru!)' },
        { en: 'Sun — Earth — Moon (during nighttime Full Moon).', id: 'Matahari — Bumi — Bulan (malam hari saat Purnama).' },
        { en: 'Earth — Sun — Moon.', id: 'Bumi — Matahari — Bulan.' },
        { en: 'Sun — Mars — Earth.', id: 'Matahari — Mars — Bumi.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Solar Eclipse = Moon in the middle (S–M–E); Lunar Eclipse = Earth in the middle (S–E–M)!', id: 'Gerhana Matahari = Bulan di tengah (M–B–Bu); Gerhana Bulan = Bumi di tengah (M–Bu–B)!' },
    },
    {
      id: 'q-es-11', chapterId: 'energy-heat-space', type: 'application', difficulty: 'Scientist',
      question: { en: 'Inside a Vacuum Thermos flask, what job does the shiny silvered MIRROR lining on the inner glass wall perform?', id: 'Di dalam termos air panas, apa tugas lapisan kaca MENGILAP seperti cermin di dinding dalamnya?' },
      options: [
        { en: 'Reflects heat RADIATION waves back inside the drink so heat stays trapped!', id: 'Memantulkan gelombang RADIASI panas kembali ke dalam minuman agar tetap hangat!' },
        { en: 'Generates electricity to boil the water.', id: 'Menghasilkan listrik untuk merebus air.' },
        { en: 'Creates sea breeze convection.', id: 'Menciptakan angin laut konveksi.' },
        { en: 'Only makes the inside look pretty.', id: 'Hanya agar bagian dalam terlihat cantik.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Vacuum blocks Conduction & Convection, while shiny mirror walls reflect Radiation back inward!', id: 'Vakum menahan Konduksi & Konveksi, sedangkan dinding cermin mengilap memantulkan Radiasi panas ke dalam!' },
    },
    {
      id: 'q-es-12', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Why does the Moon shine brightly in the night sky even though it is made of cold dark rock?', id: 'Mengapa Bulan tampak bersinar terang di langit malam padahal terbuat dari batuan gelap yang dingin?' },
      options: [
        { en: 'The Moon REFLECTS sunlight shining onto its surface!', id: 'Bulan MEMANTULKAN cahaya Matahari yang jatuh ke permukaannya!' },
        { en: 'The Moon burns coal inside its craters.', id: 'Bulan membakar batu bara di dalam kawahnya.' },
        { en: 'The Moon is a small burning star.', id: 'Bulan adalah bintang kecil yang terbakar.' },
        { en: 'Streetlamps on Earth illuminate the Moon.', id: 'Lampu jalan di Bumi menerangi Bulan.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Only stars like the Sun produce their own light; planets and moons shine purely by reflecting sunlight!', id: 'Hanya bintang seperti Matahari yang menghasilkan cahaya sendiri; planet dan bulan hanya memantulkan cahaya Matahari!' },
    },
    {
      id: 'q-es-13', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Which historic Indonesian satellite launched in 1976 made Indonesia the 3rd nation in the world with a domestic communications satellite?', id: 'Satelit bersejarah Indonesia manakah yang diluncurkan tahun 1976 dan menjadikan Indonesia negara ke-3 di dunia pemilik satelit komunikasi domestik?' },
      options: [
        { en: 'Palapa A1 (followed today by SATRIA-1)!', id: 'Palapa A1 (dilanjutkan SATRIA-1 masa kini)!' },
        { en: 'Voyager 1.', id: 'Voyager 1.' },
        { en: 'Apollo 11.', id: 'Apollo 11.' },
        { en: 'Hubble Telescope.', id: 'Teleskop Hubble.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Named after Gajah Mada’s unifying Palapa Oath, Palapa A1 united telecommunications across Indonesia’s 17,000+ islands!', id: 'Dinamai dari Sumpah Palapa Gajah Mada, satelit Palapa A1 menyatukan telekomunikasi di 17.000+ pulau Nusantara!' },
    },
    {
      id: 'q-es-14', chapterId: 'energy-heat-space', type: 'application', difficulty: 'Scientist',
      question: { en: 'Both a metal spoon and a wooden spoon sit untouched on a 26°C classroom table. Why does the metal spoon FEEL colder to your hand?', id: 'Sendok logam dan sendok kayu diletakkan bersama di meja kelas bersuhu 26°C. Mengapa sendok logam TERASA lebih dingin di tanganmu?' },
      options: [
        { en: 'Both are 26°C, yet metal is a fast THERMAL CONDUCTOR rapidly pulling heat away from your 37°C fingers!', id: 'Suhu keduanya sama-sama 26°C, tapi logam adalah KONDUKTOR PANAS cepat yang menyedot panas dari jarimu (37°C)!' },
        { en: 'Metal spoons are naturally frozen at 0°C.', id: 'Sendok logam secara alami bersuhu beku 0°C.' },
        { en: 'Wood generates its own internal fire.', id: 'Kayu menghasilkan api sendiri di dalamnya.' },
        { en: 'Metal absorbs air into your hand.', id: 'Logam menyerap udara ke dalam tangan.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Your skin senses the RATE of heat leaving your fingers — fast conductors feel cold while insulators feel warm!', id: 'Kulit merasakan KECEPATAN keluarnya panas dari jari — konduktor cepat terasa dingin, isolator terasa hangat!' },
    },
    {
      id: 'q-es-15', chapterId: 'energy-heat-space', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'In a Thermal Insulator Fair Test comparing Wool vs. Paper vs. Foil cups, which factor MUST stay strictly IDENTICAL for every cup?', id: 'Pada Uji Adil Isolator Panas membandingkan gelas Wol vs. Kertas vs. Foil, faktor manakah yang WAJIB dijaga SAMA PERSIS untuk setiap gelas?' },
      options: [
        { en: 'Same starting water temperature (60°C), same volume (200 mL), identical lids & same room!', id: 'Suhu awal air sama (60°C), volume sama (200 mL), tutup identik & ruangan yang sama!' },
        { en: 'Pour boiling 100°C water in Wool and cold 20°C water in Paper.', id: 'Menuang air 100°C ke Wol dan air 20°C ke Kertas.' },
        { en: 'Place the Foil cup inside a freezer while Wool stays in sunlight.', id: 'Menaruh gelas Foil di freezer sementara Wol di bawah matahari.' },
        { en: 'Never use a thermometer.', id: 'Tidak perlu memakai termometer.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Controlling starting temperature, volume, lid, and environment ensures ONLY the wrapping material causes cooling differences!', id: 'Mengontrol suhu awal, volume, tutup, dan ruang memastikan HANYA bahan pembungkus yang memengaruhi laju pendinginan!' },
    },
  ],
  trueFalse: [
    { id: 'tf-es-1', statement: { en: 'Heat naturally flows from a COLD ice cube into a HOT mug of tea.', id: 'Kalor mengalir alami dari es batu DINGIN menuju teh PANAS.' }, isTrue: false, explanation: { en: 'FALSE! Heat ALWAYS flows from HOTTER to COOLER objects (from hot tea into the ice cube)!', id: 'SALAH! Kalor SELALU mengalir dari benda PANAS ke benda DINGIN (dari teh panas ke es batu)!' } },
    { id: 'tf-es-2', statement: { en: 'Sunlight reaches Earth across empty vacuum space by RADIATION.', id: 'Panas Matahari mencapai Bumi melewati ruang hampa secara RADIASI.' }, isTrue: true, explanation: { en: 'TRUE! Radiation is the ONLY heat transfer needing no solid, liquid, or gas medium!', id: 'BENAR! Radiasi adalah satu-satunya perpindahan kalor tanpa memerlukan zat perantara!' } },
    { id: 'tf-es-3', statement: { en: 'Earth takes 24 hours to orbit all the way around the Sun.', id: 'Bumi membutuhkan 24 jam untuk mengelilingi Matahari satu kali penuh.' }, isTrue: false, explanation: { en: 'FALSE! 24 hours is one ROTATION (spin); one REVOLUTION around the Sun takes 365¼ days (1 year)!', id: 'SALAH! 24 jam adalah satu ROTASI; satu REVOLUSI mengelilingi Matahari butuh 365¼ hari (1 tahun)!' } },
    { id: 'tf-es-4', statement: { en: 'Wind turbines transform Kinetic energy of moving air into clean Electrical energy.', id: 'Turbin angin mengubah energi Gerak udara menjadi energi Listrik bersih.' }, isTrue: true, explanation: { en: 'TRUE! Wind spins turbine blades driving an electromagnetic generator!', id: 'BENAR! Angin memutar bilah turbin yang menggerakkan generator listrik!' } },
    { id: 'tf-es-5', statement: { en: 'Cooking pot handles use wood or plastic because they are good thermal insulators.', id: 'Gagang panci memakai kayu atau plastik karena keduanya isolator panas yang baik.' }, isTrue: true, explanation: { en: 'TRUE! Thermal insulators slow conduction so your hands never burn!', id: 'BENAR! Isolator panas menghambat rambatan konduksi agar tangan tetap aman!' } },
    { id: 'tf-es-6', statement: { en: 'Energy disappears completely from the universe once a flashlight battery runs out.', id: 'Energi musnah sepenuhnya dari alam semesta saat baterai senter habis.' }, isTrue: false, explanation: { en: 'FALSE! Energy is conserved — chemical battery energy transformed into light and heat!', id: 'SALAH! Energi kekal — energi kimia baterai berubah menjadi energi cahaya dan panas!' } },
    { id: 'tf-es-7', statement: { en: 'Venus is hotter than Mercury because Venus’s thick CO₂ clouds trap extreme greenhouse heat.', id: 'Venus lebih panas daripada Merkurius karena awan tebal CO₂ Venus memerangkap panas ekstrem.' }, isTrue: true, explanation: { en: 'TRUE! Venus reaches ~465°C day and night, hotter than closer Mercury!', id: 'BENAR! Suhu Venus mencapai ~465°C siang dan malam, lebih panas daripada Merkurius!' } },
    { id: 'tf-es-8', statement: { en: 'Summer happens because Earth orbits much closer to the Sun in June for the whole planet.', id: 'Musim Panas terjadi karena jarak Bumi lebih dekat ke Matahari pada bulan Juni untuk seluruh dunia.' }, isTrue: false, explanation: { en: 'FALSE! Earth’s 23.5° axial tilt causes opposite seasons in Northern vs. Southern hemispheres!', id: 'SALAH! Kemiringan poros Bumi 23,5° menyebabkan musim berlawanan di belahan Utara dan Selatan!' } },
    { id: 'tf-es-9', statement: { en: 'During a Solar Eclipse, the Moon sits directly between the Sun and Earth.', id: 'Saat Gerhana Matahari, Bulan berada tepat di antara Matahari dan Bumi.' }, isTrue: true, explanation: { en: 'TRUE! Solar Eclipse = Sun — Moon — Earth (and ALWAYS use ISO eclipse glasses!).', id: 'BENAR! Gerhana Matahari = Matahari — Bulan — Bumi (dan WAJIB pakai kacamata gerhana!).' } },
    { id: 'tf-es-10', statement: { en: 'Moon phases like Crescent Moon happen because Earth’s shadow covers the Moon every night.', id: 'Fase Bulan seperti Bulan Sabit terjadi karena bayangan Bumi menutupi Bulan setiap malam.' }, isTrue: false, explanation: { en: 'FALSE! Moon phases come from viewing angles of the Moon’s sunlit side — Earth’s shadow only hits during Lunar Eclipses!', id: 'SALAH! Fase Bulan akibat perubahan sudut pandang sisi terang Bulan — bayangan Bumi hanya menutupi saat Gerhana Bulan!' } },
  ],
  matchPairs: [
    { id: 'm-es-1', left: { en: 'Conduction (Konduksi)', id: 'Konduksi (Padat)' }, right: { en: 'Heat through solid metal spoon', id: 'Panas merambat di sendok logam padat' } },
    { id: 'm-es-2', left: { en: 'Convection (Konveksi)', id: 'Konveksi (Cair/Gas)' }, right: { en: 'Boiling soup & sea/land breezes', id: 'Air mendidih & angin laut/darat' } },
    { id: 'm-es-3', left: { en: 'Radiation (Radiasi)', id: 'Radiasi (Tanpa Medium)' }, right: { en: 'Sun’s warmth crossing empty space', id: 'Panas Matahari melintasi ruang hampa' } },
    { id: 'm-es-4', left: { en: 'Earth Rotation (24h)', id: 'Rotasi Bumi (24 jam)' }, right: { en: 'Day/Night & WIB / WITA / WIT', id: 'Siang/Malam & zona WIB / WITA / WIT' } },
    { id: 'm-es-5', left: { en: 'Earth Revolution (365¼d)', id: 'Revolusi Bumi (365¼ hari)' }, right: { en: 'Seasons (with 23.5° tilt) & Leap Year', id: 'Musim (poros 23,5°) & Tahun Kabisat' } },
    { id: 'm-es-6', left: { en: '4 Rocky Inner Planets', id: '4 Planet Dalam Berbatu' }, right: { en: 'Mercury, Venus, Earth, Mars', id: 'Merkurius, Venus, Bumi, Mars' } },
    { id: 'm-es-7', left: { en: 'Solar Eclipse (S–M–E)', id: 'Gerhana Matahari (M–B–Bu)' }, right: { en: 'Moon casts shadow onto Earth', id: 'Bulan menutupi cahaya Matahari' } },
    { id: 'm-es-8', left: { en: 'Lunar Eclipse (S–E–M)', id: 'Gerhana Bulan (M–Bu–B)' }, right: { en: 'Earth shades the Full Moon', id: 'Bayangan Bumi menutupi Purnama' } },
  ],
};
