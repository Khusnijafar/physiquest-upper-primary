import { Chapter } from '../types/curriculum';
import { CHAPTER_3_FORCES } from './chapter3Forces';
import { CHAPTER_5_LIGHT } from './chapter5Light';

export const CHAPTERS_PART_1: Chapter[] = [
  CHAPTER_3_FORCES,
  CHAPTER_5_LIGHT,
  {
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
      en: 'Feel vibrations, control pitch & volume, race sound through solids/liquids/gases, and master echoes!',
      id: 'Rasakan getaran, atur tinggi nada & volume, adu cepat bunyi di padat/cair/gas, dan kuasai gema!',
    },
    gradeTag: {
      en: 'Grade 5 • Cambridge Stage 5 Physics',
      id: 'Kelas 5 SD • IPAS Fisika (Fase C)',
    },
    merdekaRef: {
      en: 'Kurikulum Merdeka IPAS Kelas 5 Bab 1: Hearing Because of Sound',
      id: 'Kurikulum Merdeka IPAS Kelas 5 Bab 1: Mendengar karena Bunyi',
    },
    cambridgeRef: {
      en: 'Cambridge Primary Physics: Vibrations, Pitch vs Volume, Sound Mediums & Muffling',
      id: 'Cambridge Primary Physics: Getaran, Nada vs Volume, Medium Bunyi & Peredam Suara',
    },
    image: '/images/ch3-sound.jpg',
    themeColor: '#224E7A',
    accentBg: 'from-[#3B74A8] to-[#1D3E63]',
    badgeBg: 'bg-[#E3F1FA] text-[#1D476E] border-[#3B74A8]',
    emoji: '🎸',
    learningGoals: [
      { en: 'Explain that ALL sounds are produced by vibrating objects and travel as waves.', id: 'Menjelaskan bahwa SEMUA bunyi dihasilkan oleh benda bergetar dan merambat sebagai gelombang.' },
      { en: 'Compare how fast sound travels through solids, liquids, gases — and why it cannot travel in space (vacuum).', id: 'Membandingkan kecepatan rambat bunyi di benda padat, cair, gas — serta mengapa bunyi tak merambat di ruang hampa.' },
      { en: 'Distinguish between PITCH (high/low frequency) and VOLUME (loud/soft amplitude).', id: 'Membedakan TINGGI NADA (frekuensi tinggi/rendah) dan VOLUME / KUAT BUNYI (amplitudo besar/kecil).' },
      { en: 'Explain sound reflection (echo / gema & reverberation / gaung) and sound absorption (muffling).', id: 'Menjelaskan pemantulan bunyi (gema & gaung) serta penyerapan bunyi (peredam suara).' },
    ],
    concepts: [
      {
        id: 's-1',
        title: { en: 'Good Vibrations: How Sound Starts', id: 'Getaran Hebat: Bagaimana Bunyi Bermula' },
        badge: { en: 'Core Concept 1', id: 'Konsep Inti 1' },
        body: {
          en: 'Touch your throat gently and hum "Mmmmm!" Feel that tickle? That is your vocal cords VIBRATING! Every single sound in the universe starts when an object vibrates back and forth rapidly. Those vibrations bump neighboring particles, passing sound energy all the way to your eardrum!',
          id: 'Sentuh tenggorokanmu pelan lalu bersenandunglah "Mmmmm!" Terasa bergetar? Itulah pita suaramu yang BERGETAR! Setiap bunyi di alam semesta bermula saat benda bergetar bolak-balik dengan cepat. Getaran itu menabrak partikel di sebelahnya dan mengalirkan energi bunyi sampai ke gendang telingamu!',
        },
        realWorldExample: {
          en: 'Plucking a guitar string, hitting an Indonesian angklung or kendang drum, or blowing a recorder flute all make air or strings vibrate!',
          id: 'Memetik senar gitar, menggoyangkan angklung, memukul kendang, atau meniup suling semuanya membuat senar atau udara bergetar!',
        },
        funFact: {
          en: 'In outer space there is NO air (a vacuum). Because there are no particles to bump together, outer space is 100% SILENT!',
          id: 'Di luar angkasa TIDAK ADA udara (ruang hampa). Karena tak ada partikel yang saling bertumbukan, luar angkasa 100% HENING!',
        },
        quickCheck: {
          question: {
            en: 'Why can astronauts NOT hear each other directly without radios when walking on the Moon?',
            id: 'Mengapa astronot TIDAK bisa saling mendengar secara langsung tanpa radio saat berjalan di Bulan?',
          },
          options: [
            { en: 'Because the Moon has no air/medium for sound vibrations to travel through.', id: 'Karena di Bulan tidak ada udara/medium agar getaran bunyi bisa merambat.' },
            { en: 'Because gravity absorbs their voice.', id: 'Karena gravitasi menyerap suara mereka.' },
            { en: 'Because sound only travels upward.', id: 'Karena bunyi hanya merambat ke atas.' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Sound NEEDS particles (solid, liquid, or gas) to vibrate and carry the wave. No particles = no sound!',
            id: 'Bunyi BUTUH partikel (padat, cair, atau gas) untuk bergetar dan menghantarkan gelombang. Tanpa partikel = tanpa bunyi!',
          },
        },
      },
      {
        id: 's-2',
        title: { en: 'Speed Race: Solids vs. Liquids vs. Gases', id: 'Adu Cepat Bunyi: Padat vs. Cair vs. Gas' },
        badge: { en: 'Particle Science', id: 'Sains Partikel' },
        body: {
          en: 'Sound travels FASTEST through SOLIDS (like wood, metal, or string), second fastest through LIQUIDS (like ocean water), and SLOWEST through GASES (like air)! Why? In solids, particles are packed super tightly together, so they pass vibrations almost instantly like falling dominoes!',
          id: 'Bunyi merambat PALING CEPAT melalui BENDA PADAT (kayu, logam, benang), kedua tercepat di ZAT CAIR (air laut), dan PALING LAMBAT di GAS (udara)! Mengapa? Pada benda padat, partikel tersusun sangat rapat sehingga getaran cepat berpindah seperti domino jatuh!',
        },
        realWorldExample: {
          en: 'Put your ear gently on a wooden table while a friend taps the other end — the knock sounds way louder and clearer through solid wood than through air! Whales sing across hundreds of kilometers through ocean water!',
          id: 'Tempelkan telingamu di meja kayu saat teman mengetuk ujung lain — bunyinya terdengar jauh lebih keras lewat kayu padat daripada udara! Paus berkomunikasi ratusan kilometer lewat air laut!',
        },
        funFact: {
          en: 'Sound travels about 15 times faster in steel (~5,000 m/s) than in air (~340 m/s)!',
          id: 'Bunyi merambat sekitar 15 kali lebih cepat di baja (~5.000 m/detik) dibanding di udara (~340 m/detik)!',
        },
      },
      {
        id: 's-3',
        title: { en: 'Pitch (Frequency) vs. Volume (Amplitude)', id: 'Tinggi Nada (Frekuensi) vs. Volume (Amplitudo)' },
        badge: { en: 'Cambridge Spotlight', id: 'Fokus Cambridge' },
        body: {
          en: 'Do NOT confuse Pitch and Volume! PITCH is how HIGH or LOW a sound is — fast vibrations (short/thin/tight strings) make a HIGH pitch (like a whistle or bird); slow vibrations (long/thick/loose strings) make a LOW pitch (like a big drum or lion). VOLUME (measured in decibels, dB) is how LOUD or SOFT a sound is — bigger vibrations = louder volume!',
          id: 'Jangan tertukar antara Nada dan Volume! TINGGI NADA (Pitch) adalah tinggi-rendahnya suara — getaran cepat (senar pendek/tipis/kencang) menghasilkan NADA TINGGI (peluit/burung); getaran lambat (senar panjang/tebal/kendur) menghasilkan NADA RENDAH (drum besar/singa). VOLUME (dalam desibel, dB) adalah keras-lemahnya bunyi — getaran lebih besar = suara lebih keras!',
        },
        realWorldExample: {
          en: 'On a xylophone or angklung, the SHORTEST bars/tubes vibrate fastest and play the HIGHEST notes, while the LONGEST ones play the LOWEST notes!',
          id: 'Pada kolintang atau angklung, bilah/tabung TERPENDEK bergetar paling cepat menghasilkan NADA TERTINGGI, sedangkan yang TERPANJANG menghasilkan NADA TERENDAH!',
        },
        funFact: {
          en: 'A loud whisper can still have a HIGH pitch, and a booming bass drum can be LOUD with a LOW pitch!',
          id: 'Bisikan pelan bisa bernada TINGGI, sedangkan drum bass yang menggelegar bervolume KERAS tetapi bernada RENDAH!',
        },
        quickCheck: {
          question: {
            en: 'If you hit a big drum HARDER, what changes?',
            id: 'Jika kamu memukul drum besar dengan LEBIH KUAT, apa yang berubah?',
          },
          options: [
            { en: 'The volume becomes LOUDER (bigger vibrations).', id: 'Volumenya menjadi LEBIH KERAS (getaran lebih besar).' },
            { en: 'It turns into a tiny bird chirp.', id: 'Bunyinya berubah jadi kicauan burung kecil.' },
            { en: 'The vibrations stop.', id: 'Getarannya berhenti.' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Hitting harder transfers more energy, making bigger vibrations (larger amplitude) = LOUDER volume!',
            id: 'Memukul lebih kuat memberi energi lebih besar, sehingga getaran (amplitudo) makin besar = volume LEBIH KERAS!',
          },
        },
      },
      {
        id: 's-4',
        title: { en: 'Echoes, Reverberation & Soundproofing', id: 'Gema, Gaung & Penyerapan Bunyi' },
        badge: { en: 'Acoustic Engineering', id: 'Teknik Akustik' },
        body: {
          en: 'When sound waves bounce off hard flat walls (like caves or cliffs), we hear an ECHO (Gema — heard clearly after the original sound) or REVERBERATION (Gaung — overlapping muddy sound in an empty hall). Soft, bumpy materials like foam, carpets, curtains, and wool ABSORB sound vibrations to muffle noise and stop echoes!',
          id: 'Saat gelombang bunyi memantul dari dinding keras dan rata (gua atau tebing), muncul GEMA (terdengar jelas setelah bunyi asli selesai) atau GAUNG (bunyi pantul bertumpuk membuat suara tidak jelas di gedung kosong). Bahan empuk dan berpori seperti busa, karpet, tirai, dan wol MENYERAP getaran bunyi agar ruangan tidak bergaung!',
        },
        realWorldExample: {
          en: 'Movie theaters and music studios line their walls with thick acoustic foam and soft carpets so sound stays crystal-clear without messy gaung!',
          id: 'Bioskop dan studio musik melapisi dinding dengan busa akustik tebal dan karpet agar suara terdengar jernih tanpa gaung!',
        },
        funFact: {
          en: 'Bats and dolphins use ECHOLOCATION — sending out high-pitched sound clicks and listening to returning echoes to "see" in the dark!',
          id: 'Kelelawar dan lumba-lumba memakai EKOLOKASI — memancarkan bunyi bernada sangat tinggi lalu mendengarkan pantulannya untuk "melihat" dalam gelap!',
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
        en: 'Which Material Muffles Sound Best?',
        id: 'Bahan Mana yang Paling Baik Meredam Bunyi?',
      },
      question: {
        en: 'Which wrapping material reduces the volume of a ringing alarm buzzer the most?',
        id: 'Bahan pembungkus manakah yang paling banyak meredam suara bel alarm?',
      },
      changeVar: {
        en: 'Type of material wrapped around the box (cotton wool, bubble wrap, cardboard, aluminum foil)',
        id: 'Jenis bahan pembungkus kotak (kapas/wol, bubble wrap, kardus, aluminium foil)',
      },
      measureVar: {
        en: 'Loudness measured in decibels (dB) using a sound meter app',
        id: 'Tingkat kekerasan bunyi dalam desibel (dB) memakai aplikasi pengukur suara',
      },
      keepSameVars: [
        { en: 'Same alarm sound & volume setting', id: 'Suara alarm dan pengaturan volume yang sama' },
        { en: 'Same distance (1 meter) from box to sound meter', id: 'Jarak yang sama (1 meter) antara kotak dan pengukur suara' },
        { en: 'Same thickness (2 layers) of each material', id: 'Ketebalan yang sama (2 lapis) untuk setiap bahan' },
      ],
      predictionPrompt: {
        en: 'I predict soft cotton wool will absorb the most vibrations and give the lowest decibel reading.',
        id: 'Aku memprediksi kapas/wol empuk akan menyerap getaran terbanyak dan menghasilkan angka desibel terendah.',
      },
      conclusion: {
        en: 'Soft, porous materials with trapped air pockets absorb sound energy best, making great sound insulators!',
        id: 'Bahan empuk dan berpori dengan rongga udara paling baik menyerap energi bunyi sehingga cocok sebagai peredam suara!',
      },
    },
    vocab: [
      { termEn: 'Vibration', termId: 'Getaran', pronunciation: '/vaɪˈbreɪ.ʃən/', definition: { en: 'Rapid back-and-forth movement that creates sound.', id: 'Gerakan bolak-balik secara cepat yang menghasilkan bunyi.' }, example: { en: 'Guitar strings make music through vibration.', id: 'Senar gitar menghasilkan musik melalui getaran.' }, emoji: '〰️' },
      { termEn: 'Pitch', termId: 'Tinggi Nada', pronunciation: '/pɪtʃ/', definition: { en: 'How high or low a sound is, determined by vibration speed (frequency).', id: 'Tinggi atau rendahnya bunyi yang ditentukan kecepatan getaran (frekuensi).' }, example: { en: 'A flute has a higher pitch than a tuba.', id: 'Suling memiliki nada lebih tinggi daripada tuba.' }, emoji: '🎵' },
      { termEn: 'Volume', termId: 'Volume / Kuat Bunyi', pronunciation: '/ˈvɒl.juːm/', definition: { en: 'How loud or quiet a sound is, determined by vibration size (amplitude).', id: 'Keras atau lemahnya bunyi yang ditentukan besar getaran (amplitudo).' }, example: { en: 'Whispering has a low volume.', id: 'Berbisik memiliki volume kecil.' }, emoji: '🔊' },
      { termEn: 'Decibel (dB)', termId: 'Desibel (dB)', pronunciation: '/ˈdes.ɪ.bel/', definition: { en: 'The scientific unit used to measure sound volume.', id: 'Satuan ilmiah untuk mengukur tingkat kekerasan bunyi.' }, example: { en: 'A library is about 40 dB; a jet engine is over 120 dB!', id: 'Perpustakaan sekitar 40 dB; mesin jet di atas 120 dB!' }, emoji: '📊' },
      { termEn: 'Medium', termId: 'Medium Perambat', pronunciation: '/ˈmiː.di.əm/', definition: { en: 'The solid, liquid, or gas material that sound waves travel through.', id: 'Zat padat, cair, atau gas tempat gelombang bunyi merambat.' }, example: { en: 'Air and water are mediums for sound.', id: 'Udara dan air adalah medium perambatan bunyi.' }, emoji: '🌊' },
      { termEn: 'Vacuum', termId: 'Ruang Hampa', pronunciation: '/ˈvæk.juːm/', definition: { en: 'Empty space with no air or matter — sound cannot travel here.', id: 'Ruang kosong tanpa udara atau partikel — bunyi tak bisa merambat di sini.' }, example: { en: 'Outer space is a vacuum.', id: 'Luar angkasa adalah ruang hampa.' }, emoji: '🌌' },
      { termEn: 'Echo', termId: 'Gema', pronunciation: '/ˈek.əʊ/', definition: { en: 'A clear reflected sound heard after the original sound finishes.', id: 'Bunyi pantul yang terdengar jelas setelah bunyi asli selesai.' }, example: { en: 'Shouting near a cliff produces an echo.', id: 'Berteriak di dekat tebing menghasilkan gema.' }, emoji: '🏔️' },
      { termEn: 'Sound Insulator', termId: 'Peredam Bunyi', pronunciation: '/saʊnd ˈɪn.sjʊ.leɪ.tər/', definition: { en: 'Soft material that absorbs sound waves to muffle noise.', id: 'Bahan empuk yang menyerap gelombang bunyi untuk meredam kebisingan.' }, example: { en: 'Ear defenders use foam as a sound insulator.', id: 'Pelindung telinga memakai busa sebagai peredam bunyi.' }, emoji: '🎧' },
    ],
    quiz: [
      {
        id: 'q-s-1', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Explorer',
        question: { en: 'What MUST happen for any object to produce a sound?', id: 'Apa yang HARUS terjadi agar suatu benda dapat menghasilkan bunyi?' },
        options: [
          { en: 'It must vibrate.', id: 'Benda itu harus bergetar.' },
          { en: 'It must be brightly colored.', id: 'Benda itu harus berwarna cerah.' },
          { en: 'It must glow in the dark.', id: 'Benda itu harus menyala dalam gelap.' },
          { en: 'It must be magnetized.', id: 'Benda itu harus bermagnet.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Every sound starts from vibrating matter!', id: 'Setiap bunyi selalu bermula dari benda yang bergetar!' },
      },
      {
        id: 'q-s-2', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Scientist',
        question: { en: 'Through which medium does sound travel the FASTEST?', id: 'Melalui medium manakah bunyi merambat PALING CEPAT?' },
        options: [
          { en: 'Outer space (Vacuum)', id: 'Luar angkasa (Ruang hampa)' },
          { en: 'Air (Gas)', id: 'Udara (Gas)' },
          { en: 'Ocean water (Liquid)', id: 'Air laut (Cair)' },
          { en: 'A steel railway track (Solid)', id: 'Rel kereta dari baja (Padat)' },
        ],
        correctIndex: 3,
        explanation: { en: 'Particles in solids are packed closest together, passing sound vibrations fastest!', id: 'Partikel pada benda padat tersusun paling rapat sehingga menghantarkan getaran bunyi paling cepat!' },
      },
      {
        id: 'q-s-3', chapterId: 'sound-vibrations', type: 'application', difficulty: 'Scientist',
        question: { en: 'Rani stretches a rubber band tighter across a shoebox and plucks it. How does the sound change?', id: 'Rani mengencangkan karet gelang di kotak sepatu lalu memetiknya. Bagaimana perubahan bunyinya?' },
        options: [
          { en: 'The pitch becomes HIGHER because it vibrates faster.', id: 'Nadanya menjadi LEBIH TINGGI karena bergetar lebih cepat.' },
          { en: 'The pitch becomes LOWER because it vibrates slower.', id: 'Nadanya menjadi LEBIH RENDAH karena bergetar lebih lambat.' },
          { en: 'The sound stops completely.', id: 'Bunyinya hilang sama sekali.' },
          { en: 'It becomes an echo.', id: 'Bunyinya menjadi gema.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Tighter, shorter, or thinner strings vibrate FASTER (higher frequency) = HIGHER pitch!', id: 'Senar lebih kencang, pendek, atau tipis bergetar LEBIH CEPAT (frekuensi tinggi) = NADA LEBIH TINGGI!' },
      },
      {
        id: 'q-s-4', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Why are movie theater walls covered with thick fabric panels and soft carpets?', id: 'Mengapa dinding bioskop dilapisi panel kain tebal dan karpet empuk?' },
        options: [
          { en: 'To absorb sound waves and prevent messy echoes/reverberation (gaung).', id: 'Untuk menyerap gelombang bunyi dan mencegah gaung.' },
          { en: 'To make the movie screen brighter.', id: 'Untuk membuat layar film lebih terang.' },
          { en: 'To create louder echoes.', id: 'Untuk menciptakan gema lebih keras.' },
          { en: 'To conduct electricity.', id: 'Untuk menghantarkan listrik.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Soft porous surfaces absorb sound energy instead of bouncing it back as confusing gaung!', id: 'Permukaan empuk berpori menyerap energi bunyi agar tidak memantul kembali sebagai gaung yang mengganggu!' },
      },
      {
        id: 'q-s-5', chapterId: 'sound-vibrations', type: 'cambridge-enquiry', difficulty: 'Scientist',
        question: { en: 'Five identical glass bottles are filled with different amounts of water. When you BLOW across the top, which bottle makes the HIGHEST pitch?', id: 'Lima botol kaca identik diisi air dengan ketinggian berbeda. Saat kamu MENIUP mulut botol, botol mana yang bernada PALING TINGGI?' },
        options: [
          { en: 'The bottle with the MOST water (shortest column of vibrating air).', id: 'Botol berisi air PALING BANYAK (kolom udara yang bergetar paling pendek).' },
          { en: 'The completely empty bottle (longest column of vibrating air).', id: 'Botol yang kosong (kolom udara paling panjang).' },
          { en: 'All five bottles make the exact same pitch.', id: 'Kelima botol menghasilkan nada sama persis.' },
          { en: 'None of them make any sound.', id: 'Tidak ada yang berbunyi.' },
        ],
        correctIndex: 0,
        explanation: { en: 'When blowing, the AIR column vibrates! A shorter air column (more water) vibrates faster = HIGHEST pitch!', id: 'Saat ditiup, kolom UDARA yang bergetar! Kolom udara terpendek (air terbanyak) bergetar paling cepat = NADA TERTINGGI!' },
      },
      {
        id: 'q-s-6', chapterId: 'sound-vibrations', type: 'application', difficulty: 'Explorer',
        question: { en: 'Which animal uses echolocation (returning sound echoes) to hunt insects in the dark?', id: 'Hewan manakah yang memakai ekolokasi (pantulan bunyi) untuk berburu serangga di gelap malam?' },
        options: [
          { en: 'Bats (Kelelawar)', id: 'Kelelawar (Bats)' },
          { en: 'Giraffes (Jerapah)', id: 'Jerapah (Giraffes)' },
          { en: 'Tortoises (Kura-kura)', id: 'Kura-kura (Tortoises)' },
          { en: 'Butterflies (Kupu-kupu)', id: 'Kupu-kupu (Butterflies)' },
        ],
        correctIndex: 0,
        explanation: { en: 'Bats emit ultrasonic clicks and listen to the echoes bouncing off insects and cave walls!', id: 'Kelelawar memancarkan bunyi ultrasonik dan mendengar pantulannya dari serangga maupun dinding gua!' },
      },
      {
        id: 'q-s-7', chapterId: 'sound-vibrations', type: 'concept', difficulty: 'Master',
        question: { en: 'How is an ECHO (Gema) different from REVERBERATION (Gaung)?', id: 'Apa perbedaan GEMA (Echo) dengan GAUNG (Reverberation)?' },
        options: [
          { en: 'An echo arrives clearly AFTER the original sound; gaung overlaps with the original sound making it unclear.', id: 'Gema terdengar jelas SETELAH bunyi asli selesai; gaung bertumpuk dengan bunyi asli sehingga kurang jelas.' },
          { en: 'An echo only happens underwater.', id: 'Gema hanya terjadi di bawah air.' },
          { en: 'Gaung is caused by light, echo by sound.', id: 'Gaung disebabkan cahaya, gema disebabkan bunyi.' },
          { en: 'They are completely identical.', id: 'Keduanya persis sama.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Gema bounces off far walls (>17m away) arriving distinctly after; Gaung bounces off closer walls overlapping your voice!', id: 'Gema memantul dari dinding jauh (>17m) sehingga terdengar utuh setelahnya; Gaung memantul dari dinding dekat sehingga menumpuk suara asli!' },
      },
      {
        id: 'q-s-8', chapterId: 'sound-vibrations', type: 'cambridge-enquiry', difficulty: 'Master',
        question: { en: 'In a cup-and-string telephone, why must the string be pulled TIGHT (taut) between the two kids?', id: 'Pada telepon gelas-benang, mengapa benang harus ditarik KENCANG (tegang) di antara kedua anak?' },
        options: [
          { en: 'So sound vibrations travel cleanly along the solid string from one cup to the other.', id: 'Agar getaran bunyi merambat lancar sepanjang benang padat dari gelas satu ke gelas lain.' },
          { en: 'So electricity can flow through the string.', id: 'Agar listrik bisa mengalir di benang.' },
          { en: 'So light rays bounce inside the cup.', id: 'Agar sinar cahaya memantul di gelas.' },
          { en: 'A loose string actually works better.', id: 'Benang kendur sebenarnya bekerja lebih baik.' },
        ],
        correctIndex: 0,
        explanation: { en: 'A taut string transmits vibrations efficiently along the solid thread; a slack string absorbs and stops the vibration!', id: 'Benang tegang menghantarkan getaran secara efisien sepanjang benang padat; benang kendur meredam getarannya!' },
      },
    ],
    trueFalse: [
      { id: 'tf-s-1', statement: { en: 'You can hear a giant explosion in the vacuum of outer space.', id: 'Kita bisa mendengar ledakan besar di ruang hampa luar angkasa.' }, isTrue: false, explanation: { en: 'FALSE! Outer space has no air particles to carry sound waves, so it is silent!', id: 'SALAH! Luar angkasa tidak punya partikel udara untuk menghantarkan gelombang bunyi sehingga hening!' } },
      { id: 'tf-s-2', statement: { en: 'A short, thin guitar string makes a HIGHER pitch than a long, thick string.', id: 'Senar gitar yang pendek dan tipis menghasilkan nada LEBIH TINGGI daripada senar panjang dan tebal.' }, isTrue: true, explanation: { en: 'TRUE! Shorter, thinner strings vibrate faster, creating higher frequency (pitch).', id: 'BENAR! Senar pendek dan tipis bergetar lebih cepat sehingga frekuensinya (nadanya) lebih tinggi.' } },
      { id: 'tf-s-3', statement: { en: 'Sound travels faster in air than in solid wood.', id: 'Bunyi merambat lebih cepat di udara daripada di kayu padat.' }, isTrue: false, explanation: { en: 'FALSE! Sound travels much FASTER in solids because solid particles are tightly packed.', id: 'SALAH! Bunyi merambat jauh LEBIH CEPAT di benda padat karena partikelnya sangat rapat.' } },
      { id: 'tf-s-4', statement: { en: 'Volume is measured in decibels (dB), and sounds above 85 dB can harm ears over time.', id: 'Volume diukur dalam desibel (dB), dan suara di atas 85 dB terlalu lama bisa merusak pendengaran.' }, isTrue: true, explanation: { en: 'TRUE! Always protect your ears with ear defenders near very loud machinery or speakers.', id: 'BENAR! Selalu lindungi telinga dari kebisingan ekstrem di atas 85 dB.' } },
      { id: 'tf-s-5', statement: { en: 'Making a sound LOUDER always makes its pitch HIGHER.', id: 'Membuat suara LEBIH KERAS selalu membuat nadanya menjadi LEBIH TINGGI.' }, isTrue: false, explanation: { en: 'FALSE! Loudness (volume) and pitch are separate — a bass drum is super loud yet low-pitched!', id: 'SALAH! Volume dan tinggi nada berbeda — bedug/drum bass sangat keras tapi nadanya rendah!' } },
      { id: 'tf-s-6', statement: { en: 'Soft foam and curtains are good sound absorbers.', id: 'Busa empuk dan tirai tebal adalah penyerap bunyi yang baik.' }, isTrue: true, explanation: { en: 'TRUE! Porous soft materials trap vibrations and reduce echoes.', id: 'BENAR! Bahan empuk berpori memerangkap getaran dan mengurangi pantulan bunyi.' } },
    ],
    matchPairs: [
      { id: 'm-s-1', left: { en: 'High Pitch (Nada Tinggi)', id: 'Nada Tinggi (High Pitch)' }, right: { en: 'Fast vibrations (whistle / short bar)', id: 'Getaran cepat (peluit / bilah pendek)' } },
      { id: 'm-s-2', left: { en: 'Low Pitch (Nada Rendah)', id: 'Nada Rendah (Low Pitch)' }, right: { en: 'Slow vibrations (big drum / long bar)', id: 'Getaran lambat (drum besar / bilah panjang)' } },
      { id: 'm-s-3', left: { en: 'Loud Volume (Bunyi Keras)', id: 'Bunyi Keras (Loud)' }, right: { en: 'Large vibration amplitude', id: 'Amplitudo getaran besar' } },
      { id: 'm-s-4', left: { en: 'Solid Medium (Zat Padat)', id: 'Zat Padat (Solid)' }, right: { en: 'Fastest path for sound waves', id: 'Jalur tercepat perambatan bunyi' } },
      { id: 'm-s-5', left: { en: 'Vacuum (Ruang Hampa)', id: 'Ruang Hampa (Vacuum)' }, right: { en: 'No particles — total silence!', id: 'Tanpa partikel — hening total!' } },
      { id: 'm-s-6', left: { en: 'Acoustic Foam (Busa Akustik)', id: 'Busa Akustik' }, right: { en: 'Absorbs sound & stops gaung', id: 'Menyerap bunyi & mencegah gaung' } },
    ],
  },
];
