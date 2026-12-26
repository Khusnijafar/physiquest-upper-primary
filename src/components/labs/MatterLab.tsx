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
      title: { en: 'SOLID — Frozen Ice Crystal', id: 'ZAT PADAT — Es Batu Beku' },
      desc: { en: 'Particles are locked tightly in neat rows and only vibrate in place → Fixed shape & fixed volume!', id: 'Partikel tersusun sangat rapat dan hanya bergetar di tempat → Bentuk & volume tetap!' },
      bg: '#1E3A5F',
      dotColor: '#7DD3FC',
    },
    liquid: {
      emoji: '💧',
      title: { en: 'LIQUID — Flowing Water', id: 'ZAT CAIR — Air Mengalir' },
      desc: { en: 'Particles stay close yet slide freely past each other → Takes the shape of its beaker!', id: 'Partikel agak renggang dan saling meluncur bebas → Mengikuti bentuk wadah gelas!' },
      bg: '#164E63',
      dotColor: '#38BDF8',
    },
    gas: {
      emoji: '♨️',
      title: { en: 'GAS — Fast Water Vapor (Steam)', id: 'GAS — Uap Air Bergerak Cepat' },
      desc: { en: 'Particles absorb lots of heat and zoom far apart in all directions → Fills the entire chamber!', id: 'Partikel menyerap banyak panas dan melesat berjauhan ke segala arah → Mengisi seluruh ruang!' },
      bg: '#3B234A',
      dotColor: '#FDE047',
    },
  }[state];

  // Deterministic particle coordinates per state
  const particles = Array.from({ length: 24 }).map((_, i) => {
    if (state === 'solid') {
      const col = i % 6;
      const row = Math.floor(i / 6);
      return { x: 245 + col * 36, y: 112 + row * 28 };
    }
    if (state === 'liquid') {
      const col = i % 8;
      const row = Math.floor(i / 8);
      return { x: 175 + col * 50 + (row % 2) * 16, y: 145 + row * 26 };
    }
    // gas spread across full chamber
    const gx = 155 + ((i * 73) % 390);
    const gy = 38 + ((i * 47) % 160);
    return { x: gx, y: gy };
  });

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3F1FA] text-[#1D476E] border border-[#2B6CB0]">
            🧊 <Bi inline lang={lang} text={{ en: 'Cambridge Particle Heating & Cooling Chamber', id: 'Ruang Simulasi Partikel & Perubahan Wujud Zat' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Heat or Cool Water (H₂O) & Watch Its Particles!', id: 'Panaskan atau Dinginkan Air & Amati Gerak Partikelnya!' }} />
          </h3>
        </div>
        <div className="px-4 py-2 rounded-xl bg-[#FFF0DB] border-2 border-[#1F2933] font-fun font-bold text-lg text-[#B84710]">
          🌡️ {tempC}°C
        </div>
      </div>

      {/* Guided Lab Quests */}
      <LabQuestBanner
        lang={lang}
        quests={quests}
        completedQuests={completedQuests}
        onQuestComplete={onQuestComplete}
      />

      {/* Chamber SVG */}
      <div className="rounded-2xl border-2 border-[#1F2933] p-4" style={{ backgroundColor: stateMeta.bg }}>
        <svg viewBox="0 0 700 230" className="w-full h-auto select-none">
          {/* Glass Beaker Outline */}
          <rect x="135" y="20" width="430" height="196" rx="16" fill="#FFFFFF" fillOpacity="0.08" stroke="#E2E8F0" strokeWidth="3.5" />

          {/* Liquid backdrop fill */}
          {state === 'liquid' && (
            <rect x="140" y="128" width="420" height="84" rx="10" fill="#0284C7" opacity="0.32" />
          )}

          {/* Solid ice cube outline */}
          {state === 'solid' && (
            <rect x="225" y="92" width="225" height="118" rx="12" fill="#BAE6FD" opacity="0.28" stroke="#7DD3FC" strokeWidth="2.5" />
          )}

          {/* Particles */}
          {particles.map((p, idx) => (
            <circle
              key={idx}
              cx={p.x}
              cy={p.y}
              r={state === 'gas' ? 9 : 11}
              fill={stateMeta.dotColor}
              stroke="#1F2933"
              strokeWidth="2"
              style={{
                transition: 'cx 0.6s ease, cy 0.6s ease',
              }}
              className={state === 'gas' ? 'animate-bounce' : state === 'liquid' ? 'animate-pulse' : ''}
            />
          ))}

          {/* Thermometer on left */}
          <rect x="44" y="28" width="24" height="156" rx="12" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect
            x="49"
            y={175 - Math.max(8, ((tempC + 20) / 150) * 140)}
            width="14"
            height={Math.max(8, ((tempC + 20) / 150) * 140)}
            rx="6"
            fill={tempC <= 0 ? '#38BDF8' : tempC < 100 ? '#FACC15' : '#EF4444'}
          />
          <circle cx="56" cy="190" r="18" fill={tempC <= 0 ? '#38BDF8' : tempC < 100 ? '#FACC15' : '#EF4444'} stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="56" y="195" textAnchor="middle" fill="#1F2933" fontSize="10" fontWeight="900">{tempC}°</text>

          {/* Phase threshold callouts right */}
          <text x="588" y="55" fill="#FDE047" fontSize="12" fontWeight="800">100°C Boiling</text>
          <text x="588" y="72" fill="#FDE047" fontSize="11">(Titik Didih)</text>
          <text x="588" y="170" fill="#7DD3FC" fontSize="12" fontWeight="800">0°C Freezing</text>
          <text x="588" y="187" fill="#7DD3FC" fontSize="11">(Titik Beku)</text>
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
            🔥❄️ <Bi inline lang={lang} text={{ en: `Adjust Temperature: ${tempC}°C`, id: `Atur Suhu Ruang: ${tempC}°C` }} />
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
              className="py-2 px-3 rounded-xl bg-white hover:bg-[#FFF8D6] font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer"
            >
              {lang === 'id' ? btn.label.id : btn.label.en}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
