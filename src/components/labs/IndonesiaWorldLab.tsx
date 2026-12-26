import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';

const HISTORY_EVENTS = [
  { year: '1600s', emoji: '🌶️', title: { en: 'Spice Islands Trade', id: 'Jalur Rempah Nusantara' }, detail: { en: 'Maluku’s cloves & nutmeg attract European explorers across the Indian Ocean, sparking heroic resistance by Pattimura, Diponegoro, Cut Nyak Dien & Hasanuddin.', id: 'Cengkeh & pala Maluku menarik penjelajah Eropa hingga memicu perlawanan heroik Pattimura, Diponegoro, Cut Nyak Dien & Hasanuddin.' } },
  { year: '1908', emoji: '📚', title: { en: 'Budi Utomo Awakening', id: 'Kebangkitan Nasional (Budi Utomo)' }, detail: { en: 'Indonesian students establish Budi Utomo on 20 May 1908, shifting the struggle toward modern education & national unity!', id: 'Pelajar Indonesia mendirikan Budi Utomo pada 20 Mei 1908, memulai perjuangan lewat pendidikan & persatuan bangsa!' } },
  { year: '1928', emoji: '✊', title: { en: 'Sumpah Pemuda (Youth Pledge)', id: 'Sumpah Pemuda (28 Okt 1928)' }, detail: { en: 'Youth from Sumatra, Java, Sulawesi, Ambon & beyond vow: One Homeland, One Nation, One Unifying Language — Bahasa Indonesia!', id: 'Pemuda dari seluruh Nusantara berikrar: Satu Tanah Air, Satu Bangsa, dan Satu Bahasa Persatuan — Bahasa Indonesia!' } },
  { year: '1945', emoji: '🇮🇩', title: { en: 'Proclamation of Independence!', id: 'Proklamasi Kemerdekaan (17 Agt 1945)' }, detail: { en: 'Ir. Soekarno & Drs. Moh. Hatta proclaim Indonesia’s Independence at Jl. Pegangsaan Timur 56, Jakarta!', id: 'Ir. Soekarno & Drs. Moh. Hatta memproklamasikan Kemerdekaan Indonesia di Jl. Pegangsaan Timur 56 Jakarta!' } },
  { year: '1967', emoji: '🌏', title: { en: 'Co-Founding ASEAN', id: 'Pendirian ASEAN (8 Agt 1967)' }, detail: { en: 'Indonesia joins Malaysia, Thailand, Singapore & the Philippines in Bangkok to build peaceful Southeast Asian cooperation!', id: 'Indonesia bersama Malaysia, Thailand, Singapura & Filipina mendirikan ASEAN demi perdamaian Asia Tenggara!' } },
];

