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
  const [subTab, setSubTab] = useState<'foodweb' | 'water' | 'bio'>('foodweb');
  const [snakesLevel, setSnakesLevel] = useState<'balanced' | 'low' | 'high'>('balanced');
  const [sawImbalance, setSawImbalance] = useState(false);
  const [waterStage, setWaterStage] = useState<'evap' | 'cond' | 'precip' | 'infil'>('evap');
  const [visitedWater, setVisitedWater] = useState<string[]>([]);
  const [pollutionLevel, setPollutionLevel] = useState(2); // 0 = clean, 1..4 = microplastic units per plankton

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
    evap: { emoji: '☀️♨️', title: { en: '1. Evaporation & Transpiration', id: '1. Evaporasi & Transpirasi' }, desc: { en: 'Heat from the Sun warms ocean & river water into invisible rising water vapor (+ rainforest trees release vapor through leaves)!', id: 'Panas Matahari menguapkan air laut & sungai menjadi uap air naik ke langit (+ pohon hutan menguapkan air lewat daun)!' } },
    cond: { emoji: '☁️💧', title: { en: '2. Condensation (Clouds)', id: '2. Kondensasi (Awan)' }, desc: { en: 'High in the cool atmosphere, water vapor chills and condenses into millions of tiny droplets forming clouds!', id: 'Di langit tinggi yang dingin, uap air mengembun menjadi jutaan titik air membentuk gumpalan awan!' } },
    precip: { emoji: '🌧️⛈️', title: { en: '3. Precipitation (Rain!)', id: '3. Presipitasi (Hujan!)' }, desc: { en: 'Cloud droplets combine and grow heavy, falling back to land and sea as refreshing rain!', id: 'Titik air di awan menyatu makin berat lalu jatuh kembali ke darat dan laut sebagai hujan!' } },
    infil: { emoji: '🌳🌊', title: { en: '4. Infiltration & Aquifer', id: '4. Infiltrasi & Air Tanah' }, desc: { en: 'Tree roots & Biopori holes soak rainwater into blue underground aquifers while rivers carry water smoothly back to the ocean!', id: 'Akar pohon & lubang Biopori menyerap hujan menjadi cadangan air tanah sementara sungai mengalir kembali ke laut!' } },
  };

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E3F6EB] text-[#185631] border border-[#2B7A4B]">
            🐸 <Bi inline lang={lang} text={{ en: '3-in-1 Ecology, Water Cycle & Bioaccumulation Studio', id: 'Studio 3-in-1 Ekosistem, Siklus Air & Bioakumulasi' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Test Food Webs, Trace Water & See Bioaccumulation!', id: 'Uji Jaring Makanan, Lacak Siklus Air & Cek Bioakumulasi!' }} />
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { setSubTab('foodweb'); onInteract?.(); }}
            className={`px-3 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
              subTab === 'foodweb' ? 'bg-[#3A7D34] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#E5F6DF]'
            }`}
          >
            🌾 Food Web
          </button>
          <button
            type="button"
            onClick={handleSetWaterTab}
            className={`px-3 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
              subTab === 'water' ? 'bg-[#224E7A] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#E3F1FA]'
            }`}
          >
            🌧️ Water Cycle
          </button>
          <button
            type="button"
            onClick={() => { setSubTab('bio'); onInteract?.(); }}
            className={`px-3 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
              subTab === 'bio' ? 'bg-[#D95B24] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF0DB]'
            }`}
          >
            ☣️ Bioaccumulation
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

      {/* TAB 1: FOOD WEB BALANCE */}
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
                type="button"
                onClick={() => handleSetSnakes(b.id as 'balanced' | 'low' | 'high')}
                className={`py-2.5 px-3 min-h-[42px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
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

      {/* TAB 2: 3D CROSS-SECTION WATER CYCLE */}
      {subTab === 'water' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['evap', 'cond', 'precip', 'infil'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => handleSetWaterStage(st)}
                className={`p-2.5 min-h-[42px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
                  waterStage === st ? 'bg-[#224E7A] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#E3F1FA]'
                }`}
              >
                {WATER_STAGES[st].emoji} {lang === 'id' ? WATER_STAGES[st].title.id : WATER_STAGES[st].title.en}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#0E243D] to-[#1A3757] p-4 text-white">
            <svg viewBox="0 0 700 220" className="w-full h-auto select-none rounded-xl">
              <defs>
                <linearGradient id="ecoSea3d" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#0369A1" />
                </linearGradient>
                <linearGradient id="ecoMtn3d" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#14532D" />
                </linearGradient>
              </defs>

              {/* Glowing Sun */}
              <circle cx="608" cy="46" r="30" fill="#FACC15" opacity={waterStage === 'evap' ? 1 : 0.65} />
              {/* Sculpted Mountain & Forest Trees */}
              <polygon points="24,166 138,62 272,166" fill="url(#ecoMtn3d)" stroke="#052E16" strokeWidth="2" />
              {[198, 226, 254, 290, 322].map((tx) => (
                <g key={tx} transform={`translate(${tx}, 148)`}>
                  <rect x="-3" y="4" width="6" height="14" fill="#78350F" />
                  <circle cx="0" cy="-4" r="13" fill="#22C55E" stroke="#14532D" strokeWidth="1.5" />
                </g>
              ))}

              {/* Cutaway Ground Soil + Underground Aquifer + Ocean */}
              <rect x="0" y="164" width="380" height="22" fill="#3A7D34" />
              <rect x="0" y="186" width="380" height="34" fill="#78350F" />
              <rect x="18" y="196" width="362" height="14" rx="7" fill="#0284C7" opacity={waterStage === 'infil' ? 0.95 : 0.45} />
              <rect x="378" y="164" width="322" height="56" fill="url(#ecoSea3d)" />

              {/* Clouds */}
              <g>
                <ellipse cx="220" cy="48" rx="78" ry="26" fill={waterStage === 'cond' || waterStage === 'precip' ? '#E0F2FE' : '#94A3B8'} />
                <ellipse cx="176" cy="52" rx="36" ry="18" fill={waterStage === 'cond' || waterStage === 'precip' ? '#FFFFFF' : '#CBD5E1'} />
                <ellipse cx="268" cy="54" rx="34" ry="17" fill={waterStage === 'cond' || waterStage === 'precip' ? '#FFFFFF' : '#CBD5E1'} />
              </g>

              {/* Stage-specific Crisp Animated Arrows */}
              {waterStage === 'evap' && (
                <g stroke="#38BDF8" strokeWidth="4" strokeDasharray="8 6" fill="none">
                  <path d="M475,156 Q460,108 480,68" className="animate-dash-flow" />
                  <path d="M545,156 Q530,108 550,68" className="animate-dash-flow" />
                  <rect x="415" y="102" width="184" height="28" rx="14" fill="#0F172A" stroke="#FACC15" strokeWidth="2" />
                  <text x="507" y="121" textAnchor="middle" fill="#FDE047" fontSize="13" fontWeight="900" stroke="none">↑ EVAPORATION ↑</text>
                </g>
              )}
              {waterStage === 'cond' && (
                <text x="220" y="54" textAnchor="middle" fill="#1E3A8A" fontSize="14.5" fontWeight="900">☁️ CONDENSATION!</text>
              )}
              {waterStage === 'precip' && (
                <g stroke="#7DD3FC" strokeWidth="4" strokeDasharray="6 8">
                  <line x1="175" y1="78" x2="175" y2="154" className="animate-dash-flow" />
                  <line x1="215" y1="78" x2="215" y2="154" className="animate-dash-flow" />
                  <line x1="255" y1="78" x2="255" y2="154" className="animate-dash-flow" />
                  <rect x="115" y="106" width="212" height="28" rx="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                  <text x="221" y="125" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="900" stroke="none">↓ PRECIPITATION (RAIN) ↓</text>
                </g>
              )}
              {waterStage === 'infil' && (
                <g stroke="#7DD3FC" strokeWidth="4" strokeDasharray="6 6" fill="none">
                  <path d="M210,164 L210,203 L425,203" className="animate-dash-flow" />
                  <rect x="128" y="130" width="320" height="28" rx="14" fill="#0F172A" stroke="#4ADE80" strokeWidth="2" />
                  <text x="288" y="149" textAnchor="middle" fill="#BBF7D0" fontSize="12.5" fontWeight="900" stroke="none">🌳 INFILTRATION → AQUIFER → SEA</text>
                </g>
              )}
            </svg>
            <p className="text-center text-sm font-semibold mt-2 text-[#FEF3C7]">
              {WATER_STAGES[waterStage].emoji} <Bi inline lang={lang} text={WATER_STAGES[waterStage].desc} />
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: CAMBRIDGE 6Be.02 BIOACCUMULATION SIMULATOR */}
      {subTab === 'bio' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-[#FFF0DB] border-2 border-[#1F2933] p-4 space-y-2">
            <label className="block font-fun font-bold text-sm text-[#9A3412]">
              ☣️ <Bi inline lang={lang} text={{
                en: `Ocean Microplastic / Pesticide Level per Plankton: ${pollutionLevel} unit${pollutionLevel === 1 ? '' : 's'}`,
                id: `Kadar Mikroplastik / Pestisida per Plankton: ${pollutionLevel} butir`,
              }} />
            </label>
            <input
              type="range"
              min={0}
              max={4}
              step={1}
              value={pollutionLevel}
              onChange={(e) => { setPollutionLevel(Number(e.target.value)); onInteract?.(); }}
              className="w-full accent-[#DC2626] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-center">
            {[
              { emoji: '🦠', name: '1. Plankton', mult: 1, note: { en: 'Absorbs tiny specks', id: 'Menyerap dari air' } },
              { emoji: '🐟', name: '2. Sardine (×5)', mult: 5, note: { en: 'Eats 5 plankton', id: 'Makan 5 plankton' } },
              { emoji: '🐠', name: '3. Tuna (×25)', mult: 25, note: { en: 'Eats 5 sardines', id: 'Makan 5 sarden' } },
              { emoji: '🦅', name: '4. Sea Eagle (×125!)', mult: 125, note: { en: 'Apex Predator!', id: 'Predator Puncak!' } },
            ].map((tier) => {
              const dose = pollutionLevel * tier.mult;
              const danger = dose >= 100 ? 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]' : dose > 0 ? 'bg-[#FFF8D6] border-[#E5A910] text-[#92400E]' : 'bg-[#E5F6DF] border-[#3A7D34] text-[#1D5A20]';
              return (
                <div key={tier.name} className={`rounded-2xl border-2 p-4 space-y-1.5 ${danger}`}>
                  <div className="text-3xl">{tier.emoji}</div>
                  <div className="font-fun font-bold text-xs sm:text-sm">{tier.name}</div>
                  <div className="text-xl font-fun font-extrabold">{dose} {dose === 0 ? '✅' : '☣️'}</div>
                  <div className="text-[11px] font-semibold opacity-90">{lang === 'id' ? tier.note.id : tier.note.en}</div>
                </div>
              );
            })}
          </div>

          <div className={`rounded-2xl border-2 p-3.5 text-xs sm:text-sm font-bold ${
            pollutionLevel === 0 ? 'bg-[#E5F6DF] border-[#3A7D34] text-[#1D5A20]' : 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]'
          }`}>
            {pollutionLevel === 0 ? (
              <Bi inline lang={lang} text={{ en: '🌊 CLEAN OCEAN! Zero toxic microplastics means every creature from Plankton to Sea Eagle stays healthy!', id: '🌊 LAUT BERSIH! Tanpa mikroplastik dan racun, seluruh rantai makanan dari Plankton hingga Elang Laut sehat!' }} />
            ) : (
              <Bi inline lang={lang} text={{
                en: `⚠️ BIOACCUMULATION! Just ${pollutionLevel} speck(s) per plankton multiplies to ${pollutionLevel * 125} units inside the Apex Sea Eagle — protect rivers from plastic & pesticides!`,
                id: `⚠️ BIOAKUMULASI! Hanya ${pollutionLevel} butir di plankton berlipat menjadi ${pollutionLevel * 125} butir di tubuh Elang Laut — cegah sampah plastik masuk sungai!`,
              }} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
