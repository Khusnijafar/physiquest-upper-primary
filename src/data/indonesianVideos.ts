import { BiText, VideoLesson } from '../types/curriculum';

// 12 verified (YouTube oEmbed HTTP 200) Bahasa Indonesia kid-friendly IPAS SD videos — 1 per chapter!
export const INDONESIAN_CHAPTER_VIDEOS: Record<string, VideoLesson> = {
  'plants-photosynthesis': {
    id: 'vid-id-plants',
    youtubeId: 'aAab1UxZd9Y',
    videoLang: 'id',
    title: {
      en: '[ID] Plant Adaptations & Special Traits (SayaBisa)',
      id: 'Ciri Khusus & Adaptasi Unik Tumbuhan (SayaBisa)',
    },
    channel: 'Geniora SayaBisa (Bahasa Indonesia)',
    duration: '5 min',
    summary: {
      en: 'Indonesian animated lesson exploring how plants adapt their leaves, roots, and stems to survive in water, deserts, and rainforests!',
      id: 'Animasi seru berbahasa Indonesia tentang cara tumbuhan beradaptasi lewat daun, akar, dan batang di berbagai habitat!',
    },
    watchQuestions: [
      { en: 'Why do desert cacti have needle-shaped spines instead of wide leaves?', id: 'Mengapa kaktus gurun berdaun duri dan berbatang tebal?' },
      { en: 'How do floating water lilies (teratai) stay buoyant on ponds?', id: 'Bagaimana daun lebar dan batang berongga membantu teratai mengapung?' },
      { en: 'What makes Venus flytraps and pitcher plants (kantong semar) unique?', id: 'Apa keunikan tumbuhan pemakan serangga seperti kantong semar?' },
    ],
    watchAnswers: [
      { en: 'Spines reduce water evaporation while thick green stems store water & do photosynthesis!', id: 'Duri mengurangi penguapan air, sementara batang tebal menyimpan air sekaligus berfotosintesis!' },
      { en: 'Hollow air-filled stems provide upthrust and wide leaves capture lots of sunlight & speed evaporation!', id: 'Batang berongga berisi udara memberi daya apung dan daun lebar mempercepat penguapan serta menangkap cahaya!' },
      { en: 'They trap insects to obtain extra nitrogen nutrients missing from swampy soil!', id: 'Mereka menangkap serangga untuk memenuhi kebutuhan nutrisi nitrogen yang sedikit di tanah rawa!' },
    ],
  },
  'states-of-matter': {
    id: 'vid-id-matter',
    youtubeId: '7Bz39tK5lTM',
    videoLang: 'id',
    title: {
      en: '[ID] Changes of State of Matter (SayaBisa)',
      id: 'Perubahan Wujud Benda: Padat, Cair & Gas (SayaBisa)',
    },
    channel: 'Geniora SayaBisa (Bahasa Indonesia)',
    duration: '5 min',
    summary: {
      en: 'Clear Indonesian animation covering all 6 changes of state: mencair, membeku, menguap, mengembun, menyublim, and mengkristal!',
      id: 'Animasi jernih membahas 6 perubahan wujud benda (mencair, membeku, menguap, mengembun, menyublim, mengkristal) dengan contoh sehari-hari!',
    },
    watchQuestions: [
      { en: 'Which 3 phase changes ABSORB heat energy?', id: '3 perubahan wujud mana yang MENYERAP kalor (panas)?' },
      { en: 'Which 3 phase changes RELEASE heat energy?', id: '3 perubahan wujud mana yang MELEPAS kalor (mendingin)?' },
      { en: 'Give 1 everyday example of Sublimation (Menyublim) at home!', id: 'Sebutkan 1 contoh Menyublim yang ada di rumahmu!' },
    ],
    watchAnswers: [
      { en: 'Melting (Mencair), Evaporation (Menguap), and Sublimation (Menyublim)!', id: 'Mencair, Menguap, dan Menyublim!' },
      { en: 'Freezing (Membeku), Condensation (Mengembun), and Deposition (Mengkristal)!', id: 'Membeku, Mengembun, dan Mengkristal!' },
      { en: 'Camphor mothballs (kapur barus) shrinking in a wardrobe or solid air fresheners!', id: 'Kapur barus (kamper) di lemari pakaian atau pengharum ruangan padat yang lama-lama mengecil!' },
    ],
  },
  'forces-motion': {
    id: 'vid-id-forces',
    youtubeId: '-whzxEfRcmQ',
    videoLang: 'id',
    title: {
      en: '[ID] Forces & Motion — How Forces Move Objects (SayaBisa)',
      id: 'Gaya dan Gerak: Gaya Memengaruhi Gerak Benda (SayaBisa)',
    },
    channel: 'Geniora SayaBisa (Bahasa Indonesia)',
    duration: '4 min',
    summary: {
      en: 'Discover in Bahasa Indonesia how pushes and pulls start, stop, speed up, redirect, and reshape everyday objects!',
      id: 'Pelajari dalam Bahasa Indonesia bagaimana gaya menggerakkan benda diam, menghentikan benda bergerak, mengubah kecepatan, arah, dan bentuk!',
    },
    watchQuestions: [
      { en: 'Name 4 effects a force can have on an object!', id: 'Sebutkan 4 pengaruh gaya terhadap benda!' },
      { en: 'What happens when a goalkeeper catches a fast-flying soccer ball?', id: 'Pengaruh gaya apa yang terjadi saat kiper menangkap bola yang melaju kencang?' },
      { en: 'How is muscular force (gaya otot) different from friction (gaya gesek)?', id: 'Apa bedanya gaya otot dengan gaya gesek?' },
    ],
    watchAnswers: [
      { en: 'Start motion, stop motion, change speed/direction, and change shape!', id: 'Menggerakkan benda diam, menghentikan gerak, mengubah kecepatan/arah, dan mengubah bentuk!' },
      { en: 'Force stops a moving object (changing moving → stationary)!', id: 'Gaya membuat benda bergerak menjadi diam!' },
      { en: 'Muscular force comes from our body muscles pushing/pulling; friction happens when two surfaces rub opposing motion!', id: 'Gaya otot berasal dari tarikan/dorongan otot tubuh; gaya gesek muncul saat dua permukaan bersentuhan melawan gerak!' },
    ],
  },
  'culture-economy': {
    id: 'vid-id-culture',
    youtubeId: '3vT8VTMh1M8',
    videoLang: 'id',
    title: {
      en: '[ID] Grade 4 Economic Activities: Production, Distribution & Consumption',
      id: 'IPS Kelas 4: Kegiatan Ekonomi (Produksi, Distribusi & Konsumsi)',
    },
    channel: 'Video Pembelajaran IPS SD (Bahasa Indonesia)',
    duration: '5 min',
    summary: {
      en: 'Indonesian classroom lesson walking through Producers, Distributors, and Consumers with relatable Indonesian daily examples!',
      id: 'Pembahasan lengkap berbahasa Indonesia tentang alur Produksi, Distribusi, dan Konsumsi beserta contoh pekerjaan di sekitar kita!',
    },
    watchQuestions: [
      { en: 'Who are the Producers, Distributors, and Consumers in a local bakery?', id: 'Siapa Produsen, Distributor, dan Konsumen dalam usaha roti?' },
      { en: 'Why is Distribution essential between villages and cities?', id: 'Mengapa kegiatan Distribusi sangat penting antara desa dan kota?' },
      { en: 'Give 2 examples of Service producers (Produsen Jasa)!', id: 'Berikan 2 contoh Produsen Jasa di lingkungan rumahmu!' },
    ],
    watchAnswers: [
      { en: 'Baker = Producer; Delivery van & shop = Distributor; Family eating bread = Consumer!', id: 'Pembuat roti = Produsen; Kurir/toko = Distributor; Pembeli yang makan roti = Konsumen!' },
      { en: 'Without distributors, farm harvests in villages could never reach city shoppers fresh!', id: 'Tanpa distributor, hasil panen petani di desa tidak bisa sampai dengan segar ke warga kota!' },
      { en: 'Teachers, doctors, barbers, mechanics, and bus drivers!', id: 'Guru, dokter, tukang cukur, montir bengkel, dan sopir angkutan!' },
    ],
  },
  'light-shadows': {
    id: 'vid-id-light',
    youtubeId: 'tEiTBJaGwPU',
    videoLang: 'id',
    title: {
      en: '[ID] Properties of Light & Vision (SayaBisa)',
      id: 'Sifat-Sifat Cahaya & Organ Penglihatan Mata (SayaBisa)',
    },
    channel: 'Geniora SayaBisa (Bahasa Indonesia)',
    duration: '6 min',
    summary: {
      en: 'Fun Indonesian animation reviewing straight rays, reflection, refraction, dispersion, and how human eyes focus light clearly!',
      id: 'Animasi seru Bahasa Indonesia membahas 5 sifat cahaya (merambat lurus, tembus bening, pantul, bias, urai) serta cara kerja mata kita!',
    },
    watchQuestions: [
      { en: 'List all 5 core properties of light taught in Kurikulum Merdeka!', id: 'Sebutkan 5 sifat cahaya utama dalam Kurikulum Merdeka!' },
      { en: 'Which part of the eye controls how much light enters?', id: 'Bagian mata manakah yang mengatur banyak sedikitnya cahaya yang masuk?' },
      { en: 'How can kids protect their eyes when reading or using tablets?', id: 'Bagaimana cara menjaga kesehatan mata saat membaca atau memakai layar?' },
    ],
    watchAnswers: [
      { en: 'Travels straight, passes through transparent objects, reflects, refracts (bends), and disperses into rainbows!', id: 'Merambat lurus, menembus benda bening, dapat dipantulkan, dapat dibiaskan, dan dapat diuraikan!' },
      { en: 'The Iris adjusts the Pupil size (smaller in bright light, wider in dim light)!', id: 'Iris mengatur besar-kecilnya Pupil (mengecil saat terang, melebar saat gelap)!' },
      { en: 'Read in bright lighting at ~30 cm distance, rest eyes every 20 minutes, and eat vitamin A!', id: 'Membaca di tempat terang berjarak ~30 cm, istirahatkan mata berkala, dan konsumsi vitamin A!' },
    ],
  },
  'sound-vibrations': {
    id: 'vid-id-sound',
    youtubeId: 'x1x71WPgy8I',
    videoLang: 'id',
    title: {
      en: '[ID] Vibrations, Frequency & Sound Waves (SayaBisa)',
      id: 'Getaran, Frekuensi & Gelombang Bunyi (SayaBisa)',
    },
    channel: 'Geniora SayaBisa (Bahasa Indonesia)',
    duration: '5 min',
    summary: {
      en: 'Indonesian animated breakdown of vibrations, amplitude, frequency, pitch, and how waves carry sound energy!',
      id: 'Animasi seru Bahasa Indonesia menjelaskan getaran, amplitudo, frekuensi, tinggi nada, dan perambatan gelombang bunyi!',
    },
    watchQuestions: [
      { en: 'What determines Pitch (tinggi-rendah nada), and what determines Volume (kuat-lemah bunyi)?', id: 'Apa penentu tinggi-rendah nada, dan apa penentu kuat-lemah bunyi?' },
      { en: 'Why is outer space totally silent?', id: 'Mengapa ruang angkasa sama sekali tidak ada bunyi?' },
      { en: 'Name 2 materials that absorb echoes (peredam bunyi) in studios!', id: 'Sebutkan 2 bahan peredam bunyi yang sering dipakai di studio musik!' },
    ],
    watchAnswers: [
      { en: 'Frequency (vibration speed) sets Pitch; Amplitude (vibration size) sets Volume!', id: 'Frekuensi (kecepatan getaran) menentukan tinggi nada; Amplitudo (besar getaran) menentukan volume!' },
      { en: 'Outer space is a vacuum with zero air particles to pass vibrations along!', id: 'Ruang angkasa adalah ruang hampa tanpa partikel medium untuk merambatkan getaran!' },
      { en: 'Acoustic foam, thick carpets, wool felt, and heavy velvet curtains!', id: 'Busa akustik, karpet tebal, kain wol, dan tirai kain tebal!' },
    ],
  },
  'ecosystems-earth': {
    id: 'vid-id-eco',
    youtubeId: 'Ibv6duDhWeU',
    videoLang: 'id',
    title: {
      en: '[ID] Understanding Food Chains in Ecosystems (Studycle Kids)',
      id: 'Mengenal Rantai Makanan & Ekosistem | IPA SD',
    },
    channel: 'Studycle Kids (Bahasa Indonesia)',
    duration: '4 min',
    summary: {
      en: 'Kid-friendly Indonesian animation tracing Producers, Primary/Secondary/Tertiary Consumers, and Decomposers in Indonesian ecosystems!',
      id: 'Animasi anak SD Bahasa Indonesia mengupas Produsen, Konsumen tingkat I–III, dan Pengurai dalam ekosistem sawah & hutan!',
    },
    watchQuestions: [
      { en: 'Why must every food chain start with a green plant Producer?', id: 'Mengapa rantai makanan selalu berawal dari tumbuhan hijau sebagai Produsen?' },
      { en: 'What happens to a rice field if all predators disappear?', id: 'Apa akibatnya bagi sawah jika semua pemangsa hama hilang?' },
      { en: 'What role do mushrooms & soil bacteria play?', id: 'Apa peran jamur dan bakteri tanah dalam ekosistem?' },
    ],
    watchAnswers: [
      { en: 'Only green Producers can trap sunlight energy via photosynthesis to make food for everyone else!', id: 'Hanya tumbuhan hijau (Produsen) yang mampu menangkap energi matahari lewat fotosintesis menjadi sumber makanan!' },
      { en: 'Herbivore pests like rats or grasshoppers multiply rapidly and destroy crops!', id: 'Hama herbivora seperti tikus atau belalang meledak jumlahnya dan merusak panen!' },
      { en: 'They act as Decomposers turning dead matter back into fertile soil nutrients!', id: 'Mereka berperan sebagai Pengurai (dekomposer) yang mengembalikan nutrisi ke tanah!' },
    ],
  },
  'magnets-magnetism': {
    id: 'vid-id-magnet',
    youtubeId: 'yhn5ea-EKSE',
    videoLang: 'id',
    title: {
      en: '[ID] 3 Ways to Make a Magnet — Grade 5 Science (SayaBisa)',
      id: '3 Cara Membuat Magnet: Gosok, Induksi & Elektromagnet (SayaBisa)',
    },
    channel: 'Geniora SayaBisa (Bahasa Indonesia)',
    duration: '5 min',
    summary: {
      en: 'Animated Indonesian science lesson demonstrating stroking (menggosok), induction (induksi), and electromagnets step by step!',
      id: 'Animasi IPA SD Kelas 5 menjelaskan langkah membuat magnet dengan cara menggosok, induksi, dan mengalirkan arus listrik (elektromagnet)!',
    },
    watchQuestions: [
      { en: 'When stroking an iron nail with a magnet, why must you stroke in ONE direction only?', id: 'Saat menggosok paku besi dengan magnet, mengapa arah gosokan harus SEARAH?' },
      { en: 'What happens to an electromagnet when you disconnect the battery?', id: 'Apa yang terjadi pada elektromagnet saat baterainya dilepas?' },
      { en: 'Name 2 everyday inventions that rely on magnets!', id: 'Sebutkan 2 benda sehari-hari yang memanfaatkan magnet!' },
    ],
    watchAnswers: [
      { en: 'Stroking one way aligns tiny internal magnetic domains neatly in the same direction!', id: 'Menggosok searah menata magnet-magnet elementer di dalam besi agar berbaris rapi!' },
      { en: 'Its magnetic pull switches OFF immediately so lifted steel drops!', id: 'Sifat kemagnetannya langsung hilang sehingga logam yang menempel terlepas!' },
      { en: 'Compasses, fridge door seals, loudspeakers, electric motors, and Maglev trains!', id: 'Kompas, pintu kulkas, pengeras suara (speaker), dinamo kipas, dan kereta Maglev!' },
    ],
  },
  'human-body-systems': {
    id: 'vid-id-body',
    youtubeId: 'QR_m6tVHtyQ',
    videoLang: 'id',
    title: {
      en: '[ID] Human Digestive System & Healthy Habits (SayaBisa)',
      id: 'Sistem Pencernaan Manusia & Pola Makan Sehat (SayaBisa)',
    },
    channel: 'Geniora SayaBisa (Bahasa Indonesia)',
    duration: '6 min',
    summary: {
      en: 'Complete Indonesian animated tour of human digestive organs, enzymes, nutrient absorption, and keeping our tummy healthy!',
      id: 'Animasi lengkap berbahasa Indonesia tentang organ pencernaan, enzim, penyerapan sari makanan, dan menjaga kesehatan tubuh!',
    },
    watchQuestions: [
      { en: 'What happens to food inside the stomach (lambung)?', id: 'Apa yang terjadi pada makanan di dalam lambung?' },
      { en: 'Compare the job of the Small Intestine vs. Large Intestine!', id: 'Bandingkan tugas Usus Halus vs. Usus Besar!' },
      { en: 'Name 2 healthy eating habits that protect your digestive organs!', id: 'Sebutkan 2 kebiasaan makan sehat untuk menjaga organ pencernaan!' },
    ],
    watchAnswers: [
      { en: 'Gastric acid (HCl) kills germs and stomach muscles + enzymes churn food into nutrient soup!', id: 'Asam lambung (HCl) membunuh kuman sementara otot lambung dan enzim melumatkan makanan!' },
      { en: 'Small intestine absorbs nutrients into blood; Large intestine absorbs leftover water!', id: 'Usus halus menyerap sari-sari makanan ke darah; Usus besar menyerap sisa air!' },
      { en: 'Eat fiber-rich veggies & fruits, chew thoroughly, wash hands before eating, and drink plenty of water!', id: 'Makan sayur & buah berserat, mengunyah dengan baik, cuci tangan sebelum makan, dan cukup minum air!' },
    ],
  },
  'electricity-circuits': {
    id: 'vid-id-elec',
    youtubeId: 'HPVWZtUIuos',
    videoLang: 'id',
    title: {
      en: '[ID] Types of Electrical Circuits: Series, Parallel & Mixed (SayaBisa)',
      id: 'Jenis-Jenis Rangkaian Listrik: Seri, Paralel & Campuran (SayaBisa)',
    },
    channel: 'Geniora SayaBisa (Bahasa Indonesia)',
    duration: '5 min',
    summary: {
      en: 'Indonesian animation comparing Series, Parallel, and Mixed circuits — brightness, switches, advantages, and home wiring!',
      id: 'Animasi Bahasa Indonesia membandingkan rangkaian Seri, Paralel, dan Campuran — kecerahan lampu, kelebihan, dan penerapannya di rumah!',
    },
    watchQuestions: [
      { en: 'What happens in a Series circuit if one bulb breaks?', id: 'Apa yang terjadi pada rangkaian Seri jika satu bohlam putus?' },
      { en: 'Why are bedroom and living room lights wired in Parallel?', id: 'Mengapa lampu kamar tidur dan ruang tamu dipasang secara Paralel?' },
      { en: 'Give 1 advantage of a Series circuit (like a simple flashlight)!', id: 'Sebutkan 1 kelebihan rangkaian Seri (misal pada senter)!' },
    ],
    watchAnswers: [
      { en: 'All bulbs go out because the single pathway is broken!', id: 'Semua lampu ikut padam karena jalur tunggal arusnya terputus!' },
      { en: 'So each room switches on/off independently and glows at full brightness!', id: 'Agar tiap ruangan bisa dinyalakan/dimatikan terpisah dan menyala sama terang!' },
      { en: 'It is simple, neat, and uses less copper wire!', id: 'Susunannya sederhana, rapi, dan lebih hemat kabel!' },
    ],
  },
  'energy-heat-space': {
    id: 'vid-id-space',
    youtubeId: '4VeDjYu87SQ',
    videoLang: 'id',
    title: {
      en: '[ID] Earth’s Rotation & Revolution Explained (SayaBisa)',
      id: 'Peristiwa Rotasi dan Revolusi Bumi Serta Akibatnya (SayaBisa)',
    },
    channel: 'Geniora SayaBisa (Bahasa Indonesia)',
    duration: '5 min',
    summary: {
      en: 'Clear Indonesian animation showing how Earth’s 24-hour rotation creates Day/Night & WIB/WITA/WIT while 365-day orbit creates Seasons!',
      id: 'Animasi jernih Bahasa Indonesia menjelaskan akibat Rotasi Bumi (siang-malam, perbedaan waktu) & Revolusi Bumi (pergantian musim, kalender Masehi)!',
    },
    watchQuestions: [
      { en: 'Name 2 real-world effects of Earth’s 24-hour Rotation!', id: 'Sebutkan 2 akibat nyata dari Rotasi Bumi 24 jam!' },
      { en: 'Name 2 real-world effects of Earth’s 365¼-day Revolution around the Sun!', id: 'Sebutkan 2 akibat nyata dari Revolusi Bumi 365¼ hari!' },
      { en: 'Why do leap years (tahun kabisat) add February 29 every 4 years?', id: 'Mengapa setiap 4 tahun sekali ada tanggal 29 Februari (tahun kabisat)?' },
    ],
    watchAnswers: [
      { en: 'Day & Night cycle, apparent sunrise/sunset, and Indonesia’s 3 time zones (WIB/WITA/WIT)!', id: 'Pergantian siang & malam, gerak semu harian Matahari, serta perbedaan waktu WIB/WITA/WIT!' },
      { en: 'Changes of seasons (with Earth’s 23.5° tilt), changing constellations, and the 1-year calendar!', id: 'Pergantian musim (bersama kemiringan 23,5°), rasi bintang berbeda, dan kalender Masehi!' },
      { en: 'Because ¼ day × 4 years adds up to 1 full extra calendar day!', id: 'Karena kelebihan ¼ hari × 4 tahun terkumpul menjadi 1 hari penuh tambahan!' },
    ],
  },
  'indonesia-history-world': {
    id: 'vid-id-indo',
    youtubeId: '8Yi0rhvp5fo',
    videoLang: 'id',
    title: {
      en: '[ID] Geographic Characteristics of Indonesia — Maritime & Agrarian (kejarcita)',
      id: 'Karakteristik Geografis Wilayah Indonesia: Maritim & Agraris (kejarcita)',
    },
    channel: 'kejarcita (Bahasa Indonesia)',
    duration: '5 min',
    summary: {
      en: 'Indonesian elementary social studies lesson explaining Indonesia’s strategic crossroads between 2 continents & 2 oceans and our rich natural heritage!',
      id: 'Video IPS SD Bahasa Indonesia mengulas letak geografis strategis Indonesia di antara 2 benua & 2 samudra serta kekayaan maritim dan agraris!',
    },
    watchQuestions: [
      { en: 'Why is Indonesia called BOTH a Maritime and an Agrarian nation?', id: 'Mengapa Indonesia dijuluki Negara Maritim SEKALIGUS Negara Agraris?' },
      { en: 'Name the 2 continents and 2 oceans surrounding Indonesia!', id: 'Sebutkan 2 benua dan 2 samudra yang mengapit Indonesia!' },
      { en: 'How does Indonesia’s crossroads position benefit global trade and culture?', id: 'Apa keuntungan posisi silang Indonesia bagi perdagangan dan budaya?' },
    ],
    watchAnswers: [
      { en: '2/3 of Indonesia is ocean (Maritime) while volcanic tropical islands have ultra-fertile farmland (Agrarian)!', id: '2/3 wilayahnya lautan luas (Maritim) dan daratannya bertanah vulkanik subur untuk pertanian (Agraris)!' },
      { en: 'Asia & Australia continents; Indian & Pacific oceans!', id: 'Benua Asia & Australia; Samudra Hindia & Samudra Pasifik!' },
      { en: 'It places Indonesia at the center of global shipping lanes, connecting diverse cultures and international trade!', id: 'Menjadikan Indonesia pusat jalur pelayaran perdagangan dunia dan kaya akulturasi budaya!' },
    ],
  },
};