export const IndonesiaWorldLab: React.FC<{ lang: LangMode; onInteract?: () => void }> = ({ lang, onInteract }) => {
  const [wibHour, setWibHour] = useState(7);
  const [histIdx, setHistIdx] = useState(3);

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

  // Apparent East-to-West Sun position across map (06:00 East x=620 -> 12:00 Center x=350 -> 18:00 West x=80)
  const sunVisible = wibHour >= 4 && wibHour <= 19;
  const sunX = 640 - ((wibHour - 4) / 15) * 560;
  const sunArcY = 58 - Math.sin(((wibHour - 4) / 15) * Math.PI) * 32;

  return (
    <div className="space-y-5">
      {/* PART 1: INTERACTIVE NUSANTARA MAP + 3 TIME ZONES */}
      <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4 select-none">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3ECFA] text-[#1D3E63] border border-[#1D4E89]">
            🗺️ <Bi inline lang={lang} text={{ en: 'Interactive Nusantara Map & 3 Time Zones (WIB / WITA / WIT)', id: 'Peta Nusantara Interaktif & 3 Zona Waktu (WIB / WITA / WIT)' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Watch Sunrise Sweep Across Indonesia’s 3 Time Zones!', id: 'Amati Matahari Bergerak Melintasi 3 Zona Waktu Indonesia!' }} />
          </h3>
        </div>

        {/* Live Interactive SVG Archipelago Map */}
        <div className="rounded-2xl border-2 border-[#1F2933] overflow-hidden">
          <svg viewBox="0 0 700 225" className="w-full h-auto block">
            {/* 3 Zone Sky Columns */}
            <rect x="0" y="0" width="240" height="225" fill={wibSky.fill} opacity="0.88" />
            <rect x="240" y="0" width="220" height="225" fill={witaSky.fill} opacity="0.88" />
            <rect x="460" y="0" width="240" height="225" fill={witSky.fill} opacity="0.88" />

            {/* Zone Divider Lines */}
            <line x1="240" y1="0" x2="240" y2="225" stroke="#FFFDF7" strokeWidth="2.5" strokeDasharray="6 6" />
            <line x1="460" y1="0" x2="460" y2="225" stroke="#FFFDF7" strokeWidth="2.5" strokeDasharray="6 6" />

            {/* Moving Sun / Moon */}
            {sunVisible ? (
              <g transform={`translate(${Math.max(40, Math.min(660, sunX))}, ${Math.max(24, sunArcY)})`}>
                <circle r="22" fill="#FDE047" opacity="0.45" />
                <circle r="14" fill="#FACC15" stroke="#FFF" strokeWidth="2" />
              </g>
            ) : (
              <text x="350" y="42" textAnchor="middle" fontSize="26">🌙 ✨</text>
            )}

            {/* Stylized Paper-Cut Indonesian Islands */}
            {/* Sumatra (WIB) */}
            <path d="M32,88 L72,115 L108,156 L92,166 L52,132 L22,102 Z" fill="#4B9E44" stroke="#1F2933" strokeWidth="2.5" />
            {/* Java (WIB) */}
            <path d="M114,172 L212,178 L216,192 L116,188 Z" fill="#5DB649" stroke="#1F2933" strokeWidth="2.5" />
            {/* Kalimantan (WIB/WITA) */}
            <path d="M198,96 L262,84 L298,114 L278,150 L212,148 L192,124 Z" fill="#3A7D34" stroke="#1F2933" strokeWidth="2.5" />
            {/* Bali & Nusa Tenggara (WITA) */}
            <path d="M226,184 L250,184 L254,193 L226,192 Z M264,185 L345,186 L348,195 L264,194 Z" fill="#70BD4E" stroke="#1F2933" strokeWidth="2" />
            {/* Sulawesi (WITA) */}
            <path d="M335,104 L388,104 L386,118 L358,120 L372,158 L356,162 L344,136 L332,162 L322,154 L334,122 Z" fill="#4B9E44" stroke="#1F2933" strokeWidth="2.5" />
            {/* Maluku (WIT) */}
            <path d="M468,118 L488,122 L482,144 L468,140 Z M496,148 L528,146 L526,158 L496,158 Z" fill="#5DB649" stroke="#1F2933" strokeWidth="2" />
            {/* Papua (WIT) */}
            <path d="M542,126 L595,122 L668,146 L662,184 L608,176 L568,158 L540,144 Z" fill="#3A7D34" stroke="#1F2933" strokeWidth="2.5" />

            {/* Zone Badges */}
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
          />
          <div className="flex justify-between text-[11px] font-fun font-bold opacity-75 mt-1">
            <span>00:00 Midnight</span><span>06:00 Dawn</span><span>12:00 Noon</span><span>18:00 Sunset</span><span>23:00 Night</span>
          </div>
        </div>
      </div>

      {/* PART 2: INTERACTIVE HISTORY TIMELINE */}
      <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4">
        <h4 className="font-editorial font-extrabold text-xl">
          🇮🇩 <Bi inline lang={lang} text={{ en: 'Interactive Indonesian History & ASEAN Timeline', id: 'Linimasa Interaktif Sejarah Kemerdekaan & ASEAN' }} />
        </h4>

        <div className="grid grid-cols-5 gap-2">
          {HISTORY_EVENTS.map((h, i) => (
            <button
              key={h.year}
              onClick={() => { setHistIdx(i); onInteract?.(); }}
              className={`py-2.5 px-2 min-h-[56px] rounded-xl border-2 border-[#1F2933] text-center cursor-pointer transition ${
                histIdx === i ? 'bg-[#EE7B24] text-white shadow-[3px_3px_0px_#1F2933] -translate-y-0.5' : 'bg-[#FAF5E8] hover:bg-[#FFF8D6]'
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
          <div>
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
    </div>
  );
};
