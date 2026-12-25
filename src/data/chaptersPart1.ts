import { Chapter } from '../types/curriculum';

export const CHAPTERS_PART_1: Chapter[] = [
  {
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
      en: 'Discover why things move, slow down, float, or fall using pushes, pulls, friction, and gravity!',
      id: 'Temukan mengapa benda bergerak, melambat, mengapung, atau jatuh lewat dorongan, tarikan, gesekan, dan gravitasi!',
    },
    gradeTag: {
      en: 'Grade 4 • Cambridge Stage 4–5 Physics',
      id: 'Kelas 4 SD • IPAS Fisika (Fase B)',
    },
    merdekaRef: {
      en: 'Kurikulum Merdeka IPAS Fase B & C: Forces Around Us & Motion',
      id: 'Kurikulum Merdeka IPAS Fase B & C: Gaya di Sekitar Kita & Pengaruhnya pada Gerak',
    },
    cambridgeRef: {
      en: 'Cambridge Primary Physics: Gravity, Friction, Air/Water Resistance, Force Diagrams',
      id: 'Cambridge Primary Physics: Gravitasi, Gaya Gesek, Hambatan Udara/Air & Diagram Gaya',
    },
    image: '/images/ch1-forces.jpg',
    themeColor: '#EE7B24',
    accentBg: 'from-[#F69D42] to-[#D95B24]',
    badgeBg: 'bg-[#FFF0DB] text-[#B84710] border-[#EE7B24]',
    emoji: '🚀',
    learningGoals: [
      {
        en: 'Identify different forces (push, pull, gravity, friction, air resistance, upthrust) and draw force arrows.',
        id: 'Mengidentifikasi berbagai jenis gaya (dorong, tarik, gravitasi, gesek, hambatan udara, gaya apung) dan menggambar panah gaya.',
      },
      {
        en: 'Explain the difference between balanced and unbalanced forces on moving objects.',
        id: 'Menjelaskan perbedaan gaya seimbang dan tidak seimbang pada benda yang bergerak.',
      },
      {
        en: 'Distinguish between mass (kg) and weight (Newtons, N) caused by gravity.',
        id: 'Membedakan massa (kg) dan berat (Newton, N) yang dipengaruhi oleh gravitasi.',
      },
      {
        en: 'Design a Cambridge Fair Test to investigate how different surfaces change friction.',
        id: 'Merancang Uji Adil (Fair Test) Cambridge untuk menyelidiki pengaruh permukaan terhadap gaya gesek.',
      },
    ],
    concepts: [
      {
        id: 'f-1',
        title: {
          en: 'What is a Force? Balanced vs. Unbalanced',
          id: 'Apa Itu Gaya? Gaya Seimbang vs. Tidak Seimbang',
        },
        badge: { en: 'Core Concept 1', id: 'Konsep Inti 1' },
        body: {
          en: 'A force is a push or a pull measured in Newtons (N) using a forcemeter. Scientists draw arrows to show a force’s direction and size (longer arrow = stronger force!). When opposite forces are equal, they are BALANCED so the object stays still or moves at a steady speed. When one force is bigger, forces are UNBALANCED — causing the object to speed up, slow down, or change direction!',
          id: 'Gaya adalah tarikan atau dorongan yang diukur dalam satuan Newton (N) menggunakan neraca pegas. Ilmuwan menggambar panah untuk menunjukkan arah dan besar gaya (panah lebih panjang = gaya lebih kuat!). Jika gaya berlawanan sama besar, disebut GAYA SEIMBANG sehingga benda tetap diam atau bergerak stabil. Jika satu gaya lebih besar, disebut GAYA TIDAK SEIMBANG — membuat benda makin cepat, melambat, atau berbelok arah!',
        },
        realWorldExample: {
          en: 'In tug-of-war, if both teams pull with 200 N, the rope stays still (balanced). If Team A pulls 250 N and Team B pulls 200 N, Team A wins with a 50 N unbalanced force!',
          id: 'Dalam lomba tarik tambang, jika kedua tim menarik 200 N, tali diam (seimbang). Jika Tim A menarik 250 N dan Tim B 200 N, Tim A menang dengan gaya tidak seimbang 50 N!',
        },
        funFact: {
          en: 'Forces can even change an object’s SHAPE — like squashing modeling clay or stretching a rubber band (spring force / gaya pegas)!',
          id: 'Gaya juga bisa mengubah BENTUK benda — seperti meremas plastisin atau meregangkan karet gelang (gaya pegas)!',
        },
        quickCheck: {
          question: {
            en: 'A toy car is pushed right with 30 N, while friction pushes left with 10 N. What happens?',
            id: 'Sebuah mobil mainan didorong ke kanan 30 N, sementara gaya gesek ke kiri 10 N. Apa yang terjadi?',
          },
          options: [
            { en: 'It stays completely still.', id: 'Mobil tetap diam total.' },
            { en: 'It accelerates to the right with 20 N net force.', id: 'Mobil melaju ke kanan dengan resultan gaya 20 N.' },
            { en: 'It moves to the left.', id: 'Mobil bergerak ke kiri.' },
          ],
          correctIndex: 1,
          explanation: {
            en: '30 N right minus 10 N left leaves 20 N unbalanced force to the right, so the car speeds up rightward!',
            id: '30 N ke kanan dikurangi 10 N ke kiri menyisakan gaya tak seimbang 20 N ke kanan, sehingga mobil melaju ke kanan!',
          },
        },
      },
      {
        id: 'f-2',
        title: {
          en: 'Friction: The Helpful Grip Force',
          id: 'Gaya Gesek: Gaya Cengkeram yang Bermanfaat',
        },
        badge: { en: 'Core Concept 2', id: 'Konsep Inti 2' },
        body: {
          en: 'Friction happens whenever two surfaces rub against each other. It ALWAYS acts in the opposite direction to motion, trying to slow moving things down. Rough surfaces (like sandpaper, grass, or carpet) create HIGH friction. Smooth or wet surfaces (like ice, polished tiles, or oiled metal) create LOW friction!',
          id: 'Gaya gesek terjadi saat dua permukaan saling bersentuhan dan bergesekan. Arahnya SELALU berlawanan dengan arah gerak benda sehingga memperlambat gerakan. Permukaan kasar (seperti amplas, rumput, atau karpet) menghasilkan gesekan TINGGI. Permukaan licin (seperti es, lantai keramik, atau logam berminyak) menghasilkan gesekan RENDAH!',
        },
        realWorldExample: {
          en: 'Bicycle brakes and textured shoe soles use HIGH friction to stop safely. Ice skaters and playground slides rely on LOW friction to glide smoothly!',
          id: 'Rem sepeda dan sol sepatu bergerigi memanfaatkan gaya gesek TINGGI agar aman berhenti. Sepatu seluncur es dan perosotan memanfaatkan gesekan RENDAH agar meluncur mulus!',
        },
        funFact: {
          en: 'Rub your hands together super fast! Friction turns movement energy into HEAT — that is why your palms feel warm!',
          id: 'Gosokkan kedua telapak tanganmu dengan cepat! Gaya gesek mengubah energi gerak menjadi PANAS — makanya tanganmu terasa hangat!',
        },
      },
      {
        id: 'f-3',
        title: {
          en: 'Gravity, Mass & Weight',
          id: 'Gravitasi, Massa & Berat',
        },
        badge: { en: 'Cambridge Spotlight', id: 'Fokus Cambridge' },
        body: {
          en: 'Gravity is an invisible non-contact pull between objects with mass. Earth pulls everything toward its center! In Cambridge Science, MASS (measured in kg) is the amount of matter inside you — it stays the SAME everywhere in the universe. WEIGHT (measured in Newtons, N) is the pull of gravity on your mass — so you weigh 6 times less on the Moon!',
          id: 'Gravitasi adalah gaya tarik tak sentuh yang tak terlihat antar benda bermassa. Bumi menarik segala sesuatu menuju pusatnya! Dalam Sains Cambridge, MASSA (dalam kg) adalah jumlah materi dalam tubuhmu — selalu SAMA di seluruh alam semesta. BERAT (dalam Newton, N) adalah tarikan gravitasi pada massamu — sehingga beratmu 6 kali lebih ringan di Bulan!',
        },
        realWorldExample: {
          en: 'An astronaut with a mass of 42 kg on Earth still has a mass of 42 kg on the Moon, even though they can bounce super high because lunar gravity is weaker!',
          id: 'Astronot bermassa 42 kg di Bumi tetap bermassa 42 kg di Bulan, meski bisa melompat tinggi karena gravitasi Bulan lebih lemah!',
        },
        funFact: {
          en: 'Sir Isaac Newton was inspired to study gravity around 1666 after watching an apple fall straight down from a tree!',
          id: 'Sir Isaac Newton terinspirasi meneliti gravitasi sekitar tahun 1666 setelah melihat buah apel jatuh lurus ke bawah dari pohon!',
        },
        quickCheck: {
          question: {
            en: 'If Raka travels from Earth to the Moon, what changes?',
            id: 'Jika Raka pergi dari Bumi ke Bulan, apa yang berubah?',
          },
          options: [
            { en: 'His mass decreases, weight stays the same.', id: 'Massanya berkurang, beratnya tetap.' },
            { en: 'His weight decreases, mass stays the same.', id: 'Beratnya berkurang, massanya tetap sama.' },
            { en: 'Both his mass and weight become zero.', id: 'Massa dan beratnya menjadi nol.' },
          ],
          correctIndex: 1,
          explanation: {
            en: 'Mass (amount of matter) never changes when moving planets, but Weight decreases because the Moon has weaker gravity!',
            id: 'Massa (jumlah materi) tidak berubah saat pindah planet, tetapi Berat berkurang karena gravitasi Bulan lebih lemah!',
          },
        },
      },
      {
        id: 'f-4',
        title: {
          en: 'Air Resistance, Water Resistance & Upthrust',
          id: 'Hambatan Udara, Hambatan Air & Gaya Apung',
        },
        badge: { en: 'Real-World Physics', id: 'Fisika Sehari-hari' },
        body: {
          en: 'Friction does not only happen on solid ground! Air resistance pushes against objects moving through air — a wide parachute traps lots of air to slow skydivers safely. Water resistance slows swimmers, which is why dolphins and speedboats have sleek, STREAMLINED shapes. Meanwhile, UPTHRUST is the upward push from water that helps boats float!',
          id: 'Gesekan tidak hanya terjadi di permukaan padat! Hambatan udara mendorong benda yang bergerak di udara — parasut lebar menangkap banyak udara agar penerjun mendarat pelan. Hambatan air memperlambat perenang, makanya lumba-lumba dan kapal cepat berbentuk RAMPING (streamlined). Sementara itu, GAYA APUNG (upthrust) adalah dorongan ke atas dari air yang membuat kapal mengapung!',
        },
        realWorldExample: {
          en: 'A flat sheet of paper falls slowly because of big air resistance, while the exact same sheet crumpled into a tight ball drops fast!',
          id: 'Selembar kertas rata jatuh pelan karena hambatan udaranya besar, sedangkan kertas yang sama jika diremas menjadi bola jatuh jauh lebih cepat!',
        },
        funFact: {
          en: 'High-speed trains like the Whoosh bullet train have pointed noses inspired by kingfisher birds to cut through air resistance!',
          id: 'Kereta cepat seperti Whoosh memiliki hidung runcing yang terinspirasi burung raja udang untuk membelah hambatan udara!',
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
          {
            en: 'Which direction does Earth’s gravity always pull objects?',
            id: 'Ke arah mana gravitasi Bumi selalu menarik benda?',
          },
          {
            en: 'What would happen to astronauts and oceans if gravity disappeared?',
            id: 'Apa yang akan terjadi pada astronot dan lautan jika gravitasi menghilang?',
          },
          {
            en: 'How does gravity keep Earth moving around the Sun?',
            id: 'Bagaimana gravitasi menjaga Bumi tetap mengelilingi Matahari?',
          },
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
          {
            en: 'Why do car tires and sports shoes have grooved treads?',
            id: 'Mengapa ban mobil dan sepatu olahraga memiliki alur bergerigi?',
          },
          {
            en: 'When is friction helpful, and when do engineers try to reduce it?',
            id: 'Kapan gaya gesek bermanfaat, dan kapan insinyur berusaha menguranginya?',
          },
          {
            en: 'Which surface lets a rolling toy car travel the farthest?',
            id: 'Permukaan mana yang membuat mobil mainan meluncur paling jauh?',
          },
        ],
      },
    ],
    fairTest: {
      investigationTitle: {
        en: 'The Great Ramp Friction Fair Test',
        id: 'Uji Adil Gaya Gesek di Bidang Miring',
      },
      question: {
        en: 'How does the surface material on a ramp affect how far a toy car rolls?',
        id: 'Bagaimana jenis permukaan bidang miring memengaruhi seberapa jauh mobil mainan meluncur?',
      },
      changeVar: {
        en: 'Type of surface covering the ramp (smooth plastic, cardboard, towel, sandpaper)',
        id: 'Jenis bahan permukaan papan (plastik licin, kardus, handuk, amplas)',
      },
      measureVar: {
        en: 'Distance the toy car travels from the bottom of the ramp (in centimeters)',
        id: 'Jarak tempuh mobil mainan dari ujung bawah papan (dalam sentimeter)',
      },
      keepSameVars: [
        { en: 'The exact same toy car', id: 'Mobil mainan yang persis sama' },
        { en: 'The exact same ramp height & slope angle', id: 'Tinggi dan kemiringan papan yang sama' },
        { en: 'Release gently without pushing from the same starting line', id: 'Dilepas tanpa didorong dari garis start yang sama' },
      ],
      predictionPrompt: {
        en: 'I predict the toy car will roll farthest on smooth plastic because it creates the least friction.',
        id: 'Aku memprediksi mobil akan meluncur paling jauh di plastik licin karena gaya geseknya paling kecil.',
      },
      conclusion: {
        en: 'Rougher surfaces produce greater friction opposing motion, so the car slows down sooner and rolls a shorter distance!',
        id: 'Permukaan lebih kasar menghasilkan gaya gesek lebih besar yang melawan gerak, sehingga mobil lebih cepat berhenti dan jaraknya lebih pendek!',
      },
    },
    vocab: [
      {
        termEn: 'Force',
        termId: 'Gaya',
        pronunciation: '/fɔːrs/',
        definition: { en: 'A push or pull that can change an object’s speed, direction, or shape.', id: 'Tarikan atau dorongan yang dapat mengubah kecepatan, arah, atau bentuk benda.' },
        example: { en: 'Kicking a football applies a push force.', id: 'Menendang bola memberikan gaya dorong.' },
        emoji: '💪',
      },
      {
        termEn: 'Friction',
        termId: 'Gaya Gesek',
        pronunciation: '/ˈfrɪk.ʃən/',
        definition: { en: 'A contact force between two surfaces that opposes movement.', id: 'Gaya sentuh antara dua permukaan yang melawan arah gerak.' },
        example: { en: 'Friction between tires and asphalt stops a bike safely.', id: 'Gaya gesek antara ban dan aspal menghentikan sepeda dengan aman.' },
        emoji: '🛞',
      },
      {
        termEn: 'Gravity',
        termId: 'Gaya Gravitasi',
        pronunciation: '/ˈɡræv.ə.ti/',
        definition: { en: 'An invisible pulling force that attracts objects with mass toward each other.', id: 'Gaya tarik tak terlihat yang menarik benda bermassa menuju pusat Bumi atau benda lain.' },
        example: { en: 'Gravity pulls rain drops down to Earth.', id: 'Gravitasi menarik tetesan air hujan jatuh ke Bumi.' },
        emoji: '🍎',
      },
      {
        termEn: 'Newton (N)',
        termId: 'Newton (N)',
        pronunciation: '/ˈnjuː.tən/',
        definition: { en: 'The standard scientific unit used to measure force and weight.', id: 'Satuan ilmiah standar untuk mengukur besar gaya dan berat.' },
        example: { en: 'A small apple has a weight of about 1 Newton.', id: 'Satu buah apel kecil memiliki berat sekitar 1 Newton.' },
        emoji: '⚖️',
      },
      {
        termEn: 'Mass',
        termId: 'Massa',
        pronunciation: '/mæs/',
        definition: { en: 'The amount of matter inside an object, measured in grams (g) or kilograms (kg).', id: 'Jumlah materi di dalam suatu benda, diukur dalam gram (g) atau kilogram (kg).' },
        example: { en: 'Your mass stays the same on Earth and on Mars.', id: 'Massamu tetap sama baik di Bumi maupun di Mars.' },
        emoji: '📦',
      },
      {
        termEn: 'Air Resistance',
        termId: 'Hambatan Udara',
        pronunciation: '/eər rɪˈzɪs.təns/',
        definition: { en: 'A type of friction caused by air particles pushing against a moving object.', id: 'Jenis gesekan akibat partikel udara mendorong benda yang bergerak di udara.' },
        example: { en: 'Parachutes increase air resistance for a soft landing.', id: 'Parasut memperbesar hambatan udara agar pendaratan lembut.' },
        emoji: '🪂',
      },
      {
        termEn: 'Upthrust',
        termId: 'Gaya Apung',
        pronunciation: '/ˈʌp.θrʌst/',
        definition: { en: 'The upward pushing force exerted by water or another fluid on an object.', id: 'Gaya dorong ke atas yang diberikan air atau zat cair pada suatu benda.' },
        example: { en: 'A wooden boat floats when upthrust balances its weight.', id: 'Perahu kayu mengapung saat gaya apung menyeimbangkan beratnya.' },
        emoji: '⛵',
      },
      {
        termEn: 'Streamlined',
        termId: 'Bentuk Ramping',
        pronunciation: '/ˈstriːm.laɪnd/',
        definition: { en: 'A smooth, pointed shape designed to reduce air or water resistance.', id: 'Bentuk halus dan meruncing yang dirancang untuk memperkecil hambatan udara atau air.' },
        example: { en: 'Dolphins have streamlined bodies to swim fast.', id: 'Lumba-lumba bertubuh ramping agar berenang cepat.' },
        emoji: '🐬',
      },
    ],
    quiz: [
      {
        id: 'q-f-1',
        chapterId: 'forces-motion',
        type: 'concept',
        difficulty: 'Explorer',
        question: {
          en: 'Which scientific instrument and unit are used to measure force?',
          id: 'Alat ukur dan satuan ilmiah manakah yang digunakan untuk mengukur gaya?',
        },
        options: [
          { en: 'Thermometer and Degrees (°C)', id: 'Termometer dan Derajat (°C)' },
          { en: 'Forcemeter (Spring balance) and Newtons (N)', id: 'Neraca pegas (Dinamometer) dan Newton (N)' },
          { en: 'Ruler and Kilograms (kg)', id: 'Penggaris dan Kilogram (kg)' },
          { en: 'Stopwatch and Liters (L)', id: 'Stopwatch dan Liter (L)' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'A forcemeter (neraca pegas / dinamometer) measures force in Newtons (N), named after Sir Isaac Newton!',
          id: 'Neraca pegas (dinamometer) mengukur besar gaya dalam satuan Newton (N), diambil dari nama Sir Isaac Newton!',
        },
      },
      {
        id: 'q-f-2',
        chapterId: 'forces-motion',
        type: 'application',
        difficulty: 'Explorer',
        question: {
          en: 'Why does a football eventually stop rolling across a grassy field?',
          id: 'Mengapa bola sepak yang ditendang di lapangan rumput akhirnya berhenti menggelinding?',
        },
        options: [
          { en: 'Because gravity suddenly turns off.', id: 'Karena gravitasi tiba-tiba mati.' },
          { en: 'Because friction between the ball and grass opposes its motion.', id: 'Karena gaya gesek antara bola dan rumput melawan arah geraknya.' },
          { en: 'Because the ball loses its mass.', id: 'Karena massa bola menghilang.' },
          { en: 'Because upthrust pushes it backward.', id: 'Karena gaya apung mendorongnya mundur.' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Grass creates friction opposite to the rolling direction, slowing the ball until it stops.',
          id: 'Rumput menimbulkan gaya gesek yang berlawanan dengan arah gerak bola sehingga bola melambat lalu berhenti.',
        },
      },
      {
        id: 'q-f-3',
        chapterId: 'forces-motion',
        type: 'concept',
        difficulty: 'Scientist',
        question: {
          en: 'A book rests motionless on a flat desk. Which statement about forces on the book is TRUE?',
          id: 'Sebuah buku diam di atas meja datar. Pernyataan manakah tentang gaya pada buku yang BENAR?',
        },
        options: [
          { en: 'There are zero forces acting on the book.', id: 'Tidak ada gaya sama sekali pada buku.' },
          { en: 'Gravity pulls down and the desk pushes up equally (Balanced forces).', id: 'Gravitasi menarik ke bawah dan meja menahan ke atas sama besar (Gaya seimbang).' },
          { en: 'Gravity is stronger than the desk’s upward push.', id: 'Gravitasi lebih besar daripada dorongan ke atas meja.' },
          { en: 'Only friction is acting upward.', id: 'Hanya gaya gesek yang bekerja ke atas.' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Even stationary objects have balanced forces! Earth’s downward gravity equals the desk’s upward normal support force.',
          id: 'Benda diam tetap mengalami gaya seimbang! Gravitasi Bumi ke bawah sama besar dengan gaya dorong ke atas dari meja.',
        },
      },
      {
        id: 'q-f-4',
        chapterId: 'forces-motion',
        type: 'cambridge-enquiry',
        difficulty: 'Scientist',
        question: {
          en: 'Alya tests 3 paper parachutes (Small, Medium, Large) by dropping them from 2 meters. To make it a FAIR TEST, what MUST she keep the same?',
          id: 'Alya menguji 3 parasut kertas (Kecil, Sedang, Besar) dari ketinggian 2 meter. Agar menjadi UJI ADIL (Fair Test), apa yang HARUS dibuat sama?',
        },
        options: [
          { en: 'The size of the parachute canopy.', id: 'Ukuran kain/kertas parasut.' },
          { en: 'The drop height and weight of the clay figure attached.', id: 'Tinggi jatuh dan berat plastisin beban yang digantung.' },
          { en: 'The time it takes to land.', id: 'Waktu yang dibutuhkan untuk mendarat.' },
          { en: 'Only the color of the string.', id: 'Hanya warna talinya.' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'In a Fair Test, only change ONE variable (canopy size), measure fall time, and keep drop height and attached weight identical!',
          id: 'Dalam Fair Test, ubah SATU variabel saja (ukuran parasut), ukur waktu jatuh, dan jaga ketinggian jatuh serta beban tetap sama!',
        },
      },
      {
        id: 'q-f-5',
        chapterId: 'forces-motion',
        type: 'concept',
        difficulty: 'Scientist',
        question: {
          en: 'Budi has a mass of 36 kg on Earth. What happens to his MASS and WEIGHT if he stands on the Moon?',
          id: 'Budi memiliki massa 36 kg di Bumi. Apa yang terjadi pada MASSA dan BERAT Budi jika ia berdiri di Bulan?',
        },
        options: [
          { en: 'Mass stays 36 kg, Weight becomes much smaller.', id: 'Massa tetap 36 kg, Berat menjadi jauh lebih kecil.' },
          { en: 'Mass becomes 6 kg, Weight stays the same.', id: 'Massa menjadi 6 kg, Berat tetap sama.' },
          { en: 'Both Mass and Weight increase.', id: 'Massa dan Berat sama-sama bertambah.' },
          { en: 'Mass becomes 0 kg because there is no air.', id: 'Massa menjadi 0 kg karena tidak ada udara.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Mass never changes across planets (36 kg), whereas Weight depends on gravity — Moon gravity is ~1/6 of Earth’s!',
          id: 'Massa tidak pernah berubah di planet mana pun (36 kg), sedangkan Berat bergantung pada gravitasi — gravitasi Bulan ~1/6 Bumi!',
        },
      },
      {
        id: 'q-f-6',
        chapterId: 'forces-motion',
        type: 'application',
        difficulty: 'Explorer',
        question: {
          en: 'Why do Olympic swimmers wear smooth swim caps and dive in a sleek pointed posture?',
          id: 'Mengapa perenang olimpiade memakai topi renang licin dan meluncur dengan posisi tubuh ramping?',
        },
        options: [
          { en: 'To increase gravity in the pool.', id: 'Untuk memperbesar gravitasi di kolam.' },
          { en: 'To become streamlined and reduce water resistance.', id: 'Agar berbentuk ramping dan memperkecil hambatan air.' },
          { en: 'To create more friction with water.', id: 'Untuk memperbesar gaya gesek dengan air.' },
          { en: 'To increase air pressure underwater.', id: 'Untuk menambah tekanan udara di dalam air.' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'A streamlined body cuts smoothly through water, reducing water resistance so swimmers move faster!',
          id: 'Tubuh yang ramping membelah air dengan mulus sehingga memperkecil hambatan air dan perenang melaju lebih cepat!',
        },
      },
      {
        id: 'q-f-7',
        chapterId: 'forces-motion',
        type: 'application',
        difficulty: 'Master',
        question: {
          en: 'A wooden block floats in a bucket of water. What makes it float?',
          id: 'Sebuah balok kayu mengapung di ember berisi air. Apa yang membuatnya mengapung?',
        },
        options: [
          { en: 'The upward upthrust from water balances the downward weight of the block.', id: 'Gaya apung ke atas dari air menyeimbangkan berat balok ke bawah.' },
          { en: 'Water removes gravity from wood.', id: 'Air menghilangkan gravitasi pada kayu.' },
          { en: 'Air resistance lifts the wood upward.', id: 'Hambatan udara mengangkat kayu ke atas.' },
          { en: 'Magnetic force pulls wood to the surface.', id: 'Gaya magnet menarik kayu ke permukaan.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Objects float when the upward upthrust force equals their downward gravitational weight!',
          id: 'Benda mengapung saat gaya apung ke atas sama besar dengan gaya berat gravitasi ke bawah!',
        },
      },
      {
        id: 'q-f-8',
        chapterId: 'forces-motion',
        type: 'cambridge-enquiry',
        difficulty: 'Master',
        question: {
          en: 'In a force diagram of a cyclist pedaling faster to the right, how should the arrows look?',
          id: 'Pada diagram gaya seorang pesepeda yang makin cepat ke kanan, bagaimana seharusnya gambar panahnya?',
        },
        options: [
          { en: 'Forward push arrow LONGER than backward friction/air-resistance arrow.', id: 'Panah dorongan ke depan LEBIH PANJANG dari panah gesekan/hambatan udara ke belakang.' },
          { en: 'Both forward and backward arrows the exact same length.', id: 'Panah ke depan dan ke belakang persis sama panjang.' },
          { en: 'Backward friction arrow LONGER than forward push arrow.', id: 'Panah gesekan ke belakang LEBIH PANJANG dari panah ke depan.' },
          { en: 'Only a downward arrow is drawn.', id: 'Hanya panah ke bawah yang digambar.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'To speed up (accelerate), the forward force must be stronger (longer arrow) than opposing resistance forces!',
          id: 'Agar makin cepat (dipercepat), gaya dorong ke depan harus lebih kuat (panah lebih panjang) dibanding gaya hambat ke belakang!',
        },
      },
    ],
    trueFalse: [
      {
        id: 'tf-f-1',
        statement: { en: 'Friction always pushes in the SAME direction as an object is moving.', id: 'Gaya gesek selalu mendorong ke arah yang SAMA dengan arah gerak benda.' },
        isTrue: false,
        explanation: { en: 'FALSE! Friction ALWAYS opposes motion — it pushes in the OPPOSITE direction to slow objects down.', id: 'SALAH! Gaya gesek SELALU melawan arah gerak — mendorong ke arah BERLAWANAN untuk memperlambat benda.' },
      },
      {
        id: 'tf-f-2',
        statement: { en: 'A smooth icy road creates less friction than a rough gravel road.', id: 'Jalan ber-es yang licin menghasilkan gaya gesek lebih kecil daripada jalan berkerikil kasar.' },
        isTrue: true,
        explanation: { en: 'TRUE! Smooth surfaces have tiny bumps compared to rough gravel, producing much lower friction.', id: 'BENAR! Permukaan licin memiliki tonjolan mikro jauh lebih kecil daripada kerikil kasar sehingga gesekannya rendah.' },
      },
      {
        id: 'tf-f-3',
        statement: { en: 'Mass and Weight mean the exact same thing in physics.', id: 'Massa dan Berat memiliki arti yang persis sama dalam fisika.' },
        isTrue: false,
        explanation: { en: 'FALSE! Mass is the amount of matter (kg) and stays constant; Weight is gravity’s pull (Newtons) and changes on different planets.', id: 'SALAH! Massa adalah jumlah materi (kg) dan selalu tetap; Berat adalah tarikan gravitasi (Newton) dan berubah di planet lain.' },
      },
      {
        id: 'tf-f-4',
        statement: { en: 'A wider parachute falls slower because it catches more air resistance.', id: 'Parasut yang lebih lebar jatuh lebih lambat karena menangkap hambatan udara lebih besar.' },
        isTrue: true,
        explanation: { en: 'TRUE! Larger surface area pushes against more air particles, creating stronger upward air resistance.', id: 'BENAR! Luas permukaan lebih besar mendorong lebih banyak partikel udara sehingga hambatan udara ke atas lebih besar.' },
      },
      {
        id: 'tf-f-5',
        statement: { en: 'Gravity is a contact force — Earth must touch an airplane to pull it.', id: 'Gravitasi adalah gaya sentuh — Bumi harus menyentuh pesawat agar bisa menariknya.' },
        isTrue: false,
        explanation: { en: 'FALSE! Gravity is a NON-CONTACT force — it works across empty space without touching!', id: 'SALAH! Gravitasi adalah gaya TAK SENTUH — bekerja menembus ruang hampa tanpa perlu bersentuhan!' },
      },
      {
        id: 'tf-f-6',
        statement: { en: 'Putting oil on a squeaky bicycle chain reduces friction.', id: 'Memberi oli pada rantai sepeda yang berdecit dapat mengurangi gaya gesek.' },
        isTrue: true,
        explanation: { en: 'TRUE! Lubricants like oil make metal surfaces smoother so they rub with less friction and heat.', id: 'BENAR! Pelumas seperti oli membuat permukaan logam lebih licin sehingga gesekan dan panas berkurang.' },
      },
    ],
    matchPairs: [
      { id: 'm-f-1', left: { en: 'Gravity (Gravitasi)', id: 'Gravitasi (Gravity)' }, right: { en: 'Pulls apples & rain toward Earth’s center', id: 'Menarik apel & hujan menuju pusat Bumi' } },
      { id: 'm-f-2', left: { en: 'Friction (Gaya Gesek)', id: 'Gaya Gesek (Friction)' }, right: { en: 'Helps bicycle brakes stop wheels', id: 'Membantu rem sepeda menghentikan roda' } },
      { id: 'm-f-3', left: { en: 'Air Resistance (Hambatan Udara)', id: 'Hambatan Udara' }, right: { en: 'Slows down an open parachute', id: 'Memperlambat parasut yang terbuka' } },
      { id: 'm-f-4', left: { en: 'Upthrust (Gaya Apung)', id: 'Gaya Apung (Upthrust)' }, right: { en: 'Pushes boats upward in water', id: 'Mendorong kapal ke atas di dalam air' } },
      { id: 'm-f-5', left: { en: 'Spring Force (Gaya Pegas)', id: 'Gaya Pegas (Spring Force)' }, right: { en: 'Stretches a bowstring or trampoline', id: 'Meregangkan tali busur atau trampolin' } },
      { id: 'm-f-6', left: { en: 'Forcemeter (Neraca Pegas)', id: 'Neraca Pegas (Forcemeter)' }, right: { en: 'Measures force in Newtons (N)', id: 'Mengukur gaya dalam satuan Newton (N)' } },
    ],
  },
  {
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
      en: 'Trace straight light rays, play with shadows, bounce mirrors, bend pencils in water, and split rainbows!',
      id: 'Lacak sinar cahaya lurus, bermain bayangan, pantulkan cermin, bengkokkan pensil di air, dan uraikan pelangi!',
    },
    gradeTag: {
      en: 'Grade 5 • Cambridge Stage 5 Physics',
      id: 'Kelas 5 SD • IPAS Fisika (Fase C)',
    },
    merdekaRef: {
      en: 'Kurikulum Merdeka IPAS Kelas 5 Bab 1: Seeing Because of Light',
      id: 'Kurikulum Merdeka IPAS Kelas 5 Bab 1: Melihat karena Cahaya',
    },
    cambridgeRef: {
      en: 'Cambridge Primary Physics: Straight Rays, Shadows, Reflection, Refraction & Dispersion',
      id: 'Cambridge Primary Physics: Sinar Lurus, Bayangan, Pemantulan, Pembiasan & Penguraian',
    },
    image: '/images/ch2-light.jpg',
    themeColor: '#E5A910',
    accentBg: 'from-[#F9D649] to-[#E59819]',
    badgeBg: 'bg-[#FFF8D6] text-[#9A6500] border-[#E5A910]',
    emoji: '🌈',
    learningGoals: [
      {
        en: 'Explain how light travels in straight lines and how eyes see non-luminous objects by reflected light.',
        id: 'Menjelaskan bahwa cahaya merambat lurus dan mata melihat benda gelap lewat cahaya yang dipantulkan.',
      },
      {
        en: 'Classify transparent, translucent, and opaque materials and explain how shadows form and change size.',
        id: 'Mengelompokkan benda bening (transparan), buram (translusen), dan gelap (opak) serta perubahan ukuran bayangan.',
      },
      {
        en: 'Demonstrate reflection on plane/curved mirrors and refraction when light changes medium.',
        id: 'Mendemonstrasikan pemantulan pada cermin datar/lengkung dan pembiasan cahaya antar medium.',
      },
      {
        en: 'Explain how white light disperses through a prism or raindrops into the rainbow spectrum (ROYGBIV).',
        id: 'Menjelaskan penguraian cahaya putih oleh prisma atau tetes hujan menjadi spektrum warna pelangi (MeJiKuHiBiNiU).',
      },
    ],
    concepts: [
      {
        id: 'l-1',
        title: {
          en: 'Light Travels in Straight Lines & How We See',
          id: 'Cahaya Merambat Lurus & Cara Mata Melihat',
        },
        badge: { en: 'Core Concept 1', id: 'Konsep Inti 1' },
        body: {
          en: 'Light sources (like the Sun, flashlights, and fireflies) make their own light. Light zooms outward in STRAIGHT LINES called rays — it cannot bend around corners! We see non-luminous objects (like books or the Moon) because light hits them and bounces straight into our eyes (through the pupil onto the retina)!',
          id: 'Sumber cahaya (seperti Matahari, senter, dan kunang-kunang) memancarkan cahayanya sendiri. Cahaya melaju dalam GARIS LURUS — tidak bisa berbelok mengitari sudut! Kita melihat benda yang tidak bercahaya (seperti buku atau Bulan) karena cahaya mengenai benda itu lalu dipantulkan masuk ke mata kita (melalui pupil menuju retina)!',
        },
        realWorldExample: {
          en: 'The Moon is NOT a light source! It shines at night only because sunlight bounces off the Moon’s surface straight into our eyes.',
          id: 'Bulan BUKAN sumber cahaya! Bulan bersinar di malam hari hanya karena cahaya Matahari dipantulkan dari permukaan Bulan ke mata kita.',
        },
        funFact: {
          en: 'Light is the fastest thing in the universe: 300,000 kilometers per second! Sunlight takes just 8 minutes to reach Earth!',
          id: 'Cahaya adalah hal tercepat di alam semesta: 300.000 kilometer per detik! Cahaya Matahari hanya butuh 8 menit sampai ke Bumi!',
        },
        quickCheck: {
          question: {
            en: 'In a Cambridge ray diagram showing how you see a yellow banana, which way should the arrow point?',
            id: 'Pada diagram sinar Cambridge tentang cara kita melihat pisang kuning, ke arah mana tanda panah harus menunjuk?',
          },
          options: [
            { en: 'From your eyes to the banana.', id: 'Dari matamu menuju pisang.' },
            { en: 'From the lamp → banana → into your eyes.', id: 'Dari lampu → pisang → masuk ke matamu.' },
            { en: 'From the banana → back to the lamp.', id: 'Dari pisang → kembali ke lampu.' },
          ],
          correctIndex: 1,
          explanation: {
            en: 'Light rays ALWAYS start at a light source, bounce off the object, and travel into our eyes!',
            id: 'Sinar cahaya SELALU dimulai dari sumber cahaya, memantul dari benda, lalu masuk ke mata kita!',
          },
        },
      },
      {
        id: 'l-2',
        title: {
          en: 'Transparent, Translucent, Opaque & Shadows',
          id: 'Benda Bening, Buram, Gelap & Bayangan',
        },
        badge: { en: 'Core Concept 2', id: 'Konsep Inti 2' },
        body: {
          en: 'TRANSPARENT materials (clear glass, clean water) let almost all light pass through. TRANSLUCENT materials (frosted glass, tracing paper) let some light scatter through dimly. OPAQUE materials (wood, cardboard, your hand) block ALL light, creating a dark SHADOW behind them! Moving an opaque object CLOSER to a flashlight makes its shadow BIGGER!',
          id: 'Benda TRANSPARAN / BENING (kaca bening, air jernih) meneruskan hampir semua cahaya. Benda TRANSLUSEN / BURAM (kaca es, kertas kalkir) meneruskan sebagian cahaya secara samar. Benda OPAK / GELAP (kayu, kardus, tanganmu) menghalangi SEMUA cahaya sehingga membentuk BAYANGAN gelap! Mendekatkan benda ke senter membuat bayangan makin BESAR!',
        },
        realWorldExample: {
          en: 'Wayang Kulit (Indonesian shadow puppetry) uses opaque leather puppets placed in front of a glowing lamp to cast sharp dramatic shadows on a screen!',
          id: 'Pertunjukan Wayang Kulit menggunakan wayang kulit yang gelap (opak) di depan lampu blencong untuk membentuk bayangan tajam di layar kelir!',
        },
        funFact: {
          en: 'Your outdoor shadow is LONGEST in early morning and late afternoon when the Sun is low, and SHORTEST at midday!',
          id: 'Bayanganmu di luar ruangan PALING PANJANG saat pagi dan sore hari ketika Matahari rendah, dan PALING PENDEK saat tengah hari!',
        },
      },
      {
        id: 'l-3',
        title: {
          en: 'Reflection & Mirrors (Law of Reflection)',
          id: 'Pemantulan & Cermin (Hukum Pemantulan)',
        },
        badge: { en: 'Cambridge Spotlight', id: 'Fokus Cambridge' },
        body: {
          en: 'Smooth, shiny surfaces like mirrors reflect light neatly in one direction (regular reflection). The Law of Reflection states: the angle of the incoming ray ALWAYS equals the angle of the reflected ray! Plane mirrors show same-size upright images; convex mirrors (cermin cembung) give a wide view for road safety; concave mirrors (cermin cekung) magnify up close!',
          id: 'Permukaan halus dan mengilap seperti cermin memantulkan cahaya secara teratur. Hukum Pemantulan menyatakan: sudut sinar datang SELALU sama dengan sudut sinar pantul! Cermin datar membentuk bayangan sama besar; cermin cembung (spion/tikungan) memperluas sudut pandang; cermin cekung (lampu senter/dokter gigi) memperbesar bayangan dekat!',
        },
        realWorldExample: {
          en: 'Submarine periscopes use TWO mirrors tilted at 45° so sailors underwater can bounce light downward and peek above the waves!',
          id: 'Periskop kapal selam memakai DUA cermin miring 45° agar pelaut di bawah air bisa memantulkan cahaya dan mengintip permukaan laut!',
        },
        funFact: {
          en: 'Ambulances write "ECNALUBMA" backwards on their hood so drivers see "AMBULANCE" properly in their rear-view mirror!',
          id: 'Mobil ambulans menulis "AMBULANCE" secara terbalik di depan agar pengemudi lain membacanya benar di kaca spion!',
        },
      },
      {
        id: 'l-4',
        title: {
          en: 'Refraction & Rainbow Dispersion',
          id: 'Pembiasan & Penguraian Warna Pelangi',
        },
        badge: { en: 'Rainbow Magic', id: 'Keajaiban Pelangi' },
        body: {
          en: 'REFRACTION happens when light crosses between two transparent materials (like air into water or glass) and changes speed, causing the ray to BEND! That is why a pencil in a glass of water looks broken and a swimming pool looks shallower than it really is. DISPERSION happens when white sunlight passes through a glass prism or raindrops, splitting into 7 rainbow colors (ROYGBIV / Me-Ji-Ku-Hi-Bi-Ni-U)!',
          id: 'PEMBIASAN (Refraksi) terjadi saat cahaya berpindah antar dua medium bening (misal udara ke air atau kaca) sehingga kecepatannya berubah dan sinarnya MEMBELOK! Itulah mengapa pensil di gelas air tampak patah dan kolam renang terlihat lebih dangkal. PENGURAIAN (Dispersi) terjadi saat cahaya putih melewati prisma atau tetes hujan dan terurai menjadi 7 warna pelangi (Me-Ji-Ku-Hi-Bi-Ni-U)!',
        },
        realWorldExample: {
          en: 'Rainbows appear after rain when millions of tiny water droplets act like miniature prisms bending and splitting sunlight!',
          id: 'Pelangi muncul setelah hujan ketika jutaan tetes air kecil berperan seperti prisma mini yang membiaskan dan menguraikan cahaya Matahari!',
        },
        funFact: {
          en: 'White sunlight is actually a super-mix of Red, Orange, Yellow, Green, Blue, Indigo, and Violet light blended together!',
          id: 'Cahaya Matahari yang tampak putih sebenarnya adalah gabungan warna Merah, Jingga, Kuning, Hijau, Biru, Nila, dan Ungu!',
        },
        quickCheck: {
          question: {
            en: 'Why does a straw sitting inside a glass of iced tea look bent at the water line?',
            id: 'Mengapa sedotan di dalam segelas es teh tampak patah atau bengkok di permukaan air?',
          },
          options: [
            { en: 'Because of Refraction — light slows down and bends moving between water and air.', id: 'Karena Pembiasan — cahaya berubah kecepatan dan membelok antara air dan udara.' },
            { en: 'Because water physically melts the plastic straw.', id: 'Karena air melunakkan plastik sedotan.' },
            { en: 'Because of opaque shadows.', id: 'Karena bayangan benda gelap.' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Refraction bends the light rays traveling from the underwater part of the straw into air, tricking our brain!',
            id: 'Pembiasan membelokkan sinar cahaya dari bagian sedotan di dalam air saat keluar ke udara sehingga tampak patah!',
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
        en: 'Shadow Size vs. Torch Distance Fair Test',
        id: 'Uji Adil Ukuran Bayangan vs. Jarak Senter',
      },
      question: {
        en: 'How does changing the distance between a puppet and a flashlight affect the height of its shadow?',
        id: 'Bagaimana perubahan jarak antara wayang dan senter memengaruhi tinggi bayangannya?',
      },
      changeVar: {
        en: 'Distance between the torch and the puppet (10 cm, 20 cm, 30 cm, 40 cm)',
        id: 'Jarak antara senter dan wayang (10 cm, 20 cm, 30 cm, 40 cm)',
      },
      measureVar: {
        en: 'Height of the shadow cast on the white wall (in centimeters)',
        id: 'Tinggi bayangan yang terbentuk di dinding putih (dalam sentimeter)',
      },
      keepSameVars: [
        { en: 'The exact same puppet and flashlight', id: 'Wayang dan senter yang sama' },
        { en: 'Distance between the flashlight and the wall screen', id: 'Jarak total dari senter ke dinding layar' },
        { en: 'Keep room darkness constant during all trials', id: 'Tingkat kegelapan ruangan tetap sama' },
      ],
      predictionPrompt: {
        en: 'I predict the shadow gets taller when the puppet is moved closer to the flashlight.',
        id: 'Aku memprediksi bayangan makin tinggi saat wayang didekatkan ke senter.',
      },
      conclusion: {
        en: 'Moving an opaque object closer to the light source blocks a wider cone of straight rays, casting a LARGER shadow!',
        id: 'Mendekatkan benda gelap ke sumber cahaya menghalangi lebih banyak sudut sinar lurus sehingga bayangan menjadi LEBIH BESAR!',
      },
    },
    vocab: [
      { termEn: 'Light Source', termId: 'Sumber Cahaya', pronunciation: '/laɪt sɔːrs/', definition: { en: 'An object that produces and emits its own light.', id: 'Benda yang menghasilkan dan memancarkan cahayanya sendiri.' }, example: { en: 'The Sun and a lit candle are light sources.', id: 'Matahari dan lilin menyala adalah sumber cahaya.' }, emoji: '☀️' },
      { termEn: 'Transparent', termId: 'Bening / Transparan', pronunciation: '/trænsˈpær.ənt/', definition: { en: 'Allows almost all light to pass clearly through it.', id: 'Meneruskan hampir seluruh cahaya dengan jelas.' }, example: { en: 'Window glass is transparent.', id: 'Kaca jendela bersifat transparan.' }, emoji: '🪟' },
      { termEn: 'Translucent', termId: 'Buram / Translusen', pronunciation: '/trænsˈluː.sənt/', definition: { en: 'Allows only some light through, scattering it so images look blurry.', id: 'Hanya meneruskan sebagian cahaya sehingga benda di baliknya tampak buram.' }, example: { en: 'Frosted bathroom glass is translucent.', id: 'Kaca es kamar mandi bersifat translusen.' }, emoji: '🌫️' },
      { termEn: 'Opaque', termId: 'Gelap / Opak', pronunciation: '/əʊˈpeɪk/', definition: { en: 'Blocks all light from passing through and forms dark shadows.', id: 'Menghalangi seluruh cahaya dan membentuk bayangan gelap.' }, example: { en: 'A wooden door is opaque.', id: 'Pintu kayu bersifat opak.' }, emoji: '🚪' },
      { termEn: 'Reflection', termId: 'Pemantulan', pronunciation: '/rɪˈflek.ʃən/', definition: { en: 'The bouncing of light rays off a surface.', id: 'Pembalikan arah sinar cahaya setelah mengenai suatu permukaan.' }, example: { en: 'Mirrors work by regular reflection.', id: 'Cermin bekerja dengan pemantulan teratur.' }, emoji: '🪞' },
      { termEn: 'Refraction', termId: 'Pembiasan', pronunciation: '/rɪˈfræk.ʃən/', definition: { en: 'The bending of light as it changes speed entering a new medium.', id: 'Pembelokan cahaya saat berpindah melewati dua medium bening berbeda.' }, example: { en: 'Refraction makes a pool look shallower.', id: 'Pembiasan membuat kolam tampak lebih dangkal.' }, emoji: '🥤' },
      { termEn: 'Dispersion', termId: 'Penguraian Cahaya', pronunciation: '/dɪˈspɜː.ʃən/', definition: { en: 'Splitting white light into the 7 colors of the rainbow spectrum.', id: 'Terurainya cahaya putih menjadi 7 warna pelangi.' }, example: { en: 'A prism causes light dispersion.', id: 'Prisma menyebabkan penguraian cahaya.' }, emoji: '🌈' },
      { termEn: 'Periscope', termId: 'Periskop', pronunciation: '/ˈper.ɪ.skəʊp/', definition: { en: 'A tube with two angled mirrors used to see over obstacles.', id: 'Alat bertabung dengan dua cermin miring untuk melihat melewati penghalang.' }, example: { en: 'Submarines use periscopes to see above water.', id: 'Kapal selam memakai periskop untuk mengintip permukaan laut.' }, emoji: '🔭' },
    ],
    quiz: [
      {
        id: 'q-l-1', chapterId: 'light-shadows', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Which of the following is NOT a natural light source?', id: 'Manakah di bawah ini yang BUKAN merupakan sumber cahaya alami?' },
        options: [
          { en: 'The Sun', id: 'Matahari' },
          { en: 'The Moon', id: 'Bulan' },
          { en: 'Fireflies', id: 'Kunang-kunang' },
          { en: 'Lightning', id: 'Petir' },
        ],
        correctIndex: 1,
        explanation: { en: 'The Moon does not make its own light — it merely reflects sunlight!', id: 'Bulan tidak menghasilkan cahaya sendiri — Bulan hanya memantulkan cahaya Matahari!' },
      },
      {
        id: 'q-l-2', chapterId: 'light-shadows', type: 'application', difficulty: 'Explorer',
        question: { en: 'Which material creates the DARKEST, sharpest shadow when placed in front of a torch?', id: 'Bahan manakah yang membentuk bayangan PALING GELAP dan tajam di depan senter?' },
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
        id: 'q-l-3', chapterId: 'light-shadows', type: 'cambridge-enquiry', difficulty: 'Scientist',
        question: { en: 'Dina moves her hand closer to a flashlight while shining it on a wall. What happens to the shadow of her hand?', id: 'Dina mendekatkan tangannya ke senter yang diarahkan ke dinding. Apa yang terjadi pada bayangan tangannya?' },
        options: [
          { en: 'The shadow gets BIGGER.', id: 'Bayangan menjadi LEBIH BESAR.' },
          { en: 'The shadow gets SMALLER.', id: 'Bayangan menjadi LEBIH KECIL.' },
          { en: 'The shadow disappears completely.', id: 'Bayangan hilang sama sekali.' },
          { en: 'The shadow turns rainbow-colored.', id: 'Bayangan berubah warna pelangi.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Closer to the light source = blocks a wider spread of light rays = bigger shadow!', id: 'Semakin dekat ke sumber cahaya = menghalangi lebih banyak sudut sinar = bayangan makin besar!' },
      },
      {
        id: 'q-l-4', chapterId: 'light-shadows', type: 'concept', difficulty: 'Scientist',
        question: { en: 'A light ray hits a flat mirror at an angle of 35° from the normal line. At what angle does it reflect?', id: 'Sinar cahaya mengenai cermin datar dengan sudut datang 35° dari garis normal. Berapa sudut pantulnya?' },
        options: [
          { en: '70°', id: '70°' },
          { en: '35°', id: '35°' },
          { en: '90°', id: '90°' },
          { en: '15°', id: '15°' },
        ],
        correctIndex: 1,
        explanation: { en: 'By the Law of Reflection, Angle of Incidence ALWAYS equals Angle of Reflection (35° = 35°)!', id: 'Sesuai Hukum Pemantulan, sudut datang SELALU sama dengan sudut pantul (35° = 35°)!' },
      },
      {
        id: 'q-l-5', chapterId: 'light-shadows', type: 'application', difficulty: 'Explorer',
        question: { en: 'What type of mirror is placed at sharp street corners and side mirrors of cars so drivers see a wide area?', id: 'Cermin jenis apa yang dipasang di tikungan jalan dan spion mobil agar pengemudi melihat area lebih luas?' },
        options: [
          { en: 'Convex mirror (Cermin cembung)', id: 'Cermin cembung (Convex mirror)' },
          { en: 'Concave mirror (Cermin cekung)', id: 'Cermin cekung (Concave mirror)' },
          { en: 'Opaque cardboard', id: 'Kardus gelap' },
          { en: 'Glass prism', id: 'Prisma kaca' },
        ],
        correctIndex: 0,
        explanation: { en: 'Convex mirrors curve outward, producing smaller upright images with a wide field of view!', id: 'Cermin cembung melengkung keluar, menghasilkan bayangan tegak diperkecil dengan bidang pandang luas!' },
      },
      {
        id: 'q-l-6', chapterId: 'light-shadows', type: 'application', difficulty: 'Scientist',
        question: { en: 'Fish underwater often appear closer to the surface than they really are. Which property of light causes this?', id: 'Ikan di dalam air sering tampak lebih dekat ke permukaan daripada posisi aslinya. Sifat cahaya manakah penyebabnya?' },
        options: [
          { en: 'Refraction (Pembiasan)', id: 'Pembiasan (Refraction)' },
          { en: 'Absorption (Penyerapan)', id: 'Penyerapan (Absorption)' },
          { en: 'Vibration (Getaran)', id: 'Getaran (Vibration)' },
          { en: 'Magnetism (Kemagnetan)', id: 'Kemagnetan (Magnetism)' },
        ],
        correctIndex: 0,
        explanation: { en: 'Refraction bends light rays exiting water into air, making underwater fish look shallower!', id: 'Pembiasan membelokkan sinar cahaya yang keluar dari air ke udara sehingga ikan tampak lebih dangkal!' },
      },
      {
        id: 'q-l-7', chapterId: 'light-shadows', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Which sequence shows the 7 colors of the rainbow spectrum in order?', id: 'Urutan manakah yang menunjukkan 7 warna spektrum pelangi secara tepat?' },
        options: [
          { en: 'Red, Orange, Yellow, Green, Blue, Indigo, Violet', id: 'Merah, Jingga, Kuning, Hijau, Biru, Nila, Ungu' },
          { en: 'Black, White, Red, Blue, Pink, Brown, Grey', id: 'Hitam, Putih, Merah, Biru, Pink, Cokelat, Abu-abu' },
          { en: 'Green, Red, Violet, Yellow, Orange, Blue, Indigo', id: 'Hijau, Merah, Ungu, Kuning, Jingga, Biru, Nila' },
          { en: 'Yellow, Orange, Red, Violet, Blue, Green, Indigo', id: 'Kuning, Jingga, Merah, Ungu, Biru, Hijau, Nila' },
        ],
        correctIndex: 0,
        explanation: { en: 'Remember ROYGBIV in English or Me-Ji-Ku-Hi-Bi-Ni-U in Indonesian!', id: 'Ingat singkatan Me-Ji-Ku-Hi-Bi-Ni-U dalam bahasa Indonesia atau ROYGBIV dalam bahasa Inggris!' },
      },
      {
        id: 'q-l-8', chapterId: 'light-shadows', type: 'cambridge-enquiry', difficulty: 'Master',
        question: { en: 'Why does a periscope work even when looking over a tall brick wall?', id: 'Mengapa periskop bisa digunakan untuk melihat melewati tembok bata yang tinggi?' },
        options: [
          { en: 'It bends light smoothly around curves like water.', id: 'Periskop melengkungkan cahaya seperti aliran air.' },
          { en: 'Two flat mirrors angled at 45° reflect straight light rays downward to the eye.', id: 'Dua cermin datar miring 45° memantulkan sinar cahaya lurus turun menuju mata.' },
          { en: 'It turns light into sound waves.', id: 'Periskop mengubah cahaya menjadi gelombang bunyi.' },
          { en: 'Bricks are transparent to periscopes.', id: 'Batu bata menjadi bening bagi periskop.' },
        ],
        correctIndex: 1,
        explanation: { en: 'Light still travels in straight lines — two 45° mirrors simply bounce the rays twice at 90° angles!', id: 'Cahaya tetap merambat lurus — dua cermin 45° memantulkan sinarnya dua kali membentuk sudut siku-siku!' },
      },
    ],
    trueFalse: [
      { id: 'tf-l-1', statement: { en: 'Light can curve around a solid wall all by itself without mirrors.', id: 'Cahaya bisa berbelok mengitari tembok tebal sendiri tanpa cermin.' }, isTrue: false, explanation: { en: 'FALSE! Light always travels in straight lines unless reflected or refracted.', id: 'SALAH! Cahaya selalu merambat lurus kecuali dipantulkan atau dibiaskan.' } },
      { id: 'tf-l-2', statement: { en: 'The pupil of our eye shrinks in bright sunlight to protect the retina.', id: 'Pupil mata kita mengecil di bawah sinar matahari terik untuk melindungi retina.' }, isTrue: true, explanation: { en: 'TRUE! The iris adjusts pupil size automatically — smaller in bright light, wider in dim light.', id: 'BENAR! Iris mengatur ukuran pupil otomatis — mengecil saat terang, melebar saat gelap.' } },
      { id: 'tf-l-3', statement: { en: 'A rainbow forms when sunlight undergoes dispersion inside tiny water droplets.', id: 'Pelangi terbentuk saat cahaya matahari mengalami penguraian (dispersi) pada tetes air hujan.' }, isTrue: true, explanation: { en: 'TRUE! Water droplets refract and split white sunlight into 7 colors.', id: 'BENAR! Tetes air membiaskan dan menguraikan cahaya putih matahari menjadi 7 warna.' } },
      { id: 'tf-l-4', statement: { en: 'Translucent objects like tracing paper block 100% of light.', id: 'Benda translusen seperti kertas kalkir menghalangi 100% cahaya.' }, isTrue: false, explanation: { en: 'FALSE! Translucent objects let SOME light pass dimly; OPAQUE objects block 100%.', id: 'SALAH! Benda translusen masih meneruskan sebagian cahaya secara samar; benda OPAK-lah yang menghalangi 100%.' } },
      { id: 'tf-l-5', statement: { en: 'In a plane mirror, your right hand appears like a left hand (laterally inverted).', id: 'Di cermin datar, tangan kananmu tampak seperti tangan kiri (terbalik kanan-kiri).' }, isTrue: true, explanation: { en: 'TRUE! Plane mirrors produce upright, same-size, laterally inverted images.', id: 'BENAR! Cermin datar menghasilkan bayangan tegak, sama besar, dan tertukar kanan-kiri.' } },
      { id: 'tf-l-6', statement: { en: 'Your shadow at 12:00 noon is much longer than your shadow at 4:30 PM.', id: 'Bayanganmu pada pukul 12 siang jauh lebih panjang daripada pukul 4:30 sore.' }, isTrue: false, explanation: { en: 'FALSE! At noon the Sun is overhead, making shadows SHORTEST; late afternoon creates LONG shadows!', id: 'SALAH! Pukul 12 siang Matahari tepat di atas sehingga bayangan TERPENDEK; sore hari bayangan PANJANG!' } },
    ],
    matchPairs: [
      { id: 'm-l-1', left: { en: 'Transparent (Transparan)', id: 'Transparan (Bening)' }, right: { en: 'Clear aquarium glass', id: 'Kaca akuarium bening' } },
      { id: 'm-l-2', left: { en: 'Translucent (Translusen)', id: 'Translusen (Buram)' }, right: { en: 'Frosted glass or wax paper', id: 'Kaca es atau kertas kalkir' } },
      { id: 'm-l-3', left: { en: 'Opaque (Opak / Gelap)', id: 'Opak (Gelap)' }, right: { en: 'Wayang puppet casting a shadow', id: 'Wayang kulit pembentuk bayangan' } },
      { id: 'm-l-4', left: { en: 'Reflection (Pemantulan)', id: 'Pemantulan (Reflection)' }, right: { en: 'Seeing your face in a mirror', id: 'Melihat wajahmu di cermin' } },
      { id: 'm-l-5', left: { en: 'Refraction (Pembiasan)', id: 'Pembiasan (Refraction)' }, right: { en: 'Pencil looking broken in water', id: 'Pensil tampak patah dalam air' } },
      { id: 'm-l-6', left: { en: 'Dispersion (Dispersi)', id: 'Dispersi (Penguraian)' }, right: { en: 'Prism splitting white light to rainbow', id: 'Prisma mengurai cahaya jadi pelangi' } },
    ],
  },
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
