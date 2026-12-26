import { Chapter } from '../types/curriculum';

export const CHAPTER_10_ELECTRICITY: Chapter = {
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
    en: 'Build glowing series, parallel & mixed circuits, read Cambridge symbols, test conductors vs. insulators, and save electrical energy!',
    id: 'Rakit rangkaian seri, paralel & campuran menyala, baca simbol standar Cambridge, uji konduktor vs. isolator, dan hemat energi listrik!',
  },
  gradeTag: {
    en: 'Grade 6 • Merdeka IPAS Kls 6 × Cambridge Stage 6 Physics',
    id: 'Kelas 6 SD • Kurikulum Merdeka × Cambridge Stage 6',
  },
  merdekaRef: {
    en: 'Kurikulum Merdeka IPAS Kelas 5 Bab 3 & Kelas 6 Bab 6: Energi Listrik, Rangkaian Seri–Paralel–Campuran, Pembangkit & Hemat Listrik',
    id: 'Kurikulum Merdeka IPAS Kelas 5 Bab 3 & Kelas 6 Bab 6: Energi Listrik, Rangkaian Seri–Paralel–Campuran & Hemat Energi',
  },
  cambridgeRef: {
    en: 'Cambridge Primary Science (0097) 4Pe.01–04, 6Pe.01–02 & TWSa: Complete Circuits, Conductors, Symbols, Series vs. Parallel & Fair Tests',
    id: 'Cambridge Primary Science (0097) 4Pe & 6Pe: Rangkaian Tertutup, Konduktor/Isolator, Simbol Diagram, Seri vs. Paralel & Uji Adil',
  },
  image: '/images/ch4-electricity.jpg',
  themeColor: '#D95B24',
  accentBg: 'from-[#F5B82E] to-[#24527E]',
  badgeBg: 'bg-[#FFF3CC] text-[#8E5300] border-[#D98B1E]',
  emoji: '⚡',
  learningGoals: [
    {
      en: 'Build complete closed circuits using cells/batteries (+ to − alignment), switches, wires, and lamps — and diagnose open-circuit faults.',
      id: 'Merakit rangkaian tertutup lengkap dengan baterai (posisi + ke − benar), sakelar, kabel, dan lampu — serta mendiagnosis rangkaian putus.',
    },
    {
      en: 'Classify electrical CONDUCTORS (metals, graphite, salty water) vs. INSULATORS (PVC plastic, rubber, glass, dry wood) and follow home electrical safety rules.',
      id: 'Mengelompokkan KONDUKTOR listrik (logam, grafit, air mineral) vs. ISOLATOR (plastik, karet, kaca, kayu kering) serta menerapkan keselamatan listrik.',
    },
    {
      en: 'Draw and interpret universal Cambridge 6Pe.01 circuit diagrams using standard symbols (cell, battery, lamp, open/closed switch, buzzer, motor).',
      id: 'Membaca dan menggambar diagram rangkaian standar global Cambridge 6Pe.01 (sel, baterai, lampu, sakelar, bel, motor).',
    },
    {
      en: 'Compare Series, Parallel, and Mixed circuits — predicting brightness changes and what happens when one bulb breaks!',
      id: 'Membandingkan rangkaian Seri, Paralel, dan Campuran — memprediksi kecerahan lampu serta efek saat satu lampu putus!',
    },
    {
      en: 'Trace electricity from Indonesian power plants (PLTA, PLTS, PLTB) to homes and apply LED energy-saving habits.',
      id: 'Melacak perjalanan listrik dari pembangkit (PLTA, PLTS, PLTB) ke rumah serta menerapkan kebiasaan hemat listrik dengan lampu LED.',
    },
  ],
  concepts: [
    // =========================================================================
    // LESSON 1 — COMPLETE CIRCUITS, CELLS VS BATTERIES & SWITCHES
    // =========================================================================
    {
      id: 'e-1',
      title: {
        en: '1. Complete Closed Circuits, Cells vs. Batteries & Switches',
        id: '1. Rangkaian Tertutup, Sel vs. Baterai & Cara Kerja Sakelar',
      },
      badge: { en: 'Core Circuit Rules', id: 'Dasar Rangkaian Listrik' },
      standardTag: {
        en: 'Cambridge 4Pe.01–03 • Merdeka IPAS Kls 5–6',
        id: 'Cambridge 4Pe.01–03 • Merdeka IPAS Kls 5–6',
      },
      body: {
        en: 'Electric current is a continuous stream of tiny negatively charged particles called ELECTRONS flowing through conducting wires! Electricity ONLY flows around a COMPLETE (CLOSED) CIRCUIT with zero gaps — break the path anywhere and every electron stops instantly! Power comes from a CELL (one single 1.5V unit) or a BATTERY (two or more cells connected head-to-tail: Positive `+` touching Negative `−`). A SWITCH works just like a tiny metal drawbridge: closing it completes the loop (ON), while opening it creates an air gap that stops current safely (OFF)!',
        id: 'Arus listrik adalah aliran terus-menerus partikel bermuatan sangat kecil bernama ELEKTRON di dalam kawat penghantar! Listrik HANYA mengalir pada RANGKAIAN TERTUTUP tanpa celah sedikit pun — begitu satu titik terputus, seluruh arus langsung berhenti! Sumber dayanya berasal dari SEL (satu unit 1,5V) atau BATERAI (dua atau lebih sel disusun berurutan Positif `+` bertemu Negatif `−`). SAKELAR bekerja seperti jembatan logam kecil: menutup sakelar menyambung lintasan (ON), dan membuka sakelar memutus celah udara agar arus berhenti aman (OFF)!',
      },
      keyPoints: [
        {
          emoji: '🔄',
          label: { en: 'Closed Loop = Current Flows!', id: 'Rangkaian Tertutup = Arus Mengalir!' },
          detail: {
            en: 'Current leaves one battery terminal, passes through the bulb filament & closed switch, and MUST return smoothly to the opposite terminal!',
            id: 'Arus mengalir dari satu kutub baterai, melewati filamen lampu & sakelar tertutup, lalu WAJIB kembali utuh ke kutub baterai lawannya!',
          },
        },
        {
          emoji: '🔋',
          label: { en: 'Cell vs. Battery (+ to − Rule)', id: 'Sel vs. Baterai (Aturan + ke −)' },
          detail: {
            en: '1 AA unit = 1 Cell (1.5V). Join 2 cells properly (+ touching −) = 3.0V Battery! Put + touching + by mistake and the two pushes CANCEL out → 0V (bulb stays OFF)!',
            id: '1 buah AA = 1 Sel (1,5V). Susun 2 sel benar (+ bertemu −) = Baterai 3,0V! Jika salah pasang (+ bertemu +), dorongan saling MENIADAKAN → 0V (lampu padam)!',
          },
        },
        {
          emoji: '🔘',
          label: { en: '4 Fast Troubleshooting Checks', id: '4 Langkah Cepat Cek Lampu Mati' },
          detail: {
            en: 'Bulb won’t light? Check: (1) Is the switch CLOSED? (2) Are cells aligned + to −? (3) Are wires touching bare metal terminals? (4) Is the bulb filament unbroken?',
            id: 'Lampu gagal menyala? Cek: (1) Apakah sakelar TERTUTUP? (2) Posisi baterai + ke − benar? (3) Kabel menempel di logam kutub? (4) Filamen bohlam tidak putus?',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '“One single wire connecting the battery’s Positive (+) end to a light bulb is enough to make the bulb shine!”',
          id: '“Cukup menyambungkan SATU kabel dari kutub Positif (+) baterai ke bohlam, lampu sudah bisa menyala!”',
        },
        truth: {
          en: 'NO! Electricity is NOT like water spraying out of an open garden hose — it needs a complete TWO-WIRE round-trip loop returning to the Negative (−) terminal before ANY current flows!',
          id: 'TIDAK! Listrik BUKAN seperti air selang menyemprot keluar — arus listrik wajib memiliki jalur pulang-pergi LENGKAP (2 sambungan) kembali ke kutub Negatif (−) agar lampu menyala!',
        },
      },
      realWorldExample: {
        en: 'Peek inside a TV remote battery slot: notice the little metal spring always presses against the flat Negative (−) end so all AA cells link neatly + to −!',
        id: 'Intip tempat baterai remote TV di rumah: per logam kecil selalu menekan ujung rata Negatif (−) agar semua baterai AA terhubung rapi + ke −!',
      },
      funFact: {
        en: 'When you flip a bedroom wall switch, electric energy signals race through copper wires at near the speed of light — making the ceiling lamp glow in less than a millionth of a second!',
        id: 'Saat kamu menekan sakelar dinding, sinyal energi listrik merambat di kabel tembaga nyaris secepat cahaya sehingga lampu menyala seketika!',
      },
      quickCheck: {
        question: {
          en: 'Siti puts two brand-new 1.5V cells inside her flashlight, accidentally placing BOTH Positive (+) bumps touching each other (+ to +). What happens?',
          id: 'Siti memasukkan dua baterai 1,5V baru ke senter, namun tak sengaja memasang kutub Positif (+) saling berhadapan (+ ketemu +). Apa yang terjadi?',
        },
        options: [
          { en: 'The bulb stays OFF because the two opposing pushes cancel each other out (0V)!', id: 'Lampu tetap PADAM karena kedua dorongan tegangan yang berlawanan saling meniadakan (0V)!' },
          { en: 'The bulb shines twice as bright (3.0V).', id: 'Lampu menyala dua kali lebih terang (3,0V).' },
          { en: 'The plastic body turns into copper.', id: 'Badan plastik senter berubah jadi tembaga.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Cells must always be aligned + to − (head-to-tail) so their voltages ADD together instead of canceling out!',
          id: 'Baterai harus selalu disusun + bertemu − agar tegangannya saling menjumlah (1,5V + 1,5V = 3V), bukan saling meniadakan!',
        },
      },
    },

    // =========================================================================
    // LESSON 2 — CONDUCTORS VS INSULATORS & 3D CUTAWAY CABLE SAFETY!
    // =========================================================================
    {
      id: 'e-2',
      title: {
        en: '2. Electrical Conductors vs. Insulators & 3D Cable Safety!',
        id: '2. Konduktor vs. Isolator Listrik & Anatomi 3D Kabel Aman!',
      },
      badge: { en: '3D Cutaway Cable', id: '3D Cutaway Kabel' },
      standardTag: {
        en: 'Cambridge 4Pe.04 • Merdeka Keselamatan Listrik',
        id: 'Cambridge 4Pe.04 • Keselamatan Listrik',
      },
      diagramId: 'elec-cable-cutaway-3d',
      body: {
        en: 'Why can you safely grab a plugged-in laptop charger cable with your bare hands even though 220 Volts is zooming right inside? Because smart engineers combine BOTH CONDUCTORS and INSULATORS! CONDUCTORS have loose electrons that let electric current glide effortlessly — almost ALL METALS (Copper, Aluminum, Silver, Gold, Steel), surprise non-metal GRAPHITE (pencil lead!), and mineral-rich tap water conduct electricity! INSULATORS hold electrons locked tightly — PVC plastic, rubber, glass, ceramic, and dry wood block current so we never get shocked!',
        id: 'Mengapa kamu aman memegang kabel charger yang sedang tercolok meski listrik 220 Volt mengalir deras di dalamnya? Karena insinyur menggabungkan KONDUKTOR dan ISOLATOR! KONDUKTOR memiliki elektron bebas sehingga arus mengalir sangat mudah — hampir semua LOGAM (Tembaga, Aluminium, Perak, Emas, Baja), bahan non-logam unik GRAFIT (isi pensil!), dan air keran bermineral adalah konduktor! ISOLATOR mengunci elektron rapat — plastik PVC, karet, kaca, keramik, dan kayu kering menahan listrik agar tangan kita aman dari sengatan!',
      },
      keyPoints: [
        {
          emoji: '🪙',
          label: { en: 'Top Conductors (Metals + Graphite!)', id: 'Konduktor Utama (Logam + Grafit!)' },
          detail: {
            en: 'Copper is the #1 wire conductor (great flow & affordable!); Aluminum is lighter for overhead power towers; Graphite (carbon inside pencils) is a famous non-metal conductor!',
            id: 'Tembaga adalah konduktor kabel terbaik (lancar & ekonomis!); Aluminium ringan untuk kabel tiang SUTET; Grafit (isi pensil karbon) adalah konduktor non-logam terkenal!',
          },
        },
        {
          emoji: '🧤',
          label: { en: 'Life-Saving Insulators', id: 'Isolator Penyelamat Nyawa' },
          detail: {
            en: 'Plastic cable jackets, rubber-grip pliers, ceramic pole insulators, and dry rubber shoes block dangerous current from reaching human bodies!',
            id: 'Selubung kabel plastik PVC, gagang tang karet, isolator keramik di tiang listrik, dan sepatu karet kering mencegah arus menyengat tubuh manusia!',
          },
        },
        {
          emoji: '⚠️',
          label: { en: '5 Golden Home Safety Rules', id: '5 Aturan Emas Aman Listrik di Rumah' },
          detail: {
            en: '1. NEVER touch sockets/switches with wet hands! 2. Never poke metal into outlets! 3. Replace frayed cables exposing copper! 4. Don’t overload one socket with 6 plugs! 5. Pull plugs by the plastic body, never yank the cord!',
            id: '1. JANGAN sentuh sakelar/stopkontak dengan tangan basah! 2. Jangan colok logam ke lubang listrik! 3. Ganti kabel terkelupas! 4. Jangan menumpuk terlalu banyak colokan! 5. Cabut colokan dari kepala plastiknya!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Electrical Conductors vs. Insulators Quick Reference', id: 'Tabel Perbandingan Konduktor vs. Isolator Listrik' },
        headers: [
          { en: 'Category', id: 'Kelompok Bahan' },
          { en: 'Everyday Examples', id: 'Contoh Sehari-hari' },
          { en: 'How Engineers Use Them', id: 'Kegunaan dalam Teknologi' },
        ],
        rows: [
          [
            { en: '⚡ Metal Conductors', id: '⚡ Konduktor Logam' },
            { en: 'Copper, Aluminum, Steel, Gold, Silver', id: 'Tembaga, Aluminium, Baja, Emas, Perak' },
            { en: 'Inside power cables, plug pins, computer chips', id: 'Inti dalam kabel, pin colokan, sirkuit komputer' },
          ],
          [
            { en: '✏️ Non-Metal Conductors', id: '✏️ Konduktor Non-Logam' },
            { en: 'Graphite (pencil lead), Tap/Salt water, Human body!', id: 'Grafit (isi pensil), Air keran/garam, Tubuh manusia!' },
            { en: 'Battery carbon rods (and why wet hands shock!)', id: 'Batang karbon baterai (alasan tangan basah bahaya!)' },
          ],
          [
            { en: '🛡️ Insulators (Isolator)', id: '🛡️ Isolator (Penghambat)' },
            { en: 'PVC Plastic, Rubber, Glass, Ceramic, Dry Wood', id: 'Plastik PVC, Karet, Kaca, Keramik, Kayu Kering' },
            { en: 'Cable jackets, wall switches, electrician gloves', id: 'Pembungkus kabel, casing sakelar, sarung tangan PLN' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“Pure water is a super conductor, AND only metals can conduct electricity!”',
          id: '“Hanya logam yang bisa menghantarkan listrik — benda non-logam tidak ada yang bisa menghantarkan listrik!”',
        },
        truth: {
          en: 'TWO SURPRISES: (1) Graphite (non-metal carbon in pencils) conducts electricity easily! (2) Tap water & sweat conduct dangerously well because of dissolved mineral salts — which is why wet hands near sockets are super dangerous!',
          id: 'DUA KEJUTAN: (1) Grafit (karbon non-logam isi pensil) mudah menghantarkan listrik! (2) Air keran & keringat menghantarkan listrik karena mineral terlarut — makanya tangan basah di dekat stopkontak sangat berbahaya!',
        },
      },
      realWorldExample: {
        en: 'Electricians repairing tall street lines wear thick insulated rubber gloves and stand on rubber mats so electric current can never take a shortcut through their bodies!',
        id: 'Petugas PLN yang memperbaiki jaringan listrik mengenakan sarung tangan karet isolator tebal dan helm khusus agar aman dari sengatan listrik!',
      },
      funFact: {
        en: 'Notice how Copper and Aluminum are top ELECTRICAL CONDUCTORS, yet back in Chapter 8 we proved they are NON-MAGNETIC!',
        id: 'Ingat perbandingan kerennya: Tembaga dan Aluminium adalah KONDUKTOR LISTRIK hebat, tetapi di Bab 8 kita buktikan keduanya NON-MAGNETIK!',
      },
      quickCheck: {
        question: {
          en: 'Why do phone charger cables always combine copper metal INSIDE with flexible plastic OUTSIDE?',
          id: 'Mengapa kabel charger ponsel selalu menggabungkan tembaga di BAGIAN DALAM dan plastik lentur di BAGIAN LUAR?',
        },
        options: [
          { en: 'Copper conducts electricity smoothly inside, while plastic insulates your hands safely outside!', id: 'Tembaga menghantarkan listrik di dalam, sedangkan plastik menjadi isolator pelindung tangan di luar!' },
          { en: 'Plastic conducts electricity while copper makes the cord colorful.', id: 'Plastik menghantarkan listrik sementara tembaga hanya penghias warna.' },
          { en: 'Both plastic and copper block all electricity.', id: 'Plastik dan tembaga sama-sama menghambat semua listrik.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Conductor core + Insulator jacket is the universal safety design behind every modern cable!',
          id: 'Inti konduktor + selubung isolator adalah desain keselamatan universal pada setiap kabel modern!',
        },
      },
    },

    // =========================================================================
    // LESSON 3 — CAMBRIDGE STANDARD CIRCUIT SYMBOLS (INTERACTIVE TRANSLATOR!)
    // =========================================================================
    {
      id: 'e-3',
      title: {
        en: '3. Global Science Language: Cambridge Circuit Symbols!',
        id: '3. Bahasa Ilmiah Global: Simbol Diagram Rangkaian Cambridge!',
      },
      badge: { en: 'Cambridge 6Pe.01', id: 'Simbol Standar Global' },
      standardTag: {
        en: 'Cambridge 6Pe.01 • Standard Circuit Diagrams',
        id: 'Cambridge 6Pe.01 • Diagram Rangkaian Standar',
      },
      diagramId: 'elec-symbols-3d',
      body: {
        en: 'Imagine drawing a realistic 3D picture of 20 wires, 5 switches, and 8 bulbs — it would look like messy spaghetti! Instead, Cambridge Stage 6 (6Pe.01) teaches scientists worldwide to draw neat, ruler-straight rectangular CIRCUIT DIAGRAMS using universal international SYMBOLS! That way, an engineer in Jakarta, London, or Tokyo reads your circuit plan in 2 seconds! Always connect symbols with sharp 90° straight lines and ZERO accidental gaps!',
        id: 'Bayangkan jika insinyur harus menggambar 20 kabel dan 8 bohlam secara realistis — pasti ruwet seperti mi kusut! Karena itu standar Cambridge Stage 6 (6Pe.01) mengajarkan DIAGRAM RANGKAIAN memakai garis lurus rapi (90°) dan SIMBOL internasional universal agar ilmuwan di Jakarta, London, maupun Tokyo langsung memahaminya dalam 2 detik! Pastikan setiap sudut rapi tanpa celah terbuka yang tak disengaja!',
      },
      keyPoints: [
        {
          emoji: '🔋',
          label: { en: 'Cell Symbol: Long (+) vs. Short (−)', id: 'Simbol Sel: Panjang (+) vs. Pendek (−)' },
          detail: {
            en: 'One Cell = ONE long thin line (Positive +) beside ONE short thick line (Negative −). Two or more pairs joined together = a Battery!',
            id: 'Satu Sel = SATU garis panjang tipis (Positif +) di samping SATU garis pendek tebal (Negatif −). Dua pasang atau lebih = Baterai!',
          },
        },
        {
          emoji: '💡',
          label: { en: 'Lamp, Buzzer & Motor Symbols', id: 'Simbol Lampu, Bel & Motor' },
          detail: {
            en: 'Lamp = Circle with an `X` inside! Motor = Circle with an `M` inside! Buzzer = Half-circle bell cup on two legs! Switch = Two dots with a hinged bar (raised = Open/OFF, flat = Closed/ON)!',
            id: 'Lampu = Lingkaran berisi tanda silang `X`! Motor = Lingkaran berisi huruf `M`! Bel/Buzzer = Setengah lingkaran berkaki! Sakelar = Dua titik dengan tuas (terangkat = Terbuka/OFF, rata = Tertutup/ON)!',
          },
        },
        {
          emoji: '📐',
          label: { en: '3 Golden Drawing Rules', id: '3 Aturan Emas Menggambar Diagram' },
          detail: {
            en: '1. Use a ruler for crisp straight wires & 90° corners! 2. Never place a component right on a corner! 3. Never leave tiny gaps where wire touches a symbol!',
            id: '1. Gunakan penggaris untuk garis lurus & sudut 90° rapi! 2. Jangan taruh komponen di sudut siku! 3. Jangan sisakan celah kosong di sambungan simbol!',
          },
        },
      ],
      misconceptionAlert: {
        myth: {
          en: '“In a cell symbol, the thick SHORT line is Positive (+) because it looks heavier!”',
          id: '“Pada simbol baterai, garis PENDEK tebal adalah kutub Positif (+) karena terlihat lebih tebal!”',
        },
        truth: {
          en: 'REMEMBER THE TRICK: A `+` sign is made of TWO strokes, so it stretches LONGER! The LONG thin line is ALWAYS Positive (+), and the SHORT thick line is ALWAYS Negative (−)!',
          id: 'INGAT TRIK MUDAHNYA: Garis PANJANG tipis SELALU Positif (+), sedangkan garis PENDEK tebal SELALU Negatif (−)!',
        },
      },
      realWorldExample: {
        en: 'Every printed circuit board inside your school projector, remote control, and rice cooker started life as a clean schematic using these exact international symbols!',
        id: 'Setiap papan sirkuit elektronik di dalam proyektor kelas, remote, hingga penanak nasi dirancang pertama kali memakai simbol diagram internasional ini!',
      },
      funFact: {
        en: 'The circle-with-X symbol for a light bulb was standardized globally over 100 years ago so engineers could sketch lamps cleanly in 2 quick pen strokes!',
        id: 'Simbol lingkaran dengan tanda silang `X` untuk lampu distandarkan global lebih dari 100 tahun lalu agar mudah digambar dalam 2 tarikan pena!',
      },
      quickCheck: {
        question: {
          en: 'In a standard Cambridge circuit diagram, what does a circle with a capital letter “M” inside represent, and which line on a cell symbol is Positive (+)?',
          id: 'Pada diagram rangkaian standar Cambridge, lingkaran berisi huruf “M” melambangkan apa, dan garis mana pada simbol sel yang merupakan kutub Positif (+)?',
        },
        options: [
          { en: 'Electric Motor; and the LONG thin line is Positive (+)!', id: 'Motor Listrik; dan garis PANJANG tipis adalah kutub Positif (+)!' },
          { en: 'Bar Magnet; and the short thick line is Positive (+).', id: 'Magnet Batang; dan garis pendek tebal adalah Positif (+).' },
          { en: 'Microphone; and cells have no poles.', id: 'Mikrofon; dan sel tidak punya kutub.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Circle + M = Motor, Circle + X = Lamp, and Long Thin Line = Positive (+) on every cell symbol!',
          id: 'Lingkaran M = Motor, Lingkaran X = Lampu, dan Garis Panjang Tipis = Positif (+) pada simbol sel!',
        },
      },
    },

    // =========================================================================
    // LESSON 4 — SERIES VS PARALLEL VS MIXED CIRCUITS (3D FAILURE-TEST ARENA!)
    // =========================================================================
    {
      id: 'e-4',
      title: {
        en: '4. Series vs. Parallel vs. Mixed Circuits (Break-a-Bulb Test!)',
        id: '4. Rangkaian Seri vs. Paralel vs. Campuran (Uji Putus Lampu!)',
      },
      badge: { en: '3D Circuit Arena', id: 'Arena Uji Seri vs Paralel' },
      standardTag: {
        en: 'Merdeka IPAS Kls 6 • Cambridge 6Pe.02',
        id: 'Merdeka IPAS Kls 6 • Cambridge 6Pe.02',
      },
      diagramId: 'elec-series-parallel-3d',
      body: {
        en: 'How you wire components completely transforms how a circuit behaves! In a SERIES CIRCUIT (Rangkaian Seri), electricity has ONLY ONE pathway: adding extra bulbs forces them to SHARE the battery’s voltage (so each shines DIMMER!), and if ONE bulb burns out, the entire loop breaks and ALL bulbs go dark! In a PARALLEL CIRCUIT (Rangkaian Paralel), every bulb sits on its OWN branch receiving FULL voltage (SUPER BRIGHT!), and if one bulb breaks or switches off, the other branches stay shining! Real homes use MIXED CIRCUITS (Campuran): one master safety breaker in series feeding parallel room branches!',
        id: 'Cara menyusun komponen mengubah total perilaku rangkaian! Pada RANGKAIAN SERI, arus hanya punya SATU jalur tunggal: menambah lampu membuat tegangan TERBAGI (nyala lebih REDUP!), dan jika SATU lampu putus, seluruh lintasan terputus sehingga SEMUA lampu ikut padam! Pada RANGKAIAN PARALEL, tiap lampu punya CABANG sendiri sehingga menerima tegangan PENUH (SANGAT TERANG!), dan jika satu lampu putus, cabang lain TETAP MENYALA! Rumah modern memakai RANGKAIAN CAMPURAN: satu sakelar pengaman utama (MCB) disusun seri sebelum bercabang paralel ke tiap ruangan!',
      },
      keyPoints: [
        {
          emoji: '⛓️',
          label: { en: 'Series Circuit (1 Single Path)', id: 'Rangkaian Seri (1 Jalur Berderet)' },
          detail: {
            en: 'Pros: Simple & saves copper wire (great for simple 1-bulb flashlights!). Cons: Adding bulbs makes them dimmer; 1 broken bulb turns ALL off!',
            id: 'Kelebihan: Sederhana & hemat kabel (cocok untuk senter!). Kekurangan: Lampu makin redup jika ditambah; 1 lampu putus, semua padam!',
          },
        },
        {
          emoji: '🌿',
          label: { en: 'Parallel Circuit (Independent Branches)', id: 'Rangkaian Paralel (Bercabang Mandiri)' },
          detail: {
            en: 'Pros: Every bulb shines at FULL brightness & works independently (homes, schools, traffic lights!). Cons: Uses more copper wire & drains batteries faster!',
            id: 'Kelebihan: Semua lampu sama terang & bisa dinyalakan terpisah (rumah, sekolah, lampu lalu lintas!). Kekurangan: Butuh lebih banyak kabel & baterai lebih cepat habis!',
          },
        },
        {
          emoji: '🔀',
          label: { en: 'Mixed Circuit (Campuran = Best of Both!)', id: 'Rangkaian Campuran (Gabungan Seri + Paralel)' },
          detail: {
            en: 'A main house breaker (MCB) sits in SERIES with PARALLEL room lights — so flipping the main breaker protects the whole house while each bedroom switch works independently!',
            id: 'Sekring/MCB utama dipasang SERI di depan cabang PARALEL tiap kamar — mematikan MCB memutus seluruh rumah demi keamanan, sementara sakelar tiap kamar tetap mandiri!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Series vs. Parallel vs. Mixed Circuits Comparison', id: 'Perbandingan Lengkap Rangkaian Seri, Paralel & Campuran' },
        headers: [
          { en: 'Feature', id: 'Ciri Perbandingan' },
          { en: '⛓️ Series (Seri)', id: '⛓️ Rangkaian Seri' },
          { en: '🌿 Parallel (Paralel)', id: '🌿 Rangkaian Paralel' },
        ],
        rows: [
          [
            { en: 'Current Pathways', id: 'Jumlah Jalur Arus' },
            { en: '1 single unbroken loop', id: '1 jalur tunggal berderet' },
            { en: '2 or more separate branches', id: '2 atau lebih cabang terpisah' },
          ],
          [
            { en: '2 Bulbs Brightness', id: 'Kecerahan 2 Lampu' },
            { en: 'DIMMER (Voltage split!)', id: 'Lebih REDUP (Tegangan terbagi!)' },
            { en: 'FULL BRIGHTNESS (Same voltage!)', id: 'TERANG PENUH (Tegangan utuh!)' },
          ],
          [
            { en: 'If Bulb 1 Breaks', id: 'Jika Lampu 1 Putus' },
            { en: 'ALL bulbs turn OFF!', id: 'SEMUA lampu ikut PADAM!' },
            { en: 'Bulb 2 STAYS LIT!', id: 'Lampu 2 TETAP MENYALA!' },
          ],
          [
            { en: 'Real-World Example', id: 'Contoh Nyata' },
            { en: 'Simple flashlight, old fairy lights', id: 'Senter sederhana, lampu hias lama' },
            { en: 'Home rooms, traffic lights, streetlamps', id: 'Lampu rumah, lampu lalu lintas, jalan raya' },
          ],
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“In a series circuit with 2 identical bulbs, Bulb 1 (closest to the battery) shines brighter because it uses up the electricity first!”',
          id: '“Pada rangkaian seri 2 lampu identik, Lampu 1 yang dekat baterai menyala lebih terang karena memakan listrik lebih dulu!”',
        },
        truth: {
          en: 'FALSE! Electric current is the EXACT SAME strength at every single point around a series loop — so two identical bulbs in series glow equally dim!',
          id: 'SALAH! Kuat arus listrik di setiap titik rangkaian seri SAMA BESAR — jadi dua lampu identik yang dirangkai seri menyala sama redupnya!',
        },
      },
      realWorldExample: {
        en: 'Traffic lights at every Indonesian intersection wire Red, Yellow, and Green lamps in PARALLEL with separate electronic switches so only one signal glows brightly at a time!',
        id: 'Lampu lalu lintas di persimpangan jalan merangkai lampu Merah, Kuning, dan Hijau secara PARALEL dengan sakelar pengatur terpisah sehingga bisa menyala bergantian terang!',
      },
      funFact: {
        en: 'Because parallel branches each draw full current, a 2-bulb parallel flashlight shines much brighter than a 2-bulb series one — yet drains the AA battery faster!',
        id: 'Karena tiap cabang paralel menarik arus penuh, rangkaian paralel 2 lampu jauh lebih terang dibanding seri — namun baterai AA akan lebih cepat habis!',
      },
      quickCheck: {
        question: {
          en: 'A bedroom ceiling lamp burns out, yet the desk fan and kitchen refrigerator keep working smoothly. How are the home circuits wired?',
          id: 'Lampu kamar tidur putus, namun kipas angin meja dan kulkas dapur tetap menyala lancar. Bagaimana rangkaian listrik di rumah tersebut dipasang?',
        },
        options: [
          { en: 'In PARALLEL (separate independent branches)!', id: 'Secara PARALEL (cabang-cabang mandiri terpisah)!' },
          { en: 'In one single SERIES loop.', id: 'Dalam satu jalur SERI tunggal.' },
          { en: 'With wooden insulator wires.', id: 'Memakai kawat isolator kayu.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Parallel wiring ensures one burnt bulb or switched-off room never cuts power to the rest of the house!',
          id: 'Rangkaian paralel menjamin satu lampu putus atau satu kamar dimatikan tidak memadamkan ruangan lain!',
        },
      },
    },

    // =========================================================================
    // LESSON 5 — POWER PLANTS (PLTA/PLTS/PLTB), GRID & SAVING ENERGY (LED!)
    // =========================================================================
    {
      id: 'e-5',
      title: {
        en: '5. From Power Plants to Your Home & Smart Energy Saving (LED!)',
        id: '5. Dari Pembangkit Listrik ke Rumahmu & Gerakan Hemat Energi (LED!)',
      },
      badge: { en: 'Merdeka IPAS Kls 6', id: 'Pembangkit & Hemat Listrik' },
      standardTag: {
        en: 'Merdeka IPAS Kls 6 Bab 6 • Renewable Energy & Conservation',
        id: 'Merdeka IPAS Kls 6 Bab 6 • Energi Terbarukan & Hemat Energi',
      },
      body: {
        en: 'Where does the 220V electricity in your wall socket come from? It begins at a POWER PLANT (Pembangkit Listrik) where spinning turbines drive giant magnet-and-coil generators! Indonesia generates electricity from renewable Hydro Dams (**PLTA** — like Cirata & Jatiluhur), Solar Panels (**PLTS** — like Cirata Floating Solar!), Wind Turbines (**PLTB** — Sidrap, Sulawesi!), Geothermal volcanic heat (**PLTP**), and Coal/Gas plants (**PLTU**). Step-Up Transformers boost voltage for long-distance **SUTET** transmission towers, then neighborhood Step-Down Transformers safely lower it to 220V for your home!',
        id: 'Dari mana datangnya listrik 220V di stopkontak rumahmu? Semuanya berawal di PEMBANGKIT LISTRIK saat turbin berputar menggerakkan generator raksasa! Indonesia membangkitkan listrik dari energi terbarukan Air (**PLTA** Cirata & Jatiluhur), Surya (**PLTS** Terapung Cirata!), Angin (**PLTB** Sidrap Sulawesi!), Panas Bumi vulkanik (**PLTP**), serta uap batu bara (**PLTU**). Trafo Step-Up menaikkan tegangan untuk dikirim lewat menara **SUTET**, lalu Trafo Step-Down di gardu lingkungan menurunkannya aman ke 220V menuju rumah kita!',
      },
      keyPoints: [
        {
          emoji: '🌊',
          label: { en: 'Clean Renewable Power Plants', id: 'Pembangkit Energi Terbarukan Indonesia' },
          detail: {
            en: 'PLTA (Water/Hydro), PLTS (Sunlight — zero moving turbine, uses Photovoltaic solar cells!), PLTB (Wind/Bayu), and PLTP (Geothermal Earth heat) produce clean energy without smoke!',
            id: 'PLTA (Air), PLTS (Surya — sel fotovoltaik tanpa turbin!), PLTB (Angin/Bayu), dan PLTP (Panas Bumi) menghasilkan listrik bersih ramah lingkungan!',
          },
        },
        {
          emoji: '🗼',
          label: { en: 'Grid Journey: Plant → SUTET → Home', id: 'Alur Distribusi: Pembangkit → SUTET → Rumah' },
          detail: {
            en: 'Power Plant → Step-Up Transformer → SUTET High-Voltage Lines (reduces heat loss!) → Substation Step-Down → Neighborhood Pole → Home kWh Meter!',
            id: 'Pembangkit → Trafo Step-Up → Jaringan SUTET Tegangan Ekstra Tinggi (mengurangi rugi panas!) → Gardu Induk Step-Down → Tiang Lingkungan → Meteran kWh Rumah!',
          },
        },
        {
          emoji: '💡',
          label: { en: 'LED Bulbs Save ~85% Electricity!', id: 'Lampu LED Hemat ~85% Listrik!' },
          detail: {
            en: 'An old 60W incandescent bulb wastes ~90% of its electricity as useless HEAT! A modern 9W LED shines equally brightly using 85% less energy and lasts 25× longer!',
            id: 'Lampu pijar 60W lama membuang ~90% listrik menjadi PANAS sia-sia! Lampu LED 9W menyala sama terangnya dengan hemat energi 85% dan awet 25× lebih lama!',
          },
        },
      ],
      comparisonTable: {
        title: { en: 'Comparing 3 Light Bulb Technologies (Merdeka Hemat Energi)', id: 'Perbandingan 3 Jenis Lampu Rumah (Hemat Energi Merdeka)' },
        headers: [
          { en: 'Bulb Type', id: 'Jenis Lampu' },
          { en: 'Power Needed (Same Light)', id: 'Daya Listrik (Terang Sama)' },
          { en: 'Heat Wasted & Lifespan', id: 'Panas Terbuang & Umur Pakai' },
        ],
        rows: [
          [
            { en: '🔥 Incandescent (Lampu Pijar)', id: '🔥 Lampu Pijar (Lama)' },
            { en: '60 Watts (Highest bill!)', id: '60 Watt (Paling boros!)' },
            { en: 'Very hot (~90% wasted heat) • ~1,000 hrs', id: 'Sangat panas (~90% terbuang) • ~1.000 jam' },
          ],
          [
            { en: '🌀 CFL Spiral (Neon Hemat)', id: '🌀 Lampu CFL (Neon Spiral)' },
            { en: '14 Watts (Medium)', id: '14 Watt (Cukup hemat)' },
            { en: 'Warm • ~8,000 hrs (contains tiny mercury)', id: 'Agak hangat • ~8.000 jam' },
          ],
          [
            { en: '✨ LED Bulb (Lampu LED)', id: '✨ Lampu LED (Terbaik!)' },
            { en: '9 Watts (Saves ~85%!)', id: '9 Watt (Hemat ~85%!)' },
            { en: 'Cool touch • ~25,000+ hrs • Eco-friendly!', id: 'Dingin disentuh • ~25.000+ jam • Ramah lingkungan!' },
          ],
        ],
      },
      realWorldExample: {
        en: 'West Java’s Cirata Floating Solar Plant (PLTS Terapung Cirata) floats over a hydroelectric reservoir — combining clean Sunlight AND Hydro power for thousands of Indonesian homes!',
        id: 'PLTS Terapung Cirata di Jawa Barat mengapung di atas waduk PLTA — memadukan energi Matahari dan Air untuk menerangi ribuan rumah di Indonesia!',
      },
      funFact: {
        en: 'Unplugging phone chargers and switching off standby TVs stops “Vampire Power” — hidden electricity quietly wasted every night!',
        id: 'Mencabut charger tak terpakai dan mematikan TV standby menghentikan “Listrik Vampir” yang diam-diam memboroskan tagihan tiap malam!',
      },
      quickCheck: {
        question: {
          en: 'Why does switching a home’s 60W incandescent bulbs to 9W LED bulbs shrink monthly electricity bills so dramatically?',
          id: 'Mengapa mengganti lampu pijar 60W di rumah menjadi lampu LED 9W menurunkan tagihan listrik bulanan secara drastis?',
        },
        options: [
          { en: 'LEDs turn electrical energy directly into bright light with almost zero wasted heat (~85% less power)!', id: 'LED mengubah listrik langsung jadi cahaya terang dengan hampir tanpa panas terbuang (hemat ~85% daya)!' },
          { en: 'LEDs do not use any electricity at all.', id: 'Lampu LED tidak menggunakan listrik sama sekali.' },
          { en: 'LEDs make wires spin faster.', id: 'Lampu LED membuat kabel berputar lebih cepat.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'LEDs stay cool and deliver the exact same brightness using roughly one-sixth the electrical power of incandescent bulbs!',
          id: 'Lampu LED tetap dingin dan memancarkan kecerahan yang sama hanya dengan seperenam daya listrik lampu pijar!',
        },
      },
    },

    // =========================================================================
    // LESSON 6 — STATIC ELECTRICITY, LIGHTNING & LIGHTNING ROD SAFETY
    // =========================================================================
    {
      id: 'e-6',
      title: {
        en: '6. Static Electricity, Thunderstorms & Lightning Safety!',
        id: '6. Listrik Statis, Terjadinya Petir & Penangkal Petir!',
      },
      badge: { en: 'Static vs. Current', id: 'Listrik Statis vs Dinamis' },
      standardTag: {
        en: 'Merdeka IPAS Kls 4–6 • Static Charge & Safety',
        id: 'Merdeka IPAS Kls 4–6 • Listrik Statis & Keselamatan',
      },
      body: {
        en: 'Not all electricity flows continuously through wires! When you rub a plastic ruler on dry hair and hold it over tiny paper scraps, the paper jumps up magically! That is STATIC ELECTRICITY (Listrik Statis) — electric charge temporarily built up on a surface by friction (electrons jumping from hair onto the plastic!). On a giant scale, ice crystals colliding violently inside dark cumulonimbus storm clouds build colossal static charges that leap dramatically across the sky as LIGHTNING (Petir)!',
        id: 'Tidak semua listrik mengalir terus di kabel! Saat kamu menggosokkan penggaris plastik ke rambut kering lalu mendekatkannya ke potongan kertas kecil, kertas langsung melompat menempel! Itulah LISTRIK STATIS — muatan listrik sementara yang menumpuk di permukaan akibat gesekan (elektron berpindah dari rambut ke plastik!). Dalam skala raksasa, tumbukan kristal es di awan badai kumulonimbus membangun muatan statis kolosal yang meloncat menyambar langit sebagai PETIR!',
      },
      keyPoints: [
        {
          emoji: '🎈',
          label: { en: 'Static vs. Current Electricity', id: 'Listrik Statis vs. Listrik Dinamis' },
          detail: {
            en: 'STATIC electricity sits briefly on rubbed surfaces (plastic ruler + paper, balloon on hair, tiny doorknob zap). CURRENT electricity (Dinamis) flows continuously in closed circuits!',
            id: 'Listrik STATIS diam sementara di permukaan yang digosok (penggaris plastik menarik kertas, balon di rambut). Listrik DINAMIS mengalir terus-menerus dalam rangkaian tertutup!',
          },
        },
        {
          emoji: '⚡',
          label: { en: 'How Lightning Rods Protect Buildings', id: 'Cara Kerja Penangkal Petir' },
          detail: {
            en: 'Tall buildings mount a pointed copper LIGHTNING ROD (Penangkal Petir) on the roof connected by a thick copper cable straight deep into the soil — safely guiding lightning around people!',
            id: 'Gedung tinggi memasang batang tembaga runcing PENANGKAL PETIR di atap yang tersambung kabel tembaga tebal langsung ke tanah — menyalurkan muatan petir dengan aman!',
          },
        },
        {
          emoji: '⛈️',
          label: { en: 'Outdoor Thunderstorm Safety', id: 'Keselamatan Saat Badai Petir' },
          detail: {
            en: 'Hear thunder? Go indoors immediately! NEVER shelter under a lonely tall tree in an open field, NEVER swim in pools/beaches, and NEVER fly kites during storms!',
            id: 'Dengar guntur? Segera masuk ke bangunan! JANGAN berteduh di bawah pohon tinggi tunggal di lapangan terbuka, jangan berenang, dan jangan main layangan saat hujan petir!',
          },
        },
      ],
      miniActivity: {
        title: { en: 'Mini-Activity: Jumping Paper Scraps Static Demo!', id: 'Aktivitas Mini: Kertas Melompat Listrik Statis!' },
        materials: { en: '1 dry plastic ruler (or balloon) + 10 tiny torn bits of dry tissue paper', id: '1 penggaris plastik kering (atau balon) + 10 sobekan kecil kertas tisu kering' },
        steps: [
          { en: 'Hold the unrubbed plastic ruler over the paper bits — nothing moves yet!', id: 'Dekatkan penggaris plastik sebelum digosok ke kertas — belum ada yang bergerak!' },
          { en: 'Rub the plastic briskly against dry clean hair or a wool sweater for 15 seconds to transfer electrons.', id: 'Gosokkan penggaris cepat ke rambut kering atau kain wol selama 15 detik agar elektron berpindah.' },
          { en: 'Lower the charged plastic 2 cm above the paper bits — watch them leap upward and cling!', id: 'Dekatkan penggaris 2 cm di atas sobekan kertas — lihat kertas langsung melompat menempel!' },
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“Hiding underneath a single tall tree in a soccer field keeps you safe from lightning!”',
          id: '“Berteduh di bawah pohon tinggi sendirian di tengah lapangan aman dari sambaran petir!”',
        },
        truth: {
          en: 'SUPER DANGEROUS! Lightning seeks the tallest easy path to Earth — tall solitary trees get struck directly and send deadly current through wet roots and trunks. Always shelter inside an enclosed building!',
          id: 'SANGAT BERBAHAYA! Petir mencari benda tertinggi terdekat menuju tanah — pohon tinggi tunggal sering tersambar langsung! Selalu berlindung di dalam gedung tertutup!',
        },
      },
      realWorldExample: {
        en: 'Remember Chapter 6 (Sound)? Because light travels at 300,000 km/s while sound travels at only 340 m/s, you ALWAYS see the bright flash of lightning BEFORE hearing the rolling thunder!',
        id: 'Ingat Bab 6 (Bunyi)? Karena cahaya melesat 300.000 km/detik sedangkan bunyi hanya 340 m/detik, kamu SELALU melihat kilat petir lebih dulu SEBELUM mendengar suara gunturnya!',
      },
      funFact: {
        en: 'A single bolt of tropical Indonesian lightning can heat the air around it to 30,000°C — FIVE TIMES hotter than the surface of the Sun!',
        id: 'Satu sambaran petir tropis dapat memanaskan udara di sekitarnya hingga 30.000°C — LIMA KALI lebih panas daripada permukaan Matahari!',
      },
      quickCheck: {
        question: {
          en: 'Why do tall Indonesian skyscrapers and mosques mount a pointed copper Lightning Rod (Penangkal Petir) wired down into the ground?',
          id: 'Mengapa gedung pencakar langit dan menara masjid di Indonesia memasang Penangkal Petir tembaga yang dihubungkan kabel tebal ke dalam tanah?',
        },
        options: [
          { en: 'To provide a safe low-resistance conductor path guiding lightning charges harmlessly into the Earth!', id: 'Untuk menyediakan jalur konduktor aman yang menyalurkan muatan petir langsung ke tanah tanpa merusak bangunan!' },
          { en: 'To attract birds to nest on the roof.', id: 'Untuk mengundang burung bersarang di atap.' },
          { en: 'To generate free Wi-Fi signals.', id: 'Untuk memancarkan sinyal Wi-Fi gratis.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Copper is an excellent conductor, giving lightning an easy, controlled path straight into the ground!',
          id: 'Tembaga adalah konduktor super baik sehingga petir langsung dialirkan aman ke dalam tanah!',
        },
      },
    },

    // =========================================================================
    // LESSON 7 — CAMBRIDGE FAIR TEST: CELLS VS BULBS ON BRIGHTNESS
    // =========================================================================
    {
      id: 'e-7',
      title: {
        en: '7. Cambridge Fair Test: Cells vs. Bulbs on Lamp Brightness!',
        id: '7. Uji Adil Cambridge: Pengaruh Jumlah Baterai vs. Lampu terhadap Terang Nyala!',
      },
      badge: { en: 'Cambridge Enquiry', id: 'Investigasi Ilmiah' },
      standardTag: {
        en: 'Cambridge 6Pe.02 & TWSa.01–04 • Brightness Fair Test',
        id: 'Cambridge 6Pe.02 & TWSa.01–04 • Uji Adil Kecerahan',
      },
      body: {
        en: 'Let’s put on our Cambridge Scientist lab coats! Suppose you want to investigate: “How does adding more 1.5V cells affect bulb brightness in a series circuit?” In a strict CAMBRIDGE FAIR TEST, you change ONLY ONE variable (**Number of aligned 1.5V cells: 1 → 2 → 3**) while keeping the **exact same bulb**, **same circuit type (Series)**, and **same wire length** constant! Next, run a SECOND separate Fair Test keeping batteries fixed at 2 cells while changing **Number of Series Bulbs (1 → 2)** — and watch each bulb grow dimmer as voltage splits!',
        id: 'Mari kenakan jas lab Ilmuwan Cambridge! Misal kamu ingin menguji: “Bagaimana penambahan baterai 1,5V memengaruhi kecerahan lampu pada rangkaian seri?” Dalam UJI ADIL CAMBRIDGE, kamu mengubah HANYA SATU variabel (**Jumlah baterai 1,5V: 1 → 2 → 3**) sambil menjaga **lampu yang sama**, **jenis rangkaian sama (Seri)**, dan **kabel sama**! Lalu lakukan Uji Adil KEDUA terpisah dengan baterai tetap (2 sel) namun mengubah **jumlah lampu Seri (1 → 2)** — amati nyala lampu meredup saat tegangan terbagi!',
      },
      keyPoints: [
        {
          emoji: '📈',
          label: { en: 'More Cells (+ to −) = BRIGHTER!', id: 'Tambah Baterai (+ ke −) = LEBIH TERANG!' },
          detail: {
            en: '1 cell (1.5V) → Dim; 2 cells (3.0V) → Bright; 3 cells (4.5V) → Super Bright! (Warning: too many cells on a tiny 1.5V bulb can overheat & blow its filament!)',
            id: '1 sel (1,5V) → Redup; 2 sel (3,0V) → Terang; 3 sel (4,5V) → Sangat Terang! (Hati-hati: tegangan kelewat besar bisa memutus filamen bohlam kecil!)',
          },
        },
        {
          emoji: '📉',
          label: { en: 'More Bulbs in SERIES = DIMMER!', id: 'Tambah Lampu SERI = LEBIH REDUP!' },
          detail: {
            en: 'With 2 cells (3.0V) fixed: 1 bulb gets all 3.0V (Super Bright); 2 identical series bulbs share 1.5V each (Dimmer)!',
            id: 'Dengan 2 baterai (3,0V) tetap: 1 lampu mendapat 3,0V penuh (Sangat Terang); 2 lampu seri berbagi masing-masing 1,5V (Lebih Redup)!',
          },
        },
        {
          emoji: '✨',
          label: { en: 'More Bulbs in PARALLEL = EQUALLY BRIGHT!', id: 'Tambah Lampu PARALEL = TETAP SAMA TERANG!' },
          detail: {
            en: 'Because every parallel branch connects straight across the 3.0V battery, adding a second branch keeps BOTH bulbs blazing at full brightness!',
            id: 'Karena setiap cabang paralel terhubung langsung ke baterai 3,0V penuh, menambah cabang kedua membuat KEDUA lampu tetap menyala terang penuh!',
          },
        },
      ],
      miniActivity: {
        title: { en: 'Run Both Fair Tests Live in Our Electricity Lab!', id: 'Jalankan Kedua Uji Adil di Virtual Lab Listrik!' },
        materials: { en: 'Open Tab 3 (Virtual Lab) → ⚡ 1. Live Circuit & Conductor Workbench', id: 'Buka Tab 3 (Virtual Lab) → ⚡ 1. Meja Rakit Rangkaian & Konduktor' },
        steps: [
          { en: 'Test 1: Keep Series + 2 Bulbs fixed, then tap 1 Cell (1.5V) → 2 Cells (3.0V) → 3 Cells (4.5V) and observe Bulb Status!', id: 'Uji 1: Kunci Seri + 2 Lampu, lalu ketuk 1 Baterai (1,5V) → 2 Baterai (3,0V) → 3 Baterai (4,5V) dan amati terang lampu!' },
          { en: 'Test 2: Keep 2 Cells (3.0V) + 2 Bulbs fixed, then switch Series → Parallel to watch brightness jump immediately to SUPER BRIGHT!', id: 'Uji 2: Kunci 2 Baterai (3,0V) + 2 Lampu, lalu klik Seri → Paralel dan lihat nyala langsung melonjak SANGAT TERANG!' },
          { en: 'Bonus: Click “Break Bulb 1” in both Series and Parallel to witness the dramatic difference!', id: 'Bonus: Klik “Putus Lampu 1” pada Seri dan Paralel untuk menyaksikan perbedaan dramatisnya!' },
        ],
      },
      misconceptionAlert: {
        myth: {
          en: '“To compare Series vs. Parallel brightness fairly, I can use 3 batteries in my Parallel circuit and 1 battery in my Series circuit!”',
          id: '“Untuk membandingkan terang Seri vs. Paralel secara adil, boleh pakai 3 baterai di Paralel dan 1 baterai di Seri!”',
        },
        truth: {
          en: 'UNFAIR TEST! You MUST keep the exact same number of fresh batteries (e.g., 2 × 1.5V) and identical bulbs in both circuits so ONLY the wiring pattern (Series vs. Parallel) changes!',
          id: 'UJI TIDAK ADIL! Jumlah baterai baru (misal 2 × 1,5V) dan jenis bohlam WAJIB sama persis di kedua rangkaian agar HANYA pola rangkainya (Seri vs. Paralel) yang diuji!',
        },
      },
      realWorldExample: {
        en: 'Engineers test electric car battery packs and solar streetlights using strict controlled voltage-and-load tests just like your Cambridge Fair Test!',
        id: 'Insinyur menguji baterai mobil listrik dan lampu jalan tenaga surya menggunakan pengujian tegangan & beban terkontrol persis seperti Uji Adil Cambridge!',
      },
      funFact: {
        en: 'If you wire an electric buzzer in series with a bulb and add a second battery cell, the bulb shines brighter AND the buzzer sounds louder at the same time!',
        id: 'Jika kamu merangkai bel listrik bersama lampu lalu menambah baterai kedua, lampu makin terang SEKALIGUS suara bel makin keras!',
      },
      quickCheck: {
        question: {
          en: 'Raka compares bulb brightness between a 2-bulb Series circuit and a 2-bulb Parallel circuit. Which variables MUST he keep the SAME for a Fair Test?',
          id: 'Raka membandingkan kecerahan lampu antara rangkaian Seri 2 lampu dan Paralel 2 lampu. Variabel apa yang WAJIB dijaga SAMA agar menjadi Uji Adil?',
        },
        options: [
          { en: 'Same number of fresh cells (same voltage) and identical bulbs & wires!', id: 'Jumlah baterai baru sama (tegangan sama), serta jenis bohlam & kabel identik!' },
          { en: 'Use 3 batteries for Parallel and 1 battery for Series.', id: 'Pakai 3 baterai di Paralel dan 1 baterai di Seri.' },
          { en: 'Put an eraser inside the Series circuit.', id: 'Memasang penghapus karet di rangkaian Seri.' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Keeping voltage, bulbs, and wire type identical ensures ONLY the circuit arrangement causes any brightness difference!',
          id: 'Menjaga tegangan, bohlam, dan kabel tetap sama memastikan HANYA pola rangkaian yang memengaruhi kecerahan!',
        },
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
      en: 'Cambridge Fair Test: Cells vs. Wiring Pattern on Bulb Brightness',
      id: 'Uji Adil Cambridge: Pengaruh Jumlah Baterai & Pola Rangkaian terhadap Kecerahan Lampu',
    },
    question: {
      en: 'How does changing circuit wiring (Series vs. Parallel) or adding 1.5V cells affect the brightness of two identical bulbs?',
      id: 'Bagaimana perubahan pola rangkaian (Seri vs. Paralel) atau penambahan baterai 1,5V memengaruhi kecerahan dua lampu identik?',
    },
    changeVar: {
      en: 'Test A: Number of aligned 1.5V cells (1, 2, 3); Test B: Wiring pattern (Series vs. Parallel) with 2 cells fixed',
      id: 'Uji A: Jumlah sel baterai 1,5V (1, 2, 3); Uji B: Pola rangkaian (Seri vs. Paralel) dengan 2 baterai tetap',
    },
    measureVar: {
      en: 'Observed brightness level of both bulbs (Dim / Bright / Super Bright) and whether Bulb 2 stays lit when Bulb 1 is unscrewed',
      id: 'Tingkat kecerahan kedua lampu (Redup / Terang / Sangat Terang) dan apakah Lampu 2 tetap menyala saat Lampu 1 dilepas',
    },
    keepSameVars: [
      { en: 'Identical bulb voltage rating and fresh AA 1.5V cells aligned properly (+ to −)', id: 'Spesifikasi bohlam identik dan baterai AA 1,5V baru yang terpasang benar (+ ke −)' },
      { en: 'Same copper wire thickness and length with tight crocodile clip contacts', id: 'Ketebalan & panjang kabel tembaga sama dengan jepitan erat' },
      { en: 'Change strictly ONE independent variable per experiment!', id: 'Ubah HANYA SATU variabel bebas di setiap percobaan!' },
    ],
    predictionPrompt: {
      en: 'I predict adding cells increases brightness, while wiring two bulbs in Parallel shines much brighter than wiring the same two bulbs in Series!',
      id: 'Aku memprediksi menambah baterai membuat lampu makin terang, dan merangkai 2 lampu secara Paralel jauh lebih terang dibanding Seri!',
    },
    conclusion: {
      en: 'More cells provide higher Voltage (push); Parallel wiring delivers full voltage to every branch and keeps working even if one bulb fails!',
      id: 'Tambahan baterai meningkatkan Tegangan (dorongan); rangkaian Paralel memberi tegangan penuh ke tiap cabang dan tetap menyala meski satu lampu putus!',
    },
  },
  vocab: [
    { termEn: 'Complete Circuit', termId: 'Rangkaian Tertutup', pronunciation: '/ˈsɜː.kɪt/', definition: { en: 'An unbroken closed conducting loop allowing electric current to flow.', id: 'Lintasan penghantar tertutup tanpa celah sehingga arus listrik dapat mengalir.' }, example: { en: 'Closing the switch creates a complete circuit.', id: 'Menutup sakelar membentuk rangkaian tertutup.' }, emoji: '🔄' },
    { termEn: 'Electric Current', termId: 'Arus Listrik', pronunciation: '/ˈkʌr.ənt/', definition: { en: 'Continuous flow of tiny charged particles (electrons) around a circuit.', id: 'Aliran terus-menerus partikel bermuatan (elektron) di dalam rangkaian.' }, example: { en: 'Current stops immediately if any wire breaks.', id: 'Arus listrik langsung berhenti jika ada kabel terputus.' }, emoji: '⚡' },
    { termEn: 'Cell vs. Battery', termId: 'Sel vs. Baterai', pronunciation: '/ˈbæt.ər.i/', definition: { en: 'One 1.5V unit is a Cell; two or more cells joined + to − make a Battery.', id: 'Satu unit 1,5V disebut Sel; dua atau lebih sel tersusun + ke − disebut Baterai.' }, example: { en: 'Two 1.5V cells joined + to − form a 3.0V battery.', id: 'Dua sel 1,5V disusun + ke − membentuk baterai 3,0V.' }, emoji: '🔋' },
    { termEn: 'Voltage (Volts)', termId: 'Tegangan (Volt)', pronunciation: '/ˈvəʊl.tɪdʒ/', definition: { en: 'The electrical push provided by cells or power outlets, measured in Volts (V).', id: 'Dorongan listrik dari baterai atau sumber PLN, diukur dalam satuan Volt (V).' }, example: { en: 'Indonesian home wall sockets supply 220 Volts.', id: 'Stopkontak rumah di Indonesia bertegangan 220 Volt.' }, emoji: '📈' },
    { termEn: 'Switch', termId: 'Sakelar', pronunciation: '/swɪtʃ/', definition: { en: 'Component that opens (OFF) or closes (ON) a circuit safely.', id: 'Komponen pembuka (MATI) dan penutup (MENYALA) aliran arus listrik.' }, example: { en: 'Always turn off wall switches when leaving a room.', id: 'Selalu matikan sakelar lampu saat keluar ruangan.' }, emoji: '🔘' },
    { termEn: 'Electrical Conductor', termId: 'Konduktor Listrik', pronunciation: '/kənˈdʌk.tər/', definition: { en: 'Material with free electrons letting electricity flow easily (metals, graphite).', id: 'Bahan berelektron bebas yang mudah menghantarkan listrik (logam, grafit).' }, example: { en: 'Copper wire inside every charger is an excellent conductor.', id: 'Kawat tembaga di dalam charger adalah konduktor sangat baik.' }, emoji: '🪙' },
    { termEn: 'Electrical Insulator', termId: 'Isolator Listrik', pronunciation: '/ˈɪn.sjʊ.leɪ.tər/', definition: { en: 'Material blocking electric current to protect people (PVC plastic, rubber, dry wood).', id: 'Bahan penghambat arus listrik pelindung manusia (plastik PVC, karet, kayu kering).' }, example: { en: 'Electricians wear rubber insulator gloves for safety.', id: 'Petugas listrik memakai sarung tangan karet isolator demi keamanan.' }, emoji: '🧤' },
    { termEn: 'Graphite', termId: 'Grafit (Isi Pensil)', pronunciation: '/ˈɡræf.aɪt/', definition: { en: 'A form of non-metal carbon inside pencils that surprisingly conducts electricity!', id: 'Bentuk karbon non-logam di dalam pensil yang ternyata menghantarkan listrik!' }, example: { en: 'Test sharpened pencil graphite in our Electricity Lab!', id: 'Uji grafit pensil yang diraut di Lab Listrik kita!' }, emoji: '✏️' },
    { termEn: 'Circuit Symbol', termId: 'Simbol Rangkaian', pronunciation: '/ˈsɪm.bəl/', definition: { en: 'Universal simplified icon used globally to draw neat scientific circuit diagrams.', id: 'Ikon standar internasional untuk menggambar diagram rangkaian secara rapi.' }, example: { en: 'A circle with an X is the universal symbol for a Lamp.', id: 'Lingkaran berisi tanda X adalah simbol universal Lampu.' }, emoji: '📐' },
    { termEn: 'Series Circuit', termId: 'Rangkaian Seri', pronunciation: '/ˈsɪə.riːz/', definition: { en: 'Single-loop circuit where bulbs share voltage and all fail if one breaks.', id: 'Rangkaian satu jalur di mana lampu berbagi tegangan dan semua mati jika satu putus.' }, example: { en: 'Adding a second bulb in series makes both bulbs dimmer.', id: 'Menambah lampu kedua secara seri membuat keduanya lebih redup.' }, emoji: '⛓️' },
    { termEn: 'Parallel Circuit', termId: 'Rangkaian Paralel', pronunciation: '/ˈpær.ə.lel/', definition: { en: 'Multi-branch circuit where every bulb receives full voltage independently.', id: 'Rangkaian bercabang di mana tiap lampu mendapat tegangan penuh secara mandiri.' }, example: { en: 'Home rooms and traffic lights are wired in parallel.', id: 'Lampu ruangan rumah dan lalu lintas dipasang paralel.' }, emoji: '🌿' },
    { termEn: 'Mixed Circuit', termId: 'Rangkaian Campuran', pronunciation: '/mɪkst ˈsɜː.kɪt/', definition: { en: 'Combination of Series and Parallel sections (like a home MCB + room branches).', id: 'Gabungan rangkaian Seri dan Paralel (seperti MCB utama + cabang ruangan rumah).' }, example: { en: 'Real house wiring is a smart mixed circuit!', id: 'Instalasi listrik rumah modern adalah rangkaian campuran cerdas!' }, emoji: '🔀' },
    { termEn: 'Power Plant (PLTA/PLTS)', termId: 'Pembangkit Listrik', pronunciation: '/ˈpaʊ.ər plɑːnt/', definition: { en: 'Facility generating electricity from water (PLTA), sun (PLTS), wind (PLTB), or heat.', id: 'Fasilitas penghasil listrik dari air (PLTA), surya (PLTS), angin (PLTB), atau panas.' }, example: { en: 'PLTS Terapung Cirata turns Indonesian sunshine into clean electricity.', id: 'PLTS Terapung Cirata mengubah sinar matahari menjadi listrik bersih.' }, emoji: '🏭' },
    { termEn: 'LED Efficiency', termId: 'Efisiensi Lampu LED', pronunciation: '/el.iːˈdiː/', definition: { en: 'Light-Emitting Diode lamp producing bright light using ~85% less energy than incandescent.', id: 'Lampu LED yang menghasilkan cahaya terang sambil menghemat ~85% energi listrik.' }, example: { en: 'A 9W LED shines just as brightly as an old 60W bulb!', id: 'Lampu LED 9W sama terangnya dengan lampu pijar lama 60W!' }, emoji: '💡' },
  ],
  quiz: [
    {
      id: 'q-e-1', chapterId: 'electricity-circuits', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Which group contains ONLY electrical conductors?', id: 'Kelompok manakah yang HANYA berisi konduktor listrik?' },
      options: [
        { en: 'Copper coin, aluminum foil, steel spoon, graphite', id: 'Koin tembaga, aluminium foil, sendok baja, grafit' },
        { en: 'Plastic straw, rubber eraser, dry wood', id: 'Sedotan plastik, penghapus karet, kayu kering' },
        { en: 'Glass marble, cotton cloth, copper wire', id: 'Kelereng kaca, kain katun, kawat tembaga' },
        { en: 'Paper clip, wooden pencil outer coat, wax', id: 'Klip kertas, kayu luar pensil, lilin' },
      ],
      correctIndex: 0,
      explanation: { en: 'Copper, aluminum, steel, and graphite all let electric current pass through easily!', id: 'Tembaga, aluminium, baja, dan grafit semuanya menghantarkan arus listrik dengan mudah!' },
    },
    {
      id: 'q-e-2', chapterId: 'electricity-circuits', type: 'application', difficulty: 'Explorer',
      question: { en: 'Why are electrical plugs and wire coverings made of PVC plastic or rubber?', id: 'Mengapa colokan listrik dan pembungkus kabel terbuat dari plastik PVC atau karet?' },
      options: [
        { en: 'Because plastic and rubber are insulators that protect our hands from electric shock.', id: 'Karena plastik dan karet adalah isolator yang melindungi tangan kita dari sengatan listrik.' },
        { en: 'Because plastic conducts electricity faster than copper.', id: 'Karena plastik menghantarkan listrik lebih cepat daripada tembaga.' },
        { en: 'Because rubber makes light bulbs twice as bright.', id: 'Karena karet membuat lampu dua kali lebih terang.' },
        { en: 'Only to make cables colorful.', id: 'Hanya agar kabel berwarna-warni.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Insulator jackets trap electric current safely inside the copper wires!', id: 'Selubung isolator menahan arus listrik tetap aman di dalam inti kawat tembaga!' },
    },
    {
      id: 'q-e-3', chapterId: 'electricity-circuits', type: 'cambridge-enquiry', difficulty: 'Scientist',
      question: { en: 'Nadia has 1 battery and 1 glowing bulb in a series circuit. She adds a SECOND identical bulb in series. What happens?', id: 'Nadia punya 1 baterai dan 1 lampu menyala dalam rangkaian seri. Ia menambah lampu KEDUA secara seri. Apa yang terjadi?' },
      options: [
        { en: 'Both bulbs shine DIMMER (and equally dim!) because they share the battery’s voltage.', id: 'Kedua lampu menyala LEBIH REDUP (dan sama redup!) karena berbagi tegangan baterai.' },
        { en: 'Both bulbs shine twice as bright.', id: 'Kedua lampu menyala dua kali lebih terang.' },
        { en: 'Only the first bulb lights up bright while the second stays off.', id: 'Hanya lampu pertama yang menyala terang sementara yang kedua mati.' },
        { en: 'The switch melts immediately.', id: 'Sakelarnya langsung meleleh.' },
      ],
      correctIndex: 0,
      explanation: { en: 'In a series loop, adding extra bulbs splits the voltage across more lamps, making every bulb equally dimmer!', id: 'Pada rangkaian seri, menambah lampu membagi tegangan sehingga tiap lampu menyala sama redup!' },
    },
    {
      id: 'q-e-4', chapterId: 'electricity-circuits', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Why are household lights connected in a PARALLEL circuit rather than a series circuit?', id: 'Mengapa lampu-lampu di rumah dipasang dalam rangkaian PARALEL dan bukan seri?' },
      options: [
        { en: 'So each room switches on/off independently and receives full brightness!', id: 'Agar setiap ruangan bisa dinyalakan/dimatikan terpisah dan mendapat nyala terang penuh!' },
        { en: 'So turning off the bathroom light turns off the kitchen refrigerator too.', id: 'Agar mematikan lampu kamar mandi mematikan kulkas dapur juga.' },
        { en: 'Because parallel circuits need zero wires.', id: 'Karena rangkaian paralel tidak butuh kabel.' },
        { en: 'Because parallel circuits use zero electricity.', id: 'Karena rangkaian paralel tidak memakai listrik.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Parallel branches operate independently at full 220V voltage!', id: 'Cabang paralel bekerja mandiri dan masing-masing menerima tegangan 220V penuh!' },
    },
    {
      id: 'q-e-5', chapterId: 'electricity-circuits', type: 'cambridge-enquiry', difficulty: 'Scientist',
      question: { en: 'If you add a SECOND 1.5V cell (properly aligned + to −) to a 1-bulb circuit, what happens to the bulb?', id: 'Jika kamu menambah sel baterai 1,5V KEDUA (posisi + ke − benar) pada rangkaian 1 lampu, apa yang terjadi pada lampu?' },
      options: [
        { en: 'It glows BRIGHTER because there is greater electrical push (3.0V)!', id: 'Lampu menyala LEBIH TERANG karena dorongan tegangan lebih besar (3,0V)!' },
        { en: 'It turns dimmer.', id: 'Lampu menjadi lebih redup.' },
        { en: 'It stops working completely.', id: 'Lampu mati total.' },
        { en: 'It changes color to green.', id: 'Lampu berubah warna menjadi hijau.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Two cells aligned + to − double the voltage (3.0V), pushing stronger current so the lamp shines brighter!', id: 'Dua sel baterai tersusun + ke − menggandakan tegangan (3,0V), mendorong arus lebih kuat sehingga lampu lebih terang!' },
    },
    {
      id: 'q-e-6', chapterId: 'electricity-circuits', type: 'application', difficulty: 'Master',
      question: { en: 'Which NON-METAL material found inside an ordinary drawing pencil is actually a surprise electrical conductor?', id: 'Bahan NON-LOGAM manakah di dalam pensil gambar biasa yang ternyata merupakan konduktor listrik?' },
      options: [
        { en: 'Graphite (Pencil lead / Isi pensil karbon)', id: 'Grafit (Isi pensil karbon hitam)' },
        { en: 'Pink rubber eraser', id: 'Penghapus karet merah muda' },
        { en: 'Dry cedar wood casing', id: 'Kayu kering pembungkus pensil' },
        { en: 'Plastic paint coat', id: 'Lapisan cat plastik' },
      ],
      correctIndex: 0,
      explanation: { en: 'Graphite conducts electricity smoothly — test it live inside our Electricity Workbench!', id: 'Grafit dapat menghantarkan listrik — coba uji langsung di Virtual Lab Listrik kita!' },
    },
    {
      id: 'q-e-7', chapterId: 'electricity-circuits', type: 'concept', difficulty: 'Explorer',
      question: { en: 'What does an OPEN switch do inside a circuit?', id: 'Apa fungsi sakelar TERBUKA di dalam rangkaian listrik?' },
      options: [
        { en: 'Creates an air gap so electric current stops flowing (OFF).', id: 'Membuka celah udara sehingga arus listrik berhenti mengalir (MATI).' },
        { en: 'Doubles the speed of electricity.', id: 'Menggandakan kecepatan arus listrik.' },
        { en: 'Recharges the battery.', id: 'Mengisi ulang baterai.' },
        { en: 'Turns rubber into copper.', id: 'Mengubah karet menjadi tembaga.' },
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
    {
      id: 'q-e-9', chapterId: 'electricity-circuits', type: 'concept', difficulty: 'Scientist',
      question: { en: 'In a standard Cambridge 6Pe.01 circuit symbol for a single Cell, which vertical line represents the POSITIVE (+) terminal?', id: 'Pada simbol standar Cambridge 6Pe.01 untuk satu Sel Baterai, garis vertikal mana yang melambangkan kutub POSITIF (+)?' },
      options: [
        { en: 'The LONG, thin vertical line!', id: 'Garis vertikal PANJANG dan tipis!' },
        { en: 'The short, thick vertical line.', id: 'Garis vertikal pendek dan tebal.' },
        { en: 'A circle with an X inside.', id: 'Lingkaran dengan tanda X di dalamnya.' },
        { en: 'Cells have no positive terminal.', id: 'Sel tidak memiliki kutub positif.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Long thin line = Positive (+); Short thick line = Negative (−) on every standard cell symbol worldwide!', id: 'Garis panjang tipis = Positif (+); Garis pendek tebal = Negatif (−) di seluruh diagram standar dunia!' },
    },
    {
      id: 'q-e-10', chapterId: 'electricity-circuits', type: 'application', difficulty: 'Scientist',
      question: { en: 'You wire two identical bulbs in PARALLEL to a 3.0V battery. Bulb 1 burns out. What happens to Bulb 2?', id: 'Kamu merangkai dua lampu identik secara PARALEL ke baterai 3,0V. Lampu 1 putus. Apa yang terjadi pada Lampu 2?' },
      options: [
        { en: 'Bulb 2 stays shining at FULL brightness on its own branch!', id: 'Lampu 2 tetap menyala TERANG PENUH di cabangnya sendiri!' },
        { en: 'Bulb 2 goes completely dark immediately.', id: 'Lampu 2 langsung ikut padam total.' },
        { en: 'The battery explodes.', id: 'Baterainya meledak.' },
        { en: 'Bulb 2 turns into a buzzer.', id: 'Lampu 2 berubah menjadi bel.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Because Branch 2 still forms a complete closed loop with the battery, Bulb 2 stays lit unaffected!', id: 'Karena Cabang 2 tetap membentuk lintasan tertutup lengkap dengan baterai, Lampu 2 tetap menyala terang!' },
    },
    {
      id: 'q-e-11', chapterId: 'electricity-circuits', type: 'concept', difficulty: 'Scientist',
      question: { en: 'Which Indonesian renewable power plant converts SUNLIGHT directly into electricity using photovoltaic panels (without any spinning turbine)?', id: 'Pembangkit energi terbarukan Indonesia manakah yang mengubah SINAR MATAHARI langsung menjadi listrik lewat panel fotovoltaik (tanpa turbin berputar)?' },
      options: [
        { en: 'PLTS (Pembangkit Listrik Tenaga Surya / Solar Power Plant)', id: 'PLTS (Pembangkit Listrik Tenaga Surya)' },
        { en: 'PLTA (Hydro Water Dam)', id: 'PLTA (Tenaga Air)' },
        { en: 'PLTB (Wind Turbine)', id: 'PLTB (Tenaga Bayu / Angin)' },
        { en: 'PLTU (Coal Steam Plant)', id: 'PLTU (Tenaga Uap Batu Bara)' },
      ],
      correctIndex: 0,
      explanation: { en: 'Solar panels (PLTS — like Cirata Floating Solar!) use photovoltaic cells to turn sunlight straight into DC electricity!', id: 'Panel surya (PLTS — seperti PLTS Terapung Cirata!) mengubah cahaya matahari langsung menjadi listrik tanpa turbin!' },
    },
    {
      id: 'q-e-12', chapterId: 'electricity-circuits', type: 'application', difficulty: 'Explorer',
      question: { en: 'Why does replacing old 60W incandescent bulbs with 9W LED bulbs help both your family budget and planet Earth?', id: 'Mengapa mengganti lampu pijar 60W lama dengan lampu LED 9W menguntungkan dompet keluarga sekaligus Bumi?' },
      options: [
        { en: 'LEDs give the same bright light using ~85% less electricity and wasting almost zero heat!', id: 'LED memberi cahaya sama terang namun hemat ~85% listrik dan hampir tidak membuang panas!' },
        { en: 'LEDs run on tap water instead of wires.', id: 'LED menyala memakai air keran tanpa kabel.' },
        { en: 'LEDs burn out every single week.', id: 'LED putus setiap satu minggu.' },
        { en: 'LEDs make rooms hotter in summer.', id: 'LED membuat ruangan makin panas.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Less electricity wasted = smaller monthly PLN bills AND less fuel burned at power plants!', id: 'Lebih sedikit listrik terbuang = tagihan PLN lebih hemat DAN lebih ramah lingkungan!' },
    },
    {
      id: 'q-e-13', chapterId: 'electricity-circuits', type: 'application', difficulty: 'Scientist',
      question: { en: 'Why is it SUPER DANGEROUS to touch a wall light switch or hairdryer with dripping wet hands?', id: 'Mengapa SANGAT BERBAHAYA menyentuh sakelar lampu dinding atau pengering rambut dengan tangan basah?' },
      options: [
        { en: 'Tap water contains dissolved minerals that conduct 220V electricity straight into your body!', id: 'Air keran mengandung mineral terlarut yang menghantarkan listrik 220V langsung ke tubuhmu!' },
        { en: 'Water makes plastic melt into lava.', id: 'Air melelehkan plastik menjadi lava.' },
        { en: 'Wet hands make light bulbs turn blue.', id: 'Tangan basah membuat bohlam berwarna biru.' },
        { en: 'Water stops all electricity everywhere.', id: 'Air menghentikan seluruh listrik.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Always dry your hands completely before touching ANY electrical plug, switch, or appliance!', id: 'Selalu keringkan tangan hingga tuntas sebelum menyentuh colokan, sakelar, atau alat listrik apa pun!' },
    },
    {
      id: 'q-e-14', chapterId: 'electricity-circuits', type: 'concept', difficulty: 'Explorer',
      question: { en: 'Rubbing a dry plastic ruler briskly on dry hair makes it attract tiny paper scraps. What kind of electricity is this?', id: 'Menggosok penggaris plastik kering ke rambut kering membuatnya menarik sobekan kertas kecil. Listrik jenis apa ini?' },
      options: [
        { en: 'Static Electricity (Listrik Statis — temporary charge built up by friction)!', id: 'Listrik Statis (muatan sementara yang menumpuk akibat gesekan)!' },
        { en: 'Parallel Grid Current (220V AC).', id: 'Arus listrik paralel PLN 220V.' },
        { en: 'Hydroelectric Dam Power.', id: 'Listrik tenaga bendungan air.' },
        { en: 'Gravity pull.', id: 'Gaya gravitasi.' },
      ],
      correctIndex: 0,
      explanation: { en: 'Friction transfers electrons onto the plastic, creating temporary Static Electricity!', id: 'Gesekan memindahkan elektron ke penggaris plastik sehingga timbul Listrik Statis sementara!' },
    },
    {
      id: 'q-e-15', chapterId: 'electricity-circuits', type: 'cambridge-enquiry', difficulty: 'Master',
      question: { en: 'In a home MIXED circuit, Switch M sits on the main wire before two parallel branches (Lamp A and Lamp B). If Switch M is OPENED, what happens?', id: 'Pada rangkaian CAMPURAN, Sakelar M dipasang di kabel utama sebelum dua cabang paralel (Lampu A dan Lampu B). Jika Sakelar M DIBUKA, apa yang terjadi?' },
      options: [
        { en: 'BOTH Lamp A and Lamp B turn OFF because Switch M breaks the main supply loop!', id: 'KEDUA Lampu A dan Lampu B PADAM karena Sakelar M memutus jalur arus utama!' },
        { en: 'Only Lamp A turns off while Lamp B shines twice as bright.', id: 'Hanya Lampu A padam sementara Lampu B dua kali lebih terang.' },
        { en: 'Both lamps stay lit permanently.', id: 'Kedua lampu tetap menyala terus.' },
        { en: 'Only the battery turns off while lamps stay glowing.', id: 'Hanya baterai mati sementara lampu tetap menyala.' },
      ],
      correctIndex: 0,
      explanation: { en: 'A main switch wired in series with parallel branches controls the entire circuit — just like your house MCB breaker!', id: 'Sakelar utama yang dipasang seri di depan cabang paralel mengendalikan seluruh rangkaian — persis seperti MCB rumah!' },
    },
  ],
  trueFalse: [
    { id: 'tf-e-1', statement: { en: 'Electricity can flow cleanly through an open circuit with a broken wire.', id: 'Listrik tetap bisa mengalir melalui rangkaian terbuka yang kabelnya putus.' }, isTrue: false, explanation: { en: 'FALSE! A circuit MUST form a complete unbroken closed loop for current to flow.', id: 'SALAH! Rangkaian HARUS tertutup sempurna tanpa celah agar arus listrik mengalir.' } },
    { id: 'tf-e-2', statement: { en: 'Copper, aluminum, steel, and pencil graphite are electrical conductors.', id: 'Tembaga, aluminium, baja, dan grafit pensil adalah konduktor listrik.' }, isTrue: true, explanation: { en: 'TRUE! Almost all metals plus carbon graphite conduct electricity well.', id: 'BENAR! Hampir semua logam ditambah grafit karbon menghantarkan listrik dengan baik.' } },
    { id: 'tf-e-3', statement: { en: 'In a series circuit, if one bulb burns out, the remaining bulbs keep shining bright.', id: 'Pada rangkaian seri, jika satu lampu putus, lampu lainnya tetap menyala terang.' }, isTrue: false, explanation: { en: 'FALSE! In series there is only ONE path — if one bulb breaks, ALL bulbs go out!', id: 'SALAH! Di rangkaian seri hanya ada SATU jalur — satu lampu putus, SEMUA ikut padam!' } },
    { id: 'tf-e-4', statement: { en: 'Touch electrical sockets and wall switches ONLY with completely dry hands.', id: 'Sentuh stopkontak dan sakelar dinding HANYA dengan tangan yang benar-benar kering.' }, isTrue: true, explanation: { en: 'TRUE! Tap water contains minerals that conduct electricity and cause dangerous shocks.', id: 'BENAR! Air keran mengandung mineral penghantar listrik yang berbahaya jika tangan basah.' } },
    { id: 'tf-e-5', statement: { en: 'Adding a second 1.5V cell aligned properly (+ to −) makes a bulb glow brighter.', id: 'Menambah baterai 1,5V kedua yang tersusun benar (+ ke −) membuat nyala lampu lebih terang.' }, isTrue: true, explanation: { en: 'TRUE! Two aligned cells double the voltage (3.0V), pushing stronger electric current!', id: 'BENAR! Dua sel tersusun benar menggandakan tegangan (3,0V) sehingga arus lebih kuat dan lampu makin terang!' } },
    { id: 'tf-e-6', statement: { en: 'PVC plastic is placed inside power cables to conduct electricity, while copper is on the outside.', id: 'Plastik PVC dipasang di dalam kabel untuk menghantarkan listrik, sedangkan tembaga di bagian luar.' }, isTrue: false, explanation: { en: 'FALSE! Copper is INSIDE to conduct; PVC plastic is OUTSIDE as a safety insulator!', id: 'SALAH! Tembaga di DALAM untuk menghantarkan; plastik PVC di LUAR sebagai isolator pelindung!' } },
    { id: 'tf-e-7', statement: { en: 'On a standard Cambridge cell symbol, the LONG thin line represents Positive (+) and the SHORT thick line represents Negative (−).', id: 'Pada simbol sel baterai standar Cambridge, garis PANJANG tipis adalah Positif (+) dan garis PENDEK tebal adalah Negatif (−).' }, isTrue: true, explanation: { en: 'TRUE! Long thin = +, Short thick = − everywhere in science!', id: 'BENAR! Panjang tipis = +, Pendek tebal = − di seluruh dunia sains!' } },
    { id: 'tf-e-8', statement: { en: 'Placing two 1.5V cells with + touching + doubles the voltage to 3.0V.', id: 'Memasang dua sel baterai 1,5V dengan posisi + bertemu + menggandakan tegangan menjadi 3,0V.' }, isTrue: false, explanation: { en: 'FALSE! Opposing + to + pushes cancel out to 0V! Always align + to −!', id: 'SALAH! Posisi + bertemu + saling meniadakan jadi 0V! Selalu susun + bertemu −!' } },
    { id: 'tf-e-9', statement: { en: 'A 9W LED bulb can produce the same brightness as a 60W incandescent bulb while saving ~85% energy.', id: 'Lampu LED 9W dapat menghasilkan terang setara lampu pijar 60W sekaligus menghemat ~85% listrik.' }, isTrue: true, explanation: { en: 'TRUE! LEDs waste almost zero electricity as heat and last ~25× longer!', id: 'BENAR! Lampu LED nyaris tidak membuang energi jadi panas dan awet ~25× lebih lama!' } },
    { id: 'tf-e-10', statement: { en: 'Standing underneath a tall solitary tree in an open field during a thunderstorm is a safe shelter.', id: 'Berteduh di bawah pohon tinggi sendirian di tengah lapangan saat badai petir sangat aman.' }, isTrue: false, explanation: { en: 'FALSE! Solitary tall trees attract direct lightning strikes — always shelter inside an enclosed building!', id: 'SALAH! Pohon tinggi tunggal sangat rawan tersambar petir — selalu berlindung di dalam bangunan tertutup!' } },
  ],
  matchPairs: [
    { id: 'm-e-1', left: { en: 'Conductor (Konduktor)', id: 'Konduktor Listrik' }, right: { en: 'Copper wire, steel & graphite', id: 'Kawat tembaga, baja & grafit' } },
    { id: 'm-e-2', left: { en: 'Insulator (Isolator)', id: 'Isolator Listrik' }, right: { en: 'PVC plastic, rubber & dry wood', id: 'Plastik PVC, karet & kayu kering' } },
    { id: 'm-e-3', left: { en: 'Series Circuit (Seri)', id: 'Rangkaian Seri' }, right: { en: '1 single loop; bulbs share voltage', id: '1 jalur; lampu berbagi tegangan' } },
    { id: 'm-e-4', left: { en: 'Parallel Circuit (Paralel)', id: 'Rangkaian Paralel' }, right: { en: 'Separate branches; full brightness', id: 'Banyak cabang; terang penuh mandiri' } },
    { id: 'm-e-5', left: { en: 'Closed Switch', id: 'Sakelar Tertutup' }, right: { en: 'Completes circuit — Lamp ON!', id: 'Menyambung rangkaian — Lampu NYALA!' } },
    { id: 'm-e-6', left: { en: 'Circle with X Symbol', id: 'Simbol Lingkaran Tanda X' }, right: { en: 'Universal Lamp / Bulb icon', id: 'Simbol standar global Lampu' } },
    { id: 'm-e-7', left: { en: 'PLTS (Solar Plant)', id: 'PLTS (Tenaga Surya)' }, right: { en: 'Sunlight → Electricity via panels', id: 'Cahaya Matahari → Listrik panel surya' } },
    { id: 'm-e-8', left: { en: 'LED Bulb (9W)', id: 'Lampu LED (9W)' }, right: { en: 'Bright light saving ~85% energy', id: 'Terang hemat energi hingga ~85%' } },
  ],
};
