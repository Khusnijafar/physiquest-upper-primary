import { Chapter } from '../types/curriculum';

export const CHAPTER_2_MATTER: Chapter = {
  id: 'states-of-matter',
  number: 2,
  grade: 4,
  strand: 'matter-earth',
  slug: 'states-of-matter',
  title: {
    en: 'States of Matter & Phase Changes',
    id: 'Wujud Zat & Perubahannya',
  },
  subtitle: {
    en: 'Measure mass & volume, zoom into 3D particles of Solids, Liquids & Gases, master all 6 phase changes, reversible vs. chemical reactions, dissolving & separating mixtures!',
    id: 'Ukur massa & volume, intip partikel 3D Padat, Cair & Gas, kuasai 6 perubahan wujud, perubahan fisika vs. kimia, larutan & pemisahan campuran!',
  },
  gradeTag: {
    en: 'Grade 4 • Cambridge Stage 4–5 Chemistry (0097)',
    id: 'Kelas 4 SD • IPAS Materi & Zat (Fase B — Bab 2)',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 4 (Fase B) Bab 2: Matter and Its Changes of State — Topics A (Mass & Volume), B (3 States) & C (6 Phase Changes)',
    id: 'Kurikulum Merdeka IPAS Kelas 4 (Fase B) Bab 2: Wujud Zat dan Perubahannya — Topik A (Materi, Massa & Volume), Topik B (3 Wujud Zat) & Topik C (Perubahan Wujud)',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Science (0097) Stage 4–5 Chemistry: Particle Model (4Cm.02–03), Granular Solids (4Cp.03), Evaporation vs. Boiling (5Cc.03), Solutions & Separating Mixtures (5Cc.04–06, 5Cm.02)',
    id: 'Cambridge Primary Science (0097) Stage 4–5 Kimia: Model Partikel (4Cm.02–03), Padatan Serbuk (4Cp.03), Evaporasi vs. Mendidih (5Cc.03), Larutan & Pemisahan Campuran (5Cc.04–06, 5Cm.02)',
  },
  image: '/images/ch-matter.jpg',
  themeColor: '#2B6CB0',
  accentBg: 'from-[#3B82C4] to-[#1D4E89]',
  badgeBg: 'bg-[#E3F1FA] text-[#1D476E] border-[#2B6CB0]',
  emoji: '🧊',
  learningGoals: [
    {
      en: 'Define Matter (has Mass & Volume), distinguish it from Energy (light/sound/heat), and measure irregular solids using water displacement.',
      id: 'Menjelaskan definisi Materi (bermassa & bervolume), membedakannya dari Energi, dan mengukur volume benda tak beraturan lewat perpindahan air.',
    },
    {
      en: 'Use the Cambridge 3D Particle Model to explain properties of Solids, Liquids, Gases, and why granular solids like sand can pour.',
      id: 'Memakai Model Partikel 3D Cambridge untuk menjelaskan sifat Padat, Cair, Gas, serta mengapa serbuk pasir/tepung bisa dituang.',
    },
    {
      en: 'Classify all 6 phase changes (Melting, Freezing, Evaporation/Boiling, Condensation, Sublimation, Deposition) by heat absorbed vs. released.',
      id: 'Mengelompokkan 6 perubahan wujud zat (Mencair, Membeku, Menguap, Mengembun, Menyublim, Mengkristal) berdasarkan serapan & pelepasan kalor.',
    },
    {
      en: 'Contrast slow surface Evaporation (any temperature) vs. rapid Boiling (100°C for pure water) and explain 3 factors that speed drying.',
      id: 'Membedakan penguapan perlahan (Evaporasi di suhu berapa saja) vs. Mendidih cepat (100°C air murni) serta 3 faktor percepatan penguapan.',
    },
    {
      en: 'Distinguish Reversible Physical Changes (melting ice, dissolving salt) from Irreversible Chemical Reactions (burning wood, rusting iron).',
      id: 'Membedakan Perubahan Fisika yang dapat kembali (reversibel) dengan Perubahan Kimia tak dapat kembali (terbentuk zat baru).',
    },
    {
      en: 'Explain Dissolving (Solute + Solvent = Solution with conserved mass!) and choose Filtration, Evaporation, or Sieving to separate mixtures.',
      id: 'Menjelaskan proses Melarut (Zat Terlarut + Pelarut = Larutan dengan massa tetap!) dan memilih Penyaringan, Penguapan, atau Pengayakan.',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1: WHAT IS MATTER? MASS, VOLUME & WATER DISPLACEMENT
    // =========================================================================
    {
      id: 'mt-1',
      title: {
        en: 'What Is Matter? Measuring Mass, Volume & Water Displacement',
        id: 'Apa Itu Materi? Mengukur Massa, Volume & Perpindahan Air',
      },
      badge: { en: 'Chemistry Foundations', id: 'Dasar Materi' },
      standardTag: {
        en: 'Merdeka Bab 2 Topik A • Cambridge Stage 4 Chemistry',
        id: 'Merdeka Bab 2 Topik A • Cambridge Kimia Stage 4',
      },
      body: {
        en: 'Look around your classroom — your wooden desk, drinking water, backpack, and even the invisible AIR filling the room are all MATTER (Materi/Zat)! Every piece of matter obeys two strict rules: (1) it has MASS (amount of stuff inside, measured on a balance scale in grams or kilograms), and (2) it occupies VOLUME (amount of 3D space it takes up, measured in milliliters mL or liters L). Meanwhile, sunlight, sound waves, heat, and shadows are NOT matter — they are forms of ENERGY!',
        id: 'Amati sekeliling kelasmu — meja kayu, air minum, tas, bahkan UDARA tak terlihat yang kamu hirup semuanya adalah MATERI (Zat)! Setiap materi wajib memenuhi dua syarat: (1) memiliki MASSA (jumlah zat penyusunnya, diukur dengan timbangan/neraca dalam gram atau kg), dan (2) memiliki VOLUME (menempati ruang 3D, diukur dalam mL atau liter). Sementara itu, cahaya, bunyi, panas, dan bayangan BUKAN materi — melainkan ENERGI!',
      },
      keyPoints: [
        {
          emoji: '⚖️',
          label: { en: 'Mass ≠ Size! (Massa Bukan Sekadar Ukuran)', id: 'Massa Berbeda dari Ukuran!' },
          detail: {
            en: 'A small iron marble can have MORE mass than a giant fluffy pillow! Mass depends on how tightly packed the matter particles are, not just how big an object looks.',
            id: 'Kelereng besi kecil bisa bermassa LEBIH BESAR daripada bantal kapas besar! Massa bergantung pada kepadatan zat, bukan sekadar ukuran luar.',
          },
        },
        {
          emoji: '🧪',
          label: { en: 'Water Displacement (Volume Batu)', id: 'Mengukur Volume Benda Tak Beraturan' },
          detail: {
            en: 'How do you measure the volume of an irregular rock? Drop it into a measuring cylinder with 50 mL of water! If the water level rises to 68 mL, the rock’s exact volume is 68 − 50 = 18 mL!',
            id: 'Bagaimana mengukur volume batu yang bentuknya tak beraturan? Celupkan ke gelas ukur berisi 50 mL air! Jika permukaan air naik ke 68 mL, maka volume batu = 68 − 50 = 18 mL!',
          },
        },
      ],
      comparisonTable: {
        title: {
          en: 'Matter vs. Non-Matter Quick Check (Jangan Sampai Tertukar!)',
          id: 'Tabel Pembeda: Materi (Zat) vs. Bukan Materi (Energi)',
        },
        headers: [
          { en: 'Category', id: 'Kelompok' },
          { en: 'Has Mass & Volume?', id: 'Punya Massa & Volume?' },
          { en: 'Everyday Examples', id: 'Contoh Sehari-hari' },
        ],
        rows: [
          [
            { en: '✅ MATTER (Materi / Zat)', id: '✅ MATERI / ZAT' },
            { en: 'YES — can be weighed & takes up 3D space', id: 'YA — bisa ditimbang & menempati ruang' },
            { en: 'Ice, water, cooking oil, rocks, sugar, air inside balloons, clouds', id: 'Es, air, minyak goreng, batu, gula, udara di ban/balon, awan' },
          ],
          [
            { en: '⚡ NOT MATTER (Energy / Phenomena)', id: '⚡ BUKAN MATERI (Energi / Fenomena)' },
            { en: 'NO — zero mass and takes up zero physical space', id: 'TIDAK — tidak bermassa & tidak menempati ruang' },
            { en: 'Sunlight, rainbow, music/sound waves, heat warmth, shadows, ideas', id: 'Cahaya matahari, pelangi, bunyi musik, panas, bayangan, pikiran' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: 'Myth: "An empty cup or an inflated balloon is filled with nothing — air has zero weight!"',
          id: 'Mitos: "Gelas kosong atau balon tiup tidak berisi apa-apa — udara sama sekali tidak punya massa!"',
        },
        truth: {
          en: 'Science Truth: Air is REAL gas matter made of trillions of nitrogen & oxygen molecules! Hang two balloons on a ruler balance and pop one — the inflated side clearly tips lower because air has real mass!',
          id: 'Fakta Sains: Udara adalah ZAT GAS nyata berisi triliunan molekul! Gantung 2 balon tiup seimbang di ujung penggaris lalu letuskan satunya — sisi balon berisi udara akan turun lebih berat!',
        },
      },
      miniActivity: {
        title: {
          en: '5-Minute Lab: Measure a Pebble’s Volume by Water Displacement!',
          id: 'Eksperimen 5 Menit: Ukur Volume Batu Pakai Gelas Ukur!',
        },
        materials: {
          en: 'Materials: 1 transparent measuring cup (gelas ukur), water, 1 smooth pebble/marble, marker/pencil.',
          id: 'Alat & Bahan: 1 gelas ukur transparan, air, 1 kerikil/kelereng bersih, buku catatan.',
        },
        steps: [
          {
            en: 'Pour exactly 100 mL of water into the measuring cup and read the flat water surface at eye level.',
            id: 'Tuang tepat 100 mL air ke gelas ukur lalu baca skala sejajar mata.',
          },
          {
            en: 'Gently slide the pebble into the water without splashing and read the new water level (e.g., 115 mL).',
            id: 'Masukkan kerikil perlahan tanpa terciprat lalu catat angka permukaan baru (mis. 115 mL).',
          },
          {
            en: 'Subtract: New Level − Start Level = Exact Volume of the pebble in mL (1 mL = 1 cm³)!',
            id: 'Kurangkan: Angka Akhir − Angka Awal = Volume persis kerikil tersebut dalam mL (1 mL = 1 cm³)!',
          },
        ],
      },
      realWorldExample: {
        en: 'Scuba divers carry heavy compressed air tanks on their backs — a full tank actually feels ~2.5 kg heavier than an empty tank because of the mass of packed air!',
        id: 'Penyelam bawah laut membawa tabung udara bertekanan — tabung penuh terasa ~2,5 kg lebih berat daripada tabung kosong karena massa gas udara di dalamnya!',
      },
      funFact: {
        en: 'Ancient Greek scientist Archimedes shouted "EUREKA!" when he noticed bathwater rising as he stepped in — discovering how to measure irregular volumes by water displacement!',
        id: 'Ilmuwan Yunani kuno Archimedes berteriak "EUREKA!" saat melihat air bak mandi naik ketika ia masuk — menemukan cara mengukur volume benda tak beraturan!',
      },
      quickCheck: {
        question: {
          en: 'A measuring cylinder holds 60 mL of water. After dropping a metal bolt in, the water rises to 74 mL. What is the bolt’s volume?',
          id: 'Gelas ukur berisi 60 mL air. Setelah baut logam dimasukkan, air naik menjadi 74 mL. Berapakah volume baut logam itu?',
        },
        options: [
          { en: '14 mL (74 − 60)', id: '14 mL (74 − 60)' },
          { en: '134 mL (74 + 60)', id: '134 mL (74 + 60)' },
          { en: '60 mL', id: '60 mL' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The bolt pushes aside (displaces) a volume of water exactly equal to its own volume: 74 − 60 = 14 mL!',
          id: 'Baut mendorong air naik tepat sebesar volumenya sendiri: 74 − 60 = 14 mL!',
        },
      },
    },

    // =========================================================================
    // LESSON 2: 3 STATES OF MATTER & THE CAMBRIDGE 3D PARTICLE MODEL
    // =========================================================================
    {
      id: 'mt-2',
      title: {
        en: '3 States of Matter & The Cambridge 3D Particle Model',
        id: '3 Wujud Zat & Model Partikel 3D Cambridge',
      },
      badge: { en: 'Cambridge 4Cm.02–03', id: 'Fokus Cambridge 4Cm.02' },
      standardTag: {
        en: 'Merdeka Bab 2 Topik B • Cambridge 4Cm.02, 4Cm.03 & 4Cp.03',
        id: 'Merdeka Bab 2 Topik B • Cambridge 4Cm.02, 4Cm.03 & 4Cp.03',
      },
      diagramId: 'matter-particles-3d',
      body: {
        en: 'All matter around us is built from billions of microscopic invisible PARTICLES! Whether something behaves as a SOLID, LIQUID, or GAS depends completely on how tightly its particles are arranged and how fast they move. Look inside our 3D Cutaway Particle Chambers above to compare how Solids stay rigid, Liquids pour and keep a flat top surface, and Gases spread freely to fill any space!',
        id: 'Semua materi di sekitar kita tersusun dari miliaran PARTIKEL mikroskopis yang tak terlihat mata! Apakah benda berwujud PADAT, CAIR, atau GAS sepenuhnya ditentukan oleh seberapa rapat partikelnya dan seberapa cepat gerakannya. Intip Ruang Potongan 3D Partikel di atas untuk membandingkan sifat Padat, Cair, dan Gas!',
      },
      comparisonTable: {
        title: {
          en: 'Master Comparison: Solid vs. Liquid vs. Gas Properties',
          id: 'Tabel Lengkap Perbandingan Sifat Zat Padat, Cair & Gas',
        },
        headers: [
          { en: 'Property', id: 'Sifat Zat' },
          { en: '🧊 SOLID (Padat)', id: '🧊 ZAT PADAT' },
          { en: '💧 LIQUID (Cair)', id: '💧 ZAT CAIR' },
          { en: '💨 GAS (Gas)', id: '💨 ZAT GAS' },
        ],
        rows: [
          [
            { en: 'Shape (Bentuk)', id: 'Bentuk' },
            { en: 'FIXED (stays the same)', id: 'TETAP (tidak ikut wadah)' },
            { en: 'Changes to fit container (flat calm surface!)', id: 'Mengikuti wadah (permukaan tenang selalu datar!)' },
            { en: 'Changes to fill ENTIRE space', id: 'Mengisi SELURUH ruang wadah' },
          ],
          [
            { en: 'Volume (Isi)', id: 'Volume' },
            { en: 'FIXED (tetap)', id: 'TETAP' },
            { en: 'FIXED (tetap)', id: 'TETAP' },
            { en: 'Expands or shrinks to container', id: 'Berubah mengikuti volume ruang' },
          ],
          [
            { en: 'Particle Spacing & Motion', id: 'Susunan & Gerak Partikel' },
            { en: 'Packed tightly in neat rows; vibrate in place', id: 'Sangat rapat teratur; hanya bergetar di tempat' },
            { en: 'Close together yet slide & roll past each other', id: 'Agak renggang; saling meluncur bebas' },
            { en: 'Very far apart; zoom rapidly in all directions', id: 'Sangat berjauhan; melesat bebas ke segala arah' },
          ],
          [
            { en: 'Can be Compressed?', id: 'Bisa Dimampatkan?' },
            { en: 'NO (no gaps between particles)', id: 'TIDAK (jarak partikel sudah rapat)' },
            { en: 'Almost NO (particles already close)', id: 'Hampir TIDAK (partikel masih dekat)' },
            { en: 'YES! Easily compressed into small spaces', id: 'YA! Sangat mudah dimampatkan/ditekan' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '⏳',
          label: { en: 'Cambridge 4Cp.03: Granular Solids (Sand, Rice & Flour)', id: 'Kasus Unik Cambridge 4Cp.03: Serbuk Pasir, Beras & Tepung' },
          detail: {
            en: 'Sand, rice grains, and sugar can be POURED from cup to cup like a liquid — yet they are STILL SOLIDS! Look with a magnifier: each tiny grain keeps its own rigid fixed shape and stacks into a cone pile instead of a flat level surface.',
            id: 'Pasir, beras, dan tepung bisa DITUANG seperti cairan — namun tetap ZAT PADAT! Bila dilihat dekat, tiap butirnya berbentuk tetap dan menumpuk membentuk bukit kerucut (bukan permukaan datar rata seperti air).',
          },
        },
        {
          emoji: '🧵',
          label: { en: 'Special Liquid Clues (Merdeka IPAS)', id: 'Ciri Khusus Zat Cair (Kurikulum Merdeka)' },
          detail: {
            en: 'Liquids always flow from HIGH to LOW places (rivers → sea), maintain a flat horizontal surface when calm (carpenter’s waterpas!), and creep upward through tiny pores (capillarity in tissue paper & lamp wicks).',
            id: 'Zat cair mengalir dari tempat TINGGI ke RENDAH, permukaan tenangnya selalu datar (prinsip waterpas tukang!), menekan ke segala arah, dan meresap lewat celah kecil (kapilaritas tisu & sumbu kompor).',
          },
        },
      ],
      miniActivity: {
        title: {
          en: 'Syringe Compression Test: Air vs. Water!',
          id: 'Uji Suntikan Tanpa Jarum: Tekan Udara vs. Air!',
        },
        materials: {
          en: 'Materials: 1 clean plastic medicine syringe (NO needle!) and a cup of water.',
          id: 'Alat & Bahan: 1 suntikan obat plastik bersih (TANPA jarum!) dan segelas air.',
        },
        steps: [
          {
            en: 'Pull the plunger back to draw in AIR, plug the tip tightly with your thumb, and push — the plunger squeezes IN easily!',
            id: 'Tarik piston hingga berisi UDARA, tutup ujungnya rapat pakai ibu jari, lalu dorong — piston mudah tertekan masuk!',
          },
          {
            en: 'Now draw in WATER instead, plug the tip, and push — it barely moves at all because liquid particles have no empty gaps!',
            id: 'Sekarang isi AIR, tutup ujungnya, lalu dorong — hampir tidak bisa ditekan karena partikel cair sudah berdekatan!',
          },
        ],
      },
      realWorldExample: {
        en: 'Why can you smell warm nasi goreng cooking in the kitchen from your bedroom? Fast-moving aromatic GAS particles diffuse across the house in seconds!',
        id: 'Mengapa wangi nasi goreng dari dapur cepat tercium sampai ruang tamu? Partikel GAS aroma melesat dan menyebar bebas ke seluruh ruangan!',
      },
      funFact: {
        en: 'Earth’s deepest oceans hold water under crushing pressure, yet liquid water compresses by less than 5% because its particles are already touching!',
        id: 'Di dasar palung laut terdalam bertekanan luar biasa, air laut hampir tidak menyusut karena partikel zat cair sudah saling berdekatan!',
      },
      quickCheck: {
        question: {
          en: 'Sand pours cleanly through an hourglass just like water. Why do Cambridge scientists still classify sand as a SOLID?',
          id: 'Pasir mengalir lewat jam pasir mirip seperti air. Mengapa ilmuwan Cambridge tetap menggolongkan pasir sebagai ZAT PADAT?',
        },
        options: [
          { en: 'Each individual sand grain keeps a fixed rigid shape and forms a pointed heap!', id: 'Setiap butiran pasir tetap mempertahankan bentuk kerasnya dan menumpuk membentuk kerucut!' },
          { en: 'Sand evaporates at room temperature.', id: 'Pasir menguap di suhu ruangan.' },
          { en: 'Sand has no mass or volume.', id: 'Pasir tidak memiliki massa atau volume.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Granular solids (sand, salt, flour, rice) are made of thousands of tiny solid crystals sliding past one another!',
          id: 'Padatan serbuk (pasir, garam, tepung, beras) terdiri dari ribuan butir padat kecil yang masing-masing berbentuk tetap!',
        },
      },
    },

    // =========================================================================
    // LESSON 3: ADDING HEAT — MELTING, EVAPORATION VS. BOILING & SUBLIMATION
    // =========================================================================
    {
      id: 'mt-3',
      title: {
        en: 'Adding Heat 🔥: Melting, Evaporation vs. Boiling & Sublimation',
        id: 'Menyerap Kalor 🔥: Mencair, Menguap vs. Mendidih & Menyublim',
      },
      badge: { en: 'Heating Up 🔥', id: 'Menyerap Kalor 🔥' },
      standardTag: {
        en: 'Merdeka Bab 2 Topik C • Cambridge 5Cc.01 & 5Cc.03',
        id: 'Merdeka Bab 2 Topik C • Cambridge 5Cc.01 & 5Cc.03',
      },
      body: {
        en: 'When matter ABSORBS HEAT ENERGY (Menyerap Kalor), its particles vibrate faster, break free from tight neighbors, and spread apart! This powers three major heating phase changes: MELTING (Mencair: Solid → Liquid, e.g., ice melting at 0°C), EVAPORATION / BOILING (Menguap: Liquid → Gas, e.g., drying clothes or boiling water at 100°C), and SUBLIMATION (Menyublim: Solid jumping straight to Gas like camphor mothballs or dry ice)!',
        id: 'Saat suatu benda MENYERAP KALOR (dipanaskan), partikelnya bergerak makin cepat, melepaskan ikatan rapat, dan merenggang! Ada tiga perubahan wujud yang menyerap panas: MENCAIR (Padat → Cair, mis. es meleleh di 0°C), MENGUAP / MENDIDIH (Cair → Gas, mis. jemuran kering atau air mendidih di 100°C), dan MENYUBLIM (Padat langsung menjadi Gas tanpa mencair, mis. kapur barus & es kering)!',
      },
      comparisonTable: {
        title: {
          en: 'Cambridge 5Cc.03 Spotlight: Evaporation vs. Boiling (Don’t Confuse Them!)',
          id: 'Perbedaan Penting Cambridge 5Cc.03: Penguapan (Evaporasi) vs. Mendidih (Boiling)',
        },
        headers: [
          { en: 'Feature', id: 'Aspek' },
          { en: '🌤️ Evaporation (Penguapan Biasa)', id: '🌤️ Evaporasi (Menguap Perlahan)' },
          { en: '♨️ Boiling (Mendidih)', id: '♨️ Mendidih (Boiling)' },
        ],
        rows: [
          [
            { en: 'Temperature', id: 'Suhu Terjadi' },
            { en: 'Happens at ANY temperature below boiling!', id: 'Terjadi di SUHU BERAPA SAJA (bahkan 28°C!)' },
            { en: 'Only at the exact BOILING POINT (100°C for pure water)', id: 'Hanya tepat pada TITIK DIDIH (100°C untuk air murni)' },
          ],
          [
            { en: 'Where in the liquid?', id: 'Lokasi di Cairan' },
            { en: 'ONLY at the exposed top surface', id: 'HANYA di permukaan paling atas' },
            { en: 'Throughout the ENTIRE liquid (big bubbles rise from bottom!)', id: 'Di SELURUH bagian cairan (bergelembung hebat dari dasar!)' },
          ],
          [
            { en: 'Speed & Examples', id: 'Kecepatan & Contoh' },
            { en: 'Slow & quiet — drying laundry, drying puddles, sweating', id: 'Lambat & tenang — jemuran kering, genangan surut, keringat' },
            { en: 'Very fast & bubbling — boiling kettle or soup pot', id: 'Sangat cepat & bergolak — memasak air di ketel/panci' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '💨',
          label: { en: '3 Factors That Speed Up Evaporation', id: '3 Faktor Mempercepat Penguapan' },
          detail: {
            en: 'Wet laundry dries MUCH faster with: (1) Higher Heat (sunny day), (2) Moving Wind (blows vapor away), and (3) Wider Surface Area (spreading clothes flat instead of crumpled!).',
            id: 'Jemuran jauh lebih cepat kering jika: (1) Suhu lebih PANAS, (2) Ada ANGIN bertiup, dan (3) PERMUKAAN LEBAR (dibentangkan rapi, tidak digulung!).',
          },
        },
        {
          emoji: '🌫️',
          label: { en: 'Sublimation in Daily Life (Menyublim)', id: 'Menyublim di Kehidupan Sehari-hari' },
          detail: {
            en: 'Camphor mothballs (kapur barus) in wardrobes slowly shrink into fragrant vapor, and solid CO₂ Dry Ice creates dramatic stage fog — both jump straight from Solid → Gas!',
            id: 'Kapur barus (kamper) di lemari pakaian perlahan mengecil menjadi gas harum, dan es kering (dry ice) memunculkan kabut panggung — keduanya langsung berubah Padat → Gas!',
          },
        },
      ],
      realWorldExample: {
        en: 'When you step out of a swimming pool in a breeze, you feel chilly because evaporating water droplets absorb heat energy right off your skin!',
        id: 'Saat keluar dari kolam renang dan tertiup angin, kulit terasa dingin karena air di kulit yang menguap menyerap energi panas dari tubuhmu!',
      },
      funFact: {
        en: 'Chocolate melts right around 34°C — just below human body temperature (37°C) — which is why chocolate stays solid on the shelf yet melts smoothly in your mouth!',
        id: 'Cokelat meleleh di suhu sekitar 34°C — sedikit di bawah suhu tubuh manusia (37°C) — makanya cokelat tetap padat di rak namun langsung lumer di mulut!',
      },
      quickCheck: {
        question: {
          en: 'Which statement accurately compares Evaporation and Boiling of pure water?',
          id: 'Pernyataan manakah yang tepat membedakan Penguapan (Evaporasi) dan Mendidih pada air murni?',
        },
        options: [
          { en: 'Evaporation occurs slowly at the surface at any temperature; Boiling occurs rapidly throughout the liquid at 100°C.', id: 'Evaporasi terjadi perlahan di permukaan pada suhu berapa saja; Mendidih terjadi cepat di seluruh air tepat pada 100°C.' },
          { en: 'Evaporation only happens at 0°C.', id: 'Evaporasi hanya terjadi pada suhu 0°C.' },
          { en: 'Boiling only happens in frozen ice.', id: 'Mendidih hanya terjadi pada es beku.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spot on! That exact distinction is one of the most tested Cambridge Stage 5 Chemistry skills!',
          id: 'Tepat sekali! Pembeda ini adalah salah satu konsep kimia Cambridge Stage 5 yang paling sering diuji!',
        },
      },
    },

    // =========================================================================
    // LESSON 4: REMOVING HEAT — FREEZING, CONDENSATION, DEPOSITION & 6-WAY TRIANGLE
    // =========================================================================
    {
      id: 'mt-4',
      title: {
        en: 'Removing Heat ❄️: Freezing, Condensation, Deposition & 6-Way Cycle',
        id: 'Melepas Kalor ❄️: Membeku, Mengembun, Mengkristal & Segitiga Perubahan',
      },
      badge: { en: 'Cooling Down ❄️', id: 'Melepas Kalor ❄️' },
      standardTag: {
        en: 'Merdeka Bab 2 Topik C • Cambridge 5Cc.02 Phase Cycle',
        id: 'Merdeka Bab 2 Topik C • Cambridge 5Cc.02 Siklus Wujud',
      },
      diagramId: 'matter-phase-triangle-3d',
      body: {
        en: 'When matter RELEASES HEAT (cools down), its particles lose energy, slow down, and huddle tightly together! This drives the three opposite cooling phase changes: FREEZING (Membeku: Liquid → Solid at 0°C for water), CONDENSATION (Mengembun: Gas → Liquid, creating clouds & dew), and DEPOSITION (Mengkristal: Gas → Solid directly, building frost crystals and snowflakes)! Tap any arrow on the 3D Phase-Change Triangle above to trace all 6 transitions!',
        id: 'Saat zat MELEPAS KALOR (mendingin), partikel kehilangan energi, geraknya melambat, dan jaraknya merapat! Hal ini memicu tiga perubahan wujud kebalikannya: MEMBEKU (Cair → Padat di 0°C untuk air), MENGEMBUN (Gas → Cair, pembentuk embun & awan), dan MENGKRISTAL / DEPOSISI (Gas → Padat langsung, pembentuk bunga es & salju)! Ketuk panah pada Segitiga 3D Perubahan Wujud di atas untuk menelusuri seluruh 6 prosesnya!',
      },
      keyPoints: [
        {
          emoji: '❄️',
          label: { en: 'Freezing / Solidification (Membeku)', id: 'Membeku (Cair → Padat)' },
          detail: {
            en: 'Pure water freezes at 0°C; molten candle wax, agar-agar jelly, and melted chocolate also freeze solid as soon as they release heat into cooler room air!',
            id: 'Air murni membeku di 0°C; lilin cair, agar-agar hangat, dan cokelat leleh juga membeku menjadi padat begitu melepas panas ke udara lebih dingin!',
          },
        },
        {
          emoji: '💧',
          label: { en: 'Condensation (Mengembun)', id: 'Mengembun (Gas → Cair)' },
          detail: {
            en: 'Warm invisible water vapor hits a cool surface and turns back into liquid droplets: morning dew on grass, steamy bathroom mirrors, foggy car windows in rain, and sky clouds!',
            id: 'Uap air hangat tak terlihat menyentuh permukaan dingin lalu berubah jadi titik air: embun pagi di daun, cermin kamar mandi berkabut, kaca mobil saat hujan, dan awan di langit!',
          },
        },
        {
          emoji: '🌨️',
          label: { en: 'Deposition (Mengkristal)', id: 'Mengkristal / Deposisi (Gas → Padat)' },
          detail: {
            en: 'Water vapor in sub-zero air skips the liquid stage and crystallizes straight into ice: frosty white ice layers coating freezer walls and six-sided snowflakes high in icy clouds!',
            id: 'Uap air di udara di bawah nol derajat langsung berubah jadi kristal es tanpa mencair dulu: bunga es di dinding freezer dan kepingan salju di awan dingin!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: 'Myth: "Tiny water drops on the OUTSIDE of an iced-tea glass leaked through tiny cracks in the glass!"',
          id: 'Mitos: "Titik air di bagian LUAR gelas es teh merembes keluar menembus pori kaca gelas!"',
        },
        truth: {
          en: 'Science Truth: Solid glass is 100% waterproof! Those droplets come from invisible WATER VAPOR floating in warm room air that chills against the cold glass and CONDENSES into liquid water!',
          id: 'Fakta Sains: Kaca padat 100% kedap air! Titik-titik air itu berasal dari UAP AIR di udara hangat sekitar yang mendingin di dinding gelas lalu MENGEMBUN menjadi air!',
        },
      },
      realWorldExample: {
        en: 'Traditional Indonesian Es Puter ice-cream carts freeze creamy coconut milk WITHOUT electricity by packing crushed ice + coarse salt around the metal tube so heat escapes rapidly!',
        id: 'Gerobak Es Puter tradisional Indonesia membekukan santan manis TANPA listrik dengan melapisi tabung logam memakai es batu + garam kasar agar panas keluar sangat cepat!',
      },
      funFact: {
        en: 'Pure water’s Melting Point (0°C) and Freezing Point (0°C) are the EXACT SAME temperature — the only difference is whether heat is entering (melting) or leaving (freezing)!',
        id: 'Titik Leleh (0°C) dan Titik Beku (0°C) air murni berada di SUHU YANG PERSIS SAMA — bedanya hanya apakah panas sedang masuk (mencair) atau keluar (membeku)!',
      },
      quickCheck: {
        question: {
          en: 'Thick white frost builds up on the cold walls inside a home freezer from water vapor in the air. Which phase change is this?',
          id: 'Lapisan bunga es putih menempel di dinding dingin dalam freezer dari uap air di udara. Perubahan wujud apakah ini?',
        },
        options: [
          { en: 'Deposition / Crystallization (Mengkristal: Gas → Solid)', id: 'Mengkristal / Deposisi (Gas → Padat)' },
          { en: 'Sublimation (Menyublim: Solid → Gas)', id: 'Menyublim (Padat → Gas)' },
          { en: 'Evaporation (Menguap: Liquid → Gas)', id: 'Menguap (Cair → Gas)' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Water vapor gas releasing heat straight into solid frost crystals is Deposition (Mengkristal)!',
          id: 'Uap air (gas) yang melepas kalor dan langsung menjadi kristal bunga es padat adalah peristiwa Mengkristal (Deposisi)!',
        },
      },
    },

    // =========================================================================
    // LESSON 5: REVERSIBLE PHYSICAL VS. IRREVERSIBLE CHEMICAL CHANGES (CAMBRIDGE!)
    // =========================================================================
    {
      id: 'mt-5',
      title: {
        en: 'Reversible Physical Changes vs. Irreversible Chemical Reactions',
        id: 'Perubahan Fisika (Dapat Kembali) vs. Perubahan Kimia (Zat Baru!)',
      },
      badge: { en: 'Cambridge 4Cc & 5Cc', id: 'Kimia Cambridge' },
      standardTag: {
        en: 'Cambridge 4Cc.01–03 & 5Cc.06 • Merdeka Pengayaan IPAS',
        id: 'Cambridge 4Cc.01–03 & 5Cc.06 • Pengayaan IPAS Fase B',
      },
      body: {
        en: 'Not every change to matter can be undone! A PHYSICAL CHANGE (Perubahan Fisika) only alters shape, size, or state of matter — NO new substance is formed, and it is usually REVERSIBLE (ice melts → water → refreeze back into ice!). A CHEMICAL REACTION (Perubahan Kimia) rearranges particles to build a BRAND-NEW substance and is IRREVERSIBLE — you can never "un-bake" a cake or turn wood ash back into a wooden log!',
        id: 'Tidak semua perubahan benda bisa dikembalikan seperti semula! PERUBAHAN FISIKA hanya mengubah bentuk, ukuran, atau wujud — TIDAK menghasilkan zat baru dan umumnya DAPAT KEMBALI (reversibel, mis. es mencair lalu dibekukan lagi!). Sedangkan PERUBAHAN KIMIA menghasilkan ZAT BARU yang sifatnya berbeda dan TIDAK DAPAT KEMBALI (ireversibel) — kita tak mungkin mengembalikan abu kayu menjadi kayu utuh atau telur goreng jadi mentah!',
      },
      comparisonTable: {
        title: {
          en: 'Reversible Physical Change vs. Irreversible Chemical Reaction',
          id: 'Perbandingan Perubahan Fisika vs. Perubahan Kimia',
        },
        headers: [
          { en: 'Feature', id: 'Ciri Pembeda' },
          { en: '🔄 Physical Change (Perubahan Fisika)', id: '🔄 Perubahan Fisika (Dapat Kembali)' },
          { en: '🔥 Chemical Reaction (Perubahan Kimia)', id: '🔥 Perubahan Kimia (Tak Dapat Kembali)' },
        ],
        rows: [
          [
            { en: 'New substance formed?', id: 'Terbentuk zat baru?' },
            { en: 'NO — exact same particles, just new shape or state', id: 'TIDAK — partikel sama persis, hanya beda bentuk/wujud' },
            { en: 'YES — brand-new chemical substance created!', id: 'YA — terbentuk zat baru dengan sifat berbeda!' },
          ],
          [
            { en: 'Can it be reversed?', id: 'Bisa kembali ke asal?' },
            { en: 'Usually REVERSIBLE (cool/heat/evaporate back)', id: 'Umumnya BISA KEMBALI (reversibel)' },
            { en: 'IRREVERSIBLE (permanent change!)', id: 'TIDAK BISA KEMBALI (permanen!)' },
          ],
          [
            { en: 'Classic Examples', id: 'Contoh Nyata' },
            { en: 'Melting ice/wax, folding paper, dissolving salt/sugar in water', id: 'Es/lilin mencair, melipat kertas, melarutkan garam/gula' },
            { en: 'Burning paper/wood, rusting iron nails, baking bread, frying egg, baking soda + vinegar', id: 'Membakar kayu/kertas, besi berkarat, memanggang kue, menggoreng telur, cuka + soda kue' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '🫧',
          label: { en: '4 Scientist Clues of a Chemical Reaction', id: '4 Tanda Terjadinya Reaksi Kimia' },
          detail: {
            en: 'Watch for: (1) Gas bubbles fizzing (vinegar + baking soda makes CO₂!), (2) Permanent color change (orange rust on iron), (3) New smell/smoke (toast burning), (4) Heat or light released (campfire)!',
            id: 'Ciri reaksi kimia: (1) Muncul gelembung gas (cuka + soda kue menghasilkan CO₂!), (2) Warna berubah permanen (karat cokelat pada besi), (3) Aroma/asap baru, (4) Menghasilkan panas/cahaya (api)!',
          },
        },
        {
          emoji: '🕯️',
          label: { en: 'Tricky Candle Example! (Both at Once!)', id: 'Kasus Unik Lilin Menyala (Dua Perubahan Sekaligus!)' },
          detail: {
            en: 'A burning candle shows BOTH! Dripping melted wax hardening again is a REVERSIBLE physical change, while the wick burning into smoke & CO₂ gas is an IRREVERSIBLE chemical reaction!',
            id: 'Lilin menyala menunjukkan KEDUANYA! Lilin meleleh lalu membeku lagi adalah perubahan FISIKA, sedangkan sumbu terbakar jadi asap & gas adalah perubahan KIMIA!',
          },
        },
      ],
      miniActivity: {
        title: {
          en: 'Safe Kitchen Chemistry: Inflate a Balloon with CO₂ Gas!',
          id: 'Kimia Dapur Aman: Tiup Balon Otomatis Pakai Gas CO₂!',
        },
        materials: {
          en: 'Materials: 1 small plastic bottle, 4 tbsp vinegar (cuka), 2 tsp baking soda (soda kue), 1 balloon.',
          id: 'Alat & Bahan: 1 botol plastik kecil, 4 sdm cuka dapur, 2 sdt soda kue, 1 balon.',
        },
        steps: [
          {
            en: 'Pour vinegar into the bottle and spoon baking soda inside the uninflated balloon.',
            id: 'Tuang cuka ke dalam botol dan masukkan soda kue ke dalam balon kempis.',
          },
          {
            en: 'Stretch the balloon neck tightly over the bottle top, then lift the balloon so soda drops into the vinegar!',
            id: 'Pasang mulut balon rapat di leher botol, lalu angkat agar soda kue jatuh ke dalam cuka!',
          },
          {
            en: 'Fizz! The irreversible chemical reaction creates brand-new CARBON DIOXIDE (CO₂) gas that inflates the balloon!',
            id: 'Desis! Reaksi kimia tak dapat kembali menghasilkan gas KARBON DIOKSIDA (CO₂) baru yang langsung meniup balon!',
          },
        ],
      },
      realWorldExample: {
        en: 'Tempe fermentation in Indonesia is a helpful biological-chemical change where friendly Rhizopus fungi transform cooked soybeans into nutritious tempe cakes!',
        id: 'Fermentasi tempe khas Indonesia adalah perubahan kimia bermanfaat di mana jamur Rhizopus mengubah kedelai menjadi tempe bergizi!',
      },
      funFact: {
        en: 'Iron fences painted neatly stay shiny for years because paint blocks air (O₂) and rainwater from touching iron — preventing the rusting chemical reaction!',
        id: 'Pagar besi yang dicat rapi tetap mengilap bertahun-tahun karena cat menghalangi oksigen & air hujan menyentuh besi agar tidak berkarat!',
      },
      quickCheck: {
        question: {
          en: 'Which of these everyday kitchen actions is an IRREVERSIBLE CHEMICAL REACTION that creates a brand-new substance?',
          id: 'Kegiatan dapur manakah yang merupakan PERUBAHAN KIMIA tak dapat kembali dan menghasilkan zat baru?',
        },
        options: [
          { en: 'Baking cake batter in an oven (Memanggang adonan kue)', id: 'Memanggang adonan kue di dalam oven' },
          { en: 'Melting butter in a warm spoon (Melelehkan mentega)', id: 'Melelehkan mentega di sendok hangat' },
          { en: 'Freezing orange juice into ice lollies (Membekukan jus jeruk)', id: 'Membekukan jus jeruk menjadi es lilin' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Baking permanently cooks batter into fluffy cake — it cannot turn back into liquid batter, unlike melting butter or freezing juice!',
          id: 'Memanggang kue menghasilkan zat baru secara permanen — tidak bisa kembali jadi adonan cair seperti mentega leleh atau es jus!',
        },
      },
    },

    // =========================================================================
    // LESSON 6: DISSOLVING, SOLUTIONS & CONSERVATION OF MASS (CAMBRIDGE 5Cc.04–05)
    // =========================================================================
    {
      id: 'mt-6',
      title: {
        en: 'Dissolving, Solutions & Mass Conservation',
        id: 'Melarut, Larutan (Solute & Solvent) & Kekekalan Massa',
      },
      badge: { en: 'Cambridge 5Cc.04–05', id: 'Kimia Cambridge 5Cc.04' },
      standardTag: {
        en: 'Cambridge 5Cc.04 & 5Cc.05 Solutions • Merdeka Pengayaan',
        id: 'Cambridge 5Cc.04 & 5Cc.05 Larutan • Pengayaan IPAS',
      },
      body: {
        en: 'Stir a spoonful of sugar into warm sweet tea and the white crystals seem to vanish — where did they go? They did NOT disappear! The sugar DISSOLVED (Melarut): its solid particles broke apart and spread evenly into the tiny spaces between water particles to create a clear SOLUTION (Larutan). Remember the chemistry names: the dissolved solid (sugar/salt) is the SOLUTE (Zat Terlarut), and the liquid (water) is the SOLVENT (Pelarut)!',
        id: 'Aduk sesendok gula di teh hangat dan butiran putihnya tampak menghilang — ke mana perginya? Gula TIDAK lenyap! Gula MELARUT: partikel padatnya terurai halus dan tersebar merata di sela-sela partikel air membentuk LARUTAN jernih. Ingat istilah kimianya: zat yang dilarutkan (gula/garam) disebut ZAT TERLARUT (Solute), dan cairannya (air) disebut PELARUT (Solvent)!',
      },
      keyPoints: [
        {
          emoji: '⚖️',
          label: { en: 'Mass Is ALWAYS Conserved! (100 g + 10 g = 110 g)', id: 'Massa SELALU Tetap! (100 g + 10 g = 110 g)' },
          detail: {
            en: 'Dissolve 10 g of salt in 100 g of water on a digital scale — the total mass stays EXACTLY 110 g! All the salt particles are still inside; you can even taste them or recover them by evaporating the water!',
            id: 'Larutkan 10 g garam ke 100 g air di atas timbangan digital — massa totalnya tetap PERSIS 110 g! Partikel garam masih utuh di dalam air dan bisa diambil lagi dengan menguapkan airnya!',
          },
        },
        {
          emoji: '⚡',
          label: { en: '3 Ways to Dissolve Faster (Fair Test!)', id: '3 Cara Mempercepat Pelarutan' },
          detail: {
            en: 'Sugar dissolves fastest when you: (1) Use WARMER water (faster particle collisions), (2) STIR continuously, and (3) Use FINE powdered sugar (larger surface area than a big solid sugar cube)!',
            id: 'Gula paling cepat larut jika: (1) Memakai air HANGAT/PANAS, (2) DIADUK terus-menerus, dan (3) Memakai gula butiran HALUS (lebih cepat daripada gula batu besar)!',
          },
        },
        {
          emoji: '✅',
          label: { en: 'Soluble vs. Insoluble Materials', id: 'Zat Larut (Soluble) vs. Tak Larut (Insoluble)' },
          detail: {
            en: 'SOLUBLE in water: table salt, white sugar, instant coffee powder, food coloring. INSOLUBLE in water: beach sand, chalk dust, cooking oil, pebbles, and rice grains!',
            id: 'LARUT dalam air: garam dapur, gula pasir, bubuk kopi instan, pewarna makanan. TIDAK LARUT dalam air: pasir, kapur, minyak goreng, kerikil, dan beras!',
          },
        },
        {
          emoji: '🔄',
          label: { en: 'Dissolving Is Reversible!', id: 'Melarut Adalah Perubahan Fisika Reversibel!' },
          detail: {
            en: 'Because no new chemical is made, dissolving salt in water is a REVERSIBLE physical change — evaporate the water and shiny white salt crystals reappear!',
            id: 'Karena tidak terbentuk zat kimia baru, melarutkan garam adalah perubahan FISIKA reversibel — uapkan airnya maka kristal garam putih akan muncul kembali!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: 'Myth: "When sugar dissolves in water, it melts into a liquid or disappears so the cup gets lighter!"',
          id: 'Mitos: "Saat gula larut di air, gula mencair atau hilang begitu saja sehingga airnya tidak bertambah berat!"',
        },
        truth: {
          en: 'Cambridge 5Cc.04 Truth: Dissolving is NOT melting (melting only needs heat, no solvent)! The sugar particles remain intact scattered in water, so total mass equals Water Mass + Sugar Mass!',
          id: 'Fakta Cambridge 5Cc.04: Melarut BUKAN mencair (mencair butuh panas tanpa pelarut)! Partikel gula tetap ada tersebar di air sehingga massa total = Massa Air + Massa Gula!',
        },
      },
      realWorldExample: {
        en: 'When someone has a stomach bug, Oralit (Oral Rehydration Solution) dissolves exact amounts of salt + sugar solutes into clean boiled water solvent to rehydrate the body fast!',
        id: 'Saat diare, larutan Oralit dibuat dengan melarutkan garam + gula (zat terlarut) secara tepat ke dalam air matang bersih (pelarut) untuk memulihkan cairan tubuh!',
      },
      funFact: {
        en: 'The Dead Sea between Jordan and Palestine is so packed with dissolved salt (~34%!) that its dense salty water makes swimmers float effortlessly on top like corks!',
        id: 'Laut Mati mengandung begitu banyak garam terlarut (~34%!) sehingga airnya sangat padat dan membuat perenang mengapung santai tanpa tenggelam!',
      },
      quickCheck: {
        question: {
          en: 'Budi stirs 15 g of white sugar completely into 200 g of warm water until the liquid looks crystal clear. What is the mass of the sugar solution?',
          id: 'Budi mengaduk 15 g gula pasir sampai larut jernih ke dalam 200 g air hangat. Berapakah massa larutan gula tersebut?',
        },
        options: [
          { en: '215 g (200 g + 15 g — mass is conserved!)', id: '215 g (200 g + 15 g — massa kekal/tetap!)' },
          { en: '200 g (the sugar vanished)', id: '200 g (gulanya hilang)' },
          { en: '185 g (200 g − 15 g)', id: '185 g (200 g − 15 g)' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Dissolved sugar particles are still inside the beaker — total mass is always 200 + 15 = 215 g!',
          id: 'Partikel gula masih berada utuh di dalam gelas — massa totalnya selalu 200 + 15 = 215 g!',
        },
      },
    },

    // =========================================================================
    // LESSON 7: SEPARATING MIXTURES — FILTRATION, EVAPORATION & SIEVING
    // =========================================================================
    {
      id: 'mt-7',
      title: {
        en: 'Separating Mixtures: Filtration, Evaporation & Sieving',
        id: 'Memisahkan Campuran: Penyaringan, Penguapan & Pengayakan',
      },
      badge: { en: 'Cambridge 5Cm.02', id: 'Praktik Lab Cambridge' },
      standardTag: {
        en: 'Cambridge 5Cm.02 Separating Mixtures • Merdeka Konteks Nusantara',
        id: 'Cambridge 5Cm.02 Pemisahan Campuran • Konteks Nusantara',
      },
      diagramId: 'matter-dissolve-filter-3d',
      body: {
        en: 'What if beach sand, iron paperclips, and sea salt accidentally get mixed in one bowl of water? Smart scientists separate MIXTURES using each material’s physical properties! Use a MAGNET for iron, a SIEVE (ayakan) for different solid sizes, FILTER PAPER (penyaringan) to trap insoluble sand while pure water passes through, and SUN EVAPORATION (penguapan) to recover dissolved salt crystals!',
        id: 'Bagaimana jika pasir pantai, klip besi, dan garam laut tercampur di satu mangkuk air? Ilmuwan cerdas memisahkan CAMPURAN memanfaatkan perbedaan sifat fisiknya! Gunakan MAGNET untuk menarik besi, AYAKAN untuk ukuran butir berbeda, KERTAS SARING (filtrasi) untuk menahan pasir tak larut, dan PENGUAPAN MATAHARI (evaporasi) untuk memanen kristal garam yang larut!',
      },
      comparisonTable: {
        title: {
          en: 'Choose the Right Separation Tool! (Cambridge 5Cm.02 Mastery Table)',
          id: 'Panduan Memilih Metode Pemisahan Campuran yang Tepat!',
        },
        headers: [
          { en: 'Separation Method', id: 'Metode Pemisahan' },
          { en: 'Best Used For...', id: 'Cocok Untuk Campuran...' },
          { en: 'Real-World Indonesian Example', id: 'Contoh Nyata di Indonesia' },
        ],
        rows: [
          [
            { en: '🧲 Magnetic Separation', id: '🧲 Pemisahan Magnet' },
            { en: 'Magnetic metal (iron/steel) mixed with non-magnetic sand/plastic', id: 'Logam magnetik (besi/baja) bercampur pasir/plastik' },
            { en: 'Recycling centers pulling steel cans out of mixed trash', id: 'Pabrik daur ulang menarik kaleng besi dari tumpukan sampah' },
          ],
          [
            { en: '🕸️ Sieving (Mengayak)', id: '🕸️ Pengayakan (Sieving)' },
            { en: 'Two SOLIDS of DIFFERENT particle sizes', id: 'Dua ZAT PADAT dengan ukuran butiran BERBEDA' },
            { en: 'Builders sifting fine sand from pebbles; bakers sifting flour', id: 'Tukang bangunan mengayak pasir halus dari kerikil; ibu mengayak tepung' },
          ],
          [
            { en: '☕ Filtration (Menyaring)', id: '☕ Penyaringan (Filtrasi)' },
            { en: 'INSOLUBLE solid mixed inside a liquid (sand + water)', id: 'Zat padat TAK LARUT di dalam air (pasir + air, ampas kopi)' },
            { en: 'Brewing Kopi Tubruk/filter coffee or clean-water sand filters', id: 'Menyaring ampas kopi/teh atau penyaring air bersih sederhana' },
          ],
          [
            { en: '☀️ Evaporation (Menguapkan)', id: '☀️ Penguapan (Evaporasi)' },
            { en: 'SOLUBLE solid dissolved in water (salt + water!)', id: 'Zat padat TERLARUT di dalam air (air garam!)' },
            { en: 'Madura & Cirebon salt farmers harvesting sea salt in sunny coastal ponds!', id: 'Petani garam Madura & Cirebon menguapkan air laut di tambak garam!' },
          ],
        ],
      },
      realWorldExample: {
        en: 'Madura Island in East Java is nicknamed "Pulau Garam" (Salt Island) because thousands of coastal salt pans use tropical sunshine and wind to EVAPORATE seawater, leaving sparkling white sea salt behind!',
        id: 'Pulau Madura di Jawa Timur dijuluki "Pulau Garam" karena hamparan tambak garamnya memanfaatkan panas matahari dan angin untuk MENGUAPKAN air laut hingga menyisakan kristal garam putih!',
      },
      funFact: {
        en: 'Filter paper CANNOT separate dissolved salt from water because dissolved salt particles are so tiny they slip right through microscopic paper pores alongside water!',
        id: 'Kertas saring TIDAK bisa memisahkan garam terlarut dari air karena partikel garam yang larut sangat kecil hingga ikut lolos menembus pori-pori kertas bersama air!',
      },
      quickCheck: {
        question: {
          en: 'You have a jar of muddy saltwater (INSOLUBLE sand + DISSOLVED salt + water). Which TWO steps in order recover BOTH clean sand AND pure white salt?',
          id: 'Kamu punya air laut berlumpur (pasir TAK LARUT + garam LARUT + air). Dua langkah berurutan manakah yang memisahkan pasir DAN memanen garam murni?',
        },
        options: [
          { en: 'Step 1: Filter out the sand → Step 2: Evaporate the salty water to leave salt crystals!', id: 'Langkah 1: Saring pasirnya (Filtrasi) → Langkah 2: Uapkan air garamnya (Evaporasi) hingga tersisa kristal garam!' },
          { en: 'Step 1: Use a magnet → Step 2: Freeze it.', id: 'Langkah 1: Pakai magnet → Langkah 2: Bekukan.' },
          { en: 'Step 1: Stir harder → Step 2: Filter twice.', id: 'Langkah 1: Aduk lebih cepat → Langkah 2: Saring dua kali.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Brilliant Cambridge chemistry logic: Filtration traps insoluble sand first, then Evaporation removes water to leave pure soluble salt crystals!',
          id: 'Logika kimia Cambridge yang brilian: Filtrasi menahan pasir tak larut dulu, baru Evaporasi menguapkan air untuk menyisakan kristal garam murni!',
        },
      },
    },
  ],
  videos: [
    {
      id: 'vid-matter-binocs',
      youtubeId: 'QQsybALJoew',
      title: { en: 'What Is Matter? — Solids, Liquids & Gases Explained!', id: 'Apa Itu Materi? — Penjelasan Padat, Cair & Gas!' },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '4 min',
      summary: {
        en: 'Dr. Binocs introduces the 3 states of matter and shows how tightly or loosely particles move inside solids, liquids, and gases!',
        id: 'Dr. Binocs mengenalkan 3 wujud zat dan memperlihatkan gerakan partikel pada benda padat, cair, dan gas!',
      },
      watchQuestions: [
        { en: 'How are particles arranged differently in a solid vs. a gas?', id: 'Bagaimana perbedaan susunan partikel pada benda padat vs. gas?' },
        { en: 'Give 2 examples of solids, 2 liquids, and 2 gases around your classroom!', id: 'Sebutkan 2 contoh padat, 2 cair, dan 2 gas di sekitar kelasmu!' },
        { en: 'Can gases be compressed into smaller spaces?', id: 'Apakah gas dapat dimampatkan ke ruang yang lebih kecil?' },
      ],
    },
    {
      id: 'vid-changes-fuseschool',
      youtubeId: 'xYU7RSoOZ0U',
      title: { en: 'Changes of State — Melting, Boiling, Freezing & Condensation', id: 'Perubahan Wujud Zat — Mencair, Mendidih, Membeku & Mengembun' },
      channel: 'FuseSchool — Global Education',
      duration: '4 min',
      summary: {
        en: 'See particle animations showing what happens when heat energy enters or leaves matter during melting, boiling, condensing, and freezing!',
        id: 'Lihat animasi partikel saat energi panas masuk atau keluar pada proses mencair, mendidih, mengembun, dan membeku!',
      },
      watchQuestions: [
        { en: 'At what temperature does pure water freeze, and at what temperature does it boil?', id: 'Pada suhu berapa air murni membeku, dan pada suhu berapa air mendidih?' },
        { en: 'What happens to particle movement when you add heat energy?', id: 'Apa yang terjadi pada gerak partikel saat kamu menambah energi panas?' },
        { en: 'What is the opposite process of Evaporation?', id: 'Apa kebalikan dari proses Menguap (Evaporasi)?' },
      ],
    },
  ],
  fairTest: {
    investigationTitle: {
      en: 'Which Surface Melts an Ice Cube Fastest? (Cambridge TWS Fair Test)',
      id: 'Wadah Bahan Mana yang Paling Cepat Mencairkan Es Batu? (Uji Adil)',
    },
    question: {
      en: 'How does the bowl material (metal, plastic, wood, foam) affect how quickly an ice cube melts into liquid water?',
      id: 'Bagaimana bahan wadah (logam, plastik, kayu, busa) memengaruhi kecepatan es batu mencair menjadi air?',
    },
    changeVar: {
      en: 'Bowl material ONLY (Aluminum metal tray, Plastic plate, Wooden board, Foam cup)',
      id: 'HANYA bahan wadah (Nampan logam aluminium, Piring plastik, Papan kayu, Gelas busa)',
    },
    measureVar: {
      en: 'Total time (minutes & seconds) until each ice cube completely melts into liquid water',
      id: 'Total waktu (menit & detik) hingga setiap es batu mencair seluruhnya menjadi air',
    },
    keepSameVars: [
      { en: 'Identical ice cube size & mass frozen from the exact same mold', id: 'Ukuran & massa es batu sama persis dari cetakan yang sama' },
      { en: 'Same room temperature and keep all 4 bowls away from direct sunlight or fans', id: 'Suhu ruangan sama dan semua wadah jauh dari kipas atau matahari langsung' },
      { en: 'Place all 4 ice cubes and start the stopwatch at the exact same second', id: 'Menaruh keempat es batu dan menyalakan stopwatch di detik yang sama' },
    ],
    predictionPrompt: {
      en: 'I predict the aluminum metal tray will melt the ice fastest because metal is a thermal conductor that passes room heat into the ice rapidly!',
      id: 'Aku memprediksi nampan logam aluminium paling cepat mencairkan es karena logam adalah konduktor panas yang cepat menghantarkan kalor ke es!',
    },
    conclusion: {
      en: 'Melting requires heat energy — thermal conductors (metal) transfer heat into solid ice much faster than insulators (wood/foam), causing faster melting!',
      id: 'Mencair membutuhkan serapan kalor — konduktor panas (logam) mengalirkan panas ke es padat jauh lebih cepat dibanding isolator (kayu/busa)!',
    },
  },
  vocab: [
    {
      termEn: 'Matter', termId: 'Materi / Zat', pronunciation: '/ˈmæt.ər/',
      definition: { en: 'Anything that has mass and takes up physical space (volume) — Solids, Liquids, and Gases.', id: 'Segala sesuatu yang memiliki massa dan menempati ruang (volume) — Padat, Cair, dan Gas.' },
      example: { en: 'Water, rocks, and invisible air are all matter.', id: 'Air, batu, dan udara tak terlihat semuanya adalah materi.' },
      emoji: '⚛️',
    },
    {
      termEn: 'Mass & Volume', termId: 'Massa & Volume', pronunciation: '/mæs / ˈvɒl.juːm/',
      definition: { en: 'Mass is how much matter an object contains (g/kg); Volume is how much 3D space it occupies (mL/L).', id: 'Massa adalah jumlah zat benda (g/kg); Volume adalah besar ruang 3D yang ditempatinya (mL/L).' },
      example: { en: 'We measure liquid volume in a measuring cylinder.', id: 'Kita mengukur volume zat cair memakai gelas ukur.' },
      emoji: '⚖️',
    },
    {
      termEn: 'Particle Model', termId: 'Model Partikel', pronunciation: '/ˈpɑː.tɪ.kəl ˈmɒd.əl/',
      definition: { en: 'Scientific model showing all matter is made of tiny moving particles arranged differently in solids, liquids, and gases.', id: 'Model ilmiah bahwa semua zat tersusun atas partikel kecil yang bergerak berbeda pada padat, cair, dan gas.' },
      example: { en: 'The particle model explains why gases can be compressed.', id: 'Model partikel menjelaskan mengapa gas mudah dimampatkan.' },
      emoji: '🔵',
    },
    {
      termEn: 'Melting', termId: 'Mencair / Meleleh', pronunciation: '/ˈmel.tɪŋ/',
      definition: { en: 'Change of state from Solid to Liquid by absorbing heat (ice melts at 0°C).', id: 'Perubahan wujud dari Padat menjadi Cair karena menyerap kalor (es mencair di 0°C).' },
      example: { en: 'Chocolate melts quickly in warm hands.', id: 'Cokelat cepat meleleh di genggaman tangan hangat.' },
      emoji: '🍦',
    },
    {
      termEn: 'Freezing', termId: 'Membeku', pronunciation: '/ˈfriː.zɪŋ/',
      definition: { en: 'Change of state from Liquid to Solid by releasing heat (water freezes at 0°C).', id: 'Perubahan wujud dari Cair menjadi Padat karena melepas kalor (air membeku di 0°C).' },
      example: { en: 'Melted candle wax freezes solid as it cools.', id: 'Lilin cair membeku kembali saat mendingin.' },
      emoji: '❄️',
    },
    {
      termEn: 'Evaporation', termId: 'Menguap (Evaporasi)', pronunciation: '/ɪˌvæp.əˈreɪ.ʃən/',
      definition: { en: 'Slow change from Liquid to Gas at the surface, occurring at any temperature below boiling.', id: 'Perubahan wujud Cair menjadi Gas secara perlahan di permukaan pada suhu berapa saja.' },
      example: { en: 'Sunny wind speeds up laundry evaporation.', id: 'Angin dan panas matahari mempercepat penguapan jemuran.' },
      emoji: '🌤️',
    },
    {
      termEn: 'Boiling Point', termId: 'Titik Didih', pronunciation: '/ˈbɔɪ.lɪŋ pɔɪnt/',
      definition: { en: 'Exact temperature where a liquid boils rapidly throughout (100°C for pure water at sea level).', id: 'Suhu tepat saat zat cair mendidih cepat di seluruh bagiannya (100°C untuk air murni).' },
      example: { en: 'Pure water bubbles vigorously at its 100°C boiling point.', id: 'Air murni bergelembung hebat pada titik didih 100°C.' },
      emoji: '🌡️',
    },
    {
      termEn: 'Condensation', termId: 'Mengembun (Kondensasi)', pronunciation: '/ˌkɒn.denˈseɪ.ʃən/',
      definition: { en: 'Change of state from Gas to Liquid when water vapor loses heat and cools.', id: 'Perubahan wujud dari Gas menjadi Cair saat uap air melepas panas dan mendingin.' },
      example: { en: 'Morning dew and clouds form by condensation.', id: 'Embun pagi dan awan terbentuk karena pengembunan.' },
      emoji: '💧',
    },
    {
      termEn: 'Sublimation', termId: 'Menyublim', pronunciation: '/ˌsʌb.lɪˈmeɪ.ʃən/',
      definition: { en: 'Change directly from Solid to Gas by absorbing heat, skipping the liquid state.', id: 'Perubahan wujud langsung dari Padat menjadi Gas tanpa mencair terlebih dahulu.' },
      example: { en: 'Camphor mothballs shrink in a wardrobe by sublimation.', id: 'Kapur barus mengecil di lemari pakaian karena menyublim.' },
      emoji: '🌫️',
    },
    {
      termEn: 'Deposition', termId: 'Mengkristal / Deposisi', pronunciation: '/ˌdep.əˈzɪʃ.ən/',
      definition: { en: 'Change directly from Gas to Solid crystals when vapor cools rapidly.', id: 'Perubahan wujud langsung dari Gas menjadi kristal Padat saat sangat dingin.' },
      example: { en: 'Freezer frost and snowflakes form via deposition.', id: 'Bunga es freezer dan salju terbentuk lewat deposisi.' },
      emoji: '🌨️',
    },
    {
      termEn: 'Reversible Change', termId: 'Perubahan Reversibel (Fisika)', pronunciation: '/rɪˈvɜː.sə.bəl/',
      definition: { en: 'A physical change that can be undone back to the original material with no new substance made.', id: 'Perubahan fisika yang dapat dikembalikan ke bentuk/wujud semula tanpa menghasilkan zat baru.' },
      example: { en: 'Melting ice and dissolving salt are reversible changes.', id: 'Es mencair dan garam larut adalah perubahan reversibel.' },
      emoji: '🔄',
    },
    {
      termEn: 'Chemical Reaction', termId: 'Reaksi Kimia (Ireversibel)', pronunciation: '/ˈkem.ɪ.kəl riˈæk.ʃən/',
      definition: { en: 'An irreversible change where substances react to form brand-new materials (e.g., burning, rusting, baking).', id: 'Perubahan permanen yang menghasilkan zat baru dengan sifat berbeda (membakar, berkarat, memanggang).' },
      example: { en: 'Vinegar and baking soda create CO₂ gas in a chemical reaction.', id: 'Cuka dan soda kue menghasilkan gas CO₂ lewat reaksi kimia.' },
      emoji: '🔥',
    },
    {
      termEn: 'Solute & Solvent', termId: 'Zat Terlarut & Pelarut', pronunciation: '/ˈsɒl.juːt / ˈsɒl.vənt/',
      definition: { en: 'Solute is the substance that dissolves (salt/sugar); Solvent is the liquid it dissolves into (water) to form a Solution.', id: 'Zat terlarut adalah zat yang dilarutkan (garam/gula); Pelarut adalah cairannya (air) membentuk Larutan.' },
      example: { en: 'In sweet tea, sugar is the solute and warm water is the solvent.', id: 'Pada teh manis, gula adalah zat terlarut dan air hangat pelarutnya.' },
      emoji: '🥤',
    },
    {
      termEn: 'Filtration', termId: 'Penyaringan (Filtrasi)', pronunciation: '/fɪlˈtreɪ.ʃən/',
      definition: { en: 'Separating an insoluble solid (like sand or coffee grounds) from a liquid using filter paper or mesh.', id: 'Memisahkan zat padat tak larut (seperti pasir atau ampas kopi) dari cairan memakai kertas saring.' },
      example: { en: 'Filter paper traps sand while clear water drips into the flask.', id: 'Kertas saring menahan pasir sementara air jernih menetes ke labu kaca.' },
      emoji: '🧪',
    },
  ],
  quiz: [
    {
      id: 'q-mt-1', chapterId: 'states-of-matter', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which phase change happens when camphor mothballs (kapur barus) slowly disappear inside a closet?', id: 'Perubahan wujud apakah yang terjadi saat kapur barus di lemari perlahan mengecil dan habis?' },
      options: [
        { en: 'Sublimation (Menyublim: Solid → Gas)', id: 'Menyublim (Padat → Gas)' },
        { en: 'Condensation (Mengembun: Gas → Liquid)', id: 'Mengembun (Gas → Cair)' },
        { en: 'Freezing (Membeku: Liquid → Solid)', id: 'Membeku (Cair → Padat)' },
        { en: 'Melting (Mencair: Solid → Liquid)', id: 'Mencair (Padat → Cair)' },
      ],
      correctIndex: 0,
      explanation: { en: 'Camphor jumps straight from solid to fragrant gas — classic sublimation!', id: 'Kapur barus berubah langsung dari padat menjadi gas wangi — contoh klasik menyublim!' },
    },
    {
      id: 'q-mt-2', chapterId: 'states-of-matter', type: 'application', difficulty: 'Explorer',
      question: { en: 'Why do tiny water droplets appear on the OUTSIDE of a glass full of cold iced juice?', id: 'Mengapa titik-titik air muncul di bagian LUAR gelas berisi jus dingin ber-es?' },
      options: [
        { en: 'Water vapor in the surrounding air cools on the cold glass and CONDENSES.', id: 'Uap air di udara sekitar mendingin menyentuh gelas dingin lalu MENGEMBUN.' },
        { en: 'Juice leaks through tiny holes in solid glass.', id: 'Jus bocor menembus pori-pori kaca.' },
        { en: 'Ice cubes teleport through the wall.', id: 'Es batu menembus dinding gelas.' },
        { en: 'Glass melts into water.', id: 'Kaca mencair menjadi air.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Condensation turns invisible water vapor gas in room air back into liquid droplets!', id: 'Pengembunan mengubah uap air gas di udara menjadi titik-titik air cair!' },
    },
    {
      id: 'q-mt-3', chapterId: 'states-of-matter', type: 'concept', difficulty: 'Scientist',
      question: { en: 'According to the Cambridge Particle Model, how are particles arranged in a SOLID vs. a LIQUID?', id: 'Menurut Model Partikel Cambridge, bagaimana perbedaan susunan partikel ZAT PADAT vs. ZAT CAIR?' },
      options: [
        { en: 'Solid particles are locked tightly in neat rows vibrating in place; Liquid particles stay close yet slide past each other.', id: 'Partikel padat rapat terkunci bergetar di tempat; partikel cair tetap dekat namun saling meluncur bebas.' },
        { en: 'Solid particles fly far apart; Liquid particles stay frozen rigid.', id: 'Partikel padat terbang berjauhan; partikel cair beku kaku.' },
        { en: 'Neither solids nor liquids contain particles.', id: 'Baik padat maupun cair tidak punya partikel.' },
        { en: 'Liquid particles are 100× larger than solid particles.', id: 'Partikel cair 100× lebih besar dari partikel padat.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Sliding particles let liquids pour into any cup shape while keeping a fixed volume!', id: 'Partikel yang saling meluncur membuat zat cair mengalir mengikuti wadah namun volumenya tetap!' },
    },
    {
      id: 'q-mt-4', chapterId: 'states-of-matter', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Pure water freezes at ___ and boils at ___ (at standard sea-level pressure).', id: 'Air murni membeku pada suhu ___ dan mendidih pada suhu ___ (di tekanan permukaan laut).' },
      options: [
        { en: '0°C and 100°C', id: '0°C dan 100°C' },
        { en: '50°C and 200°C', id: '50°C dan 200°C' },
        { en: '10°C and 60°C', id: '10°C dan 60°C' },
        { en: '100°C and 0°C', id: '100°C dan 0°C' },
      ],
      correctIndex: 0,
      explanation: { en: '0°C is water’s melting/freezing point, and 100°C is water’s boiling point!', id: '0°C adalah titik beku/leleh air, dan 100°C adalah titik didih air!' },
    },
    {
      id: 'q-mt-5', chapterId: 'states-of-matter', type: 'application', difficulty: 'Explorer',
      question: { en: 'Which of the following is NOT matter (has no mass and occupies no volume)?', id: 'Manakah di bawah ini yang BUKAN termasuk materi/zat (tidak bermassa & tak bervolume)?' },
      options: [
        { en: 'Sunlight & Sound waves (Cahaya & Bunyi)', id: 'Cahaya Matahari & Gelombang Bunyi' },
        { en: 'Air inside a bicycle tire', id: 'Udara di dalam ban sepeda' },
        { en: 'Cooking oil', id: 'Minyak goreng' },
        { en: 'Table salt', id: 'Garam dapur' },
      ],
      correctIndex: 0,
      explanation: { en: 'Light and sound are forms of ENERGY — not matter!', id: 'Cahaya dan bunyi adalah bentuk ENERGI — bukan materi!' },
    },
    {
      id: 'q-mt-6', chapterId: 'states-of-matter', type: 'cambridge-enquiry', difficulty: 'Scientist',
      question: { en: 'A measuring cylinder holds 80 mL of water. When a pebble is dropped in, the water rises to 105 mL. What is the exact volume of the pebble?', id: 'Gelas ukur berisi 80 mL air. Saat kerikil dimasukkan, permukaan air naik ke 105 mL. Berapa volume tepat kerikil itu?' },
      options: [
        { en: '25 mL (105 − 80)', id: '25 mL (105 − 80)' },
        { en: '185 mL (105 + 80)', id: '185 mL (105 + 80)' },
        { en: '80 mL', id: '80 mL' },
        { en: '105 mL', id: '105 mL' },
      ],
      correctIndex: 0,
      explanation: { en: 'By water displacement, an irregular solid’s volume equals the rise in water level: 105 − 80 = 25 mL!', id: 'Lewat perpindahan air, volume benda tak beraturan = kenaikan air: 105 − 80 = 25 mL!' },
    },
    {
      id: 'q-mt-7', chapterId: 'states-of-matter', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Dry flour and beach sand can be poured from a jug like a liquid. What state of matter are they?', id: 'Tepung kering dan pasir pantai dapat dituang dari teko seperti cairan. Termasuk wujud zat apakah keduanya?' },
      options: [
        { en: 'Granular SOLIDS — each tiny grain has its own fixed shape and piles into a heap!', id: 'ZAT PADAT berbentuk serbuk — setiap butirnya tetap berbentuk keras dan menumpuk seperti kerucut!' },
        { en: 'Liquids because anything that pours is liquid.', id: 'Zat cair karena semua yang bisa dituang adalah cairan.' },
        { en: 'Gases because dust floats.', id: 'Gas karena debunya terbang.' },
        { en: 'Energy, not matter.', id: 'Energi, bukan materi.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge 4Cp.03: Powders and grains pour as a group, yet every tiny grain is still a solid!', id: 'Cambridge 4Cp.03: Serbuk dan butiran bisa dituang bersama-sama, namun tiap butirnya tetap zat padat!' },
    },
    {
      id: 'q-mt-8', chapterId: 'states-of-matter', type: 'application', difficulty: 'Scientist',
      question: { en: 'Which group of phase changes happens ONLY when matter ABSORBS heat energy?', id: 'Kelompok perubahan wujud manakah yang SEMUANYA terjadi karena zat MENYERAP kalor (panas)?' },
      options: [
        { en: 'Melting, Evaporation & Sublimation (Mencair, Menguap & Menyublim)', id: 'Mencair, Menguap & Menyublim' },
        { en: 'Freezing, Condensation & Deposition (Membeku, Mengembun & Mengkristal)', id: 'Membeku, Mengembun & Mengkristal' },
        { en: 'Freezing, Melting & Condensation', id: 'Membeku, Mencair & Mengembun' },
        { en: 'Cooling ice to −20°C', id: 'Mendinginkan es ke −20°C' },
      ],
      correctIndex: 0,
      explanation: { en: 'Adding heat speeds up particles: Melting (S→L), Evaporation (L→G), and Sublimation (S→G)!', id: 'Menyerap panas mempercepat partikel: Mencair (P→C), Menguap (C→G), dan Menyublim (P→G)!' },
    },
    {
      id: 'q-mt-9', chapterId: 'states-of-matter', type: 'concept', difficulty: 'Scientist',
      question: { en: 'How is EVAPORATION different from BOILING?', id: 'Bagaimana perbedaan MENGUAP (Evaporasi) dengan MENDIDIH (Boiling)?' },
      options: [
        { en: 'Evaporation happens slowly at the surface at any temperature; Boiling happens rapidly throughout the liquid at 100°C.', id: 'Evaporasi terjadi lambat di permukaan pada suhu berapa saja; Mendidih terjadi cepat di seluruh cairan tepat pada 100°C.' },
        { en: 'Evaporation turns gas into liquid.', id: 'Evaporasi mengubah gas jadi cair.' },
        { en: 'Boiling only occurs on the top millimeter of water at 20°C.', id: 'Mendidih hanya terjadi di permukaan atas pada 20°C.' },
        { en: 'There is zero difference between them.', id: 'Tidak ada perbedaan sama sekali.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge 5Cc.03: Wet laundry dries at 30°C via surface evaporation, while a kettle boils throughout at 100°C!', id: 'Cambridge 5Cc.03: Jemuran kering di 30°C lewat evaporasi permukaan, sedangkan ketel mendidih menyeluruh di 100°C!' },
    },
    {
      id: 'q-mt-10', chapterId: 'states-of-matter', type: 'cambridge-enquiry', difficulty: 'Scientist',
      question: { en: 'Two identical wet towels are hung out: Towel A spread wide in sunny wind; Towel B rolled in a tight ball in a shady corner. Which dries faster and why?', id: 'Dua handuk basah identik dijemur: Handuk A dibentangkan di tempat terang berangin; Handuk B digulung di pojok teduh. Mana lebih cepat kering?' },
      options: [
        { en: 'Towel A — wider surface area, warmth, and wind speed up evaporation!', id: 'Handuk A — permukaan lebar, panas matahari, dan angin mempercepat penguapan!' },
        { en: 'Towel B — rolling traps water tightly.', id: 'Handuk B — menggulung mempercepat kering.' },
        { en: 'Both dry at the exact same minute.', id: 'Keduanya kering di menit sama persis.' },
        { en: 'Neither towel can ever evaporate.', id: 'Keduanya tidak bisa menguap.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Heat, wind, and larger exposed surface area all increase the rate of evaporation!', id: 'Panas, angin, dan luas permukaan terbuka mempercepat laju penguapan!' },
    },
    {
      id: 'q-mt-11', chapterId: 'states-of-matter', type: 'application', difficulty: 'Master',
      question: { en: 'Why can you push a syringe plunger inward when it is filled with AIR, but NOT when filled with liquid water?', id: 'Mengapa piston suntikan mudah ditekan saat berisi UDARA, tetapi TIDAK saat berisi air?' },
      options: [
        { en: 'Gas particles have large empty spaces between them, so they can be compressed closer together!', id: 'Partikel gas punya ruang kosong besar di antaranya sehingga mudah dimampatkan!' },
        { en: 'Air has no particles at all.', id: 'Udara sama sekali tak punya partikel.' },
        { en: 'Water is actually a rigid solid.', id: 'Air sebenarnya zat padat kaku.' },
        { en: 'Plastic syringes freeze water instantly.', id: 'Suntikan langsung membekukan air.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Only gases are easily compressible because of the big gaps between fast-moving particles!', id: 'Hanya gas yang mudah dimampatkan karena jarak antar partikelnya sangat berjauhan!' },
    },
    {
      id: 'q-mt-12', chapterId: 'states-of-matter', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Which pair shows ONE Reversible Physical Change and ONE Irreversible Chemical Reaction?', id: 'Pasangan manakah yang menunjukkan SATU Perubahan Fisika Reversibel dan SATU Reaksi Kimia Ireversibel?' },
      options: [
        { en: 'Melting ice (Physical/Reversible) & Rusting iron nail (Chemical/Irreversible)', id: 'Es mencair (Fisika/Reversibel) & Paku besi berkarat (Kimia/Ireversibel)' },
        { en: 'Burning wood & Baking cake (both physical)', id: 'Kayu terbakar & Kue dipanggang (keduanya fisika)' },
        { en: 'Freezing juice & Boiling water (both chemical)', id: 'Jus membeku & Air mendidih (keduanya kimia)' },
        { en: 'Folding paper & Cutting paper (both chemical)', id: 'Melipat kertas & Menggunting kertas (keduanya kimia)' },
      ],
      correctIndex: 0,
      explanation: { en: 'Ice melting keeps the same H₂O particles (reversible), while iron rusting forms brand-new iron oxide (irreversible)!', id: 'Es mencair tetap air (reversibel), sedangkan paku berkarat membentuk zat karat baru (ireversibel)!' },
    },
    {
      id: 'q-mt-13', chapterId: 'states-of-matter', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'Siti dissolves 20 g of table salt completely into 150 g of water until clear. What is the mass of the salt solution, and which is the SOLUTE?', id: 'Siti melarutkan 20 g garam dapur ke dalam 150 g air sampai jernih. Berapa massa larutannya, dan manakah ZAT TERLARUT (Solute)?' },
      options: [
        { en: '170 g total mass; Salt is the Solute (Water is the Solvent)!', id: 'Massa total 170 g; Garam adalah Zat Terlarut (Air adalah Pelarut)!' },
        { en: '150 g total mass; Water is the Solute.', id: 'Massa total 150 g; Air adalah Zat Terlarut.' },
        { en: '130 g total mass; Salt evaporated away.', id: 'Massa total 130 g; Garam menguap hilang.' },
        { en: '20 g total mass; Water vanished.', id: 'Massa total 20 g; Airnya hilang.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge 5Cc.04: Mass is conserved during dissolving (150 + 20 = 170 g), and the dissolved solid (salt) is the solute!', id: 'Cambridge 5Cc.04: Massa kekal saat melarut (150 + 20 = 170 g), dan garam yang dilarutkan disebut zat terlarut!' },
    },
    {
      id: 'q-mt-14', chapterId: 'states-of-matter', type: 'application', difficulty: 'Explorer',
      question: { en: 'How do traditional salt farmers in Madura, East Java separate dissolved sea salt from ocean water?', id: 'Bagaimana petani garam tradisional di Madura memisahkan garam yang terlarut dari air laut?' },
      options: [
        { en: 'Evaporation (Penguapan) — sunlight evaporates the water, leaving white salt crystals behind!', id: 'Penguapan (Evaporasi) — panas matahari menguapkan air laut hingga menyisakan kristal garam putih!' },
        { en: 'Filtration with kitchen paper towels.', id: 'Penyaringan dengan tisu dapur.' },
        { en: 'Pulling salt out with a bar magnet.', id: 'Menarik garam memakai magnet batang.' },
        { en: 'Shaking salt water in a dark freezer.', id: 'Mengocok air garam di freezer gelap.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Dissolved salt passes straight through filters — so Evaporation is the right method to harvest solid salt crystals!', id: 'Garam terlarut lolos dari kertas saring — maka Penguapan adalah cara tepat memanen kristal garam!' },
    },
    {
      id: 'q-mt-15', chapterId: 'states-of-matter', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'A beaker contains a mixture of INSOLUBLE sand and liquid water. What is the BEST lab method to separate the clean sand from clear water?', id: 'Sebuah gelas kimia berisi campuran pasir (TIDAK LARUT) dan air. Metode lab TERBAIK untuk memisahkan pasir dari air jernih adalah?' },
      options: [
        { en: 'Filtration (Penyaringan) — filter paper traps sand grains while clear water drips through!', id: 'Penyaringan (Filtrasi) — kertas saring menahan butiran pasir sementara air jernih lolos menetes!' },
        { en: 'Magnetic separation with a horseshoe magnet.', id: 'Pemisahan magnet menggunakan magnet ladam.' },
        { en: 'Adding more sugar.', id: 'Menambahkan lebih banyak gula.' },
        { en: 'Blowing air with a straw.', id: 'Meniupkan udara dengan sedotan.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge 5Cm.02: Filtration is the standard method for separating an insoluble solid (sand) from a liquid (water)!', id: 'Cambridge 5Cm.02: Filtrasi adalah metode standar memisahkan zat padat tak larut (pasir) dari zat cair (air)!' },
    },
  ],
  trueFalse: [
    { id: 'tf-mt-1', statement: { en: 'Invisible air inside a balloon is matter and has real mass.', id: 'Udara tak terlihat di dalam balon adalah materi dan memiliki massa nyata.' }, isTrue: true, explanation: { en: 'TRUE! Air is a gas made of particles — an inflated balloon weighs slightly more than an empty one!', id: 'BENAR! Udara adalah gas berpartikel — balon berisi udara sedikit lebih berat dari balon kempis!' } },
    { id: 'tf-mt-2', statement: { en: 'Condensation is when a liquid turns into a gas.', id: 'Mengembun (kondensasi) adalah perubahan zat cair menjadi gas.' }, isTrue: false, explanation: { en: 'FALSE! Condensation is GAS → LIQUID (cooling); Liquid → Gas is Evaporation!', id: 'SALAH! Mengembun adalah GAS → CAIR (mendingin); Cair → Gas adalah Menguap!' } },
    { id: 'tf-mt-3', statement: { en: 'Pure water boils at 100°C and freezes at 0°C.', id: 'Air murni mendidih pada 100°C dan membeku pada 0°C.' }, isTrue: true, explanation: { en: 'TRUE! Both 0°C and 100°C are essential reference temperatures in chemistry!', id: 'BENAR! Suhu 0°C dan 100°C adalah titik patokan penting dalam sains!' } },
    { id: 'tf-mt-4', statement: { en: 'Melting butter in a frying pan is an example of RELEASING heat.', id: 'Mentega meleleh di wajan panas adalah contoh MELEPAS kalor.' }, isTrue: false, explanation: { en: 'FALSE! Melting happens because butter ABSORBS heat from the hot pan!', id: 'SALAH! Mencair terjadi karena mentega MENYERAP panas dari wajan!' } },
    { id: 'tf-mt-5', statement: { en: 'Beach sand and flour are classified as liquids because they can be poured from a cup.', id: 'Pasir pantai dan tepung termasuk zat cair karena bisa dituang dari gelas.' }, isTrue: false, explanation: { en: 'FALSE! They are granular SOLIDS — every individual grain keeps its own rigid fixed shape!', id: 'SALAH! Keduanya adalah ZAT PADAT serbuk — tiap butirannya berbentuk keras tetap!' } },
    { id: 'tf-mt-6', statement: { en: 'Evaporation only happens when water reaches 100°C.', id: 'Penguapan (evaporasi) hanya terjadi saat air mencapai suhu 100°C.' }, isTrue: false, explanation: { en: 'FALSE! BOILING needs 100°C, whereas surface EVAPORATION occurs slowly at any temperature (like drying laundry at 30°C)!', id: 'SALAH! MENDIDIH butuh 100°C, sedangkan EVAPORASI permukaan terjadi pada suhu berapa saja (mis. jemuran kering di 30°C)!' } },
    { id: 'tf-mt-7', statement: { en: 'When 10 g of sugar dissolves in 100 g of water, the total mass stays 110 g.', id: 'Saat 10 g gula larut ke 100 g air, massa total larutannya tetap 110 g.' }, isTrue: true, explanation: { en: 'TRUE! Sugar particles do not disappear — mass is always conserved when dissolving!', id: 'BENAR! Partikel gula tidak lenyap — massa selalu kekal saat melarut!' } },
    { id: 'tf-mt-8', statement: { en: 'Burning wooden sticks into grey ash is a reversible physical change.', id: 'Membakar kayu menjadi abu abu-abu adalah perubahan fisika yang dapat kembali.' }, isTrue: false, explanation: { en: 'FALSE! Burning creates brand-new substances (ash & smoke) — it is an IRREVERSIBLE chemical reaction!', id: 'SALAH! Membakar menghasilkan zat baru (abu & asap) — itu perubahan KIMIA yang tak dapat kembali!' } },
    { id: 'tf-mt-9', statement: { en: 'Filter paper can separate dissolved table salt out of clear saltwater.', id: 'Kertas saring dapat memisahkan garam dapur yang sudah larut dari air garam jernih.' }, isTrue: false, explanation: { en: 'FALSE! Dissolved salt particles are too tiny and pass straight through filter paper — you need EVAPORATION instead!', id: 'SALAH! Partikel garam terlarut sangat kecil hingga ikut lolos lewat kertas saring — gunakan PENGUAPAN!' } },
    { id: 'tf-mt-10', statement: { en: 'Mixing vinegar and baking soda creates fizzing CO₂ gas bubbles in a chemical reaction.', id: 'Mencampur cuka dan soda kue menghasilkan gelembung gas CO₂ baru dalam reaksi kimia.' }, isTrue: true, explanation: { en: 'TRUE! Fizzing gas formation is a classic clue that a new chemical substance was created!', id: 'BENAR! Munculnya gelembung gas baru adalah tanda khas terjadinya reaksi kimia!' } },
  ],
  matchPairs: [
    { id: 'm-mt-1', left: { en: 'Melting (Mencair)', id: 'Mencair (Melting)' }, right: { en: 'Solid → Liquid by absorbing heat (Ice to Water)', id: 'Padat → Cair menyerap kalor (Es jadi Air)' } },
    { id: 'm-mt-2', left: { en: 'Freezing (Membeku)', id: 'Membeku (Freezing)' }, right: { en: 'Liquid → Solid by releasing heat (Making ice)', id: 'Cair → Padat melepas kalor (Membuat es batu)' } },
    { id: 'm-mt-3', left: { en: 'Evaporation (Menguap)', id: 'Menguap (Evaporasi)' }, right: { en: 'Liquid → Gas at surface (Drying clothes)', id: 'Cair → Gas di permukaan (Jemuran mengering)' } },
    { id: 'm-mt-4', left: { en: 'Condensation (Mengembun)', id: 'Mengembun (Kondensasi)' }, right: { en: 'Gas → Liquid when cooled (Morning dew)', id: 'Gas → Cair saat dingin (Embun pagi di daun)' } },
    { id: 'm-mt-5', left: { en: 'Sublimation (Menyublim)', id: 'Menyublim (Sublimasi)' }, right: { en: 'Solid → Gas directly (Camphor mothballs)', id: 'Padat → Gas langsung (Kapur barus mengecil)' } },
    { id: 'm-mt-6', left: { en: 'Deposition (Mengkristal)', id: 'Mengkristal (Deposisi)' }, right: { en: 'Gas → Solid directly (Freezer frost & snow)', id: 'Gas → Padat langsung (Bunga es & salju)' } },
    { id: 'm-mt-7', left: { en: 'Filtration (Penyaringan)', id: 'Penyaringan (Filtrasi)' }, right: { en: 'Separates insoluble sand from liquid water', id: 'Memisahkan pasir tak larut dari air jernih' } },
    { id: 'm-mt-8', left: { en: 'Chemical Reaction', id: 'Perubahan Kimia' }, right: { en: 'Irreversible change making new substance (Rust/Baking)', id: 'Tak dapat kembali & membentuk zat baru (Karat/Kue)' } },
  ],
};
