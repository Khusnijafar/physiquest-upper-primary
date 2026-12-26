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
      hint: { en: `Tap Root, Stem, Leaf & Flower on the 3D diagram (${inspectedParts.length}/4).`, id: `Ketuk Akar, Batang, Daun & Bunga di diagram 3D (${inspectedParts.length}/4).` },
      achieved: inspectedParts.length >= 4,
    },
  ];

  const ORGAN_INFO = {
    flower: {
      emoji: '🌻',
      en: 'Flower: Bright golden petals attract honeybees for pollination so fertilized ovules grow into new sunflower seeds!',
      id: 'Bunga: Mahkota kuning cerah memikat lebah untuk penyerbukan agar bakal biji tumbuh menjadi biji bunga matahari baru!',
    },
    leaf: {
      emoji: '🍃',
      en: 'Leaf Kitchen: Green chlorophyll traps sunlight & stomata inhale CO₂ to cook glucose food + release fresh O₂!',
      id: 'Dapur Daun: Klorofil hijau menangkap sinar matahari & stomata menghirup CO₂ untuk memasak makanan + melepas O₂ segar!',
    },
    stem: {
      emoji: '🎋',
      en: '3D Cutaway Stem: Blue Xylem tubes pump water UP from roots, while amber Phloem delivers glucose food everywhere!',
      id: 'Batang 3D Cutaway: Pembuluh Xilem biru memompa air NAIK dari akar, sementara Floem kuning menyalurkan makanan ke seluruh tubuh!',
    },
    root: {
      emoji: '🌱',
      en: 'Roots & Soil Strata: Deep roots and fine root hairs anchor the plant tightly and absorb water + dissolved minerals!',
      id: 'Akar & Lapisan Tanah: Akar kokoh dan rambut akar menopang tumbuhan serta menyerap air & zat hara dari tanah!',
    },
  };

  // Dynamic leaf & petal gradient palette reacting to plant health!
  const leafLight = !isHealthy ? '#FDE68A' : photoRate >= 70 ? '#86EFAC' : '#A3E635';
  const leafMid = !isHealthy ? '#CA8A04' : photoRate >= 70 ? '#2E8B3C' : '#65A30D';
  const leafDark = !isHealthy ? '#854D0E' : photoRate >= 70 ? '#14532D' : '#3F6212';
  const stemHeight = 76 + photoRate * 0.42;
  const flowerY = 238 - stemHeight;

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]">
            🌻 <Bi inline lang={lang} text={{ en: '3D Cutaway Photosynthesis & Plant Lab (Grade 4)', id: 'Lab 3D Cutaway Fotosintesis & Organ Tumbuhan (Kelas 4)' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Adjust Sunlight, Water & CO₂ — Watch Live 3D Cutaway Processes!', id: 'Atur Matahari, Air & CO₂ — Amati Proses 3D Cutaway Secara Langsung!' }} />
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

      {/* Volumetric 3D Cutaway Animated Plant & Soil Diorama Stage */}
      <div className="rounded-2xl border-2 border-[#1F2933] overflow-hidden bg-[#D7EEF7] p-2 sm:p-3">
        <svg viewBox="0 0 800 370" className="w-full h-auto rounded-xl select-none">
          <defs>
            {/* Atmospheric Sky Gradient */}
            <linearGradient id="labSky3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={sunlight < 25 ? '#94A3B8' : '#BAE6FD'} />
              <stop offset="55%" stopColor={sunlight < 25 ? '#CBD5E1' : '#E0F2FE'} />
              <stop offset="100%" stopColor="#FEF9E7" />
            </linearGradient>
            {/* Glowing Volumetric Sun */}
            <radialGradient id="labSunCore" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
            <radialGradient id="labSunHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#FACC15" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="labRayBeam" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#FEF08A" stopOpacity="0.02" />
            </linearGradient>
            {/* 3D Layered Soil Block Cutaway */}
            <linearGradient id="soilTop3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5C3A21" />
              <stop offset="100%" stopColor="#3E2514" />
            </linearGradient>
            <linearGradient id="soilSub3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9A6332" />
              <stop offset="100%" stopColor="#6B4220" />
            </linearGradient>
            <linearGradient id="grassRim3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#84CC16" />
              <stop offset="100%" stopColor="#3F7D20" />
            </linearGradient>
            {/* 3D Leaf & Stem Shading */}
            <linearGradient id="labStem3d" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1E5625" />
              <stop offset="40%" stopColor="#56B044" />
              <stop offset="75%" stopColor="#2F7A33" />
              <stop offset="100%" stopColor="#143D1B" />
            </linearGradient>
            <linearGradient id="labLeaf3d" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={leafLight} />
              <stop offset="45%" stopColor={leafMid} />
              <stop offset="100%" stopColor={leafDark} />
            </linearGradient>
            <linearGradient id="petalFront3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="petalBack3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <radialGradient id="flowerDisk3d" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="55%" stopColor="#5C280B" />
              <stop offset="100%" stopColor="#2D1204" />
            </radialGradient>
            <radialGradient id="labBubble3d" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#0284C7" />
            </radialGradient>
            <radialGradient id="labWaterDrop3d" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>
            <filter id="plant3dShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#1F2933" floodOpacity="0.24" />
            </filter>
          </defs>

          {/* Sky Backdrop & Soft Clouds */}
          <rect x="0" y="0" width="800" height="255" fill="url(#labSky3d)" />
          <g fill="#FFFFFF" opacity="0.72">
            <ellipse cx="145" cy="94" rx="46" ry="16" />
            <ellipse cx="176" cy="88" rx="34" ry="15" />
            <ellipse cx="530" cy="60" rx="42" ry="13" />
          </g>

          {/* Volumetric Sun + Live Sunlight Rays */}
          <g opacity={0.25 + (sunlight / 100) * 0.75}>
            <circle cx="712" cy="64" r={38 + sunlight * 0.42} fill="url(#labSunHalo)" />
            {sunlight > 20 && (
              <polygon
                points={`682,84 726,102 488,215 390,175`}
                fill="url(#labRayBeam)"
                opacity={sunlight / 100}
              />
            )}
            <circle cx="712" cy="64" r="30" fill="url(#labSunCore)" stroke="#FEF08A" strokeWidth="2.5" />
          </g>

          {/* 3D Perspective Cutaway Soil Diorama Block */}
          <g>
            {/* Top Grass Perspective Shelf */}
            <polygon points="36,246 764,246 792,262 8,262" fill="url(#grassRim3d)" stroke="#1E4620" strokeWidth="2" />
            {/* Humus Topsoil Cutaway Band */}
            <rect x="8" y="262" width="784" height="44" fill="url(#soilTop3d)" />
            {/* Wavy Ochre Subsoil Strata */}
            <path d="M8,300 Q150,290 290,304 T580,296 T792,304 L792,366 L8,366 Z" fill="url(#soilSub3d)" />
            {/* Realistic Soil Pebbles & Granules */}
            {[
              [82, 286, 9, 6], [168, 332, 11, 7], [250, 294, 7, 5],
              [548, 326, 12, 7], [635, 290, 9, 6], [718, 340, 10, 6],
              [316, 348, 8, 5], [472, 342, 9, 6],
            ].map(([px, py, rx, ry], i) => (
              <ellipse key={i} cx={px} cy={py} rx={rx} ry={ry} fill="#B89B7A" stroke="#3E2514" strokeWidth="1.2" opacity="0.82" />
            ))}
            {/* Lush 3D Grass Tufts along Top Edge */}
            {Array.from({ length: 24 }).map((_, i) => {
              const gx = 32 + i * 32;
              return (
                <path
                  key={i}
                  d={`M${gx},256 Q${gx - 6},240 ${gx - 10},236 M${gx + 4},256 Q${gx + 6},238 ${gx + 11},234`}
                  fill="none"
                  stroke={i % 2 === 0 ? '#4D9E2A' : '#65A30D'}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              );
            })}
            {/* Groundwater Moisture Tint & Live Animated Water Droplets */}
            {water > 15 && (
              <g opacity={Math.min(1, water / 80)}>
                <rect x="8" y="314" width="784" height="52" fill="#0284C7" opacity={water * 0.0028} />
                {[
                  [288, 318], [322, 342], [358, 328], [442, 322], [478, 344], [516, 316],
                ].map(([wx, wy], i) => (
                  <g key={i} className="animate-pulse">
                    <circle cx={wx} cy={wy} r={5.5 + water * 0.03} fill="url(#labWaterDrop3d)" />
                  </g>
                ))}
              </g>
            )}
          </g>

          {/* 3D Organic Branching Taproot & Lateral Root Hairs (Clickable!) */}
          <g onClick={() => inspectOrgan('root')} className="cursor-pointer">
            {/* Main Central Taproot */}
            <path d="M400,256 Q397,298 395,356" fill="none" stroke="#E8C38C" strokeWidth="11" strokeLinecap="round" />
            <path d="M400,256 Q397,298 395,356" fill="none" stroke="#B68246" strokeWidth="4" strokeLinecap="round" />
            {/* Left & Right Branching Roots */}
            <path d="M398,274 Q360,284 316,306 M360,287 Q342,312 328,334 M397,296 Q366,318 340,348" fill="none" stroke="#DFB479" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M402,276 Q442,288 486,312 M442,292 Q458,316 474,340 M400,302 Q430,322 458,350" fill="none" stroke="#DFB479" strokeWidth="4.5" strokeLinecap="round" />
            {/* Animated Blue Water Absorption Flow up Roots */}
            {water > 20 && (
              <path d="M342,316 Q378,292 398,266 M456,318 Q422,294 402,266" fill="none" stroke="#7DD3FC" strokeWidth="3" strokeDasharray="6 6" className="animate-dash-flow" />
            )}
          </g>

          {/* 3D Cylindrical Cutaway Stem (Clickable!) */}
          <g onClick={() => inspectOrgan('stem')} className="cursor-pointer" filter="url(#plant3dShadow)">
            <rect x="387" y={flowerY} width="26" height={260 - flowerY} rx="12" fill="url(#labStem3d)" stroke="#143D1B" strokeWidth="2.2" />
            {/* Translucent Cutaway Window right inside the stem! */}
            <rect x="392" y={Math.max(flowerY + 34, 178)} width="16" height="58" rx="7" fill="#132D19" stroke="#BEF264" strokeWidth="1.5" />
            {/* Blue Xylem flow UP (left side of window) */}
            <line
              x1="397"
              y1={Math.max(flowerY + 34, 178) + 52}
              x2="397"
              y2={Math.max(flowerY + 34, 178) + 6}
              stroke="#38BDF8"
              strokeWidth="3.5"
              strokeDasharray="6 5"
              className={water > 15 ? 'animate-dash-flow' : ''}
            />
            {/* Amber Phloem flow DOWN (right side of window) */}
            <line
              x1="403"
              y1={Math.max(flowerY + 34, 178) + 6}
              x2="403"
              y2={Math.max(flowerY + 34, 178) + 52}
              stroke="#FACC15"
              strokeWidth="3.5"
              strokeDasharray="6 5"
              className={photoRate > 25 ? 'animate-dash-flow' : ''}
            />
          </g>

          {/* Organic 3D-Shaded Veined Sunflower Leaves (Clickable!) */}
          <g onClick={() => inspectOrgan('leaf')} className="cursor-pointer" filter="url(#plant3dShadow)">
            {/* Left Lush Leaf */}
            <path
              d={`M390,${flowerY + 62} C352,${flowerY + 26} 274,${flowerY + 34} 248,${flowerY + 72} C278,${flowerY + 104} 348,${flowerY + 102} 390,${flowerY + 72} Z`}
              fill="url(#labLeaf3d)"
              stroke="#14532D"
              strokeWidth="2.5"
            />
            <path d={`M388,${flowerY + 67} Q322,${flowerY + 64} 258,${flowerY + 72}`} fill="none" stroke="#ECFCCB" strokeWidth="2.6" strokeLinecap="round" />
            <path d={`M348,${flowerY + 66} L328,${flowerY + 49} M316,${flowerY + 67} L294,${flowerY + 54} M344,${flowerY + 68} L326,${flowerY + 86}`} fill="none" stroke="#DCFCE7" strokeWidth="1.6" strokeLinecap="round" />

            {/* Right Lush Leaf */}
            <path
              d={`M410,${flowerY + 58} C448,${flowerY + 22} 526,${flowerY + 30} 552,${flowerY + 68} C522,${flowerY + 100} 452,${flowerY + 98} 410,${flowerY + 68} Z`}
              fill="url(#labLeaf3d)"
              stroke="#14532D"
              strokeWidth="2.5"
            />
            <path d={`M412,${flowerY + 63} Q478,${flowerY + 60} 542,${flowerY + 68}`} fill="none" stroke="#ECFCCB" strokeWidth="2.6" strokeLinecap="round" />
            <path d={`M452,${flowerY + 62} L472,${flowerY + 45} M484,${flowerY + 63} L506,${flowerY + 50} M456,${flowerY + 64} L474,${flowerY + 82}`} fill="none" stroke="#DCFCE7" strokeWidth="1.6" strokeLinecap="round" />

            {/* Live CO₂ intake wisps entering leaf */}
            {co2 > 20 && (
              <g opacity={co2 / 100}>
                <path d={`M196,${flowerY + 86} Q224,${flowerY + 78} 252,${flowerY + 78}`} fill="none" stroke="#475569" strokeWidth="2.8" strokeDasharray="5 5" className="animate-dash-flow" />
                <text x="192" y={flowerY + 90} textAnchor="end" fill="#334155" fontSize="11.5" fontWeight="900">🌬️ CO₂</text>
              </g>
            )}
          </g>

          {/* Multi-Layered 3D Shaded Sunflower Bloom (Clickable!) */}
          <g transform={`translate(400, ${flowerY})`} onClick={() => inspectOrgan('flower')} className="cursor-pointer" filter="url(#plant3dShadow)">
            {/* Back ring of 14 warm amber pointed petals */}
            {Array.from({ length: 14 }).map((_, i) => (
              <path
                key={`b-${i}`}
                d="M0,-14 Q-10,-38 0,-56 Q10,-38 0,-14 Z"
                fill={isHealthy ? 'url(#petalBack3d)' : '#CBD5E1'}
                stroke="#78350F"
                strokeWidth="1.2"
                transform={`rotate(${i * (360 / 14) + 12})`}
              />
            ))}
            {/* Front ring of 14 golden sunlit petals */}
            {Array.from({ length: 14 }).map((_, i) => (
              <path
                key={`f-${i}`}
                d="M0,-14 Q-9,-34 0,-50 Q9,-34 0,-14 Z"
                fill={isHealthy ? 'url(#petalFront3d)' : '#E2E8F0'}
                stroke="#92400E"
                strokeWidth="1.2"
                transform={`rotate(${i * (360 / 14)})`}
              />
            ))}
            {/* Textured 3D Sunflower Seed Disk */}
            <circle r="24" fill="url(#flowerDisk3d)" stroke="#F59E0B" strokeWidth="3" />
            {[
              [-9, -6], [0, -10], [9, -6], [-11, 4], [0, 0], [11, 4], [-5, 11], [6, 11],
            ].map(([sx, sy], idx) => (
              <circle key={idx} cx={sx} cy={sy} r="2.2" fill="#D97706" opacity="0.85" />
            ))}
          </g>

          {/* Glossy 3D Translucent Oxygen Bubbles rising cleanly in right sky */}
          {Array.from({ length: bubbleCount }).map((_, i) => {
            const bx = 562 + (i % 4) * 42 + (i > 5 ? 16 : 0);
            const by = 205 - Math.floor(i / 2) * 32;
            return (
              <g key={i} transform={`translate(${bx}, ${by})`}>
                <circle r="13.5" fill="url(#labBubble3d)" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.95" />
                <path d="M-6,-5 A7,7 0 0,1 2,-8" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
                <text x="0" y="4" textAnchor="middle" fill="#0C4A6E" fontSize="10" fontWeight="900">O₂</text>
              </g>
            );
          })}

          {/* Formula Pill Banner (Top Left — Zero Overlap!) */}
          <rect x="16" y="14" width="352" height="38" rx="19" fill="#FFFDF7" fillOpacity="0.95" stroke="#1F2933" strokeWidth="2.5" />
          <text x="192" y="38" textAnchor="middle" fill="#1F2933" fontSize="13.5" fontWeight="900">
            ☀️ Light + 💧 Water + 🌬️ CO₂ → 🍬 Food + 🫧 O₂
          </text>

          {/* Crisp Non-Overlapping Interactive Organ Pills */}
          <g onClick={() => inspectOrgan('flower')} className="cursor-pointer">
            <rect x="462" y={Math.max(46, flowerY - 40)} width="112" height="28" rx="14" fill={selectedPart === 'flower' ? '#F7CB3D' : '#FFFDF7'} stroke="#1F2933" strokeWidth="2" />
            <text x="518" y={Math.max(46, flowerY - 40) + 18} textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="900">
              🌻 {lang === 'id' ? 'Bunga (Ketuk)' : 'Flower (Tap)'}
            </text>
          </g>

          <g onClick={() => inspectOrgan('leaf')} className="cursor-pointer">
            <rect x="92" y={flowerY + 34} width="136" height="28" rx="14" fill={selectedPart === 'leaf' ? '#F7CB3D' : '#FFFDF7'} stroke="#1F2933" strokeWidth="2" />
            <text x="160" y={flowerY + 52} textAnchor="middle" fill="#1D5A20" fontSize="11.5" fontWeight="900">
              🍃 {lang === 'id' ? 'Dapur Daun' : 'Leaf Kitchen'}
            </text>
          </g>

          <g onClick={() => inspectOrgan('stem')} className="cursor-pointer">
            <rect x="424" y="216" width="136" height="26" rx="13" fill={selectedPart === 'stem' ? '#F7CB3D' : '#FFFDF7'} stroke="#1F2933" strokeWidth="2" />
            <text x="492" y="233" textAnchor="middle" fill="#1D476E" fontSize="11.5" fontWeight="900">
              🎋 {lang === 'id' ? 'Xilem/Floem' : 'Stem Cutaway'}
            </text>
          </g>

          <g onClick={() => inspectOrgan('root')} className="cursor-pointer">
            <rect x="108" y="316" width="134" height="28" rx="14" fill={selectedPart === 'root' ? '#F7CB3D' : '#FFFDF7'} stroke="#1F2933" strokeWidth="2" />
            <text x="175" y="334" textAnchor="middle" fill="#78350F" fontSize="11.5" fontWeight="900">
              🌱 {lang === 'id' ? 'Akar & Tanah' : 'Roots (Tap)'}
            </text>
          </g>
        </svg>

        <div className="mt-2 rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] px-4 py-2.5 text-xs sm:text-sm font-bold flex flex-wrap items-center justify-between gap-2">
          <span>
            {ORGAN_INFO[selectedPart].emoji} {lang === 'id' ? ORGAN_INFO[selectedPart].id : ORGAN_INFO[selectedPart].en}
          </span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20]">
            {isHealthy
              ? lang === 'id' ? '🌿 Tumbuhan Sehat!' : '🌿 Healthy & Growing!'
              : lang === 'id' ? '⚠️ Kekurangan bahan — tambah Cahaya/Air/CO₂!' : '⚠️ Starving — add more Light/Water/CO₂!'}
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
