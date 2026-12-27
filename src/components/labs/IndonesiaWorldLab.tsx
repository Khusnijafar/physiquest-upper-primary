import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';

interface IndonesiaWorldLabProps {
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}

const HISTORY_EVENTS = [
  { year: '1600s', emoji: '🌶️', title: { en: 'Spice Islands Trade', id: 'Jalur Rempah Nusantara' }, detail: { en: 'Maluku’s cloves & nutmeg attract European explorers across the Indian Ocean, sparking heroic resistance by Pattimura, Diponegoro, Cut Nyak Dien & Hasanuddin.', id: 'Cengkeh & pala Maluku menarik penjelajah Eropa hingga memicu perlawanan heroik Pattimura, Diponegoro, Cut Nyak Dien & Hasanuddin.' } },
  { year: '1908', emoji: '📚', title: { en: 'Budi Utomo Awakening', id: 'Kebangkitan Nasional (Budi Utomo)' }, detail: { en: 'Indonesian students establish Budi Utomo on 20 May 1908, shifting the struggle toward modern education & national unity!', id: 'Pelajar Indonesia mendirikan Budi Utomo pada 20 Mei 1908, memulai perjuangan lewat pendidikan & persatuan bangsa!' } },
  { year: '1928', emoji: '✊', title: { en: 'Sumpah Pemuda (Youth Pledge)', id: 'Sumpah Pemuda (28 Okt 1928)' }, detail: { en: 'Youth from Sumatra, Java, Sulawesi, Ambon & beyond vow: One Homeland, One Nation, One Unifying Language — Bahasa Indonesia!', id: 'Pemuda dari seluruh Nusantara berikrar: Satu Tanah Air, Satu Bangsa, dan Satu Bahasa Persatuan — Bahasa Indonesia!' } },
  { year: '1945', emoji: '🇮🇩', title: { en: 'Proclamation of Independence!', id: 'Proklamasi Kemerdekaan (17 Agt 1945)' }, detail: { en: 'Ir. Soekarno & Drs. Moh. Hatta proclaim Indonesia’s Independence at Jl. Pegangsaan Timur 56, Jakarta!', id: 'Ir. Soekarno & Drs. Moh. Hatta memproklamasikan Kemerdekaan Indonesia di Jl. Pegangsaan Timur 56 Jakarta!' } },
  { year: '1967', emoji: '🌏', title: { en: 'Co-Founding ASEAN', id: 'Pendirian ASEAN (8 Agt 1967)' }, detail: { en: 'Indonesia joins Malaysia, Thailand, Singapore & the Philippines in Bangkok to build peaceful Southeast Asian cooperation!', id: 'Indonesia bersama Malaysia, Thailand, Singapura & Filipina mendirikan ASEAN demi perdamaian Asia Tenggara!' } },
];

type TradeDir = 'export' | 'import';

const CARGO_ITEMS: { id: string; emoji: string; name: { en: string; id: string }; answer: TradeDir; why: { en: string; id: string } }[] = [
  { id: 'batik', emoji: '👘', name: { en: 'Batik Pekalongan', id: 'Batik Pekalongan' }, answer: 'export', why: { en: 'UNESCO-listed Indonesian Batik is sold to boutiques worldwide!', id: 'Batik Indonesia warisan UNESCO dijual ke butik mancanegara!' } },
  { id: 'coffee', emoji: '☕', name: { en: 'Gayo Coffee Beans', id: 'Biji Kopi Gayo' }, answer: 'export', why: { en: 'Aceh’s specialty coffee is loved by cafes in Japan, the USA & Europe!', id: 'Kopi unggulan Aceh digemari kafe di Jepang, Amerika & Eropa!' } },
  { id: 'spice', emoji: '🌶️', name: { en: 'Maluku Cloves & Nutmeg', id: 'Cengkeh & Pala Maluku' }, answer: 'export', why: { en: 'The legendary Spice Islands still export spices across the globe!', id: 'Kepulauan Rempah masih mengekspor rempah ke seluruh dunia!' } },
  { id: 'wheat', emoji: '🌾', name: { en: 'Wheat Grain (for flour)', id: 'Biji Gandum (Tepung)' }, answer: 'import', why: { en: 'Wheat grows best in cooler climates, so Indonesia buys it from partners like Australia & Canada.', id: 'Gandum tumbuh subur di iklim dingin, jadi Indonesia membelinya dari Australia & Kanada.' } },
  { id: 'mri', emoji: '🩻', name: { en: 'MRI Medical Scanner', id: 'Mesin Pemindai MRI' }, answer: 'import', why: { en: 'High-tech hospital scanners are imported from specialist factories in Germany or Japan.', id: 'Alat medis canggih diimpor dari pabrik khusus di Jerman atau Jepang.' } },
  { id: 'cocoa', emoji: '🍫', name: { en: 'Sulawesi Cocoa Beans', id: 'Biji Kakao Sulawesi' }, answer: 'export', why: { en: 'Indonesia is a top cocoa grower — chocolate makers abroad buy our beans!', id: 'Indonesia penghasil kakao utama — pabrik cokelat dunia membeli biji kakao kita!' } },
];

