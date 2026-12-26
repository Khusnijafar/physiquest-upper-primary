import { Chapter } from '../types/curriculum';

export const CHAPTER_8_MAGNETS: Chapter = {
  id: 'magnets-magnetism',
  number: 8,
  grade: 5,
  strand: 'physics',
  slug: 'magnets-magnetism',
  title: {
    en: 'Magnets & Electromagnetism',
    id: 'Magnet & Elektromagnetisme',
  },
  subtitle: {
    en: 'Explore magnetic poles & domains, the 4 magnetic metals, Earth’s geomagnetic shield, 3 ways to make magnets, and electromagnets!',
    id: 'Jelajahi kutub & domain magnet, 4 logam magnetik, perisai medan magnet Bumi, 3 cara membuat magnet, dan elektromagnet!',
  },
  gradeTag: {
    en: 'Grade 5 • Merdeka IPAS Bab 3 × Cambridge Stage 3–5 Physics',
    id: 'Kelas 5 SD • Kurikulum Merdeka Bab 3 × Cambridge Stage 3–5',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 5 Bab 3 (Topik A–C): Magnet, Sifat Magnet, 3 Cara Membuat Magnet & Teknologi Elektromagnet',
    id: 'Kurikulum Merdeka IPAS Kelas 5 Bab 3 (Topik A–C): Apa & Untuk Apa Magnet Diciptakan, Cara Membuat & Teknologi Magnet',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Science (0097) 3Pf.03–04, 5Pf.01 & TWSa: Magnetic Forces, Poles, Magnetic Materials, Fields & Fair Tests',
    id: 'Cambridge Primary Science (0097) 3Pf.03–04, 5Pf.01 & TWSa: Gaya Magnet, Kutub, Bahan Magnetik, Medan Magnet & Uji Adil',
  },
  image: '/images/ch5-magnets.jpg',
  themeColor: '#3A7D34',
  accentBg: 'from-[#579B3C] to-[#245728]',
  badgeBg: 'bg-[#E5F6DF] text-[#225824] border-[#3A7D34]',
  emoji: '🧲',
  learningGoals: [
    {
      en: 'Apply the Golden Rule of Poles (opposite poles N–S ATTRACT, like poles N–N/S–S REPEL) and explain why every broken magnet piece still has TWO poles.',
      id: 'Menerapkan Aturan Emas Kutub (kutub berbeda U–S TARIK-MENARIK, kutub senama U–U/S–S TOLAK-MENOLAK) serta memahami sifat dipol magnet.',
    },
    {
      en: 'Classify the 4 ferromagnetic metals (Iron, Steel, Nickel, Cobalt) separately from non-magnetic metals (Aluminum, Copper, Gold, Silver) and non-metals.',
      id: 'Membedakan 4 logam feromagnetik (Besi, Baja, Nikel, Kobalt) dari logam non-magnetik (Aluminium, Tembaga, Emas, Perak) serta benda non-logam.',
    },
    {
      en: 'Describe invisible magnetic field lines, microscopic magnetic domains, and how Earth’s liquid iron core creates a geomagnetic field guiding compasses and wildlife.',
      id: 'Menjelaskan garis medan magnet tak terlihat, domain magnet elementer, serta cara inti besi cair Bumi membentuk medan magnet pemandu kompas.',
    },
    {
      en: 'Demonstrate the 3 Kurikulum Merdeka ways to make a magnet (Stroking / Menggosok, Induction / Induksi, Electromagnet) and 3 ways magnets lose power.',
      id: 'Mempraktikkan 3 cara membuat magnet (Menggosok searah, Induksi, Elektromagnet) serta 3 cara hilangnya sifat kemagnetan.',
    },
    {
      en: 'Design a Cambridge Fair Test varying copper coil turns or battery cells to strengthen a soft-iron electromagnet safely.',
      id: 'Merancang Uji Adil Cambridge dengan mengubah jumlah lilitan kawat atau baterai untuk memperkuat elektromagnet secara terkontrol.',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1 — POLES, SHAPES, DIPOLES & GOLDEN RULE
    // =========================================================================
    {
      id: 'm-1',
      title: {
        en: '1. Magnetic Poles, 5 Shapes & The Golden Rule (Attract vs. Repel)',
        id: '1. Kutub Magnet, 5 Bentuk Magnet & Aturan Emas (Tarik vs. Tolak)',
      },
      badge: { en: 'Core Properties', id: 'Sifat Dasar Magnet' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 3 Topik A • Cambridge 3Pf.03',
        id: 'Merdeka IPAS Kls 5 Bab 3 Topik A • Cambridge 3Pf.03',
      },
      body: {
        en: 'Long ago in Magnesia (ancient Greece), people discovered a black rock called LODESTONE (Magnetite) that mysteriously pulled iron! Today, engineers craft magnets into 5 main shapes — Bar (Batang), Horseshoe/U (Ladam/U), Ring (Cincin), Cylinder (Silinder), and Compass Needle (Jarum). Every single magnet has TWO ends called POLES where pulling power is concentrated strongest: NORTH (N / Utara) and SOUTH (S / Selatan). Remember the Golden Rule of Poles: OPPOSITE poles ATTRACT (N pulls S together!), while LIKE poles REPEL (N pushes N apart; S pushes S apart!).',
        id: 'Dahulu di daerah Magnesia (Yunani Kuno), manusia menemukan batu hitam bernama Magnetit (Lodestone) yang mampu menarik besi! Kini magnet dibuat dalam 5 bentuk utama — Batang, Ladam/U, Cincin, Silinder, dan Jarum Kompas. Setiap magnet pasti memiliki DUA ujung berkekuatan terbesar yang disebut KUTUB: UTARA (U / N) dan SELATAN (S). Ingat Aturan Emas Kutub: kutub BERBEDA saling TARIK-MENARIK (U menarik S), sedangkan kutub SENAMA saling TOLAK-MENOLAK (U menolak U; S menolak S)!',
      },
      keyPoints: [
        {
          emoji: '🧭',
          label: { en: 'Two Poles Always (Dipole Rule)', id: 'Selalu Punya 2 Kutub (Sifat Dipol)' },
          detail: {
            en: 'Magnetic force is strongest at the N and S ends and weakest right in the middle! Break a bar magnet into 2 pieces and EACH half instantly becomes a complete N–S magnet!',
            id: 'Gaya magnet terkuat berada di ujung kutub U & S, sedangkan bagian tengahnya paling lemah! Jika magnet batang dipatahkan 2, TIAP potongan otomatis punya kutub U–S lengkap!',
          },
        },
        {
          emoji: '🤝',
          label: { en: 'Opposite Poles Attract (N ↔ S)', id: 'Kutub Berbeda Tarik-Menarik (U ↔ S)' },
          detail: {
            en: 'North facing South pulls the magnets sharply together — a non-contact pull force that acts even before they touch!',
            id: 'Kutub Utara bertemu Selatan saling menarik kuat — gaya tak sentuh yang bekerja bahkan sebelum keduanya bersentuhan!',
          },
        },
        {
          emoji: '↔️',
          label: { en: 'Like Poles Repel (N ⇄ N, S ⇄ S)', id: 'Kutub Senama Tolak-Menolak (U ⇄ U, S ⇄ S)' },
          detail: {
            en: 'Only TWO MAGNETS can repel each other! A magnet NEVER repels an ordinary unmagnetized iron nail — it always attracts it!',
            id: 'Hanya DUA MAGNET yang bisa saling tolak-menolak! Magnet TIDAK PERNAH menolak paku besi biasa — paku besi selalu ditarik oleh kutub U maupun S!',
          },
        },
      ],
      comparisonTable: {
        title: { en: '5 Classic Magnet Shapes & Real-World Uses', id: '5 Bentuk Magnet Buatan & Kegunaannya Sehari-hari' },
        headers: [
          { en: 'Magnet Shape', id: 'Bentuk Magnet' },
          { en: 'Special Feature', id: 'Keunggulan Bentuk' },
          { en: 'Real-World Use', id: 'Contoh Pemakaian Nyata' },
        ],
        rows: [
          [
            { en: '📏 Bar Magnet (Batang)', id: '📏 Magnet Batang' },
            { en: 'Straight poles at opposite ends', id: 'Kutub U–S berjauhan di kedua ujung' },
            { en: 'Fridge door latches & classroom labs', id: 'Kunci pintu kulkas & praktikum IPA' },
          ],
          [
            { en: '🧲 Horseshoe / U-Magnet (Ladam)', id: '🧲 Magnet Ladam / U' },
            { en: 'Both poles sit side-by-side for double grip!', id: 'Kedua kutub berdekatan → daya angkat dobel!' },
            { en: 'Lifting heavy steel hardware & science cranes', id: 'Mengangkat perkakas baja & derek mainan' },
          ],
          [
            { en: '🍩 Ring Magnet (Cincin)', id: '🍩 Magnet Cincin' },
            { en: 'Center hole fits neatly around coils or axles', id: 'Lubang tengah pas untuk kumparan & poros' },
            { en: 'Loudspeakers, headphones & levitation demos', id: 'Speaker, headphone & demo cincin melayang' },
          ],
          [
            { en: '🧭 Needle Magnet (Jarum)', id: '🧭 Magnet Jarum' },
            { en: 'Feather-light & pointed to spin freely', id: 'Sangat ringan & runcing agar bebas berputar' },
            { en: 'Explorer compasses (Kompas pendaki & kapal)', id: 'Kompas penunjuk arah Utara–Selatan' },
          ],
          [
            { en: '🔋 Cylinder / Button (Silinder/Keping)', id: '🔋 Magnet Silinder / Keping' },
            { en: 'Compact high-strength disc (often Neodymium)', id: 'Tipis mungil namun sangat kuat (Neodymium)' },
            { en: 'Pencil cases, magnetic chess & tablet smart-covers', id: 'Kotak pensil magnet, catur & cover tablet' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“If I snap a bar magnet right in the middle, I get one pure North magnet and one pure South magnet!”',
          id: '“Kalau magnet batang dipotong tepat di tengahnya, kita dapat satu magnet Utara saja dan satu magnet Selatan saja!”',
        },
        truth: {
          en: 'IMPOSSIBLE in nature! Because a magnet is built from millions of microscopic N–S domains lined up like tiny soldiers, cutting it ALWAYS creates two smaller magnets — each with BOTH North and South poles!',
          id: 'MUSTAHIL! Karena magnet tersusun dari jutaan magnet elementer mungil U–S yang berbaris, memotongnya SELALU menghasilkan dua magnet lebih kecil yang masing-masing tetap punya kutub Utara dan Selatan!',
        },
      },
      realWorldExample: {
        en: 'Stack two ring magnets on a wooden pencil with N facing N — the upper ring floats magically in mid-air because upward magnetic repulsion balances downward gravity!',
        id: 'Masukkan dua magnet cincin ke pensil dengan kutub U bertemu U — cincin atas melayang di udara karena gaya tolak magnet ke atas menyeimbangkan gravitasi ke bawah!',
      },
      funFact: {
        en: 'Repulsion is the ONLY 100% scientific proof that an unknown metal bar is truly a magnet (not just plain iron)!',
        id: 'Gaya TOLAK-MENOLAK adalah satu-satunya bukti ilmiah 100% bahwa suatu batang logam benar-benar magnet (bukan sekadar besi biasa)!',
      },
      quickCheck: {
        question: {
          en: 'You accidentally drop a bar magnet and it snaps cleanly into 2 halves. What poles does EACH broken piece have?',
          id: 'Sebuah magnet batang terjatuh dan patah menjadi 2 bagian. Kutub apa yang dimiliki SETIAP potongan tersebut?',
        },
        options: [
          { en: 'Each half becomes a complete magnet with BOTH a North and a South pole!', id: 'Setiap potongan menjadi magnet utuh yang memiliki kutub Utara SEKALIGUS Selatan!' },
          { en: 'One half has only North, and the other has only South.', id: 'Satu potongan hanya Utara, potongan lainnya hanya Selatan.' },
          { en: 'Both pieces turn completely into plastic.', id: 'Kedua potongan berubah menjadi plastik.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Magnetic poles ALWAYS come in North–South pairs — you can never isolate a single pole!',
          id: 'Kutub magnet SELALU berpasangan Utara–Selatan (dipol) dan tidak pernah bisa dipisahkan sendirian!',
        },
      },
    },

    // =========================================================================
    // LESSON 2 — MAGNETIC VS NON-MAGNETIC MATERIALS (THE 4 METALS!)
    // =========================================================================
    {
      id: 'm-2',
      title: {
        en: '2. Big Science Secret: Not ALL Metals Are Magnetic!',
        id: '2. Rahasia Sains: Tidak Semua Logam Ditarik Magnet!',
      },
      badge: { en: 'Cambridge Myth Buster', id: 'Pembasmi Mitos Cambridge' },
      standardTag: {
        en: 'Cambridge 3Pf.04 • Merdeka IPAS Kls 5 Bab 3',
        id: 'Cambridge 3Pf.04 • Merdeka IPAS Kls 5 Bab 3',
      },
      body: {
        en: 'One of the #1 test traps in Cambridge Primary Science is assuming magnets stick to EVERY shiny metal — FALSE! Magnets strongly attract ONLY 4 FERROMAGNETIC materials: IRON (Besi), STEEL (Baja — an alloy made mostly of iron!), NICKEL (Nikel), and COBALT (Kobalt). Shiny everyday metals like Aluminum (soda cans, foil), Copper (electric wires), Gold (rings), Silver, and Brass are NON-MAGNETIC — just like wood, plastic, glass, rubber, and paper!',
        id: 'Salah satu jebakan ujian paling terkenal adalah mengira magnet menarik SEMUA logam mengilap — SALAH! Magnet hanya menarik kuat 4 bahan FEROMAGNETIK: BESI (Iron), BAJA (Steel — paduan besi), NIKEL (Nickel), dan KOBALT (Cobalt). Logam populer seperti Aluminium (kaleng soda, wajan), Tembaga (kabel listrik), Emas, Perak, dan Kuningan bersifat NON-MAGNETIK — sama seperti kayu, plastik, kaca, karet, dan kertas!',
      },
      keyPoints: [
        {
          emoji: '🔩',
          label: { en: 'Ferromagnetic (Strong Pull)', id: 'Feromagnetik (Ditarik Kuat)' },
          detail: {
            en: 'Iron, Steel (nails, scissors, paperclips, food cans), Nickel, and Cobalt snap eagerly onto magnets!',
            id: 'Besi, Baja (paku, gunting, klip kertas, kaleng makanan baja), Nikel, dan Kobalt langsung menempel erat!',
          },
        },
        {
          emoji: '🥫',
          label: { en: 'Tricky Non-Magnetic Metals!', id: 'Logam Pengecoh Non-Magnetik!' },
          detail: {
            en: 'Aluminum drink cans, Copper wires, Gold jewelry, and Silver spoons are real metals & great electrical conductors, yet magnets IGNORE them!',
            id: 'Kaleng soda Aluminium, kabel Tembaga, perhiasan Emas, dan sendok Perak adalah logam konduktor listrik hebat, namun TIDAK ditarik magnet!',
          },
        },
        {
          emoji: '♻️',
          label: { en: 'Smart Recycling Separation', id: 'Pemilah Sampah Daur Ulang Cerdas' },
          detail: {
            en: 'Recycling factories pass mixed trash under a giant magnet belt: steel food tins jump upward while aluminum soda cans & plastic bottles stay on the belt!',
            id: 'Pabrik daur ulang melewatkan sampah di bawah sabuk magnet raksasa: kaleng baja terangkat ke atas, sedangkan kaleng aluminium & plastik tetap lewat!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Do NOT Confuse: Magnetic Metals vs. Electrical Conductors!', id: 'Jangan Tertukar: Benda Magnetik vs. Konduktor Listrik!' },
        headers: [
          { en: 'Everyday Material', id: 'Bahan Sehari-hari' },
          { en: 'Magnetic? (Magnet)', id: 'Magnetik? (Ditarik Magnet)' },
          { en: 'Conducts Electricity?', id: 'Menghantarkan Listrik?' },
        ],
        rows: [
          [
            { en: '🔩 Iron Nail / Steel Paperclip', id: '🔩 Paku Besi / Klip Baja' },
            { en: '✅ YES (Ferromagnetic)', id: '✅ YA (Feromagnetik)' },
            { en: '✅ YES (Metal Conductor)', id: '✅ YA (Konduktor Logam)' },
          ],
          [
            { en: '🔌 Copper Wire (Tembaga)', id: '🔌 Kawat Tembaga' },
            { en: '❌ NO (Non-Magnetic!)', id: '❌ TIDAK (Non-Magnetik!)' },
            { en: '✅ YES (Top Conductor!)', id: '✅ YA (Konduktor Utama!)' },
          ],
          [
            { en: '🥫 Aluminum Can / Gold Ring', id: '🥫 Kaleng Aluminium / Emas' },
            { en: '❌ NO (Non-Magnetic!)', id: '❌ TIDAK (Non-Magnetik!)' },
            { en: '✅ YES (Metal Conductor)', id: '✅ YA (Konduktor Logam)' },
          ],
          [
            { en: '🧱 Plastic / Wood / Rubber', id: '🧱 Plastik / Kayu / Karet' },
            { en: '❌ NO (Non-Magnetic)', id: '❌ TIDAK (Non-Magnetik)' },
            { en: '❌ NO (Insulator)', id: '❌ TIDAK (Isolator)' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“All shiny coins, soda cans, and metal rings stick to a magnet because they are metal!”',
          id: '“Semua koin logam, kaleng minuman, dan cincin emas pasti menempel ke magnet karena terbuat dari logam!”',
        },
        truth: {
          en: 'Only materials containing Iron, Steel, Nickel, or Cobalt are magnetic! Test a real Indonesian Rupiah aluminum coin or soda can at home — a strong magnet glides right past it without sticking!',
          id: 'Hanya bahan berunsur Besi, Baja, Nikel, atau Kobalt yang magnetik! Coba tempelkan magnet pada koin aluminium atau kaleng soda di rumah — sama sekali tidak menempel!',
        },
      },
      miniActivity: {
        title: { en: 'Mini-Activity: 60-Second Home Metal Detective!', id: 'Aktivitas Mini: Detektif Logam Rumah 60 Detik!' },
        materials: { en: '1 fridge magnet + 6 items (steel spoon, aluminum foil, copper coin/cable tip, scissors, plastic ruler, wooden pencil)', id: '1 magnet kulkas + 6 benda (sendok baja, aluminium foil, ujung kabel tembaga/koin aluminium, gunting, penggaris plastik, pensil kayu)' },
        steps: [
          { en: 'Predict BEFORE touching which shiny items will stick and which will NOT!', id: 'Prediksi dulu SEBELUM menempelkan mana benda mengilap yang menempel dan mana yang tidak!' },
          { en: 'Touch the magnet gently to each object and sort them into 3 piles: Magnetic Metal, Non-Magnetic Metal, and Non-Metal.', id: 'Sentuhkan magnet ke tiap benda lalu pilah ke 3 kelompok: Logam Magnetik, Logam Non-Magnetik, dan Non-Logam.' },
          { en: 'Check if any "shiny metal" surprised you — aluminum foil fails every time!', id: 'Lihat apakah ada logam mengilap yang mengejutkanmu — aluminium foil selalu tidak menempel!' },
        ],
      },
      realWorldExample: {
        en: 'Even Indonesian traditional food tins (kaleng biskuit baja) stick tightly to magnets, whereas shiny aluminum drink cans never do!',
        id: 'Kaleng biskuit berbahan baja tipis langsung menempel kuat di magnet, sedangkan kaleng minuman aluminium tidak menempel sama sekali!',
      },
      funFact: {
        en: 'Remember the 4 magnetic metals with the code “INSC”: Iron, Nickel, Steel, Cobalt!',
        id: 'Hafalkan 4 logam magnetik dengan singkatan “BE-BA-NI-KO”: Besi, Baja, Nikel, Kobalt!',
      },
      quickCheck: {
        question: {
          en: 'A recycling center passes steel food tins and aluminum soda cans under a giant magnet. What happens?',
          id: 'Pabrik daur ulang melewatkan kaleng makanan baja dan kaleng soda aluminium di bawah magnet raksasa. Apa yang terjadi?',
        },
        options: [
          { en: 'Steel food tins are lifted up; aluminum soda cans stay behind on the belt!', id: 'Kaleng baja terangkat ke magnet; kaleng aluminium tertinggal di sabuk!' },
          { en: 'Both aluminum and steel cans stick equally strongly.', id: 'Kaleng aluminium dan baja sama-sama menempel kuat.' },
          { en: 'Only aluminum cans stick because they are lighter.', id: 'Hanya kaleng aluminium yang menempel karena lebih ringan.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Steel contains iron (ferromagnetic!), whereas aluminum is a non-magnetic metal — making magnetic sorting fast and effortless!',
          id: 'Baja mengandung besi (feromagnetik), sedangkan aluminium adalah logam non-magnetik — sehingga pemilahan otomatis jadi super cepat!',
        },
      },
    },

    // =========================================================================
    // LESSON 3 — MAGNETIC FIELDS, DOMAINS & GIANT MAGNET EARTH (3D CUTAWAY!)
    // =========================================================================
    {
      id: 'm-3',
      title: {
        en: '3. Invisible Magnetic Fields & Giant Magnet Planet Earth!',
        id: '3. Medan Magnet Tak Terlihat & Bumi si Magnet Raksasa!',
      },
      badge: { en: '3D Cutaway Earth Core', id: '3D Cutaway Inti Bumi' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 3 • Cambridge Magnetic Fields',
        id: 'Merdeka IPAS Kls 5 Bab 3 • Medan Magnet Bumi',
      },
      diagramId: 'mag-earth-field-3d',
      body: {
        en: 'Surrounding every magnet is an invisible 3D bubble of pulling and pushing force called a MAGNETIC FIELD (Medan Magnet). Sprinkle iron filings on paper over a bar magnet and they snap into graceful looping arcs emerging from the North pole and curving back into the South pole! Even more mind-blowing: deep inside Planet Earth, a swirling ocean of molten LIQUID IRON outer core spins like a giant natural dynamo — turning our entire planet into a colossal magnet with a protective Geomagnetic Field!',
        id: 'Di sekeliling setiap magnet terdapat wilayah gaya 3D tak terlihat bernama MEDAN MAGNET. Jika serbuk besi ditabur di atas kertas di atas magnet batang, serbuk membentuk garis lengkung rapat dari kutub Utara melengkung masuk ke kutub Selatan! Lebih menakjubkan lagi: jauh di dalam perut Bumi, lautan BESI CAIR panas yang berputar di inti luar bertindak seperti dinamo raksasa — mengubah seluruh planet Bumi menjadi magnet kolosal dengan perisai Medan Magnet Bumi!',
      },
      keyPoints: [
        {
          emoji: '🌀',
          label: { en: 'Field Lines: North → South', id: 'Arah Garis Medan: Utara → Selatan' },
          detail: {
            en: 'Outside any magnet, magnetic field lines ALWAYS loop smoothly out of the NORTH pole and curve back into the SOUTH pole — packed tightest right at the poles!',
            id: 'Di luar magnet, garis gaya magnet SELALU keluar dari kutub UTARA melengkung masuk ke kutub SELATAN — paling rapat di kedua ujung kutub!',
          },
        },
        {
          emoji: '🧭',
          label: { en: 'How Every Compass Works', id: 'Cara Kerja Kompas Penjelajah' },
          detail: {
            en: 'A compass needle is a tiny floating magnet! Its red North tip swings automatically to align with Earth’s huge geomagnetic field, pointing reliably toward Geographic North!',
            id: 'Jarum kompas adalah magnet tipis bebas berputar! Ujung merah Utara jarum kompas otomatis sejajar mengikuti medan magnet Bumi menuju Utara Geografis!',
          },
        },
        {
          emoji: '🌌',
          label: { en: 'Solar Shield & Glowing Auroras', id: 'Perisai Angin Matahari & Aurora' },
          detail: {
            en: 'Earth’s geomagnetic field deflects dangerous charged solar wind away from our atmosphere — and near the poles it paints shimmering green & violet Auroras!',
            id: 'Medan magnet Bumi menangkis radiasi angin matahari berbahaya — dan di dekat kutub menciptakan tirai cahaya hijau-ungu Aurora yang memukau!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '“Compasses point North because there is a giant solid steel mountain buried at the North Pole!”',
          id: '“Kompas menunjuk ke Utara karena ada gunung besi raksasa di Kutub Utara!”',
        },
        truth: {
          en: 'No buried iron mountain! Earth’s magnetic field is generated ~3,000 km deep inside Earth by swirling currents of hot liquid iron & nickel in the Outer Core — and fun science twist: Earth’s Geographic North actually behaves like a Magnetic South pole, which is why it ATTRACTS the North tip of every compass needle!',
          id: 'Bukan gunung besi! Medan magnet Bumi lahir dari arus putaran besi-nikel cair panas di Inti Luar Bumi sedalam ~3.000 km — dan fakta uniknya, Kutub Utara Geografis Bumi bersifat seperti kutub Selatan magnet sehingga MENARIK ujung Utara jarum kompas!',
        },
      },
      realWorldExample: {
        en: 'Migrating sea turtles returning to Indonesian beaches (like Derawan & Sukamade) and long-distance birds sense Earth’s invisible magnetic field like a built-in natural GPS!',
        id: 'Penyu laut yang kembali bertelur ke pantai Indonesia (seperti Derawan & Sukamade) serta burung migrasi mampu merasakan medan magnet Bumi bak GPS alami!',
      },
      funFact: {
        en: 'Keep strong magnets and mobile phones away from a hiking compass — a nearby magnet’s local field will overpower Earth’s gentler field and throw your compass off!',
        id: 'Jauhkan magnet kuat dan ponsel dari kompas saat mendaki — medan magnet dekat akan mengalahkan medan Bumi dan membuat jarum kompas menyimpang!',
      },
      quickCheck: {
        question: {
          en: 'What creates Planet Earth’s giant protective magnetic field that guides compasses and blocks solar wind?',
          id: 'Apa yang menghasilkan medan magnet raksasa pelindung Bumi yang memandu kompas dan menangkis angin matahari?',
        },
        options: [
          { en: 'Swirling molten liquid iron currents spinning deep inside Earth’s Outer Core!', id: 'Putaran arus besi cair panas jauh di dalam Inti Luar Bumi!' },
          { en: 'Giant icebergs floating in Antarctica.', id: 'Gunung es raksasa yang mengapung di Antarktika.' },
          { en: 'Ocean tides pushing against sandy beaches.', id: 'Gelombang pasang air laut di pantai.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spinning liquid iron deep in Earth’s outer core acts like a giant planet-sized geodynamo!',
          id: 'Putaran besi cair di inti luar Bumi bekerja seperti dinamo raksasa penghasil medan magnet planet!',
        },
      },
    },

    // =========================================================================
    // LESSON 4 — 3 WAYS TO MAKE A MAGNET + DOMAINS + DEMAGNETIZATION (3D LAB!)
    // =========================================================================
    {
      id: 'm-4',
      title: {
        en: '4. 3 Ways to Make a Magnet — & 3 Ways to Destroy One!',
        id: '4. 3 Cara Membuat Magnet — & 3 Cara Menghilangkan Sifatnya!',
      },
      badge: { en: 'IPAS Kls 5 Wajib!', id: 'Materi Inti Merdeka' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 3 Topik A • Microscopic Domains',
        id: 'Merdeka IPAS Kls 5 Bab 3 Topik A • Magnet Elementer',
      },
      diagramId: 'mag-3ways-3d',
      body: {
        en: 'Inside an ordinary iron nail, millions of microscopic magnetic groups called DOMAINS (Magnet Elementer) point in messy random directions, canceling each other out! Kurikulum Merdeka teaches 3 awesome ways to line those domains up straight so the nail becomes a real magnet: (1) STROKING (Menggosok) in ONE single direction, (2) INDUCTION (Induksi) by holding a strong magnet close, and (3) ELECTROMAGNET by sending DC battery current through a coiled wire! Want to ERASE a magnet? Scramble its domains using extreme HEAT, repeated HAMMERING/DROPPING, or AC electricity!',
        id: 'Di dalam paku besi biasa, jutaan magnet mungil bernama DOMAIN (Magnet Elementer) menghadap acak sehingga saling meniadakan! Kurikulum Merdeka mengajarkan 3 cara menata domain itu agar berbaris searah hingga paku menjadi magnet: (1) MENGGOSOK searah berulang-ulang, (2) INDUKSI (didekatkan ke magnet kuat), dan (3) ELEKTROMAGNET (dialiri arus listrik DC lewat lilitan kabel)! Sebaliknya, sifat magnet bisa HILANG jika domainnya dikacaukan lewat DIBAKAR/PANAS EKSTREM, DIPUKUL/DIJATUHKAN keras, atau dialiri arus AC!',
      },
      keyPoints: [
        {
          emoji: '✋',
          label: { en: '1. Stroking (Menggosok Searah)', id: '1. Menggosok (Harus Searah!)' },
          detail: {
            en: 'Rub one pole of a strong magnet repeatedly in ONE direction (lift & loop back!). The nail tip you leave LAST becomes the OPPOSITE pole of the stroking magnet!',
            id: 'Gosokkan satu kutub magnet berulang dalam SATU ARAH (angkat saat kembali!). Ujung paku yang terakhir ditinggalkan menjadi kutub BERLAWANAN dari kutub penggosok!',
          },
        },
        {
          emoji: '🧲',
          label: { en: '2. Induction (Induksi Tanpa Sentuh)', id: '2. Induksi (Mendekatkan Magnet)' },
          detail: {
            en: 'Hold a permanent magnet close to an iron nail — the nail temporarily turns magnetic and lifts paperclips! Pull the magnet away and soft iron loses its pull.',
            id: 'Dekatkan magnet kuat ke paku besi — paku sementara berubah jadi magnet dan menarik klip! Jika magnet utama dijauhkan, sifat magnet besi lunak ikut hilang.',
          },
        },
        {
          emoji: '🔋',
          label: { en: '3. Electromagnet (Arus Listrik DC)', id: '3. Elektromagnet (Lilitan + Baterai DC)' },
          detail: {
            en: 'Wrap insulated copper wire tightly around an iron nail and connect a DC battery. Instant super-magnet that switches OFF the second you disconnect the wire!',
            id: 'Lilitkan kawat tembaga berisolasi rapat pada paku besi lalu hubungkan baterai DC. Langsung jadi magnet kuat yang otomatis MATI saat baterai dilepas!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Comparing the 3 Ways to Make a Magnet (Kurikulum Merdeka)', id: 'Perbandingan 3 Cara Membuat Magnet (Kurikulum Merdeka)' },
        headers: [
          { en: 'Method', id: 'Cara Membuat' },
          { en: 'How It Works', id: 'Langkah Kunci' },
          { en: 'Pole Rule & Duration', id: 'Aturan Kutub & Ketahanan' },
        ],
        rows: [
          [
            { en: '1. Stroking (Menggosok)', id: '1. Menggosok' },
            { en: 'Stroke magnet ONE WAY 20–30×', id: 'Gosok SEARAH 20–30 kali' },
            { en: 'Last tip = Opposite pole; steel lasts longer than iron!', id: 'Ujung akhir = kutub berlawanan; baja lebih awet!' },
          ],
          [
            { en: '2. Induction (Induksi)', id: '2. Induksi' },
            { en: 'Bring magnet close to iron nail', id: 'Dekatkan magnet kuat ke besi' },
            { en: 'Nearest end = Opposite pole; temporary!', id: 'Ujung terdekat = kutub berlawanan; sementara!' },
          ],
          [
            { en: '3. Electromagnet', id: '3. Elektromagnet' },
            { en: 'Coil copper wire + DC battery', id: 'Lilit kawat tembaga + baterai DC' },
            { en: 'Strength adjustable (coils/cells); instant ON/OFF!', id: 'Kekuatan bisa diatur (lilitan/baterai); bisa ON/OFF!' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“Rubbing a magnet fast BACK-AND-FORTH on an iron nail magnetizes it twice as fast!”',
          id: '“Menggosok magnet maju-mundur bolak-balik pada paku besi bikin paku dua kali lebih cepat jadi magnet!”',
        },
        truth: {
          en: 'BACK-AND-FORTH ruins it! Every forward rub lines the domains up, and every backward rub scrambles them right back into chaos. ALWAYS stroke in ONE single direction, lifting the magnet high on the return loop!',
          id: 'BOLAK-BALIK justru gagal! Gosokan maju menata domain, tapi gosokan mundur langsung mengacaknya lagi. SELALU gosok dalam SATU ARAH saja lalu angkat saat kembali!',
        },
      },
      realWorldExample: {
        en: 'That is why lab teachers remind students: “Never drop or bang classroom magnets on desks!” — hard shocks shake domains out of alignment and weaken them permanently!',
        id: 'Itulah alasan guru IPA selalu mengingatkan: “Jangan menjatuhkan atau membanting magnet lab!” — benturan keras mengacaukan domain dan melemahkan daya tariknya!',
      },
      funFact: {
        en: 'Steel (hard iron alloy) is harder to magnetize than soft iron, yet keeps its magnetism MUCH longer — making steel ideal for permanent bar magnets and compass needles!',
        id: 'Baja lebih sulit dijadikan magnet dibanding besi lunak, tetapi sifat kemagnetannya bertahan JAUH lebih lama — cocok untuk magnet tetap dan jarum kompas!',
      },
      quickCheck: {
        question: {
          en: 'Which action will WEAKEN or DESTROY a bar magnet’s pulling power by scrambling its internal domains?',
          id: 'Tindakan manakah yang akan MELEMAHKAN atau MENGHILANGKAN sifat magnet karena mengacaukan domain elementernya?',
        },
        options: [
          { en: 'Heating it red-hot over a flame or hammering it repeatedly!', id: 'Membakarnya hingga sangat panas atau memukulnya keras berulang-ulang!' },
          { en: 'Stroking it gently in one direction with another magnet.', id: 'Menggosoknya lembut searah dengan magnet lain.' },
          { en: 'Storing it neatly inside a cardboard box at room temperature.', id: 'Menyimpannya rapi di dalam kotak kardus bersuhu ruang.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Extreme heat, heavy impacts/dropping, and alternating current (AC) are the 3 ways to demagnetize a magnet!',
          id: 'Panas ekstrem (dibakar), benturan keras (dipukul/dijatuhkan), dan arus bolak-balik (AC) adalah 3 cara menghilangkan sifat magnet!',
        },
      },
    },

    // =========================================================================
    // LESSON 5 — ELECTROMAGNETS, SCRAPYARD CRANES & MAGLEV TRAINS (3D CUTAWAY!)
    // =========================================================================
    {
      id: 'm-5',
      title: {
        en: '5. Electromagnets, Scrapyard Cranes & Floating Maglev Trains!',
        id: '5. Elektromagnet, Derek Besi Tua & Kereta Melayang Maglev!',
      },
      badge: { en: '3D Cutaway Tech', id: '3D Cutaway Teknologi' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 3 Topik B–C • Modern Engineering',
        id: 'Merdeka IPAS Kls 5 Bab 3 Topik B–C • Teknologi Modern',
      },
      diagramId: 'mag-electromagnet-3d',
      body: {
        en: 'In 1820, Danish physicist Hans Christian Ørsted discovered a world-changing secret: electric current flowing through a wire creates a magnetic field! By winding hundreds of insulated copper coils around a soft-iron core, engineers build ELECTROMAGNETS whose magnetism turns ON and OFF with the flick of a switch! Unlike permanent magnets that stay stuck forever, electromagnets power scrapyard cranes lifting 5-ton steel cars, school electric bells, loudspeakers, hospital MRI scanners, electric motors in fans & EVs, and bullet-fast MAGLEV trains!',
        id: 'Pada tahun 1820, fisikawan Hans Christian Ørsted menemukan rahasia pengubah dunia: arus listrik yang mengalir di kawat menghasilkan medan magnet! Dengan melilitkan ratusan kumparan tembaga pada inti besi lunak, insinyur menciptakan ELEKTROMAGNET yang daya tariknya bisa DINYALAKAN dan DIMATIKAN lewat sakelar! Elektromagnet menggerakkan derek besi tua pengangkat mobil 5 ton, bel listrik sekolah, speaker, mesin MRI rumah sakit, motor kipas angin/mobil listrik, hingga kereta cepat MAGLEV!',
      },
      keyPoints: [
        {
          emoji: '🏗️',
          label: { en: 'Instant ON/OFF Superpower', id: 'Keunggulan Sakelar ON/OFF Seketika' },
          detail: {
            en: 'Switch ON → lifts massive steel beams cleanly! Swing over the recycling crusher → switch OFF → magnetism vanishes instantly and the steel drops safely!',
            id: 'Sakelar ON → mengangkat baja raksasa dengan kuat! Geser ke bak daur ulang → sakelar OFF → gaya magnet hilang seketika sehingga baja jatuh tepat sasaran!',
          },
        },
        {
          emoji: '🚄',
          label: { en: 'Maglev Trains (Magnetic Levitation)', id: 'Kereta Maglev (Melayang Tanpa Roda!)' },
          detail: {
            en: 'Super-strong electromagnets on the train and track REPEL each other so the entire train floats ~10 cm above the rail — eliminating wheel friction to zoom past 500 km/h!',
            id: 'Elektromagnet super kuat di kereta dan rel saling TOLAK-MENOLAK sehingga kereta melayang ~10 cm di atas rel — nol gesekan roda hingga melesat >500 km/jam!',
          },
        },
        {
          emoji: '🔊',
          label: { en: 'Speakers, Electric Bells & Motors', id: 'Speaker, Bel Listrik & Motor Kipas' },
          detail: {
            en: 'Inside every loudspeaker and fan motor, a pulsing electromagnet pushes and pulls against a permanent magnet to create crisp sound waves or smooth spinning motion!',
            id: 'Di dalam speaker dan motor kipas angin, elektromagnet berdenyut mendorong-tarik magnet tetap untuk menghasilkan getaran suara jernih atau putaran baling-baling!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '“Scrapyard cranes use giant permanent magnets so they never have to pay for electricity!”',
          id: '“Derek besi tua memakai magnet permanen raksasa supaya hemat listrik!”',
        },
        truth: {
          en: 'Think about it: if a crane used a permanent magnet strong enough to lift a 2-ton car, how would workers EVER peel the car off again?! Electromagnets let operators drop heavy steel cleanly just by cutting electric current!',
          id: 'Bayangkan: jika derek memakai magnet permanen yang mampu mengangkat mobil 2 ton, bagaimana pekerja bisa melepaskannya lagi?! Elektromagnet memudahkan pelepasan cukup dengan memutus sakelar listrik!',
        },
      },
      realWorldExample: {
        en: 'Even right now, tiny spinning electromagnets inside your home blender, washing machine, desk fan, and phone vibration motor are turning electrical energy into kinetic motion!',
        id: 'Saat ini juga, elektromagnet mungil berputar di dalam blender, mesin cuci, kipas angin, hingga motor getar ponsel mengubah energi listrik menjadi energi gerak!',
      },
      funFact: {
        en: 'Japan’s L0 Series superconducting Maglev train hit a world-record speed of 603 km/h — faster than a small airplane, floating quietly on pure magnetic repulsion!',
        id: 'Kereta Maglev superkonduktor L0 Series di Jepang mencetak rekor kecepatan dunia 603 km/jam — melayang sunyi hanya dengan gaya tolak magnet!',
      },
      quickCheck: {
        question: {
          en: 'Why can a Maglev train reach speeds above 500 km/h much more smoothly than an ordinary wheeled train?',
          id: 'Mengapa kereta Maglev dapat melaju di atas 500 km/jam jauh lebih mulus dibanding kereta beroda biasa?',
        },
        options: [
          { en: 'Repelling electromagnets levitate the train off the track, eliminating wheel-rail friction!', id: 'Gaya tolak elektromagnet membuat kereta melayang di atas rel sehingga menghilangkan gesekan roda!' },
          { en: 'Its steel wheels are coated in sticky rubber glue.', id: 'Roda bajanya dilapisi lem karet lengket.' },
          { en: 'Gravity does not exist on train tracks.', id: 'Gravitasi tidak berlaku di atas rel kereta.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Floating cleanly above the guideway removes rolling friction completely — leaving only gentle air resistance!',
          id: 'Melayang di atas rel menghilangkan gaya gesek roda sepenuhnya — hanya menyisakan hambatan udara kecil!',
        },
      },
    },

    // =========================================================================
    // LESSON 6 — PASSING THROUGH BARRIERS & DISTANCE DECAY
    // =========================================================================
    {
      id: 'm-6',
      title: {
        en: '6. Non-Contact Power: Passing Through Barriers & Distance!',
        id: '6. Gaya Tak Sentuh: Menembus Benda Non-Magnetik & Pengaruh Jarak!',
      },
      badge: { en: 'Force Through Matter', id: 'Menembus Penghalang' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 3 • Cambridge 3Pf.03–04',
        id: 'Merdeka IPAS Kls 5 Bab 3 • Cambridge 3Pf.03–04',
      },
      body: {
        en: 'Because magnetism is a NON-CONTACT FORCE (Gaya Tak Sentuh), invisible magnetic field lines pass effortlessly straight through thin non-magnetic barriers like paper, plastic, cardboard, glass, wood, and clear water! That is why a fridge magnet holds your art drawing onto the steel fridge door right through thick paper! However, magnetic force weakens rapidly with DISTANCE (and thick barrier layers) — double the gap and the magnetic pull drops dramatically!',
        id: 'Karena gaya magnet adalah GAYA TAK SENTUH, garis medan magnet tak terlihat mampu menembus penghalang non-magnetik tipis seperti kertas, plastik, kardus, kaca, kayu tipis, dan air! Itulah mengapa magnet kulkas bisa menempelkan gambarmu ke pintu baja kulkas menembus kertas! Namun kekuatan tarikan magnet cepat MELEMAH seiring bertambahnya JARAK (atau ketebalan penghalang) — makin jauh jaraknya, makin kecil gaya tariknya!',
      },
      keyPoints: [
        {
          emoji: '🪟',
          label: { en: 'Aquarium Glass-Cleaner Trick', id: 'Trik Pembersih Kaca Akuarium' },
          detail: {
            en: 'Aquarium hobbyists wipe green algae inside glass tanks WITHOUT getting hands wet — an outside magnet drags a sponge-wrapped inside magnet straight through thick glass & water!',
            id: 'Pecinta ikan hias membersihkan lumut di dalam akuarium TANPA membasahi tangan — magnet luar menggerakkan spons bermagnet di dalam menembus kaca dan air!',
          },
        },
        {
          emoji: '📏',
          label: { en: 'Distance Weakens Magnetic Pull', id: 'Jarak Memperlemah Gaya Tarik' },
          detail: {
            en: 'Add 1 sheet of paper: paperclip clings tightly! Stack 40 sheets of thick cardboard: the gap grows too wide and the paperclip drops!',
            id: 'Dialasi 1 lembar kertas: klip tetap menempel kuat! Dialasi tumpukan 40 lembar kardus tebal: jarak terlalu jauh sehingga klip terjatuh!',
          },
        },
        {
          emoji: '🛡️',
          label: { en: 'Magnetic Shielding (Iron Barrier!)', id: 'Perisai Medan (Penghalang Besi!)' },
          detail: {
            en: 'Fun advanced fact: while paper and glass let magnetic fields pass right through, a thick IRON plate redirects field lines inside itself — acting like a magnetic shield!',
            id: 'Fakta canggih: meski kertas dan kaca ditembus magnet, lempeng BESI tebal justru membelokkan garis medan ke dalamnya — berfungsi sebagai perisai magnet!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Can Magnetic Force Pass Through This Barrier?', id: 'Apakah Gaya Magnet Mampu Menembus Penghalang Ini?' },
        headers: [
          { en: 'Barrier Material & Thickness', id: 'Bahan & Ketebalan Penghalang' },
          { en: 'Passes Through?', id: 'Tembus Magnet?' },
          { en: 'What Happens to Pull Strength?', id: 'Kondisi Gaya Tarik' },
        ],
        rows: [
          [
            { en: '📄 1–5 sheets of paper or plastic card', id: '📄 1–5 lembar kertas / kartu plastik' },
            { en: '✅ Easily YES!', id: '✅ Mudah Tembus!' },
            { en: 'Very strong pull — clips slide smoothly!', id: 'Tarikan sangat kuat — klip ikut meluncur!' },
          ],
          [
            { en: '🪟 Glass aquarium wall + clear water', id: '🪟 Kaca akuarium + air jernih' },
            { en: '✅ YES!', id: '✅ Tembus!' },
            { en: 'Strong with neodymium / horseshoe magnets!', id: 'Kuat dengan magnet ladam / neodymium!' },
          ],
          [
            { en: '🪵 Thick 5 cm wooden table top', id: '🪵 Papan meja kayu tebal 5 cm' },
            { en: '⚠️ Too far (Very weak)', id: '⚠️ Terlalu jauh (Sangat lemah)' },
            { en: 'Distance weakens ordinary bar magnets too much!', id: 'Jarak terlalu lebar melemahkan magnet biasa!' },
          ],
          [
            { en: '🛡️ Thick Iron / Steel Sheet', id: '🛡️ Pelat Besi / Baja Tebal' },
            { en: '❌ Redirects / Shields field!', id: '❌ Membelokkan / Menahan Medan!' },
            { en: 'Ferromagnetic plate traps & bends field lines!', id: 'Pelat feromagnetik menyerap garis medan!' },
          ],
        ],
      },
      realWorldExample: {
        en: 'Lost a steel key inside a glass jar of water? Slide a bar magnet up the OUTSIDE glass wall to rescue the key completely dry!',
        id: 'Kunci baja jatuh ke dalam toples kaca berisi air? Geser magnet kuat di sisi LUAR kaca untuk mengangkat kunci tanpa membasahi tangan!',
      },
      funFact: {
        en: 'Even inside a vacuum in outer space — where sound CANNOT travel — invisible magnetic fields still work at 100% power!',
        id: 'Bahkan di ruang hampa luar angkasa — tempat bunyi TIDAK bisa merambat — medan magnet tetap bekerja 100% penuh!',
      },
      quickCheck: {
        question: {
          en: 'Budi stacks notebooks between a bar magnet and a steel paperclip. After stacking 3 thick books, the clip drops. Why?',
          id: 'Budi menumpuk buku tulis di antara magnet dan klip kertas baja. Setelah 3 buku tebal ditumpuk, klip terjatuh. Mengapa?',
        },
        options: [
          { en: 'Magnetic force weakens rapidly as the distance/thickness increases!', id: 'Gaya magnet melemah drastis seiring bertambahnya jarak/ketebalan penghalang!' },
          { en: 'Paper suddenly turned into a magnetic metal.', id: 'Kertas tiba-tiba berubah menjadi logam magnetik.' },
          { en: 'The magnet ran out of batteries.', id: 'Baterai magnet batang habis.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Magnetism passes through paper, yet field strength fades quickly as distance grows!',
          id: 'Medan magnet menembus kertas, tetapi kekuatannya cepat berkurang saat jarak makin jauh!',
        },
      },
    },

    // =========================================================================
    // LESSON 7 — CAMBRIDGE FAIR TEST: ELECTROMAGNET COILS & STRENGTH
    // =========================================================================
    {
      id: 'm-7',
      title: {
        en: '7. Cambridge Fair Test: Making an Electromagnet Stronger!',
        id: '7. Uji Adil Cambridge: Cara Memperkuat Elektromagnet!',
      },
      badge: { en: 'Cambridge Enquiry', id: 'Investigasi Ilmiah' },
      standardTag: {
        en: 'Cambridge TWSa.01–04 • Fair Test Variables',
        id: 'Cambridge TWSa.01–04 • Variabel Uji Adil',
      },
      body: {
        en: 'How do real engineers test whether wrapping MORE copper wire turns makes a homemade electromagnet stronger? By running a strict CAMBRIDGE FAIR TEST! You change ONLY ONE Independent Variable (number of wire coils: 10 vs. 20 vs. 40 turns), MEASURE one Dependent Variable (number of identical steel paperclips lifted!), and KEEP ALL OTHER VARIABLES IDENTICAL (same 1.5V AA cell, same soft-iron nail, same copper wire thickness, and repeat 3 trials!).',
        id: 'Bagaimana insinyur membuktikan apakah menambah JUMLAH LILITAN kawat tembaga membuat elektromagnet makin kuat? Dengan UJI ADIL CAMBRIDGE! Kamu mengubah HANYA SATU Variabel Bebas (jumlah lilitan: 10 vs. 20 vs. 40 lilitan), MENGUKUR Variabel Terikat (jumlah klip kertas baja identik yang terangkat!), dan MENJAGA SEMUA VARIABEL KONTROL SAMA (baterai AA 1,5V yang sama, paku besi sama, ketebalan kawat sama, diulang 3 kali!).',
      },
      keyPoints: [
        {
          emoji: '🎛️',
          label: { en: 'Change (Independent Variable)', id: 'Ubah (Variabel Bebas)' },
          detail: {
            en: 'Number of tight copper wire coils wrapped around the iron nail: 10 turns → 20 turns → 40 turns!',
            id: 'Jumlah lilitan rapat kawat tembaga pada paku besi: 10 lilitan → 20 lilitan → 40 lilitan!',
          },
        },
        {
          emoji: '📎',
          label: { en: 'Measure (Dependent Variable)', id: 'Ukur (Variabel Terikat)' },
          detail: {
            en: 'Total number of identical steel paperclips lifted cleanly by the nail tip (average of 3 repeat trials!).',
            id: 'Jumlah total klip kertas baja identik yang berhasil diangkat ujung paku (rata-rata dari 3 kali pengulangan!).',
          },
        },
        {
          emoji: '🔒',
          label: { en: 'Keep Same (Control Variables)', id: 'Jaga Sama (Variabel Kontrol)' },
          detail: {
            en: 'Same fresh 1.5V battery (NEVER change coils AND add a 2nd battery at the same time!), same iron nail core, and identical steel paperclips!',
            id: 'Baterai 1,5V yang sama (JANGAN menambah lilitan SEKALIGUS menambah baterai dalam satu uji!), paku besi sama, dan klip identik!',
          },
        },
      ],
      miniActivity: {
        title: { en: 'Try It Now in Our Virtual Lab: Electromagnet Fair Test!', id: 'Coba Sekarang di Virtual Lab: Uji Adil Elektromagnet!' },
        materials: { en: 'Open Tab 3 (Virtual Lab) → ⚡ 3. Electromagnet Fair Test Studio', id: 'Buka Tab 3 (Virtual Lab) → ⚡ 3. Studio Uji Adil Elektromagnet' },
        steps: [
          { en: 'Keep Batteries locked at 1 × 1.5V and Core set to Soft Iron Nail.', id: 'Kunci Baterai di 1 × 1,5V dan Inti pada Paku Besi Lunak.' },
          { en: 'Switch Power ON and record clips lifted at 10 turns, then 20 turns, then 40 turns!', id: 'Nyalakan Sakelar ON lalu catat jumlah klip terangkat pada 10, 20, lalu 40 lilitan!' },
          { en: 'Now swap the Core to Plastic Straw — watch the lifted clips drop straight to ZERO even with 40 coils!', id: 'Sekarang ganti Inti menjadi Sedotan Plastik — amati jumlah klip langsung turun ke NOL meski lilitannya 40!' },
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“To test whether more coils help, I will wrap 40 coils AND use 2 batteries, and compare it against 10 coils with 1 battery!”',
          id: '“Untuk menguji pengaruh banyak lilitan, aku pakai 40 lilitan + 2 baterai lalu dibandingkan dengan 10 lilitan + 1 baterai!”',
        },
        truth: {
          en: 'UNFAIR TEST! Because you changed TWO things at once (coils AND batteries), you cannot tell which one caused the extra pulling force. Change ONLY ONE variable at a time!',
          id: 'UJI TIDAK ADIL! Karena kamu mengubah DUA hal sekaligus (lilitan DAN jumlah baterai), kamu tak tahu mana yang benar-benar memperkuat magnet. Ubah SATU variabel saja!',
        },
      },
      realWorldExample: {
        en: 'Safety tip when building a real nail electromagnet in class: disconnect the battery every 20 seconds so the copper wire does not overheat and drain the AA cell!',
        id: 'Tips aman praktik elektromagnet nyata di kelas: lepas kabel baterai tiap 20 detik agar kawat tidak kepanasan dan baterai AA tidak cepat habis!',
      },
      funFact: {
        en: 'Putting a ferromagnetic soft-iron nail inside the wire coil boosts the electromagnet’s strength by MORE than 100× compared to an empty air or plastic core!',
        id: 'Memasukkan inti paku besi lunak ke dalam lilitan kawat mampu mendongkrak kekuatan elektromagnet hingga LEBIH DARI 100× dibanding inti plastik/udara kosong!',
      },
      quickCheck: {
        question: {
          en: 'Rafi tests if adding MORE wire coils strengthens an electromagnet. Which factor MUST he keep the SAME in every trial?',
          id: 'Rafi menguji apakah menambah jumlah lilitan kawat memperkuat elektromagnet. Faktor apa yang WAJIB dijaga SAMA di setiap percobaan?',
        },
        options: [
          { en: 'Same battery voltage, same iron nail core, and identical steel paperclips!', id: 'Tegangan baterai sama, paku besi inti sama, dan klip kertas baja identik!' },
          { en: 'Keep the number of coils the same and change the batteries instead.', id: 'Menjaga jumlah lilitan tetap sama lalu mengganti baterai.' },
          { en: 'Use plastic paperclips for trial 2.', id: 'Menggunakan klip plastik pada percobaan ke-2.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Keeping battery, iron core, and paperclips constant ensures ONLY coil count affects the results — a true Cambridge Fair Test!',
          id: 'Menjaga baterai, inti besi, dan klip tetap sama memastikan HANYA jumlah lilitan yang memengaruhi hasil — Uji Adil Cambridge sejati!',
        },
      },
    },
  ],
  videos: [
    {
      id: 'vid-mag-scishow',
      youtubeId: 's236Q1nuWXg',
      title: {
        en: 'Fun with Magnets! — Poles, Fields & Everyday Magic',
        id: 'Serunya Bermain Magnet! — Kutub, Medan & Benda Magnetik',
      },
      channel: 'SciShow Kids',
      duration: '4 min',
      summary: {
        en: 'Jessi and Squeaks explore why magnets pull some objects and ignore others, how poles attract or repel, and how compasses work!',
        id: 'Jessi dan Squeaks mengeksplorasi mengapa magnet menarik sebagian benda dan mengabaikan lainnya, aturan tarik-tolak kutub, serta cara kerja kompas!',
      },
      watchQuestions: [
        { en: 'Why does a magnet stick to a steel spoon but NOT a wooden spoon or plastic toy?', id: 'Mengapa magnet menempel pada sendok baja tapi TIDAK pada sendok kayu atau plastik?' },
        { en: 'What happens when two North poles face each other?', id: 'Apa yang terjadi saat dua kutub Utara saling berhadapan?' },
        { en: 'How can you make a paperclip float or slide across a desk without touching it?', id: 'Bagaimana caramu menggerakkan klip kertas di atas meja tanpa menyentuhnya?' },
      ],
    },
    {
      id: 'vid-mag-learnbright',
      youtubeId: '7HHs98PBgk0',
      title: {
        en: 'Magnets for Kids — What is a Magnet & How Does It Work?',
        id: 'Magnet untuk Anak — Apa Itu Magnet & Bagaimana Cara Kerjanya?',
      },
      channel: 'LearnBright',
      duration: '6 min',
      summary: {
        en: 'A clear upper-primary explanation of magnetic domains, Earth as a giant magnet, permanent vs. temporary magnets, and electromagnets!',
        id: 'Penjelasan jelas tingkat SD atas mengenai domain magnet, Bumi sebagai magnet raksasa, magnet permanen vs. sementara, dan elektromagnet!',
      },
      watchQuestions: [
        { en: 'Which metals are magnetic, and which metals are non-magnetic?', id: 'Logam mana yang magnetik, dan logam mana yang non-magnetik?' },
        { en: 'Where is a magnet’s pulling force the strongest?', id: 'Di bagian mana gaya tarik magnet paling kuat?' },
        { en: 'How does an electromagnet crane drop heavy scrap metal on command?', id: 'Bagaimana derek elektromagnet melepaskan besi tua berat sesuai perintah?' },
      ],
    },
  ],
  fairTest: {
    investigationTitle: {
      en: 'Cambridge Fair Test: How Wire Coils Affect Electromagnet Strength',
      id: 'Uji Adil Cambridge: Pengaruh Jumlah Lilitan Kawat terhadap Kekuatan Elektromagnet',
    },
    question: {
      en: 'How does increasing the number of insulated copper wire coils (10, 20, 40 turns) affect how many steel paperclips an electromagnet can lift?',
      id: 'Bagaimana penambahan jumlah lilitan kawat tembaga (10, 20, 40 lilitan) memengaruhi banyaknya klip baja yang terangkat elektromagnet?',
    },
    changeVar: {
      en: 'Number of tight copper wire coils wrapped around the iron nail (10, 20, and 40 turns)',
      id: 'Jumlah lilitan kawat tembaga rapat pada paku besi (10, 20, dan 40 lilitan)',
    },
    measureVar: {
      en: 'Maximum number of identical steel paperclips lifted cleanly (average of 3 repeat trials)',
      id: 'Jumlah maksimal klip kertas baja identik yang terangkat utuh (rata-rata dari 3 kali ulangan)',
    },
    keepSameVars: [
      { en: 'Same fresh 1.5V AA battery cell (do NOT add extra batteries during the coil test!)', id: 'Baterai AA 1,5V yang sama (JANGAN menambah baterai saat menguji jumlah lilitan!)' },
      { en: 'Same soft-iron nail core and identical insulated copper wire gauge', id: 'Paku besi lunak inti yang sama dan ukuran kawat tembaga yang sama' },
      { en: 'Identical size and brand of steel paperclips, tested from the same nail tip', id: 'Ukuran & jenis klip baja identik, diuji dari ujung paku yang sama' },
    ],
    predictionPrompt: {
      en: 'I predict 40 coils will lift the most steel paperclips because every extra loop of electric current adds to the total magnetic field inside the iron nail!',
      id: 'Aku memprediksi 40 lilitan mengangkat klip baja terbanyak karena setiap tambahan lilitan arus listrik memperkuat medan magnet inti besi!',
    },
    conclusion: {
      en: 'More wire coils = stronger magnetic field = more steel paperclips lifted! Swapping out the iron nail for plastic drops strength to zero, proving a ferromagnetic core is essential.',
      id: 'Semakin banyak lilitan kawat = medan magnet makin kuat = klip baja terangkat makin banyak! Mengganti inti besi dengan plastik menurunkan daya tarik ke nol.',
    },
  },
  vocab: [
    { termEn: 'Magnetic Pole', termId: 'Kutub Magnet', pronunciation: '/pəʊl/', definition: { en: 'The North or South ends of a magnet where magnetic force is strongest.', id: 'Ujung Utara dan Selatan magnet tempat gaya tarik-tolak paling kuat.' }, example: { en: 'Paperclips cluster most heavily at both poles of a bar magnet.', id: 'Klip kertas paling banyak menempel di kedua ujung kutub magnet.' }, emoji: '🧲' },
    { termEn: 'Attract', termId: 'Tarik-Menarik', pronunciation: '/əˈtrækt/', definition: { en: 'To pull together — opposite poles (N & S) always attract.', id: 'Saling menarik mendekat — kutub berbeda (U & S) selalu tarik-menarik.' }, example: { en: 'North and South poles snap together tightly.', id: 'Kutub Utara dan Selatan langsung menempel erat.' }, emoji: '🤝' },
    { termEn: 'Repel', termId: 'Tolak-Menolak', pronunciation: '/rɪˈpel/', definition: { en: 'To push apart — like poles (N–N or S–S) always repel.', id: 'Saling mendorong menjauh — kutub senama (U–U atau S–S) selalu tolak-menolak.' }, example: { en: 'Repulsion lifts Maglev trains cleanly off the track.', id: 'Gaya tolak-menolak mengangkat kereta Maglev melayang di atas rel.' }, emoji: '↔️' },
    { termEn: 'Magnetic Field', termId: 'Medan Magnet', pronunciation: '/mæɡˈnet.ɪk fiːld/', definition: { en: 'Invisible 3D region around a magnet where magnetic forces act (loops N → S).', id: 'Wilayah 3D tak terlihat di sekitar magnet tempat gaya magnet bekerja (U → S).' }, example: { en: 'Iron filings on paper reveal curved magnetic field lines.', id: 'Serbuk besi di atas kertas menampakkan garis lengkung medan magnet.' }, emoji: '🌀' },
    { termEn: 'Magnetic Domains', termId: 'Domain / Magnet Elementer', pronunciation: '/dəʊˈmeɪnz/', definition: { en: 'Microscopic magnetic groups inside iron/steel that align neatly when magnetized.', id: 'Kelompok magnet mikroskopis di dalam besi/baja yang berbaris searah saat jadi magnet.' }, example: { en: 'Stroking one way lines up every magnetic domain straight.', id: 'Menggosok searah menata seluruh magnet elementer berbaris rapi.' }, emoji: '🔬' },
    { termEn: 'Ferromagnetic', termId: 'Feromagnetik', pronunciation: '/ˌfer.əʊ.mæɡˈnet.ɪk/', definition: { en: 'Materials strongly attracted by magnets: Iron, Steel, Nickel, Cobalt.', id: 'Bahan yang ditarik kuat oleh magnet: Besi, Baja, Nikel, dan Kobalt.' }, example: { en: 'Steel scissors and iron nails are ferromagnetic.', id: 'Gunting baja dan paku besi bersifat feromagnetik.' }, emoji: '🔩' },
    { termEn: 'Non-Magnetic Metal', termId: 'Logam Non-Magnetik', pronunciation: '/nɒn mæɡˈnet.ɪk/', definition: { en: 'Real metals NOT attracted by magnets: Aluminum, Copper, Gold, Silver.', id: 'Logam asli yang TIDAK ditarik magnet: Aluminium, Tembaga, Emas, Perak.' }, example: { en: 'Copper wire conducts electricity yet is non-magnetic.', id: 'Kawat tembaga menghantarkan listrik namun non-magnetik.' }, emoji: '🥫' },
    { termEn: 'Geomagnetic Field', termId: 'Medan Magnet Bumi', pronunciation: '/ˌdʒiː.əʊ.mæɡˈnet.ɪk/', definition: { en: 'Giant magnetic shield generated by Earth’s spinning liquid iron outer core.', id: 'Perisai medan magnet raksasa yang dihasilkan putaran inti besi cair Bumi.' }, example: { en: 'Earth’s geomagnetic field shields us from solar wind.', id: 'Medan magnet Bumi melindungi kita dari angin matahari.' }, emoji: '🌍' },
    { termEn: 'Compass', termId: 'Kompas', pronunciation: '/ˈkʌm.pəs/', definition: { en: 'Navigation instrument whose magnetized needle aligns North–South with Earth.', id: 'Alat navigasi berjarum magnet yang selalu mengarah Utara–Selatan mengikuti Bumi.' }, example: { en: 'Sailors and hikers rely on a compass when maps have no GPS.', id: 'Pelaut dan pendaki mengandalkan kompas saat tak ada sinyal GPS.' }, emoji: '🧭' },
    { termEn: 'Stroking (Gosok)', termId: 'Cara Menggosok', pronunciation: '/ˈstrəʊ.kɪŋ/', definition: { en: 'Making a magnet by rubbing a permanent magnet repeatedly in ONE direction.', id: 'Membuat magnet dengan menggosokkan magnet tetap SEARAH berulang-ulang.' }, example: { en: 'Always stroke the nail in one direction, never back and forth.', id: 'Selalu gosok paku satu arah, jangan bolak-balik.' }, emoji: '✋' },
    { termEn: 'Magnetic Induction', termId: 'Induksi Magnet', pronunciation: '/ɪnˈdʌk.ʃən/', definition: { en: 'Temporarily magnetizing iron simply by holding a strong magnet close by.', id: 'Menjadikan besi magnet sementara dengan mendekatkannya pada magnet kuat.' }, example: { en: 'Through induction, one steel paperclip can hold another paperclip.', id: 'Lewat induksi, satu klip baja bisa menarik klip lainnya.' }, emoji: '⚡' },
    { termEn: 'Electromagnet', termId: 'Elektromagnet', pronunciation: '/ɪˌlek.trəʊˈmæɡ.nət/', definition: { en: 'Temporary switchable magnet made by coiling DC electric current around soft iron.', id: 'Magnet sementara berkekuatan besar dari lilitan arus listrik DC pada inti besi.' }, example: { en: 'Scrapyard cranes turn electromagnets ON to lift cars and OFF to drop them.', id: 'Derek besi tua menyalakan elektromagnet untuk angkat baja dan mematikannya untuk melepas.' }, emoji: '🏗️' },
    { termEn: 'Demagnetization', termId: 'Penghilangan Sifat Magnet', pronunciation: '/ˌdiː.mæɡ.nə.taɪˈzeɪ.ʃən/', definition: { en: 'Losing magnetism when domains scramble from extreme heat, hammering, or AC current.', id: 'Hilangnya kemagnetan saat domain acak akibat dibakar, dipukul keras, atau arus AC.' }, example: { en: 'Dropping a bar magnet onto concrete causes demagnetization.', id: 'Menjatuhkan magnet batang ke lantai beton melemahkan sifat magnetnya.' }, emoji: '🔨' },
    { termEn: 'Maglev Levitation', termId: 'Levitasi Maglev', pronunciation: '/ˈmæɡ.lev/', definition: { en: 'Floating a high-speed train above tracks using strong repelling electromagnets.', id: 'Melayangkan kereta super cepat di atas rel dengan gaya tolak elektromagnet.' }, example: { en: 'Maglev trains glide above 500 km/h with zero wheel friction.', id: 'Kereta Maglev melaju di atas 500 km/jam tanpa gesekan roda.' }, emoji: '🚄' },
  ],
  quiz: [
    {
      id: 'q-m-1', chapterId: 'magnets-magnetism', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which shiny metal is NOT attracted to a magnet?', id: 'Logam mengilap manakah yang TIDAK ditarik oleh magnet?' },
      options: [
        { en: 'Iron nail (Paku besi)', id: 'Paku besi (Iron)' },
        { en: 'Steel paperclip (Klip baja)', id: 'Klip kertas baja (Steel)' },
        { en: 'Aluminum soda can (Kaleng aluminium)', id: 'Kaleng minuman aluminium (Aluminum)' },
        { en: 'Nickel coin (Koin nikel)', id: 'Koin nikel (Nickel)' },
      ],
      correctIndex: 2,
      explanation: { en: 'Aluminum, copper, gold, and silver are metals, yet they are NON-MAGNETIC!', id: 'Aluminium, tembaga, emas, dan perak memang logam, tetapi bersifat NON-MAGNETIK!' },
    },
    {
      id: 'q-m-2', chapterId: 'magnets-magnetism', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Where on a bar magnet is the magnetic pulling force STRONGEST?', id: 'Di bagian manakah pada magnet batang gaya tariknya PALING KUAT?' },
      options: [
        { en: 'At both ends (the North and South poles).', id: 'Di kedua ujungnya (kutub Utara dan Selatan).' },
        { en: 'Right in the very middle.', id: 'Tepat di bagian tengahnya.' },
        { en: 'Only on the top painted surface.', id: 'Hanya di bagian cat atasnya.' },
        { en: 'Equally weak everywhere.', id: 'Sama lemahnya di semua bagian.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Magnetic field lines are packed densest at the North and South poles!', id: 'Garis gaya magnet paling rapat berkumpul di kutub Utara dan Selatan!' },
    },
    {
      id: 'q-m-3', chapterId: 'magnets-magnetism', type: 'application', difficulty: 'Scientist',
      question: { en: 'Two ring magnets are stacked on a wooden pencil and the top ring FLOATS in mid-air! Why?', id: 'Dua magnet cincin dimasukkan ke pensil kayu dan cincin atas MELAYANG di udara! Mengapa?' },
      options: [
        { en: 'Their facing poles are the SAME (like poles repel!).', id: 'Kutub yang berhadapan SENAMA (kutub senama tolak-menolak!).' },
        { en: 'Their facing poles are opposite (N faces S).', id: 'Kutub yang berhadapan berbeda (U bertemu S).' },
        { en: 'Gravity turned off around wooden pencils.', id: 'Gravitasi hilang di sekitar pensil kayu.' },
        { en: 'Wood pushes magnets upward.', id: 'Kayu mendorong magnet ke atas.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Like poles (N–N or S–S) push apart strongly enough to balance downward gravity!', id: 'Kutub senama (U–U atau S–S) saling menolak cukup kuat untuk menyeimbangkan gravitasi!' },
    },
    {
      id: 'q-m-4', chapterId: 'magnets-magnetism', type: 'concept', difficulty: 'Scientist',
      question: { en: 'When making a magnet by STROKING (menggosok) an iron nail with a permanent magnet, how must you stroke it?', id: 'Saat membuat magnet dengan cara MENGGOSOK paku besi memakai magnet tetap, bagaimana caranya?' },
      options: [
        { en: 'Repeatedly in ONE single direction only (lifting on the return loop).', id: 'Berulang-ulang dalam SATU arah saja (diangkat saat kembali).' },
        { en: 'Back and forth as fast as possible.', id: 'Bolak-balik secepat mungkin.' },
        { en: 'Tap it once lightly for 1 second.', id: 'Disentuh sekali pelan selama 1 detik.' },
        { en: 'Soak it in cold saltwater.', id: 'Direndam dalam air garam dingin.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Stroking in ONE direction aligns microscopic magnetic domains neatly in rows!', id: 'Menggosok SEARAH menata domain magnet elementer di dalam besi agar berbaris lurus!' },
    },
    {
      id: 'q-m-5', chapterId: 'magnets-magnetism', type: 'application', difficulty: 'Scientist',
      question: { en: 'Why is an ELECTROMAGNET much better than a permanent magnet for lifting scrap cars in a recycling yard?', id: 'Mengapa ELEKTROMAGNET jauh lebih cocok daripada magnet permanen untuk mengangkat mobil besi tua?' },
      options: [
        { en: 'Operators can switch electricity ON to lift steel and OFF to drop it cleanly!', id: 'Operator bisa menyalakan listrik (ON) untuk mengangkat baja dan mematikannya (OFF) untuk melepaskan!' },
        { en: 'Electromagnets attract plastic bumpers and glass windows too.', id: 'Elektromagnet bisa menarik bemper plastik dan kaca juga.' },
        { en: 'Electromagnets never need a power source.', id: 'Elektromagnet tidak pernah butuh daya listrik.' },
        { en: 'Permanent magnets do not attract steel.', id: 'Magnet permanen tidak bisa menarik baja.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Instant ON/OFF switching is the superpower of every soft-iron electromagnet!', id: 'Kemampuan dinyalakan dan dimatikan seketika adalah keunggulan utama elektromagnet!' },
    },
    {
      id: 'q-m-6', chapterId: 'magnets-magnetism', type: 'cambridge-enquiry', difficulty: 'Scientist',
      question: { en: 'Farah moves a bar magnet UNDER a thin cardboard maze and guides a steel paperclip smoothly on top. What does this prove?', id: 'Farah menggerakkan magnet DI BAWAH labirin kardus tipis dan klip baja di atasnya ikut bergerak mulus. Apa yang dibuktikan?' },
      options: [
        { en: 'Magnetic force is a non-contact force that passes right through thin non-magnetic barriers!', id: 'Gaya magnet adalah gaya tak sentuh yang mampu menembus penghalang non-magnetik tipis!' },
        { en: 'Cardboard is a ferromagnetic metal.', id: 'Kardus adalah logam feromagnetik.' },
        { en: 'Air wind pushed the paperclip.', id: 'Angin mendorong klip kertas.' },
        { en: 'Magnets only pull when touching directly.', id: 'Magnet hanya bekerja saat bersentuhan langsung.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Invisible magnetic field lines pass cleanly through paper, cardboard, plastic, glass, and water!', id: 'Garis medan magnet tak terlihat mudah menembus kertas, kardus, plastik, kaca, dan air!' },
    },
    {
      id: 'q-m-7', chapterId: 'magnets-magnetism', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Why does a compass needle always turn to align North–South?', id: 'Mengapa jarum kompas selalu berputar menunjuk arah Utara–Selatan?' },
      options: [
        { en: 'Because swirling liquid iron in Earth’s outer core gives Earth a giant magnetic field!', id: 'Karena putaran besi cair di inti luar Bumi membuat Bumi punya medan magnet raksasa!' },
        { en: 'Because ocean waves push the needle North.', id: 'Karena ombak samudra mendorong jarum ke Utara.' },
        { en: 'Because the Sun is a giant iron bar.', id: 'Karena Matahari adalah batang besi raksasa.' },
        { en: 'Because wind always blows straight North.', id: 'Karena angin selalu bertiup ke Utara.' },
      ],
      correctIndex: 0,
      explanation: { en: 'A compass needle is a tiny magnet aligning itself along Earth’s invisible geomagnetic field lines!', id: 'Jarum kompas adalah magnet kecil yang sejajar mengikuti garis medan magnet Bumi!' },
    },
    {
      id: 'q-m-8', chapterId: 'magnets-magnetism', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'How can you make a homemade soft-iron electromagnet STRONGER during a Fair Test?', id: 'Bagaimana cara membuat elektromagnet buatan berinti paku besi menjadi LEBIH KUAT?' },
      options: [
        { en: 'Wrap MORE tight coils of copper wire around the nail or add a second battery cell.', id: 'Menambah JUMLAH LILITAN kawat tembaga rapat pada paku atau menambah sel baterai.' },
        { en: 'Replace the iron nail core with a plastic drinking straw.', id: 'Mengganti inti paku besi dengan sedotan plastik.' },
        { en: 'Open the switch to disconnect the battery.', id: 'Membuka sakelar untuk memutus baterai.' },
        { en: 'Wrap the nail in paper without any electricity.', id: 'Membungkus paku dengan kertas tanpa listrik.' },
      ],
      correctIndex: 0,
      explanation: { en: 'More wire turns + stronger electric current = denser magnetic field and higher lifting power!', id: 'Lilitan lebih banyak + arus lebih kuat = medan magnet makin rapat dan daya angkat makin besar!' },
    },
    {
      id: 'q-m-9', chapterId: 'magnets-magnetism', type: 'concept', difficulty: 'Scientist',
      question: { en: 'A bar magnet breaks cleanly into TWO smaller pieces. What happens to its poles?', id: 'Sebuah magnet batang patah menjadi DUA potongan kecil. Apa yang terjadi pada kutubnya?' },
      options: [
        { en: 'BOTH smaller pieces automatically have their own North AND South poles!', id: 'KEDUA potongan otomatis memiliki kutub Utara DAN Selatan masing-masing!' },
        { en: 'One piece has only North and the other has only South.', id: 'Satu potongan hanya Utara dan satunya hanya Selatan.' },
        { en: 'Both pieces immediately become non-magnetic.', id: 'Kedua potongan langsung kehilangan semua sifat magnet.' },
        { en: 'Only the heavier piece stays magnetic.', id: 'Hanya potongan yang lebih berat yang tetap magnet.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Every piece keeps aligned internal N–S domains, so poles always exist in pairs!', id: 'Setiap potongan tetap mengandung barisan domain U–S sehingga kutub selalu berpasangan!' },
    },
    {
      id: 'q-m-10', chapterId: 'magnets-magnetism', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Which set lists ALL 4 primary ferromagnetic (strongly magnetic) metals?', id: 'Daftar manakah yang tepat menyebutkan KE-4 bahan feromagnetik (ditarik kuat magnet)?' },
      options: [
        { en: 'Iron, Steel, Nickel, Cobalt (Besi, Baja, Nikel, Kobalt)', id: 'Besi, Baja, Nikel, Kobalt (Iron, Steel, Nickel, Cobalt)' },
        { en: 'Gold, Silver, Copper, Aluminum', id: 'Emas, Perak, Tembaga, Aluminium' },
        { en: 'Iron, Plastic, Copper, Wood', id: 'Besi, Plastik, Tembaga, Kayu' },
        { en: 'Glass, Rubber, Aluminum, Paper', id: 'Kaca, Karet, Aluminium, Kertas' },
      ],
      correctIndex: 0,
      explanation: { en: 'Remember BE-BA-NI-KO (Besi, Baja, Nikel, Kobalt) — Iron, Steel, Nickel, Cobalt!', id: 'Ingat singkatan BE-BA-NI-KO: Besi, Baja, Nikel, dan Kobalt!' },
    },
    {
      id: 'q-m-11', chapterId: 'magnets-magnetism', type: 'application', difficulty: 'Master',
      question: { en: 'You stroke an iron nail from tip A toward tip B using the NORTH (N) pole of a bar magnet. Which pole forms at tip B (the end stroked LAST)?', id: 'Kamu menggosok paku besi dari ujung A menuju ujung B memakai kutub UTARA (U) magnet batang. Kutub apa yang terbentuk di ujung B (ujung terakhir)?' },
      options: [
        { en: 'South pole (S) — the last end touched ALWAYS gets the OPPOSITE pole!', id: 'Kutub Selatan (S) — ujung yang terakhir ditinggalkan SELALU menjadi kutub BERLAWANAN!' },
        { en: 'North pole (N) — always identical.', id: 'Kutub Utara (U) — selalu sama.' },
        { en: 'No pole forms at tip B.', id: 'Tidak terbentuk kutub di ujung B.' },
        { en: 'Tip B turns into copper.', id: 'Ujung B berubah menjadi tembaga.' },
      ],
      correctIndex: 0,
      explanation: { en: 'In stroking magnetization, the starting tip (A) becomes the SAME pole (N), and the final tip (B) becomes the OPPOSITE pole (S)!', id: 'Pada cara menggosok, ujung awal (A) sejenis dengan penggosok (U), dan ujung akhir (B) berlawanan (S)!' },
    },
    {
      id: 'q-m-12', chapterId: 'magnets-magnetism', type: 'application', difficulty: 'Scientist',
      question: { en: 'Which metal conducts electricity SUPER well in home cables, yet is completely NON-MAGNETIC?', id: 'Logam manakah yang SANGAT baik menghantarkan listrik pada kabel rumah, namun sama sekali NON-MAGNETIK?' },
      options: [
        { en: 'Copper (Tembaga)', id: 'Tembaga (Copper)' },
        { en: 'Iron (Besi)', id: 'Besi (Iron)' },
        { en: 'Steel (Baja)', id: 'Baja (Steel)' },
        { en: 'Cobalt (Kobalt)', id: 'Kobalt (Cobalt)' },
      ],
      correctIndex: 0,
      explanation: { en: 'Copper is an amazing electrical conductor (used in wires and electromagnet coils!) yet a magnet does not attract copper itself!', id: 'Tembaga adalah konduktor listrik terbaik (dipakai untuk kabel & kumparan!) tetapi logam tembaganya sendiri non-magnetik!' },
    },
    {
      id: 'q-m-13', chapterId: 'magnets-magnetism', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'You are handed two identical unmarked silver bars: Bar X (a magnet) and Bar Y (plain iron). What is the ONLY 100% sure test to prove Bar X is a magnet using a known bar magnet?', id: 'Kamu diberi dua batang perak polos: Batang X (magnet) dan Batang Y (besi biasa). Apa satu-satunya uji PASTI untuk membuktikan Batang X adalah magnet?' },
      options: [
        { en: 'Check for REPULSION — flip the known magnet; only a true magnet can REPEL one end!', id: 'Uji TOLAK-MENOLAK — balik magnet penguji; hanya magnet sejati yang mampu TOLAK-MENOLAK di salah satu ujung!' },
        { en: 'Check if it attracts — iron attracts too.', id: 'Cek apakah ia menarik — besi biasa juga ikut tertarik.' },
        { en: 'Weigh both bars on a kitchen scale.', id: 'Menimbang kedua batang di timbangan dapur.' },
        { en: 'Drop both bars in cold water.', id: 'Menjatuhkan kedua batang ke dalam air dingin.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Plain iron attracts BOTH poles of a magnet, whereas a real magnet attracts one pole and REPELS the like pole!', id: 'Besi biasa ditarik kedua kutub magnet, sedangkan magnet asli menarik satu kutub dan MENOLAK kutub senamanya!' },
    },
    {
      id: 'q-m-14', chapterId: 'magnets-magnetism', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which three treatments will DEMAGNETIZE (destroy the magnetic power of) a permanent magnet?', id: 'Tiga perlakuan manakah yang dapat MENGHILANGKAN sifat kemagnetan suatu magnet?' },
      options: [
        { en: 'Extreme heating/burning, repeated hammering/dropping, or alternating current (AC).', id: 'Dibakar/panas ekstrem, dipukul/dijatuhkan berulang, atau dialiri arus bolak-balik (AC).' },
        { en: 'Cooling in a fridge, wiping with cloth, or labeling N & S.', id: 'Didinginkan di kulkas, dilap kain, atau diberi label U & S.' },
        { en: 'Stroking in one direction with another magnet.', id: 'Digosok searah dengan magnet lain.' },
        { en: 'Holding it near steel paperclips.', id: 'Didekatkan ke klip kertas baja.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Heat, hard impacts, and AC current scramble internal magnetic domains back into random chaos!', id: 'Panas ekstrem, pukulan keras, dan arus AC mengacaukan susunan magnet elementer di dalamnya!' },
    },
    {
      id: 'q-m-15', chapterId: 'magnets-magnetism', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'Dimas compares Electromagnet A (20 coils + 1 battery) against Electromagnet B (40 coils + 2 batteries) to test if coil count matters. Why is his experiment NOT a Fair Test?', id: 'Dimas membandingkan Elektromagnet A (20 lilitan + 1 baterai) vs. B (40 lilitan + 2 baterai) untuk menguji pengaruh lilitan. Mengapa percobaannya TIDAK Adil?' },
      options: [
        { en: 'He changed TWO variables at once (coils AND batteries) — he must change ONLY coils!', id: 'Ia mengubah DUA variabel sekaligus (lilitan DAN baterai) — seharusnya hanya mengubah lilitan!' },
        { en: 'Because 40 coils is too neat.', id: 'Karena 40 lilitan terlalu rapi.' },
        { en: 'Because batteries cannot power electromagnets.', id: 'Karena baterai tidak bisa menyalakan elektromagnet.' },
        { en: 'Because paperclips are made of wood.', id: 'Karena klip kertas terbuat dari kayu.' },
      ],
      correctIndex: 0,
      explanation: { en: 'A valid Cambridge Fair Test changes strictly ONE independent variable while holding every other factor constant!', id: 'Uji Adil Cambridge yang sah hanya mengubah SATU variabel bebas dan menjaga seluruh variabel lain tetap sama!' },
    },
  ],
  trueFalse: [
    { id: 'tf-m-1', statement: { en: 'Magnets attract EVERY shiny metal, including gold, copper, and aluminum.', id: 'Magnet menarik SEMUA logam mengilap, termasuk emas, tembaga, dan aluminium.' }, isTrue: false, explanation: { en: 'FALSE! Only iron, steel, nickel, and cobalt are ferromagnetic; gold, copper, and aluminum are NON-magnetic!', id: 'SALAH! Hanya besi, baja, nikel, dan kobalt yang feromagnetik; emas, tembaga, dan aluminium NON-magnetik!' } },
    { id: 'tf-m-2', statement: { en: 'Opposite magnetic poles (North and South) attract each other.', id: 'Kutub magnet yang berbeda (Utara dan Selatan) saling tarik-menarik.' }, isTrue: true, explanation: { en: 'TRUE! Opposites attract (N–S), while like poles (N–N, S–S) repel!', id: 'BENAR! Berbeda kutub tarik-menarik (U–S), senama tolak-menolak (U–U, S–S)!' } },
    { id: 'tf-m-3', statement: { en: 'A magnet can still pull steel paperclips through thin paper, plastic, or glass.', id: 'Magnet tetap dapat menarik klip kertas baja menembus kertas tipis, plastik, atau kaca.' }, isTrue: true, explanation: { en: 'TRUE! Magnetism is a non-contact force whose field passes cleanly through thin non-magnetic barriers.', id: 'BENAR! Gaya magnet adalah gaya tak sentuh yang mampu menembus penghalang non-magnetik tipis.' } },
    { id: 'tf-m-4', statement: { en: 'Dropping or hammering a magnet hard repeatedly makes its magnetic force stronger.', id: 'Menjatuhkan atau memukul magnet keras berulang-ulang membuatnya makin kuat.' }, isTrue: false, explanation: { en: 'FALSE! Hard shocks and extreme heat scramble magnetic domains and WEAKEN the magnet!', id: 'SALAH! Benturan keras dan panas ekstrem mengacaukan domain magnet dan MELEMAHKANNYA!' } },
    { id: 'tf-m-5', statement: { en: 'A soft-iron electromagnet stays strongly magnetic even after you switch off the battery.', id: 'Elektromagnet berinti besi lunak tetap bersifat magnet kuat meskipun baterai sudah diputus.' }, isTrue: false, explanation: { en: 'FALSE! Soft-iron electromagnets are temporary — switch OFF the electricity and lifted steel drops!', id: 'SALAH! Elektromagnet inti besi lunak bersifat sementara — saat listrik putus, gaya magnet hilang!' } },
    { id: 'tf-m-6', statement: { en: 'If you snap a bar magnet in half, each piece still has BOTH a North and South pole.', id: 'Jika magnet batang patah menjadi dua, setiap potongan tetap memiliki kutub Utara DAN Selatan.' }, isTrue: true, explanation: { en: 'TRUE! Magnetic poles always come in North–South pairs (dipoles)!', id: 'BENAR! Kutub magnet selalu berpasangan Utara–Selatan (dipol)!' } },
    { id: 'tf-m-7', statement: { en: 'Outside a bar magnet, magnetic field lines curve smoothly from North (N) to South (S).', id: 'Di luar magnet batang, garis gaya magnet melengkung keluar dari kutub Utara (U) menuju Selatan (S).' }, isTrue: true, explanation: { en: 'TRUE! Field lines emerge from the North pole and re-enter at the South pole.', id: 'BENAR! Garis medan magnet keluar dari kutub Utara dan masuk ke kutub Selatan.' } },
    { id: 'tf-m-8', statement: { en: 'Rubbing an iron nail back-and-forth rapidly with a magnet is the best way to magnetize it.', id: 'Menggosok paku besi bolak-balik cepat dengan magnet adalah cara terbaik membuatnya jadi magnet.' }, isTrue: false, explanation: { en: 'FALSE! Back-and-forth rubbing scrambles domains! You MUST stroke in ONE single direction only!', id: 'SALAH! Menggosok bolak-balik mengacak domain! Kamu WAJIB menggosok dalam SATU ARAH saja!' } },
    { id: 'tf-m-9', statement: { en: 'Earth’s geomagnetic field is generated by swirling liquid iron deep inside our planet’s Outer Core.', id: 'Medan magnet Bumi dihasilkan oleh putaran besi cair panas jauh di dalam Inti Luar Bumi.' }, isTrue: true, explanation: { en: 'TRUE! Earth’s molten outer core acts like a giant natural geodynamo protecting us from solar wind!', id: 'BENAR! Inti luar besi cair Bumi bekerja seperti dinamo raksasa pelindung dari angin matahari!' } },
    { id: 'tf-m-10', statement: { en: 'Maglev trains float above tracks using strong magnetic repulsion to eliminate wheel friction.', id: 'Kereta Maglev melayang di atas rel memanfaatkan gaya tolak magnet kuat untuk menghilangkan gesekan roda.' }, isTrue: true, explanation: { en: 'TRUE! Magnetic levitation eliminates rolling friction so Maglev trains zoom cleanly past 500 km/h!', id: 'BENAR! Levitasi magnet menghilangkan gesekan roda sehingga Maglev bisa melesat di atas 500 km/jam!' } },
  ],
  matchPairs: [
    { id: 'm-m-1', left: { en: 'North + South (U + S)', id: 'Utara + Selatan (U + S)' }, right: { en: 'Attract (Pull together!)', id: 'Tarik-menarik (Attract)' } },
    { id: 'm-m-2', left: { en: 'North + North (U + U)', id: 'Utara + Utara (U + U)' }, right: { en: 'Repel (Push apart!)', id: 'Tolak-menolak (Repel)' } },
    { id: 'm-m-3', left: { en: '4 Magnetic Metals', id: '4 Logam Feromagnetik' }, right: { en: 'Iron, Steel, Nickel, Cobalt', id: 'Besi, Baja, Nikel, Kobalt' } },
    { id: 'm-m-4', left: { en: 'Non-Magnetic Metals', id: 'Logam Non-Magnetik' }, right: { en: 'Aluminum, Copper, Gold, Silver', id: 'Aluminium, Tembaga, Emas, Perak' } },
    { id: 'm-m-5', left: { en: 'Stroking (Menggosok)', id: 'Cara Menggosok Searah' }, right: { en: 'Aligns domains in ONE direction', id: 'Menata domain magnet satu arah' } },
    { id: 'm-m-6', left: { en: 'Electromagnet', id: 'Elektromagnet' }, right: { en: 'Coiled wire + DC battery (ON/OFF)', id: 'Lilitan kawat + baterai DC (ON/OFF)' } },
    { id: 'm-m-7', left: { en: 'Earth’s Outer Core', id: 'Inti Luar Besi Cair Bumi' }, right: { en: 'Creates Earth’s Compass Field', id: 'Penghasil Medan Magnet Kompas Bumi' } },
    { id: 'm-m-8', left: { en: 'Demagnetization', id: 'Menghilangkan Sifat Magnet' }, right: { en: 'Extreme heat, hammering or AC', id: 'Dibakar, dipukul keras atau arus AC' } },
  ],
};
