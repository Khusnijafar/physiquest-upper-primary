import React, { useState } from 'react';
import { BiText, LangMode } from '../types/curriculum';
import { Bi } from './CollageDecor';

const t = (lang: LangMode, b: BiText) => (lang === 'id' ? b.id : b.en);

const LABEL_STROKE: React.CSSProperties = { paintOrder: 'stroke' };

// =========================================================================
// CHAPTER 12 — 3D RELIEF ARCHIPELAGO: WALLACE & WEBER BIODIVERSITY LINES
// =========================================================================
type BioZone = 'asiatis' | 'peralihan' | 'australis';

const BIO_ZONES: Record<BioZone, {
  num: number;
  emoji: string;
  color: string;
  tint: string;
  title: BiText;
  islands: BiText;
  fauna: BiText;
  flora: BiText;
  story: BiText;
}> = {
  asiatis: {
    num: 1,
    emoji: '🐅',
    color: '#15803D',
    tint: '#4ADE80',
    title: { en: '1. Asiatic Fauna (West of Wallace Line)', id: '1. Fauna Asiatis (Barat Garis Wallace)' },
    islands: { en: 'Sumatra, Java, Kalimantan & Bali', id: 'Sumatera, Jawa, Kalimantan & Bali' },
    fauna: { en: 'Sumatran Tiger, Javan Rhino, Bornean Orangutan, Sumatran Elephant, Proboscis Monkey', id: 'Harimau Sumatera, Badak Jawa, Orangutan, Gajah Sumatera, Bekantan' },
    flora: { en: 'Rafflesia arnoldii, Meranti, Teak, Javan Edelweiss', id: 'Rafflesia arnoldii, Meranti, Jati, Edelweis Jawa' },
    story: {
      en: 'During the Ice Age these islands sat on the shallow Sunda Shelf joined to mainland Asia — so big Asian mammals walked right in!',
      id: 'Saat Zaman Es, pulau-pulau ini berada di Paparan Sunda yang menyatu dengan Benua Asia — sehingga mamalia besar Asia bisa berpindah ke sini!',
    },
  },
  peralihan: {
    num: 2,
    emoji: '🦎',
    color: '#B45309',
    tint: '#FBBF24',
    title: { en: '2. Transitional / Wallacea Fauna (Between the Lines)', id: '2. Fauna Peralihan / Wallacea (Di Antara Kedua Garis)' },
    islands: { en: 'Sulawesi, Nusa Tenggara (NTB & NTT) & Maluku', id: 'Sulawesi, Nusa Tenggara (NTB & NTT) & Maluku' },
    fauna: { en: 'Komodo Dragon, Anoa, Babirusa, Tarsier, Maleo Bird', id: 'Komodo, Anoa, Babirusa, Tarsius, Burung Maleo' },
    flora: { en: 'Sandalwood (Cendana), Clove, Nutmeg, Ebony', id: 'Cendana, Cengkeh, Pala, Kayu Eboni' },
    story: {
      en: 'Deep ocean trenches kept these islands isolated from BOTH continents — so evolution created unique endemic animals found nowhere else on Earth!',
      id: 'Palung laut dalam membuat pulau-pulau ini tidak pernah menyatu dengan benua mana pun — sehingga lahir satwa endemik unik yang tak ada di tempat lain!',
    },
  },
  australis: {
    num: 3,
    emoji: '🦜',
    color: '#6D28D9',
    tint: '#A78BFA',
    title: { en: '3. Australis Fauna (East of Weber Line)', id: '3. Fauna Australis (Timur Garis Weber)' },
    islands: { en: 'Papua, Aru Islands & surrounding islands', id: 'Papua, Kepulauan Aru & sekitarnya' },
    fauna: { en: 'Cenderawasih (Bird of Paradise), Tree Kangaroo, Cassowary, Cuscus', id: 'Burung Cenderawasih, Kanguru Pohon, Kasuari, Kuskus' },
    flora: { en: 'Sago Palm, Matoa, Eucalyptus, Nipah Palm', id: 'Sagu, Matoa, Eukaliptus, Nipah' },
    story: {
      en: 'Papua sat on the Sahul Shelf joined to Australia — that is why marsupials with pouches and dazzling birds live here!',
      id: 'Papua dulu berada di Paparan Sahul yang menyatu dengan Benua Australia — itulah sebabnya hewan berkantung dan burung berbulu indah hidup di sini!',
    },
  },
};

const ANIMALS: { emoji: string; x: number; y: number; zone: BioZone; name: BiText }[] = [
  { emoji: '🐅', x: 162, y: 262, zone: 'asiatis', name: { en: 'Tiger', id: 'Harimau' } },
  { emoji: '🦧', x: 406, y: 222, zone: 'asiatis', name: { en: 'Orangutan', id: 'Orangutan' } },
  { emoji: '🦏', x: 300, y: 386, zone: 'asiatis', name: { en: 'Javan Rhino', id: 'Badak Jawa' } },
  { emoji: '🐃', x: 554, y: 266, zone: 'peralihan', name: { en: 'Anoa', id: 'Anoa' } },
  { emoji: '🦎', x: 576, y: 408, zone: 'peralihan', name: { en: 'Komodo', id: 'Komodo' } },
  { emoji: '🐗', x: 696, y: 236, zone: 'peralihan', name: { en: 'Babirusa', id: 'Babirusa' } },
  { emoji: '🦜', x: 858, y: 304, zone: 'australis', name: { en: 'Cenderawasih', id: 'Cenderawasih' } },
  { emoji: '🦘', x: 942, y: 356, zone: 'australis', name: { en: 'Tree Kangaroo', id: 'Kanguru Pohon' } },
  { emoji: '🐦', x: 822, y: 392, zone: 'australis', name: { en: 'Cassowary', id: 'Kasuari' } },
];

