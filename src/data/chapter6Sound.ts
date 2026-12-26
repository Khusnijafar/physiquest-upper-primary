import { Chapter } from '../types/curriculum';

// Standardized to Kurikulum Merdeka IPAS Kelas 5 (Fase C) Bab 1: Mendengar karena Bunyi (Topik C: Bunyi & Sifatnya, Topik D: Bagian & Kesehatan Telinga)
// × Cambridge Primary Science (0097) Stage 5 Physics (5Ps.01, 5Ps.02, 5Ps.03, 5Ps.04)
export const CHAPTER_6_SOUND: Chapter = {
  id: 'sound-vibrations',
  number: 6,
  grade: 5,
  strand: 'physics',
  slug: 'sound-vibrations',
  title: {
    en: 'Sound & Vibrations',
    id: 'Bunyi & Getaran',
  },
  subtitle: {
    en: 'Explore vibrating instruments, race sound across solids/liquids/gases, master pitch vs. volume, compare echo halls vs. studios, and inspect a 3D cutaway human ear!',
    id: 'Jelajahi sumber getaran, adu cepat bunyi di padat/cair/gas, bedakan nada vs. volume, bandingkan gema vs. peredam, dan amati anatomi 3D cutaway telinga manusia!',
  },
  gradeTag: {
    en: 'Grade 5 • Cambridge Stage 5 Physics (5Ps.01–04)',
    id: 'Kelas 5 SD • IPAS Bab 1 (Fase C) × Cambridge Stage 5 Sound',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 5 Bab 1: Hearing Because of Sound (Topik C: Sound Properties & Topik D: Human Ear Anatomy & Care)',
    id: 'Kurikulum Merdeka IPAS Kelas 5 Bab 1: Mendengar karena Bunyi (Topik C: Bunyi & Sifatnya, Topik D: Anatomi & Kesehatan Telinga)',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Science (0097): 5Ps.01 (Vibrating Sources), 5Ps.02–03 (Pitch vs. Volume), 5Ps.04 (Sound Mediums & Muffling)',
    id: 'Cambridge Primary Science (0097): 5Ps.01 (Sumber Getaran), 5Ps.02–03 (Tinggi Nada vs. Volume), 5Ps.04 (Medium & Peredam Bunyi)',
  },
  image: '/images/ch3-sound.jpg',
  themeColor: '#224E7A',
  accentBg: 'from-[#3B74A8] to-[#1D3E63]',
  badgeBg: 'bg-[#E3F1FA] text-[#1D476E] border-[#3B74A8]',
  emoji: '🎸',
  learningGoals: [
    {
      en: 'Explain that ALL sounds start from vibrating objects and require a medium of particles to travel (5Ps.01 • Merdeka Topik C).',
      id: 'Menjelaskan bahwa SEMUA bunyi berasal dari benda bergetar dan membutuhkan zat perantara (medium) untuk merambat (5Ps.01 • Merdeka Topik C).',
    },
    {
      en: 'Compare sound speeds across Solids, Liquids, Gases, and Vacuums using the particle model (5Ps.04).',
      id: 'Membandingkan kecepatan rambat bunyi pada Zat Padat, Cair, Gas, dan Ruang Hampa berdasarkan kerapatan partikel (5Ps.04).',
    },
    {
      en: 'Distinguish Pitch (frequency in Hz; Infra/Audio/Ultrasound) from Volume (amplitude in dB) and investigate how instrument length/tension changes pitch (5Ps.02–03).',
      id: 'Membedakan Tinggi Nada (frekuensi Hz: Infrasonik/Audiosonik/Ultrasonik) dan Volume (amplitudo dB) serta perubahan nada pada alat musik (5Ps.02–03).',
    },
    {
      en: 'Compare Echo (Gema), Reverberation (Gaung), and Sound Muffling, and trace sound through a 3D Cutaway Human Ear while practicing safe decibel habits (Merdeka Topik C & D).',
      id: 'Membedakan Gema, Gaung, dan Peredam Bunyi, melacak jalur bunyi di anatomi 3D telinga manusia, serta menerapkan kebiasaan sehat pelindung telinga (Merdeka Topik C & D).',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1: GOOD VIBRATIONS & HOW EVERY SOUND STARTS
    // =========================================================================
    {
      id: 's-1',
      title: {
        en: '1. Good Vibrations: How Every Sound Starts',
        id: '1. Getaran Hebat: Bagaimana Setiap Bunyi Bermula',
      },
      badge: { en: 'Lesson 1 • Sound Sources', id: 'Pelajaran 1 • Sumber Bunyi' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik C • Cambridge 5Ps.01',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik C • Cambridge 5Ps.01',
      },
      body: {
        en: 'Gently rest two fingers on the front of your throat and hum "Mmmmm!" Feel that buzz? That is your vocal cords VIBRATING rapidly back and forth! Every single sound in the universe — a strummed guitar, a shaken Sundanese Angklung, a buzzing bee, or thunder — begins when an object vibrates. Those vibrations push and bump neighboring particles, passing a invisible SOUND WAVE outward in all directions until it vibrates your eardrum!',
        id: 'Tempelkan dua jari dengan lembut di depan tenggorokanmu lalu bersenandunglah "Mmmmm!" Terasa bergetar? Itulah pita suaramu yang BERGETAR bolak-balik dengan cepat! Setiap bunyi di alam semesta — gitar yang dipetik, Angklung yang digoyangkan, kepakan lebah, hingga guntur — bermula dari benda yang bergetar. Getaran itu menabrak partikel di sekitarnya sehingga merambat sebagai GELOMBANG BUNYI ke segala arah sampai ke gendang telingamu!',
      },
      keyPoints: [
        {
          emoji: '🥁',
          label: { en: 'Seeing Invisible Vibrations', id: 'Membuktikan Getaran yang Tak Kasatmata' },
          detail: {
            en: 'Sprinkle uncooked rice grains onto a tight drum skin or dip a ringing tuning fork into water — the rice leaps and water splashes because sound energy is real mechanical vibration!',
            id: 'Taburkan butiran beras di atas membran kendang lalu pukul, atau celupkan garpu tala berbunyi ke air — beras melompat dan air memercik membuktikan bunyi adalah getaran nyata!',
          },
        },
        {
          emoji: '🌌',
          label: { en: 'Why Outer Space Is 100% Silent', id: 'Mengapa Luar Angkasa 100% Hening' },
          detail: {
            en: 'Sound NEEDS matter (solid, liquid, or gas particles) to bump together! Outer space is a VACUUM (ruang hampa) with zero air particles — so astronauts on the Moon MUST talk via radio waves inside their helmets!',
            id: 'Bunyi BUTUH partikel (padat, cair, atau gas) untuk merambat! Luar angkasa adalah RUANG HAMPA (vakum) tanpa udara — sehingga astronot di Bulan wajib berkomunikasi memakai radio di helm!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '"Sound waves carry wind/air molecules all the way from the speaker to your ear!"',
          id: '"Bunyi meniup partikel udara berpindah jauh dari speaker sampai ke telinga!"',
        },
        truth: {
          en: 'Particles only vibrate back-and-forth in place like falling dominoes! Only the WAVE ENERGY travels from the source to your ear!',
          id: 'Partikel hanya bergetar maju-mundur di tempatnya seperti barisan domino! Hanya ENERGI GELOMBANG-nya yang merambat menuju telinga!',
        },
      },
      realWorldExample: {
        en: 'Stop a ringing school bell or cymbal with your bare hand — the instant you stop the metal from vibrating, the sound stops dead!',
        id: 'Tahan lonceng sekolah atau simbal yang sedang berdenting dengan tanganmu — begitu getaran logam terhenti, bunyinya seketika langsung lenyap!',
      },
      funFact: {
        en: 'A tiny mosquito’s wings vibrate up to 600 times every single second — producing that unmistakable high-pitched "bzzzz" near your ear!',
        id: 'Sayap nyamuk mungil mengepak dan bergetar hingga 600 kali setiap detik — menghasilkan dengungan bernada tinggi "ngiing" di dekat telingamu!',
      },
      quickCheck: {
        question: {
          en: 'Why can two astronauts standing 2 meters apart on the Moon NOT hear each other directly without helmet radios?',
          id: 'Mengapa dua astronot yang berdiri berjarak 2 meter di Bulan TIDAK bisa saling mendengar langsung tanpa radio helm?',
        },
        options: [
          { en: 'The Moon is surrounded by a vacuum with zero air particles to carry sound vibrations.', id: 'Bulan berada di ruang hampa (vakum) tanpa partikel udara sebagai medium perambatan getaran bunyi.' },
          { en: 'Moon gravity pulls all sound downward.', id: 'Gravitasi Bulan menarik seluruh bunyi ke tanah.' },
          { en: 'Sound waves freeze in sunlight.', id: 'Gelombang bunyi membeku terkena sinar Matahari.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Exactly! No particles = no medium = zero sound transmission!',
          id: 'Tepat sekali! Tanpa partikel medium = bunyi tidak bisa merambat!',
        },
      },
    },

    // =========================================================================
    // LESSON 2: SOUND SPEED RACE ACROSS SOLIDS, LIQUIDS, GASES & VACUUM
    // =========================================================================
    {
      id: 's-2',
      title: {
        en: '2. Sound Speed Race: Solids vs. Liquids vs. Gases',
        id: '2. Adu Cepat Perambatan Bunyi: Padat vs. Cair vs. Gas',
      },
      badge: { en: 'Lesson 2 • Sound Mediums', id: 'Pelajaran 2 • Medium Bunyi' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik C • Cambridge 5Ps.04',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik C • Cambridge 5Ps.04',
      },
      body: {
        en: 'Which carries sound fastest: a steel rail, ocean water, or classroom air? SOLIDS win by a landslide! Because solid particles are packed tightly shoulder-to-shoulder, a vibration jumps from one atom to the next almost instantly (~5,000 m/s in steel!). In LIQUIDS like seawater, particles sit slightly looser (~1,480 m/s). In GASES like air, particles spread far apart, so sound travels slowest (~340 m/s) — and in a VACUUM, speed is 0 m/s!',
        id: 'Mana yang menghantarkan bunyi paling cepat: rel baja, air laut, atau udara kelas? BENDA PADAT juaranya! Karena partikel zat padat tersusun sangat rapat saling menempel, getaran berpindah nyaris seketika (~5.000 m/detik di baja!). Di ZAT CAIR seperti air laut, partikel agak renggang (~1.480 m/detik). Di GAS seperti udara, partikel berjauhan sehingga paling lambat (~340 m/detik) — dan di RUANG HAMPA kecepatannya 0 m/detik!',
      },
      comparisonTable: {
        title: { en: 'Sound Speed Race & Particle Spacing', id: 'Perbandingan Kecepatan Bunyi di 4 Medium' },
        headers: [
          { en: 'Medium', id: 'Medium Perambat' },
          { en: 'Approx. Sound Speed', id: 'Kecepatan Bunyi (±)' },
          { en: 'Particle Explanation & Everyday Proof', id: 'Alasan Partikel & Bukti Sehari-hari' },
        ],
        rows: [
          [
            { en: '1st: Solid (Steel / Wood)', id: 'Juara 1: Zat Padat (Baja / Kayu)' },
            { en: '~5,000 m/s (Steel)', id: '~5.000 m/detik (Baja)' },
            { en: 'Tightly packed lattice passes vibrations fastest! Ear on desk & string telephone!', id: 'Partikel sangat rapat tercepat meneruskan getaran! Ketukan meja & telepon benang!' },
          ],
          [
            { en: '2nd: Liquid (Ocean Water)', id: 'Juara 2: Zat Cair (Air Laut)' },
            { en: '~1,480 m/s', id: '~1.480 m/detik' },
            { en: 'Close sliding particles carry whale songs across hundreds of kilometers!', id: 'Partikel berdekatan menghantarkan nyanyian paus ratusan kilometer di samudra!' },
          ],
          [
            { en: '3rd: Gas (Air)', id: 'Juara 3: Gas (Udara)' },
            { en: '~340 m/s', id: '~340 m/detik' },
            { en: 'Far-apart particles take longer to bump — everyday talking & music in air.', id: 'Partikel berjauhan sehingga lebih lambat — suara percakapan sehari-hari di udara.' },
          ],
          [
            { en: '4th: Vacuum (Outer Space)', id: 'Tidak Merambat: Ruang Hampa' },
            { en: '0 m/s (Silent!)', id: '0 m/detik (Hening!)' },
            { en: 'Zero particles exist to pass vibrations along — total silence!', id: 'Tidak ada partikel apa pun untuk bergetar — hening total!' },
          ],
        ],
      },
      miniActivity: {
        title: { en: 'Desk Knock & Cup-String Telephone Test', id: 'Uji Ketukan Meja & Telepon Gelas Benang' },
        materials: { en: 'Wooden school desk, 2 paper cups, 3 m cotton string', id: 'Meja kayu, 2 gelas kertas, benang kasur 3 meter' },
        steps: [
          { en: 'Rest one ear gently on the wooden desk while a partner softly scratches the far corner — compare how loud it sounds through wood vs. lifting your head into air!', id: 'Tempelkan satu telinga di ujung meja kayu saat teman menggaruk pelan ujung lain — bandingkan kerasnya suara lewat kayu vs. lewat udara!' },
          { en: 'Connect two paper cups with cotton string pulled TAUT (tight) and whisper — feel the solid string carry clear words!', id: 'Hubungkan 2 gelas kertas dengan benang ditarik TEGANG lalu berbisiklah — rasakan benang padat menghantarkan suara dengan jelas!' },
          { en: 'Let the string droop loose (slack) and notice how the sound immediately fades away!', id: 'Kendurkan benangnya dan amati suara langsung melemah karena getaran teredam!' },
        ],
      },
      realWorldExample: {
        en: 'During a thunderstorm, you ALWAYS see the bright lightning flash BEFORE hearing the thunderboom — because light zooms at 300,000,000 m/s while sound crawls through air at just 340 m/s (~1 km every 3 seconds)!',
        id: 'Saat badai petir, kamu SELALU melihat kilatan cahaya LEBIH DULU sebelum mendengar gemuruh guntur — karena cahaya melesat 300.000 km/detik sedangkan bunyi di udara hanya ~340 m/detik (~1 km per 3 detik)!',
      },
      funFact: {
        en: 'Humpback whale songs travel underwater over 1,000 kilometers — roughly the distance from Jakarta all the way to Bali!',
        id: 'Nyanyian paus bungkuk dapat merambat di dalam air laut sejauh lebih dari 1.000 kilometer — setara jarak Jakarta hingga Bali!',
      },
      quickCheck: {
        question: {
          en: 'Why do we see a distant firework burst in the sky 2 seconds BEFORE hearing its loud "BOOM!"?',
          id: 'Mengapa kita melihat cahaya kembang api di langit 2 detik LEBIH DULU sebelum mendengar suara ledakan "DUAR!"?',
        },
        options: [
          { en: 'Light travels tremendously faster than sound waves moving through air.', id: 'Cahaya merambat jauh lebih cepat daripada gelombang bunyi di udara.' },
          { en: 'Sound travels faster than light.', id: 'Bunyi merambat lebih cepat daripada cahaya.' },
          { en: 'The firework explodes twice.', id: 'Kembang api meledak dua kali.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Light beats sound by nearly a million times in speed — so your eyes see the flash almost instantly while sound arrives later!',
          id: 'Kecepatan cahaya hampir sejuta kali lebih cepat daripada bunyi di udara — jadi mata langsung melihat kilatan lebih awal!',
        },
      },
    },

    // =========================================================================
    // LESSON 3: PITCH (HZ) VS VOLUME (DB) + INFRA/AUDIO/ULTRASOUND (3D DIAGRAM)
    // =========================================================================
    {
      id: 's-3',
      title: {
        en: '3. Pitch (Frequency / Hz) vs. Volume (Amplitude / dB)',
        id: '3. Tinggi Nada (Frekuensi / Hz) vs. Volume (Amplitudo / dB)',
      },
      badge: { en: 'Lesson 3 • Wave Physics', id: 'Pelajaran 3 • Nada vs. Volume' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik C • Cambridge 5Ps.02 & 5Ps.03',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik C • Cambridge 5Ps.02 & 5Ps.03',
      },
      diagramId: 'sound-pitch-volume-3d',
      body: {
        en: 'In Cambridge Science, NEVER mix up Pitch and Volume! PITCH (Tinggi Nada) is how HIGH or LOW a note sounds — controlled by FREQUENCY (number of vibrations per second, measured in Hertz / Hz). Shorter, thinner, or tighter strings & air columns vibrate FASTER → HIGHER pitch! VOLUME (Kuat Bunyi) is how LOUD or SOFT a sound is — controlled by AMPLITUDE (size of each vibration, measured in Decibels / dB). Striking or plucking harder creates BIGGER vibrations → LOUDER volume!',
        id: 'Dalam sains Cambridge, JANGAN tertukar antara Tinggi Nada dan Volume! TINGGI NADA (Pitch) adalah tinggi-rendahnya nada — ditentukan FREKUENSI (jumlah getaran per detik, satuan Hertz / Hz). Senar atau tabung udara yang lebih pendek, tipis, atau kencang bergetar LEBIH CEPAT → NADA TINGGI! VOLUME (Kuat Bunyi) adalah keras-lemahnya suara — ditentukan AMPLITUDO (simpangan/besar getaran, satuan Desibel / dB). Memukul atau memetik lebih kuat menghasilkan getaran lebih besar → VOLUME LEBIH KERAS!',
      },
      comparisonTable: {
        title: { en: '3 Frequency Ranges of Sound (Kurikulum Merdeka)', id: '3 Kelompok Frekuensi Bunyi Berdasarkan Daya Dengar' },
        headers: [
          { en: 'Frequency Class', id: 'Jenis Frekuensi' },
          { en: 'Range (Hertz)', id: 'Rentang Frekuensi' },
          { en: 'Who Can Hear / Use It?', id: 'Makhluk Hidup / Penerapannya' },
        ],
        rows: [
          [
            { en: 'Infrasound (Infrasonik)', id: 'Infrasonik' },
            { en: '< 20 Hz (Too low for humans)', id: '< 20 Hz (Terlalu rendah bagi manusia)' },
            { en: 'Elephants, whales, pigeons, crickets & earthquake detectors!', id: 'Gajah, paus, burung merpati, jangkrik & deteksi gempa bumi!' },
          ],
          [
            { en: 'Audible Sound (Audiosonik)', id: 'Audiosonik' },
            { en: '20 Hz – 20,000 Hz', id: '20 Hz – 20.000 Hz' },
            { en: 'Healthy human ears — speech, music, birdsong, sirens!', id: 'Telinga manusia normal — percakapan, musik, kicau burung!' },
          ],
          [
            { en: 'Ultrasound (Ultrasonik)', id: 'Ultrasonik' },
            { en: '> 20,000 Hz (Too high for humans)', id: '> 20.000 Hz (Terlalu tinggi bagi manusia)' },
            { en: 'Bats & dolphins (echolocation), hospital baby scans (USG), ship sonar!', id: 'Kelelawar & lumba-lumba (ekolokasi), USG medis dokter, sonar kapal!' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '🎸',
          label: { en: '3 Ways to Raise Pitch (Cambridge 5Ps.03)', id: '3 Cara Menaikkan Tinggi Nada' },
          detail: {
            en: 'Make a string or tube SHORTER, TIGHTER, or THINNER → vibrates faster → HIGHER pitch! Make it LONGER, LOOSER, or THICKER → vibrates slower → LOWER pitch!',
            id: 'Buat senar/tabung LEBIH PENDEK, LEBIH KENCANG, atau LEBIH TIPIS → bergetar lebih cepat → NADA TINGGI! Lebih panjang, kendur, atau tebal → NADA RENDAH!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '"Hitting a big bass drum harder makes its pitch higher!"',
          id: '"Memukul bedug atau drum besar lebih kuat akan membuat nadanya jadi tinggi!"',
        },
        truth: {
          en: 'Hitting harder ONLY increases AMPLITUDE (makes it LOUDER)! Its pitch stays LOW unless you tighten the drumhead skin!',
          id: 'Memukul lebih kuat HANYA memperbesar AMPLITUDO (suara makin KERAS)! Nadanya tetap RENDAH kecuali kulit drum dikencangkan!',
        },
      },
      realWorldExample: {
        en: 'Blow across the top of a water bottle filled 3/4 full vs. nearly empty: the fuller bottle has a SHORTER vibrating air column, producing a much HIGHER whistle pitch!',
        id: 'Tiup mulut botol kaca berisi 3/4 air dibanding botol hampir kosong: botol berisi banyak air punya kolom udara bergetar LEBIH PENDEK sehingga nadanya jauh LEBIH TINGGI!',
      },
      funFact: {
        en: 'Elephants rumble in infrasound (<20 Hz) that travels through the ground — letting herds warn friends up to 10 km away through their feet!',
        id: 'Gajah berkomunikasi dengan bunyi infrasonik (<20 Hz) yang merambat lewat tanah — bisa dideteksi kawanan lain lewat telapak kaki sejauh 10 km!',
      },
      quickCheck: {
        question: {
          en: 'A guitarist plucks a thick bass string softly, then plucks the exact same string much HARDER without touching the frets. What changed?',
          id: 'Seorang gitaris memetik senar bass tebal pelan-pelan, lalu memetik senar yang SAMA jauh lebih KUAT tanpa menekan fret. Apa yang berubah?',
        },
        options: [
          { en: 'The Volume increased (larger amplitude), while Pitch stayed the same low note.', id: 'Volumenya membesar (amplitudo lebih besar), sementara Tinggi Nadanya tetap rendah.' },
          { en: 'The Pitch turned into a tiny high whistle.', id: 'Tinggi nadanya berubah jadi peluit nyaring.' },
          { en: 'The frequency dropped to 0 Hz.', id: 'Frekuensinya turun menjadi 0 Hz.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Awesome Cambridge Physics! Harder pluck = more energy = bigger amplitude = LOUDER volume, same pitch!',
          id: 'Hebat! Petikan lebih kuat = energi lebih besar = amplitudo membesar = volume LEBIH KERAS, tinggi nada tetap!',
        },
      },
    },

    // =========================================================================
    // LESSON 4: ECHO (GEMA), REVERBERATION (GAUNG) & SOUND MUFFLING (3D CUTAWAY)
    // =========================================================================
    {
      id: 's-4',
      title: {
        en: '4. Echo (Gema), Reverberation (Gaung) & Soundproofing',
        id: '4. Pemantulan (Gema & Gaung) vs. Penyerapan Bunyi (Peredam)',
      },
      badge: { en: 'Lesson 4 • Acoustic Science', id: 'Pelajaran 4 • Gema & Peredam' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik C • Cambridge 5Ps.04',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik C • Cambridge 5Ps.04',
      },
      diagramId: 'sound-echo-studio-3d',
      body: {
        en: 'Just like a rubber ball bounces off concrete yet sinks softly into a pillow, sound waves either REFLECT or get ABSORBED! Hard, smooth walls (caves, cliffs, empty tiled halls) reflect sound strongly: when the wall is FAR (>17 m), the bounce arrives clearly AFTER you finish speaking — an ECHO (Gema)! When hard walls are CLOSE (~10 m), the bounce overlaps your voice — muddy REVERBERATION (Gaung)! Soft, porous materials (acoustic foam, carpets, velvet curtains, wool) trap vibrations inside tiny air pockets to ABSORB & MUFFLE sound!',
        id: 'Seperti bola karet yang memantul keras di lantai beton namun terhenti empuk di bantal, gelombang bunyi dapat DIPANTULKAN atau DISERAP! Dinding keras rata (gua, tebing, gedung kosong) memantulkan bunyi kuat: jika dinding JAUH (>17 m), bunyi pantul terdengar utuh SETELAH bunyi asli selesai — disebut GEMA (Echo)! Jika dinding DEKAT, bunyi pantul bertumpuk mengganggu suara asli — disebut GAUNG! Bahan empuk berpori (busa akustik, karpet, tirai tebal, wol) menyerap getaran sebagai PEREDAM BUNYI!',
      },
      comparisonTable: {
        title: { en: 'Gema (Echo) vs. Gaung (Reverberation) vs. Peredam (Absorption)', id: 'Perbedaan Gema, Gaung & Penyerapan Bunyi' },
        headers: [
          { en: 'Acoustic Effect', id: 'Peristiwa Akustik' },
          { en: 'Where It Happens', id: 'Tempat Terjadinya' },
          { en: 'What Your Ears Hear', id: 'Dampaknya bagi Pendengaran' },
        ],
        rows: [
          [
            { en: 'Echo (Gema)', id: 'Gema (Echo)' },
            { en: 'Far hard cliff / mountain valley (>17 m away)', id: 'Tebing gunung / gua luas (dinding jauh >17 m)' },
            { en: 'Clear repeated sound heard AFTER original finishes ("Halo!" → "...Halo!")', id: 'Bunyi pantul terdengar utuh jelas SETELAH bunyi asli selesai' },
          ],
          [
            { en: 'Reverberation (Gaung)', id: 'Gaung / Kerdam' },
            { en: 'Empty concrete room / tiled auditorium', id: 'Gedung kosong berdinding keras tanpa peredam' },
            { en: 'Overlapping echo arrives too fast → muddies & blurs speech!', id: 'Bunyi pantul datang terlalu cepat menumpuk suara asli sehingga tidak jelas!' },
          ],
          [
            { en: 'Sound Muffling (Peredam)', id: 'Penyerapan / Peredam Bunyi' },
            { en: 'Recording studio, cinema (foam, carpet, velvet)', id: 'Studio musik & bioskop (busa piramida, karpet, gorden tebal)' },
            { en: 'Soft porous surfaces absorb excess waves → crisp, clean studio audio!', id: 'Bahan empuk berpori menyerap getaran berlebih → suara jernih tanpa gaung!' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '🦇',
          label: { en: 'Nature’s Echolocation & Ocean Sonar', id: 'Ekolokasi Hewan & Sonar Kapal' },
          detail: {
            en: 'Bats and dolphins emit ultrasonic clicks and measure how fast echoes bounce back to locate insects, fish, and obstacles in pitch darkness — ships copy this with SONAR to map ocean depth!',
            id: 'Kelelawar dan lumba-lumba memancarkan bunyi ultrasonik lalu mengukur waktu pantulannya untuk berburu dalam gelap — kapal laut menirunya dengan teknologi SONAR pengukur kedalaman laut!',
          },
        },
      ],
      realWorldExample: {
        en: 'Ever noticed how an empty bedroom before moving furniture sounds super echoey (gaung), yet the moment you lay down a rug, curtains, and a bed, your voice sounds warm and clear? Soft furniture absorbs sound!',
        id: 'Pernah sadar kamar kosong yang baru dicat terdengar sangat bergaung, lalu begitu kasur, karpet, dan tirai dipasang suaramu langsung jernih? Perabot empuk menyerap pantulan bunyi!',
      },
      funFact: {
        en: 'The quietest room on Earth (an anechoic chamber lined with meter-deep fiberglass wedges) absorbs 99.99% of sound — so quiet you can hear your own heartbeat and blood flowing!',
        id: 'Ruangan paling sunyi di Bumi (ruang anechoic berlapiskan baji busa tebal) menyerap 99,99% bunyi — saking heningnya kamu bisa mendengar detak jantungmu sendiri!',
      },
      quickCheck: {
        question: {
          en: 'A school auditorium has loud, muddy reverberation (gaung) during assemblies. Which upgrade solves the problem best?',
          id: 'Aula sekolah mengalami gaung yang mengganggu kejelasan suara saat upacara dalam ruangan. Perbaikan manakah yang paling tepat?',
        },
        options: [
          { en: 'Install acoustic foam wall panels, heavy fabric curtains, and soft carpet.', id: 'Memasang panel busa akustik di dinding, tirai kain tebal, dan karpet empuk.' },
          { en: 'Cover every wall with shiny glass mirrors and polished marble.', id: 'Melapisi semua dinding dengan kaca cermin dan marmer licin.' },
          { en: 'Remove all chairs so the hall is completely empty.', id: 'Mengeluarkan semua kursi agar aula kosong melompong.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Soft porous materials trap sound waves and stop harsh reflections — eliminating gaung!',
          id: 'Bahan empuk dan berpori menyerap gelombang bunyi sehingga pantulan gaung berkurang drastis!',
        },
      },
    },

    // =========================================================================
    // LESSON 5: 3D CUTAWAY HUMAN EAR ANATOMY (MERDEKA BAB 1 TOPIK D!)
    // =========================================================================
    {
      id: 's-5',
      title: {
        en: '5. 3D Cutaway Human Ear: How We Hear & Keep Balance!',
        id: '5. Anatomi 3D Cutaway Telinga Manusia: Cara Mendengar & Keseimbangan!',
      },
      badge: { en: 'Lesson 5 • Human Hearing', id: 'Pelajaran 5 • Bagian Telinga' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik D • Organ Pendengaran Manusia',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik D • Telinga Luar, Tengah & Dalam',
      },
      diagramId: 'sound-ear-cutaway-3d',
      body: {
        en: 'Your ear is an engineering marvel split into 3 zones: OUTER EAR, MIDDLE EAR, and INNER EAR! First, your curved PINNA (Daun Telinga) funnels sound waves down the EAR CANAL until they vibrate the paper-thin EARDRUM (Gendang Telinga). Next, 3 microscopic OSSICLE BONES (Martil, Landasan, Sanggurdi — the smallest bones in your whole body!) amplify those vibrations into the snail-shaped COCHLEA (Rumah Siput) filled with fluid and tiny hair cells, which send signals along the AUDITORY NERVE to your brain! Bonus secret: the 3 arched SEMICIRCULAR CANALS above the cochlea keep your body balanced when walking or riding a bike!',
        id: 'Telingamu adalah keajaiban anatomi yang terbagi menjadi 3 bagian: TELINGA LUAR, TELINGA TENGAH, dan TELINGA DALAM! Mula-mula DAUN TELINGA menangkap gelombang bunyi lalu menyalurkannya lewat SALURAN TELINGA hingga menggetarkan GENDANG TELINGA. Berikutnya, 3 TULANG PENDENGARAN super mungil (Martil, Landasan, Sanggurdi — tulang terkecil di tubuh manusia!) memperkuat getaran menuju RUMAH SIPUT (Koklea) yang mengubah getaran menjadi sinyal saraf menuju OTAK lewat SARAF PENDENGARAN! Fakta unik: 3 SALURAN SETENGAH LINGKARAN di atas koklea menjaga KESEIMBANGAN tubuhmu saat berjalan dan bersepeda!',
      },
      comparisonTable: {
        title: { en: '3 Zones & 6 Key Organs of the Human Ear', id: '3 Zona & 6 Bagian Utama Telinga Manusia' },
        headers: [
          { en: 'Ear Zone & Organ', id: 'Bagian Telinga' },
          { en: 'Main Job', id: 'Fungsi Utama' },
        ],
        rows: [
          [
            { en: 'Outer: 1. Pinna & Ear Canal', id: 'Luar: 1. Daun & Saluran Telinga' },
            { en: 'Catches incoming sound waves and funnels them safely toward the eardrum (wax traps dust!)', id: 'Menangkap gelombang bunyi dari luar dan menyalurkannya ke gendang telinga (kotoran telinga menyaring debu!)' },
          ],
          [
            { en: 'Middle: 2. Eardrum (Gendang Telinga)', id: 'Tengah: 2. Gendang Telinga' },
            { en: 'Delicate stretched membrane that vibrates when sound waves strike it', id: 'Selaput tipis elastis yang langsung bergetar saat terkena gelombang bunyi' },
          ],
          [
            { en: 'Middle: 3. 3 Ossicle Bones (+ Eustachian Tube)', id: 'Tengah: 3. Tulang Pendengaran (+ Eustachius)' },
            { en: 'Hammer, Anvil & Stirrup amplify vibrations; Eustachian tube balances air pressure when flying!', id: 'Martil, Landasan & Sanggurdi memperkuat getaran; Saluran Eustachius menyeimbangkan tekanan udara!' },
          ],
          [
            { en: 'Inner: 4. Semicircular Canals', id: 'Dalam: 4. Saluran Setengah Lingkaran' },
            { en: 'Fluid-filled loops acting like a built-in gyroscope to maintain BODY BALANCE!', id: 'Tiga saluran berisi cairan sebagai alat KESEIMBANGAN TUBUH agar tidak terjatuh!' },
          ],
          [
            { en: 'Inner: 5. Cochlea (Rumah Siput)', id: 'Dalam: 5. Koklea (Rumah Siput)' },
            { en: 'Spiral organ converting fluid vibrations into electrical signals via microscopic hair cells', id: 'Organ berbentuk siput yang mengubah getaran menjadi impuls/sinyal listrik saraf' },
          ],
          [
            { en: 'Inner: 6. Auditory Nerve', id: 'Dalam: 6. Saraf Pendengaran' },
            { en: 'Carries sound signals to your brain so you recognize voices, music & warnings instantly!', id: 'Mengantarkan sinyal bunyi ke otak agar kamu mengenali suara, musik, dan bahaya!' },
          ],
        ],
      },
      realWorldExample: {
        en: 'Ever felt your ears "pop" riding up to Puncak mountain or taking off in an airplane? That is your EUSTACHIAN TUBE opening to equalize air pressure on both sides of your eardrum!',
        id: 'Pernah telinga terasa "pengang" lalu berbunyi klik saat naik ke pegunungan atau naik pesawat? Itu adalah SALURAN EUSTACHIUS yang menyeimbangkan tekanan udara di kedua sisi gendang telinga!',
      },
      funFact: {
        en: 'The stirrup bone (tulang sanggurdi / stapes) in your middle ear is only ~3 millimeters long — smaller than a single grain of rice — making it the tiniest bone in the entire human body!',
        id: 'Tulang sanggurdi (stapes) di telinga tengah panjangnya hanya ~3 milimeter — lebih kecil daripada sebutir beras — menjadikannya tulang terkecil di seluruh tubuh manusia!',
      },
      quickCheck: {
        question: {
          en: 'Besides hearing, which special inner-ear structure helps keep your body BALANCED when riding a bicycle?',
          id: 'Selain mendengar, bagian telinga dalam manakah yang bertugas menjaga KESEIMBANGAN tubuh saat kamu bersepeda?',
        },
        options: [
          { en: 'The Semicircular Canals (Saluran setengah lingkaran).', id: 'Saluran setengah lingkaran (Semicircular canals).' },
          { en: 'The Outer Pinna (Daun telinga).', id: 'Daun telinga bagian luar.' },
          { en: 'The Earwax.', id: 'Kotoran telinga.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spot on! Fluid inside the 3 Semicircular Canals tells your brain which way your head tilts so you stay balanced!',
          id: 'Tepat sekali! Cairan di dalam 3 Saluran Setengah Lingkaran memberi tahu otak posisi kepalamu agar tubuh tetap seimbang!',
        },
      },
    },

    // =========================================================================
    // LESSON 6: SAFE DECIBEL LIMITS & PROTECTING YOUR HEARING
    // =========================================================================
    {
      id: 's-6',
      title: {
        en: '6. Decibel Safety Chart & Protecting Your Precious Ears',
        id: '6. Batas Aman Desibel & Cara Merawat Kesehatan Telinga',
      },
      badge: { en: 'Lesson 6 • Ear Care', id: 'Pelajaran 6 • Kesehatan Telinga' },
      standardTag: {
        en: 'Merdeka IPAS Kls 5 Bab 1 Topik D • Cambridge 5Ps.02 Safety',
        id: 'Merdeka IPAS Kls 5 Bab 1 Topik D • Keselamatan Pendengaran',
      },
      body: {
        en: 'Inside your cochlea live thousands of microscopic sensory hair cells — and once damaged by super-loud noise (>85 dB for long periods), human hair cells CANNOT grow back! Scientists measure loudness on the DECIBEL (dB) scale. A quiet library is ~40 dB, normal conversation is ~60 dB, busy traffic reaches ~85 dB (caution threshold!), and loud fireworks or full-blast earphones can surge past 105–120 dB! Practicing smart ear habits keeps your hearing crystal-clear for life!',
        id: 'Di dalam rumah siput (koklea) terdapat ribuan sel rambut sensorik super halus — dan sekali rusak akibat kebisingan ekstrem (>85 dB terlalu lama), sel rambut telinga manusia TIDAK bisa tumbuh lagi! Ilmuwan mengukur keras bunyi dalam satuan DESIBEL (dB). Perpustakaan sekitar 40 dB, percakapan normal 60 dB, lalu lintas ramai 85 dB (ambang waspada!), dan petasan atau earphone volume penuh bisa tembus 105–120 dB! Rawat telingamu sejak dini agar pendengaran selalu jernih!',
      },
      comparisonTable: {
        title: { en: 'Everyday Sound Loudness (Decibel Safety Guide)', id: 'Skala Desibel (dB) & Tingkat Keamanan Pendengaran' },
        headers: [
          { en: 'Sound Source', id: 'Sumber Bunyi' },
          { en: 'Loudness (dB)', id: 'Kuat Bunyi (dB)' },
          { en: 'Ear Safety Rating', id: 'Status Keamanan Telinga' },
        ],
        rows: [
          [
            { en: 'Rustling leaves / Soft whisper', id: 'Gemericik daun / Bisikan lembut' },
            { en: '20 – 30 dB', id: '20 – 30 dB' },
            { en: '🟢 Completely Safe', id: '🟢 Sangat Aman' },
          ],
          [
            { en: 'Classroom talk / Quiet home', id: 'Obrolan kelas / Rumah tenang' },
            { en: '55 – 65 dB', id: '55 – 65 dB' },
            { en: '🟢 Safe & Comfortable', id: '🟢 Aman & Nyaman' },
          ],
          [
            { en: 'Heavy traffic / Loud blender', id: 'Lalu lintas padat / Blender keras' },
            { en: '85 – 90 dB', id: '85 – 90 dB' },
            { en: '🟡 Caution — Limit long exposure!', id: '🟡 Waspada — Jangan terlalu lama!' },
          ],
          [
            { en: 'Loud concert / Fireworks / Max earphones', id: 'Konser sangat keras / Petasan / Earphone 100%' },
            { en: '105 – 130 dB', id: '105 – 130 dB' },
            { en: '🔴 Danger — Wear ear defenders / Turn down!', id: '🔴 Berbahaya — Pakai pelindung telinga / Kecilkan!' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '🎧',
          label: { en: 'The Doctor-Approved 60 / 60 Headphone Rule!', id: 'Aturan Aman Earphone 60 / 60!' },
          detail: {
            en: 'Keep headphone/earphone volume at or below 60% for no longer than 60 minutes at a stretch, then give your ears a quiet break!',
            id: 'Atur volume earphone maksimal 60% selama paling lama 60 menit berturut-turut, lalu istirahatkan telinga di tempat tenang!',
          },
        },
        {
          emoji: '🚫',
          label: { en: 'NEVER Poke Cotton Buds Deep Inside!', id: 'JANGAN Korek Telinga Terlalu Dalam!' },
          detail: {
            en: 'A small layer of earwax naturally cleans and traps dust! Pushing cotton swabs deep packs wax harder and risks puncturing your delicate eardrum — gently wipe only the outer ear with a soft damp cloth!',
            id: 'Sedikit kotoran telinga secara alami melindungi dan menjebak debu! Memasukkan cotton bud terlalu dalam justru mendorong kotoran dan berisiko melukai gendang telinga — cukup bersihkan daun telinga luar dengan kain lembut!',
          },
        },
      ],
      realWorldExample: {
        en: 'Airport runway crew wear thick foam-lined ear defenders because jet engines roar at ~130 dB — porous foam absorbs dangerous sound energy before it reaches the eardrum!',
        id: 'Petugas landasan bandara memakai pelindung telinga berlapis busa tebal karena mesin jet meraung ~130 dB — busa peredam menyerap energi bunyi berbahaya sebelum mengenai gendang telinga!',
      },
      funFact: {
        en: 'Your ears keep working 24/7 even while you are fast asleep — your brain simply filters out familiar soft sounds while staying alert for loud emergency alarms!',
        id: 'Telingamu tetap bekerja 24 jam bahkan saat kamu tidur lelap — otak menyaring suara pelan biasa namun langsung membangunkanmu jika mendengar alarm bahaya!',
      },
      quickCheck: {
        question: {
          en: 'According to doctors, what is the safest rule when listening to study videos or music with headphones?',
          id: 'Menurut dokter THT, aturan apa yang paling aman saat mendengarkan video belajar atau musik memakai headphone/earphone?',
        },
        options: [
          { en: 'Follow the 60/60 Rule: max 60% volume for at most 60 minutes, then take a quiet break.', id: 'Ikuti Aturan 60/60: volume maksimal 60% selama paling lama 60 menit, lalu istirahatkan telinga.' },
          { en: 'Crank volume to 100% all afternoon.', id: 'Naikkan volume ke 100% sepanjang sore.' },
          { en: 'Clean deep inside the eardrum with sharp toothpicks.', id: 'Membersihkan bagian dalam dekat gendang telinga dengan benda keras.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Great hearing habit! The 60/60 Rule protects your delicate cochlea hair cells for life!',
          id: 'Kebiasaan hebat! Aturan 60/60 menjaga sel rambut halus di koklea tetap sehat seumur hidup!',
        },
      },
    },

    // =========================================================================
    // LESSON 7: NUSANTARA MUSICAL PHYSICS & FAIR-TEST MUFFLING ENQUIRY
    // =========================================================================
    {
      id: 's-7',
      title: {
        en: '7. Nusantara Instruments & Fair-Test Sound Muffling Enquiry',
        id: '7. Fisika Alat Musik Nusantara & Uji Adil Peredam Bunyi',
      },
      badge: { en: 'Lesson 7 • STEM & Culture', id: 'Pelajaran 7 • Musik & Uji Adil' },
      standardTag: {
        en: 'Merdeka Budaya × Cambridge 5Ps.03 & 5Ps.04 Fair Test',
        id: 'Merdeka Budaya Nusantara × Uji Adil Cambridge 5Ps.03–04',
      },
      body: {
        en: 'Traditional Indonesian instruments are living physics labs! Shake a Sundanese ANGKLUNG: shorter bamboo tubes hold shorter vibrating air columns → HIGH pitch, while taller tubes make LOW pitch! Pluck East Nusa Tenggara’s SASANDO palm-leaf harp: thinner, tighter strings vibrate faster → HIGH pitch! Strike Javanese GAMELAN bronze bars or a Minahasa KOLINTANG: shorter wooden/bronze bars vibrate faster → HIGH notes! And in Cambridge Science, we test acoustic insulators with a FAIR TEST measuring decibel drops!',
        id: 'Alat musik tradisional Nusantara adalah laboratorium fisika yang hidup! Goyangkan ANGKLUNG Sunda: tabung bambu pendek berisi kolom udara pendek → NADA TINGGI, tabung tinggi → NADA RENDAH! Petik SASANDO dari NTT: senar lebih tipis & kencang bergetar lebih cepat → NADA TINGGI! Pukul bilah GAMELAN Jawa atau KOLINTANG Minahasa: bilah pendek bergetar lebih cepat → NADA TINGGI! Di sains Cambridge, kita juga menguji bahan peredam bunyi lewat UJI ADIL menggunakan pengukur desibel!',
      },
      comparisonTable: {
        title: { en: 'Sample Cambridge Fair-Test Data: Which Material Muffles a 82 dB Buzzer Best?', id: 'Contoh Data Uji Adil Cambridge: Bahan Peredam Terbaik untuk Bel 82 dB' },
        headers: [
          { en: 'Wrapping Material (Change)', id: 'Bahan Pembungkus (Diubah)' },
          { en: 'Measured Loudness (Measure)', id: 'Hasil Pengukuran (dB)' },
          { en: 'Decibels Absorbed', id: 'Redaman Suara' },
        ],
        rows: [
          [
            { en: 'No wrap (Control)', id: 'Tanpa bungkus (Kontrol)' },
            { en: '82 dB', id: '82 dB' },
            { en: '0 dB (Baseline loud!)', id: '0 dB (Sangat keras!)' },
          ],
          [
            { en: 'Aluminum Foil (2 layers)', id: 'Aluminium Foil (2 lapis)' },
            { en: '79 dB', id: '79 dB' },
            { en: '−3 dB (Hard smooth metal reflects, barely muffles)', id: '−3 dB (Logam keras licin nyaris tak meredam)' },
          ],
          [
            { en: 'Bubble Wrap (2 layers)', id: 'Bubble Wrap (2 lapis)' },
            { en: '69 dB', id: '69 dB' },
            { en: '−13 dB (Trapped air bubbles help absorb!)', id: '−13 dB (Rongga udara cukup membantu meredam!)' },
          ],
          [
            { en: 'Thick Cotton Wool / Foam (2 layers)', id: 'Kapas / Busa Tebal (2 lapis)' },
            { en: '58 dB', id: '58 dB' },
            { en: '−24 dB 🏆 BEST Sound Insulator!', id: '−24 dB 🏆 Peredam Bunyi TERBAIK!' },
          ],
        ],
      },
      keyPoints: [
        {
          emoji: '🎋',
          label: { en: 'Try the Bamboo Angklung Pitch Synth in Virtual Lab!', id: 'Coba Angklung Bambu Interaktif di Virtual Lab!' },
          detail: {
            en: 'Jump to Tab 3 (Virtual Lab) to tap 5 bamboo tubes from Long (260 Hz Low) to Short (780 Hz High) and watch the live oscilloscope waves pack tighter as pitch rises!',
            id: 'Buka Tab 3 (Virtual Lab) untuk membunyikan 5 tabung bambu dari Panjang (260 Hz Rendah) hingga Pendek (780 Hz Tinggi) sambil mengamati gelombang osiloskop langsung!',
          },
        },
      ],
      realWorldExample: {
        en: 'Engineers testing electric car cabins and library ceilings run the exact same Fair Test — keeping sound source, distance, and thickness identical while comparing porous foam vs. solid boards!',
        id: 'Insinyur pembuat kabin mobil listrik dan perpustakaan melakukan Uji Adil persis seperti ini — menjaga sumber suara, jarak, dan ketebalan tetap sama saat membandingkan bahan peredam!',
      },
      funFact: {
        en: 'Every single Indonesian Angklung is hand-carved and tuned by shaving tiny bamboo slivers off the top edge until it rings at an exact musical frequency in Hertz!',
        id: 'Setiap buah Angklung Indonesia disetem manual oleh pengrajin dengan meraut tipis ujung bambunya hingga bergetar tepat pada frekuensi nada (Hz) yang diinginkan!',
      },
      quickCheck: {
        question: {
          en: 'Look at the Fair-Test muffling table above: WHY did thick cotton wool drop the buzzer from 82 dB down to 58 dB while aluminum foil only reached 79 dB?',
          id: 'Lihat tabel Uji Adil peredam di atas: MENGAPA kapas/busa tebal menurunkan bel dari 82 dB ke 58 dB sedangkan aluminium foil hanya ke 79 dB?',
        },
        options: [
          { en: 'Soft porous fibers with tiny air pockets trap and absorb sound vibrations far better than smooth metal foil.', id: 'Serat empuk berpori dengan rongga udara menyerap getaran bunyi jauh lebih baik dibanding logam foil yang keras licin.' },
          { en: 'Because aluminum foil created a vacuum.', id: 'Karena aluminium foil menciptakan ruang hampa.' },
          { en: 'Because cotton wool turned off the battery.', id: 'Karena kapas mematikan baterai bel.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Spot on! Soft, porous materials absorb sound energy, whereas hard shiny materials reflect it!',
          id: 'Tepat! Bahan empuk dan berpori menyerap energi bunyi, sedangkan bahan keras mengilap memantulkannya!',
        },
      },
    },
  ],
  videos: [
    {
      id: 'vid-sound-binocs',
      youtubeId: 'gdGyvGPZ1G0',
      title: {
        en: 'What is Sound? — Waves, Mediums, Pitch & Decibels',
        id: 'Apa Itu Bunyi? — Gelombang, Medium, Nada & Desibel',
      },
      channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
      duration: '4 min',
      summary: {
        en: 'Dr. Binocs explains how vibrations create sound waves, why sound cannot travel in a vacuum, and how frequency and decibels work!',
        id: 'Dr. Binocs menjelaskan bagaimana getaran membentuk gelombang bunyi, mengapa bunyi tak merambat di ruang hampa, serta frekuensi dan desibel!',
      },
      watchQuestions: [
        { en: 'How do sound vibrations reach our brain through the ear?', id: 'Bagaimana getaran bunyi sampai ke otak kita melalui telinga?' },
        { en: 'What unit do scientists use to measure sound loudness/volume?', id: 'Satuan apa yang digunakan ilmuwan untuk mengukur keras-lemahnya bunyi?' },
        { en: 'Why does sound travel differently through solids, liquids, and gases?', id: 'Mengapa kecepatan bunyi berbeda pada benda padat, cair, dan gas?' },
      ],
    },
    {
      id: 'vid-sound-scishow',
      youtubeId: '3-xKZKxXuu0',
      title: {
        en: 'What is Sound? — Physics Fun with Vibrations!',
        id: 'Apa Itu Bunyi? — Eksperimen Fisika Getaran!',
      },
      channel: 'SciShow Kids',
      duration: '4 min',
      summary: {
        en: 'Jessi and Squeaks explore fun hands-on sound vibration experiments you can try right at home!',
        id: 'Jessi dan Squeaks mengajak kita melihat eksperimen getaran bunyi seru yang mudah dicoba di rumah!',
      },
      watchQuestions: [
        { en: 'What happens to rice grains on a drum skin when you bang nearby?', id: 'Apa yang terjadi pada butiran beras di atas membran drum saat dipukul?' },
        { en: 'How does changing a rubber band’s tightness change its pitch?', id: 'Bagaimana mengubah kekencangan karet gelang memengaruhi tinggi nadanya?' },
        { en: 'Can you see vibrations even though sound waves in air are invisible?', id: 'Bisakah kita melihat getaran meski gelombang bunyi di udara tak kasatmata?' },
      ],
    },
  ],
  fairTest: {
    investigationTitle: {
      en: 'Cambridge Fair Test: Which Material Muffles Sound Best?',
      id: 'Uji Adil Cambridge: Bahan Mana yang Paling Baik Meredam Bunyi?',
    },
    question: {
      en: 'Which wrapping material reduces the decibel volume of a ringing alarm buzzer the most?',
      id: 'Bahan pembungkus manakah yang paling banyak menurunkan tingkat desibel (dB) suara bel alarm?',
    },
    changeVar: {
      en: 'Type of material wrapped around the box (cotton wool/foam, bubble wrap, cardboard, aluminum foil)',
      id: 'Jenis bahan pembungkus kotak (kapas/busa, bubble wrap, kardus, aluminium foil)',
    },
    measureVar: {
      en: 'Loudness measured in decibels (dB) using a sound meter app',
      id: 'Tingkat kekerasan bunyi dalam satuan desibel (dB) memakai pengukur suara',
    },
    keepSameVars: [
      { en: 'Exact same buzzer sound & constant volume setting (82 dB baseline)', id: 'Sumber bel dan tingkat volume awal yang sama persis (82 dB)' },
      { en: 'Exact same distance (1 meter) from wrapped box to sound meter', id: 'Jarak yang sama persis (1 meter) dari kotak ke pengukur suara' },
      { en: 'Exact same wrapping thickness (2 layers) for every tested material', id: 'Ketebalan yang sama persis (2 lapis) untuk setiap bahan yang diuji' },
    ],
    predictionPrompt: {
      en: 'I predict soft porous cotton wool/foam will absorb the most vibrations and give the lowest decibel reading.',
      id: 'Aku memprediksi kapas/busa empuk berpori akan menyerap getaran terbanyak dan menghasilkan angka desibel terendah.',
    },
    conclusion: {
      en: 'Soft, porous materials filled with tiny air pockets absorb sound energy best, whereas hard smooth foil reflects sound and barely muffles it!',
      id: 'Bahan empuk berpori dengan rongga udara menyerap energi bunyi paling baik, sedangkan logam foil yang keras licin hampir tidak meredam bunyi!',
    },
  },
  vocab: [
    { termEn: 'Vibration', termId: 'Getaran', pronunciation: '/vaɪˈbreɪ.ʃən/', definition: { en: 'Rapid back-and-forth movement of an object that creates sound waves.', id: 'Gerakan bolak-balik benda secara cepat yang menghasilkan gelombang bunyi.' }, example: { en: 'Guitar strings and vocal cords create sound through vibration.', id: 'Senar gitar dan pita suara menghasilkan bunyi lewat getaran.' }, emoji: '〰️' },
    { termEn: 'Pitch', termId: 'Tinggi Nada', pronunciation: '/pɪtʃ/', definition: { en: 'How high or low a sound is, determined by vibration speed (frequency in Hz).', id: 'Tinggi atau rendahnya bunyi yang ditentukan kecepatan getaran (frekuensi dalam Hz).' }, example: { en: 'Short bamboo angklung tubes make a high pitch.', id: 'Tabung bambu angklung pendek menghasilkan nada tinggi.' }, emoji: '🎵' },
    { termEn: 'Frequency (Hz)', termId: 'Frekuensi (Hz)', pronunciation: '/ˈfriː.kwən.si/', definition: { en: 'Number of complete vibrations per second, measured in Hertz (Hz).', id: 'Banyaknya getaran setiap satu detik dengan satuan Hertz (Hz).' }, example: { en: 'Humans hear audible frequencies from 20 Hz to 20,000 Hz.', id: 'Manusia mendengar bunyi audiosonik antara 20 Hz hingga 20.000 Hz.' }, emoji: '📈' },
    { termEn: 'Volume (Amplitude)', termId: 'Volume / Kuat Bunyi', pronunciation: '/ˈvɒl.juːm/', definition: { en: 'How loud or soft a sound is, determined by vibration size (amplitude).', id: 'Keras atau lemahnya bunyi yang ditentukan besar simpangan getaran (amplitudo).' }, example: { en: 'Hitting a drum harder increases amplitude and volume.', id: 'Memukul drum lebih kuat memperbesar amplitudo dan volumenya.' }, emoji: '🔊' },
    { termEn: 'Decibel (dB)', termId: 'Desibel (dB)', pronunciation: '/ˈdes.ɪ.bel/', definition: { en: 'The scientific unit used to measure sound volume / loudness.', id: 'Satuan ilmiah untuk mengukur tingkat kekerasan bunyi.' }, example: { en: 'Keep sounds below 85 dB to protect delicate inner-ear cells.', id: 'Jaga suara di bawah 85 dB agar sel rambut telinga tetap aman.' }, emoji: '📊' },
    { termEn: 'Medium', termId: 'Medium Perambat', pronunciation: '/ˈmiː.di.əm/', definition: { en: 'Solid, liquid, or gas matter carrying sound waves (fastest in solids!).', id: 'Zat padat, cair, atau gas tempat gelombang bunyi merambat (tercepat di padat!).' }, example: { en: 'Sound travels 15× faster in solid steel than in air.', id: 'Bunyi merambat 15× lebih cepat di baja padat dibanding di udara.' }, emoji: '🌊' },
    { termEn: 'Vacuum', termId: 'Ruang Hampa', pronunciation: '/ˈvæk.juːm/', definition: { en: 'Empty space with zero particles — sound cannot travel in a vacuum.', id: 'Ruang kosong tanpa partikel medium — bunyi tidak bisa merambat di sini.' }, example: { en: 'Outer space is a silent vacuum.', id: 'Luar angkasa adalah ruang hampa yang hening.' }, emoji: '🌌' },
    { termEn: 'Ultrasound', termId: 'Ultrasonik (>20.000 Hz)', pronunciation: '/ˈʌl.trə.saʊnd/', definition: { en: 'Super-high frequency sound above 20,000 Hz used by bats, dolphins, and medical scans.', id: 'Bunyi berfrekuensi sangat tinggi di atas 20.000 Hz yang dipakai kelelawar, lumba-lumba, dan USG.' }, example: { en: 'Bats hunt in darkness using ultrasonic echolocation.', id: 'Kelelawar berburu dalam gelap memakai ekolokasi ultrasonik.' }, emoji: '🦇' },
    { termEn: 'Echo (Gema)', termId: 'Gema (Echo)', pronunciation: '/ˈek.əʊ/', definition: { en: 'A clear reflected sound heard AFTER the original sound finishes (far wall >17 m).', id: 'Bunyi pantul terdengar utuh jelas SETELAH bunyi asli selesai (dinding jauh >17 m).' }, example: { en: 'Shouting toward a mountain cliff creates a clear echo.', id: 'Berteriak ke arah tebing gunung menghasilkan gema yang jelas.' }, emoji: '🏔️' },
    { termEn: 'Reverberation (Gaung)', termId: 'Gaung / Kerdam', pronunciation: '/rɪˌvɜː.bəˈreɪ.ʃən/', definition: { en: 'Overlapping reflected sound from nearby hard walls that makes speech muddy.', id: 'Bunyi pantul dari dinding dekat yang menumpuk bunyi asli sehingga suara tidak jelas.' }, example: { en: 'Empty concrete halls suffer from gaung until foam panels are added.', id: 'Aula beton kosong bergaung sebelum dipasang busa peredam.' }, emoji: '🏛️' },
    { termEn: 'Sound Insulator', termId: 'Peredam Bunyi', pronunciation: '/saʊnd ˈɪn.sjʊ.leɪ.tər/', definition: { en: 'Soft porous material (foam, carpet, wool, curtains) absorbing sound waves.', id: 'Bahan empuk berpori (busa, karpet, wol, tirai) penyerap getaran bunyi.' }, example: { en: 'Recording studios line walls with pyramid acoustic foam.', id: 'Studio rekaman melapisi dindingnya dengan busa akustik piramida.' }, emoji: '🎧' },
    { termEn: 'Eardrum & Ossicles', termId: 'Gendang & Tulang Telinga', pronunciation: '/ˈɪə.drʌm/', definition: { en: 'The vibrating middle-ear membrane plus 3 tiny bones (hammer, anvil, stirrup) amplifying sound.', id: 'Selaput tipis bergetar beserta 3 tulang pendengaran mungil (martil, landasan, sanggurdi).' }, example: { en: 'The stirrup ossicle is the tiniest bone in the human body.', id: 'Tulang sanggurdi adalah tulang terkecil di tubuh manusia.' }, emoji: '👂' },
    { termEn: 'Cochlea', termId: 'Koklea (Rumah Siput)', pronunciation: '/ˈkɒk.li.ə/', definition: { en: 'Spiral inner-ear organ turning vibrations into nerve signals for the brain.', id: 'Organ berbentuk siput di telinga dalam yang mengubah getaran menjadi sinyal saraf ke otak.' }, example: { en: 'Protecting cochlea hair cells preserves clear hearing for life.', id: 'Menjaga sel rambut koklea melindungi pendengaran seumur hidup.' }, emoji: '🐚' },
    { termEn: 'Semicircular Canals', termId: 'Saluran Setengah Lingkaran', pronunciation: '/ˌsem.iˈsɜː.kjʊ.lər kəˈnælz/', definition: { en: 'Three fluid-filled inner-ear loops controlling your body’s sense of balance!', id: 'Tiga saluran berisi cairan di telinga dalam sebagai alat keseimbangan tubuh!' }, example: { en: 'Semicircular canals help you stay upright while cycling.', id: 'Saluran setengah lingkaran membantumu seimbang saat bersepeda.' }, emoji: '⚖️' },
  ],
  quiz: [
    {
      id: 'q-s-1', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Explorer',
      question: { en: 'What MUST happen for any object to produce a sound?', id: 'Apa yang HARUS terjadi agar suatu benda dapat menghasilkan bunyi?' },
      options: [
        { en: 'It must vibrate back and forth.', id: 'Benda tersebut harus bergetar bolak-balik.' },
        { en: 'It must glow with light.', id: 'Benda itu harus menyala bercahaya.' },
        { en: 'It must be brightly painted.', id: 'Benda itu harus dicat warna cerah.' },
        { en: 'It must be magnetized.', id: 'Benda itu harus bermagnet.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Every single sound starts from vibrating matter!', id: 'Setiap bunyi selalu bermula dari benda yang bergetar!' },
    },
    {
      id: 'q-s-2', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Through which medium does sound travel the FASTEST?', id: 'Melalui medium manakah bunyi merambat PALING CEPAT?' },
      options: [
        { en: 'Outer space (Vacuum)', id: 'Luar angkasa (Ruang hampa)' },
        { en: 'Air (Gas)', id: 'Udara (Gas)' },
        { en: 'Ocean water (Liquid)', id: 'Air laut (Cair)' },
        { en: 'A solid steel railway track (Solid)', id: 'Rel kereta dari baja (Zat Padat)' },
      ],
      correctIndex: 3,
      explanation: { en: 'Solid particles are packed closest together, passing vibrations fastest (~5,000 m/s in steel)!', id: 'Partikel zat padat tersusun paling rapat sehingga meneruskan getaran paling cepat (~5.000 m/detik di baja)!' },
    },
    {
      id: 'q-s-3', chapterId: 'sound-vibrations', type: 'application', difficulty: 'Scientist',
      question: { en: 'Rani stretches a rubber band tighter across a shoebox and plucks it. How does the sound change?', id: 'Rani mengencangkan karet gelang di kotak sepatu lalu memetiknya. Bagaimana perubahan bunyinya?' },
      options: [
        { en: 'The pitch becomes HIGHER because it vibrates faster.', id: 'Nadanya menjadi LEBIH TINGGI karena bergetar lebih cepat.' },
        { en: 'The pitch becomes LOWER because it vibrates slower.', id: 'Nadanya menjadi LEBIH RENDAH karena bergetar lebih lambat.' },
        { en: 'The sound stops completely.', id: 'Bunyinya hilang sama sekali.' },
        { en: 'It becomes infrasound.', id: 'Bunyinya menjadi infrasonik.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Tighter, shorter, or thinner strings vibrate FASTER (higher frequency) = HIGHER pitch!', id: 'Senar lebih kencang, pendek, atau tipis bergetar LEBIH CEPAT (frekuensi tinggi) = NADA LEBIH TINGGI!' },
    },
    {
      id: 'q-s-4', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Explorer',
      question: { en: 'What is the difference between PITCH and VOLUME?', id: 'Apa perbedaan antara TINGGI NADA (Pitch) dan VOLUME (Kuat Bunyi)?' },
      options: [
        { en: 'Pitch is how high/low a note is (frequency Hz); Volume is how loud/soft it is (amplitude dB).', id: 'Tinggi Nada adalah tinggi-rendahnya nada (frekuensi Hz); Volume adalah keras-lemahnya bunyi (amplitudo dB).' },
        { en: 'Pitch and Volume mean the exact same thing.', id: 'Tinggi Nada dan Volume artinya sama persis.' },
        { en: 'Volume only exists in water, Pitch only in air.', id: 'Volume hanya ada di air, Nada hanya di udara.' },
        { en: 'Pitch is measured in kilograms.', id: 'Tinggi Nada diukur dalam kilogram.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge 5Ps.02 key rule: Frequency (Hz) = Pitch; Amplitude (dB) = Volume!', id: 'Kunci fisika bunyi: Frekuensi (Hz) = Tinggi Nada; Amplitudo (dB) = Volume!' },
    },
    {
      id: 'q-s-5', chapterId: 'sound-vibrations', type: 'cambridge-enquiry', difficulty: 'Scientist',
      question: { en: 'Five identical glass bottles hold different amounts of water. When you BLOW across the top, which bottle plays the HIGHEST pitch?', id: 'Lima botol kaca identik diisi air dengan ketinggian berbeda. Saat kamu MENIUP mulut botol, botol mana yang bernada PALING TINGGI?' },
      options: [
        { en: 'The bottle with the MOST water (shortest column of vibrating air).', id: 'Botol berisi air PALING BANYAK (kolom udara yang bergetar paling pendek).' },
        { en: 'The completely empty bottle (longest column of vibrating air).', id: 'Botol yang kosong (kolom udara paling panjang).' },
        { en: 'All five bottles make the exact same pitch.', id: 'Kelima botol menghasilkan nada sama persis.' },
        { en: 'None of them vibrate.', id: 'Tidak ada yang bergetar.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Blowing vibrates the AIR column! Shortest air column (most water) vibrates fastest = HIGHEST pitch!', id: 'Saat ditiup, kolom UDARA yang bergetar! Kolom udara terpendek (air terbanyak) bergetar paling cepat = NADA TERTINGGI!' },
    },
    {
      id: 'q-s-6', chapterId: 'sound-vibrations', type: 'application', difficulty: 'Explorer',
      question: { en: 'On a Sundanese bamboo Angklung set, how does the SHORTEST bamboo tube compare to the LONGEST tube?', id: 'Pada seperangkat Angklung bambu Sunda, bagaimana nada tabung bambu TERPENDEK dibanding tabung TERPANJANG?' },
      options: [
        { en: 'The shortest bamboo tube vibrates fastest and plays the HIGHEST pitch!', id: 'Tabung bambu terpendek bergetar paling cepat sehingga menghasilkan NADA PALING TINGGI!' },
        { en: 'The shortest tube always plays the lowest bass note.', id: 'Tabung terpendek selalu menghasilkan nada bass terendah.' },
        { en: 'Tube length has zero effect on pitch.', id: 'Panjang tabung tidak berpengaruh sama sekali pada nada.' },
        { en: 'Bamboo cannot produce sound waves.', id: 'Bambu tidak bisa menghasilkan gelombang bunyi.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Shorter vibrating tubes = higher frequency = HIGHER musical pitch!', id: 'Tabung getar lebih pendek = frekuensi lebih tinggi = NADA LEBIH TINGGI!' },
    },
    {
      id: 'q-s-7', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Sound frequencies ABOVE 20,000 Hz used by bats, dolphins, and medical baby scans (USG) are called:', id: 'Bunyi berfrekuensi DI ATAS 20.000 Hz yang dimanfaatkan kelelawar, lumba-lumba, dan alat USG dokter disebut:' },
      options: [
        { en: 'Ultrasound (Ultrasonik)', id: 'Ultrasonik (Ultrasound)' },
        { en: 'Infrasound (Infrasonik)', id: 'Infrasonik (Infrasound)' },
        { en: 'Audible sound (Audiosonik)', id: 'Audiosonik (Audible)' },
        { en: 'Vacuum waves', id: 'Gelombang vakum' },
      ],
      correctIndex: 0,
      explanation: { en: '<20 Hz = Infrasonik, 20–20.000 Hz = Audiosonik (humans!), >20.000 Hz = Ultrasonik!', id: '<20 Hz = Infrasonik, 20–20.000 Hz = Audiosonik (manusia!), >20.000 Hz = Ultrasonik!' },
    },
    {
      id: 'q-s-8', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Master',
      question: { en: 'How is an ECHO (Gema) different from REVERBERATION (Gaung)?', id: 'Apa perbedaan GEMA (Echo) dengan GAUNG (Reverberation)?' },
      options: [
        { en: 'An echo arrives clearly AFTER the original sound finishes; gaung overlaps with the original sound making speech muddy.', id: 'Gema terdengar utuh jelas SETELAH bunyi asli selesai; gaung bertumpuk dengan bunyi asli sehingga suara kurang jelas.' },
        { en: 'An echo only happens underwater.', id: 'Gema hanya terjadi di dalam air.' },
        { en: 'Gaung is caused by light, echo by sound.', id: 'Gaung disebabkan cahaya, gema disebabkan bunyi.' },
        { en: 'They are completely identical.', id: 'Keduanya persis sama.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Gema bounces off far walls (>17 m) arriving clearly after; Gaung bounces off closer walls overlapping your voice!', id: 'Gema memantul dari dinding jauh (>17 m) terdengar setelahnya; Gaung memantul dari dinding dekat sehingga menumpuk suara asli!' },
    },
    {
      id: 'q-s-9', chapterId: 'sound-vibrations', type: 'application', difficulty: 'Explorer',
      question: { en: 'Why do music studios and cinemas line their walls with pyramid acoustic foam and plush carpets?', id: 'Mengapa studio musik dan bioskop melapisi dinding dengan busa akustik piramida dan karpet tebal?' },
      options: [
        { en: 'Soft porous materials absorb sound waves and prevent messy gaung/echoes.', id: 'Bahan empuk berpori menyerap gelombang bunyi dan mencegah gaung.' },
        { en: 'To make the room brighter.', id: 'Untuk membuat ruangan lebih terang.' },
        { en: 'To create louder echoes.', id: 'Untuk menciptakan gema lebih keras.' },
        { en: 'To speed up sound waves.', id: 'Untuk mempercepat rambat bunyi.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Porous acoustic foam traps sound vibrations cleanly so audio stays crystal-clear!', id: 'Busa akustik berpori menyerap getaran bunyi berlebih sehingga suara jernih tanpa gaung!' },
    },
    {
      id: 'q-s-10', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which snail-shaped organ inside the INNER EAR converts fluid vibrations into electrical signals sent to the brain?', id: 'Organ berbentuk seperti rumah siput di TELINGA DALAM yang mengubah getaran menjadi sinyal saraf menuju otak adalah:' },
      options: [
        { en: 'Cochlea (Koklea / Rumah siput)', id: 'Koklea (Rumah siput)' },
        { en: 'Pinna (Daun telinga)', id: 'Daun telinga' },
        { en: 'Ear canal (Saluran telinga)', id: 'Saluran telinga' },
        { en: 'Cornea (Kornea)', id: 'Kornea' },
      ],
      correctIndex: 0,
      explanation: { en: 'The spiral Cochlea houses delicate hair cells converting mechanical vibrations into auditory nerve signals!', id: 'Koklea (rumah siput) mengubah getaran mekanis menjadi impuls listrik menuju saraf pendengaran!' },
    },
    {
      id: 'q-s-11', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Scientist',
      question: { en: 'What are the 3 tiny ossicle bones in the middle ear that amplify vibrations from the eardrum?', id: 'Apa nama 3 tulang pendengaran mungil di telinga tengah yang memperkuat getaran dari gendang telinga?' },
      options: [
        { en: 'Hammer (Martil), Anvil (Landasan), and Stirrup (Sanggurdi).', id: 'Tulang Martil, Landasan, dan Sanggurdi.' },
        { en: 'Cornea, Iris, and Retina.', id: 'Kornea, Iris, dan Retina.' },
        { en: 'Ribs, Spine, and Pelvis.', id: 'Tulang Rusuk, Belakang, dan Panggul.' },
        { en: 'Xylem, Phloem, and Stomata.', id: 'Xilem, Floem, dan Stomata.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Hammer (Martil) → Anvil (Landasan) → Stirrup (Sanggurdi) are the 3 smallest bones in the human body!', id: 'Martil, Landasan, dan Sanggurdi adalah 3 tulang terkecil yang meneruskan dan memperkuat getaran menuju koklea!' },
    },
    {
      id: 'q-s-12', chapterId: 'sound-vibrations', type: 'application', difficulty: 'Scientist',
      question: { en: 'Which inner-ear organ keeps your body BALANCED while skating or riding a bike, and which tube equalizes air pressure on an airplane?', id: 'Bagian telinga mana yang menjaga KESEIMBANGAN tubuh saat bersepeda, dan saluran mana yang menyeimbangkan tekanan udara di pesawat?' },
      options: [
        { en: 'Semicircular Canals (Balance) & Eustachian Tube (Air pressure).', id: 'Saluran Setengah Lingkaran (Keseimbangan) & Saluran Eustachius (Tekanan udara).' },
        { en: 'Pinna (Balance) & Retina (Air pressure).', id: 'Daun telinga (Keseimbangan) & Retina (Tekanan udara).' },
        { en: 'Earwax (Balance) & Vocal cords (Air pressure).', id: 'Kotoran telinga (Keseimbangan) & Pita suara (Tekanan udara).' },
        { en: 'Eardrum only for both.', id: 'Hanya gendang telinga untuk keduanya.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Merdeka Grade 5 classic! Semicircular Canals = balance gyroscope; Eustachian Tube = pressure equalizer!', id: 'Materi kunci IPAS Kelas 5! Saluran Setengah Lingkaran = alat keseimbangan; Eustachius = penyeimbang tekanan udara!' },
    },
    {
      id: 'q-s-13', chapterId: 'sound-vibrations', type: 'application', difficulty: 'Explorer',
      question: { en: 'At approximately what loudness threshold in decibels (dB) can long-term exposure start damaging human hearing?', id: 'Mulai ambang kekerasan bunyi sekitar berapa desibel (dB) paparan lama dapat mulai merusak pendengaran manusia?' },
      options: [
        { en: '85 dB and above (traffic, loud earphones, fireworks).', id: '85 dB ke atas (lalu lintas padat, earphone terlalu keras, petasan).' },
        { en: '20 dB (soft whisper).', id: '20 dB (bisikan lembut).' },
        { en: '40 dB (quiet library).', id: '40 dB (perpustakaan tenang).' },
        { en: '0 dB (total silence).', id: '0 dB (hening total).' },
      ],
      correctIndex: 0,
      explanation: { en: 'Sounds ≥ 85 dB require ear protection or turning down volume — follow the 60/60 headphone rule!', id: 'Bunyi ≥ 85 dB perlu diwaspadai — ikuti aturan earphone 60/60 dan pakai pelindung telinga di tempat bising!' },
    },
    {
      id: 'q-s-14', chapterId: 'sound-vibrations', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'In a cup-and-string telephone, why must the string be pulled TIGHT (taut) between the two kids?', id: 'Pada telepon gelas-benang, mengapa benang harus ditarik KENCANG (tegang) di antara kedua anak?' },
      options: [
        { en: 'So sound vibrations travel cleanly along the solid string from one cup to the other.', id: 'Agar getaran bunyi merambat lancar sepanjang benang padat dari gelas satu ke gelas lain.' },
        { en: 'So electricity flows through the cotton thread.', id: 'Agar arus listrik mengalir di benang.' },
        { en: 'So light rays reflect inside the paper cup.', id: 'Agar sinar cahaya memantul di gelas.' },
        { en: 'A loose slack string actually works louder.', id: 'Benang kendur sebenarnya terdengar lebih keras.' },
      ],
      correctIndex: 0,
      explanation: { en: 'A taut solid string carries mechanical vibrations efficiently; a slack string absorbs and kills the vibrations!', id: 'Benang tegang menghantarkan getaran mekanis secara efisien sepanjang zat padat; benang kendur meredam getarannya!' },
    },
    {
      id: 'q-s-15', chapterId: 'sound-vibrations', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'Aria tests 4 materials to see which muffles an 82 dB buzzer best. She wraps Box A with 2 layers of wool, Box B with 2 layers of foil, and puts the meter 1 m away for Box A yet 3 m away for Box B. Is her test FAIR?', id: 'Aria menguji 4 peredam bel 82 dB. Kotak A dibungkus 2 lapis wol diukur dari 1 m, sedangkan Kotak B dibungkus 2 lapis foil diukur dari 3 m. Apakah percobaannya ADIL?' },
      options: [
        { en: 'NO — she changed TWO variables (both material AND distance)! Distance must stay controlled at 1 m.', id: 'TIDAK — ia mengubah DUA variabel (bahan DAN jarak)! Jarak harus dijaga tetap sama 1 m.' },
        { en: 'YES — changing distance makes it even fairer.', id: 'YA — mengubah jarak membuatnya makin adil.' },
        { en: 'YES — foil always needs 3 meters.', id: 'YA — foil memang harus diukur dari 3 meter.' },
        { en: 'NO — she should have turned the buzzer OFF.', id: 'TIDAK — belnya seharusnya dimatikan.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Cambridge Fair Test mastery! Keep buzzer volume, wrapping thickness (2 layers), and distance (1 m) identical across every test!', id: 'Prinsip Uji Adil Cambridge! Volume bel, ketebalan bungkus (2 lapis), dan jarak ukur (1 m) wajib sama persis!' },
    },
  ],
  trueFalse: [
    { id: 'tf-s-1', statement: { en: 'You can hear a giant explosion directly through the empty vacuum of outer space.', id: 'Kita bisa mendengar ledakan besar secara langsung melewati ruang hampa luar angkasa.' }, isTrue: false, explanation: { en: 'FALSE! Outer space has zero air particles to carry sound waves, so it is 100% silent!', id: 'SALAH! Luar angkasa tidak punya partikel medium untuk merambatkan gelombang bunyi sehingga hening!' } },
    { id: 'tf-s-2', statement: { en: 'A short, thin guitar string makes a HIGHER pitch than a long, thick string.', id: 'Senar gitar yang pendek dan tipis menghasilkan nada LEBIH TINGGI daripada senar panjang dan tebal.' }, isTrue: true, explanation: { en: 'TRUE! Shorter, thinner strings vibrate faster = higher frequency (pitch)!', id: 'BENAR! Senar pendek dan tipis bergetar lebih cepat = frekuensi (nada) lebih tinggi!' } },
    { id: 'tf-s-3', statement: { en: 'Sound travels faster in air than through a solid steel bar.', id: 'Bunyi merambat lebih cepat di udara daripada melalui batang baja padat.' }, isTrue: false, explanation: { en: 'FALSE! Sound travels ~15× FASTER in solid steel (~5,000 m/s) than in air (~340 m/s)!', id: 'SALAH! Bunyi merambat ~15× LEBIH CEPAT di baja padat (~5.000 m/s) daripada di udara (~340 m/s)!' } },
    { id: 'tf-s-4', statement: { en: 'Volume is measured in decibels (dB), and prolonged sounds above 85 dB can harm your ears.', id: 'Volume diukur dalam desibel (dB), dan suara di atas 85 dB terlalu lama bisa merusak pendengaran.' }, isTrue: true, explanation: { en: 'TRUE! Protect your inner-ear hair cells with safe volume limits and ear defenders!', id: 'BENAR! Lindungi sel rambut telinga dalam dengan volume aman dan pelindung telinga!' } },
    { id: 'tf-s-5', statement: { en: 'Making a bass drum LOUDER always changes its pitch into a high whistle.', id: 'Memukul bedug/drum bass LEBIH KERAS selalu mengubah nadanya jadi peluit bernada tinggi.' }, isTrue: false, explanation: { en: 'FALSE! Loudness (amplitude) and pitch (frequency) are independent — a loud drum still has a LOW pitch!', id: 'SALAH! Volume dan tinggi nada berbeda — bedug yang dipukul keras tetap bernada RENDAH!' } },
    { id: 'tf-s-6', statement: { en: 'Soft porous materials like acoustic foam, carpet, and velvet curtains are great sound absorbers.', id: 'Bahan empuk berpori seperti busa akustik, karpet, dan tirai tebal adalah peredam bunyi yang hebat.' }, isTrue: true, explanation: { en: 'TRUE! Porous soft materials trap vibrations inside air pockets and stop gaung!', id: 'BENAR! Bahan empuk berpori menyerap getaran bunyi dan mencegah gaung!' } },
    { id: 'tf-s-7', statement: { en: 'Humans can normally hear Audiosonik frequencies between 20 Hz and 20,000 Hz.', id: 'Manusia normal dapat mendengar bunyi Audiosonik pada rentang 20 Hz hingga 20.000 Hz.' }, isTrue: true, explanation: { en: 'TRUE! Below 20 Hz is Infrasonik; above 20,000 Hz is Ultrasonik!', id: 'BENAR! Di bawah 20 Hz disebut Infrasonik; di atas 20.000 Hz disebut Ultrasonik!' } },
    { id: 'tf-s-8', statement: { en: 'The Semicircular Canals inside your inner ear help maintain body balance.', id: 'Saluran setengah lingkaran di telinga dalam membantu menjaga keseimbangan tubuh.' }, isTrue: true, explanation: { en: 'TRUE! Fluid motion inside the semicircular canals acts like a natural balance sensor!', id: 'BENAR! Cairan di saluran setengah lingkaran berperan sebagai sensor keseimbangan alami tubuh!' } },
    { id: 'tf-s-9', statement: { en: 'Pushing cotton buds deep down your ear canal is recommended every day.', id: 'Memasukkan cotton bud jauh ke dalam saluran telinga dianjurkan setiap hari.' }, isTrue: false, explanation: { en: 'FALSE! Pushing cotton buds deep packs earwax and risks injuring your delicate eardrum!', id: 'SALAH! Cotton bud terlalu dalam justru mendorong kotoran dan berisiko melukai gendang telinga!' } },
    { id: 'tf-s-10', statement: { en: 'Bats and dolphins use ultrasonic echolocation to find prey in the dark.', id: 'Kelelawar dan lumba-lumba memakai ekolokasi ultrasonik untuk menemukan mangsa dalam gelap.' }, isTrue: true, explanation: { en: 'TRUE! They emit high-frequency clicks (>20,000 Hz) and interpret returning echoes!', id: 'BENAR! Mereka memancarkan bunyi frekuensi tinggi (>20.000 Hz) lalu mendengar pantulannya!' } },
  ],
  matchPairs: [
    { id: 'm-s-1', left: { en: 'High Pitch (Nada Tinggi)', id: 'Nada Tinggi (High Pitch)' }, right: { en: 'Fast vibrations (short angklung / whistle)', id: 'Getaran cepat (angklung pendek / peluit)' } },
    { id: 'm-s-2', left: { en: 'Loud Volume (Bunyi Keras)', id: 'Bunyi Keras (Loud Volume)' }, right: { en: 'Large vibration amplitude (high dB)', id: 'Amplitudo getaran besar (dB tinggi)' } },
    { id: 'm-s-3', left: { en: 'Solid Medium (Zat Padat)', id: 'Zat Padat (Solid)' }, right: { en: 'Fastest sound path (~5,000 m/s in steel)', id: 'Jalur tercepat bunyi (~5.000 m/s di baja)' } },
    { id: 'm-s-4', left: { en: 'Vacuum (Ruang Hampa)', id: 'Ruang Hampa (Vacuum)' }, right: { en: 'Zero particles — total silence!', id: 'Tanpa partikel — hening total!' } },
    { id: 'm-s-5', left: { en: 'Ultrasound (>20,000 Hz)', id: 'Ultrasonik (>20.000 Hz)' }, right: { en: 'Bat/dolphin echolocation & medical USG', id: 'Ekolokasi kelelawar & USG medis' } },
    { id: 'm-s-6', left: { en: 'Acoustic Foam (Busa Akustik)', id: 'Busa Akustik' }, right: { en: 'Absorbs vibrations & stops gaung', id: 'Menyerap getaran & mencegah gaung' } },
    { id: 'm-s-7', left: { en: 'Cochlea (Rumah Siput)', id: 'Koklea (Rumah Siput)' }, right: { en: 'Turns vibrations into brain nerve signals', id: 'Mengubah getaran jadi sinyal saraf ke otak' } },
    { id: 'm-s-8', left: { en: 'Semicircular Canals', id: 'Saluran Setengah Lingkaran' }, right: { en: 'Inner-ear organ keeping body balance', id: 'Organ telinga dalam penjaga keseimbangan' } },
  ],
};