// Model self-check answers for the existing 24 English videos (matched by video.id)
export const ENGLISH_VIDEO_ANSWERS: Record<string, BiText[]> = {
  'vid-photo-binocs': [
    { en: 'Sunlight, Water (from roots), and Carbon Dioxide (CO₂ from air)!', id: 'Cahaya matahari, Air (dari akar), dan Karbon Dioksida (CO₂ dari udara)!' },
    { en: 'Chlorophyll — the green pigment inside leaf cells!', id: 'Klorofil — zat hijau daun di dalam sel daun!' },
    { en: 'Fresh Oxygen gas (O₂)!', id: 'Gas Oksigen segar (O₂)!' },
  ],
  'vid-plantparts-binocs': [
    { en: 'Roots spread deep and wide into soil like an underground anchor!', id: 'Akar menyebar kuat dan dalam ke tanah seperti jangkar penopang!' },
    { en: 'The stem holds the plant upright and carries water up & food down!', id: 'Batang menopang tegak tumbuhan serta mengangkut air ke atas & makanan ke seluruh bagian!' },
    { en: 'Bright colors and sweet scents attract pollinators like bees and butterflies!', id: 'Warna cerah dan wangi nektar mengundang lebah dan kupu-kupu membantu penyerbukan!' },
  ],
  'vid-matter-binocs': [
    { en: 'Solid particles pack tightly in fixed rows; gas particles zoom far apart freely!', id: 'Partikel padat sangat rapat teratur; partikel gas bergerak bebas sangat berjauhan!' },
    { en: 'Solids: desk, pencil; Liquids: drinking water, ink; Gases: classroom air, oxygen!', id: 'Padat: meja, pensil; Cair: air minum, tinta; Gas: udara kelas, oksigen!' },
    { en: 'Yes! Because gas particles have big empty gaps between them!', id: 'Ya! Karena jarak antar partikel gas sangat renggang sehingga bisa dimampatkan!' },
  ],
  'vid-changes-fuseschool': [
    { en: 'Pure water freezes at 0°C and boils at 100°C!', id: 'Air murni membeku pada 0°C dan mendidih pada 100°C!' },
    { en: 'Particles gain energy, move faster, and spread farther apart!', id: 'Partikel menyerap energi, bergerak makin cepat, dan jaraknya makin renggang!' },
    { en: 'Condensation (Gas cooling back into Liquid)!', id: 'Mengembun / Kondensasi (Gas mendingin kembali menjadi Cair)!' },
  ],
  'vid-gravity-binocs': [
    { en: 'Always straight toward the CENTER of the Earth!', id: 'Selalu menuju PUSAT Bumi (ke bawah)!' },
    { en: 'Everything not bolted down — including oceans, air, and people — would float into space!', id: 'Semua benda, air laut, dan atmosfer akan melayang lepas ke luar angkasa!' },
    { en: 'The Sun’s huge gravitational pull bends Earth’s forward motion into a steady orbit!', id: 'Tarikan gravitasi besar Matahari menjaga gerak Bumi tetap melingkar pada orbitnya!' },
  ],
  'vid-friction-mocomi': [
    { en: 'Grooved treads increase grip (friction) so bikes and shoes don’t slip on wet surfaces!', id: 'Alur bergerigi memperbesar gaya gesek agar sepeda dan sepatu tidak tergelincir!' },
    { en: 'Helpful for brakes & walking; engineers reduce it with oil & wheels in engines and slides!', id: 'Bermanfaat pada rem & sol sepatu; dikurangi dengan oli/pelumas pada mesin dan rantai sepeda!' },
    { en: 'The smoothest surface (like ice or smooth plastic) creates the least opposing friction!', id: 'Permukaan paling licin (seperti es atau plastik halus) menghasilkan gesekan terkecil!' },
  ],
  'vid-needs-wants': [
    { en: 'Needs are required for survival & health (food, water, home); Wants are fun extras!', id: 'Kebutuhan wajib untuk hidup sehat (makan, air, rumah); Keinginan hanyalah pelengkap!' },
    { en: 'Needs: nutritious meals & school shoes; Wants: toys or collectible cards!', id: 'Kebutuhan: makan bergizi & sepatu sekolah; Keinginan: mainan atau kartu koleksi!' },
    { en: 'Meeting essential Needs first keeps us healthy, safe, and financially wise!', id: 'Mendahulukan Kebutuhan membuat hidup tetap sehat, aman, dan bijak mengatur uang!' },
  ],
  'vid-prod-cons': [
    { en: 'Yes! A baker produces bread, then becomes a consumer when buying shoes or groceries!', id: 'Ya! Pembuat roti adalah produsen roti, lalu menjadi konsumen saat membeli sepatu atau sayur!' },
    { en: 'Goods are physical items you hold; Services are helpful work people perform!', id: 'Barang adalah benda berwujud; Jasa adalah layanan/keahlian yang dilakukan untuk orang lain!' },
    { en: 'Distributors (delivery trucks, ships, and market shops)!', id: 'Distributor (truk ekspedisi, kapal kargo, dan toko/pasar)!' },
  ],
  'vid-light-binocs': [
    { en: 'Transparent lets all light pass; Translucent scatters some; Opaque blocks 100%!', id: 'Transparan meneruskan semua cahaya; Translusen sebagian samar; Opak menghalangi 100%!' },
    { en: 'Light slows down and bends (Refraction), making the pencil look broken!', id: 'Cahaya melambat dan membelok (Pembiasan), membuat pensil tampak patah!' },
    { en: 'Natural: Sun, fireflies; Artificial: LED lamp, flashlight!', id: 'Alami: Matahari, kunang-kunang; Buatan: lampu LED, senter!' },
  ],
  'vid-shadow-binocs': [
    { en: '1. A Light Source, 2. An Opaque Object, and 3. A Surface/Screen behind it!', id: '1. Sumber Cahaya, 2. Benda Gelap (Opak), dan 3. Layar/Permukaan penangkap bayangan!' },
    { en: 'At noon the Sun shines almost straight overhead, casting the shortest shadow!', id: 'Saat tengah hari Matahari tepat di atas kepala sehingga bayangan paling pendek!' },
    { en: 'No — clear glass lets light pass straight through, so it makes almost no shadow!', id: 'Tidak — kaca bening meneruskan cahaya sehingga hampir tidak membentuk bayangan gelap!' },
  ],
  'vid-sound-binocs': [
    { en: 'Sound waves vibrate the eardrum → tiny ear bones → cochlea → electrical nerve signals to the brain!', id: 'Gelombang menggetarkan gendang telinga → tulang pendengaran → rumah siput → saraf ke otak!' },
    { en: 'Decibels (dB)!', id: 'Desibel (dB)!' },
    { en: 'Tightly packed solid particles pass vibrations fastest; spread-out gas particles pass them slowest!', id: 'Partikel padat yang rapat merambatkan getaran tercepat; partikel gas yang renggang paling lambat!' },
  ],
  'vid-sound-scishow': [
    { en: 'The rice grains jump and bounce because invisible sound waves shake the drum skin!', id: 'Butiran beras melompat karena getaran gelombang bunyi menggoyangkan permukaan drum!' },
    { en: 'Tighter rubber bands vibrate faster, producing a HIGHER pitch!', id: 'Karet yang lebih kencang bergetar lebih cepat sehingga nadanya LEBIH TINGGI!' },
    { en: 'Yes — by observing dancing rice grains, rippling water, or a buzzing tuning fork!', id: 'Ya — lewat gerakan beras di drum, riak air, atau garpu tala yang bergetar!' },
  ],
  'vid-foodchain-cck': [
    { en: 'From the SUN — captured first by green plants!', id: 'Dari MATAHARI — ditangkap pertama kali oleh tumbuhan hijau!' },
    { en: 'Because they produce their own food using sunlight, water, and CO₂!', id: 'Karena mereka mampu memproduksi makanannya sendiri lewat fotosintesis!' },
    { en: 'Decomposers recycle dead plants and animals back into rich nutrients for soil!', id: 'Pengurai mendaur ulang sisa makhluk hidup kembali menjadi zat hara subur bagi tanah!' },
  ],
  'vid-watercycle-binocs': [
    { en: 'Thermal & light energy from the SUN!', id: 'Energi panas dari MATAHARI!' },
    { en: 'Rising water vapor cools high up and condenses into tiny floating droplets!', id: 'Uap air mendingin di langit tinggi lalu mengembun menjadi titik-titik air awan!' },
    { en: 'Soil acts like a sponge soaking rainwater underground instead of flooding streets!', id: 'Tanah bertindak seperti spons yang menyerap air hujan ke bawah tanah sehingga mencegah genangan!' },
  ],
  'vid-mag-scishow': [
    { en: 'Steel contains iron (ferromagnetic); wood and plastic are non-magnetic!', id: 'Baja mengandung besi (magnetik), sedangkan kayu dan plastik non-magnetik!' },
    { en: 'Like poles (N–N) REPEL and push each other away!', id: 'Kutub senama (U–U) saling TOLAK-MENOLAK menjauh!' },
    { en: 'Hold a strong magnet underneath a thin wooden/cardboard desk — magnetic fields pass right through!', id: 'Gerakkan magnet kuat di bawah meja tipis — medan magnet dapat menembus benda non-magnetik!' },
  ],
  'vid-mag-learnbright': [
    { en: 'Magnetic: Iron, Steel, Nickel, Cobalt; Non-magnetic metals: Aluminum, Copper, Gold, Silver!', id: 'Magnetik: Besi, Baja, Nikel, Kobalt; Non-magnetik: Aluminium, Tembaga, Emas, Perak!' },
    { en: 'At its two ends — the North and South Poles!', id: 'Di kedua ujungnya — Kutub Utara dan Kutub Selatan!' },
    { en: 'The operator switches the electric current OFF, turning off the magnetic force instantly!', id: 'Operator memutus arus listrik (OFF) sehingga gaya magnet langsung hilang dan besi jatuh!' },
  ],
  'vid-digest-binocs': [
    { en: 'Saliva softens food and contains enzymes (amylase) that start breaking down starch right away!', id: 'Air liur melembutkan makanan dan enzim ptialin mulai memecah karbohidrat menjadi gula sederhana!' },
    { en: 'The Small Intestine (Usus Halus)!', id: 'Usus Halus (Small Intestine)!' },
    { en: 'Water and fiber keep food moving smoothly and prevent constipation!', id: 'Air dan serat melancarkan gerakan usus besar dan mencegah sembelit!' },
  ],
  'vid-resp-binocs': [
    { en: 'The Diaphragm muscle underneath your lungs!', id: 'Otot Diafragma di bawah paru-paru!' },
    { en: 'We breathe IN Oxygen (O₂) and breathe OUT Carbon Dioxide (CO₂)!', id: 'Kita menghirup Oksigen (O₂) dan mengembuskan Karbon Dioksida (CO₂)!' },
    { en: 'Clean air keeps delicate alveoli walls healthy for smooth oxygen transfer into blood!', id: 'Udara bersih menjaga dinding halus alveolus tetap sehat agar pertukaran oksigen lancar!' },
  ],
  'vid-elec-stem': [
    { en: 'Tiny charged particles called electrons moving around the closed loop!', id: 'Partikel bermuatan sangat kecil (elektron) yang mengalir di lintasan tertutup!' },
    { en: 'Conductors: copper wire, steel spoon; Insulators: rubber eraser, plastic ruler!', id: 'Konduktor: kawat tembaga, sendok baja; Isolator: penghapus karet, penggaris plastik!' },
    { en: 'Electricity cannot jump across empty air gaps — it needs a continuous conducting loop!', id: 'Listrik tidak bisa melompati celah terbuka — arus butuh jalur tertutup yang menyambung!' },
  ],
  'vid-elec-binocs': [
    { en: 'Lightning bolts in thunderstorm clouds — proving lightning is giant static electricity!', id: 'Petir di awan badai — membuktikan petir adalah fenomena listrik statis raksasa!' },
    { en: 'Lightning carries millions of volts and is extremely dangerous — stay safely indoors during storms!', id: 'Petir bertegangan jutaan volt dan sangat mematikan — selalu berlindung di dalam ruangan saat badai!' },
    { en: 'Lamps, refrigerators, fans, computers, and school projectors!', id: 'Lampu, kulkas, kipas angin, komputer, dan proyektor kelas!' },
  ],
  'vid-heat-transfer': [
    { en: 'Conduction — heat transferring directly through solid metal!', id: 'Konduksi — panas merambat langsung melalui logam padat!' },
    { en: 'Warm fluid RISES while cooler fluid SINKS in a circular convection current!', id: 'Zat cair/gas hangat NAIK dan yang lebih dingin TURUN membentuk arus konveksi!' },
    { en: 'By Radiation — electromagnetic heat waves needing NO medium!', id: 'Melalui Radiasi — pancaran gelombang panas tanpa perlu zat perantara!' },
  ],
  'vid-solar-binocs': [
    { en: '4 Rocky Inner: Mercury, Venus, Earth, Mars; 4 Outer Giants: Jupiter, Saturn, Uranus, Neptune!', id: '4 Dalam Berbatu: Merkurius, Venus, Bumi, Mars; 4 Luar Raksasa: Jupiter, Saturnus, Uranus, Neptunus!' },
    { en: 'Saturn — famous for its dazzling rings of ice and rock!', id: 'Saturnus — terkenal dengan cincin es dan batuannya yang indah!' },
    { en: 'The Sun’s powerful Gravity!', id: 'Gravitasi Matahari yang sangat besar!' },
  ],
  'vid-continents-kids': [
    { en: 'Asia — the largest continent by both land area and population!', id: 'Asia — benua terbesar baik luas wilayah maupun jumlah penduduknya!' },
    { en: 'Antarctica — preserved peacefully for international science!', id: 'Antarktika — dijaga khusus untuk penelitian ilmiah internasional!' },
    { en: 'Between Asia and Australia!', id: 'Di antara Benua Asia dan Benua Australia!' },
  ],
  'vid-money-trade': [
    { en: 'Because different climates grew unique crops & spices unavailable elsewhere!', id: 'Karena iklim berbeda menghasilkan rempah dan komoditas unik yang tak tumbuh di negeri lain!' },
    { en: 'Export = selling local goods abroad; Import = buying foreign goods into your country!', id: 'Ekspor = menjual barang lokal ke luar negeri; Impor = membeli barang luar negeri!' },
    { en: 'Indonesian specialty coffee, batik, cocoa, spices, and wooden crafts!', id: 'Kopi unggulan Indonesia, batik, kakao/cokelat, rempah-rempah, dan kerajinan kayu!' },
  ],
};