export const IndoBiodiversity3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [zone, setZone] = useState<BioZone>('peralihan');
  const z = BIO_ZONES[zone];

  const zoneRects: { id: BioZone; x: number; w: number }[] = [
    { id: 'asiatis', x: 0, w: 486 },
    { id: 'peralihan', x: 486, w: 274 },
    { id: 'australis', x: 760, w: 240 },
  ];

  const pills: { id: BioZone; x: number; w: number; label: BiText }[] = [
    { id: 'asiatis', x: 20, w: 416, label: { en: '🐅 1. ASIATIC (West)', id: '🐅 1. ASIATIS (Barat)' } },
    { id: 'peralihan', x: 448, w: 256, label: { en: '🦎 2. TRANSITIONAL', id: '🦎 2. PERALIHAN' } },
    { id: 'australis', x: 716, w: 264, label: { en: '🦜 3. AUSTRALIS (East)', id: '🦜 3. AUSTRALIS (Timur)' } },
  ];

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3 min-w-0 max-w-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🗺️ <Bi inline lang={lang} text={{ en: '3D Topographic Archipelago: Wallace & Weber Lines — Tap a Zone!', id: 'Peta Relief 3D Nusantara: Garis Wallace & Weber — Ketuk Zona!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Merdeka IPAS Kls 5 Bab 6
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#0B3B5C] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          {/* Real Sculpted 3D Relief Map of the Indonesian Archipelago */}
          <image
            href="/images/diagrams/ch12-archipelago-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Subtle Clickable Zone Highlight Overlays */}
          {zoneRects.map((r) => (
            <rect
              key={r.id}
              x={r.x}
              y="56"
              width={r.w}
              height="450"
              fill={BIO_ZONES[r.id].tint}
              fillOpacity={zone === r.id ? 0.16 : 0.02}
              onClick={() => setZone(r.id)}
              className="cursor-pointer transition-all"
            />
          ))}

          {/* 0° Equator passing Sumatra, Pontianak (Kalimantan) & North Sulawesi */}
          <line x1="0" y1="232" x2="1000" y2="232" stroke="#FDE047" strokeOpacity="0.68" strokeWidth="1.8" strokeDasharray="5 7" />
          <rect x="12" y="206" width="106" height="22" rx="11" fill="#0F172A" fillOpacity="0.8" />
          <text x="65" y="221" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="900">
            {lang === 'id' ? '0° Khatulistiwa' : '0° Equator'}
          </text>

          {/* REAL WALLACE LINE (Makassar Strait between Kalimantan & Sulawesi, then Bali–Lombok!) */}
          <path d="M538,54 C526,150 510,245 486,335 C476,375 466,408 464,454" fill="none" stroke="#FACC15" strokeOpacity="0.4" strokeWidth="11" />
          <path d="M538,54 C526,150 510,245 486,335 C476,375 466,408 464,454" fill="none" stroke="#FDE047" strokeWidth="3.8" strokeDasharray="10 7" className="animate-dash-flow" />

          {/* REAL WEBER LINE (Between Maluku/Banda Sea & Papua/Sahul Shelf!) */}
          <path d="M748,54 C746,155 760,245 776,332 C784,380 778,420 772,454" fill="none" stroke="#F472B6" strokeOpacity="0.4" strokeWidth="11" />
          <path d="M748,54 C746,155 760,245 776,332 C784,380 778,420 772,454" fill="none" stroke="#F9A8D4" strokeWidth="3.8" strokeDasharray="10 7" className="animate-dash-flow" />

          {/* Line name pills */}
          <rect x="394" y="454" width="140" height="28" rx="14" fill="#0F172A" fillOpacity="0.93" stroke="#FDE047" strokeWidth="2.2" />
          <text x="464" y="473" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="900">
            {lang === 'id' ? 'Garis Wallace' : 'Wallace Line'}
          </text>
          <rect x="702" y="454" width="140" height="28" rx="14" fill="#0F172A" fillOpacity="0.93" stroke="#F9A8D4" strokeWidth="2.2" />
          <text x="772" y="473" textAnchor="middle" fill="#FBCFE8" fontSize="13" fontWeight="900">
            {lang === 'id' ? 'Garis Weber' : 'Weber Line'}
          </text>

          {/* Endemic animal medallions on their exact real islands */}
          {ANIMALS.map((a) => {
            const active = zone === a.zone;
            return (
              <g key={a.name.en} onClick={() => setZone(a.zone)} className="cursor-pointer">
                <circle cx={a.x} cy={a.y} r={active ? 21 : 17} fill="#FFFDF7" stroke={BIO_ZONES[a.zone].color} strokeWidth={active ? 3.5 : 2.5} opacity={active ? 1 : 0.9} />
                <text x={a.x} y={a.y + 7} textAnchor="middle" fontSize={active ? 20 : 17}>{a.emoji}</text>
                <text
                  x={a.x}
                  y={a.y + 35}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  stroke="#0F172A"
                  strokeWidth="4"
                  style={LABEL_STROKE}
                  fontSize="11.5"
                  fontWeight="900"
                >
                  {t(lang, a.name)}
                </text>
              </g>
            );
          })}

          {/* Top zone pills */}
          {pills.map((p) => {
            const active = zone === p.id;
            return (
              <g key={p.id} onClick={() => setZone(p.id)} className="cursor-pointer">
                <rect
                  x={p.x}
                  y="10"
                  width={p.w}
                  height="36"
                  rx="18"
                  fill={active ? BIO_ZONES[p.id].color : '#FFFDF7'}
                  fillOpacity="0.96"
                  stroke={BIO_ZONES[p.id].color}
                  strokeWidth="3"
                />
                <text x={p.x + p.w / 2} y="34" textAnchor="middle" fill={active ? '#FFFFFF' : BIO_ZONES[p.id].color} fontSize="15" fontWeight="900">
                  {t(lang, p.label)}
                </text>
              </g>
            );
          })}

          {/* Bathymetric Shelf Labels in open ocean */}
          <text x="190" y="496" textAnchor="middle" fill="#E0F2FE" stroke="#082F49" strokeWidth="3.5" style={LABEL_STROKE} fontSize="12.5" fontWeight="900">
            {lang === 'id' ? '🌏 Paparan Sunda (Laut Dangkal)' : '🌏 Sunda Shelf (Shallow Sea)'}
          </text>
          <text x="618" y="496" textAnchor="middle" fill="#FEF3C7" stroke="#082F49" strokeWidth="3.5" style={LABEL_STROKE} fontSize="12.5" fontWeight="900">
            {lang === 'id' ? '🌊 Palung Laut Dalam Wallacea' : '🌊 Deep Wallacea Trenches'}
          </text>
          <text x="908" y="496" textAnchor="middle" fill="#EDE9FE" stroke="#082F49" strokeWidth="3.5" style={LABEL_STROKE} fontSize="12.5" fontWeight="900">
            {lang === 'id' ? '🦘 Paparan Sahul' : '🦘 Sahul Shelf'}
          </text>

          {/* Bottom summary ribbon */}
          <rect x="24" y="514" width="952" height="38" rx="19" fill="#0F172A" fillOpacity="0.94" stroke="#FDE047" strokeWidth="1.8" />
          <text x="500" y="538" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '🧭 Asiatis (Barat) | Garis Wallace | Peralihan (Tengah) | Garis Weber | Australis (Timur)'
              : '🧭 Asiatic (West) | Wallace Line | Transitional (Central) | Weber Line | Australis (East)'}
          </text>
        </svg>
      </div>

      {/* Zone inspector */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-fun font-bold text-sm" style={{ color: z.color }}>
            {z.emoji} {t(lang, z.title)}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(['asiatis', 'peralihan', 'australis'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setZone(k)}
                className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                  zone === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
                }`}
              >
                {BIO_ZONES[k].emoji} {lang === 'id' ? `Zona ${BIO_ZONES[k].num}` : `Zone ${BIO_ZONES[k].num}`}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm font-semibold text-[#1F2933]">
          <div className="rounded-lg bg-[#FAF5E8] border border-[#1F2933]/20 p-2">
            <div className="font-fun font-bold text-[#D95B24] text-xs">🏝️ {lang === 'id' ? 'Pulau' : 'Islands'}</div>
            <Bi lang={lang} text={z.islands} idClassName="text-xs italic opacity-80" />
          </div>
          <div className="rounded-lg bg-[#FAF5E8] border border-[#1F2933]/20 p-2">
            <div className="font-fun font-bold text-[#D95B24] text-xs">🐾 {lang === 'id' ? 'Fauna Khas' : 'Signature Fauna'}</div>
            <Bi lang={lang} text={z.fauna} idClassName="text-xs italic opacity-80" />
          </div>
          <div className="rounded-lg bg-[#FAF5E8] border border-[#1F2933]/20 p-2">
            <div className="font-fun font-bold text-[#D95B24] text-xs">🌺 {lang === 'id' ? 'Flora Khas' : 'Signature Flora'}</div>
            <Bi lang={lang} text={z.flora} idClassName="text-xs italic opacity-80" />
          </div>
        </div>
        <p className="text-xs sm:text-sm font-semibold text-[#334155]">
          💡 <Bi inline lang={lang} text={z.story} />
        </p>
      </div>
    </div>
  );
};

// =========================================================================
// CHAPTER 12 — 3D MERAH-PUTIH ROAD TO INDEPENDENCE JOURNEY (6 MILESTONES)
// =========================================================================
const MILESTONES: {
  id: string;
  x: number;
  y: number;
  up: boolean;
  emoji: string;
  year: string;
  title: BiText;
  sub: BiText;
  detail: BiText;
}[] = [
  {
    id: 'spice', x: 100, y: 268, up: true, emoji: '🌶️', year: '1600s',
    title: { en: 'Spice Route', id: 'Jalur Rempah' },
    sub: { en: 'Maluku cloves & nutmeg', id: 'Cengkeh & pala Maluku' },
    detail: {
      en: 'European fleets (Portugal, Spain, Dutch VOC) sail for Maluku spices driven by Gold, Glory & Gospel. Heroes Pattimura, Diponegoro, Cut Nyak Dien, Hasanuddin & Imam Bonjol resist bravely — but regional battles are easier to divide.',
      id: 'Armada Eropa (Portugis, Spanyol, VOC Belanda) datang mencari rempah Maluku dengan misi Gold, Glory & Gospel. Pahlawan Pattimura, Diponegoro, Cut Nyak Dien, Hasanuddin & Imam Bonjol melawan gigih — namun perjuangan kedaerahan mudah dipecah belah.',
    },
  },
  {
    id: 'budi', x: 260, y: 332, up: false, emoji: '📚', year: '1908',
    title: { en: 'Budi Utomo', id: 'Budi Utomo' },
    sub: { en: 'National Awakening', id: 'Kebangkitan Nasional' },
    detail: {
      en: 'On 20 May 1908, STOVIA medical students led by dr. Sutomo (inspired by dr. Wahidin Sudirohusodo) found Budi Utomo — the struggle shifts to education & organization. 20 May = National Awakening Day!',
      id: 'Pada 20 Mei 1908, pelajar STOVIA dipimpin dr. Sutomo (terinspirasi dr. Wahidin Sudirohusodo) mendirikan Budi Utomo — perjuangan beralih lewat pendidikan & organisasi. 20 Mei = Hari Kebangkitan Nasional!',
    },
  },
  {
    id: 'sumpah', x: 420, y: 268, up: true, emoji: '✊', year: '1928',
    title: { en: 'Sumpah Pemuda', id: 'Sumpah Pemuda' },
    sub: { en: 'One Land, Nation, Language', id: 'Satu Tanah Air & Bahasa' },
    detail: {
      en: 'At the Second Youth Congress on 28 October 1928, youth from Java, Sumatra, Sulawesi, Ambon & more pledge One Homeland, One Nation, One Language — and W.R. Supratman plays Indonesia Raya on violin!',
      id: 'Pada Kongres Pemuda II tanggal 28 Oktober 1928, pemuda dari Jawa, Sumatera, Sulawesi, Ambon & lainnya berikrar Satu Tanah Air, Satu Bangsa, Satu Bahasa — dan W.R. Supratman memainkan Indonesia Raya dengan biola!',
    },
  },
  {
    id: 'proklamasi', x: 580, y: 332, up: false, emoji: '🇮🇩', year: '17-8-1945',
    title: { en: 'Proclamation!', id: 'Proklamasi!' },
    sub: { en: 'Soekarno–Hatta, Jakarta', id: 'Soekarno–Hatta, Jakarta' },
    detail: {
      en: 'After the Rengasdengklok event (16 Aug), the text is drafted at Admiral Maeda’s house and typed by Sayuti Melik. At 10:00 on 17 August 1945, Ir. Soekarno & Drs. Moh. Hatta proclaim Independence at Jl. Pegangsaan Timur 56 — and Ibu Fatmawati’s hand-sewn Merah Putih rises!',
      id: 'Usai Peristiwa Rengasdengklok (16 Agt), naskah dirumuskan di rumah Laksamana Maeda dan diketik Sayuti Melik. Pukul 10.00 tanggal 17 Agustus 1945, Ir. Soekarno & Drs. Moh. Hatta membacakan Proklamasi di Jl. Pegangsaan Timur 56 — dan Sang Saka Merah Putih jahitan Ibu Fatmawati berkibar!',
    },
  },
  {
    id: 'pahlawan', x: 740, y: 268, up: true, emoji: '🎖️', year: '10-11-1945',
    title: { en: 'Battle of Surabaya', id: 'Pertempuran Surabaya' },
    sub: { en: 'Heroes’ Day', id: 'Hari Pahlawan' },
    detail: {
      en: 'Freedom must be defended! Rallied by Bung Tomo’s radio speeches, Arek-Arek Suroboyo fight heroically on 10 November 1945. Diplomacy (Linggarjati, Renville, Roem–Royen) leads to full recognition at the 1949 Round Table Conference.',
      id: 'Kemerdekaan harus dipertahankan! Dikobarkan pidato radio Bung Tomo, Arek-Arek Suroboyo bertempur heroik pada 10 November 1945. Jalur diplomasi (Linggarjati, Renville, Roem–Royen) berujung pengakuan kedaulatan di KMB 1949.',
    },
  },
  {
    id: 'asean', x: 900, y: 332, up: false, emoji: '🤝', year: '8-8-1967',
    title: { en: 'ASEAN Founded', id: 'ASEAN Berdiri' },
    sub: { en: 'Bangkok Declaration', id: 'Deklarasi Bangkok' },
    detail: {
      en: 'Foreign Minister Adam Malik signs the Bangkok Declaration with Malaysia, Thailand, Singapore & the Philippines — Indonesia becomes a founding leader of peaceful Southeast Asian cooperation, with the ASEAN Secretariat later based in Jakarta!',
      id: 'Menlu Adam Malik menandatangani Deklarasi Bangkok bersama Malaysia, Thailand, Singapura & Filipina — Indonesia menjadi pendiri kerja sama damai Asia Tenggara, dan Sekretariat ASEAN kemudian berkantor di Jakarta!',
    },
  },
];

const ROAD_PATH =
  'M30,300 C60,280 78,268 100,268 S 220,332 260,332 S 380,268 420,268 S 540,332 580,332 S 700,268 740,268 S 860,332 900,332 S 958,312 975,300';

export const IndoHistory3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [active, setActive] = useState('proklamasi');
  const m = MILESTONES.find((x) => x.id === active) || MILESTONES[3];
  const idx = MILESTONES.findIndex((x) => x.id === active);

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#B83227]">
          🇮🇩 <Bi inline lang={lang} text={{ en: '3D Merah-Putih Road to Independence — Tap Each Milestone!', id: 'Jalan Merah-Putih 3D Menuju Kemerdekaan — Ketuk Tiap Tonggak!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#991B1B] border border-[#B83227]/40">
          Merdeka IPAS Kls 6 Bab 2
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <defs>
            <linearGradient id="histSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="45%" stopColor="#FFF7ED" />
              <stop offset="100%" stopColor="#FED7AA" />
            </linearGradient>
            <linearGradient id="histHillBack" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#4ADE80" />
            </linearGradient>
            <linearGradient id="histHillFront" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1000" height="562" fill="url(#histSky)" />
          {/* Rising sun of freedom */}
          <circle cx="500" cy="300" r="250" fill="#FDBA74" opacity="0.22" />
          <circle cx="500" cy="300" r="160" fill="#FB923C" opacity="0.16" />

          {/* Layered 3D hills */}
          <path d="M0,330 C120,250 240,300 360,260 C480,220 600,290 720,250 C840,210 920,260 1000,240 L1000,562 L0,562 Z" fill="url(#histHillBack)" opacity="0.55" />
          <path d="M0,380 C150,330 300,390 460,350 C620,310 760,380 1000,340 L1000,562 L0,562 Z" fill="url(#histHillFront)" opacity="0.5" />

          {/* 3D road: shadow, red body, white center stripe */}
          <path d={ROAD_PATH} fill="none" stroke="#7F1D1D" strokeOpacity="0.45" strokeWidth="30" strokeLinecap="round" transform="translate(4,9)" />
          <path d={ROAD_PATH} fill="none" stroke="#DC2626" strokeWidth="30" strokeLinecap="round" />
          <path d={ROAD_PATH} fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
          <path d={ROAD_PATH} fill="none" stroke="#FDE047" strokeWidth="2.5" strokeDasharray="10 12" className="animate-dash-flow" />

          {/* Milestone connectors + cards */}
          {MILESTONES.map((ms, i) => {
            const isActive = ms.id === active;
            const visited = i <= idx;
            const cardX = ms.x - 80;
            const cardY = ms.up ? 110 : 380;
            const lineY1 = ms.up ? 210 : 354;
            const lineY2 = ms.up ? 244 : 380;
            return (
              <g key={ms.id} onClick={() => setActive(ms.id)} className="cursor-pointer">
                <line x1={ms.x} y1={lineY1} x2={ms.x} y2={lineY2} stroke="#1F2933" strokeWidth="2.5" strokeDasharray="4 4" />
                <rect x={cardX + 4} y={cardY + 5} width="160" height="100" rx="14" fill="#1F2933" opacity="0.25" />
                <rect
                  x={cardX}
                  y={cardY}
                  width="160"
                  height="100"
                  rx="14"
                  fill={isActive ? '#FFF0DB' : '#FFFDF7'}
                  stroke={isActive ? '#EE7B24' : visited ? '#B83227' : '#1F2933'}
                  strokeWidth={isActive ? 3.5 : 2.2}
                />
                <text x={ms.x} y={cardY + 30} textAnchor="middle" fill="#B83227" fontSize="17" fontWeight="900">
                  {ms.emoji} {ms.year}
                </text>
                <text x={ms.x} y={cardY + 56} textAnchor="middle" fill="#1F2933" fontSize="14" fontWeight="900">
                  {t(lang, ms.title)}
                </text>
                <text x={ms.x} y={cardY + 79} textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
                  {t(lang, ms.sub)}
                </text>
              </g>
            );
          })}

          {/* Milestone pins on the road */}
          {MILESTONES.map((ms, i) => {
            const isActive = ms.id === active;
            return (
              <g key={`${ms.id}-pin`} onClick={() => setActive(ms.id)} className="cursor-pointer">
                <circle cx={ms.x} cy={ms.y} r={isActive ? 28 : 24} fill="#FACC15" fillOpacity={isActive ? 0.55 : 0.35} />
                <circle cx={ms.x} cy={ms.y} r="18" fill={isActive ? '#EE7B24' : '#1F2933'} stroke="#FFFFFF" strokeWidth="3.5" />
                <text x={ms.x} y={ms.y + 6} textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
                  {i + 1}
                </text>
              </g>
            );
          })}

          {/* Title pill */}
          <rect x="250" y="14" width="500" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#B83227" strokeWidth="3" />
          <text x="500" y="40" textAnchor="middle" fill="#991B1B" fontSize="16.5" fontWeight="900">
            {lang === 'id' ? '🚩 JALAN PANJANG MENUJU INDONESIA MERDEKA' : '🚩 THE LONG ROAD TO A FREE INDONESIA'}
          </text>

          {/* Bottom summary ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#7F1D1D" fillOpacity="0.95" stroke="#FDE047" strokeWidth="1.8" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '🔑 Kunci Kemenangan: dari perjuangan kedaerahan → PERSATUAN nasional → Merdeka & bersahabat dengan dunia!'
              : '🔑 Key Lesson: from separate regional battles → national UNITY → Freedom & friendship with the world!'}
          </text>
        </svg>
      </div>

      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-fun font-bold text-sm text-[#B83227]">
            {m.emoji} {m.year} • {t(lang, m.title)}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {MILESTONES.map((ms, i) => (
              <button
                key={ms.id}
                type="button"
                onClick={() => setActive(ms.id)}
                className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                  active === ms.id ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
                }`}
              >
                #{i + 1}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs sm:text-sm font-semibold text-[#334155]">
          <Bi inline lang={lang} text={m.detail} />
        </p>
      </div>
    </div>
  );
};

