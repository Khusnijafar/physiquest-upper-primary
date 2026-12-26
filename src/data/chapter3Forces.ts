import { Chapter } from '../types/curriculum';

export const CHAPTER_3_FORCES: Chapter = {
  id: 'forces-motion',
  number: 3,
  grade: 4,
  strand: 'physics',
  slug: 'forces-motion-gravity',
  title: {
    en: 'Forces, Motion & Gravity',
    id: 'Gaya, Gerak & Gravitasi',
  },
  subtitle: {
    en: 'Master contact & non-contact forces, force arrows, balanced vs. unbalanced motion, friction, springs & simple machines, Earth vs. Moon gravity, air/water resistance & buoyancy!',
    id: 'Kuasai gaya sentuh & tak sentuh, panah gaya, gaya seimbang vs. tak seimbang, gaya gesek, gaya pegas & pesawat sederhana, gravitasi Bumi vs. Bulan, hambatan udara & gaya apung!',
  },
  gradeTag: {
    en: 'Grade 4 • Cambridge Stage 5–6 Physics (0097)',
    id: 'Kelas 4 SD • IPAS Fisika (Fase B — Bab 3)',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 4 (Fase B) Bab 3: Forces Around Us — Topics A (Influences & Friction), B (Magnets Preview) & C (Gravity & Spring/Elastic Forces)',
    id: 'Kurikulum Merdeka IPAS Kelas 4 (Fase B) Bab 3: Gaya di Sekitar Kita — Topik A (Pengaruh Gaya & Gesek), Topik B (Tarikan/Magnet) & Topik C (Gaya Gravitasi & Pegas)',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Science (0097) Stage 5–6 Physics: Force Diagrams (5Pf.02), Balanced/Unbalanced Forces (6Pf.03), Mass vs. Weight (6Pf.01–02), Friction, Air/Water Resistance & Upthrust (5Pf.01, 6Pf.04)',
    id: 'Cambridge Primary Science (0097) Stage 5–6 Fisika: Diagram Panah Gaya (5Pf.02), Gaya Seimbang/Tak Seimbang (6Pf.03), Massa vs. Berat (6Pf.01–02), Gaya Gesek, Hambatan Udara/Air & Gaya Apung (5Pf.01, 6Pf.04)',
  },
  image: '/images/ch1-forces.jpg',
  themeColor: '#EE7B24',
  accentBg: 'from-[#F69D42] to-[#D95B24]',
  badgeBg: 'bg-[#FFF0DB] text-[#B84710] border-[#EE7B24]',
  emoji: '🚀',
  learningGoals: [
    {
      en: 'List all 5 effects of a force on objects and classify Contact Forces vs. Non-Contact Forces.',
      id: 'Menyebutkan 5 pengaruh gaya pada benda serta mengelompokkan Gaya Sentuh vs. Gaya Tak Sentuh.',
    },
    {
      en: 'Draw & interpret Cambridge Force Diagrams (arrow direction + length) for Balanced and Unbalanced forces.',
      id: 'Menggambar & membaca Diagram Panah Gaya Cambridge (arah + panjang panah) pada gaya seimbang dan tidak seimbang.',
    },
    {
      en: 'Explain when engineers INCREASE friction (brakes, treads) vs. DECREASE friction (oil lubricants, wheels, streamlined hulls).',
      id: 'Menjelaskan kapan gaya gesek DIPERBESAR (rem, alur ban) dan kapan DIPERKECIL (oli pelumas, roda, bodi ramping).',
    },
    {
      en: 'Describe Elastic/Spring Forces (gaya pegas) and how simple machines (levers, ramps, wheels) make pushes easier.',
      id: 'Menjelaskan Gaya Pegas (elastisitas) serta manfaat pesawat sederhana (pengungkit, bidang miring, roda berporos).',
    },
    {
      en: 'Distinguish Mass (kg — constant everywhere!) from Weight (Newtons, N — changes on Earth vs. Moon!) and test Galileo’s fall rule.',
      id: 'Membedakan Massa (kg — tetap di mana saja!) dan Berat (Newton, N — berubah di Bumi vs. Bulan!) serta memahami hukum jatuh benda.',
    },
    {
      en: 'Explain Air Resistance, Water Resistance, Streamlining, and why hollow steel boats float (Upthrust = Weight) while solid steel balls sink!',
      id: 'Menjelaskan Hambatan Udara, Hambatan Air, bentuk ramping (streamlined), serta mengapa kapal baja berongga mengapung (Gaya Apung = Berat)!',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1: 5 EFFECTS OF FORCES & CONTACT VS. NON-CONTACT FORCES
    // =========================================================================
    {
      id: 'f-1',
      title: {
        en: 'What Is a Force? 5 Effects + Contact vs. Non-Contact Forces',
        id: 'Apa Itu Gaya? 5 Pengaruh Gaya + Gaya Sentuh vs. Tak Sentuh',
      },
      badge: { en: 'Physics Basics', id: 'Dasar Fisika' },
      standardTag: {
        en: 'Merdeka Bab 3 Topik A • Cambridge 5Pf.01 Identifying Forces',
        id: 'Merdeka Bab 3 Topik A • Cambridge 5Pf.01 Jenis Gaya',
      },
      body: {
        en: 'A FORCE (Gaya) is any push or pull acting on an object! You cannot see a force directly — you see what it DOES to objects! Scientists measure force strength in NEWTONS (N) using a spring balance called a FORCEMETER (Neraca Pegas / Dinamometer). Every force around us belongs to one of two families: CONTACT FORCES (objects must touch!) or NON-CONTACT FORCES (push or pull across invisible space without touching!).',
        id: 'GAYA (Force) adalah segala bentuk tarikan atau dorongan yang bekerja pada benda! Kita tidak bisa melihat wujud gaya secara langsung — kita melihat PENGARUHNYA pada benda! Ilmuwan mengukur besar gaya dalam satuan NEWTON (N) memakai NERACA PEGAS (Dinamometer). Seluruh gaya terbagi dua kelompok besar: GAYA SENTUH (benda harus bersentuhan!) dan GAYA TAK SENTUH (bekerja dari jarak jauh menembus ruang tanpa menyentuh!).',
      },
      keyPoints: [
        {
          emoji: '⚽',
          label: { en: '5 Super Effects of a Force (Wajib Hafal!)', id: '5 Pengaruh Gaya terhadap Benda (Kurikulum Merdeka)' },
          detail: {
            en: '1) Makes a still object MOVE (kicking a ball); 2) STOPS a moving object (goalkeeper catching); 3) Changes SPEED (pedaling harder); 4) Changes DIRECTION (hitting a badminton shuttlecock); 5) Changes SHAPE (squashing clay or squeezing a sponge)!',
            id: '1) Benda diam jadi BERGERAK (menendang bola); 2) Benda bergerak jadi DIAM (kiper menangkap bola); 3) Mengubah KECEPATAN (mengayuh lebih kuat); 4) Mengubah ARAH gerak (menepis kok bulu tangkis); 5) Mengubah BENTUK benda (membentuk plastisin/tanah liat)!',
          },
        },
        {
          emoji: '📏',
          label: { en: 'Measuring Force: Newton (N) & Forcemeter', id: 'Alat Ukur Gaya: Dinamometer & Satuan Newton (N)' },
          detail: {
            en: 'Named after Sir Isaac Newton! Holding one small apple in your palm requires roughly 1 Newton (1 N) of upward support force against Earth’s gravity.',
            id: 'Diambil dari nama Sir Isaac Newton! Menahan satu buah apel kecil di telapak tangan kira-kira membutuhkan gaya sebesar 1 Newton (1 N)!',
          },
        },
      ],
      comparisonTable: {
        title: {
          en: 'Contact Forces vs. Non-Contact Forces (Gaya Sentuh vs. Tak Sentuh)',
          id: 'Tabel Pembeda: Gaya Sentuh vs. Gaya Tak Sentuh',
        },
        headers: [
          { en: 'Force Family', id: 'Kelompok Gaya' },
          { en: 'Must Objects Touch?', id: 'Harus Bersentuhan?' },
          { en: 'Examples in Everyday Life', id: 'Jenis & Contoh Sehari-hari' },
        ],
        rows: [
          [
            { en: '🤝 Contact Forces (Gaya Sentuh)', id: '🤝 Gaya Sentuh' },
            { en: 'YES — direct physical touch required', id: 'YA — kedua benda wajib bersentuhan' },
            { en: 'Muscular Push/Pull (gaya otot), Friction (gesek), Spring/Elastic (pegas), Normal Support & Upthrust (apung)', id: 'Gaya Otot (mendorong meja), Gaya Gesek (rem), Gaya Pegas (ketapel), Gaya Normal & Gaya Apung' },
          ],
          [
            { en: '✨ Non-Contact Forces (Gaya Tak Sentuh)', id: '✨ Gaya Tak Sentuh' },
            { en: 'NO — acts invisibly across a gap or empty space!', id: 'TIDAK — bekerja jarak jauh tanpa bersentuhan!' },
            { en: 'Gravity (apple falling, Moon orbiting), Magnetic Force (fridge magnet), Static Electricity (balloon lifting hair!)', id: 'Gaya Gravitasi (apel jatuh, orbit Bulan), Gaya Magnet (kompas), Gaya Listrik Statis (penggaris plastik menarik potongan kertas!)' },
          ],
        ],
      },
      realWorldExample: {
        en: 'When Indonesian pottery artisans in Kasongan (Yogyakarta) shape spinning wet clay into decorative vases, their muscular contact force changes the clay’s SHAPE!',
        id: 'Saat perajin gerabah di Kasongan (Yogyakarta) membentuk tanah liat basah menjadi guci indah, gaya otot tangan mereka mengubah BENTUK benda!',
      },
      funFact: {
        en: 'Rub a plastic ruler briskly on dry hair and hold it near tiny paper bits — NON-CONTACT electrostatic force lifts the paper right off the table like magic!',
        id: 'Gosokkan penggaris plastik pada rambut kering lalu dekatkan ke potongan kertas kecil — gaya listrik statis TAK SENTUH langsung mengangkat kertas tanpa menyentuhnya!',
      },
      quickCheck: {
        question: {
          en: 'Which pair lists ONLY Non-Contact Forces that work across space without touching?',
          id: 'Pasangan manakah yang HANYA berisi Gaya Tak Sentuh (bekerja tanpa bersentuhan)?',
        },
        options: [
          { en: 'Gravity & Magnetic Force (Gravitasi & Magnet)', id: 'Gaya Gravitasi & Gaya Magnet' },
          { en: 'Friction & Muscular Push (Gesek & Otot)', id: 'Gaya Gesek & Gaya Otot' },
          { en: 'Spring Force & Upthrust (Pegas & Apung)', id: 'Gaya Pegas & Gaya Apung' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Gravity, Magnetism, and Electrostatic forces all pull or push invisibly across gaps without physical contact!',
          id: 'Gravitasi, Magnet, dan Listrik Statis semuanya bekerja menembus jarak tanpa perlu bersentuhan langsung!',
        },
      },
    },

    // =========================================================================
    // LESSON 2: FORCE DIAGRAMS — BALANCED VS. UNBALANCED FORCES (CAMBRIDGE!)
    // =========================================================================
    {
      id: 'f-2',
      title: {
        en: 'Force Arrows: Balanced vs. Unbalanced Forces',
        id: 'Diagram Panah Gaya: Gaya Seimbang vs. Tidak Seimbang',
      },
      badge: { en: 'Cambridge 5Pf.02 & 6Pf.03', id: 'Fokus Cambridge' },
      standardTag: {
        en: 'Cambridge 5Pf.02 Force Diagrams & 6Pf.03 • Merdeka Gerak',
        id: 'Cambridge 5Pf.02 Diagram Gaya & 6Pf.03 • Merdeka Gerak',
      },
      diagramId: 'forces-arrows-3d',
      body: {
        en: 'In Cambridge Physics, scientists draw FORCE ARROWS on every diagram! Two strict rules apply: (1) the ARROWHEAD points in the direction of the force, and (2) the LENGTH shows its strength (longer arrow = bigger force in Newtons!). When opposite arrows have EQUAL length, forces are BALANCED (Net Force = 0 N) → the object stays still OR keeps gliding at a steady speed. When one arrow is LONGER, forces are UNBALANCED → the object speeds up, slows down, or turns!',
        id: 'Dalam Fisika Cambridge, ilmuwan menggambar PANAH GAYA pada setiap diagram! Dua aturan wajib: (1) UJUNG PANAH menunjuk arah gaya, dan (2) PANJANG PANAH menunjukkan besar gaya (panah makin panjang = gaya makin kuat!). Jika panah berlawanan SAMA PANJANG, gaya disebut SEIMBANG (Resultan = 0 N) → benda tetap diam ATAU melaju lurus dengan kecepatan tetap. Jika satu panah LEBIH PANJANG, gaya TIDAK SEIMBANG → benda dipercepat, diperlambat, atau berbelok!',
      },
      comparisonTable: {
        title: {
          en: 'Balanced vs. Unbalanced Forces Motion Guide',
          id: 'Panduan Gaya Seimbang vs. Gaya Tidak Seimbang pada Gerak',
        },
        headers: [
          { en: 'Force Situation', id: 'Kondisi Gaya' },
          { en: 'Arrow Diagram Clue', id: 'Ciri Panah Gaya' },
          { en: 'What Happens to the Object?', id: 'Akibat pada Gerak Benda' },
        ],
        rows: [
          [
            { en: '⚖️ Balanced (Net = 0 N)', id: '⚖️ Gaya Seimbang (Resultan = 0 N)' },
            { en: 'Opposite arrows EQUAL in length', id: 'Panah berlawanan SAMA panjang' },
            { en: 'Stays completely STILL (e.g., book on desk) OR moves at CONSTANT steady speed!', id: 'Tetap DIAM (buku di meja) ATAU melaju terus dengan KECEPATAN TETAP!' },
          ],
          [
            { en: '🚀 Unbalanced Forward', id: '🚀 Tak Seimbang ke Depan' },
            { en: 'Forward push arrow LONGER than friction arrow', id: 'Panah dorong LEBIH PANJANG dari panah gesekan' },
            { en: 'Object SPEEDS UP (accelerates) in the stronger direction!', id: 'Benda MAKIN CEPAT (dipercepat) ke arah gaya yang lebih kuat!' },
          ],
          [
            { en: '🛑 Unbalanced Backward', id: '🛑 Tak Seimbang ke Belakang' },
            { en: 'Braking/friction arrow LONGER than forward push', id: 'Panah rem/gesekan LEBIH PANJANG dari dorongan' },
            { en: 'Moving object SLOWS DOWN (decelerates) until stopping!', id: 'Benda yang melaju MELAMBAT (diperlambat) hingga berhenti!' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: 'Myth: "A motionless book resting on a flat desk has ZERO forces acting on it!"',
          id: 'Mitos: "Buku yang diam tenang di atas meja tidak mengalami gaya apa pun (0 gaya)!"',
        },
        truth: {
          en: 'Cambridge 6Pf.03 Truth: TWO equal opposite forces act on the book right now — Earth’s downward GRAVITY pulls down, and the desk’s upward NORMAL FORCE pushes up equally so they cancel out (Balanced = 0 N net force)!',
          id: 'Fakta Cambridge 6Pf.03: DUA gaya sama besar sedang bekerja! Gravitasi Bumi menarik buku ke BAWAH dan Gaya Normal meja menahan ke ATAS sama kuat sehingga saling meniadakan (Seimbang = 0 N)!',
        },
      },
      realWorldExample: {
        en: 'During Independence Day tug-of-war (lomba tarik tambang 17 Agustus), when Team A pulls 320 N right and Team B pulls 270 N left, Team A wins with an unbalanced net force of 50 N right!',
        id: 'Pada lomba tarik tambang 17 Agustus, jika Tim A menarik 320 N ke kanan dan Tim B 270 N ke kiri, Tim A menang karena ada resultan gaya tak seimbang 50 N ke kanan!',
      },
      funFact: {
        en: 'An airplane cruising smoothly at 850 km/h in straight level flight actually has BALANCED forces: engine Thrust equals Air Resistance, and wing Lift equals Gravity!',
        id: 'Pesawat terbang yang melesat mulus 850 km/jam pada ketinggian tetap sebenarnya berada pada kondisi GAYA SEIMBANG: gaya dorong mesin = hambatan udara, dan gaya angkat sayap = gravitasi!',
      },
      quickCheck: {
        question: {
          en: 'A science cart is pushed right with 45 N while track friction pushes left with 15 N. What is the Net Force and motion?',
          id: 'Kereta sains didorong ke kanan 45 N sementara gaya gesek lintasan ke kiri 15 N. Berapa resultan gaya dan geraknya?',
        },
        options: [
          { en: '30 N unbalanced force right → Cart accelerates right!', id: 'Resultan 30 N ke kanan (tak seimbang) → Kereta melaju makin cepat ke kanan!' },
          { en: '60 N balanced force → Cart stays still.', id: '60 N seimbang → Kereta diam.' },
          { en: '30 N left → Cart moves backward.', id: '30 N ke kiri → Kereta mundur.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Subtract opposite forces: 45 N right − 15 N left = 30 N unbalanced force to the right!',
          id: 'Kurangkan gaya berlawanan: 45 N ke kanan − 15 N ke kiri = 30 N tak seimbang ke kanan!',
        },
      },
    },

    // =========================================================================
    // LESSON 3: FRICTION — HELPFUL GRIP VS. REDUCING UNWANTED FRICTION
    // =========================================================================
    {
      id: 'f-3',
      title: {
        en: 'Friction: Helpful Grip vs. Reducing Unwanted Drag',
        id: 'Gaya Gesek: Kapan Diperbesar & Kapan Diperkecil?',
      },
      badge: { en: 'Contact Force', id: 'Gaya Sentuh Inti' },
      standardTag: {
        en: 'Merdeka Bab 3 Topik A • Cambridge 5Pf.01 Friction',
        id: 'Merdeka Bab 3 Topik A • Cambridge 5Pf.01 Gaya Gesek',
      },
      body: {
        en: 'Zoom into even a smooth tabletop with a microscope and you will discover tiny rocky hills and valleys! When two surfaces slide past each other, those microscopic bumps snag together — creating FRICTION (Gaya Gesek). Friction ALWAYS pushes in the OPPOSITE direction to motion and converts kinetic energy into HEAT! Rougher surfaces and heavier loads produce stronger friction.',
        id: 'Jika kamu meneropong permukaan meja yang tampak halus memakai mikroskop, terlihat bukit dan lembah mikroskopis! Saat dua permukaan bergesekan, tonjolan mikro itu saling mengait menghasilkan GAYA GESEK. Gaya gesek SELALU berlawanan dengan arah gerak dan mengubah sebagian energi gerak menjadi PANAS! Makin kasar permukaan dan makin berat benda, gaya geseknya makin besar.',
      },
      comparisonTable: {
        title: {
          en: 'When Engineers INCREASE vs. REDUCE Friction (Merdeka IPAS Wajib!)',
          id: 'Kapan Gaya Gesek Menguntungkan (Diperbesar) vs. Merugikan (Diperkecil)?',
        },
        headers: [
          { en: 'Goal', id: 'Tujuan' },
          { en: 'How We Change Friction', id: 'Cara Mengaturnya' },
          { en: 'Everyday Examples', id: 'Contoh Sehari-hari' },
        ],
        rows: [
          [
            { en: '✅ INCREASE Friction (Helpful Grip!)', id: '✅ MEMPERBESAR Gaya Gesek (Menguntungkan)' },
            { en: 'Add rough grooves, rubber pads, cleats, or chalk powder', id: 'Membuat alur kasar, bantalan karet, pul sepatu, atau kapur' },
            { en: 'Bicycle/car brakes, deep tire treads in rain, soccer cleats, striking a matchstick, walking without slipping!', id: 'Rem sepeda/mobil, alur ban anti selip saat hujan, pul sepatu bola, menyalakan korek api, berjalan tidak terpeleset!' },
          ],
          [
            { en: '⚙️ REDUCE Friction (Smooth Speed!)', id: '⚙️ MEMPERKECIL Gaya Gesek (Mengurangi Hambatan/Aus)' },
            { en: 'Add oil lubricants, rolling wheels/ball bearings, wax, or smooth polished surfaces', id: 'Memberi oli pelumas, memasang roda/laher (ball bearing), melicinkan permukaan' },
            { en: 'Oiling a squeaky bike chain, rolling suitcases on wheels, polished playground slides, ice-skating blades!', id: 'Memberi oli rantai sepeda & engsel pintu, roda koper, perosotan taman licin, sepatu seluncur es!' },
          ],
        ],
      },
      realWorldExample: {
        en: 'Notice how rainy-season motorcycle tires in Indonesia have deep carved grooves — they channel rainwater away so rubber keeps high friction grip on wet asphalt!',
        id: 'Perhatikan alur dalam pada ban motor saat musim hujan di Indonesia — alur tersebut membuang air agar karet ban tetap mencengkeram aspal basah dengan gaya gesek tinggi!',
      },
      funFact: {
        en: 'Without ANY friction on Earth, you could not even take a single step forward, hold a pencil, or tie your shoelaces — every knot would instantly slide untied!',
        id: 'Tanpa gaya gesek sama sekali di Bumi, kita tak bisa melangkah maju, memegang pensil, bahkan tali sepatu akan langsung terlepas meluncur!',
      },
      quickCheck: {
        question: {
          en: 'Why do mechanics squirt lubricating oil onto a noisy bicycle chain and gears?',
          id: 'Mengapa montir meneteskan oli pelumas pada rantai dan gir sepeda yang berdecit?',
        },
        options: [
          { en: 'To REDUCE friction so metal parts glide smoothly with less heat and wear!', id: 'Untuk MEMPERKECIL gaya gesek agar logam berputar mulus, tidak cepat panas dan aus!' },
          { en: 'To INCREASE friction so the pedals lock up.', id: 'Untuk MEMPERBESAR gaya gesek agar pedal macet.' },
          { en: 'To turn gravity off.', id: 'Untuk mematikan gravitasi.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Lubricants form a slick film separating tiny metal bumps, cutting friction and unwanted heat!',
          id: 'Pelumas membentuk lapisan licin di antara tonjolan mikro logam sehingga gesekan dan keausan berkurang drastis!',
        },
      },
    },

    // =========================================================================
    // LESSON 4: ELASTIC / SPRING FORCES & SIMPLE MACHINES (MERDEKA TOPIK C!)
    // =========================================================================
    {
      id: 'f-4',
      title: {
        en: 'Elastic Spring Force & Simple Machines That Multiply Force!',
        id: 'Gaya Pegas (Elastis) & Pesawat Sederhana Penolong Gaya!',
      },
      badge: { en: 'Merdeka Topik C', id: 'Merdeka Topik C' },
      standardTag: {
        en: 'Merdeka Bab 3 Topik C Gaya Pegas • Cambridge Applied Forces',
        id: 'Merdeka Bab 3 Topik C Gaya Pegas • Aplikasi Fisika',
      },
      body: {
        en: 'Stretch a rubber band or press down on a bouncy trampoline — it pushes right back to recover its original shape! That restoring push or pull is called ELASTIC / SPRING FORCE (Gaya Pegas). The farther you stretch an elastic spring (up to its safe limit), the stronger the spring force stored inside! Humans also invented SIMPLE MACHINES (Pesawat Sederhana) like levers, wheels, and ramps to multiply our muscular force and make heavy jobs easy!',
        id: 'Tarik karet ketapel atau lompatlah di atas trampolin — benda elastis itu langsung mendorong balik kembali ke bentuk asalnya! Dorongan/tarikan pemulih itulah GAYA PEGAS. Makin jauh karet atau per ditarik (selama belum melampaui batas elastisnya), makin besar gaya pegas yang tersimpan! Manusia juga menciptakan PESAWAT SEDERHANA (pengungkit, roda berporos, bidang miring) untuk meringankan gaya otot saat bekerja!',
      },
      keyPoints: [
        {
          emoji: '🏹',
          label: { en: 'Elastic / Spring Force Around Us', id: 'Pemanfaatan Gaya Pegas Sehari-hari' },
          detail: {
            en: 'Archery bows & slingshots (ketapel) store elastic energy to launch arrows; motorcycle shock absorbers (per/shockbreaker) cushion bumpy roads; click pens, trampolines & spring balances (neraca pegas) all run on spring force!',
            id: 'Busur panah & ketapel menyimpan energi pegas untuk melontarkan anak panah; shockbreaker motor meredam guncangan jalan berlubang; pulpen klik, kasur per & neraca pegas memakai gaya pegas!',
          },
        },
        {
          emoji: '⚖️',
          label: { en: 'Levers (Pengungkit / Tuas)', id: 'Pengungkit / Tuas (Levers)' },
          detail: {
            en: 'A rigid bar pivoting on a fulcrum (titik tumpu) — like a playground seesaw, scissors, bottle opener, or wheelbarrow — lets a small push lift a heavy load!',
            id: 'Batang kaku bertumpu pada titik tumpu — seperti jungkat-jungkit, gunting, pembuka botol, dan gerobak dorong — membuat dorongan kecil mampu mengangkat beban berat!',
          },
        },
        {
          emoji: '⛰️',
          label: { en: 'Inclined Planes (Bidang Miring)', id: 'Bidang Miring (Ramps)' },
          detail: {
            en: 'Winding mountain roads in Puncak or Dieng, wheelchair ramps, and stairs trade a slightly longer path for a MUCH smaller pushing force against gravity!',
            id: 'Jalan berkelok pegunungan Puncak/Dieng, jalur kursi roda, dan tangga memperpanjang lintasan sedikit agar gaya dorong melawan gravitasi jauh lebih ringan!',
          },
        },
        {
          emoji: '🛞',
          label: { en: 'Wheels & Pulleys (Roda & Katrol)', id: 'Roda Berporos & Katrol' },
          detail: {
            en: 'Wheels swap high sliding friction for low rolling friction, while flag-pole and water-well pulleys (katrol timba sumur) redirect your pull conveniently downward!',
            id: 'Roda mengubah gesekan geser yang besar menjadi gesekan gelinding yang kecil, sedangkan katrol tiang bendera & timba sumur mengubah arah tarikan jadi lebih mudah ke bawah!',
          },
        },
      ],
      realWorldExample: {
        en: 'When Indonesian cyclists ride over bumpy village speed bumps, the coiled steel spring inside the bike’s front suspension compresses and rebounds using Spring Force to keep handlebars steady!',
        id: 'Saat pesepeda melewati polisi tidur, per baja di garpu depan sepeda memendek lalu memantul berkat Gaya Pegas sehingga setang tetap stabil dan nyaman!',
      },
      funFact: {
        en: 'A kangaroo’s giant leg tendons act like living natural rubber springs — recycling bounce energy with every single hop across the outback!',
        id: 'Tendon kaki kanguru bekerja bagaikan pegas karet alami yang mendaur ulang energi pantulan setiap kali melompat jauh!',
      },
      quickCheck: {
        question: {
          en: 'Why do winding highland roads in Puncak or Dieng spiral gently up the mountain instead of going straight vertically up the cliff?',
          id: 'Mengapa jalan pegunungan di Puncak atau Dieng dibuat berkelok landai (bidang miring) alih-alih lurus terjal menanjak tebing?',
        },
        options: [
          { en: 'An inclined plane reduces the pushing force needed by engines to overcome gravity!', id: 'Bidang miring memperkecil gaya dorong mesin yang diperlukan untuk melawan gravitasi!' },
          { en: 'Winding roads remove gravity completely.', id: 'Jalan berkelok menghilangkan gravitasi sepenuhnya.' },
          { en: 'Engines only run when turning left.', id: 'Mesin hanya menyala saat belok kiri.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Inclined planes make climbing mountains safer and easier by spreading the gravity work over a gentler slope!',
          id: 'Bidang miring membuat kendaraan menanjak lebih ringan dan aman karena gaya yang dibutuhkan lebih kecil!',
        },
      },
    },

    // =========================================================================
    // LESSON 5: GRAVITY, MASS (KG) VS. WEIGHT (N) — EARTH VS. MOON (3D!)
    // =========================================================================
    {
      id: 'f-5',
      title: {
        en: 'Gravity, Mass (kg) vs. Weight (N): Earth vs. Moon!',
        id: 'Gravitasi, Massa (kg) vs. Berat (N): Bumi vs. Bulan!',
      },
      badge: { en: 'Cambridge 6Pf.01–02', id: 'Fisika Cambridge 6Pf' },
      standardTag: {
        en: 'Cambridge 6Pf.01 Mass vs Weight & 6Pf.02 Gravity • Merdeka Topik C',
        id: 'Cambridge 6Pf.01 Massa vs Berat & 6Pf.02 Gravitasi • Merdeka',
      },
      diagramId: 'forces-gravity-moon-3d',
      body: {
        en: 'GRAVITY (Gaya Gravitasi) is the invisible non-contact attraction pulling every object with mass toward Earth’s center — keeping our feet on the floor, oceans in place, and the Moon orbiting Earth! In Cambridge Physics, never mix up MASS and WEIGHT: MASS (kg) is the amount of matter inside you (it stays IDENTICAL on Earth, the Moon, or Mars!), while WEIGHT (Newtons, N) is the pull of gravity on your mass — about Weight (N) ≈ Mass (kg) × 10 on Earth, and 6× LESS on the Moon!',
        id: 'GAYA GRAVITASI adalah gaya tarik tak sentuh yang menarik semua benda bermassa menuju pusat Bumi — menjaga kita tetap berpijak, lautan tak tumpah, dan Bulan tetap mengorbit! Dalam Fisika Cambridge, bedakan MASSA dan BERAT: MASSA (kg) adalah jumlah materi dalam tubuhmu (selalu TETAP di Bumi, Bulan, maupun Mars!), sedangkan BERAT (Newton, N) adalah besar tarikan gravitasi pada massamu — di Bumi Berat (N) ≈ Massa (kg) × 10, sedangkan di Bulan 6× LEBIH RINGAN!',
      },
      comparisonTable: {
        title: {
          en: 'Cambridge Essential: Mass vs. Weight Comparison (42 kg Student)',
          id: 'Perbedaan Wajib Cambridge: Massa vs. Berat (Siswa Bermassa 42 kg)',
        },
        headers: [
          { en: 'Property', id: 'Aspek' },
          { en: '📦 MASS (Massa)', id: '📦 MASSA' },
          { en: '⚖️ WEIGHT (Berat)', id: '⚖️ BERAT (Gaya Berat)' },
        ],
        rows: [
          [
            { en: 'Meaning', id: 'Pengertian' },
            { en: 'Amount of matter packed inside an object', id: 'Jumlah zat/materi di dalam benda' },
            { en: 'Gravitational pull force acting on that mass', id: 'Besar gaya tarik gravitasi pada massa tersebut' },
          ],
          [
            { en: 'Unit & Measuring Tool', id: 'Satuan & Alat Ukur' },
            { en: 'Kilograms (kg) or grams (g) • Balance scale', id: 'Kilogram (kg) / gram (g) • Neraca/timbangan massa' },
            { en: 'Newtons (N) • Forcemeter (Spring balance)', id: 'Newton (N) • Neraca pegas (Dinamometer)' },
          ],
          [
            { en: 'On Earth (g ≈ 10 N/kg)', id: 'Di Bumi (g ≈ 10 N/kg)' },
            { en: '42 kg', id: '42 kg' },
            { en: '420 N (pulls firmly downward!)', id: '420 N (tarikan gravitasi kuat!)' },
          ],
          [
            { en: 'On the Moon (1/6 gravity!)', id: 'Di Bulan (gravitasi 1/6 Bumi!)' },
            { en: 'STILL 42 kg! (Never changes!)', id: 'TETAP 42 kg! (Tidak berubah!)' },
            { en: 'Only 70 N! (Astronaut bounces super high!)', id: 'Hanya 70 N! (Astronot melompat tinggi!)' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: 'Myth: "A heavy bowling ball ALWAYS falls much faster than a light marble because gravity pulls it faster!"',
          id: 'Mitos: "Bola berat SELALU jatuh jauh lebih cepat daripada benda ringan di mana pun juga!"',
        },
        truth: {
          en: 'Galileo & Apollo 15 Moon Proof: On the airless Moon in 1971, astronaut David Scott dropped a heavy hammer and a light falcon feather together — BOTH hit the lunar dust at the EXACT SAME INSTANT! On Earth, feathers only fall slower because of AIR RESISTANCE!',
          id: 'Bukti Galileo & Apollo 15 di Bulan: Tahun 1971 di Bulan yang hampa udara, astronot menjatuhkan palu besi dan bulu elang bersamaan — KEDUANYA menyentuh tanah di DETIK YANG SAMA PERSIS! Di Bumi, bulu jatuh lambat semata-mata karena HAMBATAN UDARA!',
        },
      },
      realWorldExample: {
        en: 'Remember Sir Isaac Newton around 1666: watching an apple fall straight down made him realize the EXACT same gravity force pulls falling apples AND keeps the Moon circling Earth!',
        id: 'Sir Isaac Newton (1666) menyadari dari buah apel jatuh bahwa gaya gravitasi yang sama jugalah yang menahan Bulan tetap mengorbit Bumi tanpa terlempar ke angkasa!',
      },
      funFact: {
        en: 'On giant Jupiter (2.5× stronger gravity than Earth!), a 40 kg student’s mass is STILL 40 kg, yet their weight jumps to a whopping 1,000 Newtons!',
        id: 'Di planet raksasa Jupiter (gravitasi 2,5× Bumi!), massa siswa 40 kg TETAP 40 kg, tetapi beratnya melonjak menjadi 1.000 Newton!',
      },
      quickCheck: {
        question: {
          en: 'Dina has a mass of 30 kg on Earth (Weight ≈ 300 N). If she visits the Moon (1/6 gravity), what are her MASS and WEIGHT?',
          id: 'Dina bermassa 30 kg di Bumi (Berat ≈ 300 N). Jika ia berkunjung ke Bulan (gravitasi 1/6), berapakah MASSA dan BERAT Dina?',
        },
        options: [
          { en: 'Mass stays 30 kg; Weight drops to ~50 N!', id: 'Massa tetap 30 kg; Berat turun menjadi ~50 N!' },
          { en: 'Mass drops to 5 kg; Weight stays 300 N.', id: 'Massa turun jadi 5 kg; Berat tetap 300 N.' },
          { en: 'Both Mass and Weight become 0.', id: 'Massa dan Berat sama-sama jadi 0.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Mass never changes across planets (30 kg), while Weight divides by 6 on the Moon (300 ÷ 6 = 50 N)!',
          id: 'Massa tetap sama di planet mana pun (30 kg), sedangkan Berat di Bulan menjadi 1/6-nya (300 ÷ 6 = 50 N)!',
        },
      },
    },

    // =========================================================================
    // LESSON 6: AIR RESISTANCE, WATER RESISTANCE & STREAMLINED DESIGN
    // =========================================================================
    {
      id: 'f-6',
      title: {
        en: 'Air Resistance, Water Resistance & Streamlined Shapes',
        id: 'Hambatan Udara, Hambatan Air & Desain Ramping (Streamlined)',
      },
      badge: { en: 'Fluid Drag Physics', id: 'Fisika Fluida' },
      standardTag: {
        en: 'Cambridge 5Pf.01 Air & Water Resistance • STEM Engineering',
        id: 'Cambridge 5Pf.01 Hambatan Udara & Air • Rekayasa STEM',
      },
      body: {
        en: 'Friction does not only happen on solid roads — moving through AIR or WATER also creates drag forces! AIR RESISTANCE (Hambatan Udara) pushes against falling skydivers, cyclists, and rockets as they crash through air particles. WATER RESISTANCE (Hambatan Air) slows down swimmers and boats. Larger flat surfaces catch MORE drag (great for parachutes!), while sleek, pointed STREAMLINED shapes slice cleanly through air or water with minimal drag!',
        id: 'Gesekan tidak hanya terjadi di jalan padat — bergerak menembus UDARA atau AIR juga menimbulkan gaya hambat! HAMBATAN UDARA menahan gerak penerjun payung, pesepeda, dan roket saat menabrak partikel udara. HAMBATAN AIR memperlambat perenang dan perahu. Permukaan lebar menangkap hambatan LEBIH BESAR (hebat untuk parasut!), sedangkan bentuk RAMPING meruncing (*streamlined*) membelah udara/air dengan hambatan sangat kecil!',
      },
      keyPoints: [
        {
          emoji: '🪂',
          label: { en: 'Maximizing Air Resistance: Parachutes!', id: 'Memperbesar Hambatan Udara: Parasut!' },
          detail: {
            en: 'Opening a wide parachute canopy massively increases surface area pushing against air particles, creating huge upward air resistance that slows skydivers down for a gentle landing!',
            id: 'Membuka kanopi parasut lebar memperbesar luas permukaan penangkap udara sehingga hambatan udara ke atas sangat besar dan penerjun mendarat pelan aman!',
          },
        },
        {
          emoji: '🚅',
          label: { en: 'Minimizing Drag: Streamlined Biomimicry!', id: 'Memperkecil Hambatan: Desain Streamlined!' },
          detail: {
            en: 'Dolphins, sharks, peregrine falcons, racing cyclists tucked low, fighter jets, and Indonesia’s Whoosh high-speed train all use smooth pointed noses to slice drag!',
            id: 'Lumba-lumba, hiu, elang peregrine, pembalap sepeda membungkuk, pesawat jet, dan kereta cepat Whoosh semuanya memakai bentuk ramping meruncing untuk membelah hambatan!',
          },
        },
      ],
      miniActivity: {
        title: {
          en: 'Cambridge Fair Test Mini-Lab: Paper Parachute Size Race!',
          id: 'Uji Adil 5 Menit: Lomba Ukuran Parasut Kertas / Plastik!',
        },
        materials: {
          en: 'Materials: 2 square plastic/tissue canopies (Small 15×15 cm vs. Large 30×30 cm), 4 equal strings each, 2 identical clay balls (10 g), stopwatch.',
          id: 'Alat & Bahan: 2 kain/plastik persegi (Kecil 15×15 cm vs. Besar 30×30 cm), benang sama panjang, 2 bola plastisin sama berat (10 g), stopwatch.',
        },
        steps: [
          {
            en: 'Tie 4 equal-length strings to the corners of each canopy and attach identical clay weights.',
            id: 'Ikat 4 benang sama panjang di keempat sudut tiap kanopi lalu gantung beban plastisin yang persis sama berat.',
          },
          {
            en: 'Drop BOTH parachutes at the exact same moment from a safe 2-meter height (keep drop height & weight controlled!).',
            id: 'Jatuhkan KEDUA parasut bersamaan dari ketinggian 2 meter (jaga tinggi jatuh & berat beban sama persis!).',
          },
          {
            en: 'Record landing times — the Large canopy floats down MUCH slower because larger surface area creates bigger upward air resistance!',
            id: 'Catat waktu mendarat — parasut Besar turun JAUH lebih lambat karena permukaan lebar menangkap hambatan udara lebih besar!',
          },
        ],
      },
      realWorldExample: {
        en: 'Japan’s Shinkansen and Indonesia’s Whoosh high-speed train nose cone is modeled after the kingfisher bird (burung raja udang), which dives into rivers with almost zero splash or drag!',
        id: 'Moncong kereta cepat Whoosh dan Shinkansen terinspirasi paruh burung raja udang yang menyelam ke sungai nyaris tanpa cipratan dan hambatan!',
      },
      funFact: {
        en: 'Drop a flat sheet of notebook paper and an identical sheet crumpled into a tight ball together — both have the EXACT SAME weight, yet the crumpled ball hits the floor first because of far less air resistance!',
        id: 'Jatuhkan selembar kertas datar dan selembar kertas sama yang diremas bulat — berat keduanya PERSIS SAMA, namun bola kertas jatuh jauh lebih dulu karena hambatan udaranya kecil!',
      },
      quickCheck: {
        question: {
          en: 'Why does a crumpled paper ball hit the floor much faster than an identical flat open sheet of paper dropped from the same height?',
          id: 'Mengapa kertas yang diremas menjadi bola jatuh jauh lebih cepat daripada lembaran kertas datar identik dari tinggi yang sama?',
        },
        options: [
          { en: 'Smaller surface area means MUCH less upward air resistance slowing the ball down!', id: 'Luas permukaan lebih kecil membuat hambatan udara ke atas JAUH lebih kecil!' },
          { en: 'Crumpling paper doubles its mass.', id: 'Meremas kertas menggandakan massanya.' },
          { en: 'Gravity ignores flat paper.', id: 'Gravitasi tidak menarik kertas datar.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Both sheets have the exact same mass and weight — only air resistance changes with surface area!',
          id: 'Keduanya punya massa dan berat persis sama — hanya hambatan udara yang mengecil saat permukaannya sempit!',
        },
      },
    },

    // =========================================================================
    // LESSON 7: UPTHRUST (BUOYANCY) — WHY HUGE STEEL SHIPS FLOAT! (3D!)
    // =========================================================================
    {
      id: 'f-7',
      title: {
        en: 'Upthrust & Floating: Why Do Huge Steel Ships Float?',
        id: 'Gaya Apung (Upthrust): Mengapa Kapal Baja Raksasa Mengapung?',
      },
      badge: { en: 'Cambridge 6Pf.04', id: 'Fisika Cambridge 6Pf.04' },
      standardTag: {
        en: 'Cambridge 6Pf.04 Floating & Sinking (Upthrust vs. Weight) • Nusantara Maritime',
        id: 'Cambridge 6Pf.04 Mengapung & Tenggelam • Kemaritiman Nusantara',
      },
      diagramId: 'forces-buoyancy-3d',
      body: {
        en: 'Drop a solid steel marble into a water tank and it sinks straight to the bottom — yet a massive 50,000-ton steel ferry glides smoothly across Bali Strait! How? Whenever an object enters water, the water pushes UPWARD with a force called UPTHRUST (Gaya Apung / Gaya Archimedes). Whether something floats or sinks depends on a tug-of-war between downward WEIGHT and upward UPTHRUST — and shaping steel into a wide HOLLOW HULL pushes aside huge amounts of water to create giant Upthrust!',
        id: 'Jatuhkan bola baja padat ke tangki air maka langsung tenggelam ke dasar — padahal kapal feri baja seberat ribuan ton mengapung mulus menyeberangi Selat Bali! Kok bisa? Setiap benda masuk air, air mendorong ke ATAS dengan GAYA APUNG (Upthrust / Hukum Archimedes). Mengapung atau tenggelam ditentukan oleh adu kuat BERAT ke bawah vs. GAYA APUNG ke atas — membentuk baja menjadi lambung kapal BERONGGA lebar mendorong banyak air sehingga menghasilkan Gaya Apung raksasa!',
      },
      comparisonTable: {
        title: {
          en: 'Floating vs. Sinking Force Rules (Cambridge 6Pf.04)',
          id: 'Aturan Gaya Mengapung vs. Tenggelam (Cambridge 6Pf.04)',
        },
        headers: [
          { en: 'Behavior in Water', id: 'Keadaan di Air' },
          { en: 'Upthrust vs. Weight Balance', id: 'Perbandingan Gaya Apung vs. Berat' },
          { en: 'Everyday Example', id: 'Contoh Nyata' },
        ],
        rows: [
          [
            { en: '⛵ FLOATS (Mengapung)', id: '⛵ MENGAPUNG' },
            { en: 'Upward UPTHRUST equals downward WEIGHT (Balanced!)', id: 'Gaya Apung ke atas SAMA BESAR dengan Berat ke bawah (Seimbang!)' },
            { en: 'Wooden Pinisi boat, hollow steel ferry, clay shaped like a wide bowl!', id: 'Kapal Pinisi kayu, kapal feri baja berongga, plastisin dibentuk mangkuk perahu!' },
          ],
          [
            { en: '⚓ SINKS (Tenggelam)', id: '⚓ TENGGELAM' },
            { en: 'Downward WEIGHT is GREATER than maximum Upthrust (Unbalanced down!)', id: 'Gaya Berat ke bawah LEBIH BESAR daripada Gaya Apung maksimal!' },
            { en: 'Solid steel ball, stone pebble, tightly rolled ball of modeling clay!', id: 'Bola baja padat, kerikil batu, gumpalan bola plastisin padat!' },
          ],
        ],
      },
      miniActivity: {
        title: {
          en: 'Hands-On Engineering: Make Sinking Clay Float!',
          id: 'Tantangan Insinyur Cilik: Buat Plastisin Tenggelam Jadi Mengapung!',
        },
        materials: {
          en: 'Materials: 1 lump of modeling clay (plastisin), 1 deep bowl of water, small coins/marbles.',
          id: 'Alat & Bahan: 1 gumpalan plastisin, 1 mangkuk besar berisi air, beberapa koin kecil.',
        },
        steps: [
          {
            en: 'Roll the clay into a tight solid ball and drop it in water — observe it SINK straight down (Weight > Upthrust)!',
            id: 'Bentuk plastisin menjadi bola padat lalu masukkan ke air — amati bola langsung TENGGELAM (Berat > Gaya Apung)!',
          },
          {
            en: 'Take the EXACT same clay out (same mass!) and flatten/cup it into a wide hollow boat shape with tall sides.',
            id: 'Ambil plastisin yang SAMA (massa tetap!) lalu bentuk menjadi mangkuk perahu lebar berongga dengan dinding tinggi.',
          },
          {
            en: 'Set it gently on water — IT FLOATS! Now test how many coin passengers your boat can carry before sinking!',
            id: 'Letakkan perlahan di air — LANGSUNG MENGAPUNG! Uji berapa koin penumpang yang bisa diangkut perahumu!',
          },
        ],
      },
      realWorldExample: {
        en: 'Master Bugis-Makassar shipbuilders in South Sulawesi craft curved hollow Phinisi wooden hulls engineered to maximize upthrust while slicing waves smoothly across Indonesia’s archipelago!',
        id: 'Pembuat kapal legendaris Bugis-Makassar di Sulawesi Selatan merancang lambung berongga kapal Pinisi agar memiliki daya apung maksimal sekaligus ramping membelah ombak Nusantara!',
      },
      funFact: {
        en: 'Submarines dive and resurface on command by filling hollow ballast tanks with heavy seawater to SINK (Weight > Upthrust) and blowing water out with air to FLOAT back up!',
        id: 'Kapal selam menyelam dan muncul ke permukaan dengan mengisi tangki balas memakai air laut agar beratnya naik (tenggelam), lalu meniup air keluar pakai udara agar mengapung kembali!',
      },
      quickCheck: {
        question: {
          en: 'A solid ball of modeling clay sinks, yet the EXACT SAME piece of clay reshaped into a wide hollow bowl floats! Why?',
          id: 'Bola plastisin padat tenggelam, tetapi plastisin yang SAMA PERSIS jika dibentuk mangkuk lebar justru mengapung! Mengapa?',
        },
        options: [
          { en: 'The wide hollow shape pushes aside more water, creating greater upward UPTHRUST to balance its weight!', id: 'Bentuk mangkuk berongga mendorong lebih banyak air sehingga menghasilkan GAYA APUNG lebih besar yang menyeimbangkan beratnya!' },
          { en: 'Shaping clay into a bowl makes its mass disappear.', id: 'Membentuk mangkuk menghilangkan massa plastisin.' },
          { en: 'Water only pushes flat bowls upward.', id: 'Air hanya mendorong mangkuk datar.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Cambridge 6Pf.04 mastery: same mass & weight, yet larger displaced water volume creates stronger Upthrust!',
          id: 'Konsep kunci Cambridge 6Pf.04: massa dan berat tetap sama, tetapi rongga udara memindahkan lebih banyak air sehingga Gaya Apung membesar!',
        },
      },
    },
  ],
  videos: [
    {
      id: 'vid-gravity-binocs',
      youtubeId: 'suQDwZcnJdg',
      title: {
        en: 'Gravity — Why Everything Falls Down!',
        id: 'Gravitasi — Mengapa Semua Benda Jatuh ke Bawah!',
      },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '4 min',
      summary: {
        en: 'Join Dr. Binocs to discover what gravity is, how Sir Isaac Newton uncovered its secret, and why planets stay in orbit around the Sun!',
        id: 'Ikuti Dr. Binocs menemukan apa itu gravitasi, bagaimana Sir Isaac Newton mengungkap rahasianya, dan mengapa planet tetap mengorbit Matahari!',
      },
      watchQuestions: [
        { en: 'Which direction does Earth’s gravity always pull objects?', id: 'Ke arah mana gravitasi Bumi selalu menarik benda?' },
        { en: 'What would happen to astronauts and oceans if gravity disappeared?', id: 'Apa yang akan terjadi pada astronot dan lautan jika gravitasi menghilang?' },
        { en: 'How does gravity keep Earth moving around the Sun?', id: 'Bagaimana gravitasi menjaga Bumi tetap mengelilingi Matahari?' },
      ],
    },
    {
      id: 'vid-friction-mocomi',
      youtubeId: 'C7NPD9W0kro',
      title: {
        en: 'What is Friction in Physics?',
        id: 'Apa Itu Gaya Gesek dalam Fisika?',
      },
      channel: 'Mocomi Kids',
      duration: '3 min',
      summary: {
        en: 'Learn why rough surfaces slow things down faster than smooth ones, and see everyday friction in bicycle brakes, shoes, and slides!',
        id: 'Pelajari mengapa permukaan kasar memperlambat gerak lebih cepat daripada permukaan licin, serta contohnya pada rem sepeda, sepatu, dan perosotan!',
      },
      watchQuestions: [
        { en: 'Why do car tires and sports shoes have grooved treads?', id: 'Mengapa ban mobil dan sepatu olahraga memiliki alur bergerigi?' },
        { en: 'When is friction helpful, and when do engineers try to reduce it?', id: 'Kapan gaya gesek bermanfaat, dan kapan insinyur berusaha menguranginya?' },
        { en: 'Which surface lets a rolling toy car travel the farthest?', id: 'Permukaan mana yang membuat mobil mainan meluncur paling jauh?' },
      ],
    },
  ],
  fairTest: {
    investigationTitle: {
      en: 'The Great Ramp Friction Fair Test (Cambridge TWS)',
      id: 'Uji Adil Gaya Gesek di Bidang Miring (Cambridge TWS)',
    },
    question: {
      en: 'How does the surface material on a ramp affect how far a toy car rolls?',
      id: 'Bagaimana jenis permukaan bidang miring memengaruhi seberapa jauh mobil mainan meluncur?',
    },
    changeVar: {
      en: 'ONLY the surface material covering the ramp (smooth plastic, cardboard, towel, sandpaper)',
      id: 'HANYA jenis bahan permukaan papan (plastik licin, kardus, handuk, amplas)',
    },
    measureVar: {
      en: 'Distance the toy car travels from the bottom of the ramp (in centimeters, repeated 3× for reliability!)',
      id: 'Jarak tempuh mobil mainan dari ujung bawah papan (cm, diulang 3× agar data akurat!)',
    },
    keepSameVars: [
      { en: 'The exact same toy car & mass', id: 'Mobil mainan dan massa yang persis sama' },
      { en: 'The exact same ramp height & slope angle', id: 'Tinggi dan kemiringan papan yang sama persis' },
      { en: 'Release gently without pushing from the exact same start line', id: 'Dilepas tanpa didorong dari garis start yang sama' },
    ],
    predictionPrompt: {
      en: 'I predict the toy car will roll farthest on smooth plastic because smooth surfaces create the least friction!',
      id: 'Aku memprediksi mobil akan meluncur paling jauh di plastik licin karena permukaan halus menghasilkan gaya gesek paling kecil!',
    },
    conclusion: {
      en: 'Rougher surfaces produce greater friction opposing motion, slowing the car sooner so it rolls a shorter distance!',
      id: 'Permukaan lebih kasar menghasilkan gaya gesek lebih besar yang melawan gerak, sehingga mobil lebih cepat berhenti dan jaraknya lebih pendek!',
    },
  },
  vocab: [
    {
      termEn: 'Force', termId: 'Gaya', pronunciation: '/fɔːrs/',
      definition: { en: 'A push or pull measured in Newtons (N) that can change speed, direction, or shape.', id: 'Tarikan atau dorongan dalam Newton (N) yang dapat mengubah kecepatan, arah, atau bentuk benda.' },
      example: { en: 'Kicking a football applies a muscular push force.', id: 'Menendang bola memberikan gaya dorong otot.' },
      emoji: '💪',
    },
    {
      termEn: 'Balanced Forces', termId: 'Gaya Seimbang', pronunciation: '/ˈbæl.ənst fɔːr.sɪz/',
      definition: { en: 'Equal opposite forces (Net Force = 0 N) so an object stays still or moves at constant speed.', id: 'Gaya berlawanan yang sama besar (Resultan = 0 N) sehingga benda tetap diam atau bergerak kecepatan tetap.' },
      example: { en: 'A book resting on a table has balanced gravity and normal force.', id: 'Buku diam di atas meja mengalami gaya gravitasi dan gaya normal yang seimbang.' },
      emoji: '⚖️',
    },
    {
      termEn: 'Unbalanced Forces', termId: 'Gaya Tidak Seimbang', pronunciation: '/ʌnˈbæl.ənst/',
      definition: { en: 'Unequal forces causing an object to start moving, speed up, slow down, or change direction.', id: 'Gaya tidak sama besar yang membuat benda mulai bergerak, makin cepat, melambat, atau berbelok.' },
      example: { en: 'Pedaling harder creates an unbalanced forward force.', id: 'Mengayuh lebih kuat menciptakan gaya tak seimbang ke depan.' },
      emoji: '🚀',
    },
    {
      termEn: 'Friction', termId: 'Gaya Gesek', pronunciation: '/ˈfrɪk.ʃən/',
      definition: { en: 'A contact force between rubbing surfaces that opposes motion and produces heat.', id: 'Gaya sentuh antar permukaan yang melawan arah gerak dan menghasilkan panas.' },
      example: { en: 'Friction between tires and asphalt helps bikes brake safely.', id: 'Gaya gesek antara ban dan aspal membantu sepeda mengerem aman.' },
      emoji: '🛞',
    },
    {
      termEn: 'Lubricant', termId: 'Pelumas (Oli)', pronunciation: '/ˈluː.brɪ.kənt/',
      definition: { en: 'A slippery substance like oil or grease used to reduce unwanted friction between moving parts.', id: 'Zat licin seperti oli atau gemuk untuk memperkecil gaya gesek pada komponen bergerak.' },
      example: { en: 'Oil acts as a lubricant on bicycle chains.', id: 'Oli berperan sebagai pelumas pada rantai sepeda.' },
      emoji: '🛢️',
    },
    {
      termEn: 'Spring / Elastic Force', termId: 'Gaya Pegas (Elastis)', pronunciation: '/ɪˈlæs.tɪk fɔːrs/',
      definition: { en: 'The restoring push or pull from stretched or compressed elastic objects like springs and rubber bands.', id: 'Gaya pemulih dari benda elastis seperti per, karet, dan busur saat ditarik atau ditekan.' },
      example: { en: 'A slingshot launches stones using elastic spring force.', id: 'Ketapel melontarkan batu memanfaatkan gaya pegas karet.' },
      emoji: '🏹',
    },
    {
      termEn: 'Gravity', termId: 'Gaya Gravitasi', pronunciation: '/ˈɡræv.ə.ti/',
      definition: { en: 'An invisible non-contact pull attracting objects with mass toward Earth’s center or each other.', id: 'Gaya tarik tak sentuh yang menarik benda bermassa menuju pusat Bumi atau antarbenda.' },
      example: { en: 'Gravity pulls rain drops down and keeps the Moon in orbit.', id: 'Gravitasi menarik air hujan jatuh dan menjaga Bulan tetap mengorbit.' },
      emoji: '🍎',
    },
    {
      termEn: 'Mass', termId: 'Massa', pronunciation: '/mæs/',
      definition: { en: 'The amount of matter inside an object (kg/g) — stays identical on every planet!', id: 'Jumlah zat di dalam benda (kg/g) — nilainya selalu tetap di planet mana pun!' },
      example: { en: 'An astronaut’s mass stays 42 kg on both Earth and the Moon.', id: 'Massa astronot tetap 42 kg baik di Bumi maupun di Bulan.' },
      emoji: '📦',
    },
    {
      termEn: 'Weight (Newtons)', termId: 'Gaya Berat (Newton)', pronunciation: '/weɪt / ˈnjuː.tən/',
      definition: { en: 'The downward pull of gravity on mass, measured in Newtons (N) with a forcemeter.', id: 'Besar tarikan gravitasi pada massa benda, diukur dalam satuan Newton (N) dengan neraca pegas.' },
      example: { en: 'Your weight is 6 times smaller on the Moon than on Earth.', id: 'Beratmu 6 kali lebih kecil di Bulan daripada di Bumi.' },
      emoji: '⚖️',
    },
    {
      termEn: 'Normal Force', termId: 'Gaya Normal (Tumpu)', pronunciation: '/ˈnɔː.məl fɔːrs/',
      definition: { en: 'The upward supporting push from a solid surface balancing gravity on a resting object.', id: 'Gaya dorong ke atas dari permukaan padat yang menahan benda agar tidak jatuh menembus meja.' },
      example: { en: 'A desk exerts an upward normal force on your textbook.', id: 'Meja memberi gaya normal ke atas pada buku pelajaranmu.' },
      emoji: '📚',
    },
    {
      termEn: 'Air Resistance', termId: 'Hambatan Udara', pronunciation: '/eər rɪˈzɪs.təns/',
      definition: { en: 'Drag force caused by air particles pushing against objects moving through the sky.', id: 'Gaya hambat dari partikel udara yang menahan benda bergerak di udara.' },
      example: { en: 'Wide parachutes trap air resistance for safe slow landings.', id: 'Parasut lebar memperbesar hambatan udara agar pendaratan aman.' },
      emoji: '🪂',
    },
    {
      termEn: 'Upthrust', termId: 'Gaya Apung (Archimedes)', pronunciation: '/ˈʌp.θrʌst/',
      definition: { en: 'The upward pushing force exerted by water or fluid on objects placed inside it.', id: 'Gaya dorong ke atas dari air atau cairan yang membuat kapal dapat mengapung.' },
      example: { en: 'Hollow steel ships float when upthrust balances their weight.', id: 'Kapal baja berongga mengapung saat gaya apung menyeimbangkan beratnya.' },
      emoji: '⛵',
    },
    {
      termEn: 'Streamlined', termId: 'Bentuk Ramping', pronunciation: '/ˈstriːm.laɪnd/',
      definition: { en: 'A smooth, pointed body design that slices cleanly through air or water to minimize drag.', id: 'Desain tubuh halus dan meruncing yang membelah udara atau air agar hambatan minimal.' },
      example: { en: 'Dolphins and Whoosh trains use streamlined noses to go fast.', id: 'Lumba-lumba dan kereta Whoosh memakai bentuk ramping agar melaju kencang.' },
      emoji: '🐬',
    },
    {
      termEn: 'Forcemeter', termId: 'Neraca Pegas (Dinamometer)', pronunciation: '/ˈfɔːrs.miː.tər/',
      definition: { en: 'A spring instrument that measures force strength in Newtons (N).', id: 'Alat ukur berpembacaan pegas untuk mengukur besar gaya dalam satuan Newton (N).' },
      example: { en: 'Hang a backpack on a forcemeter to measure its weight in Newtons.', id: 'Gantung tas di neraca pegas untuk mengukur beratnya dalam Newton.' },
      emoji: '📏',
    },
  ],
  quiz: [
    {
      id: 'q-f-1', chapterId: 'forces-motion', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which scientific instrument and unit are used to measure force?', id: 'Alat ukur dan satuan ilmiah manakah yang digunakan untuk mengukur gaya?' },
      options: [
        { en: 'Thermometer and Degrees (°C)', id: 'Termometer dan Derajat (°C)' },
        { en: 'Forcemeter (Spring balance) and Newtons (N)', id: 'Neraca pegas (Dinamometer) dan Newton (N)' },
        { en: 'Ruler and Kilograms (kg)', id: 'Penggaris dan Kilogram (kg)' },
        { en: 'Stopwatch and Liters (L)', id: 'Stopwatch dan Liter (L)' },
      ],
      correctIndex: 1,
      explanation: { en: 'A forcemeter (neraca pegas / dinamometer) measures force in Newtons (N)!', id: 'Neraca pegas (dinamometer) mengukur besar gaya dalam satuan Newton (N)!' },
    },
    {
      id: 'q-f-2', chapterId: 'forces-motion', type: 'application', difficulty: 'Explorer',
      question: { en: 'Why does a football eventually stop rolling across a grassy field?', id: 'Mengapa bola sepak yang ditendang di lapangan rumput akhirnya berhenti menggelinding?' },
      options: [
        { en: 'Because gravity suddenly turns off.', id: 'Karena gravitasi tiba-tiba mati.' },
        { en: 'Because friction between the ball and grass opposes its motion.', id: 'Karena gaya gesek antara bola dan rumput melawan arah geraknya.' },
        { en: 'Because the ball loses its mass.', id: 'Karena massa bola menghilang.' },
        { en: 'Because upthrust pushes it backward.', id: 'Karena gaya apung mendorongnya mundur.' },
      ],
      correctIndex: 1,
      explanation: { en: 'Grass creates friction opposite to the rolling direction, slowing the ball until it stops!', id: 'Rumput menimbulkan gaya gesek yang berlawanan dengan arah gerak bola hingga bola berhenti!' },
    },
    {
      id: 'q-f-3', chapterId: 'forces-motion', type: 'concept', difficulty: 'Explorer',
      question: { en: 'A potter shapes soft wet clay on a spinning wheel into a round flower vase. Which effect of force is shown?', id: 'Seorang perajin membentuk tanah liat lunak menjadi vas bunga bulat. Pengaruh gaya apakah yang ditunjukkan?' },
      options: [
        { en: 'Force can change an object’s SHAPE (Mengubah bentuk benda).', id: 'Gaya dapat mengubah BENTUK benda.' },
        { en: 'Force turns solid clay into gas.', id: 'Gaya mengubah tanah liat menjadi gas.' },
        { en: 'Force creates magnetic poles.', id: 'Gaya menciptakan kutub magnet.' },
        { en: 'Force removes the clay’s weight.', id: 'Gaya menghilangkan berat tanah liat.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Changing an object’s shape (like clay, dough, or springs) is one of the 5 key effects of forces!', id: 'Mengubah bentuk benda (tanah liat, plastisin, pegas) adalah salah satu dari 5 pengaruh utama gaya!' },
    },
    {
      id: 'q-f-4', chapterId: 'forces-motion', type: 'concept', difficulty: 'Scientist',
      question: { en: 'A book rests motionless on a flat desk. Which statement about forces on the book is TRUE?', id: 'Sebuah buku diam di atas meja datar. Pernyataan manakah tentang gaya pada buku yang BENAR?' },
      options: [
        { en: 'There are zero forces acting on the book.', id: 'Tidak ada gaya sama sekali pada buku.' },
        { en: 'Gravity pulls down and the desk pushes up equally (Balanced forces).', id: 'Gravitasi menarik ke bawah dan meja menahan ke atas sama besar (Gaya seimbang).' },
        { en: 'Gravity is stronger than the desk’s upward push.', id: 'Gravitasi lebih besar daripada dorongan ke atas meja.' },
        { en: 'Only friction is acting upward.', id: 'Hanya gaya gesek yang bekerja ke atas.' },
      ],
      correctIndex: 1,
      explanation: { en: 'Even stationary objects have balanced forces! Earth’s gravity equals the desk’s upward normal force.', id: 'Benda diam tetap mengalami gaya seimbang! Gravitasi Bumi ke bawah sama besar dengan gaya normal meja ke atas.' },
    },
    {
      id: 'q-f-5', chapterId: 'forces-motion', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which group contains ONLY Non-Contact Forces (Gaya Tak Sentuh)?', id: 'Kelompok manakah yang HANYA berisi Gaya Tak Sentuh?' },
      options: [
        { en: 'Gravity, Magnetic Force & Electrostatic Force', id: 'Gaya Gravitasi, Gaya Magnet & Gaya Listrik Statis' },
        { en: 'Friction, Muscular Force & Spring Force', id: 'Gaya Gesek, Gaya Otot & Gaya Pegas' },
        { en: 'Upthrust, Normal Force & Friction', id: 'Gaya Apung, Gaya Normal & Gaya Gesek' },
        { en: 'Air Resistance & Water Resistance', id: 'Hambatan Udara & Hambatan Air' },
      ],
      correctIndex: 0,
      explanation: { en: 'Gravity, Magnetism, and Static Electricity all act invisibly across empty space without physical touch!', id: 'Gravitasi, Magnet, dan Listrik Statis ketiganya bekerja jarak jauh tanpa bersentuhan!' },
    },
    {
      id: 'q-f-6', chapterId: 'forces-motion', type: 'application', difficulty: 'Scientist',
      question: { en: 'In a tug-of-war match, Team Red pulls 280 N to the right and Team Blue pulls 230 N to the left. What happens?', id: 'Dalam tarik tambang, Tim Merah menarik 280 N ke kanan dan Tim Biru menarik 230 N ke kiri. Apa yang terjadi?' },
      options: [
        { en: 'Unbalanced 50 N net force to the right → Rope accelerates toward Team Red!', id: 'Gaya tak seimbang 50 N ke kanan → Tali bergerak makin cepat ke arah Tim Merah!' },
        { en: 'Balanced forces → Rope stays completely frozen.', id: 'Gaya seimbang → Tali diam total.' },
        { en: 'Unbalanced 510 N force to the left.', id: 'Gaya tak seimbang 510 N ke kiri.' },
        { en: 'Rope floats upward into the sky.', id: 'Tali melayang ke atas langit.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Opposite forces subtract: 280 N right − 230 N left = 50 N unbalanced force right!', id: 'Gaya berlawanan dikurangkan: 280 N ke kanan − 230 N ke kiri = 50 N tak seimbang ke kanan!' },
    },
    {
      id: 'q-f-7', chapterId: 'forces-motion', type: 'application', difficulty: 'Explorer',
      question: { en: 'Which everyday example shows engineers purposefully INCREASING friction for safety?', id: 'Contoh manakah yang menunjukkan manusia sengaja MEMPERBESAR gaya gesek demi keselamatan?' },
      options: [
        { en: 'Carving deep treads onto rain tires and rubber bicycle brake pads.', id: 'Membuat alur dalam pada ban hujan dan bantalan karet rem sepeda.' },
        { en: 'Squirting lubricating oil onto a bicycle chain.', id: 'Meneteskan oli pelumas pada rantai sepeda.' },
        { en: 'Polishing an ice-skating rink smooth.', id: 'Melicinkan permukaan arena seluncur es.' },
        { en: 'Installing rolling wheels under a heavy suitcase.', id: 'Memasang roda di bawah koper berat.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Tire treads and rubber brake pads increase friction grip so vehicles stop safely without skidding!', id: 'Alur ban dan karet rem memperbesar cengkeraman gaya gesek agar kendaraan berhenti aman tanpa selip!' },
    },
    {
      id: 'q-f-8', chapterId: 'forces-motion', type: 'application', difficulty: 'Explorer',
      question: { en: 'A motorcycle shock absorber (shockbreaker), trampoline, and archery bow all work primarily thanks to which force?', id: 'Shockbreaker motor, trampolin, dan busur panah ketiganya memanfaatkan gaya utama apa?' },
      options: [
        { en: 'Elastic / Spring Force (Gaya Pegas)', id: 'Gaya Pegas (Elastis)' },
        { en: 'Magnetic Repulsion', id: 'Tolakan Magnet' },
        { en: 'Water Resistance', id: 'Hambatan Air' },
        { en: 'Electrostatic Attraction', id: 'Tarikan Listrik Statis' },
      ],
      correctIndex: 0,
      explanation: { en: 'Elastic springs and stretched bowstrings store energy and push/pull back toward their original shape!', id: 'Pegas dan tali busur yang elastis menyimpan energi dan mendorong/menarik kembali ke bentuk semula!' },
    },
    {
      id: 'q-f-9', chapterId: 'forces-motion', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Budi has a mass of 36 kg on Earth (Weight ≈ 360 N). What happens to his MASS and WEIGHT if he stands on the Moon (1/6 gravity)?', id: 'Budi bermassa 36 kg di Bumi (Berat ≈ 360 N). Apa yang terjadi pada MASSA dan BERAT Budi di Bulan (gravitasi 1/6)?' },
      options: [
        { en: 'Mass stays 36 kg; Weight drops to ~60 N!', id: 'Massa tetap 36 kg; Berat turun menjadi ~60 N!' },
        { en: 'Mass becomes 6 kg; Weight stays 360 N.', id: 'Massa jadi 6 kg; Berat tetap 360 N.' },
        { en: 'Both Mass and Weight increase 6×.', id: 'Massa dan Berat sama-sama naik 6×.' },
        { en: 'Mass becomes 0 kg because there is no air.', id: 'Massa jadi 0 kg karena tidak ada udara.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge 6Pf.01: Mass never changes across planets (36 kg), whereas Weight divides by 6 on the Moon (360 ÷ 6 = 60 N)!', id: 'Cambridge 6Pf.01: Massa tak berubah di planet mana pun (36 kg), sedangkan Berat di Bulan menjadi 1/6-nya (360 ÷ 6 = 60 N)!' },
    },
    {
      id: 'q-f-10', chapterId: 'forces-motion', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'On the airless Moon (Apollo 15 test), an astronaut drops a heavy steel hammer and a light feather at the exact same second. Which lands FIRST?', id: 'Di Bulan yang hampa udara (uji Apollo 15), astronot menjatuhkan palu baja berat dan bulu ringan bersamaan. Mana yang menyentuh tanah LEBIH DULU?' },
      options: [
        { en: 'BOTH land at the EXACT SAME instant because there is no air resistance on the Moon!', id: 'KEDUANYA mendarat di DETIK YANG SAMA PERSIS karena tidak ada hambatan udara di Bulan!' },
        { en: 'The heavy hammer lands 10 seconds earlier.', id: 'Palu berat mendarat 10 detik lebih awal.' },
        { en: 'The feather floats upward into space.', id: 'Bulu melayang naik ke angkasa.' },
        { en: 'Neither falls because the Moon has zero gravity.', id: 'Keduanya tidak jatuh karena Bulan tak punya gravitasi.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Without air resistance, gravity accelerates heavy and light objects downward at the exact same rate!', id: 'Tanpa hambatan udara, gravitasi mempercepat benda berat dan ringan ke bawah dengan kecepatan jatuh yang sama persis!' },
    },
    {
      id: 'q-f-11', chapterId: 'forces-motion', type: 'cambridge-enquiry', difficulty: 'Scientist',
      question: { en: 'Alya tests 3 paper parachutes (Small, Medium, Large) dropped from 2 meters. To keep it a FAIR TEST, what MUST she keep identical?', id: 'Alya menguji 3 parasut kertas (Kecil, Sedang, Besar) dari ketinggian 2 meter. Agar UJI ADIL (Fair Test), apa yang HARUS dijaga sama?' },
      options: [
        { en: 'The drop height and mass of the clay figure attached.', id: 'Ketinggian jatuh dan berat beban plastisin yang digantung.' },
        { en: 'The size of the parachute canopy.', id: 'Ukuran kanopi parasut.' },
        { en: 'The landing time measured on the stopwatch.', id: 'Waktu mendarat yang diukur stopwatch.' },
        { en: 'Only the color of the marker pen.', id: 'Hanya warna spidol.' },
      ],
      correctIndex: 0,
      explanation: { en: 'In a Fair Test, change ONLY canopy size, measure landing time, and control drop height + attached load!', id: 'Dalam Fair Test, ubah HANYA ukuran parasut, ukur waktu jatuh, dan kontrol tinggi jatuh + berat beban!' },
    },
    {
      id: 'q-f-12', chapterId: 'forces-motion', type: 'application', difficulty: 'Explorer',
      question: { en: 'Why do dolphins, Olympic swimmers, and the Whoosh bullet train have sleek pointed noses?', id: 'Mengapa lumba-lumba, perenang olimpiade, dan kereta cepat Whoosh memiliki bentuk ramping meruncing?' },
      options: [
        { en: 'Streamlined shapes slice smoothly through water or air, minimizing resistance drag!', id: 'Bentuk ramping (streamlined) membelah air atau udara dengan mulus sehingga hambatan sangat kecil!' },
        { en: 'To maximize friction and slow down.', id: 'Untuk memperbesar gesekan agar melambat.' },
        { en: 'To increase gravity in water.', id: 'Untuk memperbesar gravitasi di air.' },
        { en: 'Purely for decoration with zero physics effect.', id: 'Hanya hiasan tanpa efek fisika.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Streamlined designs drastically lower air resistance and water resistance so movement takes less energy!', id: 'Desain streamlined secara drastis menurunkan hambatan udara dan air sehingga gerak lebih cepat & hemat energi!' },
    },
    {
      id: 'q-f-13', chapterId: 'forces-motion', type: 'application', difficulty: 'Scientist',
      question: { en: 'A solid steel ball sinks in water, yet a huge steel cargo ship floats! Why?', id: 'Bola baja padat tenggelam di air, namun kapal kargo baja raksasa justru mengapung! Mengapa?' },
      options: [
        { en: 'The ship’s wide hollow hull displaces huge water volume, creating enough UPTHRUST to balance its weight!', id: 'Lambung kapal yang lebar dan berongga memindahkan banyak air sehingga GAYA APUNG mampu menyeimbangkan beratnya!' },
        { en: 'Ships are secretly made of clouds.', id: 'Kapal sebenarnya terbuat dari awan.' },
        { en: 'Ocean water turns off gravity under ships.', id: 'Air laut mematikan gravitasi di bawah kapal.' },
        { en: 'Steel balls are heavier than cargo ships.', id: 'Bola baja lebih berat daripada kapal kargo.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge 6Pf.04: Hollow shape displaces much more water so upward Upthrust equals downward Weight!', id: 'Cambridge 6Pf.04: Rongga udara besar mendorong lebih banyak air sehingga Gaya Apung ke atas = Berat ke bawah!' },
    },
    {
      id: 'q-f-14', chapterId: 'forces-motion', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'In a force diagram of a cyclist accelerating (speeding up) to the right, how should the horizontal arrows look?', id: 'Pada diagram gaya pesepeda yang sedang makin cepat (dipercepat) ke kanan, bagaimana panjang panah horizontalnya?' },
      options: [
        { en: 'Forward thrust arrow LONGER than backward friction + air-resistance arrow.', id: 'Panah dorongan ke kanan LEBIH PANJANG dari panah gesekan + hambatan udara ke kiri.' },
        { en: 'Both forward and backward arrows the exact same length.', id: 'Panah ke kanan dan ke kiri sama panjang.' },
        { en: 'Backward resistance arrow LONGER than forward thrust arrow.', id: 'Panah hambatan ke kiri LEBIH PANJANG dari panah dorongan ke kanan.' },
        { en: 'Only a downward gravity arrow is drawn.', id: 'Hanya panah gravitasi ke bawah.' },
      ],
      correctIndex: 0,
      explanation: { en: 'To accelerate forward, forward driving force must be larger (longer arrow) than backward drag forces!', id: 'Agar makin cepat ke depan, panah gaya dorong harus lebih panjang dibanding gaya hambat ke belakang!' },
    },
    {
      id: 'q-f-15', chapterId: 'forces-motion', type: 'application', difficulty: 'Master',
      question: { en: 'An airplane flies straight ahead at a CONSTANT steady speed of 800 km/h at 10 km altitude. Are the forces on the airplane balanced or unbalanced?', id: 'Sebuah pesawat terbang lurus mendatar dengan KECEPATAN TETAP 800 km/jam pada ketinggian tetap. Apakah gaya-gayanya seimbang atau tidak seimbang?' },
      options: [
        { en: 'BALANCED! Forward thrust equals backward air resistance, and upward lift equals downward weight.', id: 'SEIMBANG! Dorongan mesin = hambatan udara, dan gaya angkat sayap = gaya berat ke bawah.' },
        { en: 'Unbalanced because anything moving must have unbalanced forces.', id: 'Tidak seimbang karena semua benda bergerak pasti gayanya tak seimbang.' },
        { en: 'Zero forces act on airplanes in the sky.', id: 'Tidak ada gaya sama sekali pada pesawat di langit.' },
        { en: 'Gravity is stronger than lift during level flight.', id: 'Gravitasi lebih besar dari gaya angkat saat terbang mendatar.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge Master insight: BALANCED forces mean ZERO change in speed or direction — either resting still OR cruising at a constant steady speed!', id: 'Wawasan Master Cambridge: Gaya SEIMBANG berarti tidak ada perubahan kecepatan/arah — bisa diam ATAU melaju lurus dengan kecepatan tetap!' },
    },
  ],
  trueFalse: [
    { id: 'tf-f-1', statement: { en: 'Friction always pushes in the SAME direction as an object is moving.', id: 'Gaya gesek selalu mendorong ke arah yang SAMA dengan arah gerak benda.' }, isTrue: false, explanation: { en: 'FALSE! Friction ALWAYS opposes motion — pushing in the OPPOSITE direction to slow objects down!', id: 'SALAH! Gaya gesek SELALU melawan arah gerak — mendorong ke arah BERLAWANAN!' } },
    { id: 'tf-f-2', statement: { en: 'A smooth icy road creates less friction than a rough gravel road.', id: 'Jalan ber-es yang licin menghasilkan gaya gesek lebih kecil daripada jalan berkerikil kasar.' }, isTrue: true, explanation: { en: 'TRUE! Smooth ice has far smaller surface bumps than rough gravel, producing very low friction.', id: 'BENAR! Es licin memiliki tonjolan mikro sangat kecil dibanding kerikil kasar sehingga gesekannya rendah.' } },
    { id: 'tf-f-3', statement: { en: 'Mass (kg) and Weight (N) mean the exact same thing in physics.', id: 'Massa (kg) dan Berat (N) memiliki arti yang persis sama dalam fisika.' }, isTrue: false, explanation: { en: 'FALSE! Mass is amount of matter (kg, stays constant); Weight is gravity’s pull (Newtons, changes across planets)!', id: 'SALAH! Massa adalah jumlah materi (kg, selalu tetap); Berat adalah tarikan gravitasi (Newton, berubah di planet lain)!' } },
    { id: 'tf-f-4', statement: { en: 'A wider parachute falls slower because it catches more upward air resistance.', id: 'Parasut yang lebih lebar jatuh lebih lambat karena menangkap hambatan udara lebih besar.' }, isTrue: true, explanation: { en: 'TRUE! Larger surface area pushes against more air particles, creating stronger upward drag!', id: 'BENAR! Luas permukaan lebih besar menangkap lebih banyak udara sehingga hambatan udara ke atas makin kuat!' } },
    { id: 'tf-f-5', statement: { en: 'Gravity is a contact force — Earth must touch an airplane to pull it.', id: 'Gravitasi adalah gaya sentuh — Bumi harus menyentuh pesawat agar bisa menariknya.' }, isTrue: false, explanation: { en: 'FALSE! Gravity is a NON-CONTACT force — it pulls across empty space without touching!', id: 'SALAH! Gravitasi adalah gaya TAK SENTUH — bekerja menembus ruang tanpa bersentuhan!' } },
    { id: 'tf-f-6', statement: { en: 'Putting lubricating oil on a squeaky bicycle chain reduces friction and heat.', id: 'Memberi oli pelumas pada rantai sepeda yang berdecit dapat mengurangi gaya gesek dan panas.' }, isTrue: true, explanation: { en: 'TRUE! Oil lubricants smooth contact between metal teeth so friction drops!', id: 'BENAR! Pelumas oli memperlicin kontak logam sehingga gesekan dan panas berkurang!' } },
    { id: 'tf-f-7', statement: { en: 'A resting book on a table has ZERO forces acting on it.', id: 'Buku yang diam tenang di atas meja sama sekali tidak mengalami gaya apa pun.' }, isTrue: false, explanation: { en: 'FALSE! Gravity pulls down AND the table’s Normal Force pushes up equally (Balanced forces)!', id: 'SALAH! Gravitasi menarik ke bawah DAN Gaya Normal meja menahan ke atas sama besar (Gaya seimbang)!' } },
    { id: 'tf-f-8', statement: { en: 'On the airless Moon, a hammer and a feather dropped together hit the ground at the same time.', id: 'Di Bulan yang hampa udara, palu besi dan bulu burung yang dijatuhkan bersamaan menyentuh tanah di saat bersamaan.' }, isTrue: true, explanation: { en: 'TRUE! Proven live during the 1971 Apollo 15 mission — without air resistance, both fall equally fast!', id: 'BENAR! Terbukti pada misi Apollo 15 (1971) — tanpa hambatan udara, keduanya jatuh sama cepat!' } },
    { id: 'tf-f-9', statement: { en: 'Reshaping a sinking ball of clay into a wide hollow boat increases Upthrust so it can float.', id: 'Membentuk bola plastisin yang tenggelam menjadi perahu berongga lebar memperbesar Gaya Apung agar mengapung.' }, isTrue: true, explanation: { en: 'TRUE! Displacing a bigger volume of water generates larger upward Upthrust!', id: 'BENAR! Memindahkan volume air lebih besar menghasilkan Gaya Apung ke atas lebih kuat!' } },
    { id: 'tf-f-10', statement: { en: 'Longer arrows in a Cambridge force diagram represent WEAKER forces.', id: 'Panah yang lebih panjang pada diagram gaya Cambridge melambangkan gaya yang LEBIH LEMAH.' }, isTrue: false, explanation: { en: 'FALSE! Longer arrows ALWAYS represent STRONGER forces (more Newtons)!', id: 'SALAH! Panah lebih panjang SELALU melambangkan gaya yang LEBIH KUAT (lebih banyak Newton)!' } },
  ],
  matchPairs: [
    { id: 'm-f-1', left: { en: 'Gravity (Gravitasi)', id: 'Gaya Gravitasi' }, right: { en: 'Non-contact pull toward Earth’s center', id: 'Gaya tak sentuh menarik benda ke pusat Bumi' } },
    { id: 'm-f-2', left: { en: 'Friction (Gaya Gesek)', id: 'Gaya Gesek' }, right: { en: 'Opposes motion & helps bike brakes stop', id: 'Melawan arah gerak & membantu rem sepeda berhenti' } },
    { id: 'm-f-3', left: { en: 'Air Resistance', id: 'Hambatan Udara' }, right: { en: 'Slows down a wide open parachute', id: 'Memperlambat jatuhnya parasut lebar' } },
    { id: 'm-f-4', left: { en: 'Upthrust (Gaya Apung)', id: 'Gaya Apung' }, right: { en: 'Upward water push keeping steel ships afloat', id: 'Dorongan air ke atas agar kapal mengapung' } },
    { id: 'm-f-5', left: { en: 'Spring Force (Gaya Pegas)', id: 'Gaya Pegas' }, right: { en: 'Elastic push/pull in bows & shock absorbers', id: 'Gaya elastis pada busur panah & shockbreaker' } },
    { id: 'm-f-6', left: { en: 'Forcemeter (Neraca Pegas)', id: 'Neraca Pegas' }, right: { en: 'Instrument measuring force in Newtons (N)', id: 'Alat pengukur besar gaya dalam Newton (N)' } },
    { id: 'm-f-7', left: { en: 'Mass (kg) vs. Weight (N)', id: 'Massa (kg) vs. Berat (N)' }, right: { en: 'Mass stays constant; Weight drops 1/6 on Moon', id: 'Massa selalu tetap; Berat jadi 1/6 di Bulan' } },
    { id: 'm-f-8', left: { en: 'Streamlined Shape', id: 'Bentuk Ramping (Streamlined)' }, right: { en: 'Pointed shape of dolphins & Whoosh train', id: 'Bentuk meruncing lumba-lumba & kereta Whoosh' } },
  ],
};
