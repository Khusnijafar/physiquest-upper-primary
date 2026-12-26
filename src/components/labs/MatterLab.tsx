import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';

export const MatterLab: React.FC<{
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [tempC, setTempC] = useState(25); // -20 to 130 C
  const [visitedGas, setVisitedGas] = useState(false);

  const updateTemp = (nextTemp: number) => {
    setTempC(nextTemp);
    if (nextTemp >= 100) setVisitedGas(true);
    onInteract?.();
  };

  const state: 'solid' | 'liquid' | 'gas' = tempC <= 0 ? 'solid' : tempC < 100 ? 'liquid' : 'gas';

  const quests = [
    {
      id: 'matter-q1',
      title: { en: 'Freeze Water into Solid Ice (≤ 0°C)', id: 'Bekukan Air Jadi Es Padat (≤ 0°C)' },
      hint: { en: 'Cool the chamber to 0°C or colder!', id: 'Dinginkan suhu ruang sampai 0°C atau lebih dingin!' },
      achieved: tempC <= 0,
    },
    {
      id: 'matter-q2',
      title: { en: 'Boil Water into Fast Steam (≥ 100°C)', id: 'Didihkan Air Jadi Uap Gas (≥ 100°C)' },
      hint: { en: 'Heat past 100°C so gas particles zoom everywhere!', id: 'Panaskan melewati 100°C hingga partikel gas melesat!' },
      achieved: tempC >= 100,
    },
    {
      id: 'matter-q3',
      title: { en: 'Condense Steam Back into Liquid', id: 'Embunkan Uap Kembali Jadi Cair' },
      hint: { en: 'First boil to ≥ 100°C, then cool back down to 10–80°C!', id: 'Didihkan dulu ≥ 100°C, lalu dinginkan lagi ke 10–80°C!' },
      achieved: visitedGas && state === 'liquid',
    },
  ];

  const stateMeta = {
    solid: {
      emoji: '🧊',
      title: { en: 'SOLID — Frozen Ice Crystal', id: 'ZAT PADAT — Kristal Es Batu Beku' },
      desc: {
        en: 'Particles are locked tightly in neat 3D rows and only vibrate in place → Fixed shape & fixed volume!',
        id: 'Partikel tersusun sangat rapat teratur dalam kisi 3D dan hanya bergetar di tempat → Bentuk & volume tetap!',
      },
      gradId: 'particleIce3d',
      energyTag: { en: '❄️ Low Thermal Energy (Particles Locked)', id: '❄️ Energi Panas Rendah (Partikel Terkunci)' },
    },
    liquid: {
      emoji: '💧',
      title: { en: 'LIQUID — Flowing Water', id: 'ZAT CAIR — Air Mengalir' },
      desc: {
        en: 'Particles stay close yet slide & roll freely past each other → Takes the shape of its 3D glass beaker!',
        id: 'Partikel tetap dekat namun saling meluncur bebas → Mengikuti bentuk wadah gelas kimia 3D!',
      },
      gradId: 'particleWater3d',
      energyTag: { en: '💧 Medium Energy (Particles Sliding)', id: '💧 Energi Sedang (Partikel Meluncur)' },
    },
    gas: {
      emoji: '♨️',
      title: { en: 'GAS — High-Speed Water Vapor (Steam)', id: 'GAS — Uap Air Bergerak Sangat Cepat' },
      desc: {
        en: 'Particles absorb high heat and zoom far apart in all directions → Fills the entire 3D chamber!',
        id: 'Partikel menyerap banyak kalor dan melesat berjauhan ke segala arah → Mengisi seluruh ruang tabung 3D!',
      },
      gradId: 'particleSteam3d',
      energyTag: { en: '🔥 High Thermal Energy (Zooming Free!)', id: '🔥 Energi Panas Tinggi (Melesat Bebas!)' },
    },
  }[state];

  // Deterministic 3D particle coordinates per state inside glass cylinder (x: 205..535, y: 48..232)
  const particles = Array.from({ length: 24 }).map((_, i) => {
    if (state === 'solid') {
      const col = i % 6;
      const row = Math.floor(i / 6);
      return { x: 274 + col * 36, y: 120 + row * 28 };
    }
    if (state === 'liquid') {
      const col = i % 8;
      const row = Math.floor(i / 8);
      return { x: 224 + col * 42 + (row % 2) * 14, y: 158 + row * 25 };
    }
    const gx = 216 + ((i * 79) % 308);
    const gy = 68 + ((i * 53) % 146);
    return { x: gx, y: gy };
  });

  const thermHeight = Math.max(10, ((tempC + 20) / 150) * 165);

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3F1FA] text-[#1D476E] border border-[#2B6CB0]">
            🧊 <Bi inline lang={lang} text={{ en: '3D Cutaway Particle Heating & Cooling Chamber', id: 'Tabung 3D Cutaway Partikel & Perubahan Wujud Zat' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Heat or Cool H₂O & Watch 3D Particles Transform!', id: 'Panaskan atau Dinginkan Air & Amati Transformasi Partikel 3D!' }} />
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-[#FAF5E8] border-2 border-[#1F2933] font-fun font-bold text-xs text-[#224E7A]">
            {lang === 'id' ? stateMeta.energyTag.id : stateMeta.energyTag.en}
          </span>
          <div className="px-4 py-2 rounded-xl bg-[#FFF0DB] border-2 border-[#1F2933] font-fun font-bold text-lg text-[#B84710]">
            🌡️ {tempC}°C
          </div>
        </div>
      </div>

      {/* Guided Lab Quests */}
      <LabQuestBanner
        lang={lang}
        quests={quests}
        completedQuests={completedQuests}
        onQuestComplete={onQuestComplete}
      />

      {/* Volumetric 3D Cutaway Glass Thermal Chamber SVG */}
      <div className="rounded-2xl border-2 border-[#1F2933] p-3 bg-gradient-to-b from-[#0F1E33] via-[#172B47] to-[#1E293B]">
        <svg viewBox="0 0 760 300" className="w-full h-auto select-none">
          <defs>
            <linearGradient id="beakerGlass3d" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.28" />
              <stop offset="18%" stopColor="#FFFFFF" stopOpacity="0.16" />
              <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.06" />
              <stop offset="86%" stopColor="#E0F2FE" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id="liquidFill3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#0369A1" stopOpacity="0.62" />
            </linearGradient>
            <linearGradient id="iceCube3d" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.52" />
              <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.42" />
            </linearGradient>
            <radialGradient id="particleIce3d" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#0284C7" />
            </radialGradient>
            <radialGradient id="particleWater3d" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="45%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </radialGradient>
            <radialGradient id="particleSteam3d" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="48%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
            <linearGradient id="heaterDeck3d" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <radialGradient id="heatGlow3d" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#EF4444" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="frostGlow3d" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.75" />
              <stop offset="65%" stopColor="#0284C7" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* 3D Heating / Cooling Thermal Plate beneath Cylinder */}
          <ellipse cx="370" cy="264" rx="198" ry="22" fill="url(#heaterDeck3d)" stroke="#94A3B8" strokeWidth="2" />
          <rect x="172" y="264" width="396" height="18" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />

          {/* Active Thermal Glow + Flames or Frost Coils */}
          {tempC >= 70 && (
            <g>
              <ellipse cx="370" cy="256" rx="155" ry="20" fill="url(#heatGlow3d)" className="animate-pulse" />
              {[285, 340, 395, 450].map((fx) => (
                <g key={fx}>
                  <path d={`M${fx - 14},262 Q${fx},228 ${fx + 14},262 Z`} fill="#F97316" opacity="0.92" />
                  <path d={`M${fx - 7},262 Q${fx},242 ${fx + 7},262 Z`} fill="#FEF08A" />
                </g>
              ))}
            </g>
          )}
          {tempC <= 0 && (
            <g>
              <ellipse cx="370" cy="256" rx="165" ry="20" fill="url(#frostGlow3d)" className="animate-pulse" />
              <text x="370" y="261" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontWeight="900">
                ❄️ ❄️ ❄️ FREEZER COOLING COIL ACTIVE ❄️ ❄️ ❄️
              </text>
            </g>
          )}

          {/* 3D Cutaway Cylindrical Glass Beaker */}
          {/* Back glass ellipse rim */}
          <ellipse cx="370" cy="36" rx="182" ry="18" fill="#E0F2FE" fillOpacity="0.14" stroke="#BAE6FD" strokeWidth="2.5" />
          {/* Cylinder wall */}
          <path d="M188,36 L188,238 A182,18 0 0,0 552,238 L552,36 Z" fill="url(#beakerGlass3d)" stroke="#E2E8F0" strokeWidth="3" />

          {/* State Interior Visuals */}
          {state === 'liquid' && (
            <g>
              <path d="M192,134 L192,236 A178,16 0 0,0 548,236 L548,134 Z" fill="url(#liquidFill3d)" />
              <ellipse cx="370" cy="134" rx="178" ry="14" fill="#7DD3FC" fillOpacity="0.48" stroke="#BAE6FD" strokeWidth="1.5" />
            </g>
          )}

          {state === 'solid' && (
            <g>
              {/* 3D Isometric Translucent Ice Block enclosing Lattice */}
              <polygon points="246,102 486,102 512,86 272,86" fill="#E0F2FE" fillOpacity="0.45" stroke="#BAE6FD" strokeWidth="2" />
              <rect x="246" y="102" width="240" height="128" rx="8" fill="url(#iceCube3d)" stroke="#7DD3FC" strokeWidth="2.5" />
              <polygon points="486,102 512,86 512,214 486,230" fill="#38BDF8" fillOpacity="0.32" stroke="#7DD3FC" strokeWidth="2" />
            </g>
          )}

          {state === 'gas' && (
            <g opacity="0.28">
              <ellipse cx="305" cy="95" rx="75" ry="26" fill="#FEF08A" />
              <ellipse cx="430" cy="130" rx="82" ry="30" fill="#BAE6FD" />
              <ellipse cx="350" cy="180" rx="95" ry="26" fill="#FEF9C3" />
            </g>
          )}

          {/* Volumetric 3D Molecular Spheres */}
          {particles.map((p, idx) => (
            <g key={idx} className={state === 'gas' ? 'animate-pulse' : ''}>
              {state === 'gas' && (
                <line
                  x1={p.x}
                  y1={p.y}
                  x2={p.x + (idx % 2 === 0 ? -15 : 15)}
                  y2={p.y + 13}
                  stroke="#FEF08A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={state === 'gas' ? 9.5 : 11.5}
                fill={`url(#${stateMeta.gradId})`}
                stroke="#0F172A"
                strokeWidth="1.2"
                style={{ transition: 'cx 0.6s ease, cy 0.6s ease' }}
                className={state === 'liquid' ? 'animate-pulse' : ''}
              />
            </g>
          ))}

          {/* Glossy Vertical Glass Highlights */}
          <rect x="202" y="48" width="12" height="182" rx="6" fill="#FFFFFF" opacity="0.22" />
          <rect x="530" y="48" width="7" height="182" rx="3" fill="#FFFFFF" opacity="0.16" />

          {/* 3D Glass Thermometer (Left) */}
          <g>
            <rect x="48" y="34" width="28" height="184" rx="14" fill="#0F172A" stroke="#E2E8F0" strokeWidth="2.5" />
            <rect
              x="54"
              y={208 - thermHeight}
              width="16"
              height={thermHeight}
              rx="8"
              fill={tempC <= 0 ? '#38BDF8' : tempC < 100 ? '#FACC15' : '#EF4444'}
            />
            <circle cx="62" cy="224" r="22" fill={tempC <= 0 ? '#38BDF8' : tempC < 100 ? '#FACC15' : '#EF4444'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="62" y="229" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="900">{tempC}°</text>
            {/* Thermometer Reference Ticks */}
            <line x1="78" y1="74" x2="94" y2="74" stroke="#FDE047" strokeWidth="2" />
            <text x="98" y="78" fill="#FDE047" fontSize="10.5" fontWeight="800">100°C</text>
            <line x1="78" y1="186" x2="94" y2="186" stroke="#7DD3FC" strokeWidth="2" />
            <text x="98" y="190" fill="#7DD3FC" fontSize="10.5" fontWeight="800">0°C</text>
          </g>

          {/* Right Reference Cards */}
          <g>
            <rect x="578" y="54" width="166" height="58" rx="12" fill="#FFFFFF" fillOpacity="0.1" stroke="#FDE047" strokeWidth="1.8" />
            <text x="661" y="76" textAnchor="middle" fill="#FDE047" fontSize="12.5" fontWeight="900">♨️ 100°C Boiling</text>
            <text x="661" y="96" textAnchor="middle" fill="#FEF9C3" fontSize="11" fontWeight="700">
              {lang === 'id' ? 'Titik Didih Air Murni' : 'Pure Water Boiling Pt'}
            </text>

            <rect x="578" y="158" width="166" height="58" rx="12" fill="#FFFFFF" fillOpacity="0.1" stroke="#7DD3FC" strokeWidth="1.8" />
            <text x="661" y="180" textAnchor="middle" fill="#7DD3FC" fontSize="12.5" fontWeight="900">❄️ 0°C Freezing</text>
            <text x="661" y="200" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="700">
              {lang === 'id' ? 'Titik Beku & Leleh Es' : 'Freeze / Melt Point'}
            </text>
          </g>
        </svg>

        <div className="mt-3 rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-fun font-bold text-base text-[#1F2933]">
              {stateMeta.emoji} <Bi inline lang={lang} text={stateMeta.title} />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#475569]">
              <Bi inline lang={lang} text={stateMeta.desc} />
            </p>
          </div>
        </div>
      </div>

      {/* Slider & Preset Buttons */}
      <div className="space-y-3">
        <div className="rounded-xl bg-[#FAF5E8] border-2 border-[#1F2933] p-4">
          <label className="block font-fun font-bold text-sm mb-2">
            🔥❄️ <Bi inline lang={lang} text={{ en: `Adjust Chamber Temperature: ${tempC}°C`, id: `Atur Suhu Tabung 3D: ${tempC}°C` }} />
          </label>
          <input
            type="range"
            min={-20}
            max={130}
            step={5}
            value={tempC}
            onChange={(e) => updateTemp(Number(e.target.value))}
            className="w-full accent-[#EE7B24] cursor-pointer"
          />
          <div className="flex justify-between text-xs font-fun font-bold opacity-75 mt-1">
            <span>−20°C (Ice)</span><span>0°C (Freeze/Melt)</span><span>50°C (Warm)</span><span>100°C (Boil!)</span><span>130°C (Steam)</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { t: -15, label: { en: '❄️ Freeze (−15°C)', id: '❄️ Bekukan (−15°C)' } },
            { t: 25, label: { en: '💧 Melt (25°C)', id: '💧 Cairkan (25°C)' } },
            { t: 115, label: { en: '♨️ Boil (115°C)', id: '♨️ Didihkan (115°C)' } },
            { t: 60, label: { en: '🌧️ Condense (60°C)', id: '🌧️ Embunkan (60°C)' } },
          ].map((btn) => (
            <button
              key={btn.t}
              onClick={() => updateTemp(btn.t)}
              className="py-2.5 px-3 min-h-[42px] rounded-xl bg-white hover:bg-[#FFF8D6] font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer"
            >
              {lang === 'id' ? btn.label.id : btn.label.en}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
