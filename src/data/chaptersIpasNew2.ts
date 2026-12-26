import { Chapter } from '../types/curriculum';
import { CHAPTER_7_ECOSYSTEMS } from './chapter7Ecosystems';
import { CHAPTER_9_HUMAN_BODY } from './chapter9HumanBody';

export const CHAPTERS_IPAS_NEW_2: Chapter[] = [
  CHAPTER_7_ECOSYSTEMS,
  CHAPTER_9_HUMAN_BODY,
  {
    id: 'indonesia-history-world',
    number: 12,
    grade: 6,
    strand: 'social',
    slug: 'indonesia-geography-history-world',
    title: {
      en: 'Indonesian Geography, History & Global World',
      id: 'Geografi Indonesia, Sejarah & Dunia Global',
    },
    subtitle: {
      en: 'Explore our Maritime-Agrarian Archipelago, 3 Time Zones (WIB/WITA/WIT), Independence Heroes, 6 Continents & ASEAN!',
      id: 'Jelajahi Negara Maritim-Agraris, 3 Zona Waktu (WIB/WITA/WIT), Sejarah Kemerdekaan, 6 Benua & Peran Indonesia di ASEAN/Dunia!',
    },
    gradeTag: {
      en: 'Grade 5–6 • IPAS Social Studies × Cambridge Global Perspectives',
      id: 'Kelas 5–6 SD • IPAS Geografi, Sejarah & Global (Fase C)',
    },
    merdekaRef: {
      en: 'Kurikulum Merdeka IPAS Kelas 5 Bab 6 & Kelas 6 Bab 2–4: Indonesia’s Wealth, History & World',
      id: 'Kurikulum Merdeka IPAS Kelas 5 Bab 6 & Kelas 6 Bab 2–4: Indonesiaku Kaya Raya, Sejarah Perjuangan & Indonesia di Dunia',
    },
    cambridgeRef: {
      en: 'Cambridge Global Perspectives: World Continents, Maps/Time Zones, History & International Cooperation',
      id: 'Cambridge Global Perspectives: Peta & Benua Dunia, Sejarah & Kerja Sama Internasional (ASEAN/PBB)',
    },
    image: '/images/ch-indonesia-world.jpg',
    themeColor: '#1D4E89',
    accentBg: 'from-[#224E7A] to-[#B83227]',
    badgeBg: 'bg-[#E3ECFA] text-[#1D3E63] border-[#1D4E89]',
    emoji: '🌏',
    learningGoals: [
      { en: 'Locate Indonesia geographically between 2 continents (Asia & Australia) and 2 oceans (Indian & Pacific) with 3 time zones (WIB, WITA, WIT).', id: 'Menjelaskan letak geografis Indonesia di antara 2 benua (Asia & Australia) dan 2 samudra (Hindia & Pasifik) serta 3 zona waktu (WIB, WITA, WIT).' },
      { en: 'Explain why Indonesia is BOTH a Maritime (ocean) and Agrarian (farming) nation with rich biodiversity.', id: 'Menjelaskan mengapa Indonesia disebut Negara Maritim sekaligus Negara Agraris yang kaya keanekaragaman hayati.' },
      { en: 'Recall key milestones of Indonesian Independence: Budi Utomo (1908), Sumpah Pemuda (1928), Proclamation (17 Aug 1945).', id: 'Memahami tonggak sejarah perjuangan: Budi Utomo (1908), Sumpah Pemuda (1928), dan Proklamasi (17 Agustus 1945).' },
      { en: 'Recognize world continents, globalization, Export-Import trade, and Indonesia’s founding role in ASEAN (1967)!', id: 'Mengenal benua-benua dunia, globalisasi, Ekspor-Impor, serta peran Indonesia sebagai pendiri ASEAN (1967)!' },
    ],
    concepts: [
      {
        id: 'iw-1',
        title: { en: 'Strategic Archipelago: Maritime, Agrarian & 3 Time Zones', id: 'Negara Maritim-Agraris & 3 Zona Waktu Indonesia' },
        badge: { en: 'IPAS Geography', id: 'Geografi Nusantara' },
        body: {
          en: 'Indonesia sits at a super-strategic global crossroads between 2 CONTINENTS (Asia & Australia) and 2 OCEANS (Indian & Pacific)! Because 2/3 of Indonesia is ocean, we are a MARITIME NATION (Negara Maritim) rich in fish, coral reefs, and shipping lanes. Because volcanic tropical islands are super fertile, we are also an AGRARIAN NATION (Negara Agraris) growing rice, spices, coffee, and cacao! Spanning 5,100 km East–West gives Indonesia 3 time zones: WIB (UTC+7), WITA (UTC+8), and WIT (UTC+9)!',
          id: 'Indonesia berada di posisi silang strategis antara 2 BENUA (Asia & Australia) dan 2 SAMUDRA (Hindia & Pasifik)! Karena 2/3 wilayahnya lautan, Indonesia adalah NEGARA MARITIM kaya ikan & jalur pelayaran. Karena tanah vulkanik tropisnya subur, Indonesia juga NEGARA AGRARIS penghasil padi, rempah, kopi, dan kakao! Luasnya yang membentang 5.100 km membagi Indonesia menjadi 3 zona waktu: WIB (UTC+7), WITA (UTC+8), dan WIT (UTC+9)!',
        },
        realWorldExample: {
          en: 'When students in Jakarta (WIB) start school at 07:00 AM, students in Bali/Makassar (WITA) are already at 08:00 AM, and students in Jayapura, Papua (WIT) are at 09:00 AM!',
          id: 'Saat siswa di Jakarta (WIB) mulai belajar pukul 07.00 pagi, di Bali/Makassar (WITA) sudah pukul 08.00, dan di Jayapura, Papua (WIT) sudah pukul 09.00!',
        },
        funFact: {
          en: 'Indonesia’s unique wildlife splits along the Wallace & Weber lines — Komodo dragons, Orangutans, and Birds of Paradise (Cenderawasih) live nowhere else wild on Earth!',
          id: 'Fauna unik Indonesia terbagi garis Wallace & Weber — Komodo, Orangutan, dan Burung Cenderawasih adalah satwa endemik kebanggaan Indonesia!',
        },
        quickCheck: {
          question: { en: 'If it is 09:00 AM in Surabaya (WIB), what time is it right now in Jayapura, Papua (WIT)?', id: 'Jika di Surabaya (WIB) pukul 09.00 pagi, pukul berapakah saat ini di Jayapura, Papua (WIT)?' },
          options: [
            { en: '11:00 AM WIT (+2 hours ahead)', id: '11.00 WIT (lebih cepat 2 jam)' },
            { en: '07:00 AM WIT', id: '07.00 WIT' },
            { en: '09:00 AM WIT (same time)', id: '09.00 WIT (sama)' },
          ],
          correctIndex: 0,
          explanation: { en: 'WIT (UTC+9) is 2 hours ahead of WIB (UTC+7), and WITA (UTC+8) is 1 hour ahead of WIB!', id: 'WIT (UTC+9) lebih cepat 2 jam dari WIB (UTC+7), sedangkan WITA lebih cepat 1 jam dari WIB!' },
        },
      },
      {
        id: 'iw-2',
        title: { en: 'Road to Independence: Spice Trade to 17 August 1945', id: 'Perjuangan Kemerdekaan: Rempah Nusantara hingga 17 Agustus 1945' },
        badge: { en: 'IPAS Kelas 6 Bab 2', id: 'IPAS Kelas 6 Bab 2' },
        body: {
          en: 'Centuries ago, European explorers sailed to Nusantara searching for precious SPICES (cloves, nutmeg, pepper) — leading to long colonial hardship. Brave regional heroes (Pattimura, Diponegoro, Cut Nyak Dien, Hasanuddin) fought back, until youth united nationally: Budi Utomo (1908), Sumpah Pemuda / Youth Pledge (28 Oct 1928: One Homeland, One Nation, One Language!), culminating on 17 AUGUST 1945 when Ir. Soekarno and Drs. Moh. Hatta proclaimed Indonesia’s Independence!',
          id: 'Berabad lalu penjelajah Eropa datang mencari REMPAH-REMPAH berharga (cengkeh, pala, lada) yang memicu masa penjajahan. Pahlawan daerah (Pattimura, Diponegoro, Cut Nyak Dien, Hasanuddin) berjuang gigih hingga lahir persatuan nasional: Budi Utomo (1908), Sumpah Pemuda (28 Okt 1928: Satu Tanah Air, Satu Bangsa, Satu Bahasa!), dan puncaknya 17 AGUSTUS 1945 saat Ir. Soekarno & Drs. Moh. Hatta memproklamasikan Kemerdekaan Indonesia!',
        },
        realWorldExample: {
          en: 'Every 17 August, kids across Indonesia celebrate Independence Day with flag ceremonies, kerupuk-eating races, and teamwork games honoring our heroes’ unity!',
          id: 'Setiap 17 Agustus, anak-anak Indonesia merayakan Kemerdekaan dengan upacara bendera dan lomba kebersamaan untuk mengenang jasa pahlawan!',
        },
        funFact: {
          en: 'Ibu Fatmawati hand-sewed the first Red-and-White Sang Saka Merah Putih flag raised at Jalan Pegangsaan Timur 56 in Jakarta!',
          id: 'Ibu Fatmawati menjahit sendiri Bendera Pusaka Sang Saka Merah Putih yang dikibarkan di Jl. Pegangsaan Timur No. 56 Jakarta!',
        },
      },
      {
        id: 'iw-3',
        title: { en: 'Exploring the World’s Continents & Climates', id: 'Menjelajahi Benua-Benua & Iklim Dunia' },
        badge: { en: 'IPAS Kelas 6 Bab 3', id: 'IPAS Kelas 6 Bab 3' },
        body: {
          en: 'Planet Earth has 6 inhabited continents (7 including icy Antarctica!): ASIA (largest & home to Indonesia!), AFRICA (Sahara Desert & savanna wildlife), EUROPE (historic cities & Alps), NORTH AMERICA, SOUTH AMERICA (Amazon Rainforest & Andes), AUSTRALIA/OCEANIA (kangaroos & Great Barrier Reef), and ANTARCTICA (icy science research continent). Climate zones range from Tropical near the Equator, to Temperate 4-season zones, to freezing Polar regions!',
          id: 'Bumi memiliki 6 benua berpenghuni (7 termasuk Antarktika bersalju!): ASIA (terbesar, tempat Indonesia berada!), AFRIKA (Gurun Sahara & sabana), EROPA (kota bersejarah & Pegunungan Alpen), AMERIKA UTARA, AMERIKA SELATAN (Hutan Amazon), AUSTRALIA/OSEANIA (kanguru), dan ANTARKTIKA (benua es penelitian sains). Iklim dunia terbagi menjadi Tropis (dekat Khatulistiwa), Subtropis/Sedang, dan Kutub!',
        },
        realWorldExample: {
          en: 'Indonesia has a warm Tropical climate with lush rainforests, while Japan & Europe sit in Temperate zones with Spring, Summer, Autumn, and snowy Winter!',
          id: 'Indonesia beriklim Tropis hangat dengan hutan hujan lebat, sedangkan Jepang & Eropa beriklim Sedang dengan 4 musim termasuk salju!',
        },
        funFact: {
          en: 'Asia covers nearly 30% of Earth’s entire land area and is home to more than HALF of all people on planet Earth!',
          id: 'Benua Asia mencakup hampir 30% daratan Bumi dan dihuni lebih dari SEPARUH penduduk dunia!',
        },
      },
      {
        id: 'iw-4',
        title: { en: 'Globalization, Export-Import & Indonesia in ASEAN', id: 'Globalisasi, Ekspor-Impor & Peran Indonesia di ASEAN' },
        badge: { en: 'IPAS Kelas 6 Bab 4', id: 'IPAS Kelas 6 Bab 4' },
        body: {
          en: 'GLOBALIZATION connects countries closely through the internet, fast flights, culture, and trade! No country produces everything alone: Indonesia EXPORTS (sells abroad) coffee, batik, cocoa, spices, and furniture, and IMPORTS (buys from abroad) certain machines, wheat, or medical tech. On 8 August 1967, Indonesia (represented by Adam Malik) co-founded ASEAN with Malaysia, Thailand, Singapore, and the Philippines to build peaceful Southeast Asian cooperation!',
          id: 'GLOBALISASI menghubungkan negara-negara lewat internet, transportasi cepat, budaya, dan perdagangan! Indonesia melakukan EKSPOR (menjual ke luar negeri) kopi, batik, kakao, rempah, dan mebel, serta IMPOR (membeli dari luar negeri) mesin atau teknologi tertentu. Pada 8 Agustus 1967, Indonesia (diwakili Adam Malik) ikut mendirikan ASEAN bersama Malaysia, Thailand, Singapura, dan Filipina demi perdamaian dan kerja sama Asia Tenggara!',
        },
        realWorldExample: {
          en: 'The ASEAN Secretariat headquarters proudly stands right in Jakarta, Indonesia, and Indonesia regularly hosts international climate, sports (Asian Games), and youth exchanges!',
          id: 'Gedung Sekretariat ASEAN berdiri megah di Jakarta, Indonesia, dan Indonesia aktif menjadi tuan rumah ajang internasional & pertukaran pelajar!',
        },
        funFact: {
          en: 'Smart Global Citizens follow "Think Globally, Act Locally" — learning English & technology while proudly loving Indonesian culture and local products!',
          id: 'Warga dunia cerdas menerapkan "Berpikir Global, Bertindak Lokal" — menguasai bahasa Inggris & teknologi sambil mencintai budaya serta produk Indonesia!',
        },
      },
    ],
    videos: [
      {
        id: 'vid-continents-kids',
        youtubeId: 'wYYakyS_HOg',
        title: { en: 'Seven Continents of the World — Geography for Kids', id: 'Tujuh Benua di Dunia — Geografi Seru untuk Anak' },
        channel: 'Educational Geography Kids',
        duration: '5 min',
        summary: { en: 'Fly around planet Earth exploring all continents, oceans, famous landmarks, wildlife, and where Asia & Indonesia fit on the globe!', id: 'Terbang keliling Bumi menjelajahi semua benua, samudra, landmark terkenal, dan posisi Asia serta Indonesia di globe!' },
        watchQuestions: [
          { en: 'Which continent is the largest in both area and population?', id: 'Benua manakah yang terbesar luas wilayah dan jumlah penduduknya?' },
          { en: 'Which continent has no permanent countries and is dedicated to scientific research?', id: 'Benua manakah yang tidak berpenghuni tetap dan khusus untuk penelitian sains?' },
          { en: 'Between which two continents is Indonesia located?', id: 'Di antara dua benua manakah Indonesia terletak?' },
        ],
      },
      {
        id: 'vid-money-trade',
        youtubeId: 'YNIAOt7zzmQ',
        title: { en: 'Evolution of Money & Trade — From Barter to Global Digital Economy', id: 'Evolusi Uang & Perdagangan — Dari Barter hingga Ekonomi Global' },
        channel: 'Kids History & Economics',
        duration: '4 min',
        summary: { en: 'See how trade connected ancient spice routes across Asia and Europe into today’s interconnected global digital world!', id: 'Lihat bagaimana perdagangan menghubungkan jalur rempah kuno hingga ekonomi digital global masa kini!' },
        watchQuestions: [
          { en: 'Why did ancient nations trade spices, silk, and goods across oceans?', id: 'Mengapa bangsa-bangsa kuno berdagang rempah dan sutra melintasi samudra?' },
          { en: 'What is the difference between Exporting and Importing goods?', id: 'Apa perbedaan antara Ekspor dan Impor barang?' },
          { en: 'Name 2 Indonesian products loved by people in other countries!', id: 'Sebutkan 2 produk khas Indonesia yang disukai negara lain!' },
        ],
      },
    ],
    fairTest: {
      investigationTitle: { en: 'Global Product Origin Map Challenge', id: 'Investigasi Peta Asal Barang Global di Rumahmu' },
      question: { en: 'Which items around your study desk are made in Indonesia (Local) vs. imported from partner countries across Asia & the world?', id: 'Benda mana di meja belajarmu yang dibuat di Indonesia (Lokal) vs. diimpor dari negara mitra di Asia & dunia?' },
      changeVar: { en: 'Inspect 6 items (notebook, pencil, batik shirt, snack, sports shoe, calculator)', id: 'Periksa 6 benda (buku tulis, pensil, baju batik, camilan, sepatu, kalkulator)' },
      measureVar: { en: 'Count how many items are Local Indonesian products vs. Imported, and pin their continents!', id: 'Hitung berapa banyak produk Lokal Indonesia vs. Impor lalu tandai benuanya!' },
      keepSameVars: [
        { en: 'Check the official "Made in..." / "Diproduksi oleh..." label honestly on every item', id: 'Periksa label resmi "Made in..." / "Diproduksi oleh..." secara teliti' },
      ],
      predictionPrompt: { en: 'I predict everyday school supplies and food come mostly from Indonesia, while electronics show global cooperation across several Asian countries!', id: 'Aku memprediksi alat tulis dan makanan banyak dibuat di Indonesia, sedangkan elektronik menunjukkan kerja sama global!' },
      conclusion: { en: 'Global trade lets nations share strengths, while buying local Indonesian products supports Indonesian families and small businesses!', id: 'Perdagangan global saling melengkapi keunggulan antarnegara, sementara mencintai produk lokal memajukan ekonomi bangsa!' },
    },
    vocab: [
      { termEn: 'Maritime Nation', termId: 'Negara Maritim', pronunciation: '/ˈmær.ɪ.taɪm/', definition: { en: 'A country with vast ocean territory relying on seas for trade and marine resources.', id: 'Negara yang sebagian besar wilayahnya lautan dan kaya sumber daya laut.' }, example: { en: 'Indonesia is a proud maritime nation of 17,000+ islands.', id: 'Indonesia adalah negara maritim dengan 17.000+ pulau.' }, emoji: '⛵' },
      { termEn: 'Agrarian Nation', termId: 'Negara Agraris', pronunciation: '/əˈɡreə.ri.ən/', definition: { en: 'A country where fertile soil and farming are major economic strengths.', id: 'Negara dengan tanah subur yang sebagian besar penduduknya bertani.' }, example: { en: 'Rice terraces show Indonesia’s identity as an agrarian nation.', id: 'Sawah terasering mencerminkan Indonesia sebagai negara agraris.' }, emoji: '🌾' },
      { termEn: 'Time Zone (WIB/WITA/WIT)', termId: 'Zona Waktu', pronunciation: '/taɪm zəʊn/', definition: { en: 'Regions of Earth sharing the same standard clock time due to Earth’s rotation.', id: 'Pembagian waktu wilayah akibat rotasi Bumi (WIB, WITA, WIT di Indonesia).' }, example: { en: 'Bali (WITA) is 1 hour ahead of Jakarta (WIB).', id: 'Bali (WITA) lebih cepat 1 jam dari Jakarta (WIB).' }, emoji: '🕒' },
      { termEn: 'Proclamation', termId: 'Proklamasi Kemerdekaan', pronunciation: '/ˌprɒk.ləˈmeɪ.ʃən/', definition: { en: 'Official announcement declaring Indonesia’s freedom on 17 August 1945.', id: 'Pernyataan resmi kemerdekaan bangsa Indonesia pada 17 Agustus 1945.' }, example: { en: 'Soekarno and Hatta signed the Proclamation of Independence.', id: 'Soekarno dan Hatta menandatangani teks Proklamasi.' }, emoji: '🇮🇩' },
      { termEn: 'Youth Pledge', termId: 'Sumpah Pemuda', pronunciation: '/juːθ pledʒ/', definition: { en: 'Historic 28 Oct 1928 pledge uniting Indonesian youth: One Land, One Nation, One Language.', id: 'Ikrar bersejarah 28 Okt 1928: Satu Tanah Air, Satu Bangsa, Satu Bahasa.' }, example: { en: 'Sumpah Pemuda made Bahasa Indonesia our unifying language.', id: 'Sumpah Pemuda mengangkat Bahasa Indonesia sebagai bahasa persatuan.' }, emoji: '✊' },
      { termEn: 'Continent', termId: 'Benua', pronunciation: '/ˈkɒn.tɪ.nənt/', definition: { en: 'One of Earth’s giant main landmasses (Asia, Africa, Europe, Americas, Australia, Antarctica).', id: 'Daratan sangat luas di permukaan Bumi (Asia, Afrika, Eropa, Amerika, Australia, Antarktika).' }, example: { en: 'Indonesia is located on the Asian continent.', id: 'Indonesia terletak di Benua Asia.' }, emoji: '🗺️' },
      { termEn: 'Export & Import', termId: 'Ekspor & Impor', pronunciation: '/ˈek.spɔːt/', definition: { en: 'Export = selling goods abroad; Import = buying goods from another country.', id: 'Ekspor = menjual barang ke luar negeri; Impor = membeli barang dari luar negeri.' }, example: { en: 'Indonesia exports specialty coffee and batik worldwide.', id: 'Indonesia mengekspor kopi unggulan dan batik ke seluruh dunia.' }, emoji: '🚢' },
      { termEn: 'ASEAN', termId: 'ASEAN', pronunciation: '/ˈɑː.si.æn/', definition: { en: 'Association of Southeast Asian Nations founded in 1967 for regional peace and cooperation.', id: 'Perhimpunan bangsa-bangsa Asia Tenggara berdiri 1967 demi perdamaian & kerja sama.' }, example: { en: 'Indonesia was one of the 5 founding nations of ASEAN!', id: 'Indonesia adalah salah satu dari 5 negara pendiri ASEAN!' }, emoji: '🤝' },
    ],
    quiz: [
      {
        id: 'q-iw-1', chapterId: 'indonesia-history-world', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Geographically, Indonesia lies between which TWO continents and TWO oceans?', id: 'Secara geografis, Indonesia terletak di antara DUA benua dan DUA samudra apa?' },
        options: [
          { en: 'Asia & Australia continents; Indian & Pacific oceans.', id: 'Benua Asia & Australia; Samudra Hindia & Pasifik.' },
          { en: 'Europe & Africa continents; Atlantic & Arctic oceans.', id: 'Benua Eropa & Afrika; Samudra Atlantik & Arktik.' },
          { en: 'North & South America; Atlantic & Indian oceans.', id: 'Amerika Utara & Selatan; Samudra Atlantik & Hindia.' },
          { en: 'Asia & Antarctica; Arctic & Pacific oceans.', id: 'Benua Asia & Antarktika; Samudra Arktik & Pasifik.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Indonesia’s crossroads position between Asia–Australia and Indian–Pacific makes it a global maritime hub!', id: 'Posisi silang antara Asia–Australia dan Hindia–Pasifik menjadikan Indonesia jalur perdagangan maritim strategis!' },
      },
      {
        id: 'q-iw-2', chapterId: 'indonesia-history-world', type: 'application', difficulty: 'Scientist',
        question: { en: 'An online class starts at 08:00 AM WIB (Jakarta). What time should a student in Makassar (WITA) and Ambon (WIT) join?', id: 'Kelas daring dimulai pukul 08.00 WIB (Jakarta). Pukul berapa siswa di Makassar (WITA) dan Ambon (WIT) harus bergabung?' },
        options: [
          { en: '09:00 AM WITA and 10:00 AM WIT', id: '09.00 WITA dan 10.00 WIT' },
          { en: '07:00 AM WITA and 06:00 AM WIT', id: '07.00 WITA dan 06.00 WIT' },
          { en: 'All join at 08:00 on their own clocks', id: 'Semua pukul 08.00 waktu masing-masing' },
          { en: '12:00 PM WITA and 02:00 PM WIT', id: '12.00 WITA dan 14.00 WIT' },
        ],
        correctIndex: 0,
        explanation: { en: 'WITA is WIB + 1 hour (09:00), and WIT is WIB + 2 hours (10:00)!', id: 'WITA lebih cepat 1 jam (09.00) dan WIT lebih cepat 2 jam dari WIB (10.00)!' },
      },
      {
        id: 'q-iw-3', chapterId: 'indonesia-history-world', type: 'concept', difficulty: 'Explorer',
        question: { en: 'What historic pledge on 28 October 1928 united youth across Indonesia with One Homeland, One Nation, and One Language?', id: 'Ikrar bersejarah tanggal 28 Oktober 1928 yang menyatukan pemuda Indonesia dengan Satu Tanah Air, Satu Bangsa, dan Satu Bahasa adalah:' },
        options: [
          { en: 'Sumpah Pemuda (The Youth Pledge)', id: 'Sumpah Pemuda' },
          { en: 'Bangkok Declaration', id: 'Deklarasi Bangkok' },
          { en: 'Magna Carta', id: 'Magna Carta' },
          { en: 'Treaty of Versailles', id: 'Perjanjian Versailles' },
        ],
        correctIndex: 0,
        explanation: { en: 'Sumpah Pemuda ignited national unity and established Bahasa Indonesia as our shared language!', id: 'Sumpah Pemuda membangkitkan persatuan nasional dan mengukuhkan Bahasa Indonesia sebagai bahasa persatuan!' },
      },
      {
        id: 'q-iw-4', chapterId: 'indonesia-history-world', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Who read and signed the Proclamation of Indonesian Independence on 17 August 1945 on behalf of the Indonesian people?', id: 'Siapakah tokoh Proklamator yang membacakan dan menandatangani Proklamasi Kemerdekaan 17 Agustus 1945 atas nama bangsa Indonesia?' },
        options: [
          { en: 'Ir. Soekarno & Drs. Mohammad Hatta', id: 'Ir. Soekarno & Drs. Mohammad Hatta' },
          { en: 'Sir Isaac Newton & Galileo', id: 'Sir Isaac Newton & Galileo' },
          { en: 'Adam Malik & Tun Abdul Razak', id: 'Adam Malik & Tun Abdul Razak' },
          { en: 'Pattimura & Diponegoro', id: 'Pattimura & Diponegoro' },
        ],
        correctIndex: 0,
        explanation: { en: 'Ir. Soekarno (first President) and Drs. Moh. Hatta (first Vice President) are Indonesia’s beloved Proklamator!', id: 'Ir. Soekarno dan Drs. Moh. Hatta adalah Bapak Proklamator Kemerdekaan Indonesia!' },
      },
      {
        id: 'q-iw-5', chapterId: 'indonesia-history-world', type: 'concept', difficulty: 'Scientist',
        question: { en: 'Which 5 countries originally founded ASEAN together on 8 August 1967 in Bangkok?', id: '5 negara manakah yang pertama kali mendirikan ASEAN pada 8 Agustus 1967 di Bangkok?' },
        options: [
          { en: 'Indonesia, Malaysia, Thailand, Singapore, and the Philippines', id: 'Indonesia, Malaysia, Thailand, Singapura, dan Filipina' },
          { en: 'Indonesia, Japan, Brazil, France, and Egypt', id: 'Indonesia, Jepang, Brasil, Prancis, dan Mesir' },
          { en: 'Indonesia, Australia, Canada, India, and China', id: 'Indonesia, Australia, Kanada, India, dan Tiongkok' },
          { en: 'Thailand, Italy, Spain, Norway, and Peru', id: 'Thailand, Italia, Spanyol, Norwegia, dan Peru' },
        ],
        correctIndex: 0,
        explanation: { en: 'Those 5 Southeast Asian neighbors signed the Bangkok Declaration to build peace and prosperity together!', id: 'Kelima negara Asia Tenggara tersebut menandatangani Deklarasi Bangkok untuk perdamaian dan kemajuan bersama!' },
      },
      {
        id: 'q-iw-6', chapterId: 'indonesia-history-world', type: 'application', difficulty: 'Explorer',
        question: { en: 'An artisan cooperative in Pekalongan sells hand-drawn Batik shirts to shops in Tokyo, Japan. This trade is called:', id: 'Koperasi perajin di Pekalongan menjual kemeja Batik tulis ke toko-toko di Tokyo, Jepang. Kegiatan perdagangan ini disebut:' },
        options: [
          { en: 'Export (Ekspor)', id: 'Ekspor (Export)' },
          { en: 'Import (Impor)', id: 'Impor (Import)' },
          { en: 'Barter', id: 'Barter' },
          { en: 'Migration', id: 'Migrasi' },
        ],
        correctIndex: 0,
        explanation: { en: 'Selling Indonesian products to foreign countries = EXPORT! Buying foreign products into Indonesia = IMPORT!', id: 'Menjual produk Indonesia ke luar negeri = EKSPOR! Membeli produk luar negeri = IMPOR!' },
      },
      {
        id: 'q-iw-7', chapterId: 'indonesia-history-world', type: 'concept', difficulty: 'Explorer',
        question: { en: 'Which continent is home to the Amazon Rainforest and Andes Mountains?', id: 'Benua manakah tempat Hutan Hujan Amazon dan Pegunungan Andes berada?' },
        options: [
          { en: 'South America (Amerika Selatan)', id: 'Amerika Selatan' },
          { en: 'Australia', id: 'Australia' },
          { en: 'Europe (Eropa)', id: 'Eropa' },
          { en: 'Antarctica (Antarktika)', id: 'Antarktika' },
        ],
        correctIndex: 0,
        explanation: { en: 'South America hosts the vast Amazon Rainforest — often nicknamed the "lungs of the Earth" alongside Indonesia’s rainforests!', id: 'Amerika Selatan memiliki Hutan Amazon luas — paru-paru dunia bersama hutan tropis Indonesia!' },
      },
      {
        id: 'q-iw-8', chapterId: 'indonesia-history-world', type: 'cambridge-enquiry', difficulty: 'Master',
        question: { en: 'What is a POSITIVE impact of globalization for Grade 6 students, and how should we stay wise?', id: 'Apakah dampak POSITIF globalisasi bagi siswa kelas 6, dan bagaimana cara menyikapinya dengan bijak?' },
        options: [
          { en: 'Easy access to global science & bilingual knowledge; stay wise by filtering online info and staying proud of Indonesian values!', id: 'Akses mudah ilmu sains & bahasa dunia; tetap bijak menyaring informasi internet serta bangga pada budaya Indonesia!' },
          { en: 'Copy every viral internet trend without thinking.', id: 'Meniru semua tren viral tanpa berpikir.' },
          { en: 'Stop learning Indonesian history.', id: 'Berhenti belajar sejarah Indonesia.' },
          { en: 'Globalization only has negative effects.', id: 'Globalisasi hanya punya dampak buruk.' },
        ],
        correctIndex: 0,
        explanation: { en: 'Globalized learning opens doors worldwide when paired with critical thinking and Pancasila character!', id: 'Globalisasi membuka wawasan dunia jika diimbangi berpikir kritis dan karakter Profil Pelajar Pancasila!' },
      },
    ],
    trueFalse: [
      { id: 'tf-iw-1', statement: { en: 'Indonesia is BOTH a Maritime nation and an Agrarian nation.', id: 'Indonesia merupakan Negara Maritim SEKALIGUS Negara Agraris.' }, isTrue: true, explanation: { en: 'TRUE! Vast seas + fertile farming islands give Indonesia both strengths!', id: 'BENAR! Lautan luas + tanah vulkanik subur memberi Indonesia kedua keunggulan tersebut!' } },
      { id: 'tf-iw-2', statement: { en: 'WIB (Western Indonesia Time) is 2 hours AHEAD of WIT (Eastern Indonesia Time).', id: 'WIB lebih cepat 2 jam dibandingkan WIT (Waktu Indonesia Timur).' }, isTrue: false, explanation: { en: 'FALSE! The Sun rises in the East first, so WIT (Papua/Maluku) is 2 hours AHEAD of WIB!', id: 'SALAH! Matahari terbit lebih dulu di Timur, sehingga WIT (Papua/Maluku) lebih cepat 2 jam dari WIB!' } },
      { id: 'tf-iw-3', statement: { en: 'European explorers originally came to Nusantara searching for valuable spices like cloves and nutmeg.', id: 'Penjelajah Eropa awalnya datang ke Nusantara untuk mencari rempah berharga seperti cengkeh dan pala.' }, isTrue: true, explanation: { en: 'TRUE! Maluku was famously nicknamed the Spice Islands!', id: 'BENAR! Kepulauan Maluku terkenal hingga Eropa sebagai Kepulauan Rempah!' } },
      { id: 'tf-iw-4', statement: { en: 'Indonesia was one of the 5 founding countries of ASEAN in 1967.', id: 'Indonesia adalah salah satu dari 5 negara pendiri ASEAN pada tahun 1967.' }, isTrue: true, explanation: { en: 'TRUE! Foreign Minister Adam Malik signed the Bangkok Declaration for Indonesia!', id: 'BENAR! Menlu Adam Malik menandatangani Deklarasi Bangkok mewakili Indonesia!' } },
      { id: 'tf-iw-5', statement: { en: 'Buying wheat or machines from another country into Indonesia is called EXPORT.', id: 'Membeli gandum atau mesin dari luar negeri masuk ke Indonesia disebut EKSPOR.' }, isTrue: false, explanation: { en: 'FALSE! Bringing goods IN from abroad = IMPORT (Impor); sending goods OUT = EXPORT (Ekspor)!', id: 'SALAH! Membeli barang MASUK dari luar negeri = IMPOR; menjual KELUAR = EKSPOR!' } },
      { id: 'tf-iw-6', statement: { en: 'Antarctica is the coldest continent and has no permanent countries, only international science stations.', id: 'Antarktika adalah benua terdingin tanpa negara tetap, hanya stasiun penelitian sains internasional.' }, isTrue: true, explanation: { en: 'TRUE! Scientists from many countries collaborate peacefully in Antarctica!', id: 'BENAR! Ilmuwan berbagai negara bekerja sama damai meneliti iklim di Antarktika!' } },
    ],
    matchPairs: [
      { id: 'm-iw-1', left: { en: 'WIB / WITA / WIT', id: 'WIB / WITA / WIT' }, right: { en: 'Indonesia’s 3 time zones (UTC+7/+8/+9)', id: '3 Zona Waktu Indonesia (selisih 1 jam)' } },
      { id: 'm-iw-2', left: { en: '28 October 1928', id: '28 Oktober 1928' }, right: { en: 'Sumpah Pemuda (Youth Pledge)', id: 'Ikrar Sumpah Pemuda' } },
      { id: 'm-iw-3', left: { en: '17 August 1945', id: '17 Agustus 1945' }, right: { en: 'Indonesian Independence Proclamation', id: 'Proklamasi Kemerdekaan Indonesia' } },
      { id: 'm-iw-4', left: { en: '8 August 1967', id: '8 Agustus 1967' }, right: { en: 'Founding of ASEAN (Bangkok Declaration)', id: 'Berdirinya ASEAN (Deklarasi Bangkok)' } },
      { id: 'm-iw-5', left: { en: 'Export (Ekspor)', id: 'Ekspor' }, right: { en: 'Selling Indonesian coffee & batik abroad', id: 'Menjual kopi & batik ke luar negeri' } },
      { id: 'm-iw-6', left: { en: 'Endemic Fauna', id: 'Fauna Endemik' }, right: { en: 'Komodo, Orangutan & Cenderawasih', id: 'Komodo, Orangutan & Cenderawasih' } },
    ],
  },
];
