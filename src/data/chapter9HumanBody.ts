import { Chapter } from '../types/curriculum';

export const CHAPTER_9_HUMAN_BODY: Chapter = {
  id: 'human-body-systems',
  number: 9,
  grade: 6,
  strand: 'biology',
  slug: 'human-body-systems',
  title: {
    en: 'Human Body Systems & Health',
    id: 'Sistem Tubuh Manusia & Kesehatan',
  },
  subtitle: {
    en: 'Discover how 206 bones, joints & muscles move you, lungs swap O₂/CO₂, intestines absorb nutrients, and your 4-chamber heart beats 100,000× daily!',
    id: 'Pelajari kerja 206 tulang, sendi & otot, paru-paru menukar O₂/CO₂, usus menyerap nutrisi, dan jantung 4 ruang berdetak 100.000× sehari!',
  },
  gradeTag: {
    en: 'Grade 6 • Merdeka IPAS Kls 6 Bab 1 × Cambridge Stage 6 Biology',
    id: 'Kelas 6 SD • Kurikulum Merdeka Bab 1 × Cambridge Stage 6',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 5 Bab 5 & Kelas 6 Bab 1: Sistem Gerak, Pernapasan, Pencernaan, Peredaran Darah & Kesehatan',
    id: 'Kurikulum Merdeka IPAS Kelas 5 Bab 5 & Kelas 6 Bab 1: Bagaimana Kita Hidup & Bagaimana Tubuh Kita Bergerak',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Science (0097) 4Bs.01–05, 5Bs.01–04, 6Bs.01–03 & 6Bp.03–04: Skeleton/Muscles, Digestion, Respiration, Circulation & Immunity',
    id: 'Cambridge Primary Science (0097) 4Bs, 5Bs, 6Bs & 6Bp: Rangka/Otot, Pencernaan, Pernapasan, Peredaran Darah & Imunitas',
  },
  image: '/images/ch-human-body.jpg',
  themeColor: '#C53030',
  accentBg: 'from-[#E55353] to-[#9B2C2C]',
  badgeBg: 'bg-[#FEE2E2] text-[#991B1B] border-[#C53030]',
  emoji: '🫀',
  learningGoals: [
    {
      en: 'Explain how the 206-bone skeleton, 5 joint types (hinge, ball-and-socket, pivot, saddle, gliding), antagonistic muscles, and nerves cooperate to move your body.',
      id: 'Menjelaskan kerja sama 206 tulang rangka, 5 jenis sendi (engsel, peluru, putar, pelana, geser), otot antagonis, dan saraf agar tubuh bergerak.',
    },
    {
      en: 'Trace breathing mechanics through the nose, trachea, bronchi, diaphragm, and microscopic alveoli where O₂ enters blood and CO₂ exits.',
      id: 'Melacak mekanisme pernapasan lewat hidung, trakea, bronkus, diafragma, hingga alveolus tempat pertukaran O₂ dan CO₂.',
    },
    {
      en: 'Follow mechanical & chemical digestion from mouth to large intestine, including villi nutrient absorption and balanced "Isi Piringku" nutrition.',
      id: 'Mengikuti pencernaan mekanis & kimiawi dari mulut hingga usus besar, penyerapan vili usus halus, serta gizi seimbang "Isi Piringku".',
    },
    {
      en: 'Map the 4-chamber human heart, double circulation (pulmonary & systemic loops), arteries vs. veins vs. capillaries, and immune defenses against germs.',
      id: 'Memetakan 4 ruang jantung, peredaran darah kecil & besar, perbedaan arteri–vena–kapiler, serta pertahanan imun tubuh dari kuman.',
    },
    {
      en: 'Design a Cambridge Fair Test measuring wrist pulse (BPM) before and after exercise to explain why heart & breathing rates rise together!',
      id: 'Merancang Uji Adil Cambridge mengukur denyut nadi (BPM) sebelum & sesudah olahraga untuk membuktikan kerja sama jantung dan paru-paru!',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1 — SKELETON, 5 JOINT TYPES & SPINE POSTURE CARE
    // =========================================================================
    {
      id: 'hb-1',
      title: {
        en: '1. Skeletal System, 5 Joint Types & Healthy Spine Care',
        id: '1. Sistem Rangka, 5 Jenis Sendi & Menjaga Tulang Belakang',
      },
      badge: { en: 'IPAS Kls 6 Bab 1', id: 'IPAS Kls 6 Bab 1' },
      standardTag: {
        en: 'Merdeka IPAS Kls 6 Bab 1 Topik A • Cambridge 4Bs.01–03',
        id: 'Merdeka IPAS Kls 6 Bab 1 Topik A • Cambridge 4Bs.01–03',
      },
      body: {
        en: 'Your adult human skeleton has 206 strong living BONES (babies start with ~270 flexible bones that naturally fuse as they grow!). The skeleton does 4 vital jobs: gives your body upright shape, protects delicate inner organs (Skull shields your brain; Ribcage shields your heart & lungs; Spine shields your spinal cord!), stores calcium, and acts as a sturdy passive frame for muscles. Where two bones meet sits a flexible JOINT (Sendi) cushioned by smooth cartilage so bones bend smoothly without grinding!',
        id: 'Rangka manusia dewasa tersusun dari 206 TULANG hidup yang kokoh (bayi lahir dengan ~270 tulang lunak yang menyatu saat tumbuh!). Rangka memiliki 4 tugas vital: membentuk postur tubuh tegak, melindungi organ dalam penting (Tengkorak lindungi otak; Tulang Rusuk lindungi jantung & paru-paru; Tulang Belakang lindungi sumsum saraf!), menyimpan kalsium, dan menjadi alat gerak pasif tempat melekatnya otot. Pertemuan antartulang dihubungkan SENDI agar tubuh bisa menekuk dan berputar luwes!',
      },
      keyPoints: [
        {
          emoji: '🛡️',
          label: { en: 'Natural Body Armor', id: 'Perisai Alami Organ Vital' },
          detail: {
            en: 'Skull (Tengkorak) = brain helmet; Ribcage (Tulang Rusuk) = heart & lung cage; Spine (Tulang Belakang) = central nerve armor!',
            id: 'Tengkorak = helm pelindung otak; Tulang Rusuk = sangkar pelindung jantung & paru-paru; Tulang Belakang = pelindung saraf pusat!',
          },
        },
        {
          emoji: '🦴',
          label: { en: 'Bones Are Living Tissue!', id: 'Tulang Adalah Jaringan Hidup!' },
          detail: {
            en: 'Hard outside with calcium & phosphorus, spongy bone marrow inside producing brand-new blood cells every second — that is why broken bones heal!',
            id: 'Keras di luar berkat kalsium & fosfor, sementara sumsum di dalamnya terus memproduksi sel darah baru — makanya tulang patah bisa menyambung lagi!',
          },
        },
        {
          emoji: '🧘',
          label: { en: '3 Spine Disorders to Prevent', id: '3 Kelainan Tulang Belakang' },
          detail: {
            en: 'Slouching forward causes KYPHOSIS (Kifosis — hunched back); curving sideways from one-shoulder heavy bags causes SCOLIOSIS (Skoliosis); extreme swayback is LORDOSIS!',
            id: 'Membungkuk terus memicu KIFOSIS; duduk miring/tas berat satu bahu memicu SKOLIOSIS (bentuk S); melengkung berlebihan ke depan disebut LORDOSIS!',
          },
        },
      ],
      comparisonTable: {
        title: { en: '5 Movable Joint Types in the Human Body (Merdeka Kls 6)', id: '5 Jenis Sendi Gerak pada Tubuh Manusia (Merdeka Kls 6)' },
        headers: [
          { en: 'Joint Type (Sendi)', id: 'Jenis Sendi' },
          { en: 'Motion Allowed', id: 'Arah Gerakan' },
          { en: 'Where on Your Body', id: 'Lokasi di Tubuhmu' },
        ],
        rows: [
          [
            { en: '🚪 Hinge Joint (Sendi Engsel)', id: '🚪 Sendi Engsel (Hinge)' },
            { en: 'One direction (like a door)', id: 'Satu arah (seperti engsel pintu)' },
            { en: 'Elbow, Knee, Finger knuckles', id: 'Siku, Lutut, Ruas jari' },
          ],
          [
            { en: '⚽ Ball-and-Socket (Sendi Peluru)', id: '⚽ Sendi Peluru (Ball-Socket)' },
            { en: 'ALL directions (360° swing!)', id: 'Ke SEGALA arah (putar penuh!)' },
            { en: 'Shoulder & Hip (Bahu & Pinggul)', id: 'Bahu & Pinggul' },
          ],
          [
            { en: '🔄 Pivot Joint (Sendi Putar)', id: '🔄 Sendi Putar (Pivot)' },
            { en: 'Rotates side-to-side on an axis', id: 'Memutar kiri-kanan pada poros' },
            { en: 'Neck (Atlas bone) — shaking "No"', id: 'Leher (tulang atlas) — menggeleng' },
          ],
          [
            { en: '🐴 Saddle Joint (Sendi Pelana)', id: '🐴 Sendi Pelana (Saddle)' },
            { en: 'Two directions (front/back + side)', id: 'Dua arah (depan-belakang & samping)' },
            { en: 'Base of your Thumb (Ibu jari!)', id: 'Pangkal Ibu Jari (memegang pensil!)' },
          ],
          [
            { en: '🛹 Gliding Joint (Sendi Geser)', id: '🛹 Sendi Geser (Gliding)' },
            { en: 'Slight sliding over flat bones', id: 'Pergeseran kecil antartulang pipih' },
            { en: 'Wrist & Ankle small bones', id: 'Pergelangan tangan & kaki' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“Bones are dead dry rocks inside us that move on their own!”',
          id: '“Tulang itu seperti batu mati keras yang bisa menggerakkan dirinya sendiri!”',
        },
        truth: {
          en: 'DOUBLE FALSE! Bones are living tissue rich in blood vessels that grow and heal — AND bones are strictly PASSIVE! Only active MUSCLES pulling across joints can move a bone!',
          id: 'SALAH GANDA! Tulang adalah jaringan hidup berpembuluh darah yang bisa tumbuh & sembuh — DAN tulang adalah alat gerak PASIF yang hanya bisa bergerak saat ditarik OTOT!',
        },
      },
      realWorldExample: {
        en: 'Morning sunshine (before 9 AM) helps your skin make Vitamin D so your gut absorbs Calcium from milk, tempe, tofu, and small fish (teri) — building rock-solid bones!',
        id: 'Sinar matahari pagi membantu kulit menghasilkan Vitamin D agar Kalsium dari susu, tempe, tahu, dan ikan teri terserap optimal menguatkan tulang!',
      },
      funFact: {
        en: 'Your thigh bone (Femur) is the longest & strongest bone in your body, while the 3 tiny ear ossicles (malleus, incus, stapes) are the smallest — smaller than a grain of rice!',
        id: 'Tulang paha (Femur) adalah tulang terpanjang dan terkuat, sedangkan 3 tulang pendengaran di telinga adalah yang terkecil — lebih kecil dari sebutir beras!',
      },
      quickCheck: {
        question: {
          en: 'Which joint at your shoulder allows you to bowl a ball or swim freestyle swinging your arm in ALL directions?',
          id: 'Sendi manakah di bahumu yang memungkinkan lengan berayun bebas ke SEGALA arah saat berenang?',
        },
        options: [
          { en: 'Ball-and-socket joint (Sendi Peluru)', id: 'Sendi Peluru (Ball-and-socket)' },
          { en: 'Hinge joint (Sendi Engsel)', id: 'Sendi Engsel (Hinge)' },
          { en: 'Fixed skull joint (Sendi Mati)', id: 'Sendi Mati' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Ball-and-socket joints at shoulders and hips rotate freely in every direction, unlike 1-way hinge joints at elbows and knees!',
          id: 'Sendi peluru di bahu dan pinggul bergerak bebas ke segala arah, berbeda dengan sendi engsel satu arah di siku dan lutut!',
        },
      },
    },

    // =========================================================================
    // LESSON 2 — ANTAGONISTIC MUSCLES, 3 MUSCLE TYPES & NERVOUS SYSTEM
    // =========================================================================
    {
      id: 'hb-2',
      title: {
        en: '2. Muscles Always Pull in Pairs & The Nervous System Command Center',
        id: '2. Otot Bekerja Berpasangan & Pusat Komando Sistem Saraf',
      },
      badge: { en: 'Active Movers', id: 'Alat Gerak Aktif' },
      standardTag: {
        en: 'Merdeka IPAS Kls 6 Bab 1 Topik B • Cambridge 4Bs.04',
        id: 'Merdeka IPAS Kls 6 Bab 1 Topik B • Cambridge 4Bs.04',
      },
      body: {
        en: 'Because bones are passive, over 600 active MUSCLES (Otot) power every smile, kick, and heartbeat! Here is the golden rule of muscles (Cambridge 4Bs.04): a muscle can ONLY PULL (contract & shorten) — it can NEVER push! Therefore, skeletal muscles always work in opposing ANTAGONISTIC PAIRS: to bend your elbow up, your front BICEPS contracts while your back TRICEPS relaxes; to straighten your arm, your TRICEPS contracts while your BICEPS relaxes! Guiding every move is your NERVOUS SYSTEM — Brain (Otak), Spinal Cord (Sumsum Tulang Belakang), and billions of high-speed Nerves!',
        id: 'Karena tulang bersifat pasif, lebih dari 600 OTOT aktif menggerakkan setiap senyuman, tendangan, hingga detak jantung! Aturan emas otot: otot HANYA bisa MENARIK (berkontraksi & memendek) — tidak pernah bisa mendorong! Oleh karena itu otot lurik selalu bekerja BERPASANGAN ANTAGONIS: saat lengan ditekuk, otot BISEP depan berkontraksi sementara TRISEP belakang relaksasi; saat diluruskan, TRISEP berkontraksi dan BISEP relaksasi! Semua gerak dikendalikan SISTEM SARAF: Otak, Sumsum Tulang Belakang, dan miliaran sel saraf!',
      },
      keyPoints: [
        {
          emoji: '💪',
          label: { en: 'Antagonistic Muscle Pairs', id: 'Pasangan Otot Antagonis (Bisep–Trisep)' },
          detail: {
            en: 'Contract = shortens, thickens & pulls the bone via tough tendons! Relax = lengthens back smoothly while its partner pulls the opposite way!',
            id: 'Berkontraksi = memendek, menegang & menarik tulang lewat tendon! Relaksasi = memanjang kembali saat otot pasangannya menarik ke arah berlawanan!',
          },
        },
        {
          emoji: '🧠',
          label: { en: 'Brain = Voluntary Control', id: 'Otak = Pengendali Gerak Sadar' },
          detail: {
            en: 'When you decide to write a sentence or catch a ball, sensory nerves inform your Brain, which sends lightning-fast motor signals to exact arm muscles!',
            id: 'Saat kamu memutuskan menulis atau menangkap bola, saraf sensorik melapor ke Otak, lalu Otak mengirim perintah cepat ke otot lengan!',
          },
        },
        {
          emoji: '⚡',
          label: { en: 'Spinal Cord = Lightning Reflexes!', id: 'Sumsum Tulang Belakang = Gerak Refleks!' },
          detail: {
            en: 'Accidentally touch a hot kettle? Your Spinal Cord triggers an instant Reflex pulling your hand back BEFORE the pain message even finishes reaching your brain!',
            id: 'Tak sengaja menyentuh panci panas? Sumsum Tulang Belakang langsung memicu Gerak Refleks menarik tangan seketika demi melindungimu dari luka bakar!',
          },
        },
      ],
      comparisonTable: {
        title: { en: '3 Types of Muscles in Your Body (Merdeka Kls 6 Bab 1)', id: '3 Jenis Otot pada Tubuh Manusia (Merdeka Kls 6 Bab 1)' },
        headers: [
          { en: 'Muscle Type', id: 'Jenis Otot' },
          { en: 'Voluntary or Automatic?', id: 'Sadar atau Tak Sadar?' },
          { en: 'Location & Endurance', id: 'Lokasi & Daya Tahan' },
        ],
        rows: [
          [
            { en: '💪 Skeletal Muscle (Otot Lurik)', id: '💪 Otot Lurik (Rangka)' },
            { en: 'Voluntary (You choose!)', id: 'Sadar (Sesuai perintah otak)' },
            { en: 'Attached to bones (arms/legs); tires after hard exercise', id: 'Melekat di rangka (lengan/kaki); mudah lelah' },
          ],
          [
            { en: '🍎 Smooth Muscle (Otot Polos)', id: '🍎 Otot Polos' },
            { en: 'Involuntary (Automatic 24/7)', id: 'Tak Sadar (Otomatis 24 jam)' },
            { en: 'Stomach, intestines, blood vessels; never gets tired!', id: 'Lambung, usus, pembuluh darah; tidak mudah lelah!' },
          ],
          [
            { en: '❤️ Cardiac Muscle (Otot Jantung)', id: '❤️ Otot Jantung' },
            { en: 'Involuntary (Automatic 24/7)', id: 'Tak Sadar (Otomatis 24 jam)' },
            { en: 'ONLY in heart walls; branched fibers beating non-stop for life!', id: 'HANYA di dinding jantung; bercabang & bekerja seumur hidup!' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“Your biceps muscle pushes your arm back down when you straighten your elbow!”',
          id: '“Otot bisep mendorong lengan kembali lurus ke bawah saat kita meluruskan siku!”',
        },
        truth: {
          en: 'Muscles NEVER push! When you straighten your arm, your BICEPS relaxes softly while your opposite TRICEPS muscle on the back of your upper arm contracts and PULLS the forearm straight!',
          id: 'Otot TIDAK PERNAH mendorong! Saat meluruskan lengan, otot BISEP relaksasi sementara otot TRISEP di belakang lengan berkontraksi MENARIK lengan bawah jadi lurus!',
        },
      },
      realWorldExample: {
        en: 'Wrap your left hand around your right upper arm and curl a book upward — feel the front biceps harden and bulge while the back triceps turns soft!',
        id: 'Pegang lengan kanan atasmu dengan tangan kiri lalu angkat buku — rasakan bisep depan mengeras & menggembung sementara trisep belakang melunak!',
      },
      funFact: {
        en: 'Nerve impulses zoom along your spinal cord at up to 400 km/h — faster than a Formula 1 race car!',
        id: 'Impuls listrik di saraf tubuhmu melesat hingga 400 km/jam — lebih cepat dari mobil balap Formula 1!',
      },
      quickCheck: {
        question: {
          en: 'Which type of muscle works automatically 24/7 without ever tiring and is found ONLY in the walls of your heart?',
          id: 'Jenis otot manakah yang bekerja otomatis 24 jam tanpa lelah dan HANYA ditemukan pada dinding jantung?',
        },
        options: [
          { en: 'Cardiac Muscle (Otot Jantung)', id: 'Otot Jantung (Cardiac Muscle)' },
          { en: 'Skeletal Muscle (Otot Lurik)', id: 'Otot Lurik (Skeletal Muscle)' },
          { en: 'Biceps Muscle', id: 'Otot Bisep' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Cardiac muscle has unique branched fibers that contract rhythmically non-stop throughout your entire life!',
          id: 'Otot jantung memiliki serabut bercabang unik yang berdetak teratur tanpa henti sepanjang hidup!',
        },
      },
    },

    // =========================================================================
    // LESSON 3 — RESPIRATORY SYSTEM & DIAPHRAGM + ALVEOLI (3D CUTAWAY!)
    // =========================================================================
    {
      id: 'hb-3',
      title: {
        en: '3. Respiratory System: Diaphragm Pump & Alveoli Gas Exchange!',
        id: '3. Sistem Pernapasan: Pompa Diafragma & Pertukaran Gas di Alveolus!',
      },
      badge: { en: '3D Cutaway Lungs', id: '3D Cutaway Paru-Paru' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 5 • Cambridge 6Bs.02',
        id: 'Merdeka IPAS Kls 5 Bab 5 • Cambridge 6Bs.02',
      },
      diagramId: 'body-lungs-cutaway-3d',
      body: {
        en: 'Every single cell in your brain and muscles needs OXYGEN (O₂) to unlock energy from food! Breathing pulls fresh air in through your NOSE (nose hairs & warm mucus filter dust and germs!) → past the Pharynx & Larynx → down the ringed TRACHEA (windpipe) → splits into two BRONCHI → branches into tiny BRONCHIOLES → ending in ~300 million grape-like microscopic air sacs called ALVEOLI! Across the razor-thin walls of the alveoli, Oxygen jumps into blood capillaries while waste Carbon Dioxide (CO₂) jumps out to be exhaled!',
        id: 'Setiap sel otak dan otot membutuhkan OKSIGEN (O₂) untuk melepaskan energi dari makanan! Udara segar masuk lewat HIDUNG (bulu hidung & lendir menyaring debu serta menghangatkan udara!) → Faring & Laring → turun melewati TRAKEA (tenggorokan bercincin tulang rawan) → bercabang ke dua BRONKUS → ranting BRONKIOLUS → berakhir di ~300 juta kantung udara mikroskopis berbentuk anggur bernama ALVEOLUS! Di dinding tipis alveolus, Oksigen masuk ke kapiler darah sementara gas sisa Karbon Dioksida (CO₂) keluar untuk diembuskan!',
      },
      keyPoints: [
        {
          emoji: '🌬️',
          label: { en: 'Inhale (Inspirasi — Air Enters)', id: 'Menarik Napas (Inspirasi)' },
          detail: {
            en: 'Dome-shaped DIAPHRAGM contracts and FLATTENS DOWN + ribs lift UP/OUT → chest space expands → pressure drops → fresh O₂ air rushes IN!',
            id: 'Otot DIAFRAGMA berkontraksi MENDATAR TURUN + tulang rusuk terangkat → rongga dada membesar → udara kaya O₂ mengalir MASUK!',
          },
        },
        {
          emoji: '💨',
          label: { en: 'Exhale (Ekspirasi — CO₂ Leaves)', id: 'Mengembuskan Napas (Ekspirasi)' },
          detail: {
            en: 'Diaphragm relaxes and ARCHES UP into a dome + ribs lower → chest space shrinks → CO₂-rich stale air pushes cleanly OUT!',
            id: 'Diafragma relaksasi MELENGKUNG NAIK kembali ke bentuk kubah + rusuk turun → rongga dada mengecil → udara kaya CO₂ terdorong KELUAR!',
          },
        },
        {
          emoji: '🫁',
          label: { en: 'Alveoli = Gas Exchange Superstar', id: 'Alveolus = Pusat Pertukaran Gas' },
          detail: {
            en: 'Spread flat, the surface area of your 300 million alveoli equals half a tennis court — letting O₂ and CO₂ swap in milliseconds!',
            id: 'Jika dibentangkan, luas 300 juta alveolusmu setara separuh lapangan tenis — memungkinkan pertukaran O₂ dan CO₂ dalam hitungan milidetik!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Inhaling vs. Exhaling: What Moves Inside Your Chest?', id: 'Menarik Napas vs. Mengembuskan Napas: Apa yang Bergerak?' },
        headers: [
          { en: 'Chest Feature', id: 'Bagian Dada' },
          { en: 'Inhale (Tarik Napas)', id: 'Inspirasi (Tarik Napas)' },
          { en: 'Exhale (Hembus Napas)', id: 'Ekspirasi (Hembus Napas)' },
        ],
        rows: [
          [
            { en: 'Diaphragm Muscle', id: 'Otot Diafragma' },
            { en: 'Contracts & FLATTENS DOWN', id: 'Berkontraksi & MENDATAR TURUN' },
            { en: 'Relaxes & ARCHES UP (Dome)', id: 'Relaksasi & MELENGKUNG NAIK' },
          ],
          [
            { en: 'Ribcage & Chest Volume', id: 'Tulang Rusuk & Rongga Dada' },
            { en: 'Lifts UP/OUT → Larger volume', id: 'Terangkat → Rongga membesar' },
            { en: 'Drops DOWN/IN → Smaller volume', id: 'Turun → Rongga mengecil' },
          ],
          [
            { en: 'Main Gas Flow', id: 'Arah & Kandungan Gas' },
            { en: 'Fresh air IN (~21% O₂)', id: 'Udara masuk (kaya O₂ ~21%)' },
            { en: 'Warm air OUT (more CO₂ & vapor!)', id: 'Udara keluar (lebih banyak CO₂ & uap air!)' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“We breathe in 100% pure Oxygen, and breathe out 100% pure Carbon Dioxide!”',
          id: '“Kita menghirup 100% Oksigen murni, lalu mengembuskan 100% Karbon Dioksida murni!”',
        },
        truth: {
          en: 'Air is ~78% Nitrogen (which goes in and out unchanged!), ~21% Oxygen, and 0.04% CO₂. Exhaled air still has ~16% Oxygen (why rescue CPR works!), while CO₂ jumps 100× higher to ~4% plus warm water vapor!',
          id: 'Udara bebas terdiri dari ~78% Nitrogen (keluar-masuk utuh!), ~21% Oksigen, dan 0,04% CO₂. Udara embusan masih punya ~16% Oksigen, sedangkan CO₂ melonjak ke ~4% ditambah uap air hangat!',
        },
      },
      realWorldExample: {
        en: 'Breathe gently onto a cool mirror — see the misty fog? That proves your exhaled breath carries warm water vapor alongside Carbon Dioxide!',
        id: 'Embuskan napas ke cermin dingin — muncul embun kabut? Itu membuktikan udara pernapasan kita mengandung uap air selain CO₂!',
      },
      funFact: {
        en: 'Your LEFT lung is slightly smaller than your right lung (2 lobes vs. 3 lobes) to leave cozy room for your beating heart!',
        id: 'Paru-paru KIRI sedikit lebih kecil dibanding paru-paru kanan (2 lobus vs. 3 lobus) agar tersedia ruang nyaman bagi jantungmu!',
      },
      quickCheck: {
        question: {
          en: 'What happens to your dome-shaped DIAPHRAGM muscle when you take a deep breath IN (inhale)?',
          id: 'Apa yang terjadi pada otot DIAFRAGMA saat kamu menarik napas dalam-dalam (inspirasi)?',
        },
        options: [
          { en: 'It contracts and flattens downward, expanding chest space so air rushes in!', id: 'Berkontraksi dan mendatar ke bawah, memperbesar rongga dada sehingga udara masuk!' },
          { en: 'It disappears until you breathe out.', id: 'Menghilang sementara sampai kita mengembuskan napas.' },
          { en: 'It arches higher upward to squeeze air out.', id: 'Melengkung naik tinggi untuk mendorong udara keluar.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Flattening downward increases lung volume and lowers pressure inside, drawing fresh O₂-rich air smoothly in!',
          id: 'Diafragma mendatar turun memperbesar volume rongga dada sehingga udara kaya oksigen tersedot masuk!',
        },
      },
    },

    // =========================================================================
    // LESSON 4 — DIGESTIVE SYSTEM & BALANCED NUTRITION (3D CUTAWAY!)
    // =========================================================================
    {
      id: 'hb-4',
      title: {
        en: '4. Digestive System: Mechanical + Chemical Breakdown & “Isi Piringku”',
        id: '4. Sistem Pencernaan: Mekanis + Kimiawi & Gizi Seimbang “Isi Piringku”',
      },
      badge: { en: '3D Cutaway Digestion', id: '3D Cutaway Pencernaan' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 5 • Cambridge 5Bs.01–03',
        id: 'Merdeka IPAS Kls 5 Bab 5 • Cambridge 5Bs.01–03',
      },
      diagramId: 'body-digestive-cutaway-3d',
      body: {
        en: 'Your bloodstream cannot carry a whole rice ball or piece of tempe — your Digestive System breaks food down both MECHANICALLY (chewing & churning) and CHEMICALLY (enzymes & acid!) into microscopic nutrients! Follow all 6 stations: (1) MOUTH: teeth chew & saliva enzyme (Amylase/Ptialin) starts breaking starch into sweet sugars. (2) ESOPHAGUS: wave squeezes (Peristalsis) push food down. (3) STOMACH: HCl acid kills germs & Pepsin breaks proteins. (4) LIVER & PANCREAS: supply bile (breaks fats) & helper enzymes. (5) SMALL INTESTINE (~6 m!): millions of finger-like VILLI absorb nutrients into blood! (6) LARGE INTESTINE: reabsorbs water & helpful gut bacteria make Vitamin K before waste exits via Anus!',
        id: 'Darah tidak bisa mengangkut sebutir nasi atau potong tempe utuh — Sistem Pencernaan memecah makanan secara MEKANIS (dikunyah/diremas) dan KIMIAWI (enzim & asam!) menjadi sari makanan mikroskopis! Ikuti 6 stasiun utamanya: (1) MULUT: gigi mengunyah & enzim Amilase/Ptialin mulai ubah pati jadi gula. (2) KERONGKONGAN: gerak Peristaltik mendorong makanan turun. (3) LAMBUNG: asam HCl membunuh kuman & enzim Pepsin pecah protein. (4) HATI & PANKREAS: kirim empedu (pengemulsi lemak) & enzim pencerna. (5) USUS HALUS (~6 m!): jutaan jonjot VILI menyerap sari makanan ke darah! (6) USUS BESAR: menyerap sisa air sebelum ampas keluar lewat Anus!',
      },
      keyPoints: [
        {
          emoji: '🦷',
          label: { en: 'Mechanical vs. Chemical Digestion', id: 'Pencernaan Mekanis vs. Kimiawi' },
          detail: {
            en: 'Mechanical = physical crushing (teeth chewing, stomach churning). Chemical = enzymes & stomach HCl turning complex food molecules into absorbable nutrients!',
            id: 'Mekanis = penghancuran fisik (gigi mengunyah, otot lambung meremas). Kimiawi = bantuan enzim & asam lambung memecah zat gizi secara kimia!',
          },
        },
        {
          emoji: '🧬',
          label: { en: 'Small Intestine Villi = Absorption Hero', id: 'Jonjot Vili Usus Halus = Penyerap Sari' },
          detail: {
            en: 'Millions of microscopic finger-like VILLI line your 6-meter Small Intestine, passing glucose, amino acids, and vitamins directly into red blood vessels!',
            id: 'Jutaan jonjot mikroskopis (VILI) melapisi dinding Usus Halus sepanjang 6 meter untuk menyalurkan glukosa, asam amino, dan vitamin langsung ke darah!',
          },
        },
        {
          emoji: '🍽️',
          label: { en: 'Balanced Diet (“Isi Piringku”)', id: 'Gizi Seimbang (“Isi Piringku”)' },
          detail: {
            en: 'Carbs (rice/oats) = energy; Protein (fish/eggs/tempe) = growth & repair; Veggies & Fruits = vitamins, minerals & fiber for smooth digestion; Water = 6–8 glasses daily!',
            id: 'Karbohidrat = tenaga; Protein (ikan/telur/tempe) = pertumbuhan & perbaikan sel; Sayur & Buah = vitamin, mineral & serat; Air putih = 6–8 gelas per hari!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Digestive Organs & Their Exact Superpowers', id: 'Organ Pencernaan & Tugas Spesifiknya' },
        headers: [
          { en: 'Organ Station', id: 'Organ Pencernaan' },
          { en: 'Key Juice / Action', id: 'Aksi / Enzim Utama' },
          { en: 'Result', id: 'Hasil Utama' },
        ],
        rows: [
          [
            { en: '1. Mouth (Mulut)', id: '1. Mulut' },
            { en: 'Teeth + Saliva Amylase (Ptialin)', id: 'Gigi + Enzim Ptialin (Amilase)' },
            { en: 'Crushes food & turns starch → sugar', id: 'Haluskan makanan & ubah pati → gula' },
          ],
          [
            { en: '2. Esophagus (Kerongkongan)', id: '2. Kerongkongan' },
            { en: 'Peristalsis muscle waves', id: 'Gerak Peristaltik meremas' },
            { en: 'Pushes food safely to stomach', id: 'Mendorong makanan turun ke lambung' },
          ],
          [
            { en: '3. Stomach (Lambung)', id: '3. Lambung' },
            { en: 'HCl acid + Pepsin + Renin', id: 'Asam HCl + Enzim Pepsin & Renin' },
            { en: 'Kills germs & breaks down proteins', id: 'Bunuh kuman & pecah protein' },
          ],
          [
            { en: '4. Small Intestine (Usus Halus)', id: '4. Usus Halus (~6 meter)' },
            { en: 'Bile + Pancreas enzymes + Villi', id: 'Empedu + Enzim Pankreas + Vili' },
            { en: 'ABSORBS nutrients into blood!', id: 'MENYERAP sari makanan ke darah!' },
          ],
          [
            { en: '5. Large Intestine (Usus Besar)', id: '5. Usus Besar' },
            { en: 'Water reabsorption + E. coli', id: 'Penyerapan air + Bakteri baik' },
            { en: 'Forms solid stool & prevents dehydration', id: 'Serap sisa air & bentuk feses' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“The stomach absorbs all our vitamins and food energy into the bloodstream!”',
          id: '“Lambung adalah tempat utama penyerapan semua sari-sari makanan ke dalam darah!”',
        },
        truth: {
          en: 'NO! Your stomach is mostly a germ-killing acid blender! Over 90% of nutrient absorption into your bloodstream happens AFTER the stomach — inside the 6-meter SMALL INTESTINE via microscopic Villi!',
          id: 'BUKAN! Lambung berfungsi membunuh kuman & melumatkan makanan! Lebih dari 90% penyerapan sari-sari makanan ke pembuluh darah berlangsung di USUS HALUS lewat jonjot vili!',
        },
      },
      realWorldExample: {
        en: 'Chew a plain spoonful of steamed white rice slowly for 30 seconds — it starts tasting faintly sweet because saliva Amylase is chemically converting starch into sugar right inside your mouth!',
        id: 'Kunyah sesendok nasi putih tawar perlahan selama 30 detik — lama-lama terasa agak manis karena enzim ptialin di air liur mengubah zat tepung (pati) jadi gula!',
      },
      funFact: {
        en: 'Thanks to smooth-muscle Peristalsis, swallowed food travels down your esophagus to your stomach even if you were floating upside down on the International Space Station!',
        id: 'Berkat gerak Peristaltik otot polos, makanan tetap terdorong lancar menuju lambung bahkan bagi astronot yang melayang tanpa gravitasi di luar angkasa!',
      },
      quickCheck: {
        question: {
          en: 'Which digestive organ is lined with millions of tiny finger-like VILLI that absorb nutrients into your bloodstream?',
          id: 'Organ pencernaan manakah yang dilapisi jutaan jonjot VILI halus untuk menyerap sari-sari makanan ke darah?',
        },
        options: [
          { en: 'Small Intestine (Usus Halus)', id: 'Usus Halus (Small Intestine)' },
          { en: 'Esophagus (Kerongkongan)', id: 'Kerongkongan (Esophagus)' },
          { en: 'Trachea (Tenggorokan)', id: 'Trakea (Saluran Napas)' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Your 6-meter Small Intestine uses microscopic Villi to absorb digested glucose, amino acids, fats, and vitamins into blood!',
          id: 'Usus Halus sepanjang ~6 meter memakai jutaan vili untuk menyerap glukosa, asam amino, lemak, dan vitamin ke pembuluh darah!',
        },
      },
    },

    // =========================================================================
    // LESSON 5 — CIRCULATORY SYSTEM: 4-CHAMBER HEART & DOUBLE LOOP (3D CUTAWAY!)
    // =========================================================================
    {
      id: 'hb-5',
      title: {
        en: '5. Circulatory System: Your 4-Chamber Heart & Double Blood Loop!',
        id: '5. Sistem Peredaran Darah: Jantung 4 Ruang & Peredaran Darah Ganda!',
      },
      badge: { en: '3D Cutaway Heart', id: '3D Cutaway Jantung' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5–6 • Cambridge 6Bs.01',
        id: 'Merdeka IPAS Kls 5–6 • Cambridge 6Bs.01',
      },
      diagramId: 'body-heart-cutaway-3d',
      body: {
        en: 'Your fist-sized HEART is an astonishing 4-CHAMBER double pump divided cleanly by a muscular wall (Septum) so oxygen-poor blood (Right side) NEVER mixes with oxygen-rich blood (Left side)! Blood flows in a continuous DOUBLE LOOP: (1) Small Pulmonary Loop (Heart Right Ventricle → Lungs to pick up O₂ → Heart Left Atrium), and (2) Large Systemic Loop (Heart Left Ventricle → Aorta → Entire Body delivering O₂ & nutrients → returns via Veins to Right Atrium)! One-way heart valves snap shut after every beat — making the rhythmic “LUB-DUB!” heartbeat sound!',
        id: 'JANTUNG sebesar kepalan tanganmu adalah pompa ganda 4 RUANG yang dipisahkan sekat otot (Septum) sehingga darah miskin oksigen (sisi Kanan) TIDAK pernah bercampur dengan darah kaya oksigen (sisi Kiri)! Darah mengalir dalam PEREDARAN DARAH GANDA: (1) Peredaran Darah Kecil (Bilik Kanan → Paru-Paru mengambil O₂ → Serambi Kiri), dan (2) Peredaran Darah Besar (Bilik Kiri → Aorta → Seluruh Tubuh mengantar O₂ & nutrisi → kembali lewat Vena ke Serambi Kanan)! Katup satu arah menutup tiap pompa menghasilkan bunyi “LUB-DUB!”',
      },
      keyPoints: [
        {
          emoji: '❤️',
          label: { en: '4 Chambers: 2 Atria + 2 Ventricles', id: '4 Ruang: 2 Serambi + 2 Bilik' },
          detail: {
            en: 'ATRIA (Serambi — top) RECEIVE incoming blood; VENTRICLES (Bilik — bottom) PUMP blood forcefully out! Left Ventricle has the thickest wall because it pumps to your entire body!',
            id: 'SERAMBI (Atrium — atas) MENERIMA darah masuk; BILIK (Ventrikel — bawah) MEMOMPA darah keluar! Bilik Kiri berdinding paling tebal karena memompa ke seluruh tubuh!',
          },
        },
        {
          emoji: '🩸',
          label: { en: 'Arteries, Veins & Capillaries', id: 'Pembuluh Arteri, Vena & Kapiler' },
          detail: {
            en: 'Remember A = Away! ARTERIES carry high-pressure blood AWAY from heart; VEINS have one-way valves bringing blood BACK; paper-thin CAPILLARIES swap O₂ & nutrients with cells!',
            id: 'Ingat A = Arteri (keluar dari jantung, dinding tebal elastis); VENA punya katup satu arah membawa darah KEMBALI ke jantung; KAPILER tipis menukar O₂ & nutrisi langsung ke sel!',
          },
        },
        {
          emoji: '🔬',
          label: { en: '4 Components of Living Blood', id: '4 Komponen Darah Hidup' },
          detail: {
            en: 'Red Blood Cells (carry O₂ with hemoglobin), White Blood Cells (germ-fighting soldiers), Platelets (clot cuts to stop bleeding), and golden Plasma (carries water & nutrients)!',
            id: 'Sel Darah Merah (angkut O₂ lewat hemoglobin), Sel Darah Putih (pasukan pembasmi kuman), Keping Darah/Trombosit (membekukan luka), dan Plasma (cairan pengangkut nutrisi)!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Comparing the 3 Blood Vessel Highways (Cambridge 6Bs.01)', id: 'Perbandingan 3 Jenis Pembuluh Darah (Cambridge 6Bs.01)' },
        headers: [
          { en: 'Blood Vessel', id: 'Pembuluh Darah' },
          { en: 'Flow Direction', id: 'Arah Aliran' },
          { en: 'Wall Structure & Special Trait', id: 'Ciri Dinding & Keunikan' },
        ],
        rows: [
          [
            { en: '🔴 Artery (Pembuluh Nadi)', id: '🔴 Arteri (Pembuluh Nadi)' },
            { en: 'AWAY from Heart (Keluar)', id: 'KELUAR dari Jantung' },
            { en: 'Thick, elastic, muscular walls; pulse felt at wrist!', id: 'Tebal, kuat & elastis; denyut terasa di pergelangan!' },
          ],
          [
            { en: '🔵 Vein (Pembuluh Balik)', id: '🔵 Vena (Pembuluh Balik)' },
            { en: 'BACK to Heart (Masuk)', id: 'KEMBALI ke Jantung' },
            { en: 'Thinner walls + ONE-WAY VALVES stopping backflow!', id: 'Lebih tipis + KATUP SATU ARAH cegah darah balik!' },
          ],
          [
            { en: '🕸️ Capillary (Kapiler)', id: '🕸️ Pembuluh Kapiler' },
            { en: 'Connects Arteries → Veins', id: 'Penghubung Arteri → Vena' },
            { en: 'Microscopic 1-cell-thick walls for instant O₂/food trade!', id: 'Sangat tipis (1 lapis sel) untuk pertukaran O₂/nutrisi!' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“Blood flowing inside our veins is literally bright blue like blue ink!”',
          id: '“Darah di dalam pembuluh vena kita warnanya benar-benar biru seperti tinta biru!”',
        },
        truth: {
          en: 'Human blood is ALWAYS RED! Oxygen-rich blood in arteries is bright scarlet red, while oxygen-poor blood in veins is dark burgundy-red. Textbook diagrams color veins BLUE simply so students can easily tell the two loops apart!',
          id: 'Darah manusia SELALU MERAH! Darah kaya O₂ berwarna merah cerah, sedangkan darah miskin O₂ berwarna merah tua pekat. Diagram buku mewarnai vena BIRU hanya sebagai kode visual agar siswa mudah membedakannya!',
        },
      },
      realWorldExample: {
        en: 'When you scrape your knee on the playground, tiny blood PLATELETS (Trombosit) rush to weave a fibrin net that hardens into a protective scab in minutes!',
        id: 'Saat lututmu lecet jatuh bermain, Keping Darah (Trombosit) langsung membentuk jaring fibrin yang mengering jadi keropeng pelindung dalam hitungan menit!',
      },
      funFact: {
        en: 'If you laid every single artery, vein, and capillary in ONE child’s body end-to-end, they would stretch nearly 100,000 kilometers — circling Earth more than TWICE!',
        id: 'Jika seluruh pembuluh arteri, vena, dan kapiler di tubuh satu anak disambung memanjang, panjangnya mencapai ~100.000 km — melingkari Bumi lebih dari DUA KALI!',
      },
      quickCheck: {
        question: {
          en: 'Which chamber of the human heart has the THICKEST muscular wall because it must pump oxygen-rich blood through the Aorta to the ENTIRE body?',
          id: 'Ruang jantung manakah yang berdinding otot PALING TEBAL karena harus memompa darah kaya oksigen lewat Aorta ke SELURUH tubuh?',
        },
        options: [
          { en: 'Left Ventricle (Bilik Kiri)', id: 'Bilik Kiri (Left Ventricle)' },
          { en: 'Right Atrium (Serambi Kanan)', id: 'Serambi Kanan (Right Atrium)' },
          { en: 'Left Atrium (Serambi Kiri)', id: 'Serambi Kiri (Left Atrium)' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'The Left Ventricle pumps oxygen-rich blood all the way from your head to your toes, requiring thick muscular power!',
          id: 'Bilik Kiri memompa darah kaya oksigen dari ujung kepala hingga ujung kaki sehingga butuh otot paling tebal dan kuat!',
        },
      },
    },

    // =========================================================================
    // LESSON 6 — IMMUNITY, GERMS, HYGIENE & DISEASE PREVENTION (CAMBRIDGE 6Bp!)
    // =========================================================================
    {
      id: 'hb-6',
      title: {
        en: '6. Body Defense Force: Fighting Germs, Hygiene & Healthy Habits!',
        id: '6. Pasukan Pertahanan Tubuh: Melawan Kuman, Kebersihan & Gaya Hidup Sehat!',
      },
      badge: { en: 'Cambridge 6Bp.03–04', id: 'Imunitas & Kesehatan' },
      standardTag: {
        en: 'Cambridge 6Bp.03–04 • Merdeka Hidup Sehat',
        id: 'Cambridge 6Bp.03–04 • PHBS Merdeka',
      },
      body: {
        en: 'Invisible infectious microbes — BACTERIA, VIRUSES, FUNGI, and PARASITES (like malaria & dengue carried by Aedes mosquitoes!) — exist everywhere around us. Thankfully, Cambridge Stage 6 teaches how your body runs an elite 2-layer Defense Force! First, PHYSICAL & CHEMICAL BARRIERS keep germs out: unbroken Skin, sticky Nose Mucus, Tears, and strong Stomach Acid (HCl)! Second, if germs sneak inside, specialized WHITE BLOOD CELLS (Leukosit) hunt, swallow, and neutralize invaders — and Vaccines train them in advance!',
        id: 'Mikroba penyebab penyakit — BAKTERI, VIRUS, JAMUR, dan PARASIT (seperti demam berdarah DBD yang ditularkan nyamuk Aedes aegypti!) — ada di sekitar kita. Untungnya tubuhmu punya 2 Lapis Pertahanan elit! Pertama, BENTENG FISIK & KIMIA: Kulit utuh, Lendir & bulu hidung, Air mata, dan Asam Lambung (HCl)! Kedua, jika kuman berhasil masuk, pasukan SEL DARAH PUTIH (Leukosit) langsung memburu dan menghancurkan kuman — sementara Vaksin melatih mereka mengenali musuh lebih awal!',
      },
      keyPoints: [
        {
          emoji: '🛡️',
          label: { en: '4 Built-In Body Shields (Cambridge 6Bp.04)', id: '4 Benteng Alami Tubuh' },
          detail: {
            en: '1. Skin (blocks entry), 2. Sticky Nose Mucus (traps inhaled dust/germs), 3. Stomach Acid HCl (kills swallowed food germs), 4. White Blood Cells (destroy invaders in blood)!',
            id: '1. Kulit utuh, 2. Lendir hidung (menjebak debu/kuman udara), 3. Asam Lambung HCl (membunuh kuman makanan), 4. Sel Darah Putih (menghancurkan kuman di darah)!',
          },
        },
        {
          emoji: '🧼',
          label: { en: 'Breaking Disease Transmission', id: 'Memutus Penularan Penyakit' },
          detail: {
            en: 'Wash hands with soap for 20 seconds before meals, cover sneezes with your elbow, drink safe boiled/filtered water, and practice Indonesia’s 3M Plus to stop dengue mosquitoes!',
            id: 'Cuci tangan pakai sabun 20 detik sebelum makan, tutup bersin dengan siku, minum air matang, dan terapkan 3M Plus (Menguras, Menutup, Mendaur ulang) cegah nyamuk DBD!',
          },
        },
        {
          emoji: '😴',
          label: { en: 'Sleep, Exercise & Zero Smoke', id: 'Tidur Cukup, Olahraga & Bebas Asap' },
          detail: {
            en: 'Upper Primary kids need 9–10 hours of sleep for brain memory & immune repair, 60 minutes of active play daily, and clean smoke-free air to protect lungs & heart!',
            id: 'Anak SD butuh tidur 9–10 jam agar otak & imun pulih optimal, aktif bergerak 60 menit sehari, serta udara bebas asap rokok untuk melindungi paru-paru dan jantung!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '“Antibiotic medicines cure every illness, including common cold and flu viruses!”',
          id: '“Obat antibiotik bisa menyembuhkan semua penyakit, termasuk flu dan pilek karena virus!”',
        },
        truth: {
          en: 'IMPORTANT MEDICAL FACT: Antibiotics ONLY kill BACTERIA — they do NOT kill VIRUSES like common cold or dengue! Only take antibiotics when prescribed by a doctor and finish the full course!',
          id: 'FAKTA MEDIS PENTING: Antibiotik HANYA membunuh BAKTERI — tidak mempan terhadap VIRUS seperti flu biasa atau DBD! Hanya minum antibiotik sesuai resep dokter!',
        },
      },
      realWorldExample: {
        en: 'Indonesia’s famous 3M Plus movement (Menguras bak air, Menutup tempat air, Mendaur ulang barang bekas) breaks the Aedes mosquito life cycle in standing rainwater!',
        id: 'Gerakan 3M Plus di Indonesia (Menguras, Menutup, Mendaur ulang) memutus perkembangbiakan jentik nyamuk Aedes aegypti penyebab demam berdarah!',
      },
      funFact: {
        en: 'Washing hands thoroughly with soap and running water breaks apart the fatty outer coat of viruses and washes away >99% of surface germs!',
        id: 'Mencuci tangan pakai sabun dan air mengalir melarutkan lapisan lemak pelindung virus dan membilas >99% kuman di telapak tangan!',
      },
      quickCheck: {
        question: {
          en: 'Which built-in body defense kills harmful bacteria accidentally swallowed on unwashed fruit?',
          id: 'Benteng pertahanan alami tubuh manakah yang membunuh bakteri berbahaya yang tak sengaja tertelan bersama makanan?',
        },
        options: [
          { en: 'Hydrochloric Stomach Acid (Asam Lambung HCl)!', id: 'Asam Lambung (HCl) di dalam Lambung!' },
          { en: 'Hinge joint in the elbow.', id: 'Sendi engsel di siku tangan.' },
          { en: 'Earwax inside the ear canal.', id: 'Kotoran telinga di saluran telinga.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Strong hydrochloric acid (HCl) inside your stomach destroys most swallowed germs before food reaches your intestines!',
          id: 'Asam klorida (HCl) kuat di dalam lambung membasmi sebagian besar kuman makanan sebelum masuk ke usus!',
        },
      },
    },

    // =========================================================================
    // LESSON 7 — CAMBRIDGE FAIR TEST: EXERCISE INTENSITY VS HEART PULSE (BPM)
    // =========================================================================
    {
      id: 'hb-7',
      title: {
        en: '7. Cambridge Fair Test: Exercise vs. Heart Pulse (BPM) & Breathing!',
        id: '7. Uji Adil Cambridge: Olahraga vs. Denyut Jantung (BPM) & Pernapasan!',
      },
      badge: { en: 'Cambridge Enquiry', id: 'Investigasi Ilmiah' },
      standardTag: {
        en: 'Cambridge 6Bs.01–02 & TWSa.01–04 • Pulse Fair Test',
        id: 'Cambridge 6Bs.01–02 & TWSa.01–04 • Uji Adil Nadi',
      },
      body: {
        en: 'How do your Respiratory System and Circulatory System team up like best friends when you play soccer? Let’s prove it with a classic CAMBRIDGE FAIR TEST! Measure your resting wrist pulse (count beats for 15 seconds × 4 = Beats Per Minute / BPM) while sitting quietly, then after 2 minutes of brisk walking, and finally after 2 minutes of vigorous star-jumps! You will watch BOTH Heart Rate (BPM) AND Breathing Rate (breaths/min) jump sharply upward — then recover smoothly back down after 3 minutes of quiet rest!',
        id: 'Bagaimana Sistem Pernapasan dan Sistem Peredaran Darah bekerja bak sahabat dekat saat kamu bermain bola? Buktikan dengan UJI ADIL CAMBRIDGE! Ukur denyut nadi pergelanganmu (hitung 15 detik × 4 = Detak per Menit / BPM) saat duduk tenang, setelah jalan cepat 2 menit, lalu setelah lompat bintang 2 menit! Kamu akan melihat Detak Jantung (BPM) DAN Frekuensi Napas melonjak bersamaan — lalu pulih tenang kembali setelah istirahat 3 menit!',
      },
      keyPoints: [
        {
          emoji: '🎛️',
          label: { en: 'Change (Independent Variable)', id: 'Ubah (Variabel Bebas)' },
          detail: {
            en: 'Exercise intensity level: Resting Sitting vs. Brisk Walking vs. 2-Minute Star-Jumps!',
            id: 'Tingkat intensitas aktivitas: Duduk Istirahat vs. Jalan Cepat vs. Lompat Bintang 2 Menit!',
          },
        },
        {
          emoji: '💓',
          label: { en: 'Measure (Dependent Variable)', id: 'Ukur (Variabel Terikat)' },
          detail: {
            en: 'Pulse Rate in Beats Per Minute (count radial wrist beats for 15 seconds × 4) AND breaths per minute immediately after each activity!',
            id: 'Denyut Nadi per Menit (hitung nadi pergelangan 15 detik × 4) DAN jumlah napas per menit tepat setelah aktivitas!',
          },
        },
        {
          emoji: '🔒',
          label: { en: 'Keep Same (Control Variables)', id: 'Jaga Sama (Variabel Kontrol)' },
          detail: {
            en: 'Same student measuring at the exact same wrist spot (use index + middle fingers — NEVER your thumb, because your thumb has its own pulse!) + full 3-minute rest between trials!',
            id: 'Siswa yang sama, titik nadi pergelangan sama (pakai jari telunjuk + tengah — JANGAN ibu jari karena ibu jari punya denyut sendiri!) + istirahat 3 menit antar uji!',
          },
        },
      ],
      miniActivity: {
        title: { en: 'Mini-Activity: Find Your Own Radial Wrist Pulse!', id: 'Aktivitas Mini: Temukan Denyut Nadimu Sendiri!' },
        materials: { en: 'Just your two fingers (index + middle) and a 15-second stopwatch!', id: 'Cukup dua jarimu (telunjuk + tengah) dan stopwatch 15 detik!' },
        steps: [
          { en: 'Turn your left palm facing UP and press your right index + middle fingers gently just below the base of your thumb.', id: 'Hadapkan telapak tangan kiri ke ATAS lalu tekan lembut jari telunjuk + tengah kanan tepat di bawah pangkal ibu jari.' },
          { en: 'Count every rhythmic thump for 15 seconds and multiply by 4 to get your Resting BPM (usually 75–95 BPM for kids)!', id: 'Hitung tiap denyutan selama 15 detik lalu kalikan 4 untuk mendapat BPM Istirahatmu (umumnya 75–95 BPM untuk anak SD)!' },
          { en: 'Test all 4 activity levels in Tab 3 (Virtual Lab) to watch Heart BPM & Lungs speed up in real time!', id: 'Coba semua 4 level aktivitas di Tab 3 (Virtual Lab) untuk melihat gelombang ECG jantung & paru-paru melaju cepat!' },
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“Use your thumb to press your wrist and measure your pulse accurately!”',
          id: '“Pakai ibu jari (jempol) untuk menekan pergelangan agar denyut nadi makin jelas terasa!”',
        },
        truth: {
          en: 'NEVER measure pulse with your thumb! Your thumb contains its own strong pulsing artery, which mixes with the wrist pulse and ruins your count. Always use your INDEX and MIDDLE fingers!',
          id: 'JANGAN mengukur nadi memakai ibu jari! Ibu jari memiliki pembuluh nadi sendiri yang cukup kuat sehingga mengacaukan hitungan. Selalu gunakan jari TELUNJUK dan TENGAH!',
        },
      },
      realWorldExample: {
        en: 'Athletes who train regularly build stronger cardiac muscle that pumps MORE blood per beat — so their resting heart rate is calm and recovers super quickly after sprints!',
        id: 'Atlet yang rutin berolahraga memiliki otot jantung lebih kuat yang memompa lebih banyak darah tiap detak — sehingga detak istirahatnya tenang dan cepat pulih!',
      },
      funFact: {
        en: 'Why do heart rate and breathing rate ALWAYS jump together? Because faster breathing loads MORE Oxygen into your alveoli, and faster heartbeats rush that Oxygen to hungry leg muscles!',
        id: 'Mengapa detak jantung dan napas SELALU naik bersamaan? Karena napas cepat memasok lebih banyak Oksigen ke alveolus, dan jantung cepat mengantarnya ke otot kaki!',
      },
      quickCheck: {
        question: {
          en: 'After 2 minutes of star-jumps, why do BOTH your pulse rate (BPM) AND your breathing rate increase sharply?',
          id: 'Setelah lompat bintang 2 menit, mengapa denyut nadi (BPM) DAN kecepatan napas sama-sama meningkat tajam?',
        },
        options: [
          { en: 'Active muscles burn energy rapidly and need extra Oxygen delivered faster by lungs + blood!', id: 'Otot yang bekerja keras butuh tambahan Oksigen lebih cepat dari paru-paru dan aliran darah!' },
          { en: 'Because jumping stops blood from flowing to the legs.', id: 'Karena melompat menghentikan aliran darah ke kaki.' },
          { en: 'Because bones need extra oxygen to turn soft.', id: 'Karena tulang butuh oksigen agar melunak.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Lungs load extra O₂ while the heart pumps faster to rush O₂ + glucose to muscles and clear out extra CO₂!',
          id: 'Paru-paru memasok ekstra O₂ sementara jantung memompa lebih cepat mengantar O₂ + glukosa ke otot dan membuang CO₂!',
        },
      },
    },
  ],
  videos: [
    {
      id: 'vid-digest-binocs',
      youtubeId: 'ZBZWgrfZFbU',
      title: { en: 'The Digestive System — Journey of Your Food!', id: 'Sistem Pencernaan — Petualangan Makanan di Tubuhmu!' },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '5 min',
      summary: { en: 'Follow a bite of food with Dr. Binocs from chewing teeth through the esophagus, stomach acids, small intestine, and large intestine!', id: 'Ikuti perjalanan makanan bersama Dr. Binocs mulai dari gigi di mulut, kerongkongan, lambung, usus halus, hingga usus besar!' },
      watchQuestions: [
        { en: 'How does saliva help start digestion inside your mouth?', id: 'Bagaimana air liur membantu memulai pencernaan di dalam mulut?' },
        { en: 'Which organ absorbs most of the nutrients into your bloodstream?', id: 'Organ manakah yang menyerap sebagian besar sari-sari makanan ke dalam darah?' },
        { en: 'Why is drinking water and eating fiber important for your large intestine?', id: 'Mengapa minum air dan makan serat penting untuk usus besar?' },
      ],
    },
    {
      id: 'vid-resp-binocs',
      youtubeId: 'mOKmjYwfDGU',
      title: { en: 'The Respiratory System — How Lungs Breathe!', id: 'Sistem Pernapasan — Cara Kerja Paru-Paru!' },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '4 min',
      summary: { en: 'See how your nose, trachea, bronchi, diaphragm, and alveoli deliver oxygen to your blood with every single breath!', id: 'Lihat bagaimana hidung, trakea, bronkus, diafragma, dan alveolus mengalirkan oksigen ke darah di tiap tarikan napas!' },
      watchQuestions: [
        { en: 'What muscle beneath your lungs moves up and down to help you breathe?', id: 'Otot apa di bawah paru-paru yang bergerak naik-turun membantu pernapasan?' },
        { en: 'What gas do we breathe IN, and what waste gas do we breathe OUT?', id: 'Gas apa yang kita hirup MASUK, dan gas sisa apa yang kita embuskan KELUAR?' },
        { en: 'Why is clean air (avoiding smoke) essential for healthy alveoli?', id: 'Mengapa udara bersih (menghindari asap rokok/polusi) penting bagi kesehatan alveolus?' },
      ],
    },
  ],
  fairTest: {
    investigationTitle: {
      en: 'Cambridge Fair Test: Exercise Intensity vs. Pulse Rate (BPM) & Recovery',
      id: 'Uji Adil Cambridge: Intensitas Olahraga vs. Denyut Jantung (BPM) & Pemulihan',
    },
    question: {
      en: 'How does increasing exercise intensity (Sitting Rest vs. Brisk Walking vs. 2-Min Star-Jumps) affect pulse rate (BPM) and breathing rate?',
      id: 'Bagaimana peningkatan intensitas olahraga (Duduk Istirahat vs. Jalan Cepat vs. Lompat Bintang 2 Menit) memengaruhi denyut nadi (BPM) dan frekuensi napas?',
    },
    changeVar: {
      en: 'Activity intensity level (Resting Sitting quietly, Brisk Walking 2 min, Star-Jumps 2 min)',
      id: 'Tingkat intensitas aktivitas (Duduk tenang, Jalan cepat 2 menit, Lompat bintang 2 menit)',
    },
    measureVar: {
      en: 'Wrist radial pulse in Beats Per Minute (15 sec count × 4) and breaths per minute immediately after each activity',
      id: 'Denyut nadi pergelangan per menit (hitungan 15 detik × 4) serta jumlah tarikan napas per menit tepat setelah aktivitas',
    },
    keepSameVars: [
      { en: 'Same student measuring pulse with index + middle fingers (NEVER the thumb!) on the exact same wrist spot', id: 'Siswa yang sama mengukur dengan jari telunjuk + tengah (BUKAN ibu jari!) di titik nadi yang sama' },
      { en: 'Exact 2-minute activity duration timed with a stopwatch', id: 'Durasi aktivitas tepat 2 menit diukur dengan stopwatch' },
      { en: 'Full 3-minute quiet seated rest between trials until pulse returns to resting baseline', id: 'Istirahat duduk tenang penuh 3 menit antar percobaan hingga nadi kembali normal' },
    ],
    predictionPrompt: {
      en: 'I predict pulse rate and breathing rate will climb highest after 2 minutes of star-jumps because hard-working leg and arm muscles need rapid extra oxygen!',
      id: 'Aku memprediksi denyut jantung dan frekuensi napas paling tinggi setelah lompat bintang 2 menit karena otot kaki & tangan butuh ekstra oksigen cepat!',
    },
    conclusion: {
      en: 'Vigorous exercise raises BOTH heart rate and breathing rate together so lungs supply extra oxygen and blood rushes oxygen + glucose rapidly to active muscles!',
      id: 'Olahraga intensif menaikkan detak jantung dan napas secara bersamaan agar paru-paru memasok ekstra oksigen dan darah cepat mengantarkannya ke otot aktif!',
    },
  },
  vocab: [
    { termEn: 'Skeleton', termId: 'Rangka / Tulang', pronunciation: '/ˈskel.ɪ.tən/', definition: { en: 'Living framework of 206 bones supporting the body and protecting vital organs.', id: 'Susunan 206 tulang hidup penopang tubuh dan pelindung organ vital.' }, example: { en: 'Your skull protects your brain and your ribcage shields heart & lungs.', id: 'Tengkorak melindungi otak dan tulang rusuk melindungi jantung serta paru-paru.' }, emoji: '🦴' },
    { termEn: 'Joint (Sendi)', termId: 'Sendi', pronunciation: '/dʒɔɪnt/', definition: { en: 'Flexible junction where two bones meet (hinge, ball-and-socket, pivot, saddle, gliding).', id: 'Penghubung antartulang yang memungkinkan gerak (engsel, peluru, putar, pelana, geser).' }, example: { en: 'Your elbow is a hinge joint while your shoulder is a ball-and-socket joint.', id: 'Siku adalah sendi engsel sedangkan bahu adalah sendi peluru.' }, emoji: '⚙️' },
    { termEn: 'Antagonistic Muscles', termId: 'Otot Antagonis', pronunciation: '/ænˌtæɡ.əˈnɪs.tɪk/', definition: { en: 'Opposing muscle pairs (like Biceps & Triceps) where one pulls while the other relaxes.', id: 'Pasangan otot berlawanan (seperti Bisep & Trisep): satu berkontraksi menarik, satunya relaksasi.' }, example: { en: 'Muscles only pull — never push!', id: 'Otot hanya bisa menarik — tidak pernah mendorong!' }, emoji: '💪' },
    { termEn: 'Nervous System', termId: 'Sistem Saraf', pronunciation: '/ˈnɜː.vəs ˈsɪs.təm/', definition: { en: 'Brain, spinal cord, and nerves sending lightning-fast signals controlling movement & reflexes.', id: 'Otak, sumsum tulang belakang, dan saraf pengirim sinyal cepat pengatur gerak & refleks.' }, example: { en: 'Your spinal cord triggers an instant reflex if you touch something hot.', id: 'Sumsum tulang belakang memicu gerak refleks cepat saat tersentuh benda panas.' }, emoji: '🧠' },
    { termEn: 'Diaphragm', termId: 'Diafragma', pronunciation: '/ˈdaɪ.ə.fræm/', definition: { en: 'Dome-shaped breathing muscle below the lungs that flattens down when you inhale.', id: 'Otot berbentuk kubah di bawah paru-paru yang mendatar turun saat kita menarik napas.' }, example: { en: 'When your diaphragm pulls down, fresh oxygen rushes into your lungs.', id: 'Saat diafragma mendatar turun, udara segar masuk ke paru-paru.' }, emoji: '🌬️' },
    { termEn: 'Alveoli', termId: 'Alveolus', pronunciation: '/ˌæl.viˈəʊ.laɪ/', definition: { en: '300 million microscopic air sacs in lungs where O₂ enters blood and CO₂ leaves.', id: '300 juta kantung udara mikroskopis di paru-paru tempat pertukaran O₂ dan CO₂.' }, example: { en: 'Clean smoke-free air keeps delicate alveoli walls healthy.', id: 'Udara bersih bebas asap menjaga dinding tipis alveolus tetap sehat.' }, emoji: '🫁' },
    { termEn: 'Peristalsis', termId: 'Gerak Peristaltik', pronunciation: '/ˌper.ɪˈstæl.sɪs/', definition: { en: 'Automatic smooth-muscle wave squeezes pushing swallowed food down the esophagus.', id: 'Gerakan meremas otomatis otot polos mendorong makanan melewati kerongkongan & usus.' }, example: { en: 'Peristalsis pushes lunch cleanly down into your stomach.', id: 'Gerak peristaltik mendorong makanan mulus turun ke lambung.' }, emoji: '🌊' },
    { termEn: 'Small Intestine & Villi', termId: 'Usus Halus & Vili', pronunciation: '/ˈvɪl.aɪ/', definition: { en: '6-meter digestive tube lined with tiny finger-like villi absorbing nutrients into blood.', id: 'Saluran pencernaan ~6 meter berlapiskan jonjot vili tempat penyerapan sari makanan ke darah.' }, example: { en: 'Over 90% of food nutrients enter blood through the small intestine.', id: 'Lebih dari 90% sari makanan diserap ke darah di usus halus.' }, emoji: '🧬' },
    { termEn: '4-Chamber Heart', termId: 'Jantung 4 Ruang', pronunciation: '/hɑːt/', definition: { en: 'Double-pump organ with Right/Left Atria & Ventricles keeping O₂-rich and O₂-poor blood separate.', id: 'Organ pompa ganda beruang 4 (Serambi & Bilik Kanan-Kiri) yang memisahkan darah kaya & miskin O₂.' }, example: { en: 'The thick Left Ventricle pumps oxygen-rich blood to your entire body.', id: 'Bilik Kiri berdinding tebal memompa darah beroksigen ke seluruh tubuh.' }, emoji: '🫀' },
    { termEn: 'Artery', termId: 'Arteri (Pembuluh Nadi)', pronunciation: '/ˈɑː.tər.i/', definition: { en: 'Thick muscular blood vessel carrying high-pressure blood AWAY from the heart.', id: 'Pembuluh darah berdinding tebal elastis pengalir darah KELUAR dari jantung.' }, example: { en: 'The Aorta is the largest artery leaving your Left Ventricle.', id: 'Aorta adalah arteri terbesar yang keluar dari Bilik Kiri.' }, emoji: '🔴' },
    { termEn: 'Vein', termId: 'Vena (Pembuluh Balik)', pronunciation: '/veɪn/', definition: { en: 'Blood vessel with one-way valves carrying blood smoothly BACK toward the heart.', id: 'Pembuluh darah berkatup satu arah yang membawa darah KEMBALI menuju jantung.' }, example: { en: 'One-way valves inside veins stop blood from flowing backward.', id: 'Katup satu arah di dalam vena mencegah darah mengalir balik.' }, emoji: '🔵' },
    { termEn: 'Capillary', termId: 'Pembuluh Kapiler', pronunciation: '/kəˈpɪl.ər.i/', definition: { en: 'Microscopic 1-cell-thick vessel swapping O₂, CO₂, and nutrients directly with body cells.', id: 'Pembuluh mikroskopis setipis 1 sel tempat pertukaran langsung O₂, CO₂ & nutrisi.' }, example: { en: 'Tiny capillaries wrap around every alveolus in your lungs.', id: 'Kapiler halus menyelimuti setiap alveolus di paru-parumu.' }, emoji: '🕸️' },
    { termEn: 'White Blood Cells', termId: 'Sel Darah Putih (Leukosit)', pronunciation: '/waɪt blʌd selz/', definition: { en: 'Immune cells patrolling blood to hunt and destroy invading bacteria and viruses.', id: 'Sel imun patroli darah yang memburu dan menghancurkan bakteri serta virus penginfeksi.' }, example: { en: 'White blood cells team up with vaccines to guard your health.', id: 'Sel darah putih bekerja sama dengan vaksin melindungi kesehatanmu.' }, emoji: '🛡️' },
    { termEn: 'Pulse Rate (BPM)', termId: 'Denyut Nadi (BPM)', pronunciation: '/pʌls reɪt/', definition: { en: 'Number of artery throbs per minute matching your heartbeat speed.', id: 'Jumlah denyutan nadi per menit yang menunjukkan kecepatan detak jantung.' }, example: { en: 'Check your pulse using your index and middle fingers — never your thumb!', id: 'Ukur nadimu pakai jari telunjuk & tengah — jangan pakai ibu jari!' }, emoji: '💓' },
  ],
  quiz: [
    {
      id: 'q-hb-1', chapterId: 'human-body-systems', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which part of the human skeleton protects the brain, and which protects the heart & lungs?', id: 'Bagian rangka manakah yang melindungi otak, dan manakah yang melindungi jantung & paru-paru?' },
      options: [
        { en: 'Skull (Tengkorak) protects brain; Ribcage (Tulang rusuk) protects heart & lungs.', id: 'Tengkorak melindungi otak; Tulang rusuk melindungi jantung & paru-paru.' },
        { en: 'Foot bones protect the brain.', id: 'Tulang kaki melindungi otak.' },
        { en: 'Arm bones protect the lungs.', id: 'Tulang lengan melindungi paru-paru.' },
        { en: 'Jawbone protects the heart.', id: 'Tulang rahang melindungi jantung.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Your skull acts like a helmet and your ribcage acts like a protective shield around heart and lungs!', id: 'Tengkorak bekerja bak helm pelindung otak dan tulang rusuk bagai sangkar pelindung jantung & paru-paru!' },
    },
    {
      id: 'q-hb-2', chapterId: 'human-body-systems', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which joint in your shoulder allows your arm to swing freely in ALL directions (360°)?', id: 'Sendi jenis apakah di bahumu yang memungkinkan lengan berayun ke SEGALA arah?' },
      options: [
        { en: 'Ball-and-socket joint (Sendi Peluru)', id: 'Sendi Peluru (Ball-and-socket)' },
        { en: 'Hinge joint (Sendi Engsel)', id: 'Sendi Engsel (Hinge)' },
        { en: 'Fixed skull joint (Sendi Mati)', id: 'Sendi Mati' },
        { en: 'Saddle joint (Sendi Pelana)', id: 'Sendi Pelana' },
      ],
      correctIndex: 0,
      explanation: { en: 'Shoulders and hips have ball-and-socket joints (sendi peluru), while knees and elbows have 1-way hinge joints (sendi engsel)!', id: 'Bahu dan pinggul punya sendi peluru (segala arah), sedangkan siku dan lutut punya sendi engsel (satu arah)!' },
    },
    {
      id: 'q-hb-3', chapterId: 'human-body-systems', type: 'concept', difficulty: 'Explorer',
      question: { en: 'What is the CORRECT order of organs food passes through in the Digestive System?', id: 'Urutan organ pencernaan manakah yang BENAR dilalui makanan?' },
      options: [
        { en: 'Mouth → Esophagus → Stomach → Small Intestine → Large Intestine → Anus', id: 'Mulut → Kerongkongan → Lambung → Usus Halus → Usus Besar → Anus' },
        { en: 'Mouth → Lungs → Heart → Stomach', id: 'Mulut → Paru-paru → Jantung → Lambung' },
        { en: 'Stomach → Mouth → Esophagus → Large Intestine', id: 'Lambung → Mulut → Kerongkongan → Usus Besar' },
        { en: 'Nose → Trachea → Small Intestine', id: 'Hidung → Trakea → Usus Halus' },
      ],
      correctIndex: 0,
      explanation: { en: 'Food moves down the esophagus to stomach, nutrients absorb in the small intestine, and water absorbs in the large intestine!', id: 'Makanan lewat kerongkongan ke lambung, sari makanan diserap di usus halus, lalu sisa air di usus besar!' },
    },
    {
      id: 'q-hb-4', chapterId: 'human-body-systems', type: 'application', difficulty: 'Scientist',
      question: { en: 'Why does your heart beat FASTER right after sprinting across the school playground?', id: 'Mengapa jantungmu berdetak LEBIH CEPAT sesaat setelah berlari kencang di lapangan?' },
      options: [
        { en: 'To pump oxygen-rich blood and glucose faster to hard-working muscles!', id: 'Untuk memompa darah kaya oksigen dan energi lebih cepat ke otot yang bekerja keras!' },
        { en: 'Because running shrinks the lungs.', id: 'Karena berlari mengecilkan paru-paru.' },
        { en: 'Because bones stop moving.', id: 'Karena tulang berhenti bergerak.' },
        { en: 'To cool down the stomach.', id: 'Untuk mendinginkan lambung.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Active muscles burn energy rapidly and require extra oxygen delivered quickly by faster blood flow!', id: 'Otot yang aktif butuh pasokan ekstra oksigen dan energi lebih cepat dari aliran darah!' },
    },
    {
      id: 'q-hb-5', chapterId: 'human-body-systems', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Blood vessels that carry high-pressure blood AWAY from the heart to the body are called:', id: 'Pembuluh darah bertekanan tinggi yang mengalirkan darah KELUAR dari jantung disebut:' },
      options: [
        { en: 'Arteries (Pembuluh Nadi / Arteri)', id: 'Pembuluh Nadi (Arteri)' },
        { en: 'Veins (Pembuluh Balik / Vena)', id: 'Pembuluh Balik (Vena)' },
        { en: 'Bronchi (Bronkus)', id: 'Bronkus' },
        { en: 'Esophagus (Kerongkongan)', id: 'Kerongkongan' },
      ],
      correctIndex: 0,
      explanation: { en: 'Remember A = Away (Arteries leave heart); Veins carry blood back with one-way valves!', id: 'Ingat A = Arteri (keluar dari jantung); Vena membawa darah kembali dengan katup satu arah!' },
    },
    {
      id: 'q-hb-6', chapterId: 'human-body-systems', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which digestive organ kills germs in swallowed food using gastric acid (HCl) and breaks down proteins?', id: 'Organ pencernaan manakah yang membunuh kuman makanan dengan asam HCl dan memecah protein?' },
      options: [
        { en: 'Stomach (Lambung)', id: 'Lambung (Stomach)' },
        { en: 'Lungs (Paru-paru)', id: 'Paru-paru' },
        { en: 'Heart (Jantung)', id: 'Jantung' },
        { en: 'Windpipe (Trakea)', id: 'Trakea' },
      ],
      correctIndex: 0,
      explanation: { en: 'Your stomach produces hydrochloric acid (HCl) to kill germs and enzyme Pepsin to break proteins!', id: 'Lambung menghasilkan asam klorida (HCl) pembunuh kuman dan enzim Pepsin pemecah protein!' },
    },
    {
      id: 'q-hb-7', chapterId: 'human-body-systems', type: 'application', difficulty: 'Scientist',
      question: { en: 'Which daily habit prevents spinal curvature disorders like scoliosis and kyphosis during growth?', id: 'Kebiasaan harian manakah yang mencegah gangguan tulang belakang seperti skoliosis dan kifosis?' },
      options: [
        { en: 'Sitting upright, wearing BOTH backpack straps evenly, morning sunlight (Vitamin D) & calcium-rich foods.', id: 'Duduk tegak, memakai kedua tali tas ransel seimbang, sinar matahari pagi (Vitamin D) & makanan berkalsium.' },
        { en: 'Carrying a heavy backpack on one shoulder only.', id: 'Memakai tas berat di satu bahu saja.' },
        { en: 'Hunching forward over tablets for 6 hours daily.', id: 'Membungkuk di depan tablet 6 jam tiap hari.' },
        { en: 'Avoiding all exercise and sunshine.', id: 'Menghindari semua olahraga dan sinar matahari.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Balanced upright posture + Vitamin D + Calcium keep your growing spine straight and strong!', id: 'Postur duduk tegak + Vitamin D + Kalsium menjaga tulang belakang tetap lurus dan kuat!' },
    },
    {
      id: 'q-hb-8', chapterId: 'human-body-systems', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'How do the Respiratory System and Circulatory System work as partners?', id: 'Bagaimana Sistem Pernapasan dan Sistem Peredaran Darah bekerja sama?' },
      options: [
        { en: 'Lungs load Oxygen into blood at the alveoli, and the Heart pumps that Oxygen to every cell!', id: 'Paru-paru memasukkan Oksigen ke darah di alveolus, lalu Jantung memompanya ke seluruh sel tubuh!' },
        { en: 'The heart digests rice while lungs bend elbows.', id: 'Jantung mencerna nasi sementara paru-paru menekuk siku.' },
        { en: 'They work completely independently with zero connection.', id: 'Keduanya bekerja terpisah tanpa hubungan apa pun.' },
        { en: 'Blood flows inside the windpipe.', id: 'Darah mengalir di dalam trakea.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Breathing loads O₂, digestion loads glucose, and blood circulation delivers both to every cell!', id: 'Pernapasan memasok O₂, pencernaan memasok glukosa, dan peredaran darah mengantarkannya ke seluruh sel!' },
    },
    {
      id: 'q-hb-9', chapterId: 'human-body-systems', type: 'concept', difficulty: 'Scientist',
      question: { en: 'What happens to your BICEPS and TRICEPS muscles when you bend your forearm UPWARD to lift a water bottle?', id: 'Apa yang terjadi pada otot BISEP dan TRISEP saat kamu menekuk lengan ke ATAS mengangkat botol minum?' },
      options: [
        { en: 'Biceps CONTRACTS (shortens & pulls) while Triceps RELAXES (lengthens)!', id: 'Otot Bisep BERKONTRAKSI (memendek & menarik) sementara Trisep RELAKSASI (memanjang)!' },
        { en: 'Both Biceps and Triceps push the bone upward together.', id: 'Bisep dan Trisep sama-sama mendorong tulang ke atas.' },
        { en: 'Triceps contracts while Biceps relaxes.', id: 'Trisep berkontraksi sementara Bisep relaksasi.' },
        { en: 'Only the elbow bone moves with zero muscle action.', id: 'Hanya tulang siku yang bergerak tanpa otot.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Muscles ONLY pull in opposing pairs: Biceps pulls the arm up, Triceps pulls it straight down!', id: 'Otot HANYA menarik secara berpasangan antagonis: Bisep menekuk ke atas, Trisep meluruskan ke bawah!' },
    },
    {
      id: 'q-hb-10', chapterId: 'human-body-systems', type: 'concept', difficulty: 'Scientist',
      question: { en: 'What happens to your DIAPHRAGM muscle and ribcage when you INHALE (breathe in)?', id: 'Apa yang terjadi pada otot DIAFRAGMA dan tulang rusuk saat kamu MENARIK NAPAS (inspirasi)?' },
      options: [
        { en: 'Diaphragm flattens DOWN and ribcage lifts UP/OUT, making chest volume larger!', id: 'Diafragma mendatar TURUN dan tulang rusuk terangkat, sehingga rongga dada membesar!' },
        { en: 'Diaphragm arches UP and ribcage shrinks inward.', id: 'Diafragma melengkung NAIK dan tulang rusuk mengecil.' },
        { en: 'Diaphragm freezes completely still.', id: 'Diafragma diam kaku tidak bergerak.' },
        { en: 'Lungs shrink smaller to pull air in.', id: 'Paru-paru mengempis untuk menyedot udara.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Expanding the chest cavity lowers internal air pressure so fresh oxygen-rich air flows cleanly into the lungs!', id: 'Membesarnya rongga dada menurunkan tekanan udara dalam paru-paru sehingga udara segar mengalir masuk!' },
    },
    {
      id: 'q-hb-11', chapterId: 'human-body-systems', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Which blood vessel type contains ONE-WAY VALVES to prevent slower-moving blood from flowing backward?', id: 'Pembuluh darah manakah yang memiliki KATUP SATU ARAH agar darah tidak mengalir balik ke belakang?' },
      options: [
        { en: 'Veins (Pembuluh Balik / Vena)', id: 'Pembuluh Balik (Vena)' },
        { en: 'Arteries (Pembuluh Nadi / Arteri)', id: 'Pembuluh Nadi (Arteri)' },
        { en: 'Trachea rings', id: 'Cincin trakea' },
        { en: 'Intestinal villi', id: 'Vili usus halus' },
      ],
      correctIndex: 0,
      explanation: { en: 'Because blood returning to the heart moves at lower pressure, veins rely on one-way valves to keep flow moving forward!', id: 'Karena darah balik bertekanan lebih rendah, vena dilengkapi katup satu arah agar aliran tetap menuju jantung!' },
    },
    {
      id: 'q-hb-12', chapterId: 'human-body-systems', type: 'concept', difficulty: 'Master',
      question: { en: 'Which heart chamber pumps oxygen-RICH blood into the Aorta to travel all around your entire body?', id: 'Ruang jantung manakah yang memompa darah KAYA OKSIGEN lewat Aorta menuju seluruh tubuh?' },
      options: [
        { en: 'Left Ventricle (Bilik Kiri)', id: 'Bilik Kiri (Left Ventricle)' },
        { en: 'Right Ventricle (Bilik Kanan)', id: 'Bilik Kanan (Right Ventricle)' },
        { en: 'Right Atrium (Serambi Kanan)', id: 'Serambi Kanan (Right Atrium)' },
        { en: 'Left Atrium (Serambi Kiri)', id: 'Serambi Kiri (Left Atrium)' },
      ],
      correctIndex: 0,
      explanation: { en: 'Right Ventricle pumps O₂-poor blood to the lungs; Left Ventricle pumps O₂-rich blood through the Aorta to the entire body!', id: 'Bilik Kanan memompa darah miskin O₂ ke paru-paru; Bilik Kiri memompa darah kaya O₂ lewat Aorta ke seluruh tubuh!' },
    },
    {
      id: 'q-hb-13', chapterId: 'human-body-systems', type: 'application', difficulty: 'Scientist',
      question: { en: 'Which blood component hunts invading bacteria & viruses, and which clots a scraped knee to stop bleeding?', id: 'Komponen darah manakah yang membasmi bakteri/virus, dan manakah yang membekukan luka lecet?' },
      options: [
        { en: 'White Blood Cells fight germs; Platelets (Trombosit) clot cuts!', id: 'Sel Darah Putih membasmi kuman; Keping Darah (Trombosit) membekukan luka!' },
        { en: 'Red Blood Cells fight viruses; Bones clot cuts.', id: 'Sel Darah Merah melawan virus; Tulang membekukan luka.' },
        { en: 'Alveoli clot blood; Stomach acid pumps oxygen.', id: 'Alveolus membekukan darah; Asam lambung memompa oksigen.' },
        { en: 'Only water stops bleeding.', id: 'Hanya air yang menghentikan perdarahan.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Red cells carry O₂, White cells fight germs, Platelets form scabs/clots, and Plasma carries liquid nutrients!', id: 'Sel darah merah angkut O₂, Sel darah putih basmi kuman, Trombosit bekukan luka, dan Plasma membawa nutrisi cair!' },
    },
    {
      id: 'q-hb-14', chapterId: 'human-body-systems', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Chewing white rice thoroughly makes it taste mildly sweet because saliva enzyme Amylase (Ptialin) begins CHEMICAL digestion of:', id: 'Mengunyah nasi putih lama terasa agak manis karena enzim Ptialin (Amilase) di air liur memulai pencernaan KIMIAWI terhadap:' },
      options: [
        { en: 'Starch / Carbohydrates → simpler sugars!', id: 'Zat Tepung (Amilum / Karbohidrat) → gula sederhana!' },
        { en: 'Iron nails → liquid water.', id: 'Besi → air cair.' },
        { en: 'Oxygen gas → carbon dioxide.', id: 'Gas oksigen → karbon dioksida.' },
        { en: 'Solid bones → muscles.', id: 'Tulang padat → otot.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Mouth digestion is BOTH mechanical (teeth chewing) AND chemical (saliva Amylase breaking starch into sugar)!', id: 'Di mulut terjadi pencernaan MEKANIS (gigi) SEKALIGUS KIMIAWI (enzim ptialin memecah amilum jadi gula)!' },
    },
    {
      id: 'q-hb-15', chapterId: 'human-body-systems', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'When measuring your wrist pulse during a Cambridge Exercise Fair Test, why must you use your INDEX and MIDDLE fingers instead of your THUMB?', id: 'Saat mengukur denyut nadi pergelangan pada Uji Adil Olahraga, mengapa harus memakai jari TELUNJUK & TENGAH dan bukan IBU JARI?' },
      options: [
        { en: 'Your thumb has its own strong pulse that would mix with and ruin your wrist count!', id: 'Ibu jari punya denyut nadi sendiri yang cukup kuat sehingga mengacaukan hasil hitungan!' },
        { en: 'Your thumb cannot bend near your wrist.', id: 'Ibu jari tidak bisa menyentuh pergelangan.' },
        { en: 'Index fingers speed up heartbeats.', id: 'Jari telunjuk mempercepat detak jantung.' },
        { en: 'Because arteries stop beating under thumbs.', id: 'Karena arteri berhenti berdetak di bawah ibu jari.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Using index + middle fingers gently over the radial artery ensures an accurate, uncontaminated BPM reading!', id: 'Jari telunjuk & tengah memberi hasil pembacaan denyut nadi BPM yang akurat tanpa gangguan denyut ibu jari!' },
    },
  ],
  trueFalse: [
    { id: 'tf-hb-1', statement: { en: 'Bones are active organs that can bend all by themselves without muscles.', id: 'Tulang adalah alat gerak aktif yang bisa bergerak sendiri tanpa otot.' }, isTrue: false, explanation: { en: 'FALSE! Bones are PASSIVE — MUSCLES are active organs that contract and pull bones to move!', id: 'SALAH! Tulang alat gerak PASIF — OTOT-lah alat gerak aktif yang berkontraksi menarik tulang!' } },
    { id: 'tf-hb-2', statement: { en: 'Oxygen enters your bloodstream inside millions of tiny lung air sacs called Alveoli.', id: 'Oksigen masuk ke pembuluh darah di jutaan kantung udara kecil paru-paru bernama Alveolus.' }, isTrue: true, explanation: { en: 'TRUE! Alveoli have paper-thin walls surrounded by capillaries for rapid O₂ and CO₂ gas exchange!', id: 'BENAR! Alveolus berdinding tipis dikelilingi kapiler untuk pertukaran cepat O₂ dan CO₂!' } },
    { id: 'tf-hb-3', statement: { en: 'The Small Intestine absorbs most food nutrients via villi, while the Large Intestine reabsorbs water.', id: 'Usus Halus menyerap sebagian besar sari makanan lewat vili, sedangkan Usus Besar menyerap sisa air.' }, isTrue: true, explanation: { en: 'TRUE! Both intestines perform distinct, indispensable jobs!', id: 'BENAR! Kedua usus menjalankan peran penting yang berbeda!' } },
    { id: 'tf-hb-4', statement: { en: 'Your heart muscle stops beating completely while you sleep at night.', id: 'Otot jantung berhenti berdetak sepenuhnya saat kamu tidur pulas di malam hari.' }, isTrue: false, explanation: { en: 'FALSE! Cardiac muscle works automatically 24/7 for life — it simply slows down calmly during sleep!', id: 'SALAH! Otot jantung bekerja otomatis 24 jam seumur hidup — hanya melambat tenang saat tidur!' } },
    { id: 'tf-hb-5', statement: { en: 'Your knee and elbow contain hinge joints (sendi engsel) that bend in one direction like a door.', id: 'Lutut dan siku memiliki sendi engsel yang menekuk satu arah seperti engsel pintu.' }, isTrue: true, explanation: { en: 'TRUE! Hinge joints bend smoothly in one plane!', id: 'BENAR! Sendi engsel bergerak satu arah seperti pintu!' } },
    { id: 'tf-hb-6', statement: { en: 'Muscles can BOTH pull bones closer AND push bones away.', id: 'Otot mampu MENARIK tulang mendekat SEKALIGUS MENDORONG tulang menjauh.' }, isTrue: false, explanation: { en: 'FALSE! Muscles can ONLY PULL (contract) — that is why they work in antagonistic pairs like Biceps & Triceps!', id: 'SALAH! Otot HANYA bisa MENARIK — itulah sebabnya otot bekerja berpasangan antagonis seperti Bisep & Trisep!' } },
    { id: 'tf-hb-7', statement: { en: 'Human blood inside veins is literally bright blue like blue paint.', id: 'Darah manusia di dalam pembuluh vena warnanya benar-benar biru terang seperti cat biru.' }, isTrue: false, explanation: { en: 'FALSE! Human blood is ALWAYS red (bright red with O₂, dark burgundy-red with less O₂) — blue is just a textbook color code!', id: 'SALAH! Darah manusia SELALU merah (merah cerah kaya O₂, merah tua pekat miskin O₂) — biru hanyalah kode warna gambar!' } },
    { id: 'tf-hb-8', statement: { en: 'Stomach hydrochloric acid (HCl) is an important body defense that kills germs in swallowed food.', id: 'Asam lambung (HCl) adalah benteng pertahanan tubuh yang membunuh kuman pada makanan tertelan.' }, isTrue: true, explanation: { en: 'TRUE! Alongside skin, nose mucus, and white blood cells, stomach acid protects us from infections!', id: 'BENAR! Bersama kulit, lendir hidung, dan sel darah putih, asam lambung melindungi kita dari infeksi!' } },
    { id: 'tf-hb-9', statement: { en: 'Carrying a heavy backpack on one shoulder every day can contribute to scoliosis (sideways spine curve).', id: 'Memakai tas ransel berat di satu bahu setiap hari dapat memicu skoliosis (tulang belakang melengkung ke samping).' }, isTrue: true, explanation: { en: 'TRUE! Always wear BOTH backpack straps evenly and sit upright!', id: 'BENAR! Selalu pakai kedua tali ransel seimbang dan duduk tegak!' } },
    { id: 'tf-hb-10', statement: { en: 'Antibiotics cure viral infections like the common cold or dengue fever.', id: 'Obat antibiotik dapat menyembuhkan infeksi virus seperti flu biasa atau demam berdarah.' }, isTrue: false, explanation: { en: 'FALSE! Antibiotics ONLY target bacteria, never viruses!', id: 'SALAH! Antibiotik HANYA membunuh bakteri, bukan virus!' } },
  ],
  matchPairs: [
    { id: 'm-hb-1', left: { en: 'Skull & Ribcage', id: 'Tengkorak & Tulang Rusuk' }, right: { en: 'Protect brain, heart & lungs', id: 'Melindungi otak, jantung & paru-paru' } },
    { id: 'm-hb-2', left: { en: 'Biceps & Triceps', id: 'Otot Bisep & Trisep' }, right: { en: 'Antagonistic pulling muscle pair', id: 'Pasangan otot antagonis penarik tulang' } },
    { id: 'm-hb-3', left: { en: 'Diaphragm & Alveoli', id: 'Diafragma & Alveolus' }, right: { en: 'Pump air & swap O₂ / CO₂ in lungs', id: 'Memompa udara & tukar O₂ / CO₂' } },
    { id: 'm-hb-4', left: { en: 'Stomach (HCl & Pepsin)', id: 'Lambung (HCl & Pepsin)' }, right: { en: 'Kills germs & breaks proteins', id: 'Membunuh kuman & memecah protein' } },
    { id: 'm-hb-5', left: { en: 'Small Intestine (Villi)', id: 'Usus Halus (Jonjot Vili)' }, right: { en: 'Absorbs nutrients into bloodstream', id: 'Menyerap sari makanan ke darah' } },
    { id: 'm-hb-6', left: { en: 'Left Ventricle & Aorta', id: 'Bilik Kiri & Aorta' }, right: { en: 'Pump O₂-rich blood to whole body', id: 'Memompa darah ber-O₂ ke seluruh tubuh' } },
    { id: 'm-hb-7', left: { en: 'Veins (Pembuluh Balik)', id: 'Vena (Pembuluh Balik)' }, right: { en: 'One-way valves carry blood to heart', id: 'Katup satu arah bawa darah ke jantung' } },
    { id: 'm-hb-8', left: { en: 'White Blood Cells', id: 'Sel Darah Putih (Leukosit)' }, right: { en: 'Immune soldiers fighting germs', id: 'Pasukan imun pembasmi kuman' } },
  ],
};
