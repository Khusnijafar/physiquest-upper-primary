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
    id: 'ft-9',
    chapterId: 'plants-photosynthesis',
    title: { en: 'The Thirsty Mung Bean Sprouts', id: 'Kecambah Kacang Hijau yang Haus' },
    enquirySkill: { en: 'Fair Test Design (Grade 4 Biology)', id: 'Desain Uji Adil Biologi Kelas 4' },
    scenario: {
      en: 'Kira tests whether mung beans grow faster with sunlight. She puts Pot A outside in bright sunshine and waters it daily, while Pot B goes in a dark box with NO water at all.',
      id: 'Kira menguji apakah kacang hijau tumbuh lebih cepat di bawah cahaya matahari. Pot A ditaruh di luar ruangan terang dan disiram tiap hari, sementara Pot B di kotak gelap dan TIDAK disiram sama sekali.',
    },
    question: {
      en: 'How should Kira fix her investigation to make it a FAIR TEST of sunlight?',
      id: 'Bagaimana Kira harus memperbaiki percobaannya agar benar-benar adil menguji pengaruh cahaya matahari?',
    },
    options: [
      { en: 'Give BOTH Pot A and Pot B the exact same amount of water every day — only change sunlight!', id: 'Siram Pot A dan Pot B dengan jumlah air yang PERSIS SAMA tiap hari — hanya ubah cahaya matahari!' },
      { en: 'Stop watering both pots.', id: 'Berhenti menyiram kedua pot.' },
      { en: 'Put mango seeds in Pot A and beans in Pot B.', id: 'Tanam mangga di Pot A dan kacang di Pot B.' },
      { en: 'Paint both pots blue.', id: 'Mengecat kedua pot berwarna biru.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'If Pot B lacks BOTH sunlight and water, Kira cannot know which missing factor stopped growth!',
      id: 'Jika Pot B kekurangan cahaya SEKALIGUS air, Kira tak bisa membuktikan faktor mana penyebabnya!',
    },
  },
  {
    id: 'ft-10',
    chapterId: 'states-of-matter',
    title: { en: 'Fastest Evaporation Race', id: 'Lomba Penguapan Air Tercepat' },
    enquirySkill: { en: 'Spot Independent & Dependent Variables', id: 'Kenali Variabel Bebas & Terikat' },
    scenario: {
      en: 'Class 4 pours 50 mL of water into a tall narrow test tube and 50 mL into a wide shallow saucer, placing both side-by-side on the same sunny table. They measure how much water remains after 4 hours.',
      id: 'Kelas 4 menuang 50 mL air ke tabung sempit tinggi dan 50 mL ke piring ceper lebar, ditaruh berdampingan di meja terang yang sama. Mereka mengukur sisa air setelah 4 jam.',
    },
    question: {
      en: 'What will the class observe, and what is the INDEPENDENT variable they changed?',
      id: 'Apa hasil pengamatannya, dan apa VARIABEL BEBAS yang mereka ubah?',
    },
    options: [
      { en: 'Water evaporates faster from the wide saucer; Independent variable = exposed surface area!', id: 'Air menguap lebih cepat di piring lebar; Variabel bebas = luas permukaan terbuka!' },
      { en: 'Water evaporates faster from the narrow tube; Independent variable = time.', id: 'Air menguap lebih cepat di tabung sempit; Variabel bebas = waktu.' },
      { en: 'Both stay at 50 mL forever.', id: 'Keduanya tetap 50 mL selamanya.' },
      { en: 'Water freezes in sunlight.', id: 'Air membeku di bawah sinar matahari.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A wider surface lets far more water particles escape into the air at once, speeding up evaporation!',
      id: 'Permukaan lebih lebar memberi jalan lebih banyak partikel air menguap ke udara sekaligus!',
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
    id: 'ft-11',
    chapterId: 'ecosystems-earth',
    title: { en: 'The Rice Field Ecosystem Alert!', id: 'Alarm Keseimbangan Ekosistem Sawah!' },
    enquirySkill: { en: 'Predict Ecological Cause & Effect', id: 'Prediksi Sebab-Akibat Ekosistem' },
    scenario: {
      en: 'In a village rice-field food web (Rice → Field Rat → Rice Snake → Eagle), heavy hunting removes almost all rice snakes from the area over 6 months.',
      id: 'Pada jaring makanan sawah desa (Padi → Tikus Sawah → Ular Sawah → Elang), perburuan masif menghilangkan hampir semua ular sawah selama 6 bulan.',
    },
    question: {
      en: 'What ecological chain reaction will farmers observe next season?',
      id: 'Reaksi berantai ekosistem apakah yang akan diamati petani pada musim panen berikutnya?',
    },
    options: [
      { en: 'Field rats multiply out of control and damage rice harvests, while eagles lose a key food source!', id: 'Populasi tikus sawah meledak merusak panen padi, sedangkan elang kekurangan mangsa!' },
      { en: 'Rats magically turn into frogs.', id: 'Tikus berubah menjadi katak.' },
      { en: 'Rice grows twice as tall with zero pests.', id: 'Padi tumbuh dua kali lebih tinggi tanpa hama.' },
      { en: 'Rainfall stops forever.', id: 'Hujan berhenti turun selamanya.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Natural predators like rice snakes keep pest populations balanced — protecting biodiversity protects farmers too!',
      id: 'Predator alami seperti ular sawah mengendalikan hama tikus — menjaga ekosistem berarti menjaga pangan kita!',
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
    id: 'ft-12',
    chapterId: 'human-body-systems',
    title: { en: 'Heartbeat & Exercise Data Table', id: 'Tabel Data Detak Jantung & Olahraga' },
    enquirySkill: { en: 'Interpret Human Biology Evidence', id: 'Membaca Bukti Data Biologi Manusia' },
    scenario: {
      en: 'Grade 6 records Dina’s pulse: Sitting quietly = 80 BPM; Brisk walking = 104 BPM; 2 min Running = 136 BPM; After 5 min rest = 82 BPM.',
      id: 'Kelas 6 mencatat denyut nadi Dina: Duduk tenang = 80 BPM; Jalan cepat = 104 BPM; Lari 2 menit = 136 BPM; Istirahat 5 menit = 82 BPM.',
    },
    question: {
      en: 'What scientific conclusion does Dina’s data support?',
      id: 'Kesimpulan ilmiah manakah yang didukung data pengukuran Dina?',
    },
    options: [
      { en: 'Higher physical exercise raises heart rate to deliver more oxygen to muscles, then resting returns it near normal!', id: 'Aktivitas fisik lebih berat menaikkan denyut jantung untuk memasok oksigen otot, lalu istirahat menurunkannya kembali!' },
      { en: 'Walking makes the heart beat faster than running.', id: 'Jalan cepat membuat jantung berdetak lebih cepat daripada berlari.' },
      { en: 'Heart rate stays locked at 80 BPM no matter what you do.', id: 'Denyut jantung selalu tetap 80 BPM apa pun aktivitasnya.' },
      { en: 'Resting increases heart rate above 150 BPM.', id: 'Istirahat menaikkan detak jantung di atas 150 BPM.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Your circulatory and respiratory systems dynamically adapt to fuel active muscles and recover during rest!',
      id: 'Sistem peredaran darah dan pernapasan beradaptasi cepat memasok energi saat aktif lalu pulih saat istirahat!',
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
    id: 'ft-13',
    chapterId: 'culture-economy',
    title: { en: 'Smart Village Cooperative Analysis', id: 'Analisis Koperasi Desa Cerdas' },
    enquirySkill: { en: 'Social & Economic Reasoning', id: 'Penalaran Sosial & Ekonomi' },
    scenario: {
      en: 'In a coastal village, fishers catch fresh tuna every dawn, an ice-truck cooperative delivers fish to inland cities, and families cook grilled fish for dinner.',
      id: 'Di desa pesisir, nelayan menangkap ikan tuna segar tiap fajar, koperasi truk pendingin mengirim ikan ke kota pegunungan, dan keluarga memasaknya untuk makan malam.',
    },
    question: {
      en: 'How does this economic chain show geographical interdependence between regions?',
      id: 'Bagaimana rantai ekonomi ini menunjukkan saling ketergantungan antarwilayah?',
    },
    options: [
      { en: 'Coastal producers share ocean resources with inland consumers via distributors — both regions benefit!', id: 'Produsen pesisir menyalurkan hasil laut ke konsumen pegunungan melalui distributor — kedua wilayah saling diuntungkan!' },
      { en: 'Inland cities never need coastal fish.', id: 'Kota pegunungan tidak pernah butuh hasil laut.' },
      { en: 'Only distributors earn money.', id: 'Hanya distributor yang bekerja.' },
      { en: 'This is an example of photosynthesis.', id: 'Ini adalah contoh fotosintesis.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Different landscapes (coast vs. highland) produce different goods — trade connects communities harmoniously!',
      id: 'Bentang alam berbeda (pantai vs. pegunungan) menghasilkan sumber daya berbeda — perdagangan saling melengkapi!' },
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
    id: 'ft-14',
    chapterId: 'indonesia-history-world',
    title: { en: 'ASEAN Youth Climate Summit', id: 'Konferensi Iklim Pemuda ASEAN' },
    enquirySkill: { en: 'Global Perspectives & Evidence', id: 'Perspektif Global & Bukti' },
    scenario: {
      en: 'Students from Jakarta (WIB), Bali (WITA), Manila (UTC+8), and Jayapura (WIT) plan a live online ASEAN tree-planting ceremony at 10:00 AM WIB.',
      id: 'Siswa dari Jakarta (WIB), Bali (WITA), Manila (UTC+8), dan Jayapura (WIT) merencanakan penanaman pohon daring ASEAN bersama pukul 10.00 WIB.',
    },
    question: {
      en: 'At what local clock times do Bali/Manila AND Jayapura join so everyone plants trees at the exact same moment?',
      id: 'Pada pukul berapa waktu lokal Bali/Manila DAN Jayapura harus bergabung agar menanam bersamaan?',
    },
    options: [
      { en: '11:00 AM in Bali & Manila (UTC+8), and 12:00 Noon in Jayapura (WIT / UTC+9)!', id: 'Pukul 11.00 di Bali & Manila (WITA/UTC+8), dan pukul 12.00 di Jayapura (WIT/UTC+9)!' },
      { en: '09:00 AM in Bali and 08:00 AM in Jayapura.', id: '09.00 di Bali dan 08.00 di Jayapura.' },
      { en: 'Everyone joins at 10:00 AM local clock time.', id: 'Semua bergabung pukul 10.00 jam dinding masing-masing.' },
      { en: 'Midnight in Jayapura.', id: 'Tengah malam di Jayapura.' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Moving East adds 1 hour per time zone: 10:00 WIB (UTC+7) = 11:00 WITA (UTC+8) = 12:00 WIT (UTC+9)!',
      id: 'Makin ke Timur waktu lebih cepat 1 jam per zona: 10.00 WIB = 11.00 WITA = 12.00 WIT!',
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
    id: 'mb-13', chapterId: 'plants-photosynthesis',
    claim: { en: 'Green plants release Oxygen gas during daytime photosynthesis.', id: 'Tumbuhan hijau melepaskan gas Oksigen saat berfotosintesis di siang hari.' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC FACT! Leaves absorb CO₂ + water + sunlight and release life-giving Oxygen (O₂)!', id: 'FAKTA SAINS! Daun menyerap CO₂ + air + cahaya matahari dan melepaskan Oksigen (O₂) untuk kehidupan!' },
  },
  {
    id: 'mb-14', chapterId: 'states-of-matter',
    claim: { en: 'Water droplets outside a cold iced-tea glass come from tea leaking through the glass.', id: 'Titik air di bagian luar gelas es teh berasal dari teh yang merembes menembus kaca.' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Invisible water vapor in warm room air touches the cold glass and CONDENSES into liquid drops!', id: 'MITOS TERBONGKAR! Uap air di udara hangat menyentuh gelas dingin lalu MENGEMBUN menjadi titik air!' },
  },
  {
    id: 'mb-2', chapterId: 'forces-motion',
    claim: { en: 'Your mass stays the exact same on the Moon, even though you feel much lighter.', id: 'Massamu tetap persis sama di Bulan, meskipun tubuhmu terasa jauh lebih ringan.' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC FACT! Mass (kg) never changes; your WEIGHT (N) drops to 1/6 because the Moon’s gravity is weaker!', id: 'FAKTA SAINS! Massa (kg) tak pernah berubah; BERAT (N) yang turun menjadi 1/6 karena gravitasi Bulan lebih lemah!' },
  },
  {
    id: 'mb-15', chapterId: 'ecosystems-earth',
    claim: { en: 'The water you drink today has been recycled on Earth for millions of years via the Water Cycle!', id: 'Air yang kamu minum hari ini adalah air daur ulang di Bumi sejak jutaan tahun lalu lewat Siklus Air!' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC FACT! Evaporation, condensation, and precipitation constantly recycle Earth’s water!', id: 'FAKTA SAINS! Evaporasi, kondensasi, dan presipitasi terus mendaur ulang air Bumi tanpa henti!' },
  },
  {
    id: 'mb-16', chapterId: 'human-body-systems',
    claim: { en: 'Bones can bend your arm all by themselves without needing any muscles.', id: 'Tulang bisa menekuk lenganmu sendirian tanpa memerlukan bantuan otot.' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Bones are passive — MUSCLES contract and pull on bones across joints to make you move!', id: 'MITOS TERBONGKAR! Tulang adalah alat gerak pasif — OTOT-lah yang berkontraksi menarik tulang pada sendi!' },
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
    id: 'mb-17', chapterId: 'culture-economy',
    claim: { en: 'A teacher or doctor provides an economic SERVICE rather than manufacturing a physical good.', id: 'Seorang guru atau dokter menghasilkan JASA ekonomi, bukan membuat barang fisik.' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC & ECONOMIC FACT! Services (Jasa) are helpful expert actions that support every community!', id: 'FAKTA EKONOMI! Jasa adalah layanan keahlian bermanfaat yang sangat dibutuhkan masyarakat!' },
  },
  {
    id: 'mb-18', chapterId: 'indonesia-history-world',
    claim: { en: 'Jakarta (WIB) sees the sunrise BEFORE Jayapura in Papua (WIT).', id: 'Jakarta (WIB) melihat Matahari terbit LEBIH DULU daripada Jayapura di Papua (WIT).' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Because Earth spins West→East, Eastern Indonesia (WIT) greets sunrise 2 full hours BEFORE Jakarta (WIB)!', id: 'MITOS TERBONGKAR! Karena Bumi berotasi Barat→Timur, Papua (WIT) menyambut fajar 2 jam LEBIH AWAL dari Jakarta (WIB)!' },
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
    id: 'mb-19', chapterId: 'human-body-systems',
    claim: { en: 'Your Small Intestine is actually around 6 meters long when stretched out!', id: 'Usus Halus manusia jika dibentangkan sebenarnya memiliki panjang sekitar 6 meter!' },
    isFact: true,
    reveal: { en: 'SCIENTIFIC FACT! Its long folded walls maximize surface area to absorb nutrients cleanly into your blood!', id: 'FAKTA SAINS! Dindingnya yang panjang berlipat memaksimalkan penyerapan sari makanan ke dalam darah!' },
  },
  {
    id: 'mb-20', chapterId: 'ecosystems-earth',
    claim: { en: 'An orchid resting on a tall mango branch steals food and kills the mango tree (Parasitism).', id: 'Anggrek yang menempel di dahan mangga mencuri makanan dan membunuh pohon mangga (Parasitisme).' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Orchids make their OWN food by photosynthesis — they just borrow a sunny seat (Commensalism)!', id: 'MITOS TERBONGKAR! Anggrek memasak makanannya SENDIRI lewat fotosintesis — hanya menumpang tempat terang (Komensalisme)!' },
  },
  {
    id: 'mb-8', chapterId: 'sound-vibrations',
    claim: { en: 'Sound travels faster through warm air than through a solid steel bar.', id: 'Bunyi merambat lebih cepat di udara hangat daripada di batang baja padat.' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Sound zooms ~15× faster through solid steel because its particles are tightly packed together!', id: 'MITOS TERBONGKAR! Bunyi melesat ~15× lebih cepat di baja padat karena partikelnya tersusun sangat rapat!' },
  },
  {
    id: 'mb-10', chapterId: 'electricity-circuits',
    claim: { en: 'In a parallel circuit, adding a second bulb on its own branch makes both bulbs dimmer.', id: 'Pada rangkaian paralel, menambah lampu kedua di cabang baru membuat kedua lampu jadi redup.' },
    isFact: false,
    reveal: { en: 'MYTH BUSTED! Each parallel branch receives the FULL battery voltage, so both bulbs shine brightly!', id: 'MITOS TERBONGKAR! Setiap cabang paralel mendapat tegangan PENUH dari baterai sehingga kedua lampu menyala terang!' },
  },
];

export const ACHIEVEMENT_BADGES: BadgeDef[] = [
  { id: 'first-spark', title: { en: 'Curious Spark', id: 'Percikan Ingin Tahu' }, desc: { en: 'Earn your first 50 XP exploring IPASQuest!', id: 'Kumpulkan 50 XP pertamamu di IPASQuest!' }, emoji: '✨', color: '#F7CB3D' },
  { id: 'cinema-buff', title: { en: 'IPAS Cinephile', id: 'Penonton IPAS Cilik' }, desc: { en: 'Watch at least 4 YouTube IPAS lessons!', id: 'Tonton minimal 4 video YouTube materi IPAS!' }, emoji: '🎬', color: '#EE7B24' },
  { id: 'lab-explorer', title: { en: 'Lab Adventurer', id: 'Penjelajah Lab Virtual' }, desc: { en: 'Try 4 different Interactive IPAS Labs!', id: 'Coba 4 Lab IPAS Interaktif berbeda!' }, emoji: '🧪', color: '#3A7D34' },
  { id: 'lab-master', title: { en: 'Master Experimenter', id: 'Master Eksperimen' }, desc: { en: 'Explore at least 9 of 12 Interactive Labs!', id: 'Jelajahi minimal 9 dari 12 Lab Virtual!' }, emoji: '🔬', color: '#224E7A' },
  { id: 'bio-hero', title: { en: 'Nature & Life Biologist', id: 'Ahli Biologi Cilik' }, desc: { en: 'Score ≥ 75% on any Biology chapter (Plants, Ecosystems, or Body)!', id: 'Raih ≥ 75% pada bab Biologi (Tumbuhan, Ekosistem, atau Tubuh)!' }, emoji: '🌻', color: '#3A7D34' },
  { id: 'matter-wizard', title: { en: 'Matter & Space Scientist', id: 'Ilmuwan Zat & Antariksa' }, desc: { en: 'Score ≥ 75% on Matter or Energy & Space!', id: 'Raih ≥ 75% pada bab Wujud Zat atau Energi & Tata Surya!' }, emoji: '🧊', color: '#2B6CB0' },
  { id: 'physics-pro', title: { en: 'Physics Dynamo', id: 'Jagoan Fisika SD' }, desc: { en: 'Score ≥ 75% on 3+ Physics chapters!', id: 'Raih ≥ 75% pada 3+ bab Fisika!' }, emoji: '⚡', color: '#EE7B24' },
  { id: 'nusantara-hero', title: { en: 'Nusantara Explorer', id: 'Duta Nusantara & Global' }, desc: { en: 'Score ≥ 75% on Culture/Economy or Indonesia & World!', id: 'Raih ≥ 75% pada bab Budaya/Ekonomi atau Geografi & Sejarah!' }, emoji: '🌏', color: '#D95B24' },
  { id: 'grade4-champ', title: { en: 'Grade 4 IPAS Champion', id: 'Juara IPAS Kelas 4' }, desc: { en: 'Pass ALL 4 Grade 4 chapters (≥ 75% each)!', id: 'Lulus SEMUA 4 bab Kelas 4 (≥ 75%)!' }, emoji: '🌱', color: '#559B38' },
  { id: 'grade5-champ', title: { en: 'Grade 5 IPAS Champion', id: 'Juara IPAS Kelas 5' }, desc: { en: 'Pass ALL 4 Grade 5 chapters (≥ 75% each)!', id: 'Lulus SEMUA 4 bab Kelas 5 (≥ 75%)!' }, emoji: '🧭', color: '#EE7B24' },
  { id: 'grade6-champ', title: { en: 'Grade 6 IPAS Champion', id: 'Juara IPAS Kelas 6' }, desc: { en: 'Pass ALL 4 Grade 6 chapters (≥ 75% each)!', id: 'Lulus SEMUA 4 bab Kelas 6 (≥ 75%)!' }, emoji: '🚀', color: '#224E7A' },
  { id: 'fair-test-pro', title: { en: 'Cambridge Enquiry Ace', id: 'Ahli Fair Test Cambridge' }, desc: { en: 'Score ≥ 8/12 on Enquiry Detective!', id: 'Raih skor ≥ 8/12 di Detektif Ilmiah!' }, emoji: '📋', color: '#3A7D34' },
  { id: 'myth-crusher', title: { en: 'IPAS Myth Buster', id: 'Pembasmi Mitos IPAS' }, desc: { en: 'Solve at least 8 Myth Buster cards!', id: 'Pecahkan minimal 8 kartu Mitos IPAS!' }, emoji: '💥', color: '#C53030' },
  { id: 'lightning-star', title: { en: 'Lightning Genius', id: 'Bintang Kuis Kilat' }, desc: { en: 'Score 8+ in the 60s Lightning Arcade!', id: 'Raih skor 8+ di Kuis Kilat 60 Detik!' }, emoji: '🌟', color: '#E5A910' },
  { id: 'vocab-master', title: { en: 'Bilingual Scholar', id: 'Cendekia Bilingual' }, desc: { en: 'Master 12+ EN–ID glossary flashcards!', id: 'Kuasai 12+ kartu kosakata EN–ID!' }, emoji: '📖', color: '#224E7A' },
  { id: 'grand-ipas', title: { en: 'Grand IPAS Explorer', id: 'Cendekia IPAS Nusantara Juara' }, desc: { en: 'Score ≥ 80% on the 20-Question Mega IPAS Exam!', id: 'Raih ≥ 80% pada Ujian Akhir IPAS 20 Soal!' }, emoji: '🏆', color: '#F5B82E' },
  { id: 'lab-quest-star', title: { en: 'Guided Lab Hero', id: 'Juara Misi Lab IPA' }, desc: { en: 'Complete at least 6 Guided Lab Quests across IPA Virtual Labs!', id: 'Selesaikan minimal 6 Misi Eksperimen di Lab Virtual IPA!' }, emoji: '🎯', color: '#3A7D34' },
  { id: 'sequence-pro', title: { en: 'Process Sequencer', id: 'Ahli Urutan Proses IPAS' }, desc: { en: 'Solve at least 4 Process Sequencing challenges!', id: 'Selesaikan minimal 4 tantangan Urutkan Proses IPAS!' }, emoji: '🔢', color: '#EE7B24' },
  { id: 'match-blitz-ace', title: { en: 'Match Blitz Champion', id: 'Juara Cocokkan Kilat' }, desc: { en: 'Score 12+ matched pairs in Match Blitz Arena!', id: 'Raih skor 12+ pasangan cocok di Arena Match Blitz!' }, emoji: '🧩', color: '#224E7A' },
  { id: 'daily-streak', title: { en: 'Daily Quest Finisher', id: 'Pejuang Misi Harian' }, desc: { en: 'Complete today’s 3-Question Daily IPAS Quest!', id: 'Selesaikan Misi Harian 3 Soal IPAS hari ini!' }, emoji: '🔥', color: '#D95B24' },
  { id: 'osn-challenger', title: { en: 'OSN CBT Challenger', id: 'Pejuang CBT OSN' }, desc: { en: 'Complete an official timed OSN / IMSO CBT Tryout (+4/−1/0)!', id: 'Selesaikan 1 kali Simulasi Tryout CBT OSN / IMSO (+4/−1/0)!' }, emoji: '🏅', color: '#224E7A' },
  { id: 'osn-medalist', title: { en: 'Olympiad Medalist', id: 'Peraih Medali OSN' }, desc: { en: 'Earn Bronze, Silver, or Gold Medal (≥ 50% points) on the OSN / IMSO CBT!', id: 'Raih Medali Perunggu, Perak, atau Emas (≥ 50% poin) di Tryout CBT OSN / IMSO!' }, emoji: '🥇', color: '#F59E0B' },
];
