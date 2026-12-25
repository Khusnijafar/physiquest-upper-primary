import { Chapter } from '../types/curriculum';

export const CHAPTERS_PART_2: Chapter[] = [
  {
    id: 'electricity-circuits',
    number: 10,
    grade: 6,
    strand: 'physics',
    slug: 'electricity-circuits',
    title: {
      en: 'Electricity & Circuits',
      id: 'Listrik & Rangkaian Listrik',
    },
    subtitle: {
      en: 'Build glowing series & parallel circuits, test conductors vs. insulators, and read circuit symbols!',
      id: 'Rakit rangkaian seri & paralel menyala, uji konduktor vs. isolator, dan baca simbol rangkaian listrik!',
    },
    gradeTag: {
      en: 'Grade 6 • Cambridge Stage 6 Physics',
      id: 'Kelas 6 SD • IPAS Fisika (Fase C)',
    },
    merdekaRef: {
      en: 'Kurikulum Merdeka IPAS Kelas 5 & 6: Electrical Energy, Series & Parallel Circuits',
      id: 'Kurikulum Merdeka IPAS Kelas 5 & 6: Energi Listrik, Rangkaian Seri & Paralel',
    },
    cambridgeRef: {
      en: 'Cambridge Primary Physics: Complete Circuits, Symbols, Conductors, Series vs. Parallel',
      id: 'Cambridge Primary Physics: Rangkaian Tertutup, Simbol, Konduktor, Seri vs. Paralel',
    },
    image: '/images/ch4-electricity.jpg',
    themeColor: '#D95B24',
    accentBg: 'from-[#F5B82E] to-[#24527E]',
    badgeBg: 'bg-[#FFF3CC] text-[#8E5300] border-[#D98B1E]',
    emoji: '⚡',
    learningGoals: [
      { en: 'Construct a complete closed circuit using a cell (battery), wires, switch, and lamp.', id: 'Merakit rangkaian tertutup lengkap dengan baterai, kabel, sakelar, dan lampu.' },
      { en: 'Recognize standard Cambridge circuit diagram symbols (cell, lamp, switch, buzzer, motor).', id: 'Mengenali simbol diagram rangkaian standar Cambridge (baterai, lampu, sakelar, bel, motor).' },
      { en: 'Classify electrical CONDUCTORS (metals, graphite) and INSULATORS (plastic, rubber, wood).', id: 'Mengelompokkan KONDUKTOR listrik (logam, grafit) dan ISOLATOR (plastik, karet, kayu).' },
      { en: 'Compare Series vs. Parallel circuits and predict how adding cells or bulbs affects brightness!', id: 'Membandingkan rangkaian Seri vs. Paralel serta memprediksi kecerahan lampu saat baterai/lampu ditambah!' },
    ],
    concepts: [
      {
        id: 'e-1',
        title: { en: 'Complete Circuits & Switches', id: 'Rangkaian Tertutup & Sakelar' },
        badge: { en: 'Core Concept 1', id: 'Konsep Inti 1' },
        body: {
          en: 'Electric current is a flow of tiny charged particles moving around a loop. Electricity ONLY flows in a COMPLETE (CLOSED) CIRCUIT with no gaps! A SWITCH acts like a drawbridge: closing the switch completes the loop so the bulb lights up; opening the switch creates a gap so current stops safely.',
          id: 'Arus listrik adalah aliran partikel bermuatan sangat kecil dalam lintasan melingkar. Listrik HANYA mengalir pada RANGKAIAN TERTUTUP tanpa celah! SAKELAR bekerja seperti jembatan angkat: menutup sakelar menyambung lintasan sehingga lampu menyala; membuka sakelar memutus celah sehingga arus berhenti.',
        },
        realWorldExample: {
          en: 'Every light switch on your bedroom wall simply opens or closes a metal bridge inside the circuit!',
          id: 'Setiap sakelar lampu di dinding kamarmu sebenarnya hanya membuka atau menutup jembatan logam dalam rangkaian listrik!',
        },
        funFact: {
          en: 'In science, ONE single power unit (like one AA) is called a CELL, while TWO or more cells joined together make a BATTERY!',
          id: 'Dalam sains, SATU unit sumber daya (seperti satu baterai AA) disebut SEL (cell), sedangkan DUA atau lebih sel yang digabung disebut BATERAI (battery)!',
        },
        quickCheck: {
          question: {
            en: 'A bulb connected to a fresh battery does NOT light up. What is the most likely reason?',
            id: 'Sebuah lampu yang dihubungkan ke baterai baru TIDAK menyala. Apa penyebab paling mungkin?',
          },
          options: [
            { en: 'There is a break/gap (open switch or loose wire) in the circuit.', id: 'Ada celah/putus (sakelar terbuka atau kabel longgar) pada rangkaian.' },
            { en: 'The wire is made of copper.', id: 'Kabel terbuat dari tembaga.' },
            { en: 'The room is too bright.', id: 'Ruangannya terlalu terang.' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Electricity cannot jump across a gap! Always check for loose wires, an open switch, or a burnt bulb filament.',
            id: 'Listrik tidak bisa melompati celah terbuka! Selalu periksa kabel longgar, sakelar terbuka, atau filamen lampu putus.',
          },
        },
      },
      {
        id: 'e-2',
        title: { en: 'Electrical Conductors vs. Insulators', id: 'Konduktor vs. Isolator Listrik' },
        badge: { en: 'Core Concept 2', id: 'Konsep Inti 2' },
        body: {
          en: 'CONDUCTORS allow electricity to flow easily through them — almost all METALS (copper, aluminum, gold, steel) plus graphite (pencil lead!) and salty water are conductors. INSULATORS block electricity — plastic, rubber, glass, dry wood, and fabric keep us safe from electric shocks!',
          id: 'KONDUKTOR memungkinkan listrik mengalir dengan mudah — hampir semua LOGAM (tembaga, aluminium, emas, baja) ditambah grafit (isi pensil!) dan air asin adalah konduktor. ISOLATOR menghambat listrik — plastik, karet, kaca, kayu kering, dan kain melindungi kita dari sengatan listrik!',
        },
        realWorldExample: {
          en: 'Charger cables have COPPER metal wires inside (conductor to carry electricity) wrapped in colorful PLASTIC outside (insulator to keep your hands safe)!',
          id: 'Kabel charger punya kawat TEMBAGA di dalam (konduktor penghantar listrik) dan dibungkus PLASTIK di luar (isolator pelindung tangan kita)!',
        },
        funFact: {
          en: 'Never touch wall sockets or switches with wet hands! Tap water contains tiny dissolved minerals that conduct electricity!',
          id: 'Jangan pernah menyentuh stopkontak atau sakelar dengan tangan basah! Air keran mengandung mineral terlarut yang bisa menghantarkan listrik!',
        },
      },
      {
        id: 'e-3',
        title: { en: 'Series Circuits vs. Parallel Circuits', id: 'Rangkaian Seri vs. Rangkaian Paralel' },
        badge: { en: 'Cambridge Stage 6', id: 'Cambridge Stage 6' },
        body: {
          en: 'In a SERIES circuit (Rangkaian Seri), components share ONE single loop: if you add more bulbs, they share the energy and become DIMMER; if one bulb breaks, ALL bulbs go out! In a PARALLEL circuit (Rangkaian Paralel), components sit on SEPARATE branches: every bulb shines at FULL brightness, and if one bulb breaks, the other branches stay LIT!',
          id: 'Pada RANGKAIAN SERI, komponen berbagi SATU jalur tunggal: jika lampu ditambah, energi terbagi sehingga lampu lebih REDUP; jika satu lampu putus, SEMUA lampu padam! Pada RANGKAIAN PARALEL, komponen punya CABANG terpisah: setiap lampu menyala TERANG penuh, dan jika satu lampu padam, lampu di cabang lain tetap MENYALA!',
        },
        realWorldExample: {
          en: 'Lights in your house are wired in PARALLEL — that is why turning off the bathroom light does NOT turn off the kitchen fridge or bedroom lamp!',
          id: 'Lampu di rumahmu dipasang secara PARALEL — makanya mematikan lampu kamar mandi TIDAK mematikan kulkas dapur atau lampu kamar tidur!',
        },
        funFact: {
          en: 'Old holiday fairy lights used to be wired in SERIES — if one tiny bulb burnt out, the entire string went dark!',
          id: 'Lampu hias zaman dulu sering dirangkai SERI — kalau satu bohlam kecil putus, seluruh untaian lampu ikut mati!',
        },
        quickCheck: {
          question: {
            en: 'You wire two identical bulbs in PARALLEL to a battery. One bulb unscrews. What happens to the second bulb?',
            id: 'Kamu merangkai dua lampu identik secara PARALEL ke baterai. Satu lampu dilepas. Apa yang terjadi pada lampu kedua?',
          },
          options: [
            { en: 'It stays lit at full brightness!', id: 'Lampu kedua tetap menyala terang penuh!' },
            { en: 'It immediately turns off too.', id: 'Lampu kedua ikut mati seketika.' },
            { en: 'The battery explodes.', id: 'Baterainya meledak.' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Because parallel circuits have separate loops, electricity still flows uninterrupted through the second branch!',
            id: 'Karena rangkaian paralel punya cabang terpisah, arus listrik tetap mengalir lancar melewati cabang kedua!',
          },
        },
      },
      {
        id: 'e-4',
        title: { en: 'Standard Circuit Diagrams & Saving Energy', id: 'Simbol Diagram Rangkaian & Hemat Listrik' },
        badge: { en: 'Global Language', id: 'Bahasa Ilmiah Global' },
        body: {
          en: 'Scientists worldwide use neat straight lines and universal SYMBOLS so anyone in Jakarta, London, or Tokyo can read a circuit diagram instantly! Plus, Kurikulum Merdeka teaches us ENERGY CONSERVATION (Hemat Energi): switch off unused lights, use LED bulbs, and unplug idle chargers to save electricity and protect Earth!',
          id: 'Ilmuwan seluruh dunia memakai garis lurus rapi dan SIMBOL universal agar siapa pun di Jakarta, London, atau Tokyo langsung paham diagram rangkaian! Selain itu, Kurikulum Merdeka mengajarkan HEMAT ENERGI: matikan lampu tak terpakai, gunakan lampu LED, dan cabut charger agar hemat listrik dan ramah lingkungan!',
        },
        realWorldExample: {
          en: 'An LED bulb uses up to 80% less electrical energy than an old incandescent bulb while shining just as brightly!',
          id: 'Lampu LED menghemat energi listrik hingga 80% dibanding lampu pijar lama namun tetap sama terangnya!',
        },
        funFact: {
          en: 'On a circuit symbol for a cell (battery), the LONG thin line is always Positive (+) and the SHORT thick line is Negative (−)!',
          id: 'Pada simbol baterai, garis PANJANG tipis selalu kutub Positif (+) dan garis PENDEK tebal adalah kutub Negatif (−)!',
        },
      },
    ],
    videos: [
      {
        id: 'vid-elec-stem',
        youtubeId: 'oB1v-wh7EGU',
        title: {
          en: 'What is Electricity? — Circuits, Conductors & Insulators',
          id: 'Apa Itu Listrik? — Rangkaian, Konduktor & Isolator',
        },
        channel: 'Technovation / STEM Kids',
        duration: '4 min',
        summary: {
          en: 'A super clear visual guide for upper primary kids showing how electric currents travel through circuits, conductors, and insulators!',
          id: 'Penjelasan visual jernih untuk anak SD tentang aliran arus listrik pada rangkaian, konduktor, dan isolator!',
        },
        watchQuestions: [
          { en: 'What tiny particles move through wires to create electric current?', id: 'Partikel kecil apa yang mengalir dalam kabel membentuk arus listrik?' },
          { en: 'Give 2 examples of conductors and 2 examples of insulators!', id: 'Berikan 2 contoh konduktor dan 2 contoh isolator!' },
          { en: 'Why must a circuit form a complete closed loop?', id: 'Mengapa rangkaian listrik harus membentuk lintasan tertutup penuh?' },
        ],
      },
      {
        id: 'vid-elec-binocs',
        youtubeId: 'qxWI2MGT6Co',
        title: {
          en: 'Who Discovered Electricity? — Benjamin Franklin & Science History',
          id: 'Siapa Penemu Listrik? — Kisah Seru Benjamin Franklin',
        },
        channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
        duration: '5 min',
        summary: {
          en: 'Journey through history with Dr. Binocs to see how curious scientists unlocked the mystery of static electricity, lightning, and electric power!',
          id: 'Jelajahi sejarah sains bersama Dr. Binocs untuk melihat bagaimana para ilmuwan mengungkap rahasia listrik statis, petir, dan tenaga listrik!',
        },
        watchQuestions: [
          { en: 'What natural phenomenon did Benjamin Franklin connect to electricity?', id: 'Fenomena alam apa yang dibuktikan Benjamin Franklin berkaitan dengan listrik?' },
          { en: 'Why should kids NEVER repeat a kite experiment during a thunderstorm?', id: 'Mengapa anak-anak TIDAK BOLEH meniru eksperimen layang-layang saat badai petir?' },
          { en: 'Name 3 inventions in your home that rely on electricity today!', id: 'Sebutkan 3 alat di rumahmu yang bergantung pada listrik saat ini!' },
        ],
      },
    ],
    fairTest: {
      investigationTitle: {
        en: 'Conductor or Insulator? Circuit Gap Test',
        id: 'Konduktor atau Isolator? Uji Celah Rangkaian',
      },
      question: {
        en: 'Which everyday materials allow electric current to pass and light the test bulb?',
        id: 'Benda sehari-hari manakah yang menghantarkan arus listrik sehingga lampu menyala?',
      },
      changeVar: {
        en: 'The test object placed across the crocodile clips (copper coin, steel clip, graphite pencil, eraser, plastic ruler, wooden stick)',
        id: 'Benda uji yang dijepit di celah kabel (koin tembaga, klip baja, grafit pensil, penghapus karet, penggaris plastik, stik kayu)',
      },
      measureVar: {
        en: 'Whether the bulb lights up (Conductor) or stays off (Insulator)',
        id: 'Apakah lampu menyala (Konduktor) atau tetap padam (Isolator)',
      },
      keepSameVars: [
        { en: 'Same fresh 1.5V cell and bulb', id: 'Baterai 1,5V baru dan bohlam yang sama' },
        { en: 'Ensure crocodile clips press firmly onto each object', id: 'Penjepit buaya menempel erat pada setiap benda' },
        { en: 'Check the empty circuit works before every test', id: 'Pastikan rangkaian dasar menyala sebelum tiap pengujian' },
      ],
      predictionPrompt: {
        en: 'I predict metal objects and graphite will light the bulb, while rubber, wood, and plastic will not.',
        id: 'Aku memprediksi benda logam dan grafit menyalakan lampu, sedangkan karet, kayu, dan plastik tidak.',
      },
      conclusion: {
        en: 'Metals (copper, steel, aluminum) and graphite are electrical conductors; plastic, rubber, and dry wood are insulators!',
        id: 'Logam (tembaga, baja, aluminium) dan grafit adalah konduktor listrik; plastik, karet, dan kayu kering adalah isolator!',
      },
    },
    vocab: [
      { termEn: 'Circuit', termId: 'Rangkaian Listrik', pronunciation: '/ˈsɜː.kɪt/', definition: { en: 'A complete closed loop that allows electric current to flow.', id: 'Lintasan tertutup lengkap yang memungkinkan arus listrik mengalir.' }, example: { en: 'A flashlight contains a simple electric circuit.', id: 'Senter memiliki rangkaian listrik sederhana.' }, emoji: '🔄' },
      { termEn: 'Conductor', termId: 'Konduktor', pronunciation: '/kənˈdʌk.tər/', definition: { en: 'A material that lets electricity pass through it easily.', id: 'Bahan yang mudah menghantarkan arus listrik.' }, example: { en: 'Copper wire is an excellent conductor.', id: 'Kawat tembaga adalah konduktor yang sangat baik.' }, emoji: '🪙' },
      { termEn: 'Insulator', termId: 'Isolator', pronunciation: '/ˈɪn.sjʊ.leɪ.tər/', definition: { en: 'A material that blocks electricity from flowing through it.', id: 'Bahan yang tidak menghantarkan arus listrik.' }, example: { en: 'Rubber gloves act as electrical insulators.', id: 'Sarung tangan karet berperan sebagai isolator listrik.' }, emoji: '🧤' },
      { termEn: 'Series Circuit', termId: 'Rangkaian Seri', pronunciation: '/ˈsɪə.riːz/', definition: { en: 'A circuit with only ONE single pathway for electric current.', id: 'Rangkaian listrik yang disusun berderet dalam SATU jalur saja.' }, example: { en: 'Adding more bulbs in series makes them dimmer.', id: 'Menambah lampu pada rangkaian seri membuatnya lebih redup.' }, emoji: '⛓️' },
      { termEn: 'Parallel Circuit', termId: 'Rangkaian Paralel', pronunciation: '/ˈpær.ə.lel/', definition: { en: 'A circuit with two or more separate branches for current.', id: 'Rangkaian listrik yang memiliki dua atau lebih jalur bercabang.' }, example: { en: 'Home ceiling lights use parallel circuits.', id: 'Lampu rumah menggunakan rangkaian paralel.' }, emoji: '🌿' },
      { termEn: 'Switch', termId: 'Sakelar', pronunciation: '/swɪtʃ/', definition: { en: 'A component that opens or closes a circuit to turn current off or on.', id: 'Komponen pemutus dan penyambung arus listrik.' }, example: { en: 'Flip the switch to close the circuit.', id: 'Tekan sakelar untuk menutup rangkaian.' }, emoji: '🔘' },
      { termEn: 'Cell / Battery', termId: 'Sel / Baterai', pronunciation: '/ˈbæt.ər.i/', definition: { en: 'The power source that pushes electric current around a circuit.', id: 'Sumber energi listrik yang mendorong arus mengalir di rangkaian.' }, example: { en: 'Adding a second cell makes the lamp brighter.', id: 'Menambah sel baterai kedua membuat lampu lebih terang.' }, emoji: '🔋' },
      { termEn: 'Voltage (V)', termId: 'Tegangan (Volt)', pronunciation: '/ˈvəʊl.tɪdʒ/', definition: { en: 'The electrical "push" provided by a cell or power supply, measured in Volts.', id: 'Dorongan listrik dari baterai atau sumber daya, diukur dalam satuan Volt.' }, example: { en: 'One AA cell usually provides 1.5 Volts.', id: 'Satu sel baterai AA biasanya bertegangan 1,5 Volt.' }, emoji: '⚡' },
    ],
    quiz: [
      {
        id: 'q-e-1', chapterId: 'electricity-circuits', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Which group contains ONLY electrical conductors?', id: 'Kelompok manakah yang HANYA berisi konduktor listrik?' },
        options: [
          { en: 'Copper coin, aluminum foil, steel spoon', id: 'Koin tembaga, aluminium foil, sendok baja' },
          { en: 'Plastic straw, rubber eraser, dry wood', id: 'Sedotan plastik, penghapus karet, kayu kering' },
          { en: 'Glass marble, cotton cloth, copper wire', id: 'Kelereng kaca, kain katun, kawat tembaga' },
          { en: 'Paper clip, wooden pencil outer coat, wax', id: 'Klip kertas, kayu luar pensil, lilin' },
        ],
        correctIndex: 0,
        explanation: { en: 'Copper, aluminum, and steel are all metals — awesome conductors of electricity!', id: 'Tembaga, aluminium, dan baja semuanya logam — konduktor listrik yang sangat baik!' },
      },
      {
        id: 'q-e-2', chapterId: 'electricity-circuits', type: 'application', difficulty: 'Explorer',
        question: { en: 'Why are electrical plugs and wire coverings made of plastic or rubber?', id: 'Mengapa colokan listrik dan pembungkus kabel terbuat dari plastik atau karet?' },
        options: [
          { en: 'Because plastic and rubber are insulators that protect us from electric shock.', id: 'Karena plastik dan karet adalah isolator yang melindungi kita dari sengatan listrik.' },
          { en: 'Because plastic conducts electricity faster than copper.', id: 'Karena plastik menghantarkan listrik lebih cepat daripada tembaga.' },
          { en: 'Because rubber makes the bulb brighter.', id: 'Karena karet membuat lampu lebih terang.' },
          { en: 'Only to make cables colorful.', id: 'Hanya agar kabel berwarna-warni.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Insulators stop electric current from escaping into our hands!', id: 'Isolator mencegah arus listrik mengalir ke tangan kita!' },
      },
      {
        id: 'q-e-3', chapterId: 'electricity-circuits', type: 'cambridge-enquiry', difficulty: 'Scientist',
        question: { en: 'Nadia has 1 battery and 1 glowing bulb in a series circuit. She adds a SECOND identical bulb in series. What happens?', id: 'Nadia punya 1 baterai dan 1 lampu menyala dalam rangkaian seri. Ia menambah lampu KEDUA secara seri. Apa yang terjadi?' },
        options: [
          { en: 'Both bulbs shine DIMMER because they share the battery’s energy.', id: 'Kedua lampu menyala LEBIH REDUP karena berbagi energi baterai.' },
          { en: 'Both bulbs shine twice as bright.', id: 'Kedua lampu menyala dua kali lebih terang.' },
          { en: 'Only the first bulb lights up.', id: 'Hanya lampu pertama yang menyala.' },
          { en: 'The switch melts.', id: 'Sakelarnya meleleh.' },
        ],
        correctIndex: 0,
        explanation: { en: 'In a series loop, adding extra bulbs splits the voltage across more lamps, making each bulb dimmer!', id: 'Pada rangkaian seri, menambah lampu membagi tegangan sehingga tiap lampu menyala lebih redup!' },
      },
      {
        id: 'q-e-4', chapterId: 'electricity-circuits', type: 'concept', difficulty: 'Scientist',
        question: { en: 'Why are household lights connected in a PARALLEL circuit rather than a series circuit?', id: 'Mengapa lampu-lampu di rumah dipasang dalam rangkaian PARALEL dan bukan seri?' },
        options: [
          { en: 'So each room can be switched on/off independently and stays brightly lit.', id: 'Agar setiap ruangan bisa dinyalakan/dimatikan terpisah dan menyala sama terang.' },
          { en: 'So turning off one light turns off the whole house.', id: 'Agar mematikan satu lampu mematikan seluruh rumah.' },
          { en: 'Because parallel circuits do not need wires.', id: 'Karena rangkaian paralel tidak butuh kabel.' },
          { en: 'Because parallel circuits use zero electricity.', id: 'Karena rangkaian paralel tidak memakai listrik.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Parallel branches work independently and receive full voltage!', id: 'Cabang paralel bekerja mandiri dan masing-masing mendapat tegangan penuh!' },
      },
      {
        id: 'q-e-5', chapterId: 'electricity-circuits', type: 'cambridge-enquiry', difficulty: 'Scientist',
        question: { en: 'If you add a SECOND 1.5V cell (properly aligned + to −) to a 1-bulb circuit, what happens to the bulb?', id: 'Jika kamu menambah sel baterai 1,5V KEDUA (posisi + ke − benar) pada rangkaian 1 lampu, apa yang terjadi pada lampu?' },
        options: [
          { en: 'It glows BRIGHTER because there is more electrical push (3.0V).', id: 'Lampu menyala LEBIH TERANG karena dorongan tegangan lebih besar (3,0V).' },
          { en: 'It turns dimmer.', id: 'Lampu menjadi lebih redup.' },
          { en: 'It stops working completely.', id: 'Lampu mati total.' },
          { en: 'It changes color to green.', id: 'Lampu berubah warna menjadi hijau.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Two cells aligned + to − double the voltage (3V), pushing stronger current so the bulb shines brighter!', id: 'Dua sel baterai tersusun + ke − menggandakan tegangan (3V), mendorong arus lebih kuat sehingga lampu lebih terang!' },
      },
      {
        id: 'q-e-6', chapterId: 'electricity-circuits', type: 'application', difficulty: 'Master',
        question: { en: 'Which NON-METAL material found inside an ordinary drawing pencil is actually a surprise electrical conductor?', id: 'Bahan NON-LOGAM manakah di dalam pensil gambar biasa yang ternyata merupakan konduktor listrik?' },
        options: [
          { en: 'Graphite (Pencil lead / Isi pensil)', id: 'Grafit (Isi pensil hitam)' },
          { en: 'Pink rubber eraser', id: 'Penghapus karet merah muda' },
          { en: 'Cedar wood casing', id: 'Kayu pembungkus pensil' },
          { en: 'Yellow paint', id: 'Cat kuning pensil' },
        ],
        correctIndex: 0,
        explanation: { en: 'Graphite (a form of carbon) conducts electricity — try testing a sharpened two-ended pencil in our Circuit Lab!', id: 'Grafit (bentuk karbon) dapat menghantarkan listrik — coba uji di Lab Rangkaian Listrik kita!' },
      },
      {
        id: 'q-e-7', chapterId: 'electricity-circuits', type: 'concept', difficulty: 'Explorer',
        question: { en: 'What does an OPEN switch do inside a circuit?', id: 'Apa fungsi sakelar TERBUKA di dalam rangkaian listrik?' },
        options: [
          { en: 'Creates a gap so electric current stops flowing (OFF).', id: 'Membuka celah sehingga arus listrik berhenti mengalir (MATI).' },
          { en: 'Doubles the speed of electricity.', id: 'Menggandakan kecepatan arus listrik.' },
          { en: 'Makes the battery recharge.', id: 'Membuat baterai terisi ulang.' },
          { en: 'Turns an insulator into metal.', id: 'Mengubah isolator menjadi logam.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Open switch = broken loop = OFF. Closed switch = complete loop = ON!', id: 'Sakelar terbuka = rangkaian putus = MATI. Sakelar tertutup = rangkaian tersambung = MENYALA!' },
      },
      {
        id: 'q-e-8', chapterId: 'electricity-circuits', type: 'application', difficulty: 'Master',
        question: { en: 'Traffic lights (red, yellow, green) switch on one at a time while others stay off. Which circuit design do they use?', id: 'Lampu lalu lintas (merah, kuning, hijau) menyala bergantian sementara lainnya mati. Rangkaian apa yang dipakai?' },
        options: [
          { en: 'Parallel circuit with separate switches.', id: 'Rangkaian paralel dengan sakelar terpisah.' },
          { en: 'Single-loop series circuit with one switch.', id: 'Rangkaian seri satu jalur dengan satu sakelar.' },
          { en: 'No circuit at all.', id: 'Tanpa rangkaian sama sekali.' },
          { en: 'Wooden insulator loop.', id: 'Lingkaran isolator kayu.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Each lamp sits on its own parallel branch so controllers can light red, yellow, or green independently!', id: 'Setiap lampu berada pada cabang paralel sendiri sehingga bisa dinyalakan bergantian!' },
      },
    ],
    trueFalse: [
      { id: 'tf-e-1', statement: { en: 'Electricity can flow through an open circuit with a broken wire.', id: 'Listrik tetap bisa mengalir melalui rangkaian terbuka yang kabelnya putus.' }, isTrue: false, explanation: { en: 'FALSE! A circuit MUST be a complete closed loop for current to flow.', id: 'SALAH! Rangkaian HARUS tertutup sempurna agar arus listrik mengalir.' } },
      { id: 'tf-e-2', statement: { en: 'Copper and aluminum are electrical conductors.', id: 'Tembaga dan aluminium adalah konduktor listrik.' }, isTrue: true, explanation: { en: 'TRUE! Almost all metals conduct electricity well.', id: 'BENAR! Hampir semua logam adalah penghantar listrik yang baik.' } },
      { id: 'tf-e-3', statement: { en: 'In a series circuit, if one bulb blows out, the other bulbs stay bright.', id: 'Pada rangkaian seri, jika satu lampu putus, lampu lainnya tetap menyala terang.' }, isTrue: false, explanation: { en: 'FALSE! In series there is only ONE path — if one bulb breaks, ALL bulbs go out!', id: 'SALAH! Di rangkaian seri hanya ada SATU jalur — satu lampu putus, SEMUA ikut padam!' } },
      { id: 'tf-e-4', statement: { en: 'Touch electrical sockets only with completely dry hands.', id: 'Sentuh stopkontak listrik hanya dengan tangan yang benar-benar kering.' }, isTrue: true, explanation: { en: 'TRUE! Tap water conducts electricity and creates a serious shock hazard.', id: 'BENAR! Air keran dapat menghantarkan listrik sehingga berbahaya jika tangan basah.' } },
      { id: 'tf-e-5', statement: { en: 'Adding more batteries (aligned + to −) makes a bulb brighter.', id: 'Menambah baterai (tersusun + ke −) membuat nyala lampu lebih terang.' }, isTrue: true, explanation: { en: 'TRUE! More cells provide greater voltage, pushing more current through the bulb.', id: 'BENAR! Tambahan baterai memperbesar tegangan sehingga arus lebih kuat dan lampu lebih terang.' } },
      { id: 'tf-e-6', statement: { en: 'Plastic is used inside power cables to carry electricity.', id: 'Plastik dipakai di bagian dalam kabel untuk mengalirkan listrik.' }, isTrue: false, explanation: { en: 'FALSE! Metal (copper) is inside to conduct; plastic is OUTSIDE as a safety insulator!', id: 'SALAH! Logam tembaga di dalam untuk menghantarkan; plastik di LUAR sebagai isolator pelindung!' } },
    ],
    matchPairs: [
      { id: 'm-e-1', left: { en: 'Conductor (Konduktor)', id: 'Konduktor Listrik' }, right: { en: 'Copper wire & graphite lead', id: 'Kawat tembaga & grafit pensil' } },
      { id: 'm-e-2', left: { en: 'Insulator (Isolator)', id: 'Isolator Listrik' }, right: { en: 'Rubber, plastic & dry wood', id: 'Karet, plastik & kayu kering' } },
      { id: 'm-e-3', left: { en: 'Series Circuit (Seri)', id: 'Rangkaian Seri' }, right: { en: 'One single loop; bulbs share energy', id: 'Satu jalur; lampu berbagi energi' } },
      { id: 'm-e-4', left: { en: 'Parallel Circuit (Paralel)', id: 'Rangkaian Paralel' }, right: { en: 'Multiple branches; used in homes', id: 'Banyak cabang; dipakai di rumah' } },
      { id: 'm-e-5', left: { en: 'Closed Switch (Sakelar Tutup)', id: 'Sakelar Tertutup' }, right: { en: 'Completes circuit — Lamp ON!', id: 'Menyambung rangkaian — Lampu NYALA!' } },
      { id: 'm-e-6', left: { en: 'LED Bulb (Lampu LED)', id: 'Lampu LED' }, right: { en: 'Bright light using less energy', id: 'Cahaya terang namun hemat energi' } },
    ],
  },
  {
    id: 'magnets-magnetism',
    number: 8,
    grade: 5,
    strand: 'physics',
    slug: 'magnets-magnetism',
    title: {
      en: 'Magnets & Magnetism',
      id: 'Magnet & Kemagnetan',
    },
    subtitle: {
      en: 'Explore invisible magnetic fields, North & South poles, magnetic metals, compasses, and electromagnets!',
      id: 'Jelajahi medan magnet tak terlihat, kutub Utara & Selatan, logam magnetik, kompas, dan elektromagnet!',
    },
    gradeTag: {
      en: 'Grade 5 • Cambridge Stage 5 Physics',
      id: 'Kelas 5 SD • IPAS Fisika (Fase C)',
    },
    merdekaRef: {
      en: 'Kurikulum Merdeka IPAS Kelas 4 & 5: Magnetic Forces, Properties & Making Magnets',
      id: 'Kurikulum Merdeka IPAS Kelas 4 & 5: Gaya Magnet, Sifat Magnet & Pembuatan Magnet',
    },
    cambridgeRef: {
      en: 'Cambridge Primary Physics: Magnetic Poles, Attract/Repel, Magnetic vs. Non-Magnetic Materials',
      id: 'Cambridge Primary Physics: Kutub Magnet, Tarik/Tolak & Benda Magnetik vs. Non-Magnetik',
    },
    image: '/images/ch5-magnets.jpg',
    themeColor: '#3A7D34',
    accentBg: 'from-[#579B3C] to-[#245728]',
    badgeBg: 'bg-[#E5F6DF] text-[#225824] border-[#3A7D34]',
    emoji: '🧲',
    learningGoals: [
      { en: 'Apply the Golden Rule of Poles: opposite poles ATTRACT (N–S), like poles REPEL (N–N, S–S).', id: 'Menerapkan aturan kutub: kutub berbeda TARIK-MENARIK (U–S), kutub senama TOLAK-MENOLAK (U–U, S–S).' },
      { en: 'Sort magnetic materials (iron, steel, nickel, cobalt) from non-magnetic metals (aluminum, copper, gold) and non-metals.', id: 'Membedakan bahan magnetik (besi, baja, nikel, kobalt) dari logam non-magnetik (aluminium, tembaga, emas) dan non-logam.' },
      { en: 'Describe invisible magnetic fields and explain how a compass aligns with Earth’s magnetic field.', id: 'Menjelaskan medan magnet tak terlihat dan cara kerja kompas mengikuti medan magnet Bumi.' },
      { en: 'Name the 3 ways to make a magnet (stroking / gosok, induction / induksi, electromagnet / elektromagnet).', id: 'Menyebutkan 3 cara membuat magnet (menggosok, induksi, dan mengalirkan listrik / elektromagnet).' },
    ],
    concepts: [
      {
        id: 'm-1',
        title: { en: 'North & South Poles: Attract vs. Repel', id: 'Kutub Utara & Selatan: Tarik vs. Tolak' },
        badge: { en: 'Golden Rule', id: 'Aturan Emas' },
        body: {
          en: 'Every magnet has TWO poles where its magnetic force is strongest: a NORTH pole (N / Utara) and a SOUTH pole (S / Selatan). Just like gravity, magnetism is a NON-CONTACT force — it acts through air, paper, glass, and water! Remember the rule: OPPOSITE poles ATTRACT (N pulls S), while LIKE poles REPEL (N pushes N away; S pushes S away)!',
          id: 'Setiap magnet memiliki DUA kutub tempat gaya magnet paling kuat: Kutub UTARA (U / N) dan Kutub SELATAN (S). Seperti gravitasi, gaya magnet adalah gaya TAK SENTUH — bisa menembus udara, kertas, kaca, dan air! Ingat aturannya: kutub BERBEDA saling TARIK-MENARIK (U menarik S), sedangkan kutub SENAMA saling TOLAK-MENOLAK (U menolak U; S menolak S)!',
        },
        realWorldExample: {
          en: 'Super-fast Maglev (Magnetic Levitation) trains use strong repelling magnets to float above the track with ZERO wheel friction!',
          id: 'Kereta super cepat Maglev menggunakan gaya tolak magnet kuat untuk melayang di atas rel dengan gaya gesek roda NOL!',
        },
        funFact: {
          en: 'If you snap a bar magnet in half, you do NOT get a lonely North pole — each half magically becomes a brand-new magnet with its own N and S poles!',
          id: 'Jika magnet batang dipatahkan dua, kutubnya tidak terpisah sendirian — setiap potongan otomatis menjadi magnet baru yang tetap punya kutub Utara dan Selatan!',
        },
        quickCheck: {
          question: {
            en: 'You bring the South pole of Magnet A near the South pole of Magnet B. What happens?',
            id: 'Kamu mendekatkan kutub Selatan Magnet A ke kutub Selatan Magnet B. Apa yang terjadi?',
          },
          options: [
            { en: 'They REPEL (push each other apart).', id: 'Keduanya TOLAK-MENOLAK (saling mendorong menjauh).' },
            { en: 'They ATTRACT (snap together).', id: 'Keduanya TARIK-MENARIK (saling menempel).' },
            { en: 'Nothing happens.', id: 'Tidak terjadi apa-apa.' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Like poles (S + S or N + N) ALWAYS repel each other!',
            id: 'Kutub senama (S + S atau U + U) SELALU tolak-menolak!',
          },
        },
      },
      {
        id: 'm-2',
        title: { en: 'Big Science Secret: Not ALL Metals Are Magnetic!', id: 'Rahasia Sains: Tidak Semua Logam Ditarik Magnet!' },
        badge: { en: 'Cambridge Myth Buster', id: 'Pembasmi Mitos Cambridge' },
        body: {
          en: 'Many kids think magnets stick to EVERY metal — FALSE! Magnets ONLY attract 4 special magnetic materials (ferromagnetic): IRON (besi), STEEL (baja), NICKEL (nikel), and COBALT (kobalt). Other metals like Aluminum (soda cans), Copper (wires), Gold, and Silver are NON-MAGNETIC — just like plastic, wood, and rubber!',
          id: 'Banyak anak mengira magnet menarik SEMUA logam — SALAH! Magnet HANYA menarik 4 bahan feromagnetik utama: BESI (iron), BAJA (steel), NIKEL (nickel), dan KOBALT (cobalt). Logam lain seperti Aluminium (kaleng soda), Tembaga (kabel), Emas, dan Perak bersifat NON-MAGNETIK — sama seperti plastik, kayu, dan karet!',
        },
        realWorldExample: {
          en: 'Recycling centers use giant overhead electromagnets to lift steel food cans out of trash piles while leaving aluminum soda cans behind!',
          id: 'Pusat daur ulang memakai elektromagnet raksasa untuk memisahkan kaleng baja dari tumpukan sampah, sedangkan kaleng aluminium tertinggal!',
        },
        funFact: {
          en: 'Notice the difference: Aluminum and Copper are great ELECTRICAL CONDUCTORS, yet they are NON-MAGNETIC!',
          id: 'Perhatikan bedanya: Aluminium dan Tembaga adalah KONDUKTOR LISTRIK hebat, tetapi NON-MAGNETIK!',
        },
      },
      {
        id: 'm-3',
        title: { en: 'Magnetic Fields & Giant Magnet Earth', id: 'Medan Magnet & Bumi si Magnet Raksasa' },
        badge: { en: 'Earth Explorer', id: 'Penjelajah Bumi' },
        body: {
          en: 'Surrounding every magnet is an invisible zone of force called a MAGNETIC FIELD (Medan Magnet) — you can reveal its curved pattern by sprinkling iron filings on paper! Amazingly, planet Earth itself acts like a gigantic bar magnet because of its spinning liquid iron core! That is why a compass needle always swings to point North–South!',
          id: 'Di sekitar setiap magnet terdapat daerah gaya tak terlihat bernama MEDAN MAGNET — polanya yang melengkung bisa terlihat jika menabur serbuk besi di atas kertas! Hebatnya, planet Bumi sendiri bagaikan magnet batang raksasa karena inti besi cairnya! Itulah mengapa jarum kompas selalu mengarah ke Utara–Selatan!',
        },
        realWorldExample: {
          en: 'Hikers, sailors, and even migrating birds & sea turtles use Earth’s magnetic field to find their way across oceans and mountains!',
          id: 'Pendaki gunung, pelaut, bahkan burung migrasi dan penyu laut memanfaatkan medan magnet Bumi sebagai penunjuk arah!',
        },
        funFact: {
          en: 'Earth’s magnetic field also shields us from harmful solar radiation and helps paint the glowing Northern & Southern Lights (Auroras)!',
          id: 'Medan magnet Bumi juga melindungi kita dari radiasi matahari berbahaya dan ikut menciptakan cahaya indah Aurora!',
        },
      },
      {
        id: 'm-4',
        title: { en: '3 Ways to Make a Magnet (Kurikulum Merdeka)', id: '3 Cara Membuat Magnet (Kurikulum Merdeka)' },
        badge: { en: 'Hands-On Engineering', id: 'Rekayasa Praktis' },
        body: {
          en: 'You can turn an ordinary iron nail into a magnet in 3 ways! (1) STROKING (Menggosok): rub a permanent magnet in ONE single direction repeatedly along the nail. (2) INDUCTION (Induksi): bring a strong magnet close to an iron nail so it temporarily attracts paperclips. (3) ELECTROMAGNET: wrap insulated wire around an iron nail and connect a battery — switch it OFF and the magnetism disappears!',
          id: 'Kamu bisa mengubah paku besi biasa menjadi magnet dengan 3 cara! (1) MENGGOSOK: gosokkan magnet tetap SEARAH berulang-ulang pada paku. (2) INDUKSI: dekatkan magnet kuat ke paku besi agar paku sementara menarik klip kertas. (3) ELEKTROMAGNET: lilitkan kabel berisolasi pada paku besi lalu sambungkan baterai — saat listrik dimatikan, sifat magnetnya hilang!',
        },
        realWorldExample: {
          en: 'Electric doorbells, loud speakers, scrapyard cranes, and electric motors inside blenders & fans all use ELECTROMAGNETS!',
          id: 'Bel pintu listrik, pengeras suara (speaker), derek besi tua, dan motor kipas angin semuanya menggunakan ELEKTROMAGNET!',
        },
        funFact: {
          en: 'How can a magnet LOSE its power? By heating it red-hot, hammering/dropping it hard repeatedly, or placing it in alternating current!',
          id: 'Bagaimana magnet bisa HILANG sifat kemagnetannya? Jika dibakar/dipanaskan ekstrem, dipukul atau dijatuhkan keras berulang-ulang, atau dialiri arus AC!',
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
          id: 'Penjelasan jelas tingkat SD atas mengenai magnet permanen vs. sementara, Bumi sebagai magnet raksasa, dan elektromagnet!',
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
        en: 'Testing Magnet Strength Fair Test',
        id: 'Uji Adil Kekuatan Berbagai Magnet',
      },
      question: {
        en: 'Which magnet (Bar, Horseshoe, or Ring magnet) is the strongest?',
        id: 'Magnet manakah (Batang, Ladam/U, atau Cincin) yang memiliki gaya tarik terkuat?',
      },
      changeVar: {
        en: 'The type/shape of magnet tested',
        id: 'Jenis/bentuk magnet yang diuji',
      },
      measureVar: {
        en: 'Maximum number of identical steel paperclips lifted in a single hanging chain',
        id: 'Jumlah maksimal klip kertas baja identik yang terangkat dalam satu rantai',
      },
      keepSameVars: [
        { en: 'Use identical size and brand of steel paperclips', id: 'Gunakan klip kertas baja dengan ukuran dan bahan identik' },
        { en: 'Always hang clips from the North pole tip of each magnet', id: 'Selalu gantungkan klip di ujung kutub Utara tiap magnet' },
        { en: 'Repeat each measurement 3 times to check reliability', id: 'Ulangi pengukuran 3 kali agar data akurat' },
      ],
      predictionPrompt: {
        en: 'I predict the magnet holding the longest chain of paperclips has the strongest magnetic force.',
        id: 'Aku memprediksi magnet yang mampu menahan rantai klip terpanjang memiliki gaya magnet terkuat.',
      },
      conclusion: {
        en: 'Comparing paperclip chain counts under identical conditions lets us rank magnet strength fairly and accurately!',
        id: 'Membandingkan jumlah rantai klip pada kondisi identik memungkinkan kita mengurutkan kekuatan magnet secara adil dan akurat!',
      },
    },
    vocab: [
      { termEn: 'Magnetic Pole', termId: 'Kutub Magnet', pronunciation: '/pəʊl/', definition: { en: 'The North or South ends of a magnet where force is strongest.', id: 'Ujung Utara dan Selatan magnet tempat gaya magnet terkuat.' }, example: { en: 'Paperclips cluster most heavily at the poles.', id: 'Klip kertas paling banyak menempel di kutub magnet.' }, emoji: '🧲' },
      { termEn: 'Attract', termId: 'Tarik-Menarik', pronunciation: '/əˈtrækt/', definition: { en: 'To pull together (opposite poles N & S attract).', id: 'Saling menarik mendekat (kutub berbeda U & S tarik-menarik).' }, example: { en: 'North and South poles attract strongly.', id: 'Kutub Utara dan Selatan saling tarik-menarik kuat.' }, emoji: '🤝' },
      { termEn: 'Repel', termId: 'Tolak-Menolak', pronunciation: '/rɪˈpel/', definition: { en: 'To push apart (like poles N & N or S & S repel).', id: 'Saling mendorong menjauh (kutub senama U–U atau S–S tolak-menolak).' }, example: { en: 'Two North poles push apart and repel.', id: 'Dua kutub Utara saling mendorong dan tolak-menolak.' }, emoji: '↔️' },
      { termEn: 'Magnetic Field', termId: 'Medan Magnet', pronunciation: '/mæɡˈnet.ɪk fiːld/', definition: { en: 'The invisible area around a magnet where its force can be felt.', id: 'Wilayah tak terlihat di sekitar magnet tempat gaya magnet bekerja.' }, example: { en: 'Iron filings reveal the curved magnetic field.', id: 'Serbuk besi memperlihatkan garis medan magnet.' }, emoji: '🌀' },
      { termEn: 'Ferromagnetic', termId: 'Feromagnetik', pronunciation: '/ˌfer.əʊ.mæɡˈnet.ɪk/', definition: { en: 'Materials strongly attracted by magnets: iron, steel, nickel, cobalt.', id: 'Bahan yang ditarik kuat oleh magnet: besi, baja, nikel, kobalt.' }, example: { en: 'Steel nails are ferromagnetic.', id: 'Paku baja bersifat feromagnetik.' }, emoji: '🔩' },
      { termEn: 'Non-Magnetic', termId: 'Non-Magnetik', pronunciation: '/nɒn mæɡˈnet.ɪk/', definition: { en: 'Materials NOT attracted by magnets (plastic, wood, aluminum, copper, gold).', id: 'Bahan yang TIDAK ditarik magnet (plastik, kayu, aluminium, tembaga, emas).' }, example: { en: 'An aluminum drink can is non-magnetic.', id: 'Kaleng minuman aluminium bersifat non-magnetik.' }, emoji: '🥤' },
      { termEn: 'Compass', termId: 'Kompas', pronunciation: '/ˈkʌm.pəs/', definition: { en: 'A navigation tool with a tiny magnetized needle pointing North.', id: 'Alat penunjuk arah dengan jarum magnet kecil yang menunjuk Utara.' }, example: { en: 'Explorers read a compass to find North.', id: 'Penjelajah membaca kompas untuk menemukan arah Utara.' }, emoji: '🧭' },
      { termEn: 'Electromagnet', termId: 'Elektromagnet', pronunciation: '/ɪˌlek.trəʊˈmæɡ.nət/', definition: { en: 'A temporary magnet made by coiling electric current around iron.', id: 'Magnet sementara yang dibuat dengan melilitkan arus listrik pada besi.' }, example: { en: 'Scrapyard cranes switch electromagnets on and off.', id: 'Derek besi tua menyalakan dan mematikan elektromagnet.' }, emoji: '🏗️' },
    ],
    quiz: [
      {
        id: 'q-m-1', chapterId: 'magnets-magnetism', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Which metal is NOT attracted to a magnet?', id: 'Logam manakah yang TIDAK ditarik oleh magnet?' },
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
          { en: 'Only on the top face.', id: 'Hanya di permukaan atas.' },
          { en: 'Equally weak everywhere.', id: 'Sama lemahnya di semua bagian.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Magnetic field lines are most concentrated at the North and South poles!', id: 'Garis gaya magnet paling rapat di kutub Utara dan Selatan!' },
      },
      {
        id: 'q-m-3', chapterId: 'magnets-magnetism', type: 'application', difficulty: 'Scientist',
        question: { en: 'Two ring magnets are stacked on a wooden pencil and the top ring FLOATS in mid-air! Why?', id: 'Dua magnet cincin dimasukkan ke pensil kayu dan cincin atas MELAYANG di udara! Mengapa?' },
        options: [
          { en: 'Their facing poles are the SAME (like poles repel!).', id: 'Kutub yang berhadapan SENAMA (kutub senama tolak-menolak!).' },
          { en: 'Their facing poles are opposite.', id: 'Kutub yang berhadapan berbeda.' },
          { en: 'Gravity turned off on the pencil.', id: 'Gravitasi hilang di pensil.' },
          { en: 'Wood is magnetic.', id: 'Kayu bersifat magnetik.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Like poles (N facing N or S facing S) push apart strongly enough to balance gravity and levitate!', id: 'Kutub senama (U bertemu U atau S bertemu S) saling menolak cukup kuat untuk menyeimbangkan gravitasi!' },
      },
      {
        id: 'q-m-4', chapterId: 'magnets-magnetism', type: 'concept', difficulty: 'Scientist',
        question: { en: 'When making a magnet by STROKING (menggosok) an iron nail with a permanent magnet, how must you stroke it?', id: 'Saat membuat magnet dengan cara MENGGOSOK paku besi memakai magnet tetap, bagaimana cara menggosoknya?' },
        options: [
          { en: 'Repeatedly in ONE single direction only.', id: 'Berulang-ulang dalam SATU arah saja.' },
          { en: 'Back and forth randomly.', id: 'Bolak-balik secara acak.' },
          { en: 'Only touch it once for 1 second.', id: 'Cukup disentuh sekali selama 1 detik.' },
          { en: 'Soak it in cold water.', id: 'Direndam di dalam air dingin.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Stroking in ONE direction aligns tiny magnetic particles inside the iron nail neatly together!', id: 'Menggosok SEARAH menata partikel magnet kecil di dalam besi agar berbaris rapi!' },
      },
      {
        id: 'q-m-5', chapterId: 'magnets-magnetism', type: 'application', difficulty: 'Scientist',
        question: { en: 'Why is an ELECTROMAGNET so useful for lifting cars in a scrapyard?', id: 'Mengapa ELEKTROMAGNET sangat berguna untuk mengangkat rongsokan mobil di tempat besi tua?' },
        options: [
          { en: 'Operators can turn its magnetic power ON to lift and OFF to drop the metal!', id: 'Operator bisa menyalakan gaya magnet untuk mengangkat dan MEMATIKANNYA untuk menjatuhkan besi!' },
          { en: 'It attracts plastic tires too.', id: 'Bisa menarik ban plastik juga.' },
          { en: 'It never needs electricity.', id: 'Tidak pernah membutuhkan listrik.' },
          { en: 'It works only on wooden crates.', id: 'Hanya bekerja pada peti kayu.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Switch current ON = super-strong magnet! Switch current OFF = magnetism vanishes so the scrap drops safely!', id: 'Arus ON = magnet super kuat! Arus OFF = kemagnetan hilang sehingga besi jatuh tepat di tempatnya!' },
      },
      {
        id: 'q-m-6', chapterId: 'magnets-magnetism', type: 'cambridge-enquiry', difficulty: 'Scientist',
        question: { en: 'Farah wants to test if magnetism works through thin barriers. She places a magnet UNDER a thin cardboard sheet and moves a paperclip on top. What does this prove?', id: 'Farah meletakkan magnet DI BAWAH selembar kardus tipis dan menggerakkan klip kertas di atasnya. Apa yang dibuktikan?' },
        options: [
          { en: 'Magnetic force is a non-contact force that can pass through thin non-magnetic barriers!', id: 'Gaya magnet adalah gaya tak sentuh yang mampu menembus penghalang non-magnetik tipis!' },
          { en: 'Cardboard is made of iron.', id: 'Kardus terbuat dari besi.' },
          { en: 'Paperclips move by wind.', id: 'Klip kertas bergerak karena angin.' },
          { en: 'Magnets only work when touching.', id: 'Magnet hanya bekerja jika bersentuhan langsung.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Magnetic fields pass right through air, paper, plastic, glass, and water!', id: 'Medan magnet mampu menembus udara, kertas, plastik, kaca, dan air!' },
      },
      {
        id: 'q-m-7', chapterId: 'magnets-magnetism', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Why does a freely hanging bar magnet or compass needle always align North–South?', id: 'Mengapa magnet batang yang digantung bebas atau jarum kompas selalu menunjuk Utara–Selatan?' },
        options: [
          { en: 'Because Earth itself has a giant magnetic field!', id: 'Karena Bumi sendiri memiliki medan magnet raksasa!' },
          { en: 'Because wind always blows North.', id: 'Karena angin selalu bertiup ke Utara.' },
          { en: 'Because the Sun is magnetic.', id: 'Karena Matahari menarik jarum kompas.' },
          { en: 'Because oceans push the needle.', id: 'Karena ombak laut mendorong jarum.' },
        ],
        correctIndex: 0,
        explanation: { en: 'A compass needle is a tiny magnet aligning itself with Earth’s huge geomagnetic field!', id: 'Jarum kompas adalah magnet kecil yang sejajar mengikuti medan magnet raksasa Bumi!' },
      },
      {
        id: 'q-m-8', chapterId: 'magnets-magnetism', type: 'cambridge-enquiry', difficulty: 'Master',
        question: { en: 'How can you make a homemade iron-nail electromagnet STRONGER in a Fair Test?', id: 'Bagaimana cara membuat elektromagnet buatan dari paku besi menjadi LEBIH KUAT?' },
        options: [
          { en: 'Wrap MORE coils of wire around the nail or add a second battery cell.', id: 'Menambah JUMLAH LILITAN kawat pada paku atau menambah sel baterai.' },
          { en: 'Replace the iron nail with a plastic straw.', id: 'Mengganti paku besi dengan sedotan plastik.' },
          { en: 'Disconnect the battery.', id: 'Melepaskan baterainya.' },
          { en: 'Paint the wire blue.', id: 'Mengecat kawat menjadi biru.' },
        ],
        correctIndex: 0,
        explanation: { en: 'More wire turns + higher electric current = stronger magnetic field!', id: 'Lilitan lebih banyak + arus listrik lebih kuat = medan magnet lebih kuat!' },
      },
    ],
    trueFalse: [
      { id: 'tf-m-1', statement: { en: 'Magnets attract EVERY kind of metal, including gold and aluminum.', id: 'Magnet menarik SEMUA jenis logam, termasuk emas dan aluminium.' }, isTrue: false, explanation: { en: 'FALSE! Only iron, steel, nickel, and cobalt are magnetic; gold, copper, and aluminum are NOT!', id: 'SALAH! Hanya besi, baja, nikel, dan kobalt yang magnetik; emas, tembaga, dan aluminium TIDAK!' } },
      { id: 'tf-m-2', statement: { en: 'Opposite poles (North and South) attract each other.', id: 'Kutub yang berbeda (Utara dan Selatan) saling tarik-menarik.' }, isTrue: true, explanation: { en: 'TRUE! Opposites attract, likes repel!', id: 'BENAR! Berbeda kutub tarik-menarik, senama tolak-menolak!' } },
      { id: 'tf-m-3', statement: { en: 'A magnet can still pull steel paperclips through a sheet of paper or thin glass.', id: 'Magnet tetap dapat menarik klip kertas baja menembus selembar kertas atau kaca tipis.' }, isTrue: true, explanation: { en: 'TRUE! Magnetism is a non-contact force that passes through thin non-magnetic objects.', id: 'BENAR! Gaya magnet dapat menembus benda non-magnetik tipis.' } },
      { id: 'tf-m-4', statement: { en: 'Dropping or hammering a magnet hard repeatedly makes it stronger.', id: 'Menjatuhkan atau memukul magnet keras berulang-ulang membuatnya makin kuat.' }, isTrue: false, explanation: { en: 'FALSE! Hard shocks and extreme heat scramble magnetic alignment and WEAKEN the magnet!', id: 'SALAH! Benturan keras dan panas ekstrem mengacaukan partikel magnet dan MELEMAHKANNYA!' } },
      { id: 'tf-m-5', statement: { en: 'An electromagnet stays magnetic even after you disconnect the battery.', id: 'Elektromagnet tetap bersifat magnet kuat meskipun baterai sudah dilepas.' }, isTrue: false, explanation: { en: 'FALSE! Soft-iron electromagnets are temporary — turn off the electricity and they let go!', id: 'SALAH! Elektromagnet berinti besi lunak bersifat sementara — saat listrik putus, gaya magnetnya hilang!' } },
      { id: 'tf-m-6', statement: { en: 'If you break a bar magnet in half, each piece still has both a North and South pole.', id: 'Jika magnet batang patah menjadi dua, tiap potongan tetap punya kutub Utara dan Selatan.' }, isTrue: true, explanation: { en: 'TRUE! Magnetic poles always come in North–South pairs!', id: 'BENAR! Kutub magnet selalu berpasangan Utara–Selatan!' } },
    ],
    matchPairs: [
      { id: 'm-m-1', left: { en: 'North + South (U + S)', id: 'Utara + Selatan (U + S)' }, right: { en: 'Attract (Tarik-menarik)', id: 'Tarik-menarik (Attract)' } },
      { id: 'm-m-2', left: { en: 'North + North (U + U)', id: 'Utara + Utara (U + U)' }, right: { en: 'Repel (Tolak-menolak)', id: 'Tolak-menolak (Repel)' } },
      { id: 'm-m-3', left: { en: 'Magnetic Metals', id: 'Logam Magnetik' }, right: { en: 'Iron, Steel, Nickel, Cobalt', id: 'Besi, Baja, Nikel, Kobalt' } },
      { id: 'm-m-4', left: { en: 'Non-Magnetic Metals', id: 'Logam Non-Magnetik' }, right: { en: 'Aluminum, Copper, Gold', id: 'Aluminium, Tembaga, Emas' } },
      { id: 'm-m-5', left: { en: 'Compass (Kompas)', id: 'Kompas' }, right: { en: 'Aligns with Earth’s magnetic field', id: 'Mengikuti medan magnet Bumi' } },
      { id: 'm-m-6', left: { en: 'Electromagnet', id: 'Elektromagnet' }, right: { en: 'Temporary magnet powered by electricity', id: 'Magnet sementara bertenaga listrik' } },
    ],
  },
  {
    id: 'energy-heat-space',
    number: 11,
    grade: 6,
    strand: 'matter-earth',
    slug: 'energy-heat-space',
    title: {
      en: 'Energy, Heat & Space Physics',
      id: 'Energi, Kalor & Fisika Tata Surya',
    },
    subtitle: {
      en: 'Transform energy, trace heat conduction/convection/radiation, and explore Earth’s rotation, seasons & Solar System!',
      id: 'Ubah bentuk energi, lacak perpindahan panas konduksi/konveksi/radiasi, dan jelajahi rotasi Bumi, musim & Tata Surya!',
    },
    gradeTag: {
      en: 'Grade 6 • Cambridge Stage 6 Earth & Space',
      id: 'Kelas 6 SD • IPAS Energi & Antariksa (Fase C)',
    },
    merdekaRef: {
      en: 'Kurikulum Merdeka IPAS Kelas 4–6: Energy Transformation, Heat Transfer & Exploring Earth and Space',
      id: 'Kurikulum Merdeka IPAS Kelas 4–6: Transformasi Energi, Perpindahan Kalor & Bumi dan Antariksa',
    },
    cambridgeRef: {
      en: 'Cambridge Primary Physics: Energy Transfers, Thermal Conductors, Earth Rotation/Orbit & Solar System',
      id: 'Cambridge Primary Physics: Transformasi Energi, Konduktor Panas, Rotasi/Revolusi Bumi & Tata Surya',
    },
    image: '/images/ch6-energy-space.jpg',
    themeColor: '#1D3E63',
    accentBg: 'from-[#224E7A] to-[#D95B24]',
    badgeBg: 'bg-[#E3ECFA] text-[#1D3E63] border-[#224E7A]',
    emoji: '🪐',
    learningGoals: [
      { en: 'Trace energy transformations (e.g. Solar → Electrical → Light + Sound + Heat) knowing energy is conserved.', id: 'Melacak perubahan energi (misal Surya → Listrik → Cahaya + Bunyi + Panas) sesuai kekekalan energi.' },
      { en: 'Distinguish renewable energy (solar, wind, hydro) from non-renewable fossil fuels.', id: 'Membedakan energi terbarukan (surya, angin, air) dari bahan bakar fosil tak terbarukan.' },
      { en: 'Compare the 3 heat transfer methods: Conduction (Konduksi), Convection (Konveksi), and Radiation (Radiasi).', id: 'Membandingkan 3 cara perpindahan kalor: Konduksi, Konveksi, dan Radiasi.' },
      { en: 'Explain how Earth’s 24-hour ROTATION causes Day & Night, and Earth’s 365-day tilted ORBIT (Revolution) causes Seasons!', id: 'Menjelaskan ROTASI Bumi 24 jam penyebab Siang & Malam serta REVOLUSI Bumi 365 hari penyebab Musim!' },
    ],
    concepts: [
      {
        id: 'es-1',
        title: { en: 'Energy Transformations & Renewable Power', id: 'Transformasi Energi & Energi Terbarukan' },
        badge: { en: 'Core Concept 1', id: 'Konsep Inti 1' },
        body: {
          en: 'Energy is the ability to do work or make changes! Scientists know a magical rule: Energy CANNOT be created or destroyed — it only TRANSFORMS from one form to another! (Chemical in food → Kinetic when you run; Electrical → Kinetic in a fan; Solar → Electrical in a solar panel). RENEWABLE energy (sun, wind, water, geothermal) naturally refills and keeps Earth clean!',
          id: 'Energi adalah kemampuan melakukan usaha atau perubahan! Ada aturan hebat sains: Energi TIDAK dapat diciptakan atau dimusnahkan — energi hanya BERUBAH BENTUK! (Kimia pada makanan → Gerak saat berlari; Listrik → Gerak pada kipas angin; Surya → Listrik pada panel surya). Energi TERBARUKAN (matahari, angin, air, panas bumi) selalu tersedia alami dan ramah lingkungan!',
        },
        realWorldExample: {
          en: 'When you switch on a smartphone, Chemical energy in the battery → Electrical energy → Light (screen) + Sound (speaker) + a little Thermal (heat) energy!',
          id: 'Saat menyalakan ponsel, energi Kimia di baterai → energi Listrik → Cahaya (layar) + Bunyi (speaker) + sedikit energi Panas!',
        },
        funFact: {
          en: 'Photosynthesis in green leaves is nature’s own solar panel — turning Light energy from the Sun into stored Chemical energy in food!',
          id: 'Fotosintesis di daun hijau adalah panel surya alami — mengubah energi Cahaya Matahari menjadi energi Kimia makanan!',
        },
        quickCheck: {
          question: {
            en: 'What is the main energy transformation inside an electric blender?',
            id: 'Apa perubahan energi utama di dalam blender listrik?',
          },
          options: [
            { en: 'Electrical energy → Kinetic (movement) + Sound energy.', id: 'Energi listrik → Energi gerak (kinetik) + Energi bunyi.' },
            { en: 'Light energy → Chemical energy.', id: 'Energi cahaya → Energi kimia.' },
            { en: 'Sound energy → Solar energy.', id: 'Energi bunyi → Energi surya.' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Electricity spins the motor blades (Kinetic energy) and produces whirring Sound energy!',
            id: 'Listrik memutar pisau motor (Energi gerak) sekaligus menghasilkan Energi bunyi!',
          },
        },
      },
      {
        id: 'es-2',
        title: { en: '3 Ways Heat Moves: Conduction, Convection & Radiation', id: '3 Cara Perpindahan Panas: Konduksi, Konveksi & Radiasi' },
        badge: { en: 'Heat Physics', id: 'Fisika Kalor' },
        body: {
          en: 'Heat (Thermal Energy) ALWAYS flows from WARMER objects to COOLER objects in 3 ways! (1) CONDUCTION (Konduksi): heat passes through SOLIDS without particles moving places (like a metal spoon heating up in hot soup!). (2) CONVECTION (Konveksi): warm liquids or gases rise while cool ones sink in a circulating current (boiling water, sea breezes!). (3) RADIATION (Radiasi): heat travels as invisible waves even through empty SPACE (sunshine warming your face!).',
          id: 'Kalor (Energi Panas) SELALU mengalir dari benda PANAS ke benda DINGIN lewat 3 cara! (1) KONDUKSI: panas merambat lewat benda PADAT tanpa perpindahan partikelnya (sendok logam memanas di sup panas!). (2) KONVEKSI: zat cair atau gas panas naik dan yang dingin turun membentuk aliran (air mendidih, angin laut!). (3) RADIASI: panas memancar sebagai gelombang bahkan melewati ruang HAMPA (panas Matahari sampai ke Bumi!).',
        },
        realWorldExample: {
          en: 'Cooking pots have METAL bottoms (thermal conductor to heat food quickly) and PLASTIC or WOOD handles (thermal insulator so you do not burn your hand)!',
          id: 'Panci masak beralas LOGAM (konduktor panas agar masakan cepat matang) dan bergagang PLASTIK/KAYU (isolator panas agar tangan tak terbakar)!',
        },
        funFact: {
          en: 'A thermos flask fights ALL three heat transfers using shiny walls (blocks radiation), plastic lid (blocks conduction), and a vacuum gap (blocks convection)!',
          id: 'Termos air panas melawan SEMUA perpindahan kalor dengan dinding mengilap (cegah radiasi), tutup plastik (cegah konduksi), dan ruang hampa (cegah konveksi)!',
        },
      },
      {
        id: 'es-3',
        title: { en: 'Earth’s Rotation (Day & Night) vs. Orbit (Year & Seasons)', id: 'Rotasi Bumi (Siang-Malam) vs. Revolusi (Tahun & Musim)' },
        badge: { en: 'Cambridge Space', id: 'Antariksa Cambridge' },
        body: {
          en: 'Earth spins like a tilted spinning top on its invisible AXIS once every 24 hours — this ROTATION causes DAY (side facing the Sun) and NIGHT (side facing away), and makes the Sun appear to rise in the East and set in the West! At the same time, Earth ORBITS (revolves around) the Sun once every 365¼ days (1 year). Because Earth’s axis is tilted at 23.5°, different hemispheres tilt toward or away from the Sun, creating the SEASONS!',
          id: 'Bumi berputar pada porosnya seperti gasing miring setiap 24 jam — ROTASI ini menyebabkan SIANG (sisi menghadap Matahari) dan MALAM (sisi membelakangi), serta gerak semu Matahari terbit di Timur dan terbenam di Barat! Bersamaan dengan itu, Bumi mengelilingi Matahari (REVOLUSI) selama 365¼ hari (1 tahun). Karena poros Bumi miring 23,5°, belahan Bumi mengalami pergantian MUSIM!',
        },
        realWorldExample: {
          en: 'Indonesia sits right along the Equator! That is why Indonesia enjoys warm tropical sunshine year-round with two main seasons: Rainy (Hujan) and Dry (Kemarau)!',
          id: 'Indonesia terletak tepat di garis Khatulistiwa! Makanya Indonesia hangat sepanjang tahun dengan dua musim utama: Hujan dan Kemarau!',
        },
        funFact: {
          en: 'Earth is zooming around the Sun at an astonishing 107,000 kilometers per hour right now — yet we do not feel dizzy because everything moves smoothly with us!',
          id: 'Saat ini Bumi melesat mengelilingi Matahari secepat 107.000 km/jam — kita tidak merasa pusing karena udara dan semua benda ikut bergerak mulus bersama Bumi!',
        },
        quickCheck: {
          question: {
            en: 'Why does the Sun look like it moves across the sky from East to West every day?',
            id: 'Mengapa Matahari tampak bergerak melintasi langit dari Timur ke Barat setiap hari?',
          },
          options: [
            { en: 'Because Earth is rotating (spinning) from West to East!', id: 'Karena Bumi berotasi (berputar pada porosnya) dari Barat ke Timur!' },
            { en: 'Because the Sun orbits around Earth every 24 hours.', id: 'Karena Matahari mengelilingi Bumi setiap 24 jam.' },
            { en: 'Because wind pushes the Sun.', id: 'Karena angin mendorong Matahari.' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'The Sun does not orbit Earth — Earth’s own West-to-East spin creates the apparent East-to-West motion of the Sun!',
            id: 'Matahari tidak mengelilingi Bumi — rotasi Bumi dari Barat ke Timur menciptakan gerak semu Matahari dari Timur ke Barat!',
          },
        },
      },
      {
        id: 'es-4',
        title: { en: 'Our Solar System & Gravity in Space', id: 'Tata Surya Kita & Gravitasi di Antariksa' },
        badge: { en: 'Cosmic Journey', id: 'Jelajah Kosmos' },
        body: {
          en: 'Our Solar System has ONE star (the Sun) and 8 planets kept in curved elliptical orbits by the Sun’s enormous GRAVITY: Mercury, Venus, Earth, Mars (the 4 rocky inner planets) and Jupiter, Saturn, Uranus, Neptune (the 4 giant outer planets)! Meanwhile, our Moon orbits Earth every ~29.5 days, showing changing Moon Phases (New Moon → Crescent → Full Moon)!',
          id: 'Tata Surya kita memiliki SATU bintang (Matahari) dan 8 planet yang tetap berada pada orbit elips berkat GRAVITASI Matahari yang sangat besar: Merkurius, Venus, Bumi, Mars (4 planet dalam berbatu) dan Jupiter, Saturnus, Uranus, Neptunus (4 planet luar raksasa)! Sementara Bulan mengelilingi Bumi setiap ~29,5 hari sehingga tampak fase Bulan (Bulan Baru → Sabit → Purnama)!',
        },
        realWorldExample: {
          en: 'Mnemonic in English: "My Very Excited Mother Just Served Us Noodles!" (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune)!',
          id: 'Jembatan keledai urutan planet: Me-Ve-Bu-Ma-Ju-Sa-U-Nep (Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus)!',
        },
        funFact: {
          en: 'Venus is hotter than Mercury even though Mercury is closer to the Sun, because Venus has a super-thick blanket of heat-trapping clouds!',
          id: 'Venus lebih panas daripada Merkurius meski Merkurius lebih dekat Matahari, karena atmosfer tebal Venus memerangkap panas!',
        },
      },
    ],
    videos: [
      {
        id: 'vid-heat-transfer',
        youtubeId: 'Atnjo7dD_bA',
        title: {
          en: 'Heat Transfer — Conduction, Convection & Radiation',
          id: 'Perpindahan Kalor — Konduksi, Konveksi & Radiasi',
        },
        channel: 'Science Classroom Animation',
        duration: '3 min',
        summary: {
          en: 'Watch crystal-clear animations of how heat travels through metal handles, boiling soup currents, and glowing campfire rays!',
          id: 'Tonton animasi jernih tentang perpindahan panas melalui gagang logam, arus air mendidih, dan pancaran api unggun!',
        },
        watchQuestions: [
          { en: 'Which type of heat transfer happens when touching a hot metal pan?', id: 'Perpindahan panas jenis apa yang terjadi saat menyentuh wajan logam panas?' },
          { en: 'In convection, does warm air/water rise or sink?', id: 'Pada konveksi, apakah udara/air hangat naik atau turun?' },
          { en: 'How does heat from the Sun cross empty space to reach Earth?', id: 'Bagaimana panas Matahari melintasi ruang hampa untuk sampai ke Bumi?' },
        ],
      },
      {
        id: 'vid-solar-binocs',
        youtubeId: 'w36yxLgwUOc',
        title: {
          en: 'The Solar System — Planets, Orbits & Space Physics!',
          id: 'Tata Surya — Planet, Orbit & Fisika Antariksa!',
        },
        channel: 'Peekaboo Kidz (The Dr. Binocs Show)',
        duration: '4 min',
        summary: {
          en: 'Blast off with Dr. Binocs to visit all 8 planets orbiting the Sun and learn awesome facts about each world!',
          id: 'Meluncur ke luar angkasa bersama Dr. Binocs mengunjungi ke-8 planet yang mengorbit Matahari!',
        },
        watchQuestions: [
          { en: 'Which 4 planets are small and rocky, and which 4 are outer giants?', id: 'Planet mana yang termasuk 4 planet dalam berbatu, dan mana 4 planet luar raksasa?' },
          { en: 'Which planet is famous for its huge icy rings?', id: 'Planet manakah yang terkenal dengan cincin esnya yang megah?' },
          { en: 'What invisible force keeps all 8 planets orbiting the Sun?', id: 'Gaya tak terlihat apa yang menjaga ke-8 planet tetap mengorbit Matahari?' },
        ],
      },
    ],
    fairTest: {
      investigationTitle: {
        en: 'Best Thermal Insulator Cup Fair Test',
        id: 'Uji Adil Isolator Panas Terbaik untuk Minuman Hangat',
      },
      question: {
        en: 'Which material keeps a cup of warm cocoa hot for the longest time?',
        id: 'Bahan pembungkus manakah yang menjaga secangkir cokelat hangat tetap panas paling lama?',
      },
      changeVar: {
        en: 'Material wrapping the cup (wool fleece, bubble wrap, paper, aluminum foil, no wrap)',
        id: 'Bahan pembungkus gelas (kain wol, bubble wrap, kertas, aluminium foil, tanpa bungkus)',
      },
      measureVar: {
        en: 'Water temperature (°C) recorded every 5 minutes using a thermometer',
        id: 'Suhu air (°C) yang diukur tiap 5 menit memakai termometer',
      },
      keepSameVars: [
        { en: 'Same starting water temperature (60°C) and volume (200 mL)', id: 'Suhu awal air (60°C) dan volume air (200 mL) yang sama' },
        { en: 'Identical cups placed in the same room', id: 'Gelas identik diletakkan di ruangan yang sama' },
        { en: 'Same lid covering every cup', id: 'Penutup gelas yang sama pada semua cangkir' },
      ],
      predictionPrompt: {
        en: 'I predict wool fleece traps tiny pockets of air and will show the smallest temperature drop!',
        id: 'Aku memprediksi kain wol memerangkap rongga udara sehingga penurunan suhunya paling kecil!',
      },
      conclusion: {
        en: 'Materials that trap air (like wool and foam) are excellent THERMAL INSULATORS, slowing heat loss to the cooler room!',
        id: 'Bahan yang memerangkap udara (seperti wol dan busa) adalah ISOLATOR PANAS hebat yang memperlambat hilangnya panas!',
      },
    },
    vocab: [
      { termEn: 'Energy Transformation', termId: 'Transformasi Energi', pronunciation: '/ˈen.ə.dʒi/', definition: { en: 'Changing energy from one form into another (e.g. electrical to light).', id: 'Perubahan bentuk energi dari satu wujud ke wujud lainnya.' }, example: { en: 'Solar panels transform light energy into electrical energy.', id: 'Panel surya mengubah energi cahaya menjadi listrik.' }, emoji: '🔋' },
      { termEn: 'Renewable Energy', termId: 'Energi Terbarukan', pronunciation: '/rɪˈnjuː.ə.bəl/', definition: { en: 'Clean energy from natural sources that never run out (sun, wind, water).', id: 'Energi bersih dari sumber alam yang tidak habis (surya, angin, air).' }, example: { en: 'Wind turbines generate renewable energy.', id: 'Turbin angin menghasilkan energi terbarukan.' }, emoji: '🌬️' },
      { termEn: 'Conduction', termId: 'Konduksi', pronunciation: '/kənˈdʌk.ʃən/', definition: { en: 'Heat transfer through solids via direct touching of particles.', id: 'Perpindahan panas lewat zat padat tanpa perpindahan partikelnya.' }, example: { en: 'A metal spoon gets hot in soup by conduction.', id: 'Sendok logam memanas dalam sup karena konduksi.' }, emoji: '🥄' },
      { termEn: 'Convection', termId: 'Konveksi', pronunciation: '/kənˈvek.ʃən/', definition: { en: 'Heat transfer in liquids or gases as warm fluid rises and cool fluid sinks.', id: 'Perpindahan panas pada zat cair atau gas disertai aliran partikelnya.' }, example: { en: 'Boiling water circulates by convection.', id: 'Air mendidih berputar karena konveksi.' }, emoji: '🍲' },
      { termEn: 'Radiation', termId: 'Radiasi', pronunciation: '/ˌreɪ.diˈeɪ.ʃən/', definition: { en: 'Heat transfer by invisible waves needing NO medium (works in space!).', id: 'Perpindahan panas berupa pancaran gelombang tanpa zat perantara.' }, example: { en: 'Sunlight warms Earth through radiation.', id: 'Cahaya Matahari menghangatkan Bumi lewat radiasi.' }, emoji: '☀️' },
      { termEn: 'Rotation', termId: 'Rotasi Bumi', pronunciation: '/rəʊˈteɪ.ʃən/', definition: { en: 'Earth spinning on its own axis once every 24 hours, causing day and night.', id: 'Perputaran Bumi pada porosnya selama 24 jam, menyebabkan siang dan malam.' }, example: { en: 'Rotation makes the Sun appear to rise and set.', id: 'Rotasi menyebabkan Matahari tampak terbit dan terbenam.' }, emoji: '🌍' },
      { termEn: 'Orbit / Revolution', termId: 'Orbit / Revolusi', pronunciation: '/ˈɔː.bɪt/', definition: { en: 'Earth’s yearly path around the Sun (365¼ days), causing seasons with axial tilt.', id: 'Peredaran Bumi mengelilingi Matahari (365¼ hari), menyebabkan pergantian musim.' }, example: { en: 'One full orbit of Earth around the Sun equals one year.', id: 'Satu kali revolusi Bumi mengelilingi Matahari sama dengan satu tahun.' }, emoji: '🛸' },
      { termEn: 'Thermal Insulator', termId: 'Isolator Panas', pronunciation: '/ˈθɜː.məl/', definition: { en: 'A material that slows down heat transfer (wood, wool, plastic).', id: 'Bahan yang menghambat perpindahan panas (kayu, wol, plastik).' }, example: { en: 'Wooden pot handles are thermal insulators.', id: 'Gagang panci kayu adalah isolator panas.' }, emoji: '🧤' },
    ],
    quiz: [
      {
        id: 'q-es-1', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Which energy transformation occurs in a Solar Panel?', id: 'Perubahan energi apakah yang terjadi pada Panel Surya?' },
        options: [
          { en: 'Light (Solar) energy → Electrical energy', id: 'Energi cahaya (surya) → Energi listrik' },
          { en: 'Sound energy → Kinetic energy', id: 'Energi bunyi → Energi gerak' },
          { en: 'Electrical energy → Chemical energy', id: 'Energi listrik → Energi kimia' },
          { en: 'Magnetic energy → Sound energy', id: 'Energi magnet → Energi bunyi' },
        ],
        correctIndex: 0,
        explanation: { en: 'Solar panels capture sunlight and convert it directly into clean electrical energy!', id: 'Panel surya menangkap cahaya Matahari dan mengubahnya langsung menjadi energi listrik bersih!' },
      },
      {
        id: 'q-es-2', chapterId: 'energy-heat-space', type: 'application', difficulty: 'Explorer',
        question: { en: 'A metal spoon left standing in hot bakso soup becomes hot at the handle. Which heat transfer is this?', id: 'Sendok logam yang dibiarkan dalam kuah bakso panas ikut memanas hingga gagangnya. Ini perpindahan panas secara...' },
        options: [
          { en: 'Conduction (Konduksi)', id: 'Konduksi (Conduction)' },
          { en: 'Convection (Konveksi)', id: 'Konveksi (Convection)' },
          { en: 'Radiation (Radiasi)', id: 'Radiasi (Radiation)' },
          { en: 'Reflection (Pemantulan)', id: 'Pemantulan (Reflection)' },
        ],
        correctIndex: 0,
        explanation: { en: 'Heat passes directly through the solid metal spoon from hot end to cool end by CONDUCTION!', id: 'Panas merambat langsung melalui logam padat dari ujung panas ke ujung dingin secara KONDUKSI!' },
      },
      {
        id: 'q-es-3', chapterId: 'energy-heat-space', type: 'application', difficulty: 'Scientist',
        question: { en: 'When you warm your hands near a glowing campfire without touching the flames, how does the warmth reach your palms?', id: 'Saat menghangatkan tangan di dekat api unggun tanpa menyentuh api, bagaimana panas sampai ke telapak tanganmu?' },
        options: [
          { en: 'Radiation (Radiasi)', id: 'Radiasi (Radiation)' },
          { en: 'Conduction through air', id: 'Konduksi melalui kayu' },
          { en: 'Gravity', id: 'Gravitasi' },
          { en: 'Magnetism', id: 'Kemagnetan' },
        ],
        correctIndex: 0,
        explanation: { en: 'Warmth travels sideways from a campfire (and across space from the Sun) via infrared RADIATION waves!', id: 'Panas api unggun (dan Matahari melewati ruang hampa) memancar sebagai gelombang RADIASI!' },
      },
      {
        id: 'q-es-4', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Explorer',
        question: { en: 'What causes DAY and NIGHT on Earth every 24 hours?', id: 'Apa penyebab terjadinya SIANG dan MALAM di Bumi setiap 24 jam?' },
        options: [
          { en: 'Earth’s ROTATION spinning on its own axis.', id: 'ROTASI Bumi berputar pada porosnya sendiri.' },
          { en: 'The Moon blocking the Sun every night.', id: 'Bulan menutupi Matahari setiap malam.' },
          { en: 'Earth orbiting the Sun every day.', id: 'Bumi mengelilingi Matahari setiap hari.' },
          { en: 'The Sun turning off at bedtime.', id: 'Matahari padam saat malam.' },
        ],
        correctIndex: 0,
        explanation: { en: 'As Earth spins once every 24 hours, one half faces the Sun (Day) while the other half faces away (Night)!', id: 'Saat Bumi berotasi tiap 24 jam, separuh menghadap Matahari (Siang) dan separuh membelakangi (Malam)!' },
      },
      {
        id: 'q-es-5', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Scientist',
        question: { en: 'Which TWO factors together cause the 4 seasons (Summer, Autumn, Winter, Spring) in non-equatorial regions?', id: 'DUA faktor manakah yang bersama-sama menyebabkan 4 musim di wilayah subtropis/sedang?' },
        options: [
          { en: 'Earth’s tilted axis (23.5°) AND Earth’s yearly orbit (revolution) around the Sun.', id: 'Kemiringan poros Bumi (23,5°) DAN revolusi Bumi mengelilingi Matahari.' },
          { en: 'Clouds and ocean waves.', id: 'Awan dan ombak laut.' },
          { en: 'Only the Moon’s phases.', id: 'Hanya fase Bulan.' },
          { en: 'Earth changing its distance wildly every week.', id: 'Bumi berubah jarak drastis setiap minggu.' },
        ],
        correctIndex: 0,
        explanation: { en: 'When the Northern Hemisphere tilts toward the Sun it gets more direct sunlight (Summer), while the Southern Hemisphere has Winter!', id: 'Saat Belahan Utara condong ke Matahari terjadi Musim Panas, sementara Belahan Selatan mengalami Musim Dingin!' },
      },
      {
        id: 'q-es-6', chapterId: 'energy-heat-space', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Which list shows ONLY renewable energy sources?', id: 'Daftar manakah yang HANYA berisi sumber energi terbarukan?' },
        options: [
          { en: 'Solar, Wind, Hydroelectric (water)', id: 'Surya (Matahari), Angin, Tenaga Air' },
          { en: 'Coal, Petrol, Natural Gas', id: 'Batu bara, Bensin, Gas alam' },
          { en: 'Solar, Coal, Diesel', id: 'Surya, Batu bara, Solar' },
          { en: 'Oil, Plastic, Wood charcoal', id: 'Minyak bumi, Plastik, Arang' },
        ],
        correctIndex: 0,
        explanation: { en: 'Sun, wind, and flowing water naturally replenish and produce clean energy!', id: 'Matahari, angin, dan aliran air selalu terbarukan secara alami serta bersih!' },
      },
      {
        id: 'q-es-7', chapterId: 'energy-heat-space', type: 'application', difficulty: 'Scientist',
        question: { en: 'Why do sea breezes blow from the cool ocean toward the warm land during sunny afternoons?', id: 'Mengapa angin laut bertiup dari laut yang sejuk menuju daratan yang panas pada siang hari?' },
        options: [
          { en: 'Convection — warm air above land rises, and cooler air from the sea flows in to replace it!', id: 'Konveksi — udara hangat di darat naik, lalu udara sejuk dari laut mengalir menggantikannya!' },
          { en: 'Conduction through ocean water.', id: 'Konduksi lewat air laut.' },
          { en: 'Magnetism in sand.', id: 'Kemagnetan pada pasir.' },
          { en: 'Refraction of waves.', id: 'Pembiasan ombak.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Sea breezes and land breezes are giant natural CONVECTION currents in Earth’s atmosphere!', id: 'Angin laut dan angin darat adalah contoh arus KONVEKSI alami raksasa di atmosfer Bumi!' },
      },
      {
        id: 'q-es-8', chapterId: 'energy-heat-space', type: 'cambridge-enquiry', difficulty: 'Master',
        question: { en: 'Which planet is the LARGEST in our Solar System, and which invisible force keeps all 8 planets in orbit?', id: 'Planet manakah yang TERBESAR di Tata Surya, dan gaya apa yang menjaga ke-8 planet tetap di orbitnya?' },
        options: [
          { en: 'Jupiter; kept in orbit by the Sun’s Gravity.', id: 'Jupiter; dijaga di orbitnya oleh Gravitasi Matahari.' },
          { en: 'Mars; kept in orbit by Friction.', id: 'Mars; dijaga di orbitnya oleh Gaya Gesek.' },
          { en: 'Saturn; kept in orbit by Air Resistance.', id: 'Saturnus; dijaga di orbitnya oleh Hambatan Udara.' },
          { en: 'Earth; kept in orbit by Electricity.', id: 'Bumi; dijaga di orbitnya oleh Listrik.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Jupiter is the largest gas giant, and the Sun’s massive gravitational pull holds all 8 planets in orbit!', id: 'Jupiter adalah planet gas terbesar, dan gravitasi Matahari yang luar biasa menjaga semua planet tetap mengorbit!' },
      },
    ],
    trueFalse: [
      { id: 'tf-es-1', statement: { en: 'Heat naturally flows from a COLD ice cube into a HOT mug of tea.', id: 'Kalor mengalir secara alami dari es batu DINGIN ke teh PANAS.' }, isTrue: false, explanation: { en: 'FALSE! Heat ALWAYS flows from WARMER to COOLER objects (from hot tea into the ice cube)!', id: 'SALAH! Kalor SELALU mengalir dari benda PANAS ke benda DINGIN (dari teh panas ke es batu)!' } },
      { id: 'tf-es-2', statement: { en: 'Sunlight reaches Earth through empty space by RADIATION.', id: 'Panas Matahari sampai ke Bumi melewati ruang hampa secara RADIASI.' }, isTrue: true, explanation: { en: 'TRUE! Radiation is the only heat transfer method that needs no solid, liquid, or gas medium!', id: 'BENAR! Radiasi adalah satu-satunya perpindahan panas tanpa memerlukan zat perantara!' } },
      { id: 'tf-es-3', statement: { en: 'Earth takes 24 hours to orbit all the way around the Sun.', id: 'Bumi membutuhkan 24 jam untuk mengelilingi Matahari satu kali penuh.' }, isTrue: false, explanation: { en: 'FALSE! 24 hours is one ROTATION (spin on axis); one ORBIT around the Sun takes 365¼ days (1 year)!', id: 'SALAH! 24 jam adalah satu ROTASI pada porosnya; satu REVOLUSI mengelilingi Matahari butuh 365¼ hari (1 tahun)!' } },
      { id: 'tf-es-4', statement: { en: 'Wind turbines convert Kinetic energy of moving air into Electrical energy.', id: 'Turbin angin mengubah energi Gerak (kinetik) udara menjadi energi Listrik.' }, isTrue: true, explanation: { en: 'TRUE! Moving wind spins turbine blades connected to a generator producing clean electricity!', id: 'BENAR! Angin memutar bilah turbin yang menggerakkan generator penghasil listrik bersih!' } },
      { id: 'tf-es-5', statement: { en: 'Cooking pot handles are made of wood or plastic because they are good thermal insulators.', id: 'Gagang panci terbuat dari kayu atau plastik karena keduanya isolator panas yang baik.' }, isTrue: true, explanation: { en: 'TRUE! Thermal insulators slow heat transfer so your fingers stay safe!', id: 'BENAR! Isolator panas menghambat rambatan panas agar tanganmu aman!' } },
      { id: 'tf-es-6', statement: { en: 'Energy disappears completely after we use it in a flashlight.', id: 'Energi musnah sepenuhnya setelah dipakai menyalakan senter.' }, isTrue: false, explanation: { en: 'FALSE! Energy is never destroyed — chemical battery energy transforms into light and heat!', id: 'SALAH! Energi tidak musnah — energi kimia baterai berubah menjadi energi cahaya dan panas!' } },
    ],
    matchPairs: [
      { id: 'm-es-1', left: { en: 'Conduction (Konduksi)', id: 'Konduksi (Conduction)' }, right: { en: 'Heat through solid metal spoon', id: 'Panas merambat di sendok logam padat' } },
      { id: 'm-es-2', left: { en: 'Convection (Konveksi)', id: 'Konveksi (Convection)' }, right: { en: 'Boiling soup & sea breeze currents', id: 'Air mendidih & arus angin laut' } },
      { id: 'm-es-3', left: { en: 'Radiation (Radiasi)', id: 'Radiasi (Radiation)' }, right: { en: 'Sun’s warmth crossing empty space', id: 'Panas Matahari melintasi ruang hampa' } },
      { id: 'm-es-4', left: { en: 'Earth Rotation (24h)', id: 'Rotasi Bumi (24 jam)' }, right: { en: 'Causes Day & Night cycle', id: 'Menyebabkan pergantian Siang & Malam' } },
      { id: 'm-es-5', left: { en: 'Earth Revolution (365d)', id: 'Revolusi Bumi (365 hari)' }, right: { en: 'Causes Year & Seasons with tilt', id: 'Menyebabkan Tahun & Pergantian Musim' } },
      { id: 'm-es-6', left: { en: 'Solar Panel (Panel Surya)', id: 'Panel Surya' }, right: { en: 'Light Energy → Electrical Energy', id: 'Energi Cahaya → Energi Listrik' } },
    ],
  },
];