// =========================================================================
// CHAPTER 12 — 3D WORLD EXPLORER: 7 CONTINENTS, 5 OCEANS & CLIMATE BANDS
// =========================================================================
type ContinentId = 'asia' | 'africa' | 'europe' | 'namerica' | 'samerica' | 'australia' | 'antarctica';

const CONTINENTS: Record<ContinentId, {
  lx: number;
  ly: number;
  pillW: number;
  color: string;
  emoji: string;
  name: BiText;
  shortName?: BiText;
  landmark: BiText;
  climate: BiText;
  wildlife: BiText;
  fact: BiText;
}> = {
  namerica: {
    lx: 190, ly: 186, pillW: 138, color: '#EA580C', emoji: '🦅',
    name: { en: 'North America', id: 'Amerika Utara' },
    landmark: { en: 'Grand Canyon, Rocky Mountains, Great Lakes', id: 'Grand Canyon, Pegunungan Rocky, Danau-Danau Besar' },
    climate: { en: 'Polar (Arctic Canada) → Temperate → Tropical (Mexico & Caribbean)', id: 'Kutub (Kanada utara) → Sedang → Tropis (Meksiko & Karibia)' },
    wildlife: { en: 'Bald Eagle, Bison, Grizzly Bear', id: 'Elang Botak, Bison, Beruang Grizzly' },
    fact: { en: 'Lake Superior is one of the largest freshwater lakes on Earth!', id: 'Danau Superior adalah salah satu danau air tawar terluas di Bumi!' },
  },
  samerica: {
    lx: 306, ly: 356, pillW: 122, color: '#16A34A', emoji: '🐆',
    name: { en: 'South America', id: 'Amerika Selatan' },
    shortName: { en: 'S. America', id: 'Amerika Sel.' },
    landmark: { en: 'Amazon Rainforest, Andes Mountains, Machu Picchu', id: 'Hutan Hujan Amazon, Pegunungan Andes, Machu Picchu' },
    climate: { en: 'Mostly Tropical rainforest + cold Alpine Andes', id: 'Sebagian besar Tropis basah + pegunungan Andes yang dingin' },
    wildlife: { en: 'Jaguar, Toucan, Llama, Sloth', id: 'Jaguar, Burung Toucan, Llama, Kungkang' },
    fact: { en: 'The Amazon and Indonesia’s rainforests are both called “lungs of the Earth”!', id: 'Hutan Amazon dan hutan tropis Indonesia sama-sama dijuluki “paru-paru dunia”!' },
  },
  europe: {
    lx: 518, ly: 158, pillW: 100, color: '#2563EB', emoji: '🏰',
    name: { en: 'Europe', id: 'Eropa' },
    landmark: { en: 'Swiss Alps, Eiffel Tower, Dutch dikes & polders', id: 'Pegunungan Alpen, Menara Eiffel, tanggul & polder Belanda' },
    climate: { en: 'Temperate 4 seasons (Spring, Summer, Autumn, Winter)', id: 'Sedang 4 musim (Semi, Panas, Gugur, Dingin)' },
    wildlife: { en: 'Red Fox, Brown Bear, Reindeer', id: 'Rubah Merah, Beruang Cokelat, Rusa Kutub' },
    fact: { en: 'Europe is small in area but has around 44 countries!', id: 'Eropa luasnya kecil tetapi memiliki sekitar 44 negara!' },
  },
  africa: {
    lx: 518, ly: 288, pillW: 96, color: '#D97706', emoji: '🦁',
    name: { en: 'Africa', id: 'Afrika' },
    landmark: { en: 'Sahara Desert, Nile River, Mount Kilimanjaro', id: 'Gurun Sahara, Sungai Nil, Gunung Kilimanjaro' },
    climate: { en: 'Tropical rainforest (Congo), Savanna & Hot Desert — crossed by the Equator', id: 'Hutan hujan tropis (Kongo), sabana & gurun panas — dilalui Khatulistiwa' },
    wildlife: { en: 'Lion, Giraffe, African Elephant, Zebra', id: 'Singa, Jerapah, Gajah Afrika, Zebra' },
    fact: { en: 'The Nile is one of the longest rivers on Earth (~6,650 km)!', id: 'Sungai Nil adalah salah satu sungai terpanjang di Bumi (±6.650 km)!' },
  },
  asia: {
    lx: 734, ly: 180, pillW: 92, color: '#DC2626', emoji: '🐼',
    name: { en: 'Asia', id: 'Asia' },
    landmark: { en: 'Mount Everest, Great Wall, Borobudur & the Nusantara archipelago', id: 'Gunung Everest, Tembok Besar, Borobudur & Kepulauan Nusantara' },
    climate: { en: 'Every zone! Polar Siberia → Temperate Japan → Tropical Indonesia', id: 'Semua zona! Kutub Siberia → Sedang Jepang → Tropis Indonesia' },
    wildlife: { en: 'Panda, Tiger, Orangutan, Komodo', id: 'Panda, Harimau, Orangutan, Komodo' },
    fact: { en: 'Largest continent (~30% of land) and home to more than half of all people — including Indonesia!', id: 'Benua terluas (±30% daratan) dan dihuni lebih dari separuh penduduk dunia — termasuk Indonesia!' },
  },
  australia: {
    lx: 842, ly: 386, pillW: 112, color: '#7C3AED', emoji: '🦘',
    name: { en: 'Australia / Oceania', id: 'Australia / Oseania' },
    shortName: { en: 'Australia', id: 'Australia' },
    landmark: { en: 'Great Barrier Reef, Uluru, Sydney Opera House', id: 'Great Barrier Reef, Uluru, Gedung Opera Sydney' },
    climate: { en: 'Dry Outback desert + Tropical north coast + Temperate south', id: 'Gurun kering Outback + pesisir utara Tropis + selatan beriklim Sedang' },
    wildlife: { en: 'Kangaroo, Koala, Platypus', id: 'Kanguru, Koala, Platipus' },
    fact: { en: 'Indonesia’s southern neighbor — Papua was once joined to Australia on the Sahul Shelf!', id: 'Tetangga selatan Indonesia — Papua dulu menyatu dengan Australia di Paparan Sahul!' },
  },
  antarctica: {
    lx: 500, ly: 526, pillW: 122, color: '#0891B2', emoji: '🐧',
    name: { en: 'Antarctica', id: 'Antarktika' },
    landmark: { en: 'South Pole ice sheet & international research stations', id: 'Lapisan es Kutub Selatan & stasiun riset internasional' },
    climate: { en: 'Extreme Polar — the coldest, windiest continent', id: 'Kutub ekstrem — benua terdingin dan berangin paling kencang' },
    wildlife: { en: 'Emperor Penguin, Seals, Krill', id: 'Penguin Kaisar, Anjing Laut, Krill' },
    fact: { en: 'No permanent countries — only scientists working together peacefully!', id: 'Tidak ada negara tetap — hanya ilmuwan berbagai bangsa yang bekerja sama damai!' },
  },
};

