import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';

interface EnergySpaceLabProps {
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}

const ENERGY_CHAINS = [
  { id: 'solar', emoji: '☀️', device: { en: 'Solar Panel', id: 'Panel Surya' }, input: { en: 'Light (Solar) Energy', id: 'Energi Cahaya Matahari' }, output: { en: 'Electrical Energy', id: 'Energi Listrik' }, renewable: true },
  { id: 'wind', emoji: '🌬️', device: { en: 'Wind Turbine', id: 'Turbin Angin' }, input: { en: 'Kinetic Energy (Wind)', id: 'Energi Gerak Angin' }, output: { en: 'Electrical Energy', id: 'Energi Listrik' }, renewable: true },
  { id: 'torch', emoji: '🔦', device: { en: 'Flashlight', id: 'Senter Baterai' }, input: { en: 'Chemical Energy (Cell)', id: 'Energi Kimia Baterai' }, output: { en: 'Light + Heat Energy', id: 'Energi Cahaya + Panas' }, renewable: false },
  { id: 'fan', emoji: '🌀', device: { en: 'Electric Fan', id: 'Kipas Angin' }, input: { en: 'Electrical Energy', id: 'Energi Listrik' }, output: { en: 'Kinetic (Spin) + Sound', id: 'Energi Gerak + Bunyi' }, renewable: false },
  { id: 'bike', emoji: '🚲', device: { en: 'Cycling Kid', id: 'Bersepeda' }, input: { en: 'Chemical Energy (Food)', id: 'Energi Kimia Makanan' }, output: { en: 'Kinetic + Body Heat', id: 'Energi Gerak + Panas Tubuh' }, renewable: true },
  { id: 'campfire', emoji: '🔥', device: { en: 'Campfire', id: 'Api Unggun' }, input: { en: 'Chemical Energy (Wood)', id: 'Energi Kimia Kayu' }, output: { en: 'Thermal (Heat) + Light', id: 'Energi Panas + Cahaya' }, renewable: false },
];

const SEASONS = [
  { idx: 0, month: { en: 'June (Solstice)', id: 'Juni' }, x: 540, y: 115, north: { en: 'Summer ☀️', id: 'Musim Panas ☀️' }, south: { en: 'Winter ❄️', id: 'Musim Dingin ❄️' }, indo: { en: 'Dry Season (Kemarau) 🌴', id: 'Musim Kemarau 🌴' } },
  { idx: 1, month: { en: 'September (Equinox)', id: 'September' }, x: 350, y: 38, north: { en: 'Autumn 🍂', id: 'Musim Gugur 🍂' }, south: { en: 'Spring 🌸', id: 'Musim Semi 🌸' }, indo: { en: 'Transition / Pancaroba 🌤️', id: 'Peralihan / Pancaroba 🌤️' } },
  { idx: 2, month: { en: 'December (Solstice)', id: 'Desember' }, x: 160, y: 115, north: { en: 'Winter ❄️', id: 'Musim Dingin ❄️' }, south: { en: 'Summer ☀️', id: 'Musim Panas ☀️' }, indo: { en: 'Rainy Season (Hujan) 🌧️', id: 'Musim Hujan 🌧️' } },
  { idx: 3, month: { en: 'March (Equinox)', id: 'Maret' }, x: 350, y: 192, north: { en: 'Spring 🌸', id: 'Musim Semi 🌸' }, south: { en: 'Autumn 🍂', id: 'Musim Gugur 🍂' }, indo: { en: 'Transition / Pancaroba 🌦️', id: 'Peralihan / Pancaroba 🌦️' } },
];

