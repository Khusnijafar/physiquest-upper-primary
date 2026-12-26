import { Chapter } from '../types/curriculum';

// Standardized to Kurikulum Merdeka IPAS Kelas 5 (Fase C) Bab 1: Melihat karena Cahaya (Topik A: Cahaya & Sifatnya, Topik B: Melihat karena Cahaya — Anatomi & Kesehatan Mata)
// × Cambridge Primary Science (0097) Stage 4–6 Light & Sight (4Pl.01–04, 6Pl.01, 6Pl.02)
export const CHAPTER_5_LIGHT: Chapter = {
  id: 'light-shadows',
  number: 5,
  grade: 5,
  strand: 'physics',
  slug: 'light-shadows-sight',
  title: {
    en: 'Light, Shadows & Sight',
    id: 'Cahaya, Bayangan & Penglihatan',
  },
  subtitle: {
    en: 'Trace straight light rays, test 3D mirrors & periscopes, bend pencils by refraction, split rainbows, and explore a 3D cutaway human eye!',
    id: 'Lacak sinar cahaya lurus, uji cermin & periskop 3D, biaskan pensil di air, uraikan pelangi, dan jelajahi anatomi 3D cutaway mata manusia!',
  },
  gradeTag: {
    en: 'Grade 5 • Cambridge Stage 4–6 Physics (4Pl & 6Pl)',
    id: 'Kelas 5 SD • IPAS Bab 1 (Fase C) × Cambridge Light & Sight',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 5 Bab 1: Seeing Because of Light (Topik A: Properties of Light & Topik B: Human Eye Anatomy & Care)',
    id: 'Kurikulum Merdeka IPAS Kelas 5 Bab 1: Melihat karena Cahaya (Topik A: Cahaya & Sifatnya, Topik B: Bagian & Kesehatan Mata)',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Science (0097): 4Pl.01–04 (Light Rays & Shadows), 6Pl.01 (Law of Reflection & Periscopes), 6Pl.02 (Refraction & Dispersion)',
    id: 'Cambridge Primary Science (0097): 4Pl.01–04 (Sinar & Bayangan), 6Pl.01 (Hukum Pemantulan & Periskop), 6Pl.02 (Pembiasan & Dispersi)',
  },
  image: '/images/ch2-light.jpg',
  themeColor: '#E5A910',
  accentBg: 'from-[#F9D649] to-[#E59819]',
  badgeBg: 'bg-[#FFF8D6] text-[#9A6500] border-[#E5A910]',
  emoji: '🌈',
  learningGoals: [
    {
      en: 'Distinguish luminous light sources from non-luminous reflectors and draw accurate Cambridge ray diagrams showing straight light rays entering the eye (4Pl.01–02).',
      id: 'Membedakan sumber cahaya dan benda pemantul serta menggambar diagram sinar lurus Cambridge dari sumber cahaya → benda → mata (4Pl.01–02).',
    },
    {
      en: 'Classify transparent, translucent, and opaque materials and investigate how light distance and Sun elevation change shadow size (Merdeka Topik A • 4Pl.03–04).',
      id: 'Mengelompokkan benda bening (transparan), buram (translusen), dan gelap (opak) serta menyelidiki perubahan ukuran bayangan (Merdeka Topik A • 4Pl.03–04).',
    },
    {
      en: 'Apply the Law of Reflection (angle in = angle out) across plane, convex, and concave mirrors, and explain refraction & prism rainbow dispersion (6Pl.01–02).',
      id: 'Menerapkan Hukum Pemantulan (sudut datang = sudut pantul) pada cermin datar/cembung/cekung, periskop, pembiasan, dan penguraian warna pelangi (6Pl.01–02).',
    },
    {
      en: 'Identify outer & inner human eye structures (cornea, iris, pupil, lens, retina, optic nerve), explain pupil reflexes, and practice healthy vision care (Merdeka Bab 1 Topik B).',
      id: 'Mengidentifikasi bagian luar & dalam mata manusia (kornea, iris, pupil, lensa, retina, saraf optik), refleks pupil, kelainan mata, dan cara menjaga kesehatan mata (Merdeka Topik B).',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1: STRAIGHT LIGHT RAYS & LUMINOUS VS NON-LUMINOUS OBJECTS
    // =========================================================================
    {
      id: 'l-1',
      title: {
        en: '1. Straight Light Rays & How Our Eyes See Objects',
        id: '1. Cahaya Merambat Lurus & Cara Mata Melihat Benda',
      },
      badge: { en: 'Lesson 1 • Ray Science', id: 'Pelajaran 1 • Sinar Lurus' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik A • Cambridge 4Pl.01 & 4Pl.02',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik A • Cambridge 4Pl.01 & 4Pl.02',
      },
      body: {
        en: 'LIGHT SOURCES (Sumber Cahaya) produce and emit their own light — natural sources include the Sun, stars, lightning, and glowing fireflies; artificial sources include LED lamps, flashlights, and lit candles. Light always zooms outward in STRAIGHT LINES called RAYS — it cannot curve around a brick corner! Most objects around you (books, trees, your desk, even the Moon!) are NON-LUMINOUS. We see them ONLY because light from a source hits their surface and bounces straight into our eyes!',
        id: 'SUMBER CAHAYA menghasilkan dan memancarkan cahayanya sendiri — sumber alami meliputi Matahari, bintang, petir, dan kunang-kunang; sumber buatan meliputi lampu LED, senter, dan lilin menyala. Cahaya selalu merambat dalam GARIS LURUS — tidak bisa berbelok mengitari tembok! Sebagian besar benda di sekitarmu (buku, pohon, meja, bahkan Bulan!) TIDAK memancarkan cahaya sendiri. Kita melihatnya HANYA karena cahaya dari sumber cahaya mengenai benda tersebut lalu dipantulkan lurus masuk ke mata kita!',
      },
      keyPoints: [
        {
          emoji: '🔦',
          label: { en: 'Proof That Light Travels Straight', id: 'Bukti Cahaya Merambat Lurus' },
          detail: {
            en: 'Line up 3 cardboard cards with small pinholes — you can see a candle flame ONLY when all 3 holes form a perfectly straight line! Sunbeams peeking through forest leaves or window blinds also trace crisp straight lines.',
            id: 'Sejajarkan 3 karton berlubang kecil — nyala lilin hanya terlihat jika ketiga lubang membentuk garis lurus sempurna! Sinar matahari yang menembus celah daun atau jendela juga membentuk garis lurus.',
          },
        },
        {
          emoji: '📐',
          label: { en: 'Golden Rule of Cambridge Ray Diagrams', id: 'Aturan Emas Diagram Sinar Cambridge' },
          detail: {
            en: 'ALWAYS draw straight lines with a ruler and put arrowheads pointing AWAY from the light source → OFF the object → INTO the eye!',
            id: 'SELALU gambar garis lurus dengan penggaris dan arahkan tanda panah DARI sumber cahaya → MEMANTUL dari benda → MASUK ke mata!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '"The Moon is a light source, and our eyes shoot invisible beams out to see things!"',
          id: '"Bulan adalah sumber cahaya, dan mata kita memancarkan sinar ke benda untuk melihat!"',
        },
        truth: {
          en: 'The Moon is cold grey rock reflecting sunlight! And our eyes NEVER shoot light out — they RECEIVE reflected light entering through the pupil!',
          id: 'Bulan hanyalah batuan gelap yang memantulkan sinar Matahari! Mata kita TIDAK pernah menembakkan sinar — mata MENERIMA cahaya pantulan yang masuk!',
        },
      },
      realWorldExample: {
        en: 'In a pitch-black windowless room with the lamp switched OFF, you cannot see a bright red apple right in front of you — because zero light rays exist to bounce into your eyes!',
        id: 'Di kamar tertutup gelap gulita tanpa lampu menyala, apel merah tepat di depanmu tetap tak terlihat — karena tidak ada sinar cahaya yang memantul ke matamu!',
      },
      funFact: {
        en: 'Light is the fastest speed limit in the universe: 300,000 kilometers per second! Sunlight crosses 150 million km of space to reach Earth in just 8 minutes 20 seconds!',
        id: 'Cahaya adalah hal tercepat di alam semesta: 300.000 kilometer per detik! Sinar Matahari menempuh 150 juta km menuju Bumi hanya dalam 8 menit 20 detik!',
      },
      quickCheck: {
        question: {
          en: 'In a Cambridge ray diagram showing how you read a textbook under a study lamp, which arrow path is scientifically correct?',
          id: 'Pada diagram sinar Cambridge tentang cara kamu membaca buku di bawah lampu belajar, arah panah manakah yang benar secara ilmiah?',
        },
        options: [
          { en: 'Study Lamp → Textbook → Into your Eyes.', id: 'Lampu Belajar → Buku Pelajaran → Masuk ke Matamu.' },
          { en: 'Your Eyes → Textbook → Study Lamp.', id: 'Matamu → Buku Pelajaran → Lampu Belajar.' },
          { en: 'Textbook → Study Lamp → Ceiling.', id: 'Buku Pelajaran → Lampu Belajar → Langit-langit.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spot on! Rays always begin at the light source (lamp), reflect off the non-luminous object (textbook), and enter your eyes!',
          id: 'Tepat sekali! Sinar selalu berawal dari sumber cahaya (lampu), memantul dari buku, lalu masuk ke matamu!',
        },
      },
    },

    // =========================================================================
    // LESSON 2: TRANSPARENT, TRANSLUCENT, OPAQUE & SHADOW SCIENCE
    // =========================================================================
    {
      id: 'l-2',
      title: {
        en: '2. Transparent, Translucent, Opaque & Shadow Science',
        id: '2. Benda Bening, Buram, Gelap & Sains Bayangan',
      },
      badge: { en: 'Lesson 2 • Materials & Shadows', id: 'Pelajaran 2 • Bahan & Bayangan' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik A • Cambridge 4Pl.03 & 4Pl.04',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik A • Cambridge 4Pl.03 & 4Pl.04',
      },
      body: {
        en: 'When straight light rays strike different materials, three things can happen! TRANSPARENT materials (clear glass, pure water, clean plastic) let almost 100% of light pass cleanly through. TRANSLUCENT materials (frosted bathroom glass, tracing paper, thin curtains) scatter SOME light through dimly. OPAQUE materials (wood, brick, metal, leather Wayang puppets) block ALL light, casting a crisp dark SHADOW behind them because straight rays cannot bend around the object!',
        id: 'Saat sinar cahaya lurus mengenai berbagai benda, terjadi 3 kemungkinan! Benda BENING / TRANSPARAN (kaca jendela, air jernih, plastik bening) meneruskan hampir 100% cahaya dengan jelas. Benda BURAM / TRANSLUSEN (kaca es, kertas kalkir, tirai tipis) meneruskan sebagian cahaya secara samar. Benda GELAP / OPAK (kayu, bata, logam, wayang kulit) menghalangi SELURUH cahaya sehingga membentuk BAYANGAN gelap di belakangnya karena cahaya tidak bisa membelok!',
      },
      comparisonTable: {
        title: { en: 'How Materials Interact with Light Rays', id: 'Cara Berbagai Bahan Berinteraksi dengan Cahaya' },
        headers: [
          { en: 'Material Class', id: 'Kelompok Bahan' },
          { en: 'Light Passing Through', id: 'Cahaya yang Menembus' },
          { en: 'Shadow Cast & Examples', id: 'Bayangan & Contoh Benda' },
        ],
        rows: [
          [
            { en: 'Transparent (Bening)', id: 'Transparan (Bening)' },
            { en: 'Almost all light passes clearly', id: 'Hampir semua cahaya tembus jernih' },
            { en: 'No dark shadow • Aquarium glass, clean water, eyeglass lenses', id: 'Hampir tanpa bayangan • Kaca akuarium, air jernih, lensa kacamata' },
          ],
          [
            { en: 'Translucent (Buram)', id: 'Translusen (Buram)' },
            { en: 'Some light passes & scatters dimly', id: 'Sebagian cahaya tembus samar' },
            { en: 'Faint blurry shadow • Frosted glass, wax paper, sunglasses', id: 'Bayangan tipis samar • Kaca es, kertas kalkir, tirai tipis' },
          ],
          [
            { en: 'Opaque (Gelap)', id: 'Opak (Gelap)' },
            { en: 'Zero light passes (blocked/reflected)', id: '0% cahaya tembus (terhalang)' },
            { en: 'Sharp dark shadow • Wooden door, cardboard, Wayang Kulit puppet', id: 'Bayangan gelap tajam • Pintu kayu, kardus, Wayang Kulit' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '📏',
          label: { en: 'How Shadow Size Changes (Torch Rule!)', id: 'Aturan Perubahan Ukuran Bayangan!' },
          detail: {
            en: 'Move an opaque puppet CLOSER to the flashlight → it blocks a wider cone of rays → BIGGER shadow! Move it FARTHER away (closer to the wall) → SMALLER, sharper shadow!',
            id: 'Dekatkan wayang ke senter → lebih banyak sudut sinar terhalang → bayangan LEBIH BESAR! Jauhkan dari senter (dekatkan ke layar) → bayangan LEBIH KECIL dan tajam!',
          },
        },
        {
          emoji: '☀️',
          label: { en: 'Outdoor Sun Shadows Across the Day', id: 'Bayangan Matahari Pagi–Siang–Sore' },
          detail: {
            en: 'Because Earth spins, outdoor shadows are LONGEST in early morning (pointing West) and late afternoon (pointing East), and SHORTEST right at 12:00 noon when the Sun is high overhead!',
            id: 'Akibat rotasi Bumi, bayangan luar ruangan PALING PANJANG saat pagi (ke Barat) & sore (ke Timur), dan PALING PENDEK tepat pukul 12 siang saat Matahari di atas kepala!',
          },
        },
      ],
      realWorldExample: {
        en: 'Indonesian Wayang Kulit masters (Dalang) bring epic stories alive by sliding opaque carved leather puppets closer and farther from the glowing blencong lamp to make giants loom huge on the cloth screen!',
        id: 'Dalang Wayang Kulit menghidupkan cerita dengan mendekatkan dan menjauhkan wayang kulit (opak) dari lampu blencong agar bayangan raksasa membesar dramatis di layar kelir!',
      },
      funFact: {
        en: 'Before mechanical clocks existed, ancient civilizations built SUNDIALS (jam matahari) that told exact time by tracking the length and angle of a pole’s shadow!',
        id: 'Sebelum jam mekanik ditemukan, manusia purba membuat JAM MATAHARI (sundial) yang menunjukkan waktu secara akurat dari panjang dan arah bayangan tongkat!',
      },
      quickCheck: {
        question: {
          en: 'A Dalang moves an opaque Wayang puppet CLOSER to the bright blencong lamp while keeping the white screen in place. What happens to the shadow?',
          id: 'Seorang dalang mendekatkan wayang kulit ke arah lampu blencong sementara layar tetap di tempatnya. Apa yang terjadi pada bayangannya?',
        },
        options: [
          { en: 'The shadow becomes BIGGER on the screen.', id: 'Bayangan menjadi LEBIH BESAR di layar.' },
          { en: 'The shadow becomes tiny and vanishes.', id: 'Bayangan mengecil dan hilang.' },
          { en: 'The shadow turns into a rainbow.', id: 'Bayangan berubah menjadi warna pelangi.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Closer to the light source blocks a wider spread of straight rays, casting a much taller shadow!',
          id: 'Semakin dekat ke sumber cahaya, semakin lebar sudut sinar yang terhalang sehingga bayangan makin besar!',
        },
      },
    },

    // =========================================================================
    // LESSON 3: REFLECTION, 3 MIRROR TYPES & 45° PERISCOPE (INTERACTIVE 3D DIAGRAM)
    // =========================================================================
    {
      id: 'l-3',
      title: {
        en: '3. Reflection, 3 Types of Mirrors & Submarine Periscopes',
        id: '3. Pemantulan Cahaya, 3 Jenis Cermin & Periskop',
      },
      badge: { en: 'Lesson 3 • Law of Reflection', id: 'Pelajaran 3 • Cermin & Periskop' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik A • Cambridge 6Pl.01',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik A • Cambridge 6Pl.01',
      },
      diagramId: 'light-mirrors-periscope-3d',
      body: {
        en: 'When light bounces off a super smooth shiny surface (like a mirror or calm lake), parallel rays reflect neatly in ONE direction — called REGULAR REFLECTION (Pemantulan Teratur), giving a sharp clear image! Rough surfaces (like walls or paper) scatter rays in every direction — DIFFUSE REFLECTION (Pemantulan Baur). Whenever light reflects off a mirror, it obeys the LAW OF REFLECTION: Angle of Incidence ALWAYS equals Angle of Reflection (∠i = ∠r)!',
        id: 'Saat cahaya mengenai permukaan licin mengilap (cermin atau danau tenang), sinar sejajar memantul rapi ke SATU arah — disebut PEMANTULAN TERATUR sehingga tampak bayangan tajam! Permukaan kasar (tembok, kertas) memantulkan sinar ke segala arah — PEMANTULAN BAUR. Pada cermin selalu berlaku HUKUM PEMANTULAN: Sudut Sinar Datang SELALU sama besar dengan Sudut Sinar Pantul (∠i = ∠r)!',
      },
      comparisonTable: {
        title: { en: 'Comparing the 3 Mirror Types in Everyday Life', id: 'Perbandingan 3 Jenis Cermin dalam Kehidupan Sehari-hari' },
        headers: [
          { en: 'Mirror Type', id: 'Jenis Cermin' },
          { en: 'Image Properties', id: 'Sifat Bayangan' },
          { en: 'Everyday Examples', id: 'Contoh Penggunaan' },
        ],
        rows: [
          [
            { en: 'Plane Mirror (Cermin Datar)', id: 'Cermin Datar' },
            { en: 'Upright, same size, virtual, laterally inverted (left↔right swapped)', id: 'Tegak, sama besar, maya, tertukar kanan–kiri' },
            { en: 'Bathroom mirror, wardrobe mirror, submarine periscope (two 45° mirrors)', id: 'Cermin kamar mandi, cermin rias, periskop kapal selam (2 cermin 45°)' },
          ],
          [
            { en: 'Convex Mirror (Cermin Cembung)', id: 'Cermin Cembung (Melengkung Keluar)' },
            { en: 'Always upright, SMALLER, gives a VERY WIDE field of view!', id: 'Selalu tegak, DIPERKECIL, bidang pandang SANGAT LUAS!' },
            { en: 'Car/motorcycle side mirrors (spion), sharp road-corner safety mirrors', id: 'Kaca spion mobil/motor, cermin pengawas tikungan jalan & minimarket' },
          ],
          [
            { en: 'Concave Mirror (Cermin Cekung)', id: 'Cermin Cekung (Melengkung Ke Dalam)' },
            { en: 'Close up: upright & MAGNIFIED; far away: inverted & focuses beams!', id: 'Benda dekat: tegak & DIPERBESAR; benda jauh: terbalik & memfokuskan sinar!' },
            { en: 'Dentist inspection mirror, flashlight/car headlight reflector, makeup mirror', id: 'Cermin dokter gigi, reflektor lampu senter/mobil, cermin pembesar rias' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '🔭',
          label: { en: 'How a 45° Submarine Periscope Works', id: 'Cara Kerja Periskop 45°' },
          detail: {
            en: 'Light STILL travels strictly in straight lines! Two flat plane mirrors angled at exactly 45° bounce incoming horizontal rays 90° downward through the tube and 90° straight into the sailor’s eye!',
            id: 'Cahaya TETAP merambat lurus! Dua cermin datar miring tepat 45° memantulkan sinar mendatar sebesar 90° turun lewat tabung lalu 90° lagi masuk lurus ke mata pelaut!',
          },
        },
      ],
      realWorldExample: {
        en: 'Try looking at both sides of a clean shiny metal spoon! The rounded back acts like a CONVEX mirror (mini upright face + wide room); the scooped inside acts like a CONCAVE mirror (upside-down face when held at arm’s length)!',
        id: 'Coba bercermin pada kedua sisi sendok logam mengilap! Bagian punggung cembung bertindak seperti CERMIN CEMBUNG (wajah tegak kecil); bagian cekung dalam seperti CERMIN CEKUNG (wajah terbalik jika agak jauh)!',
      },
      funFact: {
        en: 'Ambulances paint "ECNALUBMA" backwards across their front hood so drivers ahead read "AMBULANCE" normally inside their laterally inverted plane rear-view mirror!',
        id: 'Mobil ambulans menulis "AMBULANCE" secara terbalik di bagian depan agar pengemudi di depannya membacanya benar lewat kaca spion cermin datar!',
      },
      quickCheck: {
        question: {
          en: 'Why do traffic engineers mount CONVEX mirrors (cermin cembung) at blind mountain road corners instead of plane mirrors?',
          id: 'Mengapa dinas perhubungan memasang CERMIN CEMBUNG di tikungan tajam jalan, bukan cermin datar?',
        },
        options: [
          { en: 'Because convex mirrors produce smaller upright images with a much wider viewing area so drivers spot oncoming cars!', id: 'Karena cermin cembung menghasilkan bayangan tegak diperkecil dengan sudut pandang jauh lebih luas!' },
          { en: 'Because convex mirrors make oncoming trucks look upside down.', id: 'Karena cermin cembung membalik bayangan truk.' },
          { en: 'Because convex mirrors block all light like opaque wood.', id: 'Karena cermin cembung menghalangi semua cahaya seperti kayu.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Correct! Outward-curving convex mirrors gather light from a wide angle so drivers see safely around blind bends!',
          id: 'Tepat! Cermin cembung menangkap cahaya dari sudut pandang sangat lebar sehingga pengemudi melihat kendaraan dari arah lawan!',
        },
      },
    },

    // =========================================================================
    // LESSON 4: REFRACTION & RAINBOW PRISM DISPERSION (3D CUTAWAY DIORAMA)
    // =========================================================================
    {
      id: 'l-4',
      title: {
        en: '4. Refraction (Bending Light) & Rainbow Prism Dispersion',
        id: '4. Pembiasan Cahaya (Refraksi) & Penguraian Pelangi (Dispersi)',
      },
      badge: { en: 'Lesson 4 • Bending & Rainbows', id: 'Pelajaran 4 • Bias & Pelangi' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik A • Cambridge 6Pl.02',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik A • Cambridge 6Pl.02',
      },
      diagramId: 'light-refraction-prism-3d',
      body: {
        en: 'REFRACTION (Pembiasan) happens when a light ray crosses diagonally between two different transparent mediums — such as Air into Water or Glass! Because water and glass are optically denser than air, light SLOWS DOWN and BENDS at the boundary! That optical bend tricks your brain so a straight pencil in a glass of water looks broken and clear swimming pools look shallower than they truly are. DISPERSION (Penguraian) happens when white sunlight passes through a glass prism or raindrops: each of the 7 colors bends by a slightly different amount, fanning out into the rainbow spectrum: ROYGBIV (Me-Ji-Ku-Hi-Bi-Ni-U)!',
        id: 'PEMBIASAN (Refraksi) terjadi saat berkas cahaya melewati batas dua medium bening berbeda kerapatan — misalnya dari Udara masuk ke Air atau Kaca! Karena air dan kaca lebih rapat daripada udara, cahaya MELAMBAT dan MEMBELOK! Pembelokan inilah yang membuat pensil lurus dalam gelas air tampak patah dan kolam renang jernih terlihat lebih dangkal dari aslinya. PENGURAIAN (Dispersi) terjadi saat cahaya putih melewati prisma kaca atau tetes hujan: tiap warna membelok sedikit berbeda sehingga terurai menjadi 7 warna pelangi: Me-Ji-Ku-Hi-Bi-Ni-U (ROYGBIV)!',
      },
      keyPoints: [
        {
          emoji: '🥤',
          label: { en: 'Refraction Speed Rule (Cambridge 6Pl.02)', id: 'Aturan Kecepatan Pembiasan (Cambridge 6Pl.02)' },
          detail: {
            en: 'Air (less dense, faster) → Water/Glass (denser, slower): light bends TOWARD the normal line! Water/Glass → Air: light speeds up and bends AWAY from the normal line!',
            id: 'Udara (renggang, cepat) → Air/Kaca (rapat, lambat): sinar membelok MENDEKATI garis normal! Air/Kaca → Udara: sinar melaju lebih cepat dan membelok MENJAUHI garis normal!',
          },
        },
        {
          emoji: '🌈',
          label: { en: 'Why Violet Bends Most & Red Bends Least', id: 'Urutan 7 Warna Spektrum Pelangi' },
          detail: {
            en: 'White light is a mixture of 7 colors! Inside a glass prism, RED bends the least (top band) while VIOLET bends the most (bottom band), spreading into Red–Orange–Yellow–Green–Blue–Indigo–Violet (Me-Ji-Ku-Hi-Bi-Ni-U)!',
            id: 'Cahaya putih adalah gabungan 7 warna! Di dalam prisma kaca, MERAH paling sedikit membelok (paling atas) dan UNGU paling banyak membelok (paling bawah), membentuk Merah–Jingga–Kuning–Hijau–Biru–Nila–Ungu!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '"A glass prism paints or adds colors to plain colorless white light!"',
          id: '"Prisma kaca memberi cat atau menambahkan warna ke dalam cahaya putih!"',
        },
        truth: {
          en: 'All 7 rainbow colors were ALREADY mixed inside white sunlight! The prism simply separates them by bending each color at a slightly different angle — Isaac Newton even proved a second prism recombines them back into pure white light!',
          id: 'Ketujuh warna pelangi SUDAH terkandung di dalam cahaya putih! Prisma hanya memisahkannya karena sudut bias tiap warna berbeda — Isaac Newton membuktikan prisma kedua bisa menyatukannya kembali jadi cahaya putih!',
        },
      },
      realWorldExample: {
        en: 'Always be careful around clear rivers or pools — refraction makes deep water look deceptively shallow! Meanwhile, tropical Indonesian archerfish (ikan sumpit) actually calculate refraction underwater to spit accurately at insects perched above the surface!',
        id: 'Berhati-hatilah di tepi kolam jernih — pembiasan membuat dasar kolam tampak lebih dangkal dari aslinya! Hebatnya, ikan sumpit (archerfish) Nusantara mampu memperhitungkan pembiasan saat menyemprot serangga di atas air!',
      },
      funFact: {
        en: 'If you spin a Newton Color Wheel painted with all 7 rainbow slices super fast, your eyes blend them together and see WHITE!',
        id: 'Jika kamu memutar Cakram Warna Newton yang dicat 7 warna pelangi dengan sangat cepat, matamu akan menggabungkannya dan melihat warna PUTIH!',
      },
      quickCheck: {
        question: {
          en: 'Why does a glass prism split a single beam of white sunlight into 7 separate rainbow colors?',
          id: 'Mengapa prisma kaca dapat menguraikan satu berkas cahaya putih Matahari menjadi 7 warna pelangi yang terpisah?',
        },
        options: [
          { en: 'White light is a mix of 7 colors, and each color bends (refracts) by a slightly different angle inside glass.', id: 'Cahaya putih adalah gabungan 7 warna, dan tiap warna mengalami sudut pembiasan yang sedikit berbeda di dalam kaca.' },
          { en: 'Because glass contains tiny drops of colored paint.', id: 'Karena kaca prisma berisi tetesan cat warna-warni.' },
          { en: 'Because shadows bounce off opaque air.', id: 'Karena bayangan memantul dari udara gelap.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Brilliant! Dispersion happens because glass refracts Violet slightly more than Red, fanning out all 7 colors!',
          id: 'Hebat! Dispersi terjadi karena kaca membiaskan warna Ungu sedikit lebih kuat dibanding Merah sehingga 7 warna terpisah rapi!',
        },
      },
    },

    // =========================================================================
    // LESSON 5: 3D CUTAWAY HUMAN EYE ANATOMY (MERDEKA BAB 1 TOPIK B!)
    // =========================================================================
    {
      id: 'l-5',
      title: {
        en: '5. 3D Cutaway Human Eye: How Our Eyes Capture Light!',
        id: '5. Anatomi 3D Cutaway Mata Manusia: Cara Mata Melihat!',
      },
      badge: { en: 'Lesson 5 • Human Vision', id: 'Pelajaran 5 • Bagian Mata' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik B • Organ Penglihatan Manusia',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik B • Bagian Luar & Dalam Mata',
      },
      diagramId: 'light-eye-cutaway-3d',
      body: {
        en: 'Your eye is nature’s most extraordinary living camera! Outer shields — eyebrows (alis), eyelids (kelopak mata), eyelashes (bulu mata), and tear glands — guard against sweat and dust. Inside, light travels straight through 6 coordinated optical parts: (1) Clear curved CORNEA focuses incoming rays, (2) colorful IRIS adjusts (3) the dark PUPIL opening like a camera shutter, (4) flexible crystalline LENS fine-tunes sharp focus onto (5) the light-sensitive RETINA screen at the back, and (6) the OPTIC NERVE zips electrical signals to your brain so you recognize faces, colors, and words instantaneously!',
        id: 'Matamu adalah kamera hidup paling canggih di alam! Pelindung luar — alis, kelopak mata, bulu mata, dan kelenjar air mata — menjaga mata dari keringat dan debu. Di bagian dalam, cahaya melaju lurus melewati 6 bagian utama: (1) KORNEA bening meneruskan & mulai memfokuskan cahaya, (2) IRIS berwarna mengatur besar-kecil (3) PUPIL seperti rana kamera, (4) LENSA MATA mencembung/memipih (daya akomodasi) untuk memfokuskan bayangan tepat di (5) RETINA, lalu (6) SARAF OPTIK mengirim sinyal ke otak sehingga kamu langsung mengenali bentuk dan warna!',
      },
      comparisonTable: {
        title: { en: '6 Inner Optical Parts of the Human Eye', id: '6 Bagian Utama Mata Bagian Dalam & Fungsinya' },
        headers: [
          { en: 'Eye Part', id: 'Bagian Mata' },
          { en: 'Main Function', id: 'Fungsi Utama' },
        ],
        rows: [
          [
            { en: '1. Cornea (Kornea)', id: '1. Kornea' },
            { en: 'Clear transparent front dome protecting the eye and bending incoming light inward', id: 'Selaput bening pelindung depan yang meneruskan dan memfokuskan cahaya masuk' },
          ],
          [
            { en: '2. Iris (Selaput Pelangi)', id: '2. Iris' },
            { en: 'Colored muscular ring (brown/black/blue) that automatically widens or narrows the pupil', id: 'Cincin otot pemberi warna mata yang otomatis mengatur lebar-sempitnya pupil' },
          ],
          [
            { en: '3. Pupil (Anak Mata)', id: '3. Pupil' },
            { en: 'Central dark opening controlling light volume: SHRINKS in bright sun, WIDENS in dark rooms!', id: 'Celah hitam pengatur jumlah cahaya masuk: MENGECIL di tempat terang, MELEBAR di tempat gelap!' },
          ],
          [
            { en: '4. Eye Lens (Lensa Mata)', id: '4. Lensa Mata' },
            { en: 'Flexible clear lens that changes thickness (accommodation) to focus near & far objects sharply', id: 'Lensa bening lentur yang bisa menebal/menipis (daya akomodasi) untuk memfokuskan benda dekat/jauh' },
          ],
          [
            { en: '5. Retina (Selaput Jala)', id: '5. Retina' },
            { en: 'Light-sensitive inner screen at the back wall receiving upside-down sharp images', id: 'Layar peka cahaya di dinding belakang tempat jatuhnya bayangan benda secara tajam' },
          ],
          [
            { en: '6. Optic Nerve (Saraf Optik)', id: '6. Saraf Optik' },
            { en: 'High-speed nerve cable carrying visual signals to the brain (which flips images upright!)', id: 'Kabel saraf pengirim sinyal bayangan ke otak agar kita melihat benda secara tegak dan jelas!' },
          ],
        ],
      },
      miniActivity: {
        title: { en: 'Safe Mirror Pupil Reflex Check', id: 'Uji Refleks Pupil di Depan Cermin' },
        materials: { en: 'A bathroom mirror and room light switch (NEVER shine a bright torch directly into eyes!)', id: 'Cermin kamar mandi dan sakelar lampu ruangan (JANGAN pernah menyorot senter langsung ke mata!)' },
        steps: [
          { en: 'Stand near a mirror in a slightly dim room for 10 seconds and notice how WIDE your dark pupil looks.', id: 'Berdiri di depan cermin saat ruangan agak redup selama 10 detik dan amati ukuran pupil hitammu yang MELEBAR.' },
          { en: 'Switch ON the normal overhead room light and watch your iris instantly shrink your pupil smaller!', id: 'Nyalakan lampu ruangan biasa dan amati irismu seketika mengecilkan ukuran pupil!' },
          { en: 'Explain why: Your iris protects the delicate retina from getting too much bright light!', id: 'Jelaskan alasannya: Iris melindungi retina yang peka agar tidak menerima terlalu banyak cahaya menyilaukan!' },
        ],
      },
      realWorldExample: {
        en: 'When you walk from a bright sunny playground into a dimly lit cinema, it takes a few seconds to see seats clearly — that is your iris widening your pupil to gather extra light!',
        id: 'Saat masuk dari lapangan terik ke bioskop yang gelap, mata butuh beberapa detik hingga kursi terlihat jelas — itulah proses iris melebarkan pupil untuk menangkap lebih banyak cahaya!',
      },
      funFact: {
        en: 'The image projected onto your retina is actually UPSIDE-DOWN! Your super-smart brain automatically flips it right-side-up in milliseconds so the world always looks upright!',
        id: 'Bayangan benda yang jatuh di retinamu sebenarnya TERBALIK! Otakmu yang super cerdas otomatis membaliknya menjadi tegak dalam sekejap mata!',
      },
      quickCheck: {
        question: {
          en: 'You step outside into bright midday sunlight. How do your Iris and Pupil react automatically?',
          id: 'Kamu keluar rumah menuju terik sinar Matahari siang hari. Bagaimana reaksi otomatis Iris dan Pupil matamu?',
        },
        options: [
          { en: 'The Iris narrows the Pupil (makes it smaller) to prevent too much harsh light hitting the retina.', id: 'Iris mengecilkan ukuran Pupil agar cahaya berlebih tidak menyilaukan dan merusak retina.' },
          { en: 'The Pupil opens as wide as possible.', id: 'Pupil melebar sebesar-besarnya.' },
          { en: 'The Cornea turns completely opaque.', id: 'Kornea berubah menjadi gelap tidak tembus cahaya.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spot on! Bright light → Pupil SHRINKS; dim light → Pupil WIDENS — test it yourself in the Virtual Lab!',
          id: 'Tepat! Cahaya terang → Pupil MENGECIL; cahaya gelap → Pupil MELEBAR — coba langsung di Lab Virtual!',
        },
      },
    },

    // =========================================================================
    // LESSON 6: EYE DISORDERS & HEALTHY VISION HABITS
    // =========================================================================
    {
      id: 'l-6',
      title: {
        en: '6. Common Vision Challenges & Protecting Your Eyes',
        id: '6. Gangguan Penglihatan & Cara Menjaga Kesehatan Mata',
      },
      badge: { en: 'Lesson 6 • Eye Health', id: 'Pelajaran 6 • Kesehatan Mata' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik B • Kesehatan Organ Penglihatan',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik B • Kelainan & Perawatan Mata',
      },
      body: {
        en: 'Sometimes the eyeball shape or lens flexibility changes so light focuses slightly in FRONT of or BEHIND the retina instead of directly on it — causing blurry sight that eyeglasses easily correct! In MYOPIA (Rabun Jauh / Nearsightedness), faraway blackboards look blurry because light focuses in front of the retina — fixed with CONCAVE (minus) lenses! In HYPERMETROPIA (Rabun Dekat / Farsightedness), close text looks blurry because light focuses behind the retina — fixed with CONVEX (plus) lenses! Building smart reading and screen habits protects your precious eyes for life!',
        id: 'Terkadang bentuk bola mata atau kelenturan lensa berubah sehingga bayangan jatuh di DEPAN atau di BELAKANG retina — menyebabkan penglihatan buram yang mudah dibantu kacamata! Pada MIOPI (Rabun Jauh), tulisan papan tulis jauh tampak buram karena bayangan jatuh di depan retina — dibantu lensa CEKUNG (minus)! Pada HIPERMETROPI (Rabun Dekat), bacaan dekat tampak buram karena bayangan jatuh di belakang retina — dibantu lensa CEMBUNG (plus)! Kebiasaan membaca & memakai layar yang sehat melindungi matamu seumur hidup!',
      },
      comparisonTable: {
        title: { en: 'Eye Disorders & Corrective Lenses', id: 'Gangguan Mata & Lensa Kacamata Pembantunya' },
        headers: [
          { en: 'Vision Condition', id: 'Gangguan Penglihatan' },
          { en: 'What Looks Blurry?', id: 'Gejala Utama' },
          { en: 'How Eyeglasses Help', id: 'Lensa Kacamata Pembantu' },
        ],
        rows: [
          [
            { en: 'Myopia (Rabun Jauh)', id: 'Miopi (Rabun Jauh)' },
            { en: 'Distant objects (whiteboard/signs); light focuses IN FRONT of retina', id: 'Benda jauh buram (papan tulis); bayangan jatuh DI DEPAN retina' },
            { en: 'Concave (Minus / −) lens spreads rays onto retina', id: 'Lensa Cekung (Minus / −) memundurkan bayangan tepat ke retina' },
          ],
          [
            { en: 'Hypermetropia (Rabun Dekat)', id: 'Hipermetropi (Rabun Dekat)' },
            { en: 'Nearby books/text; light focuses BEHIND retina', id: 'Tulisan dekat buram; bayangan jatuh DI BELAKANG retina' },
            { en: 'Convex (Plus / +) lens focuses rays forward onto retina', id: 'Lensa Cembung (Plus / +) memajukan bayangan tepat ke retina' },
          ],
          [
            { en: 'Presbyopia (Mata Tua)', id: 'Presbiopi (Mata Tua)' },
            { en: 'Both near & far blur with age as lens stiffens', id: 'Dekat & jauh kabur pada usia lanjut karena otot lensa melemah' },
            { en: 'Bifocal / progressive double lens (+ and −)', id: 'Kacamata berlensa rangkap (cekung & cembung)' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '⏱️',
          label: { en: 'The Doctor-Approved 20–20–20 Screen Rule!', id: 'Aturan Layar Sehat 20–20–20!' },
          detail: {
            en: 'Every 20 MINUTES on a tablet/laptop, look at something 20 FEET (~6 meters) away for 20 SECONDS to relax your tiny focusing eye muscles!',
            id: 'Setiap 20 MENIT menatap layar gawai/laptop, pandanglah objek jauh berjarak ~6 meter selama 20 DETIK agar otot lensa matamu rileks!',
          },
        },
        {
          emoji: '🥕',
          label: { en: '5 Daily Eye-Care Super Habits', id: '5 Kebiasaan Emas Penjaga Mata' },
          detail: {
            en: '1) Keep books ~30 cm from eyes, 2) Read in bright light (never lying down in the dark!), 3) Eat Vitamin A foods (carrots, papaya, spinach, sweet potato), 4) Play outdoors daily, 5) Never rub eyes with dirty hands!',
            id: '1) Jarak baca buku ±30 cm, 2) Membaca di ruangan terang (jangan sambil tiduran di tempat gelap!), 3) Makan makanan kaya Vitamin A (wortel, pepaya, bayam, ubi), 4) Bermain di luar ruangan, 5) Jangan mengucek mata dengan tangan kotor!',
          },
        },
      ],
      realWorldExample: {
        en: 'Eye doctors found kids who spend at least 1–2 hours playing outdoors in natural daylight each day have a much lower risk of developing nearsightedness (myopia)!',
        id: 'Dokter mata menemukan anak-anak yang aktif bermain di luar ruangan di bawah cahaya alami 1–2 jam per hari memiliki risiko jauh lebih rendah terkena rabun jauh (miopi)!',
      },
      funFact: {
        en: 'You blink about 15 to 20 times every minute — over 20,000 times a day — to wipe dust away and spread fresh moisturizing tears over your cornea!',
        id: 'Kamu berkedip sekitar 15–20 kali per menit — lebih dari 20.000 kali sehari — untuk menyapu debu dan membasahi kornea dengan air mata!',
      },
      quickCheck: {
        question: {
          en: 'Budi sits in the back row and sees the classroom whiteboard blurry, though his notebook up close is crystal clear. What lens helps Budi?',
          id: 'Budi duduk di bangku belakang dan tulisan di papan tulis tampak buram, padahal buku tulis di dekatnya jelas sekali. Lensa apa yang membantu Budi?',
        },
        options: [
          { en: 'Concave (Minus / −) lenses for Myopia (Rabun Jauh).', id: 'Kacamata Lensa Cekung (Minus / −) untuk membantu Rabun Jauh (Miopi).' },
          { en: 'Opaque black cardboard lenses.', id: 'Lensa kardus hitam opak.' },
          { en: 'A wooden prism.', id: 'Prisma dari kayu.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Correct! Clear near + blurry far = Myopia (Rabun Jauh), cleanly corrected with Concave (Minus) lenses!',
          id: 'Tepat! Dekat jelas + jauh buram = Miopi (Rabun Jauh), dibantu dengan kacamata Lensa Cekung (Minus)!',
        },
      },
    },

    // =========================================================================
    // LESSON 7: OPTICAL INVENTIONS & CAMBRIDGE FAIR-TEST SHADOW ENQUIRY
    // =========================================================================
    {
      id: 'l-7',
      title: {
        en: '7. Optical Inventions & Fair-Test Shadow Investigation',
        id: '7. Alat Optik Canggih & Investigasi Uji Adil Bayangan',
      },
      badge: { en: 'Lesson 7 • STEM & Fair Test', id: 'Pelajaran 7 • Alat Optik & Uji Adil' },
      standardTag: {
        en: 'Cambridge Scientific Enquiry (5TWSp & 6TWSm) • Merdeka STEM',
        id: 'Cambridge Scientific Enquiry (Uji Adil) • Aplikasi Alat Optik',
      },
      body: {
        en: 'Humans harness reflection and refraction to build amazing OPTICAL INSTRUMENTS (Alat Optik) that extend our eyesight! A MAGNIFYING GLASS (Lup) uses a single convex lens to enlarge tiny insect wings; a MICROSCOPE stacks lenses to see plant stomata & cells; a TELESCOPE gathers dim starlight from distant galaxies; and a CAMERA focuses light onto a digital sensor just like your eyeball’s retina! In Cambridge Science, you can test optical patterns scientifically using a FAIR TEST — changing ONLY ONE variable at a time!',
        id: 'Manusia memanfaatkan pemantulan dan pembiasan untuk menciptakan ALAT OPTIK hebat! KACA PEMBESAR (Lup) memakai satu lensa cembung untuk mengamati sayap serangga; MIKROSKOP menggabungkan lensa untuk melihat stomata dan sel tumbuhan; TELESKOP mengumpulkan cahaya redup bintang jauh; dan KAMERA memfokuskan cahaya ke sensor persis seperti retina matamu! Dalam sains Cambridge, kita menguji pola cahaya secara ilmiah lewat UJI ADIL — hanya mengubah SATU variabel saja!',
      },
      comparisonTable: {
        title: { en: 'Sample Cambridge Fair-Test Data: Torch Distance vs. Shadow Height', id: 'Contoh Data Uji Adil Cambridge: Jarak Senter vs. Tinggi Bayangan' },
        headers: [
          { en: 'Torch–Puppet Distance (Change)', id: 'Jarak Senter–Wayang (Diubah)' },
          { en: 'Measured Shadow Height (Measure)', id: 'Tinggi Bayangan di Layar (Diukur)' },
          { en: 'Pattern Observed', id: 'Pola yang Teramati' },
        ],
        rows: [
          [
            { en: '10 cm (Very close)', id: '10 cm (Sangat dekat)' },
            { en: '36 cm', id: '36 cm' },
            { en: 'Widest ray cone blocked → TALLEST shadow!', id: 'Sudut sinar terhalang terlebar → Bayangan TERTINGGI!' },
          ],
          [
            { en: '20 cm', id: '20 cm' },
            { en: '24 cm', id: '24 cm' },
            { en: 'Shadow shrinks smoothly as puppet moves away', id: 'Bayangan mengecil teratur saat dijauhkan' },
          ],
          [
            { en: '30 cm', id: '30 cm' },
            { en: '18 cm', id: '18 cm' },
            { en: 'Edges become crisper and more defined', id: 'Tepi bayangan tampak makin tajam dan rapi' },
          ],
          [
            { en: '40 cm (Closest to wall)', id: '40 cm (Paling dekat layar)' },
            { en: '14 cm', id: '14 cm' },
            { en: 'Closest to true puppet size → SMALLEST shadow!', id: 'Mendekati ukuran asli wayang → Bayangan TERKECIL!' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '⚖️',
          label: { en: 'Keep Control Variables Identical!', id: 'Jaga Variabel Kontrol Tetap Sama!' },
          detail: {
            en: 'To make the shadow test 100% FAIR, change ONLY the puppet distance — keep the SAME puppet, SAME flashlight brightness, and SAME total torch-to-wall distance across every trial!',
            id: 'Agar uji bayangan 100% ADIL, ubah HANYA jarak wayang — gunakan wayang yang SAMA, senter yang SAMA, dan jarak total senter ke layar yang SAMA!',
          },
        },
      ],
      realWorldExample: {
        en: 'Try reproducing that exact data table inside Chapter 5’s interactive Virtual Lab right now — slide the distance bar from 10 cm to 40 cm and watch the shadow shrink cleanly!',
        id: 'Coba uji langsung data tabel di atas pada tab 3. Virtual Lab Bab 5 — geser jarak dari 10 cm ke 40 cm dan amati perubahan tinggi bayangannya!',
      },
      funFact: {
        en: 'The James Webb Space Telescope uses 18 gold-coated hexagonal concave mirrors unfolded in space to capture infrared light from the earliest galaxies!',
        id: 'Teleskop Antariksa James Webb memakai 18 cermin cekung heksagonal berlapis emas di luar angkasa untuk menangkap cahaya galaksi paling awal!',
      },
      quickCheck: {
        question: {
          en: 'In a Fair Test measuring how torch distance changes shadow height, what mistake would make the test UNFAIR?',
          id: 'Pada Uji Adil untuk mengukur pengaruh jarak senter terhadap tinggi bayangan, kesalahan mana yang membuat percobaan menjadi TIDAK ADIL?',
        },
        options: [
          { en: 'Swapping to a taller puppet halfway through the experiment while changing distance too.', id: 'Mengganti wayang menjadi yang lebih tinggi di tengah percobaan sekaligus mengubah jarak.' },
          { en: 'Measuring every shadow height in centimeters with the same ruler.', id: 'Mengukur semua tinggi bayangan dalam sentimeter memakai penggaris yang sama.' },
          { en: 'Recording results neatly in a table.', id: 'Mencatat hasil dengan rapi di dalam tabel.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Exactly! Changing TWO variables (both puppet height AND distance) ruins a Fair Test — change ONLY ONE variable!',
          id: 'Tepat! Mengubah DUA variabel sekaligus (tinggi wayang DAN jarak) merusak Uji Adil — ubah SATU variabel saja!',
        },
      },
    },
  ],
  videos: [
    {
      id: 'vid-light-binocs',
      youtubeId: 'd7yTlp4gBTI',
      title: {
        en: 'Light — How Light Travels, Transparent/Opaque & Refraction',
        id: 'Cahaya — Sifat Cahaya, Benda Bening/Gelap & Pembiasan',
      },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '4 min',
      summary: {
        en: 'Dr. Binocs reveals how light zips through space, interacts with transparent, translucent, and opaque objects, and bends through water!',
        id: 'Dr. Binocs menjelaskan bagaimana cahaya melaju, menembus benda bening/buram/gelap, dan mengalami pembiasan di dalam air!',
      },
      watchQuestions: [
        { en: 'What is the difference between transparent, translucent, and opaque objects?', id: 'Apa perbedaan benda transparan, translusen, dan opak?' },
        { en: 'What happens to light when it hits a glass of water with a pencil inside?', id: 'Apa yang terjadi pada cahaya saat mengenai gelas berisi air dan pensil?' },
        { en: 'Name 2 natural light sources and 2 artificial light sources!', id: 'Sebutkan 2 sumber cahaya alami dan 2 sumber cahaya buatan!' },
      ],
    },
    {
      id: 'vid-shadow-binocs',
      youtubeId: 'lOIGOT88Aqc',
      title: {
        en: 'Shadow — How Are Shadows Formed?',
        id: 'Bayangan — Bagaimana Bayangan Terbentuk?',
      },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '4 min',
      summary: {
        en: 'Explore why shadows only appear when opaque objects block straight light rays and how moving the light changes shadow length!',
        id: 'Pelajari mengapa bayangan terbentuk saat benda gelap menghalangi sinar lurus dan bagaimana posisi cahaya mengubah ukuran bayangan!',
      },
      watchQuestions: [
        { en: 'What three things do you always need to create a shadow?', id: 'Tiga hal apa yang selalu dibutuhkan untuk membentuk bayangan?' },
        { en: 'Why does your shadow shrink at 12 noon?', id: 'Mengapa bayanganmu menjadi pendek saat pukul 12 siang?' },
        { en: 'Can a completely transparent piece of glass make a dark shadow?', id: 'Apakah kaca bening transparan bisa membuat bayangan gelap pekat?' },
      ],
    },
  ],
  fairTest: {
    investigationTitle: {
      en: 'Cambridge Fair Test: Shadow Height vs. Torch Distance',
      id: 'Uji Adil Cambridge: Tinggi Bayangan vs. Jarak Senter',
    },
    question: {
      en: 'How does changing the distance between an opaque Wayang puppet and a flashlight affect the height of its shadow on a wall?',
      id: 'Bagaimana perubahan jarak antara wayang kulit (opak) dan senter memengaruhi tinggi bayangannya di dinding?',
    },
    changeVar: {
      en: 'Distance between the torch and the puppet (10 cm, 20 cm, 30 cm, 40 cm)',
      id: 'Jarak antara senter dan wayang (10 cm, 20 cm, 30 cm, 40 cm)',
    },
    measureVar: {
      en: 'Height of the shadow cast on the white wall screen (in centimeters)',
      id: 'Tinggi bayangan yang terbentuk di layar dinding putih (dalam sentimeter)',
    },
    keepSameVars: [
      { en: 'The exact same opaque puppet and same flashlight brightness', id: 'Wayang opak yang sama dan tingkat terang senter yang sama' },
      { en: 'Total distance from the flashlight to the wall screen (e.g. 60 cm)', id: 'Jarak total dari senter ke layar dinding (misal 60 cm)' },
      { en: 'Keep room lighting dim and constant across all trials', id: 'Kondisi keredupan ruangan tetap sama di setiap percobaan' },
    ],
    predictionPrompt: {
      en: 'I predict the shadow grows taller when the puppet is moved closer to the flashlight because it blocks a wider cone of straight light rays.',
      id: 'Aku memprediksi bayangan makin tinggi saat wayang didekatkan ke senter karena menghalangi sudut sinar lurus lebih lebar.',
    },
    conclusion: {
      en: 'Moving an opaque object closer to the light source blocks more diverging straight rays, casting a LARGER shadow; moving it closer to the screen makes a SMALLER, sharper shadow!',
      id: 'Mendekatkan benda opak ke sumber cahaya menghalangi sudut sinar lebih lebar sehingga bayangan LEBIH BESAR; mendekatkannya ke layar membuat bayangan LEBIH KECIL dan tajam!',
    },
  },
  vocab: [
    { termEn: 'Light Source', termId: 'Sumber Cahaya', pronunciation: '/laɪt sɔːrs/', definition: { en: 'An object that produces and emits its own light (e.g., Sun, lamp, firefly).', id: 'Benda yang menghasilkan dan memancarkan cahayanya sendiri (Matahari, lampu, kunang-kunang).' }, example: { en: 'The Sun is our primary natural light source.', id: 'Matahari adalah sumber cahaya alami utama di Bumi.' }, emoji: '☀️' },
    { termEn: 'Ray Diagram', termId: 'Diagram Sinar', pronunciation: '/reɪ ˈdaɪ.ə.ɡræm/', definition: { en: 'Straight ruler lines with arrows showing the exact path light travels from source → object → eye.', id: 'Gambar garis lurus berpanah menunjukkan arah rambat cahaya dari sumber → benda → mata.' }, example: { en: 'Ray diagrams prove how we see non-luminous books.', id: 'Diagram sinar menjelaskan cara kita melihat buku yang tak bercahaya.' }, emoji: '📐' },
    { termEn: 'Transparent', termId: 'Bening / Transparan', pronunciation: '/trænsˈpær.ənt/', definition: { en: 'Material that lets almost 100% of light pass cleanly through with clear visibility.', id: 'Bahan yang meneruskan hampir seluruh cahaya sehingga benda di baliknya tampak jelas.' }, example: { en: 'Clear aquarium glass and pure water are transparent.', id: 'Kaca akuarium dan air jernih bersifat transparan.' }, emoji: '🪟' },
    { termEn: 'Translucent', termId: 'Buram / Translusen', pronunciation: '/trænsˈluː.sənt/', definition: { en: 'Material that lets only some light scatter through dimly, making objects look blurry.', id: 'Bahan yang meneruskan sebagian cahaya secara samar sehingga tampak buram.' }, example: { en: 'Frosted bathroom glass and tracing paper are translucent.', id: 'Kaca es kamar mandi dan kertas kalkir bersifat translusen.' }, emoji: '🌫️' },
    { termEn: 'Opaque', termId: 'Gelap / Opak', pronunciation: '/əʊˈpeɪk/', definition: { en: 'Material that blocks 100% of light rays and casts a crisp dark shadow.', id: 'Bahan yang menghalangi seluruh cahaya sehingga membentuk bayangan gelap.' }, example: { en: 'Cardboard, brick walls, and Wayang Kulit puppets are opaque.', id: 'Kardus, tembok bata, dan Wayang Kulit bersifat opak.' }, emoji: '🚪' },
    { termEn: 'Shadow', termId: 'Bayangan Gelap', pronunciation: '/ˈʃæd.əʊ/', definition: { en: 'A dark region formed behind an opaque object blocking straight rays of light.', id: 'Daerah gelap di belakang benda opak karena sinar lurus terhalang.' }, example: { en: 'Your shadow grows shortest at 12:00 noon.', id: 'Bayanganmu menjadi paling pendek tepat pukul 12 siang.' }, emoji: '🕶️' },
    { termEn: 'Reflection', termId: 'Pemantulan Cahaya', pronunciation: '/rɪˈflek.ʃən/', definition: { en: 'The bouncing of light rays off a surface, where angle of incidence = angle of reflection.', id: 'Pembalikan arah sinar cahaya setelah mengenai permukaan, dengan sudut datang = sudut pantul.' }, example: { en: 'Mirrors and periscopes work by regular reflection.', id: 'Cermin dan periskop bekerja dengan pemantulan teratur.' }, emoji: '🪞' },
    { termEn: 'Convex Mirror', termId: 'Cermin Cembung', pronunciation: '/ˈkɒn.veks ˈmɪr.ər/', definition: { en: 'Outward-curving mirror forming smaller upright images with a wide field of view.', id: 'Cermin melengkung keluar yang membentuk bayangan tegak diperkecil dengan sudut pandang luas.' }, example: { en: 'Car side mirrors and sharp road bends use convex mirrors.', id: 'Kaca spion mobil dan tikungan jalan memakai cermin cembung.' }, emoji: '🚗' },
    { termEn: 'Concave Mirror', termId: 'Cermin Cekung', pronunciation: '/ˈkɒn.keɪv ˈmɪr.ər/', definition: { en: 'Inward-curving mirror that magnifies close objects and focuses light beams.', id: 'Cermin melengkung ke dalam yang memperbesar benda dekat dan memfokuskan sinar.' }, example: { en: 'Dentist mirrors and flashlight reflectors are concave.', id: 'Cermin dokter gigi dan reflektor senter adalah cermin cekung.' }, emoji: '🔦' },
    { termEn: 'Refraction', termId: 'Pembiasan Cahaya', pronunciation: '/rɪˈfræk.ʃən/', definition: { en: 'Bending of light rays when changing speed between two transparent mediums (e.g., air and water).', id: 'Pembelokan arah rambat cahaya saat berpindah antar dua medium bening berbeda kerapatan.' }, example: { en: 'Refraction makes a straight pencil look bent inside water.', id: 'Pembiasan membuat pensil lurus tampak patah di dalam gelas air.' }, emoji: '🥤' },
    { termEn: 'Dispersion', termId: 'Penguraian (Dispersi)', pronunciation: '/dɪˈspɜː.ʃən/', definition: { en: 'Splitting white light into the 7 rainbow spectrum colors (ROYGBIV / MeJiKuHiBiNiU).', id: 'Terurainya cahaya putih menjadi 7 warna spektrum pelangi (Me-Ji-Ku-Hi-Bi-Ni-U).' }, example: { en: 'Raindrops and glass prisms cause rainbow dispersion.', id: 'Tetes hujan dan prisma kaca menyebabkan penguraian warna pelangi.' }, emoji: '🌈' },
    { termEn: 'Cornea & Pupil', termId: 'Kornea & Pupil', pronunciation: '/ˈkɔː.ni.ə ænd ˈpjuː.pəl/', definition: { en: 'The clear front eye dome (cornea) and dark aperture (pupil) adjusted by the iris.', id: 'Selaput bening depan mata (kornea) dan celah masuk cahaya (pupil) yang diatur oleh iris.' }, example: { en: 'Your pupil shrinks in bright sun to protect your retina.', id: 'Pupil mengecil di bawah sinar terik untuk melindungi retina.' }, emoji: '👁️' },
    { termEn: 'Retina & Optic Nerve', termId: 'Retina & Saraf Optik', pronunciation: '/ˈret.ɪ.nə/', definition: { en: 'The light-sensitive screen at the back of the eye and the nerve cable sending signals to the brain.', id: 'Layar peka cahaya di dinding belakang mata beserta saraf pengirim sinyal bayangan ke otak.' }, example: { en: 'The eye lens focuses sharp images right onto the retina.', id: 'Lensa mata memfokuskan bayangan tajam tepat di retina.' }, emoji: '🧠' },
    { termEn: 'Myopia', termId: 'Miopi (Rabun Jauh)', pronunciation: '/maɪˈəʊ.pi.ə/', definition: { en: 'Nearsightedness where distant objects look blurry, corrected with concave (minus) glasses.', id: 'Gangguan mata sulit melihat jauh karena bayangan jatuh di depan retina, dibantu lensa cekung (−).' }, example: { en: 'Outdoor play and the 20-20-20 rule help prevent myopia.', id: 'Bermain di luar ruangan dan aturan 20-20-20 membantu mencegah miopi.' }, emoji: '👓' },
  ],
  quiz: [
    {
      id: 'q-l-1', chapterId: 'light-shadows', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which of the following is NOT a light source (only reflects light)?', id: 'Manakah di bawah ini yang BUKAN sumber cahaya (hanya memantulkan cahaya)?' },
      options: [
        { en: 'The Sun', id: 'Matahari' },
        { en: 'The Moon', id: 'Bulan' },
        { en: 'Glowing fireflies', id: 'Kunang-kunang' },
        { en: 'A lit candle flame', id: 'Nyala api lilin' },
      ],
      correctIndex: 1,
      explanation: { en: 'The Moon makes zero light of its own — it shines only by reflecting sunlight!', id: 'Bulan tidak menghasilkan cahaya sendiri — Bulan bersinar karena memantulkan sinar Matahari!' },
    },
    {
      id: 'q-l-2', chapterId: 'light-shadows', type: 'concept', difficulty: 'Explorer',
      question: { en: 'In a Cambridge ray diagram, how does light travel so you can see a green apple on a table?', id: 'Pada diagram sinar Cambridge, bagaimana lintasan cahaya hingga kamu bisa melihat apel hijau di meja?' },
      options: [
        { en: 'Straight rays travel from the Lamp → bounce off the Apple → straight into your Eyes.', id: 'Sinar lurus dari Lampu → memantul dari Apel → masuk lurus ke Matamu.' },
        { en: 'Rays shoot out of your eyes onto the apple.', id: 'Sinar keluar dari matamu menuju apel.' },
        { en: 'Rays curve in spirals around the apple.', id: 'Sinar melengkung berputar mengelilingi apel.' },
        { en: 'Rays travel from the apple into the lamp only.', id: 'Sinar hanya berjalan dari apel kembali ke lampu.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Always draw straight arrows starting at the light source → reflecting off the object → entering the eye!', id: 'Selalu gambar panah lurus dari sumber cahaya → memantul dari benda → masuk ke mata!' },
    },
    {
      id: 'q-l-3', chapterId: 'light-shadows', type: 'application', difficulty: 'Explorer',
      question: { en: 'Which material creates the DARKEST, sharpest shadow when held in front of a torch?', id: 'Bahan manakah yang membentuk bayangan PALING GELAP dan tajam di depan senter?' },
      options: [
        { en: 'Clear glass sheet (Transparent)', id: 'Kaca bening (Transparan)' },
        { en: 'Thin tracing paper (Translucent)', id: 'Kertas kalkir tipis (Translusen)' },
        { en: 'Thick black cardboard (Opaque)', id: 'Kardus hitam tebal (Opak)' },
        { en: 'Clean water in a jar', id: 'Air jernih di dalam toples' },
      ],
      correctIndex: 2,
      explanation: { en: 'Opaque materials block 100% of light rays, casting crisp dark shadows!', id: 'Benda opak menghalangi 100% cahaya sehingga membentuk bayangan gelap yang tajam!' },
    },
    {
      id: 'q-l-4', chapterId: 'light-shadows', type: 'cambridge-enquiry', difficulty: 'Scientist',
      question: { en: 'Dina moves her hand closer to a flashlight shining on a wall. What happens to the shadow of her hand?', id: 'Dina mendekatkan tangannya ke senter yang diarahkan ke dinding. Apa yang terjadi pada bayangan tangannya?' },
      options: [
        { en: 'The shadow gets BIGGER.', id: 'Bayangan menjadi LEBIH BESAR.' },
        { en: 'The shadow gets SMALLER.', id: 'Bayangan menjadi LEBIH KECIL.' },
        { en: 'The shadow disappears completely.', id: 'Bayangan hilang sama sekali.' },
        { en: 'The shadow turns rainbow-colored.', id: 'Bayangan berubah warna pelangi.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Closer to the torch blocks a wider spread of diverging rays, casting a bigger shadow!', id: 'Semakin dekat ke sumber cahaya, semakin lebar sudut sinar yang terhalang sehingga bayangan makin besar!' },
    },
    {
      id: 'q-l-5', chapterId: 'light-shadows', type: 'concept', difficulty: 'Scientist',
      question: { en: 'A light ray strikes a flat mirror at an angle of 35° from the normal line. At what angle does it reflect?', id: 'Sinar cahaya mengenai cermin datar dengan sudut datang 35° dari garis normal. Berapa sudut pantulnya?' },
      options: [
        { en: '70°', id: '70°' },
        { en: '35°', id: '35°' },
        { en: '90°', id: '90°' },
        { en: '15°', id: '15°' },
      ],
      correctIndex: 1,
      explanation: { en: 'By the Law of Reflection (Cambridge 6Pl.01), Angle of Incidence ALWAYS equals Angle of Reflection (35° = 35°)!', id: 'Sesuai Hukum Pemantulan, sudut datang SELALU sama dengan sudut pantul (35° = 35°)!' },
    },
    {
      id: 'q-l-6', chapterId: 'light-shadows', type: 'application', difficulty: 'Explorer',
      question: { en: 'Which mirror type is installed at blind road corners and vehicle side mirrors to provide a WIDE viewing area?', id: 'Cermin jenis apa yang dipasang di tikungan jalan dan spion kendaraan agar bidang pandang LEBIH LUAS?' },
      options: [
        { en: 'Convex mirror (Cermin cembung)', id: 'Cermin cembung (Convex mirror)' },
        { en: 'Concave mirror (Cermin cekung)', id: 'Cermin cekung (Concave mirror)' },
        { en: 'Opaque cardboard', id: 'Kardus gelap' },
        { en: 'Glass prism', id: 'Prisma kaca' },
      ],
      correctIndex: 0,
      explanation: { en: 'Convex mirrors curve outward, producing smaller upright images with a wide field of view!', id: 'Cermin cembung melengkung keluar, menghasilkan bayangan tegak diperkecil dengan sudut pandang luas!' },
    },
    {
      id: 'q-l-7', chapterId: 'light-shadows', type: 'application', difficulty: 'Scientist',
      question: { en: 'Why do dentists use a small CONCAVE mirror (cermin cekung) to inspect your back teeth up close?', id: 'Mengapa dokter gigi memakai cermin CEKUNG kecil untuk memeriksa gigi bagian dalam dari dekat?' },
      options: [
        { en: 'Because up close, a concave mirror creates an upright, MAGNIFIED image of tiny cavities!', id: 'Karena dari dekat, cermin cekung membentuk bayangan tegak dan DIPERBESAR sehingga lubang kecil jelas terlihat!' },
        { en: 'Because concave mirrors absorb all light.', id: 'Karena cermin cekung menyerap semua cahaya.' },
        { en: 'Because concave mirrors split light into rainbows.', id: 'Karena cermin cekung mengurai cahaya jadi pelangi.' },
        { en: 'Because concave mirrors are completely transparent.', id: 'Karena cermin cekung bening tembus pandang.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Concave mirrors act as close-up magnifiers — super helpful for dentists and makeup mirrors!', id: 'Cermin cekung memperbesar bayangan benda yang sangat dekat — ideal untuk pemeriksaan dokter gigi!' },
    },
    {
      id: 'q-l-8', chapterId: 'light-shadows', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'How does a submarine PERISCOPE let sailors underwater see ships above the waves even though light travels in straight lines?', id: 'Bagaimana PERISKOP kapal selam memungkinkan pelaut melihat kapal di atas ombak padahal cahaya merambat lurus?' },
      options: [
        { en: 'Two flat plane mirrors tilted at 45° reflect straight light rays twice by 90° down to the eye.', id: 'Dua cermin datar miring 45° memantulkan sinar cahaya lurus dua kali sebesar 90° menuju mata.' },
        { en: 'It bends light like flowing water through a hose.', id: 'Periskop melengkungkan cahaya seperti aliran air di selang.' },
        { en: 'It converts light rays into sound echoes.', id: 'Periskop mengubah cahaya menjadi gema bunyi.' },
        { en: 'Ocean waves become opaque.', id: 'Ombak laut menjadi tidak tembus cahaya.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Light stays straight! Two 45° plane mirrors cleanly bounce the straight beam around two 90° turns!', id: 'Cahaya tetap lurus! Dua cermin datar 45° memantulkannya dua kali pada sudut siku-siku!' },
    },
    {
      id: 'q-l-9', chapterId: 'light-shadows', type: 'application', difficulty: 'Scientist',
      question: { en: 'A straight pencil leaning inside a glass of clear water looks broken at the water line. Which property of light causes this?', id: 'Pensil lurus di dalam gelas berisi air jernih tampak patah tepat di permukaan air. Sifat cahaya manakah penyebabnya?' },
      options: [
        { en: 'Refraction (Pembiasan) — light changes speed and bends crossing between water and air.', id: 'Pembiasan (Refraction) — cahaya berubah kecepatan dan membelok antar medium air dan udara.' },
        { en: 'Diffuse reflection (Pemantulan baur).', id: 'Pemantulan baur.' },
        { en: 'Absorption by opaque wood.', id: 'Penyerapan oleh kayu gelap.' },
        { en: 'Gravity bending the pencil.', id: 'Gravitasi membengkokkan pensil.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Refraction bends rays leaving water into air, creating the classic "broken pencil" optical illusion!', id: 'Pembiasan membelokkan sinar cahaya yang keluar dari air ke udara sehingga pensil tampak patah!' },
    },
    {
      id: 'q-l-10', chapterId: 'light-shadows', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which sequence shows the 7 colors of the rainbow spectrum in exact order from least bent (top) to most bent (bottom)?', id: 'Urutan manakah yang menunjukkan 7 warna spektrum pelangi secara tepat dari atas ke bawah?' },
      options: [
        { en: 'Red, Orange, Yellow, Green, Blue, Indigo, Violet (ROYGBIV)', id: 'Merah, Jingga, Kuning, Hijau, Biru, Nila, Ungu (MeJiKuHiBiNiU)' },
        { en: 'Black, White, Red, Blue, Pink, Brown, Grey', id: 'Hitam, Putih, Merah, Biru, Pink, Cokelat, Abu-abu' },
        { en: 'Green, Red, Violet, Yellow, Orange, Blue, Indigo', id: 'Hijau, Merah, Ungu, Kuning, Jingga, Biru, Nila' },
        { en: 'Yellow, Orange, Red, Violet, Blue, Green, Indigo', id: 'Kuning, Jingga, Merah, Ungu, Biru, Hijau, Nila' },
      ],
      correctIndex: 0,
      explanation: { en: 'Remember ROYGBIV in English or Me-Ji-Ku-Hi-Bi-Ni-U in Indonesian!', id: 'Ingat singkatan Me-Ji-Ku-Hi-Bi-Ni-U atau ROYGBIV!' },
    },
    {
      id: 'q-l-11', chapterId: 'light-shadows', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which colored muscular part of the human eye controls how much light enters by making the pupil wider or smaller?', id: 'Bagian mata berwarna manakah yang mengatur banyak sedikitnya cahaya masuk dengan melebarkan atau mengecilkan pupil?' },
      options: [
        { en: 'The Iris (Iris)', id: 'Iris (Selaput pelangi)' },
        { en: 'The Optic Nerve (Saraf optik)', id: 'Saraf optik' },
        { en: 'The Eyebrow (Alis)', id: 'Alis mata' },
        { en: 'The Eyelash (Bulu mata)', id: 'Bulu mata' },
      ],
      correctIndex: 0,
      explanation: { en: 'The Iris acts like a camera aperture ring — narrowing the pupil in bright light and widening it in dim light!', id: 'Iris bertindak seperti diafragma kamera — mengecilkan pupil saat terang dan melebarkan pupil saat redup!' },
    },
    {
      id: 'q-l-12', chapterId: 'light-shadows', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Which light-sensitive inner lining at the back of the eyeball receives the focused image before sending signals via the optic nerve?', id: 'Lapisan peka cahaya di dinding belakang bola mata tempat jatuhnya bayangan sebelum diteruskan saraf optik ke otak adalah:' },
      options: [
        { en: 'Retina', id: 'Retina (Selaput jala)' },
        { en: 'Cornea', id: 'Kornea' },
        { en: 'Eyelid', id: 'Kelopak mata' },
        { en: 'Tear gland', id: 'Kelenjar air mata' },
      ],
      correctIndex: 0,
      explanation: { en: 'The Retina acts like a movie screen/camera sensor capturing sharp images and sending nerve signals to the brain!', id: 'Retina berfungsi seperti layar penangkap bayangan yang lalu mengirim sinyal lewat saraf optik ke otak!' },
    },
    {
      id: 'q-l-13', chapterId: 'light-shadows', type: 'application', difficulty: 'Scientist',
      question: { en: 'Sinta has Myopia (Rabun Jauh) — distant street signs look blurry because light focuses slightly IN FRONT of her retina. Which glasses help her see clearly?', id: 'Sinta mengalami Miopi (Rabun Jauh) sehingga rambu jalan yang jauh tampak buram karena bayangan jatuh di depan retina. Kacamata apa yang membantunya?' },
      options: [
        { en: 'Concave (Minus / −) lenses.', id: 'Kacamata berlensa Cekung (Minus / −).' },
        { en: 'Convex (Plus / +) lenses.', id: 'Kacamata berlensa Cembung (Plus / +).' },
        { en: 'Frosted translucent glass.', id: 'Kaca buram translusen.' },
        { en: 'A solid flat mirror.', id: 'Cermin datar padat.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Myopia (Rabun Jauh) → Concave (−) lens! Hypermetropia (Rabun Dekat) → Convex (+) lens!', id: 'Miopi (Rabun Jauh) dibantu Lensa Cekung (−); Hipermetropi (Rabun Dekat) dibantu Lensa Cembung (+)!' },
    },
    {
      id: 'q-l-14', chapterId: 'light-shadows', type: 'application', difficulty: 'Explorer',
      question: { en: 'What does the doctor-recommended "20–20–20 Rule" mean for protecting your eyes while using a laptop or tablet?', id: 'Apa arti aturan kesehatan mata "20–20–20" saat belajar memakai laptop atau tablet?' },
      options: [
        { en: 'Every 20 minutes, look at an object ~6 m (20 feet) away for 20 seconds to relax eye muscles.', id: 'Setiap 20 menit, pandang objek berjarak ~6 meter (20 kaki) selama 20 detik untuk mengistirahatkan otot mata.' },
        { en: 'Sit 20 millimeters away from the screen in a dark room.', id: 'Menatap layar sedekat 20 milimeter di ruangan gelap.' },
        { en: 'Blink only 20 times per week.', id: 'Berkedip hanya 20 kali dalam seminggu.' },
        { en: 'Read 20 pages while lying upside down.', id: 'Membaca 20 halaman sambil tiduran di tempat gelap.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Looking far away every 20 minutes relaxes your ciliary eye muscles and reduces eye strain!', id: 'Memandang jauh setiap 20 menit melemaskan otot lensa mata sehingga mencegah mata lelah dan miopi!' },
    },
    {
      id: 'q-l-15', chapterId: 'light-shadows', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'Raka tests how Torch–Puppet distance changes shadow height at 10 cm, 20 cm, 30 cm, and 40 cm. Which variables MUST Raka keep the SAME for a Fair Test?', id: 'Raka menguji pengaruh jarak Senter–Wayang (10, 20, 30, 40 cm) terhadap tinggi bayangan. Variabel apa yang WAJIB dijaga SAMA agar Uji Adil?' },
      options: [
        { en: 'The same opaque puppet, the same flashlight, and the same total distance from flashlight to wall.', id: 'Wayang yang sama, senter yang sama, dan jarak total senter ke dinding yang sama.' },
        { en: 'Change to a bigger puppet every single trial.', id: 'Mengganti wayang dengan yang lebih besar tiap percobaan.' },
        { en: 'Move the wall randomly each time.', id: 'Memindah-mindah posisi dinding secara acak.' },
        { en: 'Guess the shadow height without a ruler.', id: 'Menebak tinggi bayangan tanpa penggaris.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Fair Test mastery! Change ONLY the independent variable (torch–puppet distance) while controlling everything else!', id: 'Prinsip Uji Adil! Ubah HANYA satu variabel bebas (jarak senter–wayang) dan jaga semua faktor lain tetap sama!' },
    },
  ],
  trueFalse: [
    { id: 'tf-l-1', statement: { en: 'Light can curve smoothly around a solid brick wall all by itself without any mirrors.', id: 'Cahaya bisa berbelok mengitari tembok bata tebal sendiri tanpa cermin.' }, isTrue: false, explanation: { en: 'FALSE! Light always travels in straight lines unless reflected or refracted.', id: 'SALAH! Cahaya selalu merambat lurus kecuali dipantulkan atau dibiaskan.' } },
    { id: 'tf-l-2', statement: { en: 'Your pupil shrinks smaller in bright sunlight so too much light does not harm your retina.', id: 'Pupil matamu mengecil di bawah sinar Matahari terik agar cahaya berlebih tidak menyilaukan retina.' }, isTrue: true, explanation: { en: 'TRUE! The iris adjusts pupil size automatically — smaller in bright light, wider in dim light!', id: 'BENAR! Iris mengatur ukuran pupil otomatis — mengecil saat terang, melebar saat gelap!' } },
    { id: 'tf-l-3', statement: { en: 'A rainbow forms when white sunlight undergoes dispersion inside millions of tiny raindrops.', id: 'Pelangi terbentuk saat cahaya putih Matahari mengalami penguraian (dispersi) pada jutaan tetes air hujan.' }, isTrue: true, explanation: { en: 'TRUE! Raindrops act like tiny glass prisms separating white light into 7 colors!', id: 'BENAR! Tetes hujan bertindak seperti prisma mini yang memisahkan cahaya putih menjadi 7 warna!' } },
    { id: 'tf-l-4', statement: { en: 'Translucent materials like frosted glass block 100% of light rays.', id: 'Benda translusen seperti kaca es menghalangi 100% sinar cahaya.' }, isTrue: false, explanation: { en: 'FALSE! Translucent materials let SOME light scatter dimly through; OPAQUE materials block 100%!', id: 'SALAH! Benda translusen masih meneruskan sebagian cahaya samar; benda OPAK-lah yang menghalangi 100%!' } },
    { id: 'tf-l-5', statement: { en: 'In a plane mirror, your right hand appears like a left hand (laterally inverted).', id: 'Di cermin datar, tangan kananmu tampak seperti tangan kiri (terbalik kanan–kiri).' }, isTrue: true, explanation: { en: 'TRUE! Plane mirrors produce upright, same-size, laterally inverted images.', id: 'BENAR! Cermin datar menghasilkan bayangan tegak, sama besar, dan tertukar kanan–kiri.' } },
    { id: 'tf-l-6', statement: { en: 'Your outdoor shadow at 12:00 noon is much longer than your shadow at 4:30 PM.', id: 'Bayanganmu di luar ruangan pada pukul 12 siang jauh lebih panjang daripada pukul 4:30 sore.' }, isTrue: false, explanation: { en: 'FALSE! At noon the Sun is overhead, making shadows SHORTEST; late afternoon creates LONG shadows!', id: 'SALAH! Pukul 12 siang Matahari di atas kepala sehingga bayangan TERPENDEK; sore hari bayangan PANJANG!' } },
    { id: 'tf-l-7', statement: { en: 'The Moon is a natural light source just like the Sun and fireflies.', id: 'Bulan adalah sumber cahaya alami persis seperti Matahari dan kunang-kunang.' }, isTrue: false, explanation: { en: 'FALSE! The Moon is non-luminous — it merely reflects sunlight toward Earth!', id: 'SALAH! Bulan tidak menghasilkan cahaya sendiri — Bulan hanya memantulkan cahaya Matahari!' } },
    { id: 'tf-l-8', statement: { en: 'Clear swimming pools appear shallower than they really are because of Refraction.', id: 'Kolam renang berair jernih tampak lebih dangkal daripada aslinya akibat peristiwa Pembiasan (Refraksi).' }, isTrue: true, explanation: { en: 'TRUE! Light bends as it leaves water into air, making the pool floor appear raised!', id: 'BENAR! Cahaya membelok saat keluar dari air ke udara sehingga dasar kolam tampak lebih dangkal!' } },
    { id: 'tf-l-9', statement: { en: 'People with Myopia (Rabun Jauh) are helped by Concave (Minus) eyeglass lenses.', id: 'Penderita Miopi (Rabun Jauh) dibantu dengan kacamata berlensa Cekung (Minus).' }, isTrue: true, explanation: { en: 'TRUE! Concave minus lenses help shift the focal point cleanly back onto the retina!', id: 'BENAR! Lensa cekung (minus) membantu memfokuskan bayangan tepat kembali di retina!' } },
    { id: 'tf-l-10', statement: { en: 'Reading books in a very dark room while lying down is great for keeping your eyes healthy.', id: 'Membaca buku sambil tiduran di kamar yang sangat gelap baik untuk menjaga kesehatan mata.' }, isTrue: false, explanation: { en: 'FALSE! Always sit upright in bright lighting keeping books ~30 cm from your eyes!', id: 'SALAH! Selalu duduk tegak di ruangan cukup terang dengan jarak baca sekitar 30 cm!' } },
  ],
  matchPairs: [
    { id: 'm-l-1', left: { en: 'Transparent (Transparan)', id: 'Transparan (Bening)' }, right: { en: 'Clear aquarium glass & pure water', id: 'Kaca akuarium & air jernih' } },
    { id: 'm-l-2', left: { en: 'Opaque (Opak / Gelap)', id: 'Opak (Gelap)' }, right: { en: 'Wayang Kulit casting sharp dark shadows', id: 'Wayang Kulit pembentuk bayangan tajam' } },
    { id: 'm-l-3', left: { en: 'Convex Mirror (Cembung)', id: 'Cermin Cembung' }, right: { en: 'Car side mirrors & road corner safety', id: 'Kaca spion & pengawas tikungan jalan' } },
    { id: 'm-l-4', left: { en: 'Concave Mirror (Cekung)', id: 'Cermin Cekung' }, right: { en: 'Dentist mirror & torch reflector', id: 'Cermin dokter gigi & reflektor senter' } },
    { id: 'm-l-5', left: { en: 'Refraction (Pembiasan)', id: 'Pembiasan (Refraction)' }, right: { en: 'Pencil looking broken inside water', id: 'Pensil tampak patah dalam air' } },
    { id: 'm-l-6', left: { en: 'Dispersion (Dispersi)', id: 'Dispersi (Penguraian)' }, right: { en: 'Prism splitting white light to ROYGBIV', id: 'Prisma mengurai cahaya jadi pelangi' } },
    { id: 'm-l-7', left: { en: 'Iris & Pupil', id: 'Iris & Pupil' }, right: { en: 'Controls how much light enters the eye', id: 'Mengatur banyak-sedikitnya cahaya masuk' } },
    { id: 'm-l-8', left: { en: 'Retina & Optic Nerve', id: 'Retina & Saraf Optik' }, right: { en: 'Captures image & sends signals to brain', id: 'Menangkap bayangan & kirim sinyal ke otak' } },
  ],
};
