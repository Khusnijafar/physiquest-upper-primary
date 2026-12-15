import { BadgeDef, FairTestChallenge, MythBusterItem } from '../types/curriculum';

export const FAIR_TEST_CHALLENGES: FairTestChallenge[] = [
  {
    id: 'ft-1',
    chapterId: 'forces-motion',
    title: { en: 'The Sliding Shoe Mystery', id: 'Misteri Sepatu Licin' },
    enquirySkill: { en: 'Identify Controlled Variables', id: 'Identifikasi Variabel Kontrol' },
    scenario: {
      en: 'Bima wants to test which sports shoe has the MOST grip (friction) on a gym floor. He pulls Shoe A with a forcemeter on a smooth floor, and pulls Shoe B on a rough carpet while putting a heavy brick inside Shoe B.',
      id: 'Bima ingin menguji sepatu olahraga mana yang cengkeraman (gesekannya) PALING KUAT. Ia menarik Sepatu A di lantai licin, lalu menarik Sepatu B di karpet kasar sambil memasukkan batu bata berat ke dalam Sepatu B.',
    },
    question: {
      en: 'Why is Bima’s experiment NOT a Cambridge Fair Test?',
      id: 'Mengapa eksperimen Bima BUKAN Uji Adil (Fair Test) Cambridge?',
    },
    options: [
      { en: 'He changed THREE variables at once (shoe, floor surface, and weight inside)!', id: 'Ia mengubah TIGA variabel sekaligus (sepatu, permukaan lantai, dan beban di dalam)!' },
      { en: 'Because he used a forcemeter instead of a thermometer.', id: 'Karena ia memakai neraca pegas, bukan termometer.' },
      { en: 'Because shoes cannot create friction.', id: 'Karena sepatu tidak punya gaya gesek.' },
      { en: 'Actually, it IS a fair test.', id: 'Sebenarnya itu sudah uji adil.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In a Fair Test, change ONLY the shoe! Keep the floor surface and weight inside identical so you know the shoe caused any difference.',
      id: 'Dalam Fair Test, ubah HANYA sepatunya! Jaga permukaan lantai dan berat beban tetap sama agar hasilnya sahih.',
    },
  },
  {
    id: 'ft-2',
    chapterId: 'light-shadows',
    title: { en: 'The Growing Puppet Shadow', id: 'Bayangan Wayang Membesar' },
    enquirySkill: { en: 'Spot the Dependent Variable (Measure)', id: 'Kenali Variabel Terikat (Diukur)' },
    scenario: {
      en: 'Siti tests how moving a cardboard star closer to a flashlight (10 cm, 20 cm, 30 cm, 40 cm) affects its shadow on a white wall. She records the width of the shadow in cm with a ruler.',
      id: 'Siti menguji pengaruh jarak bintang kardus ke senter (10 cm, 20 cm, 30 cm, 40 cm) terhadap bayangannya di dinding. Ia mencatat lebar bayangan dalam cm memakai penggaris.',
    },
    question: {
      en: 'In Siti’s investigation, what is the DEPENDENT variable (the thing she MEASURES)?',
      id: 'Dalam penyelidikan Siti, apakah VARIABEL TERIKAT (hal yang ia UKUR)?',
    },
    options: [
      { en: 'The width of the shadow on the wall (in cm).', id: 'Lebar bayangan di dinding (dalam cm).' },
      { en: 'The distance from the flashlight.', id: 'Jarak dari senter.' },
      { en: 'The shape of the cardboard star.', id: 'Bentuk bintang kardus.' },
      { en: 'The brand of batteries in the flashlight.', id: 'Merek baterai di dalam senter.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Independent (Change) = distance from torch; Dependent (Measure) = shadow width; Controlled (Same) = star shape & flashlight!',
      id: 'Variabel Bebas (Diubah) = jarak dari senter; Variabel Terikat (Diukur) = lebar bayangan; Variabel Kontrol (Sama) = bentuk bintang & senter!',
    },
  },
  {
    id: 'ft-3',
    chapterId: 'sound-vibrations',
    title: { en: 'Ear Muffler Inventors', id: 'Penemu Penutup Telinga Peredam' },
    enquirySkill: { en: 'Draw a Valid Conclusion', id: 'Menarik Kesimpulan Sahih' },
    scenario: {
      en: 'Students wrapped a buzzing timer in 4 materials (same thickness, measured 1 m away). Results: Bare timer = 78 dB; Aluminum Foil = 74 dB; Newspaper = 66 dB; Thick Wool = 52 dB.',
      id: 'Siswa membungkus bel alarm dengan 4 bahan (tebal sama, jarak ukur 1 m). Hasil: Tanpa bungkus = 78 dB; Aluminium Foil = 74 dB; Koran = 66 dB; Wol Tebal = 52 dB.',
    },
    question: {
      en: 'What is the most accurate scientific conclusion from these measurements?',
      id: 'Apa kesimpulan ilmiah paling tepat dari hasil pengukuran tersebut?',
    },
    options: [
      { en: 'Thick wool is the best sound insulator because it produced the lowest decibel reading (52 dB).', id: 'Wol tebal adalah peredam bunyi terbaik karena menghasilkan angka desibel terendah (52 dB).' },
      { en: 'Aluminum foil blocked the most sound because 74 is the highest wrapped number.', id: 'Aluminium foil paling meredam karena 74 angka tertinggi.' },
      { en: 'Wrapping material makes zero difference to sound volume.', id: 'Bahan pembungkus tidak memengaruhi volume suara.' },
      { en: 'Wool made the timer louder.', id: 'Wol membuat alarm makin keras.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Lower decibels (52 dB) = quieter sound reaching the meter = most sound energy absorbed by the soft wool!',
      id: 'Desibel lebih rendah (52 dB) = suara terdengar paling pelan = energi bunyi paling banyak diserap oleh wol empuk!',
    },
  },
  {
    id: 'ft-4',
    chapterId: 'electricity-circuits',
    title: { en: 'The Mystery Bulb Brightness', id: 'Misteri Kecerahan Lampu' },
    enquirySkill: { en: 'Predict Before Testing', id: 'Membuat Prediksi Ilmiah' },
    scenario: {
      en: 'Leo builds Circuit X (1 cell + 1 bulb) and Circuit Y (1 cell + 3 bulbs in a single Series loop). All cells and bulbs are brand new and identical.',
      id: 'Leo merakit Rangkaian X (1 baterai + 1 lampu) dan Rangkaian Y (1 baterai + 3 lampu dalam satu jalur Seri). Semua baterai dan lampu baru dan identik.',
    },
    question: {
      en: 'Which scientific prediction should Leo write in his Cambridge Lab Notebook?',
      id: 'Prediksi ilmiah manakah yang harus Leo tulis di Buku Lab Cambridge-nya?',
    },
    options: [
      { en: 'The 3 bulbs in Circuit Y will glow much dimmer than the single bulb in Circuit X because they share energy from 1 cell.', id: 'Ke-3 lampu di Rangkaian Y menyala jauh lebih redup daripada lampu tunggal di Rangkaian X karena berbagi energi 1 baterai.' },
      { en: 'Circuit Y will glow 3 times brighter than Circuit X.', id: 'Rangkaian Y menyala 3 kali lebih terang dari Rangkaian X.' },
      { en: 'Only the middle bulb in Circuit Y will glow.', id: 'Hanya lampu tengah di Rangkaian Y yang menyala.' },
      { en: 'Circuit X will stay completely dark.', id: 'Rangkaian X tetap padam total.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Sharing 1.5V across 3 series bulbs gives each bulb only 1/3 the push, making them noticeably dimmer!',
      id: 'Berbagi tegangan 1,5V untuk 3 lampu seri memberi tiap lampu hanya 1/3 dorongan sehingga jauh lebih redup!',
    },
  },
  {
    id: 'ft-5',
    chapterId: 'magnets-magnetism',
    title: { en: 'Super Electromagnet Challenge', id: 'Tantangan Elektromagnet Super' },
    enquirySkill: { en: 'Identify Independent Variable (Change)', id: 'Kenali Variabel Bebas (Diubah)' },
    scenario: {
      en: 'Tari wants to see if wrapping MORE coils of copper wire (10, 20, 30, 40 coils) around an iron nail picks up more paperclips. She uses the exact same nail and 1.5V battery every time.',
      id: 'Tari ingin melihat apakah menambah LILITAN kawat tembaga (10, 20, 30, 40 lilitan) pada paku besi mengangkat lebih banyak klip kertas. Ia selalu memakai paku dan baterai 1,5V yang sama.',
    },
    question: {
      en: 'What is the INDEPENDENT variable (the ONE thing Tari deliberately changes)?',
      id: 'Apakah VARIABEL BEBAS (SATU hal yang sengaja diubah oleh Tari)?',
    },
    options: [
      { en: 'The number of wire coils wrapped around the nail (10, 20, 30, 40).', id: 'Jumlah lilitan kawat pada paku (10, 20, 30, 40).' },
      { en: 'The number of paperclips lifted.', id: 'Jumlah klip kertas yang terangkat.' },
      { en: 'The battery voltage (1.5V).', id: 'Tegangan baterai (1,5V).' },
      { en: 'The iron nail itself.', id: 'Paku besinya sendiri.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Independent = Number of coils (Changed); Dependent = Paperclips lifted (Measured); Controlled = Same nail & battery!',
      id: 'Bebas = Jumlah lilitan (Diubah); Terikat = Jumlah klip terangkat (Diukur); Kontrol = Paku & baterai sama!',
    },
  },
  {
    id: 'ft-6',
    chapterId: 'energy-heat-space',
    title: { en: 'Hot Chocolate Insulation Race', id: 'Lomba Termos Cokelat Panas' },
    enquirySkill: { en: 'Spot Repeat Reliability & Anomaly', id: 'Deteksi Data Anomali & Pengulangan' },
    scenario: {
      en: 'A group tests how warm a wool-wrapped mug stays after 15 minutes starting at 60°C. Trial 1: 52°C. Trial 2: 53°C. Trial 3: 24°C (someone accidentally forgot to put the lid on!).',
      id: 'Satu kelompok menguji suhu gelas berbalut wol setelah 15 menit dari 60°C. Uji 1: 52°C. Uji 2: 53°C. Uji 3: 24°C (ada yang lupa memasang tutup gelas!).',
    },
    question: {
      en: 'What should good Cambridge scientists do about Trial 3 (24°C)?',
      id: 'Apa yang harus dilakukan ilmuwan Cambridge terhadap data Uji 3 (24°C)?',
    },
    options: [
      { en: 'Recognize it as an anomalous result caused by a fair-test error (missing lid) and repeat Trial 3 properly!', id: 'Menandainya sebagai data anomali akibat kesalahan uji adil (tanpa tutup) lalu mengulangi Uji 3 dengan benar!' },
      { en: 'Keep 24°C and erase 52°C and 53°C.', id: 'Memakai 24°C lalu menghapus 52°C dan 53°C.' },
      { en: 'Make up a fake number like 59°C without testing.', id: 'Mengarang angka 59°C tanpa menguji.' },
      { en: 'Stop doing science forever.', id: 'Berhenti bereksperimen.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Repeating trials helps scientists spot anomalous (odd) results caused by mistakes and fix them honestly!',
      id: 'Mengulang percobaan membantu ilmuwan menemukan data anomali akibat kelalaian dan memperbaikinya secara jujur!',
    },
  },
  {
    id: 'ft-7',
    chapterId: 'forces-motion',
    title: { en: 'Floating Clay Boat Engineering', id: 'Rekayasa Perahu Plastisin Mengapung' },
    enquirySkill: { en: 'Connect Observation to Physics Concept', id: 'Menghubungkan Pengamatan ke Konsep' },
    scenario: {
      en: 'A 50 g ball of modeling clay sinks straight to the bottom of a water tank. When Arya flattens the EXACT same 50 g clay into a wide hollow bowl shape, it floats!',
      id: 'Bola plastisin 50 gram tenggelam langsung ke dasar bak air. Saat Arya membentuk plastisin 50 gram yang SAMA menjadi mangkuk cekung lebar, plastisin itu mengapung!',
    },
    question: {
      en: 'Which scientific explanation best explains Arya’s observation?',
      id: 'Penjelasan ilmiah manakah yang paling tepat menjelaskan pengamatan Arya?',
    },
    options: [
      { en: 'The wide bowl pushes away (displaces) more water, creating stronger upward upthrust to balance its weight!', id: 'Bentuk mangkuk lebar mendorong lebih banyak air sehingga gaya apung ke atas lebih besar dan menyeimbangkan beratnya!' },
      { en: 'Flattening clay magically reduces its mass to 5 g.', id: 'Memipihkan plastisin secara ajaib mengurangi massanya jadi 5 gram.' },
      { en: 'Water loses gravity under bowl shapes.', id: 'Air kehilangan gravitasi di bawah bentuk mangkuk.' },
      { en: 'Air resistance lifts the clay from underneath.', id: 'Hambatan udara mengangkat plastisin dari bawah.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'That is why giant heavy steel ships float — their hollow hull shape generates huge upward upthrust!',
      id: 'Itulah mengapa kapal baja raksasa bisa mengapung — lambung berongga lebarnya menghasilkan gaya apung ke atas yang sangat besar!',
    },
  },
  {
    id: 'ft-8',
    chapterId: 'light-shadows',
    title: { en: 'Sundial Shadow Tracker', id: 'Pelacak Bayangan Jam Matahari' },
    enquirySkill: { en: 'Interpret Pattern Over Time', id: 'Membaca Pola Data Waktu' },
    scenario: {
      en: 'Class 5 measures a stick’s shadow outdoors: 8:00 AM = 140 cm (West); 10:00 AM = 65 cm (West); 12:00 Noon = 12 cm; 2:00 PM = 68 cm (East); 4:00 PM = 145 cm (East).',
      id: 'Kelas 5 mengukur bayangan tongkat di halaman: 08.00 = 140 cm (Barat); 10.00 = 65 cm (Barat); 12.00 = 12 cm; 14.00 = 68 cm (Timur); 16.00 = 145 cm (Timur).',
    },
    question: {
      en: 'What pattern and scientific reason explain these shadow changes?',
      id: 'Pola dan alasan ilmiah apa yang menjelaskan perubahan bayangan tersebut?',
    },
    options: [
      { en: 'Shadows shrink toward noon and switch from West to East because Earth rotates, changing the Sun’s apparent angle!', id: 'Bayangan memendek menuju siang lalu berpindah dari Barat ke Timur karena Bumi berotasi sehingga sudut tampak Matahari berubah!' },
      { en: 'The stick physically grows taller in the morning and afternoon.', id: 'Tongkatnya memanjang sungguhan di pagi dan sore hari.' },
      { en: 'Shadows always point straight toward the Sun.', id: 'Bayangan selalu mengarah lurus menuju Matahari.' },
      { en: 'Clouds pull the shadow from West to East.', id: 'Awan menarik bayangan dari Barat ke Timur.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Shadows ALWAYS point opposite the Sun! Low morning Sun (East) casts long West shadows; high noon Sun casts short shadows!',
      id: 'Bayangan SELALU berlawanan arah dengan Matahari! Matahari pagi rendah di Timur membuat bayangan panjang ke Barat; tengah hari bayangan terpendek!',
    },
  },
];

export const MYTH_BUSTERS: MythBusterItem[] = [
  {
    id: 'mb-1', chapterId: 'magnets-magnetism',
    claim: { en: 'Magnets attract ALL shiny metals, including gold rings and aluminum cans.', id: 'Magnet menarik SEMUA logam mengilap, termasuk cincin emas dan kaleng aluminium.' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Only Iron, Steel, Nickel, and Cobalt are magnetic. Gold, copper, silver, and aluminum are NON-magnetic!', id: 'MITOS TERBONGKAR! Hanya Besi, Baja, Nikel, dan Kobalt yang magnetik. Emas, tembaga, perak, dan aluminium NON-magnetik!' },
  },
  {
    id: 'mb-2', chapterId: 'forces-motion',
    claim: { en: 'Your mass stays the exact same on the Moon, even though you feel much lighter.', id: 'Massamu tetap persis sama di Bulan, meskipun tubuhmu terasa jauh lebih ringan.' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC FACT! Mass (kg) never changes; your WEIGHT (N) drops to 1/6 because the Moon’s gravity is weaker!', id: 'FAKTA SAINS! Massa (kg) tak pernah berubah; BERAT (N) yang turun menjadi 1/6 karena gravitasi Bulan lebih lemah!' },
  },
  {
    id: 'mb-3', chapterId: 'light-shadows',
    claim: { en: 'The Moon is a natural light source that glows by burning gas like the Sun.', id: 'Bulan adalah sumber cahaya alami yang memancarkan cahaya sendiri seperti Matahari.' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! The Moon is dark rock — it only shines because it REFLECTS sunlight toward Earth!', id: 'MITOS TERBONGKAR! Bulan adalah batuan gelap — Bulan tampak bersinar hanya karena MEMANTULKAN cahaya Matahari!' },
  },
  {
    id: 'mb-4', chapterId: 'sound-vibrations',
    claim: { en: 'In outer space, spaceship lasers and explosions would actually be 100% silent!', id: 'Di ruang hampa luar angkasa, ledakan pesawat luar angkasa sebenarnya 100% hening tanpa suara!' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC FACT! Sound needs particles to vibrate. Outer space is a vacuum, so movie space booms are just sound effects!', id: 'FAKTA SAINS! Bunyi butuh partikel untuk bergetar. Luar angkasa hampa udara, jadi suara ledakan di film hanyalah efek suara!' },
  },
  {
    id: 'mb-5', chapterId: 'electricity-circuits',
    claim: { en: 'Graphite inside an ordinary wooden pencil can conduct electricity!', id: 'Grafit (isi hitam) di dalam pensil kayu biasa bisa menghantarkan listrik!' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC FACT! Graphite is a special form of carbon that conducts electricity even though it is not a metal!', id: 'FAKTA SAINS! Grafit adalah bentuk khusus karbon yang dapat menghantarkan listrik meski bukan logam!' },
  },
  {
    id: 'mb-6', chapterId: 'energy-heat-space',
    claim: { en: 'Summer happens simply because Earth moves much closer to the Sun in June.', id: 'Musim panas terjadi semata-mata karena Bumi bergerak jauh lebih dekat ke Matahari.' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Seasons happen because Earth’s 23.5° TILT aims one hemisphere more directly at sunlight while the other tilts away!', id: 'MITOS TERBONGKAR! Musim terjadi karena KEMIRINGAN poros Bumi 23,5° yang membuat satu belahan menerima sinar lebih tegak!' },
  },
  {
    id: 'mb-7', chapterId: 'forces-motion',
    claim: { en: 'If a bowling ball and a marble drop in a total vacuum (no air), they hit the ground at the EXACT same time!', id: 'Jika bola bowling dan kelereng dijatuhkan di ruang hampa tanpa udara, keduanya menyentuh tanah BERSAMAAN!' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC FACT! Galileo & Apollo 15 astronauts on the Moon proved gravity accelerates all falling objects equally without air resistance!', id: 'FAKTA SAINS! Galileo dan astronot Apollo 15 di Bulan membuktikan tanpa hambatan udara, semua benda jatuh dengan percepatan sama!' },
  },
  {
    id: 'mb-8', chapterId: 'sound-vibrations',
    claim: { en: 'Sound travels faster through warm air than through a solid steel bar.', id: 'Bunyi merambat lebih cepat di udara hangat daripada di batang baja padat.' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Sound zooms ~15× faster through solid steel because its particles are tightly packed together!', id: 'MITOS TERBONGKAR! Bunyi melesat ~15× lebih cepat di baja padat karena partikelnya tersusun sangat rapat!' },
  },
  {
    id: 'mb-9', chapterId: 'light-shadows',
    claim: { en: 'White sunlight actually contains all 7 colors of the rainbow mixed together.', id: 'Cahaya Matahari yang tampak putih sebenarnya mengandung gabungan 7 warna pelangi.' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC FACT! Shine white light through a glass prism and dispersion separates it into ROYGBIV (MeJiKuHiBiNiU)!', id: 'FAKTA SAINS! Lewatkan cahaya putih melalui prisma kaca, maka dispersi akan menguraikannya menjadi MeJiKuHiBiNiU!' },
  },
  {
    id: 'mb-10', chapterId: 'electricity-circuits',
    claim: { en: 'In a parallel circuit, adding a second bulb on its own branch makes both bulbs dimmer.', id: 'Pada rangkaian paralel, menambah lampu kedua di cabang baru membuat kedua lampu jadi redup.' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Each parallel branch receives the FULL battery voltage, so both bulbs shine brightly!', id: 'MITOS TERBONGKAR! Setiap cabang paralel mendapat tegangan PENUH dari baterai sehingga kedua lampu menyala terang!' },
  },
  {
    id: 'mb-11', chapterId: 'energy-heat-space',
    claim: { en: 'Wearing a warm wool sweater creates brand-new heat inside the yarn.', id: 'Memakai jaket wol hangat menciptakan panas baru dari benang wolnya.' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Wool is a thermal INSULATOR — it does not generate heat; it traps YOUR body’s own warmth from escaping!', id: 'MITOS TERBONGKAR! Wol adalah ISOLATOR panas — tidak membuat panas sendiri, melainkan menahan panas tubuhmu agar tidak keluar!' },
  },
  {
    id: 'mb-12', chapterId: 'magnets-magnetism',
    claim: { en: 'Some birds and sea turtles can sense Earth’s magnetic field to navigate long journeys!', id: 'Beberapa burung dan penyu laut dapat merasakan medan magnet Bumi untuk penunjuk arah migrasi!' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC FACT! Scientists call this "magnetoreception" — nature’s built-in compass!', id: 'FAKTA SAINS! Ilmuwan menyebutnya "magnetoresepsi" — kompas alami di dalam tubuh hewan!' },
  },
];

export const ACHIEVEMENT_BADGES: BadgeDef[] = [
  { id: 'first-spark', title: { en: 'Curious Spark', id: 'Percikan Ingin Tahu' }, desc: { en: 'Earn your first 50 XP exploring PhysiQuest!', id: 'Kumpulkan 50 XP pertamamu di PhysiQuest!' }, emoji: '✨', color: '#F7CB3D' },
  { id: 'cinema-buff', title: { en: 'Science Cinephile', id: 'Penonton Sains Cilik' }, desc: { en: 'Watch at least 3 YouTube physics lessons!', id: 'Tonton minimal 3 video YouTube pembahasan fisika!' }, emoji: '🎬', color: '#EE7B24' },
  { id: 'lab-explorer', title: { en: 'Hands-On Scientist', id: 'Ilmuwan Lab Virtual' }, desc: { en: 'Experiment in 3 different Interactive Physics Labs!', id: 'Bereksperimen di 3 Lab Fisika Interaktif berbeda!' }, emoji: '🧪', color: '#3A7D34' },
  { id: 'lab-master', title: { en: 'Master Inventor', id: 'Penemu Hebat' }, desc: { en: 'Try ALL 6 Interactive Physics Labs!', id: 'Coba SEMUA 6 Lab Fisika Interaktif!' }, emoji: '🔬', color: '#224E7A' },
  { id: 'forces-ace', title: { en: 'Newton’s Apprentice', id: 'Murid Newton' }, desc: { en: 'Score ≥ 75% on Chapter 1 Forces Quiz!', id: 'Raih nilai ≥ 75% pada Kuis Bab 1 Gaya!' }, emoji: '🚀', color: '#E05A1E' },
  { id: 'light-ace', title: { en: 'Rainbow Catcher', id: 'Penangkap Pelangi' }, desc: { en: 'Score ≥ 75% on Chapter 2 Light Quiz!', id: 'Raih nilai ≥ 75% pada Kuis Bab 2 Cahaya!' }, emoji: '🌈', color: '#E5A910' },
  { id: 'sound-ace', title: { en: 'Wave Maestro', id: 'Maestro Gelombang' }, desc: { en: 'Score ≥ 75% on Chapter 3 Sound Quiz!', id: 'Raih nilai ≥ 75% pada Kuis Bab 3 Bunyi!' }, emoji: '🎸', color: '#224E7A' },
  { id: 'elec-ace', title: { en: 'Circuit Wizard', id: 'Penyihir Rangkaian' }, desc: { en: 'Score ≥ 75% on Chapter 4 Electricity Quiz!', id: 'Raih nilai ≥ 75% pada Kuis Bab 4 Listrik!' }, emoji: '⚡', color: '#D95B24' },
  { id: 'magnet-ace', title: { en: 'Magnet Detective', id: 'Detektif Magnet' }, desc: { en: 'Score ≥ 75% on Chapter 5 Magnets Quiz!', id: 'Raih nilai ≥ 75% pada Kuis Bab 5 Magnet!' }, emoji: '🧲', color: '#3A7D34' },
  { id: 'space-ace', title: { en: 'Cosmic Explorer', id: 'Penjelajah Kosmos' }, desc: { en: 'Score ≥ 75% on Chapter 6 Energy & Space Quiz!', id: 'Raih nilai ≥ 75% pada Kuis Bab 6 Energi & Tata Surya!' }, emoji: '🪐', color: '#1D3E63' },
  { id: 'fair-test-pro', title: { en: 'Cambridge Fair Tester', id: 'Ahli Fair Test Cambridge' }, desc: { en: 'Score ≥ 6/8 on Fair Test Detective!', id: 'Raih skor ≥ 6/8 di Detektif Fair Test!' }, emoji: '📋', color: '#559B38' },
  { id: 'grand-physicist', title: { en: 'Upper Primary Physicist', id: 'Fisikawan Cilik Juara' }, desc: { en: 'Score ≥ 80% on the 20-Question Mega Exam!', id: 'Raih nilai ≥ 80% pada Ujian Akhir 20 Soal!' }, emoji: '🏆', color: '#F5B82E' },
];
