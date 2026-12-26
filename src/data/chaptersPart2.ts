import { Chapter } from '../types/curriculum';
import { CHAPTER_8_MAGNETS } from './chapter8Magnets';
import { CHAPTER_10_ELECTRICITY } from './chapter10Electricity';

export const CHAPTERS_PART_2: Chapter[] = [
  CHAPTER_10_ELECTRICITY,
  CHAPTER_8_MAGNETS,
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