const CONTINENT_ORDER: ContinentId[] = ['asia', 'africa', 'europe', 'namerica', 'samerica', 'australia', 'antarctica'];

export const WorldContinents3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [sel, setSel] = useState<ContinentId>('asia');
  const c = CONTINENTS[sel];

  const climateTags: { label: BiText; y: number }[] = [
    { label: { en: 'POLAR', id: 'KUTUB' }, y: 54 },
    { label: { en: 'TEMPERATE', id: 'SEDANG' }, y: 152 },
    { label: { en: 'TROPICAL', id: 'TROPIS' }, y: 298 },
    { label: { en: 'TEMPERATE', id: 'SEDANG' }, y: 416 },
    { label: { en: 'POLAR', id: 'KUTUB' }, y: 486 },
  ];

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3 min-w-0 max-w-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🌍 <Bi inline lang={lang} text={{ en: '3D Topographic World Explorer: 7 Continents & 5 Oceans — Tap Any Continent!', id: 'Peta Relief Dunia 3D: 7 Benua & 5 Samudra — Ketuk Benua Mana Saja!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Merdeka IPAS Kls 6 Bab 3
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#0B4A6F] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          {/* Real Sculpted 3D Relief World Map */}
          <image
            href="/images/diagrams/ch12-world-relief-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Real 0° Equator crossing Northern South America, Central Africa & Indonesia */}
          <line x1="0" y1="298" x2="918" y2="298" stroke="#FDE047" strokeOpacity="0.82" strokeWidth="2.2" strokeDasharray="10 6" />
          <rect x="342" y="274" width="96" height="20" rx="10" fill="#0F172A" fillOpacity="0.82" />
          <text x="390" y="288" textAnchor="middle" fill="#FEF08A" fontSize="10.5" fontWeight="900">
            {lang === 'id' ? '0° Khatulistiwa' : '0° Equator'}
          </text>

          {/* 5 Ocean Names placed cleanly in open ocean spaces */}
          <g fill="#E0F2FE" stroke="#082F49" strokeWidth="3.5" style={LABEL_STROKE} fontSize="12.5" fontWeight="800" fontStyle="italic">
            <text x="112" y="360" textAnchor="middle">{lang === 'id' ? 'Samudra Pasifik' : 'Pacific Ocean'}</text>
            <text x="394" y="236" textAnchor="middle">{lang === 'id' ? 'S. Atlantik' : 'Atlantic Ocean'}</text>
            <text x="676" y="392" textAnchor="middle">{lang === 'id' ? 'Samudra Hindia' : 'Indian Ocean'}</text>
            <text x="628" y="48" textAnchor="middle">{lang === 'id' ? 'Samudra Arktik' : 'Arctic Ocean'}</text>
            <text x="500" y="468" textAnchor="middle">{lang === 'id' ? 'Samudra Selatan' : 'Southern Ocean'}</text>
          </g>

          {/* Glowing Indonesia Highlight Pin right on the real 3D archipelago */}
          <g onClick={() => setSel('asia')} className="cursor-pointer">
            <circle cx="792" cy="316" r="24" fill="#FACC15" fillOpacity="0.24" stroke="#FEF08A" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="768" y1="316" x2="722" y2="316" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="616" y="302" width="108" height="28" rx="14" fill="#FFFDF7" fillOpacity="0.96" stroke="#B91C1C" strokeWidth="2.5" />
            <text x="670" y="321" textAnchor="middle" fill="#991B1B" fontSize="12.5" fontWeight="900">🇮🇩 Indonesia</text>
          </g>

          {/* 7 Clickable High-Contrast Continent Pills */}
          {CONTINENT_ORDER.map((id) => {
            const item = CONTINENTS[id];
            const active = sel === id;
            const labelText = item.shortName ? t(lang, item.shortName) : t(lang, item.name);
            return (
              <g key={id} onClick={() => setSel(id)} className="cursor-pointer">
                <rect
                  x={item.lx - item.pillW / 2}
                  y={item.ly - 15}
                  width={item.pillW}
                  height="30"
                  rx="15"
                  fill={active ? item.color : '#0F172A'}
                  fillOpacity={active ? 0.98 : 0.84}
                  stroke={active ? '#FEF08A' : '#FFFFFF'}
                  strokeWidth={active ? 3 : 1.8}
                />
                <text
                  x={item.lx}
                  y={item.ly + 5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12.5"
                  fontWeight="900"
                >
                  {item.emoji} {labelText}
                </text>
              </g>
            );
          })}

          {/* Climate Zone Tags cleanly along far-right ocean margin */}
          {climateTags.map((ct, i) => (
            <g key={`tag-${i}`}>
              <rect x="920" y={ct.y - 10} width="72" height="20" rx="10" fill="#0F172A" fillOpacity="0.82" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.2" />
              <text x="956" y={ct.y + 4} textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="900">
                {t(lang, ct.label)}
              </text>
            </g>
          ))}

          {/* Title pill tucked neatly in top ocean margin */}
          <rect x="300" y="6" width="400" height="30" rx="15" fill="#FFFDF7" fillOpacity="0.96" stroke="#1D476E" strokeWidth="2.5" />
          <text x="500" y="26" textAnchor="middle" fill="#1D476E" fontSize="14.5" fontWeight="900">
            {lang === 'id' ? '🌍 PETA RELIEF 3D: 7 BENUA & 5 SAMUDRA' : '🌍 3D RELIEF MAP: 7 CONTINENTS & 5 OCEANS'}
          </text>
        </svg>

        {/* Crisp Climate Summary Strip neatly below the map so Antarctica stays 100% unobstructed */}
        <div className="bg-[#0F172A] text-[#FEF08A] px-4 py-2 text-center font-fun font-bold text-xs sm:text-sm border-t-2 border-[#FDE047]">
          {lang === 'id'
            ? '🌡️ Makin jauh dari Khatulistiwa → makin dingin: Tropis → Subtropis → Sedang (4 musim) → Kutub'
            : '🌡️ Farther from the Equator → colder: Tropical → Subtropical → Temperate (4 seasons) → Polar'}
        </div>
      </div>

      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {CONTINENT_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setSel(id)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                sel === id ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              {CONTINENTS[id].emoji} {t(lang, CONTINENTS[id].name)}
            </button>
          ))}
        </div>
        <div className="font-fun font-bold text-sm" style={{ color: c.color }}>
          {c.emoji} {t(lang, c.name)}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm font-semibold text-[#1F2933]">
          <div className="rounded-lg bg-[#FAF5E8] border border-[#1F2933]/20 p-2">
            <div className="font-fun font-bold text-[#D95B24] text-xs">🏔️ {lang === 'id' ? 'Ikon Alam' : 'Landmarks'}</div>
            <Bi lang={lang} text={c.landmark} idClassName="text-xs italic opacity-80" />
          </div>
          <div className="rounded-lg bg-[#FAF5E8] border border-[#1F2933]/20 p-2">
            <div className="font-fun font-bold text-[#D95B24] text-xs">🌡️ {lang === 'id' ? 'Iklim' : 'Climate'}</div>
            <Bi lang={lang} text={c.climate} idClassName="text-xs italic opacity-80" />
          </div>
          <div className="rounded-lg bg-[#FAF5E8] border border-[#1F2933]/20 p-2">
            <div className="font-fun font-bold text-[#D95B24] text-xs">🐾 {lang === 'id' ? 'Satwa Khas' : 'Wildlife'}</div>
            <Bi lang={lang} text={c.wildlife} idClassName="text-xs italic opacity-80" />
          </div>
        </div>
        <p className="text-xs sm:text-sm font-semibold text-[#334155]">
          💡 <Bi inline lang={lang} text={c.fact} />
        </p>
      </div>
    </div>
  );
};
