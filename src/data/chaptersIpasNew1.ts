import { Chapter } from '../types/curriculum';
import { CHAPTER_1_PLANTS } from './chapter1Plants';
import { CHAPTER_2_MATTER } from './chapter2Matter';

export const CHAPTERS_IPAS_NEW_1: Chapter[] = [
  CHAPTER_1_PLANTS,
  CHAPTER_2_MATTER,
  {
    id: 'culture-economy',
    number: 4,
    grade: 4,
    strand: 'social',
    slug: 'culture-economy-needs',
    title: {
      en: 'Cultural Diversity, Needs & Economy',
      id: 'Keragaman Budaya, Kebutuhan & Ekonomi',
    },
    subtitle: {
      en: 'Celebrate Bhinneka Tunggal Ika, sort Needs vs. Wants, trace Barter to Money, and explore Producers & Consumers!',
      id: 'Rayakan Bhinneka Tunggal Ika, bedakan Kebutuhan vs. Keinginan, telusuri Barter ke Uang, dan pahami Kegiatan Ekonomi!',
    },
    gradeTag: {
      en: 'Grade 4 • IPAS Social Studies × Cambridge Global Perspectives',
      id: 'Kelas 4 SD • IPAS Sosial & Budaya (Fase B)',
    },
    merdekaRef: {
      en: 'Kurikulum Merdeka IPAS Kelas 4 Bab 6–7: Rich Indonesian Culture & How We Meet Our Needs',
      id: 'Kurikulum Merdeka IPAS Kelas 4 Bab 6–7: Indonesiaku Kaya Budaya & Bagaimana Mendapatkan Semua Keperluan Kita',
    },
    cambridgeRef: {
      en: 'Cambridge Primary Global Perspectives: Local Heritage, Needs vs. Wants, Economic Roles',
      id: 'Cambridge Global Perspectives: Kearifan Lokal, Kebutuhan vs. Keinginan & Peran Ekonomi',
    },
    image: '/images/ch-culture.jpg',
    themeColor: '#D95B24',
    accentBg: 'from-[#EE7B24] to-[#B84710]',
    badgeBg: 'bg-[#FFF0DB] text-[#B84710] border-[#EE7B24]',
    emoji: '🎭',
    learningGoals: [
      { en: 'Appreciate Indonesia’s cultural diversity (traditional houses, dances, batik, languages) under Bhinneka Tunggal Ika.', id: 'Menghargai keragaman budaya Indonesia (rumah adat, tarian, batik, bahasa daerah) dalam semangat Bhinneka Tunggal Ika.' },
      { en: 'Distinguish Primary Needs (food, shelter, clothing), Secondary Needs, and Tertiary Wants.', id: 'Membedakan Kebutuhan Primer (pangan, sandang, papan), Sekunder, dan Tersier (keinginan).' },
      { en: 'Trace how trade evolved from Barter → Commodity Money → Coins/Paper Money → Digital Payments (QRIS).', id: 'Menjelaskan perkembangan transaksi dari Barter → Uang Barang → Uang Logam/Kertas → Pembayaran Digital.' },
      { en: 'Trace economic chains: Production (Produksi), Distribution (Distribusi), and Consumption (Konsumsi).', id: 'Melacak alur kegiatan ekonomi: Produksi, Distribusi, dan Konsumsi.' },
    ],
    concepts: [
      {
        id: 'ce-1',
        title: { en: 'Bhinneka Tunggal Ika: Unity in Diversity & Local Wisdom', id: 'Bhinneka Tunggal Ika & Kearifan Lokal Nusantara' },
        badge: { en: 'Indonesian Heritage', id: 'Warisan Nusantara' },
        body: {
          en: 'Indonesia stretches across over 17,000 islands with more than 1,300 ethnic groups and 700 regional languages! Each region developed unique LOCAL WISDOM (Kearifan Lokal) adapted to nature: Subak water-sharing in Bali, Joglo houses in Java, Rumah Gadang in West Sumatra, Honai in Papua, Batik, Angklung, and Saman Dance — all united by "Bhinneka Tunggal Ika" (Unity in Diversity)!',
          id: 'Indonesia membentang di lebih dari 17.000 pulau dengan 1.300+ suku dan 700+ bahasa daerah! Tiap daerah memiliki KEARIFAN LOKAL yang selaras dengan alam: sistem irigasi Subak di Bali, Rumah Joglo di Jawa, Rumah Gadang di Sumatera Barat, Honai di Papua, Batik, Angklung, dan Tari Saman — semuanya bersatu dalam "Bhinneka Tunggal Ika" (Berbeda-beda tetapi tetap satu)!',
        },
        realWorldExample: {
          en: 'UNESCO recognized Indonesian Batik, Wayang Kulit, Angklung, Saman Dance, and Pinisi boatbuilding as World Cultural Heritage!',
          id: 'UNESCO mengakui Batik, Wayang Kulit, Angklung, Tari Saman, dan kapal Pinisi sebagai Warisan Budaya Dunia!',
        },
        funFact: {
          en: 'Traditional houses are smart physics too: stilt houses (rumah panggung) in Sumatra & Kalimantan keep families cool and safe from floods!',
          id: 'Rumah adat juga cerdas secara fisika: rumah panggung di Sumatera & Kalimantan membuat ruangan sejuk sekaligus aman dari banjir!',
        },
      },
      {
        id: 'ce-2',
        title: { en: 'Needs vs. Wants (Kebutuhan Primer, Sekunder, Tersier)', id: 'Kebutuhan vs. Keinginan (Primer, Sekunder, Tersier)' },
        badge: { en: 'Smart Life Skill', id: 'Kecakapan Hidup' },
        body: {
          en: 'In economics, PRIMARY NEEDS (Kebutuhan Primer) are essentials you MUST have to survive: nutritious Food (pangan), Clothing (sandang), and Shelter (papan). SECONDARY NEEDS (Sekunder) support daily comfort & learning (schoolbooks, bicycle, backpack). TERTIARY WANTS (Tersier) are luxury wishes (collectible toys, designer gadgets) — always prioritize Needs BEFORE Wants!',
          id: 'Dalam ekonomi, KEBUTUHAN PRIMER wajib dipenuhi agar tetap hidup: Pangan (makanan), Sandang (pakaian), dan Papan (tempat tinggal). KEBUTUHAN SEKUNDER menunjang kenyamanan dan belajar (buku sekolah, sepeda, tas). KEBUTUHAN TERSIER bersifat kemewahan/keinginan (mainan koleksi mahal) — selalu dahulukan Kebutuhan sebelum Keinginan!',
        },
        realWorldExample: {
          en: 'If you have Rp 50.000 allowance, buying healthy lunch and a school notebook (Needs) before a rare sticker pack (Want) is smart financial literacy!',
          id: 'Jika punya uang saku Rp 50.000, mendahulukan makan siang sehat dan buku tulis (Kebutuhan) sebelum stiker koleksi (Keinginan) adalah sikap bijak!',
        },
        funFact: {
          en: 'A bicycle might be a secondary need for a student, yet for a courier delivering packages it becomes an essential work tool!',
          id: 'Sepeda bisa menjadi kebutuhan sekunder bagi siswa, tetapi bagi kurir pengantar barang sepeda adalah alat kerja utama!',
        },
        quickCheck: {
          question: { en: 'Which group shows ONLY Primary Needs (Kebutuhan Primer)?', id: 'Kelompok manakah yang HANYA berisi Kebutuhan Primer?' },
          options: [
            { en: 'Clean water, healthy food, clothes, and a safe home.', id: 'Air bersih, makanan sehat, pakaian, dan rumah.' },
            { en: 'Gaming console, sports car, and diamond watch.', id: 'Konsol game, mobil sport, dan jam berlian.' },
            { en: 'Comic books and skateboard.', id: 'Komik dan papan seluncur.' },
          ],
          correctIndex: 0,
          explanation: { en: 'Food/water (pangan), clothing (sandang), and shelter (papan) are our 3 core Primary Needs!', id: 'Pangan (makanan/air), sandang (pakaian), dan papan (rumah) adalah 3 Kebutuhan Primer utama!' },
        },
      },
      {
        id: 'ce-3',
        title: { en: 'From Barter to Rupiah & Digital Money', id: 'Dari Barter ke Uang Rupiah & Pembayaran Digital' },
        badge: { en: 'History of Trade', id: 'Sejarah Transaksi' },
        body: {
          en: 'Long ago, people traded goods directly without money using BARTER (e.g., swapping 2 chickens for a sack of rice). Why was barter hard? Both people had to want each other’s exact item at the same time! So societies invented MONEY (Uang) as a universal medium of exchange — from shells & gold coins, to Indonesian Rupiah banknotes, to fast cashless digital payments today!',
          id: 'Dahulu manusia bertukar barang langsung tanpa uang lewat BARTER (misal menukar 2 ayam dengan sekarung beras). Mengapa barter sulit? Kedua pihak harus sama-sama membutuhkan barang lawan saat itu juga! Maka terciptalah UANG sebagai alat tukar sah — dari kerang & koin emas, uang kertas Rupiah, hingga pembayaran digital (QRIS) masa kini!',
        },
        realWorldExample: {
          en: 'Every Indonesian Rupiah banknote carries portraits of national heroes and traditional dances — reminding us of history while buying daily goods!',
          id: 'Setiap uang kertas Rupiah menampilkan pahlawan nasional dan tarian daerah — mengenalkan sejarah bangsa di setiap transaksi!',
        },
        funFact: {
          en: 'Ancient traders even used salt blocks as currency — that is where the English word "salary" comes from!',
          id: 'Pedagang kuno bahkan pernah memakai balok garam sebagai alat tukar — dari situlah asal kata "salary" (gaji)!',
        },
      },
      {
        id: 'ce-4',
        title: { en: 'Production, Distribution & Consumption', id: 'Produksi, Distribusi & Konsumsi' },
        badge: { en: 'Economic Chain', id: 'Rantai Ekonomi' },
        body: {
          en: 'Every snack or pencil goes through 3 economic stages! (1) PRODUCTION (Produksi): making goods or providing services (farmers growing rice, batik artisans, teachers) — people doing this are PRODUCERS. (2) DISTRIBUTION (Distribusi): delivering goods from makers to markets (trucks, cargo ships, shopkeepers) — called DISTRIBUTORS. (3) CONSUMPTION (Konsumsi): using or enjoying goods/services — YOU are a CONSUMER!',
          id: 'Setiap makanan atau pensil melewati 3 tahap ekonomi! (1) PRODUKSI: menghasilkan barang atau jasa (petani padi, perajin batik, guru) — pelakunya PRODUSEN. (2) DISTRIBUSI: menyalurkan barang dari produsen ke pembeli (truk, kapal kargo, pedagang) — pelakunya DISTRIBUTOR. (3) KONSUMSI: memakai atau menikmati barang/jasa — pelakunya KONSUMEN!',
        },
        realWorldExample: {
          en: 'From rice paddy → farmer harvests (Production) → truck carries rice to market (Distribution) → your family cooks delicious nasi uduk (Consumption)!',
          id: 'Dari sawah → petani panen padi (Produksi) → truk membawa beras ke pasar (Distribusi) → keluargamu memasak nasi uduk (Konsumsi)!',
        },
        funFact: {
          en: 'Doctors, barbers, bus drivers, and teachers provide valuable SERVICES (Jasa) — helpful work rather than physical objects!',
          id: 'Dokter, tukang cukur, sopir bus, dan guru menghasilkan JASA (layanan) yang tak kalah penting dari barang fisik!',
        },
      },
    ],
    videos: [
      {
        id: 'vid-needs-wants',
        youtubeId: 'FpNyTKgi1Io',
        title: { en: 'Economics for Kids: Needs and Wants', id: 'Ekonomi untuk Anak: Kebutuhan vs. Keinginan' },
        channel: 'Teaching Without Frills',
        duration: '3 min',
        summary: { en: 'A bright, easy-to-follow upper-primary lesson showing how to tell essential Needs apart from fun Wants when making smart choices!', id: 'Video cerah dan mudah dipahami tentang cara membedakan Kebutuhan pokok dan Keinginan saat mengambil keputusan!' },
        watchQuestions: [
          { en: 'What makes a NEED different from a WANT?', id: 'Apa yang membedakan KEBUTUHAN dari KEINGINAN?' },
          { en: 'Name 2 Needs and 2 Wants from your own daily life!', id: 'Sebutkan 2 Kebutuhan dan 2 Keinginan dalam keseharianmu!' },
          { en: 'Why is prioritizing Needs important when we have a limited budget?', id: 'Mengapa mendahulukan Kebutuhan itu penting saat uang terbatas?' },
        ],
      },
      {
        id: 'vid-prod-cons',
        youtubeId: 'PAbBd0UjPzE',
        title: { en: 'Producers and Consumers — Social Studies for Kids', id: 'Produsen dan Konsumen — Pelajaran IPS untuk Anak' },
        channel: 'Kids Academy',
        duration: '4 min',
        summary: { en: 'Discover how bakers, farmers, builders, and shoppers work together as Producers and Consumers in every community!', id: 'Pelajari bagaimana pembuat roti, petani, dan pembeli saling bekerja sama sebagai Produsen dan Konsumen di masyarakat!' },
        watchQuestions: [
          { en: 'Can the exact same person be BOTH a producer and a consumer?', id: 'Bisakah orang yang sama berperan sebagai produsen SEKALIGUS konsumen?' },
          { en: 'What is the difference between Goods (Barang) and Services (Jasa)?', id: 'Apa perbedaan antara Barang dan Jasa?' },
          { en: 'Who connects producers in villages with consumers in big cities?', id: 'Siapa yang menghubungkan produsen di desa dengan konsumen di kota besar?' },
        ],
      },
    ],
    fairTest: {
      investigationTitle: { en: 'Cambridge Social Enquiry: Tracing Your Favorite Snack!', id: 'Penyelidikan Sosial: Melacak Asal Camilan Favoritmu!' },
      question: { en: 'How many producers, distributors, and natural regions work together to bring one local snack (like tempe or banana chips) to your lunchbox?', id: 'Berapa banyak produsen, distributor, dan daerah yang bekerja sama menghadirkan satu camilan lokal (misal keripik pisang/tempe) ke kotak bekalmu?' },
      changeVar: { en: 'Compare 2 snacks: one locally made traditional market snack vs. one factory-packaged snack', id: 'Bandingkan 2 camilan: jajanan pasar lokal vs. camilan kemasan pabrik' },
      measureVar: { en: 'Number of steps in the Production → Distribution → Consumption chain and packaging waste created', id: 'Jumlah tahapan rantai Produksi → Distribusi → Konsumsi serta sampah kemasan yang dihasilkan' },
      keepSameVars: [
        { en: 'Interview or read labels carefully for BOTH snacks using the same checklist', id: 'Periksa label atau wawancara penjual memakai daftar cek yang sama' },
        { en: 'Compare similar portion sizes', id: 'Bandingkan porsi yang sebanding' },
      ],
      predictionPrompt: { en: 'I predict local traditional snacks have shorter distribution chains and help neighborhood artisans directly!', id: 'Aku memprediksi jajanan lokal punya rantai distribusi lebih singkat dan langsung mendukung perajin sekitar!' },
      conclusion: { en: 'Understanding supply chains helps us appreciate workers at every step and make eco-friendly consumer choices!', id: 'Memahami rantai ekonomi membuat kita menghargai pekerja di tiap tahap dan menjadi konsumen yang bijak!' },
    },
    vocab: [
      { termEn: 'Local Wisdom', termId: 'Kearifan Lokal', pronunciation: '/ˈləʊ.kəl ˈwɪz.dəm/', definition: { en: 'Traditional knowledge and customs passed down to live harmoniously with nature and community.', id: 'Nilai, adat, dan pengetahuan turun-temurun masyarakat yang selaras dengan alam.' }, example: { en: 'Bali’s Subak irrigation is famous Indonesian local wisdom.', id: 'Irigasi Subak di Bali adalah kearifan lokal Indonesia yang mendunia.' }, emoji: '🌾' },
      { termEn: 'Primary Need', termId: 'Kebutuhan Primer', pronunciation: '/ˈpraɪ.mə.ri niːd/', definition: { en: 'Essential items needed to survive: food, water, clothing, and shelter.', id: 'Kebutuhan pokok wajib untuk bertahan hidup: pangan, sandang, papan.' }, example: { en: 'Nutritious food and clean water are primary needs.', id: 'Makanan bergizi dan air bersih adalah kebutuhan primer.' }, emoji: '🍚' },
      { termEn: 'Want (Tertiary)', termId: 'Keinginan (Tersier)', pronunciation: '/wɒnt/', definition: { en: 'Nice-to-have luxury wishes you can live without.', id: 'Keinginan pelengkap atau barang mewah yang tidak wajib untuk bertahan hidup.' }, example: { en: 'A brand-new video game skin is a want, not a need.', id: 'Skin game baru adalah keinginan, bukan kebutuhan pokok.' }, emoji: '🎮' },
      { termEn: 'Barter', termId: 'Barter', pronunciation: '/ˈbɑː.tər/', definition: { en: 'Trading goods directly for other goods without using money.', id: 'Tukar-menukar barang secara langsung tanpa memakai uang.' }, example: { en: 'Before coins existed, villagers traded fish for rice by barter.', id: 'Sebelum ada uang, warga menukar ikan dengan beras secara barter.' }, emoji: '🤝' },
      { termEn: 'Producer', termId: 'Produsen', pronunciation: '/prəˈdjuː.sər/', definition: { en: 'A person or business who creates goods or provides services.', id: 'Pihak yang membuat barang atau menyediakan jasa.' }, example: { en: 'A batik artisan is a creative producer.', id: 'Perajin batik adalah produsen kreatif.' }, emoji: '🎨' },
      { termEn: 'Distributor', termId: 'Distributor', pronunciation: '/dɪˈstrɪb.jʊ.tər/', definition: { en: 'A person or company delivering goods from producers to consumers.', id: 'Pihak yang menyalurkan barang dari produsen ke konsumen.' }, example: { en: 'Delivery trucks and grocery shops act as distributors.', id: 'Truk pengantar dan toko berperan sebagai distributor.' }, emoji: '🚚' },
      { termEn: 'Consumer', termId: 'Konsumen', pronunciation: '/kənˈsjuː.mər/', definition: { en: 'A person who buys or uses goods and services.', id: 'Pihak yang membeli atau memakai barang dan jasa.' }, example: { en: 'Students eating school lunch are consumers.', id: 'Siswa yang menyantap makan siang adalah konsumen.' }, emoji: '🛍️' },
      { termEn: 'Goods & Services', termId: 'Barang & Jasa', pronunciation: '/ɡʊdz ænd ˈsɜː.vɪsɪz/', definition: { en: 'Goods are physical things you touch; Services are helpful actions people do for you.', id: 'Barang adalah benda berwujud; Jasa adalah layanan bermanfaat yang dilakukan orang lain.' }, example: { en: 'A textbook is a good; teaching a class is a service.', id: 'Buku cetak adalah barang; mengajar di kelas adalah jasa.' }, emoji: '🏪' },
    ],
    quiz: [
      {
        id: 'q-ce-1', chapterId: 'culture-economy', type: 'concept', difficulty: 'Explorer',
        question: { en: 'What does Indonesia’s national motto "Bhinneka Tunggal Ika" mean?', id: 'Apa arti semboyan nasional Indonesia "Bhinneka Tunggal Ika"?' },
        options: [
          { en: 'Unity in Diversity (Different yet still one).', id: 'Berbeda-beda tetapi tetap satu jua.' },
          { en: 'Everyone must speak only one regional language.', id: 'Semua harus memakai satu bahasa daerah saja.' },
          { en: 'Trade only using gold coins.', id: 'Berdagang hanya memakai koin emas.' },
          { en: 'Every island has the exact same weather.', id: 'Setiap pulau cuacanya sama.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Bhinneka Tunggal Ika celebrates Indonesia’s rich ethnicities, religions, and cultures united in harmony!', id: 'Bhinneka Tunggal Ika merayakan keberagaman suku, budaya, dan agama Indonesia yang bersatu dalam harmoni!' },
      },
      {
        id: 'q-ce-2', chapterId: 'culture-economy', type: 'application', difficulty: 'Explorer',
        question: { en: 'A farmer grows sweet mangoes in Probolinggo, a truck brings them to Jakarta, and Dina eats one. What role is the TRUCK DRIVER?', id: 'Petani memanen mangga di Probolinggo, truk membawanya ke Jakarta, lalu Dina memakannya. Apa peran SOPIR TRUK?' },
        options: [
          { en: 'Distributor (Distribusi)', id: 'Distributor (Distribusi)' },
          { en: 'Consumer (Konsumsi)', id: 'Konsumen (Konsumsi)' },
          { en: 'Only a raw material', id: 'Hanya bahan mentah' },
          { en: 'A primary need', id: 'Kebutuhan primer' },
        ],
        correctIndex: 0,
        explanation: { en: 'Farmer = Producer, Truck Driver = Distributor, Dina = Consumer!', id: 'Petani = Produsen, Sopir Truk = Distributor, Dina = Konsumen!' },
      },
      {
        id: 'q-ce-3', chapterId: 'culture-economy', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Why did humans eventually replace the BARTER system with MONEY?', id: 'Mengapa manusia akhirnya mengganti sistem BARTER dengan UANG?' },
        options: [
          { en: 'Because finding someone who wants your exact item at the same time is hard, and money sets fair standard value.', id: 'Karena sulit menemukan orang yang saling cocok barang tukarnya di saat bersamaan, dan uang punya nilai standar.' },
          { en: 'Because goods disappeared from Earth.', id: 'Karena semua barang hilang dari Bumi.' },
          { en: 'Because paper was invented before farming.', id: 'Karena kertas ditemukan sebelum bertani.' },
          { en: 'Because barter was illegal everywhere.', id: 'Karena barter dilarang di mana-mana.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Money solves the "double coincidence of wants" problem and is portable, divisible, and widely accepted!', id: 'Uang mempermudah transaksi karena diterima semua orang, mudah dibawa, dan punya nilai ukur yang jelas!' },
      },
      {
        id: 'q-ce-4', chapterId: 'culture-economy', type: 'application', difficulty: 'Explorer',
        question: { en: 'Which job provides a SERVICE (Jasa) rather than manufacturing a physical object?', id: 'Pekerjaan manakah yang menghasilkan JASA daripada membuat benda fisik?' },
        options: [
          { en: 'Doctor, Teacher, and Dentist (Dokter, Guru, Dokter Gigi)', id: 'Dokter, Guru, dan Dokter Gigi' },
          { en: 'Shoe factory worker', id: 'Pembuat sepatu di pabrik' },
          { en: 'Rice farmer', id: 'Petani padi' },
          { en: 'Furniture carpenter', id: 'Pengrajin meja kayu' },
        ],
        correctIndex: 0,
        explanation: { en: 'Doctors and teachers help people through skills and care — that is an economic Service (Jasa)!', id: 'Dokter dan guru membantu masyarakat melalui keahlian dan layanan — itulah Jasa!' },
      },
      {
        id: 'q-ce-5', chapterId: 'culture-economy', type: 'concept', difficulty: 'Scientist',
        question: { en: 'Bali’s famous cooperative rice-field irrigation tradition recognized by UNESCO is called:', id: 'Kearifan lokal sistem pengairan sawah bersama dari Bali yang diakui UNESCO adalah:' },
        options: [
          { en: 'Subak', id: 'Subak' },
          { en: 'Honai', id: 'Honai' },
          { en: 'Angklung', id: 'Angklung' },
          { en: 'Wayang', id: 'Wayang' },
        ],
        correctIndex: 0,
        explanation: { en: 'Subak fairly shares mountain water among Balinese farmers following the Tri Hita Karana harmony philosophy!', id: 'Subak membagi air irigasi secara adil antar petani Bali berdasarkan filosofi harmoni Tri Hita Karana!' },
      },
      {
        id: 'q-ce-6', chapterId: 'culture-economy', type: 'application', difficulty: 'Scientist',
        question: { en: 'Which traditional house comes from West Sumatra (Minangkabau) with curved buffalo-horn roofs?', id: 'Rumah adat manakah yang berasal dari Sumatera Barat (Minangkabau) dengan atap melengkung bagai tanduk kerbau?' },
        options: [
          { en: 'Rumah Gadang', id: 'Rumah Gadang' },
          { en: 'Rumah Joglo', id: 'Rumah Joglo' },
          { en: 'Rumah Honai', id: 'Rumah Honai' },
          { en: 'Rumah Tongkonan', id: 'Rumah Tongkonan' },
        ],
        correctIndex: 0,
        explanation: { en: 'Rumah Gadang is the iconic traditional house of Minangkabau, West Sumatra!', id: 'Rumah Gadang adalah rumah adat khas suku Minangkabau dari Sumatera Barat!' },
      },
      {
        id: 'q-ce-7', chapterId: 'culture-economy', type: 'cambridge-enquiry', difficulty: 'Scientist',
        question: { en: 'Rafi wants a new soccer jersey (Rp 120.000) AND needs new rain boots for school (Rp 90.000), but only saved Rp 100.000. What is the wisest choice?', id: 'Rafi ingin jersey bola baru (Rp 120.000) DAN butuh sepatu hujan sekolah (Rp 90.000), tapi tabungannya Rp 100.000. Pilihan terbijak?' },
        options: [
          { en: 'Buy the school rain boots (Need) first and keep saving Rp 10.000 toward future goals.', id: 'Membeli sepatu hujan sekolah (Kebutuhan) dahulu dan menyisihkan Rp 10.000 untuk tabungan.' },
          { en: 'Spend all Rp 100.000 on candy.', id: 'Menghabiskan seluruh Rp 100.000 untuk permen.' },
          { en: 'Borrow money without a plan to repay.', id: 'Meminjam uang tanpa rencana mengembalikan.' },
          { en: 'Throw away the savings.', id: 'Membuang uang tabungan.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Great financial decision-making always covers essential Needs first before Wants!', id: 'Keputusan keuangan cerdas selalu mendahulukan Kebutuhan penting sebelum Keinginan!' },
      },
      {
        id: 'q-ce-8', chapterId: 'culture-economy', type: 'application', difficulty: 'Master',
        question: { en: 'How can Upper Primary students actively help preserve Indonesia’s cultural diversity?', id: 'Bagaimana siswa SD kelas atas dapat berperan aktif melestarikan keragaman budaya Indonesia?' },
        options: [
          { en: 'Learning regional dances/arts, proudly wearing batik, and respecting friends from every ethnic background.', id: 'Mempelajari tari/seni daerah, bangga memakai batik, dan menghormati teman dari semua suku.' },
          { en: 'Mocking accents from other provinces.', id: 'Mengejek logat bahasa dari provinsi lain.' },
          { en: 'Forgetting regional languages completely.', id: 'Melupakan bahasa daerah sepenuhnya.' },
          { en: 'Refusing to learn about other islands.', id: 'Menolak belajar tentang pulau lain.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Tolerance, curiosity, and pride keep Indonesia’s rich cultural heritage alive for future generations!', id: 'Toleransi, rasa ingin tahu, dan kebanggaan menjaga warisan budaya Indonesia tetap lestari!' },
      },
    ],
    trueFalse: [
      { id: 'tf-ce-1', statement: { en: 'Food, clean water, clothing, and shelter are Primary Needs.', id: 'Makanan, air bersih, pakaian, dan rumah adalah Kebutuhan Primer.' }, isTrue: true, explanation: { en: 'TRUE! Humans cannot survive healthily without Primary Needs.', id: 'BENAR! Manusia wajib memenuhi Kebutuhan Primer untuk bertahan hidup sehat.' } },
      { id: 'tf-ce-2', statement: { en: 'A teacher working in a school is a CONSUMER of education.', id: 'Guru yang mengajar di sekolah berperan sebagai KONSUMEN pendidikan.' }, isTrue: false, explanation: { en: 'FALSE! A teacher is a PRODUCER of educational services; students receive/consume the learning!', id: 'SALAH! Guru adalah PRODUSEN jasa pendidikan; siswa yang menerima layanan pendidikan!' } },
      { id: 'tf-ce-3', statement: { en: 'Barter requires using banknotes and coins.', id: 'Sistem barter mewajibkan penggunaan uang kertas dan koin.' }, isTrue: false, explanation: { en: 'FALSE! Barter is swapping goods directly WITHOUT money!', id: 'SALAH! Barter adalah tukar barang langsung TANPA memakai uang!' } },
      { id: 'tf-ce-4', statement: { en: 'Rumah Honai is a warm round traditional house from Papua.', id: 'Rumah Honai adalah rumah adat berbentuk bulat hangat yang berasal dari Papua.' }, isTrue: true, explanation: { en: 'TRUE! Honai’s dome shape keeps families cozy in Papua’s cool highlands!', id: 'BENAR! Bentuk kubah Honai menjaga kehangatan di pegunungan Papua yang dingin!' } },
      { id: 'tf-ce-5', statement: { en: 'Distributors help move products from farms and factories to shops near your home.', id: 'Distributor membantu menyalurkan produk dari kebun dan pabrik ke toko dekat rumahmu.' }, isTrue: true, explanation: { en: 'TRUE! Distribution connects producers to consumers!', id: 'BENAR! Distribusi menghubungkan produsen dengan konsumen!' } },
      { id: 'tf-ce-6', statement: { en: 'Indonesia only has 3 regional languages across the whole country.', id: 'Indonesia hanya memiliki 3 bahasa daerah di seluruh negeri.' }, isTrue: false, explanation: { en: 'FALSE! Indonesia has OVER 700 regional languages, unified by Bahasa Indonesia!', id: 'SALAH! Indonesia memiliki LEBIH DARI 700 bahasa daerah, yang dipersatukan oleh Bahasa Indonesia!' } },
    ],
    matchPairs: [
      { id: 'm-ce-1', left: { en: 'Producer (Produsen)', id: 'Produsen' }, right: { en: 'Farmer harvesting rice & batik maker', id: 'Petani padi & perajin batik' } },
      { id: 'm-ce-2', left: { en: 'Distributor (Distributor)', id: 'Distributor' }, right: { en: 'Cargo truck & market shopkeeper', id: 'Truk pengantar & pedagang pasar' } },
      { id: 'm-ce-3', left: { en: 'Consumer (Konsumen)', id: 'Konsumen' }, right: { en: 'Family enjoying dinner & wearing clothes', id: 'Keluarga menyantap makanan & memakai baju' } },
      { id: 'm-ce-4', left: { en: 'Primary Need (Primer)', id: 'Kebutuhan Primer' }, right: { en: 'Healthy food, clothing & home', id: 'Pangan, sandang & papan' } },
      { id: 'm-ce-5', left: { en: 'Subak (Bali)', id: 'Subak (Bali)' }, right: { en: 'Traditional rice-field water sharing', id: 'Kearifan lokal irigasi sawah' } },
      { id: 'm-ce-6', left: { en: 'Barter', id: 'Barter' }, right: { en: 'Trading goods directly without money', id: 'Menukar barang langsung tanpa uang' } },
    ],
  },
];
