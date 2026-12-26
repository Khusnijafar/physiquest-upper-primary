import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';

export const EcosystemLab: React.FC<{
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [subTab, setSubTab] = useState<'foodweb' | 'water'>('foodweb');
  const [snakesLevel, setSnakesLevel] = useState<'balanced' | 'low' | 'high'>('balanced');
  const [sawImbalance, setSawImbalance] = useState(false);
  const [waterStage, setWaterStage] = useState<'evap' | 'cond' | 'precip' | 'infil'>('evap');
  const [visitedWater, setVisitedWater] = useState<string[]>([]);

  const handleSetSnakes = (lvl: 'balanced' | 'low' | 'high') => {
    setSnakesLevel(lvl);
    if (lvl !== 'balanced') setSawImbalance(true);
    onInteract?.();
  };

  const handleSetWaterTab = () => {
    setSubTab('water');
    setVisitedWater((prev) => (prev.includes(waterStage) ? prev : [...prev, waterStage]));
    onInteract?.();
  };

  const handleSetWaterStage = (st: 'evap' | 'cond' | 'precip' | 'infil') => {
    setWaterStage(st);
    setVisitedWater((prev) => (prev.includes(st) ? prev : [...prev, st]));
    onInteract?.();
  };

  const quests = [
    {
      id: 'eco-q1',
      title: { en: 'Observe a Food Web Collapse', id: 'Amati Gangguan Jaring Makanan' },
      hint: { en: 'Click "Remove Snakes!" to see what happens to field rats & rice.', id: 'Klik "Ular Sawah Habis Diburu!" lalu amati populasi tikus & padi.' },
      achieved: subTab === 'foodweb' && snakesLevel === 'low',
    },
    {
      id: 'eco-q2',
      title: { en: 'Restore Rice-Field Harmony!', id: 'Pulihkan Keseimbangan Sawah!' },
      hint: { en: 'After testing an imbalance, switch back to "Balanced Snakes"!', id: 'Setelah menguji ketidakseimbangan, kembalikan ke "Populasi Ular Seimbang"!' },
      achieved: sawImbalance && snakesLevel === 'balanced',
    },
    {
      id: 'eco-q3',
      title: { en: 'Trace All 4 Water Cycle Stages', id: 'Lacak Semua 4 Tahap Siklus Air' },
      hint: { en: `Open Water Cycle tab & tap all 4 stages (${visitedWater.length}/4).`, id: `Buka tab Siklus Air & ketuk ke-4 tahap (${visitedWater.length}/4).` },
      achieved: visitedWater.length >= 4,
    },
  ];

  const foodState = {
    balanced: {
      rice: '🌾🌾🌾🌾🌾 (Healthy!)',
      rats: '🐭🐭 (Controlled)',
      snakes: '🐍🐍 (Balanced)',
      eagles: '🦅 (Thriving!)',
      msg: { en: '✅ HARMONY! Every link in the rice-field food web keeps populations healthy and balanced!', id: '✅ HARMONIS! Setiap rantai makanan sawah menjaga keseimbangan populasi dan hasil panen!' },
      bg: 'bg-[#E5F6DF] border-[#3A7D34]',
    },
    low: {
      rice: '🌾 (Eaten by pests! ⚠️)',
      rats: '🐭🐭🐭🐭🐭🐭 (Rat Explosion!)',
      snakes: '❌ (Over-hunted!)',
      eagles: '🦅 (Hungry!)',
      msg: { en: '⚠️ IMBALANCE! Removing snakes lets field rats explode and destroy farmers’ rice crops!', id: '⚠️ TIDAK SEIMBANG! Hilangnya ular membuat tikus sawah meledak dan merusak panen padi petani!' },
      bg: 'bg-[#FEE2E2] border-[#DC2626]',
    },
    high: {
      rice: '🌾🌾🌾🌾🌾 (Plentiful)',
      rats: '🐭 (Very few left)',
      snakes: '🐍🐍🐍🐍🐍 (Crowded!)',
      eagles: '🦅🦅 (More food)',
      msg: { en: '🔄 SHIFT! Too many snakes quickly shrink the rat population, so snakes must compete for food!', id: '🔄 BERGESER! Ular terlalu banyak membuat tikus menyusut cepat sehingga ular mulai berebut makanan!' },
      bg: 'bg-[#FFF8D6] border-[#E5A910]',
    },
  }[snakesLevel];

  const WATER_STAGES = {
    evap: { emoji: '☀️♨️', title: { en: '1. Evaporation & Transpiration', id: '1. Evaporasi & Transpirasi' }, desc: { en: 'Heat from the Sun warms ocean & river water into invisible rising water vapor (+ plants release vapor through leaves)!', id: 'Panas Matahari menguapkan air laut & sungai menjadi uap air naik ke langit (+ uap dari daun tumbuhan)!' } },
    cond: { emoji: '☁️💧', title: { en: '2. Condensation (Cloud Formation)', id: '2. Kondensasi (Pembentukan Awan)' }, desc: { en: 'High in the cool atmosphere, water vapor chills and condenses into millions of tiny droplets forming clouds!', id: 'Di langit tinggi yang dingin, uap air mengembun menjadi jutaan titik air membentuk gumpalan awan!' } },
    precip: { emoji: '🌧️⛈️', title: { en: '3. Precipitation (Rain!)', id: '3. Presipitasi (Turun Hujan!)' }, desc: { en: 'Cloud droplets combine and grow heavy, falling back to land and sea as refreshing rain!', id: 'Titik air di awan menyatu makin berat lalu jatuh kembali ke darat dan laut sebagai hujan!' } },
    infil: { emoji: '🌳🌊', title: { en: '4. Infiltration & Collection', id: '4. Infiltrasi & Aliran Sungai' }, desc: { en: 'Tree roots help rainwater soak into underground aquifers (Infiltration) while rivers carry water back to the ocean!', id: 'Akar pohon membantu air hujan meresap jadi air tanah (Infiltrasi) dan sungai mengalir kembali ke laut!' } },
  };

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3F6EB] text-[#185631] border border-[#2B7A4B]">
            🐸 <Bi inline lang={lang} text={{ en: 'Ecology & Water Cycle Lab (Grade 5)', id: 'Lab Ekosistem & Siklus Air (Kelas 5)' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Test Food Web Balance & Explore the Water Cycle!', id: 'Uji Keseimbangan Jaring Makanan & Siklus Air!' }} />
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => { setSubTab('foodweb'); onInteract?.(); }}
            className={`px-3.5 py-2 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
              subTab === 'foodweb' ? 'bg-[#3A7D34] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white'
            }`}
          >
            🌾 Food Web Balance
          </button>
          <button
            onClick={handleSetWaterTab}
            className={`px-3.5 py-2 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
              subTab === 'water' ? 'bg-[#224E7A] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white'
            }`}
          >
            🌧️ Water Cycle
          </button>
        </div>
      </div>

      {/* Guided Lab Quests */}
      <LabQuestBanner
        lang={lang}
        quests={quests}
        completedQuests={completedQuests}
        onQuestComplete={onQuestComplete}
      />

      {subTab === 'foodweb' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: 'balanced', label: { en: '⚖️ Balanced Snakes', id: '⚖️ Populasi Ular Seimbang' } },
              { id: 'low', label: { en: '⚠️ Remove Snakes!', id: '⚠️ Ular Sawah Habis Diburu!' } },
              { id: 'high', label: { en: '🐍 Too Many Snakes', id: '🐍 Ular Terlalu Banyak' } },
            ].map((b) => (
              <button
                key={b.id}
                onClick={() => handleSetSnakes(b.id as 'balanced' | 'low' | 'high')}
                className={`py-2.5 px-3 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
                  snakesLevel === b.id ? 'bg-[#F7CB3D] shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF8D6]'
                }`}
              >
                {lang === 'id' ? b.label.id : b.label.en}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-center">
            <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4">
              <div className="text-xs font-fun font-bold text-[#3A7D34]">Producer / Produsen</div>
              <div className="font-bold text-base mt-1">Rice (Padi)</div>
              <div className="text-sm mt-2">{foodState.rice}</div>
            </div>
            <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4">
              <div className="text-xs font-fun font-bold text-[#B84710]">Consumer I (Herbivore)</div>
              <div className="font-bold text-base mt-1">Field Rat (Tikus)</div>
              <div className="text-sm mt-2">{foodState.rats}</div>
            </div>
            <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4">
              <div className="text-xs font-fun font-bold text-[#224E7A]">Consumer II (Carnivore)</div>
              <div className="font-bold text-base mt-1">Snake (Ular)</div>
              <div className="text-sm mt-2">{foodState.snakes}</div>
            </div>
            <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4">
              <div className="text-xs font-fun font-bold text-[#7C2D12]">Apex Predator</div>
              <div className="font-bold text-base mt-1">Eagle (Elang)</div>
              <div className="text-sm mt-2">{foodState.eagles}</div>
            </div>
          </div>

          <div className={`rounded-2xl border-2 p-4 text-sm font-bold ${foodState.bg}`}>
            <Bi lang={lang} text={foodState.msg} idClassName="text-xs italic opacity-90 mt-1" />
          </div>
        </div>
      )}

      {subTab === 'water' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['evap', 'cond', 'precip', 'infil'] as const).map((st) => (
              <button
                key={st}
                onClick={() => handleSetWaterStage(st)}
                className={`p-3 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
                  waterStage === st ? 'bg-[#224E7A] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#E3F1FA]'
                }`}
              >
                {WATER_STAGES[st].emoji} {lang === 'id' ? WATER_STAGES[st].title.id : WATER_STAGES[st].title.en}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#162C46] p-4 text-white">
            <svg viewBox="0 0 700 200" className="w-full h-auto select-none">
              {/* Sun */}
              <circle cx="595" cy="44" r="28" fill="#FACC15" opacity={waterStage === 'evap' ? 1 : 0.65} />
              {/* Mountains & Trees */}
              <polygon points="30,175 140,70 265,175" fill="#C95620" />
              <rect x="0" y="168" width="380" height="32" fill="#3A7D34" />
              <rect x="370" y="165" width="330" height="35" fill="#0284C7" />

              {/* Clouds */}
              <ellipse cx="220" cy="52" rx="75" ry="28" fill={waterStage === 'cond' || waterStage === 'precip' ? '#E0F2FE' : '#94A3B8'} />

              {/* Active Stage Animation */}
              {waterStage === 'evap' && (
                <g stroke="#38BDF8" strokeWidth="4" strokeDasharray="8 6" fill="none">
                  <path d="M470,158 Q455,110 475,70" className="animate-dash-flow" />
                  <path d="M540,158 Q525,110 545,70" className="animate-dash-flow" />
                  <text x="505" y="128" textAnchor="middle" fill="#FDE047" fontSize="14" fontWeight="800" stroke="none">↑ EVAPORATION ↑</text>
                </g>
              )}
              {waterStage === 'cond' && (
                <text x="220" y="56" textAnchor="middle" fill="#1E3A8A" fontSize="14" fontWeight="900">☁️ CONDENSATION!</text>
              )}
              {waterStage === 'precip' && (
                <g stroke="#38BDF8" strokeWidth="4" strokeDasharray="6 8">
                  <line x1="175" y1="82" x2="175" y2="160" className="animate-dash-flow" />
                  <line x1="215" y1="82" x2="215" y2="160" className="animate-dash-flow" />
                  <line x1="255" y1="82" x2="255" y2="160" className="animate-dash-flow" />
                  <text x="220" y="126" textAnchor="middle" fill="#FEF08A" fontSize="14" fontWeight="900" stroke="none">↓ PRECIPITATION (RAIN) ↓</text>
                </g>
              )}
              {waterStage === 'infil' && (
                <g stroke="#7DD3FC" strokeWidth="4" strokeDasharray="6 6" fill="none">
                  <path d="M210,170 L210,195 L420,195" className="animate-dash-flow" />
                  <text x="275" y="188" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="900" stroke="none">🌳 INFILTRATION → GROUNDWATER → SEA</text>
                </g>
              )}
            </svg>
            <p className="text-center text-sm font-semibold mt-2 text-[#FEF3C7]">
              {WATER_STAGES[waterStage].emoji} <Bi inline lang={lang} text={WATER_STAGES[waterStage].desc} />
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
