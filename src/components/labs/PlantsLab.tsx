import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';

export const PlantsLab: React.FC<{
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [sunlight, setSunlight] = useState(80);
  const [water, setWater] = useState(75);
  const [co2, setCo2] = useState(70);
  const [selectedPart, setSelectedPart] = useState<'flower' | 'leaf' | 'stem' | 'root'>('leaf');
  const [inspectedParts, setInspectedParts] = useState<string[]>(['leaf']);

  const inspectOrgan = (part: 'flower' | 'leaf' | 'stem' | 'root') => {
    setSelectedPart(part);
    setInspectedParts((prev) => (prev.includes(part) ? prev : [...prev, part]));
    onInteract?.();
  };

  // Photosynthesis rate limited by lowest ingredient (Liebig's law — great Cambridge concept!)
  const photoRate = Math.round(Math.min(sunlight, water, co2) * 0.7 + ((sunlight + water + co2) / 3) * 0.3);
  const isHealthy = sunlight >= 30 && water >= 30 && co2 >= 25;
  const leafColor = !isHealthy ? '#D6B84C' : photoRate >= 70 ? '#2E8B3C' : '#6AA84F';
  const bubbleCount = Math.max(0, Math.round((photoRate / 100) * 10));

  const quests = [
    {
      id: 'plants-q1',
      title: { en: 'Super-Charge Photosynthesis (≥ 90%)', id: 'Maksimalkan Fotosintesis (≥ 90%)' },
      hint: { en: 'Raise Sunlight, Water & CO₂ high together!', id: 'Naikkan Cahaya, Air & CO₂ bersamaan!' },
      achieved: photoRate >= 90,
    },
    {
      id: 'plants-q2',
      title: { en: 'Test a Limiting Factor (Starve Plant)', id: 'Uji Faktor Pembatas (Kekurangan Bahan)' },
      hint: { en: 'Drop Sunlight or Water below 20% & observe the leaves.', id: 'Turunkan Cahaya atau Air di bawah 20% lalu amati daun.' },
      achieved: sunlight < 20 || water < 20,
    },
    {
      id: 'plants-q3',
      title: { en: 'Inspect All 4 Plant Organs', id: 'Periksa Semua 4 Organ Tumbuhan' },
      hint: { en: `Tap Root, Stem, Leaf & Flower on the diagram (${inspectedParts.length}/4).`, id: `Ketuk Akar, Batang, Daun & Bunga di gambar (${inspectedParts.length}/4).` },
      achieved: inspectedParts.length >= 4,
    },
  ];

  const ORGAN_INFO = {
    flower: { emoji: '🌻', en: 'Flower: Attracts bees with bright petals & nectar for pollination to produce seeds!', id: 'Bunga: Menarik lebah dengan mahkota cerah & nektar untuk penyerbukan menghasilkan biji!' },
    leaf: { emoji: '🍃', en: 'Leaf: Green chlorophyll traps sunlight to turn water + CO₂ into glucose food & O₂!', id: 'Daun: Klorofil hijau menangkap cahaya matahari mengubah air + CO₂ menjadi makanan & O₂!' },
    stem: { emoji: '🎋', en: 'Stem: Transports water upward from roots and food downward to every plant organ!', id: 'Batang: Mengangkut air ke atas dari akar dan menyalurkan hasil fotosintesis ke seluruh tubuh!' },
    root: { emoji: '🌱', en: 'Roots: Anchor the plant firmly in soil and drink water & dissolved minerals!', id: 'Akar: Menopang tumbuhan kokoh di tanah serta menyerap air & zat hara mineral!' },
  };

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]">
            🌻 <Bi inline lang={lang} text={{ en: 'Interactive Photosynthesis & Plant Lab (Grade 4)', id: 'Lab Fotosintesis & Organ Tumbuhan (Kelas 4)' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Adjust Sunlight, Water & CO₂ — Watch Oxygen Bubbles!', id: 'Atur Matahari, Air & CO₂ — Amati Gelembung Oksigen!' }} />
          </h3>
        </div>
        <div className="px-4 py-2 rounded-xl bg-[#FFF8D6] border-2 border-[#1F2933] font-fun font-bold text-sm">
          ⚡ Photosynthesis: <span className={photoRate >= 65 ? 'text-[#2B6E2A]' : 'text-[#B84710]'}>{photoRate}%</span>
        </div>
      </div>

      {/* Guided Lab Quests */}
      <LabQuestBanner
        lang={lang}
        quests={quests}
        completedQuests={completedQuests}
        onQuestComplete={onQuestComplete}
      />

      {/* Animated Plant Stage */}
      <div className="rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#D7EEF7] via-[#F2F8EC] to-[#8C5A34] p-4">
        <svg viewBox="0 0 700 250" className="w-full h-auto select-none">
          {/* Sky & Sun */}
          <circle cx="600" cy="48" r={22 + sunlight * 0.16} fill="#FACC15" opacity={0.35 + sunlight * 0.0065} />
          <circle cx="600" cy="48" r="22" fill="#F59E0B" stroke="#1F2933" strokeWidth="2" />
          {sunlight > 25 && (
            <line x1="576" y1="62" x2="395" y2="128" stroke="#FACC15" strokeWidth="5" strokeDasharray="8 8" className="animate-dash-flow" />
          )}

          {/* Soil band */}
          <rect x="0" y="185" width="700" height="65" fill="#7C4A27" />
          <rect x="0" y="180" width="700" height="10" fill="#5D9E3E" />

          {/* Underground water droplets */}
          {water > 20 && [280, 315, 385, 420].map((wx, i) => (
            <circle key={i} cx={wx} cy={210 + (i % 2) * 18} r={4 + water * 0.04} fill="#38BDF8" opacity="0.85" />
          ))}

          {/* Roots (clickable) */}
          <g onClick={() => inspectOrgan('root')} className="cursor-pointer">
            <path d="M350,185 Q335,212 300,232 M350,185 Q346,216 335,240 M350,185 Q365,215 398,234 M350,185 Q358,218 368,242" fill="none" stroke="#E7C99B" strokeWidth="5" strokeLinecap="round" />
            <text x="195" y="236" fill="#FEF3C7" fontSize="12" fontWeight="800">🌱 Roots (Tap)</text>
          </g>

          {/* Stem (clickable) */}
          <g onClick={() => inspectOrgan('stem')} className="cursor-pointer">
            <rect x="342" y={182 - (55 + photoRate * 0.55)} width="16" height={58 + photoRate * 0.55} rx="6" fill="#4B8F38" stroke="#1F2933" strokeWidth="2" />
            <text x="372" y="168" fill="#1F2933" fontSize="12" fontWeight="800">🎋 Stem</text>
          </g>

          {/* Leaves (clickable) */}
          <g onClick={() => inspectOrgan('leaf')} className="cursor-pointer">
            <ellipse cx="305" cy="132" rx="44" ry="18" fill={leafColor} stroke="#1F2933" strokeWidth="2.5" transform="rotate(-18 305 132)" />
            <ellipse cx="395" cy="128" rx="44" ry="18" fill={leafColor} stroke="#1F2933" strokeWidth="2.5" transform="rotate(18 395 128)" />
            <text x="180" y="138" fill="#1D5A20" fontSize="12" fontWeight="800">🍃 Leaf Kitchen</text>
          </g>

          {/* Flower (clickable) */}
          <g transform={`translate(350, ${120 - photoRate * 0.5})`} onClick={() => inspectOrgan('flower')} className="cursor-pointer">
            {Array.from({ length: 10 }).map((_, i) => (
              <ellipse key={i} cx="0" cy="-24" rx="7" ry="15" fill={isHealthy ? '#F7CB3D' : '#CBD5E1'} stroke="#1F2933" strokeWidth="1.5" transform={`rotate(${i * 36})`} />
            ))}
            <circle r="15" fill="#78350F" stroke="#1F2933" strokeWidth="2" />
          </g>

          {/* Oxygen Bubbles rising */}
          {Array.from({ length: bubbleCount }).map((_, i) => (
            <g key={i} transform={`translate(${435 + (i % 4) * 34}, ${135 - Math.floor(i / 2) * 26})`}>
              <circle r="11" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" opacity="0.9" />
              <text x="0" y="4" textAnchor="middle" fill="#0369A1" fontSize="9" fontWeight="900">O₂</text>
            </g>
          ))}

          {/* Formula Banner */}
          <rect x="16" y="14" width="320" height="34" rx="10" fill="#FFFDF7" stroke="#1F2933" strokeWidth="2" />
          <text x="176" y="36" textAnchor="middle" fill="#1F2933" fontSize="12" fontWeight="800">
            ☀️ Light + 💧 Water + 🌬️ CO₂ → 🍬 Food + 🫧 O₂
          </text>
        </svg>

        <div className="mt-2 rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] px-4 py-2.5 text-xs sm:text-sm font-bold flex flex-wrap items-center justify-between gap-2">
          <span>
            {ORGAN_INFO[selectedPart].emoji} {lang === 'id' ? ORGAN_INFO[selectedPart].id : ORGAN_INFO[selectedPart].en}
          </span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20]">
            {isHealthy ? (lang === 'id' ? '🌿 Tumbuhan Sehat!' : '🌿 Healthy & Growing!') : (lang === 'id' ? '⚠️ Kekurangan bahan — tambah Cahaya/Air/CO₂!' : '⚠️ Starving — add more Light/Water/CO₂!')}
          </span>
        </div>
      </div>

      {/* 3 Input Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-[#FFF8D6] border-2 border-[#1F2933] p-4">
          <label className="block font-fun font-bold text-sm mb-2">☀️ Sunlight / Cahaya: {sunlight}%</label>
          <input type="range" min={0} max={100} value={sunlight} onChange={(e) => { setSunlight(Number(e.target.value)); onInteract?.(); }} className="w-full accent-[#E59819] cursor-pointer" />
        </div>
        <div className="rounded-xl bg-[#E3F1FA] border-2 border-[#1F2933] p-4">
          <label className="block font-fun font-bold text-sm mb-2">💧 Water / Air Tanah: {water}%</label>
          <input type="range" min={0} max={100} value={water} onChange={(e) => { setWater(Number(e.target.value)); onInteract?.(); }} className="w-full accent-[#224E7A] cursor-pointer" />
        </div>
        <div className="rounded-xl bg-[#E5F6DF] border-2 border-[#1F2933] p-4">
          <label className="block font-fun font-bold text-sm mb-2">🌬️ Carbon Dioxide (CO₂): {co2}%</label>
          <input type="range" min={0} max={100} value={co2} onChange={(e) => { setCo2(Number(e.target.value)); onInteract?.(); }} className="w-full accent-[#3A7D34] cursor-pointer" />
        </div>
      </div>
    </div>
  );
};