export const IndonesiaWorldLab: React.FC<IndonesiaWorldLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [tab, setTab] = useState<'time' | 'history' | 'trade'>('time');
  const [wibHour, setWibHour] = useState(7);
  const [histIdx, setHistIdx] = useState(2);
  const [visitedHist, setVisitedHist] = useState<number[]>([2]);
  const [cargoAnswers, setCargoAnswers] = useState<Record<string, TradeDir>>({});
  const [lastCargo, setLastCargo] = useState<string | null>(null);

  const formatClock = (h: number) => `${String(h % 24).padStart(2, '0')}:00`;
  const witaHour = (wibHour + 1) % 24;
  const witHour = (wibHour + 2) % 24;
  const ev = HISTORY_EVENTS[histIdx];

  const zoneSky = (h: number) => {
    const hr = h % 24;
    if (hr >= 6 && hr < 16) return { fill: '#38BDF8', icon: '☀️', label: lang === 'id' ? 'Siang' : 'Day' };
    if (hr >= 16 && hr < 19) return { fill: '#F97316', icon: '🌇', label: lang === 'id' ? 'Senja' : 'Sunset' };
    if (hr === 5) return { fill: '#FBBF24', icon: '🌅', label: lang === 'id' ? 'Fajar' : 'Dawn' };
    return { fill: '#1E293B', icon: '🌙', label: lang === 'id' ? 'Malam' : 'Night' };
  };

  const wibSky = zoneSky(wibHour);
  const witaSky = zoneSky(witaHour);
  const witSky = zoneSky(witHour);

  const sunVisible = wibHour >= 4 && wibHour <= 19;
  const sunX = 640 - ((wibHour - 4) / 15) * 560;
  const sunArcY = 58 - Math.sin(((wibHour - 4) / 15) * Math.PI) * 32;

  const selectTab = (t: 'time' | 'history' | 'trade') => {
    setTab(t);
    onInteract?.();
  };

  const selectHist = (i: number) => {
    setHistIdx(i);
    setVisitedHist((prev) => (prev.includes(i) ? prev : [...prev, i]));
    onInteract?.();
  };

  const sortCargo = (id: string, dir: TradeDir) => {
    setCargoAnswers((prev) => ({ ...prev, [id]: dir }));
    setLastCargo(id);
    onInteract?.();
  };

  const correctCount = CARGO_ITEMS.filter((c) => cargoAnswers[c.id] === c.answer).length;
  const answeredCount = Object.keys(cargoAnswers).length;
  const lastItem = CARGO_ITEMS.find((c) => c.id === lastCargo);
  const exportItems = CARGO_ITEMS.filter((c) => cargoAnswers[c.id] === 'export');
  const importItems = CARGO_ITEMS.filter((c) => cargoAnswers[c.id] === 'import');

  const quests = [
    {
      id: 'indo-q1',
      title: { en: 'Sync Nusantara Noon Clocks', id: 'Samakan Jam Siang Se-Nusantara' },
      hint: { en: 'In Tab 1, slide Jakarta WIB to 12:00 Noon (WITA 13:00, WIT 14:00)!', id: 'Di Tab 1, geser jam Jakarta ke 12.00 WIB (WITA 13.00, WIT 14.00)!' },
      achieved: wibHour === 12,
    },
    {
      id: 'indo-q2',
      title: { en: 'Inspect 1945 & 1967 Milestones', id: 'Buka Tonggak 1945 & 1967' },
      hint: {
        en: `In Tab 2, open both the Proclamation (1945) and ASEAN (1967) cards (${[3, 4].filter((i) => visitedHist.includes(i)).length}/2).`,
        id: `Di Tab 2, buka kartu Proklamasi (1945) dan ASEAN (1967) (${[3, 4].filter((i) => visitedHist.includes(i)).length}/2).`,
      },
      achieved: visitedHist.includes(3) && visitedHist.includes(4),
    },
    {
      id: 'indo-q3',
      title: { en: 'Sort All 6 Cargo Crates Correctly', id: 'Sortir 6 Kargo Ekspor-Impor dengan Benar' },
      hint: { en: `In Tab 3, sort every crate into EXPORT or IMPORT (${correctCount}/6 correct).`, id: `Di Tab 3, kelompokkan tiap kargo ke EKSPOR atau IMPOR (${correctCount}/6 benar).` },
      achieved: correctCount === CARGO_ITEMS.length,
    },
  ];

  const TABS: { id: 'time' | 'history' | 'trade'; label: { en: string; id: string } }[] = [
    { id: 'time', label: { en: '🗺️ 1. Nusantara 3 Time Zones', id: '🗺️ 1. 3 Zona Waktu Nusantara' } },
    { id: 'history', label: { en: '🇮🇩 2. Independence & ASEAN Timeline', id: '🇮🇩 2. Linimasa Kemerdekaan & ASEAN' } },
    { id: 'trade', label: { en: '🚢 3. Export–Import Simulator', id: '🚢 3. Simulator Ekspor-Impor' } },
  ];

  return (
    <div className="space-y-5">
      {/* STUDIO HEADER + TAB SWITCH */}
      <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3ECFA] text-[#1D3E63] border border-[#1D4E89]">
              🌏 <Bi inline lang={lang} text={{ en: '3-in-1 Nusantara & Global World Studio', id: 'Studio 3-in-1 Nusantara & Dunia Global' }} />
            </span>
            <h3 className="text-xl font-editorial font-bold mt-1.5">
              <Bi lang={lang} text={{ en: 'Sync Time Zones, Travel Through History & Run a Trade Port!', id: 'Atur Zona Waktu, Jelajahi Sejarah & Kelola Pelabuhan Dagang!' }} />
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTab(t.id)}
                className={`px-3.5 py-2 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
                  tab === t.id ? 'bg-[#224E7A] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#E3ECFA]'
                }`}
              >
                {lang === 'id' ? t.label.id : t.label.en}
              </button>
            ))}
          </div>
        </div>

        <LabQuestBanner lang={lang} quests={quests} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />
      </div>

      {/* TAB 1: INTERACTIVE NUSANTARA MAP + 3 TIME ZONES */}
      {tab === 'time' && (
        <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4 select-none">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3ECFA] text-[#1D3E63] border border-[#1D4E89]">
              🗺️ <Bi inline lang={lang} text={{ en: 'Interactive Nusantara Map & 3 Time Zones (WIB / WITA / WIT)', id: 'Peta Nusantara Interaktif & 3 Zona Waktu (WIB / WITA / WIT)' }} />
            </span>
            <h3 className="text-xl font-editorial font-bold mt-1.5">
              <Bi lang={lang} text={{ en: 'Watch Sunrise Sweep Across Indonesia’s 3 Time Zones!', id: 'Amati Matahari Bergerak Melintasi 3 Zona Waktu Indonesia!' }} />
            </h3>
          </div>

          <div className="rounded-2xl border-2 border-[#1F2933] overflow-hidden">
            <svg viewBox="0 0 700 225" className="w-full h-auto block">
              <rect x="0" y="0" width="240" height="225" fill={wibSky.fill} opacity="0.88" />
              <rect x="240" y="0" width="220" height="225" fill={witaSky.fill} opacity="0.88" />
              <rect x="460" y="0" width="240" height="225" fill={witSky.fill} opacity="0.88" />

              <line x1="240" y1="0" x2="240" y2="225" stroke="#FFFDF7" strokeWidth="2.5" strokeDasharray="6 6" />
              <line x1="460" y1="0" x2="460" y2="225" stroke="#FFFDF7" strokeWidth="2.5" strokeDasharray="6 6" />

              {sunVisible ? (
                <g transform={`translate(${Math.max(40, Math.min(660, sunX))}, ${Math.max(24, sunArcY)})`}>
                  <circle r="22" fill="#FDE047" opacity="0.45" />
                  <circle r="14" fill="#FACC15" stroke="#FFF" strokeWidth="2" />
                </g>
              ) : (
                <text x="350" y="42" textAnchor="middle" fontSize="26">🌙 ✨</text>
              )}

              <path d="M32,88 L72,115 L108,156 L92,166 L52,132 L22,102 Z" fill="#4B9E44" stroke="#1F2933" strokeWidth="2.5" />
              <path d="M114,172 L212,178 L216,192 L116,188 Z" fill="#5DB649" stroke="#1F2933" strokeWidth="2.5" />
              <path d="M198,96 L262,84 L298,114 L278,150 L212,148 L192,124 Z" fill="#3A7D34" stroke="#1F2933" strokeWidth="2.5" />
              <path d="M226,184 L250,184 L254,193 L226,192 Z M264,185 L345,186 L348,195 L264,194 Z" fill="#70BD4E" stroke="#1F2933" strokeWidth="2" />
              <path d="M335,104 L388,104 L386,118 L358,120 L372,158 L356,162 L344,136 L332,162 L322,154 L334,122 Z" fill="#4B9E44" stroke="#1F2933" strokeWidth="2.5" />
              <path d="M468,118 L488,122 L482,144 L468,140 Z M496,148 L528,146 L526,158 L496,158 Z" fill="#5DB649" stroke="#1F2933" strokeWidth="2" />
              <path d="M542,126 L595,122 L668,146 L662,184 L608,176 L568,158 L540,144 Z" fill="#3A7D34" stroke="#1F2933" strokeWidth="2.5" />

              <g fontWeight="900" fontSize="13">
                <rect x="16" y="14" width="128" height="44" rx="10" fill="#FFFDF7" fillOpacity="0.94" stroke="#1F2933" strokeWidth="2" />
                <text x="80" y="33" textAnchor="middle" fill="#B84710">WIB • {formatClock(wibHour)}</text>
                <text x="80" y="50" textAnchor="middle" fill="#1F2933" fontSize="11">{wibSky.icon} {wibSky.label} (Jakarta)</text>

                <rect x="286" y="14" width="132" height="44" rx="10" fill="#FFFDF7" fillOpacity="0.94" stroke="#1F2933" strokeWidth="2" />
                <text x="352" y="33" textAnchor="middle" fill="#9A6500">WITA • {formatClock(witaHour)}</text>
                <text x="352" y="50" textAnchor="middle" fill="#1F2933" fontSize="11">{witaSky.icon} {witaSky.label} (Bali)</text>

                <rect x="540" y="14" width="144" height="44" rx="10" fill="#FFFDF7" fillOpacity="0.94" stroke="#1F2933" strokeWidth="2" />
                <text x="612" y="33" textAnchor="middle" fill="#1D476E">WIT • {formatClock(witHour)}</text>
                <text x="612" y="50" textAnchor="middle" fill="#1F2933" fontSize="11">{witSky.icon} {witSky.label} (Jayapura)</text>
              </g>
            </svg>
          </div>

          <div className="rounded-xl bg-[#FAF5E8] border-2 border-[#1F2933] p-4">
            <label className="block font-fun font-bold text-sm mb-2">
              ⏰ <Bi inline lang={lang} text={{ en: `Drag Time Slider (Jakarta WIB: ${formatClock(wibHour)})`, id: `Geser Jam Nusantara (Jakarta WIB: ${formatClock(wibHour)})` }} />
            </label>
            <input
              type="range"
              min={0}
              max={23}
              value={wibHour}
              onChange={(e) => { setWibHour(Number(e.target.value)); onInteract?.(); }}
              className="w-full accent-[#224E7A] cursor-pointer"
              aria-label="WIB hour"
            />
            <div className="flex justify-between text-[11px] font-fun font-bold opacity-75 mt-1">
              <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>23:00</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { z: 'WIB', h: wibHour, c: 'bg-[#FFF0DB] border-[#B84710] text-[#B84710]', city: 'Jakarta • UTC+7' },
              { z: 'WITA', h: witaHour, c: 'bg-[#FFF8D6] border-[#9A6500] text-[#9A6500]', city: 'Makassar • UTC+8' },
              { z: 'WIT', h: witHour, c: 'bg-[#E3F1FA] border-[#1D476E] text-[#1D476E]', city: 'Jayapura • UTC+9' },
            ].map((x) => (
              <div key={x.z} className={`rounded-xl border-2 p-2.5 ${x.c}`}>
                <div className="font-fun font-bold text-xs">{x.z}</div>
                <div className="font-editorial font-extrabold text-xl sm:text-2xl text-[#1F2933]">{formatClock(x.h)}</div>
                <div className="text-[10px] sm:text-[11px] font-semibold text-[#475569]">{x.city}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE HISTORY TIMELINE */}
      {tab === 'history' && (
        <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4">
          <h4 className="font-editorial font-extrabold text-xl">
            🇮🇩 <Bi inline lang={lang} text={{ en: 'Interactive Indonesian History & ASEAN Timeline', id: 'Linimasa Interaktif Sejarah Kemerdekaan & ASEAN' }} />
          </h4>

          <div className="grid grid-cols-5 gap-2">
            {HISTORY_EVENTS.map((h, i) => (
              <button
                key={h.year}
                type="button"
                onClick={() => selectHist(i)}
                className={`py-2.5 px-1 sm:px-2 min-h-[56px] rounded-xl border-2 border-[#1F2933] text-center cursor-pointer transition ${
                  histIdx === i ? 'bg-[#EE7B24] text-white shadow-[3px_3px_0px_#1F2933] -translate-y-0.5' : visitedHist.includes(i) ? 'bg-[#E5F6DF] hover:bg-[#FFF8D6]' : 'bg-[#FAF5E8] hover:bg-[#FFF8D6]'
                }`}
              >
                <div className="text-xl">{h.emoji}</div>
                <div className="font-fun font-bold text-xs sm:text-sm mt-0.5">{h.year}</div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFF8D6] p-5 flex items-start gap-4">
            <div className="text-4xl bg-white w-16 h-16 rounded-2xl border-2 border-[#1F2933] flex items-center justify-center shrink-0">
              {ev.emoji}
            </div>
            <div className="min-w-0">
              <div className="font-fun font-bold text-xs text-[#B84710] uppercase">Milestone • {ev.year}</div>
              <h5 className="font-editorial font-extrabold text-xl mt-0.5">
                <Bi lang={lang} text={ev.title} idClassName="text-sm text-[#224E7A] italic" />
              </h5>
              <p className="text-xs sm:text-sm font-semibold text-[#334155] mt-1.5">
                <Bi lang={lang} text={ev.detail} idClassName="text-xs italic opacity-85 mt-1" />
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EXPORT–IMPORT CARGO SIMULATOR */}
      {tab === 'trade' && (
        <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-editorial font-extrabold text-xl">
              🚢 <Bi inline lang={lang} text={{ en: 'Tanjung Priok Port: Export or Import?', id: 'Pelabuhan Tanjung Priok: Ekspor atau Impor?' }} />
            </h4>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] bg-[#F7CB3D]">
                ✅ {correctCount}/6 {lang === 'id' ? 'Benar' : 'Correct'} • {answeredCount}/6 {lang === 'id' ? 'Disortir' : 'Sorted'}
              </span>
              <button
                type="button"
                onClick={() => { setCargoAnswers({}); setLastCargo(null); onInteract?.(); }}
                className="px-3 py-1 rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] bg-white hover:bg-[#FFF0DB] cursor-pointer"
              >
                🔄 Reset
              </button>
            </div>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-[#475569]">
            <Bi
              lang={lang}
              text={{
                en: 'Each crate is waiting at the dock. Is it LEAVING Indonesia (Export) or ARRIVING into Indonesia (Import)? Tap the right ship!',
                id: 'Setiap kargo menunggu di dermaga. Apakah barang ini KELUAR dari Indonesia (Ekspor) atau MASUK ke Indonesia (Impor)? Ketuk kapal yang tepat!',
              }}
              idClassName="text-xs italic opacity-85 mt-0.5"
            />
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CARGO_ITEMS.map((c) => {
              const ans = cargoAnswers[c.id];
              const isCorrect = ans === c.answer;
              return (
                <div
                  key={c.id}
                  className={`rounded-xl border-2 p-3 space-y-2 transition ${
                    !ans ? 'border-[#1F2933] bg-[#FAF5E8]' : isCorrect ? 'border-[#2B6E2A] bg-[#E5F6DF]' : 'border-[#DC2626] bg-[#FEE2E2]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{c.emoji}</span>
                    <span className="font-fun font-bold text-sm leading-snug flex-1">{lang === 'id' ? c.name.id : c.name.en}</span>
                    {ans && <span className="text-lg">{isCorrect ? '✅' : '❌'}</span>}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => sortCargo(c.id, 'export')}
                      className={`px-2 py-1.5 rounded-lg font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
                        ans === 'export' ? 'bg-[#224E7A] text-white' : 'bg-white hover:bg-[#E3ECFA]'
                      }`}
                    >
                      🚢 {lang === 'id' ? 'EKSPOR' : 'EXPORT'}
                    </button>
                    <button
                      type="button"
                      onClick={() => sortCargo(c.id, 'import')}
                      className={`px-2 py-1.5 rounded-lg font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
                        ans === 'import' ? 'bg-[#B83227] text-white' : 'bg-white hover:bg-[#FEE2E2]'
                      }`}
                    >
                      📦 {lang === 'id' ? 'IMPOR' : 'IMPORT'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {lastItem && (
            <div
              className={`rounded-xl border-2 p-3 text-xs sm:text-sm font-semibold ${
                cargoAnswers[lastItem.id] === lastItem.answer ? 'border-[#2B6E2A] bg-[#E5F6DF] text-[#1D5A20]' : 'border-[#DC2626] bg-[#FEE2E2] text-[#991B1B]'
              }`}
            >
              <span className="font-fun font-bold mr-1">
                {lastItem.emoji}{' '}
                {cargoAnswers[lastItem.id] === lastItem.answer
                  ? lang === 'id' ? 'Tepat!' : 'Correct!'
                  : lang === 'id' ? `Coba lagi — jawabannya ${lastItem.answer === 'export' ? 'EKSPOR' : 'IMPOR'}.` : `Try again — it is ${lastItem.answer.toUpperCase()}.`}
              </span>
              <Bi inline lang={lang} text={lastItem.why} />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border-2 border-[#224E7A] bg-[#E3F1FA] p-3">
              <div className="font-fun font-bold text-sm text-[#1D476E]">
                🚢 {lang === 'id' ? 'Kapal EKSPOR (Keluar → Dunia)' : 'EXPORT Ship (Out → World)'}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5 min-h-[30px]">
                {exportItems.length === 0 ? (
                  <span className="text-xs italic text-[#475569]">{lang === 'id' ? 'Belum ada kargo' : 'No cargo yet'}</span>
                ) : (
                  exportItems.map((c) => (
                    <span key={c.id} className="px-2 py-0.5 rounded-full bg-white border border-[#224E7A] text-xs font-fun font-bold">
                      {c.emoji} {lang === 'id' ? c.name.id : c.name.en}
                    </span>
                  ))
                )}
              </div>
            </div>
            <div className="rounded-xl border-2 border-[#B83227] bg-[#FEE2E2] p-3">
              <div className="font-fun font-bold text-sm text-[#991B1B]">
                📦 {lang === 'id' ? 'Kapal IMPOR (Masuk → Indonesia)' : 'IMPORT Ship (In → Indonesia)'}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5 min-h-[30px]">
                {importItems.length === 0 ? (
                  <span className="text-xs italic text-[#475569]">{lang === 'id' ? 'Belum ada kargo' : 'No cargo yet'}</span>
                ) : (
                  importItems.map((c) => (
                    <span key={c.id} className="px-2 py-0.5 rounded-full bg-white border border-[#B83227] text-xs font-fun font-bold">
                      {c.emoji} {lang === 'id' ? c.name.id : c.name.en}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