const MOON_PHASES = [
  { idx: 0, emoji: '🌑', day: 'Day 1', name: { en: 'New Moon', id: 'Bulan Baru' }, desc: { en: 'Moon sits between Sun & Earth — sunlit side faces away, so the Moon looks dark!', id: 'Bulan di antara Matahari & Bumi — sisi terangnya membelakangi Bumi sehingga gelap!' } },
  { idx: 1, emoji: '🌒', day: 'Day 4', name: { en: 'Waxing Crescent', id: 'Sabit Awal' }, desc: { en: 'A bright slim curved crescent grows wider each evening in the western sky!', id: 'Sabit tipis cerah mulai tampak dan makin melebar tiap sore di langit barat!' } },
  { idx: 2, emoji: '🌓', day: 'Day 7', name: { en: 'First Quarter', id: 'Kuartal Awal' }, desc: { en: 'Exactly HALF of the Moon’s face facing Earth glows brightly!', id: 'Tepat SEPARUH wajah Bulan yang menghadap Bumi bersinar terang!' } },
  { idx: 3, emoji: '🌔', day: 'Day 11', name: { en: 'Waxing Gibbous', id: 'Cembung Awal' }, desc: { en: 'More than three-quarters lit — almost Full Moon!', id: 'Lebih dari tiga perempat terang — hampir menuju Bulan Purnama!' } },
  { idx: 4, emoji: '🌕', day: 'Day 15', name: { en: 'Full Moon', id: 'Bulan Purnama' }, desc: { en: 'Earth is between Sun & Moon — we see 100% of the bright sunlit circular face!', id: 'Bumi di antara Matahari & Bulan — 100% wajah terang Bulan tampak bundar penuh!' } },
  { idx: 5, emoji: '🌖', day: 'Day 19', name: { en: 'Waning Gibbous', id: 'Cembung Susut' }, desc: { en: 'Lit portion begins shrinking gradually night after night.', id: 'Bagian terang Bulan mulai menyusut perlahan malam demi malam.' } },
  { idx: 6, emoji: '🌗', day: 'Day 22', name: { en: 'Third Quarter', id: 'Kuartal Akhir' }, desc: { en: 'Opposite half glows bright in the late-night & early-morning sky!', id: 'Separuh sisi sebaliknya bersinar terang di langit dini hari hingga pagi!' } },
  { idx: 7, emoji: '🌘', day: 'Day 26', name: { en: 'Waning Crescent', id: 'Sabit Akhir' }, desc: { en: 'Final thin silver crescent before the 29.5-day cycle restarts at New Moon!', id: 'Sabit perak tipis terakhir sebelum siklus 29,5 hari kembali ke Bulan Baru!' } },
];

export const EnergySpaceLab: React.FC<EnergySpaceLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [subTab, setSubTab] = useState<'energy' | 'heat' | 'space' | 'moon'>('energy');
  const [selectedChain, setSelectedChain] = useState('solar');
  const [visitedChains, setVisitedChains] = useState<string[]>(['solar']);
  const [heatMode, setHeatMode] = useState<'conduction' | 'convection' | 'radiation'>('conduction');
  const [visitedHeatModes, setVisitedHeatModes] = useState<string[]>([]);
  const [seasonIdx, setSeasonIdx] = useState(0);
  const [moonIdx, setMoonIdx] = useState(4);

  const handleSelectChain = (id: string) => {
    setSelectedChain(id);
    setVisitedChains((prev) => (prev.includes(id) ? prev : [...prev, id]));
    onInteract?.();
  };

  const handleSelectSubTab = (tab: 'energy' | 'heat' | 'space' | 'moon') => {
    setSubTab(tab);
    if (tab === 'heat') {
      setVisitedHeatModes((prev) => (prev.includes(heatMode) ? prev : [...prev, heatMode]));
    }
    onInteract?.();
  };

  const handleSelectHeat = (mode: 'conduction' | 'convection' | 'radiation') => {
    setHeatMode(mode);
    setVisitedHeatModes((prev) => (prev.includes(mode) ? prev : [...prev, mode]));
    onInteract?.();
  };

  const chain = ENERGY_CHAINS.find((c) => c.id === selectedChain) || ENERGY_CHAINS[0];
  const season = SEASONS[seasonIdx];
  const moon = MOON_PHASES[moonIdx];

  const quests = [
    {
      id: 'energy-q1',
      title: { en: 'Compare 3 Energy Transformations', id: 'Bandingkan 3 Perubahan Energi' },
      hint: { en: `Tap at least 3 different devices in Energy Chain (${visitedChains.length}/3).`, id: `Ketuk minimal 3 alat berbeda di tab Energi (${visitedChains.length}/3).` },
      achieved: visitedChains.length >= 3,
    },
    {
      id: 'energy-q2',
      title: { en: 'Inspect All 3 Heat Transfer Modes', id: 'Uji Semua 3 Cara Perpindahan Kalor' },
      hint: { en: `Open Heat Transfer & test Conduction, Convection & Radiation (${visitedHeatModes.length}/3).`, id: `Buka tab Kalor & uji Konduksi, Konveksi & Radiasi (${visitedHeatModes.length}/3).` },
      achieved: visitedHeatModes.length >= 3,
    },
    {
      id: 'energy-q3',
      title: { en: 'Locate Indonesia’s Rainy Season Orbit', id: 'Temukan Orbit Musim Hujan Indonesia' },
      hint: { en: 'Open Earth Orbit tab & select December (Solstice)!', id: 'Buka tab Orbit Bumi & pilih posisi Desember!' },
      achieved: subTab === 'space' && seasonIdx === 2,
    },
  ];

  // Moon orbit coordinates around Earth (cx=350, cy=115, r=82; Sun on left!)
  const moonAngle = Math.PI - (moonIdx / 8) * Math.PI * 2;
  const moonX = 350 + Math.cos(moonAngle) * 86;
  const moonY = 115 - Math.sin(moonAngle) * 72;

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3ECFA] text-[#1D3E63] border border-[#224E7A]">
            🪐 <Bi inline lang={lang} text={{ en: '4-in-1 Energy, Heat, Earth Orbit & Moon Phases Lab', id: 'Lab 4-in-1 Energi, Kalor, Orbit Bumi & Fase Bulan' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Transform Energy, Trace Heat, Orbit the Sun & Track Moon Phases!', id: 'Ubah Energi, Lacak Kalor, Orbit Matahari & Amati 8 Fase Bulan!' }} />
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'energy', label: { en: '⚡ Energy Chain', id: '⚡ Energi' } },
            { id: 'heat', label: { en: '🔥 Heat Transfer', id: '🔥 Kalor' } },
            { id: 'space', label: { en: '🌍 Earth Orbit', id: '🌍 Orbit Bumi' } },
            { id: 'moon', label: { en: '🌙 Moon Phases', id: '🌙 Fase Bulan' } },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSelectSubTab(t.id as 'energy' | 'heat' | 'space' | 'moon')}
              className={`px-3.5 py-2 rounded-xl font-fun font-bold text-sm border-2 border-[#2A343D] cursor-pointer ${
                subTab === t.id ? 'bg-[#224E7A] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#E3ECFA]'
              }`}
            >
              {lang === 'id' ? t.label.id : t.label.en}
            </button>
          ))}
        </div>
      </div>

      {/* Guided Lab Quests */}
      <LabQuestBanner
        lang={lang}
        quests={quests}
        completedQuests={completedQuests}
        onQuestComplete={onQuestComplete}
      />

      {/* SUBTAB 1: ENERGY TRANSFORMATION */}
      {subTab === 'energy' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {ENERGY_CHAINS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectChain(c.id)}
                className={`p-3 rounded-xl border-2 border-[#2A343D] text-center cursor-pointer transition ${
                  selectedChain === c.id ? 'bg-[#F7CB3D] shadow-[3px_3px_0px_#1F2933] -translate-y-0.5' : 'bg-white hover:bg-[#FFF8D6]'
                }`}
              >
                <div className="text-2xl">{c.emoji}</div>
                <div className="font-fun font-bold text-xs mt-1">{lang === 'id' ? c.device.id : c.device.en}</div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-[#2A343D] bg-[#FAF5E8] p-5">
            <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 text-center">
              <div className="rounded-xl bg-[#FFF0DB] border-2 border-[#EE7B24] p-4">
                <div className="text-xs font-fun font-bold uppercase text-[#B84710]">1. Input Energy / Masukan</div>
                <div className="font-editorial font-bold text-lg mt-1">
                  <Bi lang={lang} text={chain.input} />
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-5xl animate-pulse">{chain.emoji}</div>
                <div className="font-fun font-bold text-sm mt-1">➜ Transforms via {lang === 'id' ? chain.device.id : chain.device.en} ➜</div>
              </div>
              <div className="rounded-xl bg-[#E5F6DF] border-2 border-[#3A7D34] p-4">
                <div className="text-xs font-fun font-bold uppercase text-[#225824]">2. Output Energy / Keluaran</div>
                <div className="font-editorial font-bold text-lg mt-1">
                  <Bi lang={lang} text={chain.output} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: HEAT TRANSFER */}
      {subTab === 'heat' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {([
              { id: 'conduction', emoji: '🥄', en: 'Conduction (Solid)', idL: 'Konduksi (Padat)' },
              { id: 'convection', emoji: '🍲', en: 'Convection (Fluid)', idL: 'Konveksi (Cair/Gas)' },
              { id: 'radiation', emoji: '☀️', en: 'Radiation (Waves)', idL: 'Radiasi (Pancaran)' },
            ] as const).map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => handleSelectHeat(h.id)}
                className={`p-3 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#2A343D] cursor-pointer ${
                  heatMode === h.id ? 'bg-[#EE7B24] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF0DB]'
                }`}
              >
                {h.emoji} {lang === 'id' ? h.idL : h.en}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-[#2A343D] bg-[#1A2433] p-4 text-white">
            <svg viewBox="0 0 700 200" className="w-full h-auto select-none">
              {/* Stove Flames */}
              <path d="M 270 185 Q 290 140 310 175 Q 335 125 355 175 Q 380 140 400 185 Z" fill="#F97316" />
              <path d="M 295 185 Q 320 150 340 180 Q 360 150 380 185 Z" fill="#FACC15" />

              {/* Pot */}
              <rect x="260" y="70" width="160" height="82" rx="10" fill="#64748B" stroke="#E2E8F0" strokeWidth="3" />
              {/* Boiling Water */}
              <rect x="268" y="88" width="144" height="58" rx="6" fill="#38BDF8" opacity="0.65" />

              {/* Metal Handle (Conduction highlight) */}
              <rect
                x="420"
                y="86"
                width="145"
                height="16"
                rx="6"
                fill={heatMode === 'conduction' ? '#EF4444' : '#94A3B8'}
                stroke="#FFF"
                strokeWidth="2"
              />
              {heatMode === 'conduction' && (
                <>
                  <line x1="426" y1="94" x2="555" y2="94" stroke="#FDE047" strokeWidth="4" strokeDasharray="6 6" className="animate-dash-flow" />
                  <text x="492" y="72" textAnchor="middle" fill="#FDE047" fontSize="13" fontWeight="800">CONDUCTION → Hot Metal!</text>
                </>
              )}

              {/* Convection Arrows inside water */}
              {heatMode === 'convection' && (
                <g>
                  <path d="M 340 140 L 340 94" stroke="#EF4444" strokeWidth="4" strokeDasharray="5 5" className="animate-dash-flow" />
                  <path d="M 295 96 L 295 140" stroke="#BAE6FD" strokeWidth="4" strokeDasharray="5 5" className="animate-dash-flow" />
                  <path d="M 385 96 L 385 140" stroke="#BAE6FD" strokeWidth="4" strokeDasharray="5 5" className="animate-dash-flow" />
                  <text x="340" y="54" textAnchor="middle" fill="#7DD3FC" fontSize="13" fontWeight="800">CONVECTION: Warm rises ↑ Cool sinks ↓</text>
                </g>
              )}

              {/* Radiation Waves */}
              {heatMode === 'radiation' && (
                <g>
                  <path d="M 250 155 Q 200 135 145 145" fill="none" stroke="#FACC15" strokeWidth="4" strokeDasharray="6 6" className="animate-dash-flow" />
                  <path d="M 250 170 Q 190 175 135 165" fill="none" stroke="#F97316" strokeWidth="4" strokeDasharray="6 6" className="animate-dash-flow" />
                  <text x="145" y="122" textAnchor="middle" fill="#FDE047" fontSize="13" fontWeight="800">RADIATION: Warmth waves!</text>
                  <text x="95" y="160" fontSize="34">✋</text>
                </g>
              )}
            </svg>
            <p className="text-center text-sm font-semibold mt-2 text-[#FEF3C7]">
              {heatMode === 'conduction' && <Bi inline lang={lang} text={{ en: 'Conduction passes heat directly through solid metal particles — that is why safe pots use wooden/plastic handle grips!', id: 'Konduksi menghantarkan panas langsung lewat partikel logam padat — makanya panci aman memakai gagang kayu/plastik!' }} />}
              {heatMode === 'convection' && <Bi inline lang={lang} text={{ en: 'Convection circulates warm water upward and cooler water downward in a loop!', id: 'Konveksi memutar air hangat naik ke atas dan air lebih dingin turun ke bawah!' }} />}
              {heatMode === 'radiation' && <Bi inline lang={lang} text={{ en: 'Radiation sends heat outward as invisible waves — you feel warmth beside a fire or from the Sun 150 million km away!', id: 'Radiasi memancarkan panas lewat gelombang tak terlihat — terasa hangat di samping api atau dari Matahari!' }} />}
            </p>
          </div>
        </div>
      )}

      {/* SUBTAB 3: EARTH ORBIT & SEASONS */}
      {subTab === 'space' && (
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-[#2A343D] bg-[#0F1E36] p-3">
            <svg viewBox="0 0 700 230" className="w-full h-auto select-none">
              {/* Orbit Ellipse */}
              <ellipse cx="350" cy="115" rx="190" ry="77" fill="none" stroke="#9EC8DB" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.65" />

              {/* Center Sun */}
              <circle cx="350" cy="115" r="34" fill="#FACC15" stroke="#F97316" strokeWidth="5" />
              <text x="350" y="121" textAnchor="middle" fill="#7C2D12" fontSize="13" fontWeight="900">SUN ☀️</text>

              {/* 4 clickable Orbit Stations */}
              {SEASONS.map((s) => (
                <g key={s.idx} onClick={() => { setSeasonIdx(s.idx); onInteract?.(); }} className="cursor-pointer">
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r={seasonIdx === s.idx ? 24 : 15}
                    fill={seasonIdx === s.idx ? '#38BDF8' : '#1E3A5F'}
                    stroke={seasonIdx === s.idx ? '#F7CB3D' : '#9EC8DB'}
                    strokeWidth={seasonIdx === s.idx ? 3.5 : 2}
                  />
                  {/* Tilted 23.5 deg Earth Axis */}
                  {seasonIdx === s.idx && (
                    <>
                      <line x1={s.x - 10} y1={s.y - 28} x2={s.x + 10} y2={s.y + 28} stroke="#F7CB3D" strokeWidth="2.5" />
                      <text x={s.x} y={s.y + 6} textAnchor="middle" fontSize="20">🌍</text>
                    </>
                  )}
                  <text
                    x={s.x}
                    y={s.idx === 1 ? s.y - 24 : s.idx === 3 ? s.y + 36 : s.y + 42}
                    textAnchor="middle"
                    fill="#FAF5E8"
                    fontSize="12"
                    fontWeight="800"
                  >
                    {lang === 'id' ? s.month.id : s.month.en}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {SEASONS.map((s) => (
              <button
                key={s.idx}
                type="button"
                onClick={() => { setSeasonIdx(s.idx); onInteract?.(); }}
                className={`py-2 px-3 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#2A343D] cursor-pointer ${
                  seasonIdx === s.idx ? 'bg-[#F7CB3D] text-[#1F2933] shadow-[3px_3px_0px_#1F2933]' : 'bg-white'
                }`}
              >
                🌍 {lang === 'id' ? s.month.id : s.month.en}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-[#EEF6FA] border-2 border-[#2A343D] p-3">
              <div className="text-xs font-fun font-bold opacity-75">Northern Hemisphere (Utara)</div>
              <div className="font-fun font-bold text-base mt-1">{lang === 'id' ? season.north.id : season.north.en}</div>
            </div>
            <div className="rounded-xl bg-[#FFF8D6] border-2 border-[#2A343D] p-3">
              <div className="text-xs font-fun font-bold opacity-75">🇮🇩 Indonesia (Equator / Khatulistiwa)</div>
              <div className="font-fun font-bold text-base mt-1">{lang === 'id' ? season.indo.id : season.indo.en}</div>
            </div>
            <div className="rounded-xl bg-[#EDF7E8] border-2 border-[#2A343D] p-3">
              <div className="text-xs font-fun font-bold opacity-75">Southern Hemisphere (Selatan)</div>
              <div className="font-fun font-bold text-base mt-1">{lang === 'id' ? season.south.id : season.south.en}</div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: 8 MOON PHASES EXPLORER (29.5-DAY LUNAR CYCLE!) */}
      {subTab === 'moon' && (
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#0B1426] p-4 text-white">
            <svg viewBox="0 0 700 230" className="w-full h-auto select-none">
              {/* Sunlight Rays From Left */}
              <circle cx="48" cy="115" r="46" fill="#FACC15" stroke="#F59E0B" strokeWidth="4" />
              <text x="48" y="121" textAnchor="middle" fill="#7C2D12" fontSize="13" fontWeight="900">SUN ☀️</text>
              {[56, 115, 174].map((ry) => (
                <line key={ry} x1="102" y1={ry} x2="210" y2={ry} stroke="#FACC15" strokeWidth="2.5" strokeDasharray="7 6" opacity="0.55" className="animate-dash-flow" />
              ))}

              {/* Moon Orbit Ring Around Earth */}
              <ellipse cx="350" cy="115" rx="86" ry="72" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 5" opacity="0.65" />

              {/* Central Earth */}
              <circle cx="350" cy="115" r="28" fill="#0284C7" stroke="#7DD3FC" strokeWidth="2.5" />
              <text x="350" y="122" textAnchor="middle" fontSize="24">🌍</text>

              {/* Orbiting Moon Position */}
              <circle cx={moonX} cy={moonY} r="16" fill="#E2E8F0" stroke="#FACC15" strokeWidth="3" />
              <text x={moonX} y={moonY + 6} textAnchor="middle" fontSize="16">{moon.emoji}</text>

              {/* Right Side Sky View From Earth */}
              <rect x="488" y="24" width="188" height="182" rx="18" fill="#1E293B" stroke="#FACC15" strokeWidth="2.5" />
              <text x="582" y="50" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontWeight="900">
                🔭 {lang === 'id' ? 'TAMPAK DARI BUMI' : 'SKY VIEW FROM EARTH'}
              </text>
              <text x="582" y="124" textAnchor="middle" fontSize="66">{moon.emoji}</text>
              <text x="582" y="164" textAnchor="middle" fill="#FEF08A" fontSize="14" fontWeight="900">
                {lang === 'id' ? moon.name.id : moon.name.en}
              </text>
              <text x="582" y="186" textAnchor="middle" fill="#94A3B8" fontSize="12" fontWeight="800">
                {moon.day} / 29.5 Days
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {MOON_PHASES.map((m) => (
              <button
                key={m.idx}
                type="button"
                onClick={() => { setMoonIdx(m.idx); onInteract?.(); }}
                className={`p-2.5 rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
                  moonIdx === m.idx ? 'bg-[#F7CB3D] text-[#1F2933] shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF8D6]'
                }`}
              >
                {m.emoji} {lang === 'id' ? m.name.id : m.name.en}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#FAF5E8] border-2 border-[#1F2933] p-3.5 text-xs sm:text-sm font-semibold text-[#1F2933]">
            <span className="font-fun font-bold text-[#1D3E63] mr-1.5">
              {moon.emoji} {lang === 'id' ? moon.name.id : moon.name.en} ({moon.day}):
            </span>
            <Bi inline lang={lang} text={moon.desc} />
          </div>
        </div>
      )}
    </div>
  );
};
