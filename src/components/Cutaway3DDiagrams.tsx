import React, { useState } from 'react';
import { BiText, LangMode } from '../types/curriculum';
import { Bi } from './CollageDecor';

interface CalloutPin {
  id: string;
  num: number;
  emoji: string;
  color: string;
  px: number;
  py: number;
  boxX: number;
  boxY: number;
  boxW: number;
  boxH?: number;
  anchor?: 'left' | 'right' | 'bottom' | 'top';
  label: BiText;
  sub: BiText;
  title: BiText;
  desc: BiText;
}

interface CutawayDiagramShellProps {
  lang: LangMode;
  headerEmoji: string;
  headerTitle: BiText;
  standardBadge: string;
  imageHref: string;
  bgClass?: string;
  topTitlePill?: { x: number; w: number; text: BiText; border: string; textFill: string; bgFill?: string };
  dualTopPills?: [
    { x: number; w: number; text: BiText; border: string; textFill: string; bgFill?: string; pinId: string },
    { x: number; w: number; text: BiText; border: string; textFill: string; bgFill?: string; pinId: string }
  ];
  tripleTopPills?: [
    { x: number; w: number; text: BiText; border: string; textFill: string; pinId: string },
    { x: number; w: number; text: BiText; border: string; textFill: string; pinId: string },
    { x: number; w: number; text: BiText; border: string; textFill: string; pinId: string }
  ];
  pins: CalloutPin[];
  defaultPinId: string;
  bottomRibbon?: BiText;
  dualBottomRibbons?: [
    { text: BiText; textFill: string },
    { text: BiText; textFill: string }
  ];
  tripleBottomRibbons?: [
    { text: BiText; textFill: string },
    { text: BiText; textFill: string },
    { text: BiText; textFill: string }
  ];
  darkBackdrop?: boolean;
  hideSideBoxes?: boolean;
}

const CutawayDiagramShell: React.FC<CutawayDiagramShellProps> = ({
  lang,
  headerEmoji,
  headerTitle,
  standardBadge,
  imageHref,
  bgClass = 'bg-[#F9F7F2]',
  topTitlePill,
  dualTopPills,
  tripleTopPills,
  pins,
  defaultPinId,
  bottomRibbon,
  dualBottomRibbons,
  tripleBottomRibbons,
  darkBackdrop = false,
  hideSideBoxes = false,
}) => {
  const [activeId, setActiveId] = useState(defaultPinId);
  const activePin = pins.find((p) => p.id === activeId) || pins[0];
  const txt = (b: BiText) => (lang === 'id' ? b.id : b.en);

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3 min-w-0 max-w-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          {headerEmoji} <Bi inline lang={lang} text={headerTitle} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          {standardBadge}
        </span>
      </div>

      <div className={`relative rounded-2xl overflow-hidden border-2 border-[#1F2933] ${bgClass} shadow-inner`}>
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <image
            href={imageHref}
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Top Single Title Pill */}
          {topTitlePill && (
            <g>
              <rect
                x={topTitlePill.x}
                y="6"
                width={topTitlePill.w}
                height="34"
                rx="17"
                fill={topTitlePill.bgFill || '#FFFDF7'}
                fillOpacity="0.99"
                stroke={topTitlePill.border}
                strokeWidth="2.8"
              />
              <text
                x={topTitlePill.x + topTitlePill.w / 2}
                y="29"
                textAnchor="middle"
                fill={topTitlePill.textFill}
                fontSize="15.5"
                fontWeight="900"
              >
                {txt(topTitlePill.text)}
              </text>
            </g>
          )}

          {/* Dual Top Pills */}
          {dualTopPills &&
            dualTopPills.map((pill, i) => (
              <g key={i} onClick={() => setActiveId(pill.pinId)} className="cursor-pointer">
                <rect
                  x={pill.x}
                  y="12"
                  width={pill.w}
                  height="38"
                  rx="19"
                  fill={pill.bgFill || '#FFFDF7'}
                  fillOpacity="0.96"
                  stroke={pill.border}
                  strokeWidth="3"
                />
                <text
                  x={pill.x + pill.w / 2}
                  y="37"
                  textAnchor="middle"
                  fill={pill.textFill}
                  fontSize="16"
                  fontWeight="900"
                >
                  {txt(pill.text)}
                </text>
              </g>
            ))}

          {/* Triple Top Pills */}
          {tripleTopPills &&
            tripleTopPills.map((pill, i) => {
              const isAct = activeId === pill.pinId;
              return (
                <g key={i} onClick={() => setActiveId(pill.pinId)} className="cursor-pointer">
                  <rect
                    x={pill.x}
                    y="16"
                    width={pill.w}
                    height="40"
                    rx="20"
                    fill={isAct ? pill.border : '#FFFDF7'}
                    fillOpacity="0.96"
                    stroke={pill.border}
                    strokeWidth="3"
                  />
                  <text
                    x={pill.x + pill.w / 2}
                    y="42"
                    textAnchor="middle"
                    fill={isAct ? '#FFFFFF' : pill.textFill}
                    fontSize="16"
                    fontWeight="900"
                  >
                    {txt(pill.text)}
                  </text>
                </g>
              );
            })}

          {/* Interactive Callout Pins & Side Leader Boxes */}
          {pins.map((pin) => {
            const isActive = activeId === pin.id;
            const bh = pin.boxH || 54;
            const anchorMode = pin.anchor || (pin.boxX < 500 ? 'right' : 'left');
            const anchorX =
              anchorMode === 'right'
                ? pin.boxX + pin.boxW
                : anchorMode === 'left'
                  ? pin.boxX
                  : pin.boxX + pin.boxW / 2;
            const anchorY =
              anchorMode === 'bottom'
                ? pin.boxY + bh
                : anchorMode === 'top'
                  ? pin.boxY
                  : pin.boxY + bh / 2;
            const strokeColor = isActive ? '#EE7B24' : pin.color;

            return (
              <g key={pin.id} onClick={() => setActiveId(pin.id)} className="cursor-pointer">
                {!hideSideBoxes && (
                  <>
                    <line
                      x1={anchorX}
                      y1={anchorY}
                      x2={pin.px}
                      y2={pin.py}
                      stroke={darkBackdrop ? '#0F172A' : '#FFFFFF'}
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <line
                      x1={anchorX}
                      y1={anchorY}
                      x2={pin.px}
                      y2={pin.py}
                      stroke={strokeColor}
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <rect
                      x={pin.boxX}
                      y={pin.boxY}
                      width={pin.boxW}
                      height={bh}
                      rx="14"
                      fill={isActive ? '#FFF0DB' : '#FFFDF7'}
                      fillOpacity="0.97"
                      stroke={strokeColor}
                      strokeWidth={isActive ? 3.2 : 2.6}
                    />
                    <text
                      x={pin.boxX + pin.boxW / 2}
                      y={pin.boxY + 23}
                      textAnchor="middle"
                      fill="#1F2933"
                      fontSize="13.5"
                      fontWeight="900"
                    >
                      {pin.num}. {txt(pin.label)}
                    </text>
                    <text
                      x={pin.boxX + pin.boxW / 2}
                      y={pin.boxY + 42}
                      textAnchor="middle"
                      fill="#475569"
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      {txt(pin.sub)}
                    </text>
                  </>
                )}
                <circle
                  cx={pin.px}
                  cy={pin.py}
                  r={isActive ? 22 : 18}
                  fill={isActive ? '#F7CB3D' : pin.color}
                  fillOpacity="0.38"
                />
                <circle
                  cx={pin.px}
                  cy={pin.py}
                  r="14"
                  fill={strokeColor}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />
                <text
                  x={pin.px}
                  y={pin.py + 5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="900"
                >
                  {pin.num}
                </text>
              </g>
            );
          })}

          {/* Bottom Summary Ribbon(s) */}
          {bottomRibbon && (
            <g>
              <rect
                x="24"
                y="512"
                width="952"
                height="38"
                rx="19"
                fill="#1F2933"
                fillOpacity="0.94"
                stroke={darkBackdrop ? '#38BDF8' : '#F7CB3D'}
                strokeWidth="1.6"
              />
              <text
                x="500"
                y="536"
                textAnchor="middle"
                fill="#FEF08A"
                fontSize="13.5"
                fontWeight="800"
              >
                {txt(bottomRibbon)}
              </text>
            </g>
          )}

          {dualBottomRibbons && (
            <>
              <rect x="24" y="512" width="452" height="38" rx="19" fill="#1F2933" fillOpacity="0.93" />
              <text x="250" y="536" textAnchor="middle" fill={dualBottomRibbons[0].textFill} fontSize="13.5" fontWeight="800">
                {txt(dualBottomRibbons[0].text)}
              </text>
              <rect x="524" y="512" width="452" height="38" rx="19" fill="#1F2933" fillOpacity="0.93" />
              <text x="750" y="536" textAnchor="middle" fill={dualBottomRibbons[1].textFill} fontSize="13.5" fontWeight="800">
                {txt(dualBottomRibbons[1].text)}
              </text>
            </>
          )}

          {tripleBottomRibbons && (
            <>
              {[
                { x: 24, w: 300, r: tripleBottomRibbons[0] },
                { x: 350, w: 300, r: tripleBottomRibbons[1] },
                { x: 676, w: 300, r: tripleBottomRibbons[2] },
              ].map((item, idx) => (
                <g key={idx}>
                  <rect x={item.x} y="510" width={item.w} height="38" rx="19" fill="#1F2933" fillOpacity="0.93" />
                  <text
                    x={item.x + item.w / 2}
                    y="534"
                    textAnchor="middle"
                    fill={item.r.textFill}
                    fontSize="13"
                    fontWeight="800"
                  >
                    {txt(item.r.text)}
                  </text>
                </g>
              ))}
            </>
          )}
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {activePin.emoji} {txt(activePin.title)}:
          </span>
          <Bi inline lang={lang} text={activePin.desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {[...pins]
            .sort((a, b) => a.num - b.num)
            .map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveId(p.id)}
                className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                  activeId === p.id ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
                }`}
              >
                #{p.num}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 1. CHAPTER 1 — 3D CUTAWAY LEAF PHOTOSYNTHESIS CROSS-SECTION
// =========================================================================
export const LeafPhotosynthesisCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="🍃"
    headerTitle={{ en: '3D Cutaway Leaf Factory — Tap Parts 1–6 to Inspect!', id: 'Potongan 3D Pabrik Daun — Ketuk Bagian 1–6!' }}
    standardBadge="Merdeka IPAS Kls 4 Bab 1 • Cambridge 4Bp"
    imageHref="/images/diagrams/ch1-leaf-cutaway-3d.webp"
    topTitlePill={{
      x: 245,
      w: 510,
      text: { en: '🍃 3D CUTAWAY LEAF PHOTOSYNTHESIS FACTORY', id: '🍃 POTONGAN 3D DAPUR FOTOSINTESIS DAUN' },
      border: '#15803D',
      textFill: '#14532D',
    }}
    defaultPinId="chloroplast"
    pins={[
      {
        id: 'cuticle', num: 1, emoji: '🛡️', color: '#16A34A',
        px: 318, py: 162, boxX: 14, boxY: 72, boxW: 204,
        label: { en: 'Waxy Cuticle', id: 'Kutikula Lilin' },
        sub: { en: 'Waterproof leaf shield', id: 'Lapisan anti-penguapan' },
        title: { en: '1. Waxy Cuticle & Upper Epidermis', id: '1. Kutikula Lilin & Epidermis Atas' },
        desc: {
          en: 'Transparent glossy shield protecting leaf cells while letting sunlight pass straight down into the green kitchen!',
          id: 'Lapisan bening mengilap pelindung sel daun sekaligus meneruskan sinar matahari ke dapur fotosintesis!',
        },
      },
      {
        id: 'xylem', num: 2, emoji: '💧', color: '#0284C7',
        px: 378, py: 294, boxX: 14, boxY: 222, boxW: 204,
        label: { en: 'Xylem Vein', id: 'Pembuluh Xilem' },
        sub: { en: 'Blue water pipes up', id: 'Pipa biru bawa air' },
        title: { en: '2. Xylem Vessels (Blue Tubes)', id: '2. Pembuluh Xilem (Pipa Biru)' },
        desc: {
          en: 'Delivers fresh water and dissolved soil minerals pumped up from the roots straight into the leaf cells!',
          id: 'Mengalirkan air dan mineral tanah dari akar naik hingga ke sel-sel daun sebagai bahan baku fotosintesis!',
        },
      },
      {
        id: 'phloem', num: 3, emoji: '🍬', color: '#D97706',
        px: 386, py: 344, boxX: 14, boxY: 372, boxW: 204,
        label: { en: 'Phloem Vein', id: 'Pembuluh Floem' },
        sub: { en: 'Golden food pipes out', id: 'Pipa emas kirim gula' },
        title: { en: '3. Phloem Tubes (Golden Tubes)', id: '3. Pembuluh Floem (Pipa Emas)' },
        desc: {
          en: 'Carries newly cooked glucose sugar food out of the leaf to nourish stems, flowers, fruits, and roots!',
          id: 'Menyalurkan glukosa hasil fotosintesis keluar dari daun menuju batang, bunga, buah, dan akar!',
        },
      },
      {
        id: 'chloroplast', num: 4, emoji: '☀️', color: '#15803D',
        px: 564, py: 274, boxX: 782, boxY: 72, boxW: 204,
        label: { en: 'Chloroplasts', id: 'Kloroplas (Klorofil)' },
        sub: { en: 'Solar sugar kitchen', id: 'Penangkap sinar surya' },
        title: { en: '4. Palisade Cells & Chloroplasts', id: '4. Sel Palisade & Kloroplas' },
        desc: {
          en: 'Packed with green chlorophyll pigment that traps solar energy to turn Water + CO₂ into Glucose + Oxygen!',
          id: 'Dipenuhi zat hijau klorofil penangkap energi surya untuk mengolah Air + CO₂ menjadi Glukosa + Oksigen!',
        },
      },
      {
        id: 'spongy', num: 5, emoji: '💨', color: '#0D9488',
        px: 616, py: 356, boxX: 782, boxY: 222, boxW: 204,
        label: { en: 'Spongy Air Spaces', id: 'Rongga Udara Spons' },
        sub: { en: 'Gas flow corridors', id: 'Ruang sirkulasi CO₂/O₂' },
        title: { en: '5. Spongy Mesophyll Air Pockets', id: '5. Jaringan Spons & Rongga Udara' },
        desc: {
          en: 'Loose round cells create airy tunnels so Carbon Dioxide (CO₂) reaches chloroplasts and Oxygen (O₂) escapes easily!',
          id: 'Sel renggang membentuk rongga udara agar gas CO₂ mudah mencapai kloroplas dan gas O₂ mudah keluar!',
        },
      },
      {
        id: 'stomata', num: 6, emoji: '🫧', color: '#059669',
        px: 505, py: 434, boxX: 782, boxY: 372, boxW: 204,
        label: { en: 'Stomata Pore', id: 'Stomata (Mulut Daun)' },
        sub: { en: 'CO₂ in • O₂ out!', id: 'Masuk CO₂ • Keluar O₂!' },
        title: { en: '6. Stomata & Twin Guard Cells', id: '6. Stomata & Sel Penjaga' },
        desc: {
          en: 'Microscopic mouth-like pores underneath the leaf that open in daylight to breathe in CO₂ and release fresh Oxygen (O₂)!',
          id: 'Pori mikroskopis di bawah daun yang membuka di siang hari untuk menghirup CO₂ dan melepaskan Oksigen (O₂)!',
        },
      },
    ]}
    bottomRibbon={{
      en: '☀️ Sunlight + 💧 Water (Xylem) + 💨 CO₂ (Stomata) → 🍬 Glucose Food (Phloem) + 🫧 Fresh Oxygen (O₂)!',
      id: '☀️ Cahaya + 💧 Air (Xilem) + 💨 CO₂ (Stomata) → 🍬 Makanan Glukosa (Floem) + 🫧 Oksigen Segar (O₂)!',
    }}
  />
);

// =========================================================================
// 2. CHAPTER 2 — 3D CUTAWAY GLASS CUBES: SOLID, LIQUID & GAS PARTICLES
// =========================================================================
export const MatterParticlesCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="🧊"
    headerTitle={{ en: '3D Cutaway Particle Cubes — Tap Solid, Liquid or Gas!', id: 'Kubus Kaca 3D Partikel Zat — Ketuk Padat, Cair, atau Gas!' }}
    standardBadge="Cambridge 4Cm.02 • Merdeka IPAS Kls 4 Bab 2"
    imageHref="/images/diagrams/ch2-matter-particles-3d.webp"
    defaultPinId="solid"
    hideSideBoxes
    tripleTopPills={[
      { x: 46, w: 300, text: { en: '🧊 1. SOLID (Padat)', id: '🧊 1. PADAT (Solid)' }, border: '#0284C7', textFill: '#0C4A6E', pinId: 'solid' },
      { x: 358, w: 284, text: { en: '💧 2. LIQUID (Cair)', id: '💧 2. CAIR (Liquid)' }, border: '#2563EB', textFill: '#1E3A8A', pinId: 'liquid' },
      { x: 650, w: 304, text: { en: '💨 3. GAS (Gas)', id: '💨 3. GAS (Gas)' }, border: '#EA580C', textFill: '#9A3412', pinId: 'gas' },
    ]}
    pins={[
      {
        id: 'solid', num: 1, emoji: '🧊', color: '#0284C7',
        px: 202, py: 304, boxX: 0, boxY: 0, boxW: 0,
        label: { en: 'Solid', id: 'Padat' }, sub: { en: '', id: '' },
        title: { en: '1. Solid Particles (Zat Padat)', id: '1. Partikel Zat Padat' },
        desc: {
          en: 'Tightly locked in an orderly 3D lattice — particles only vibrate in place, giving solids a FIXED shape and FIXED volume!',
          id: 'Tersusun sangat rapat dan teratur — partikel hanya bergetar di tempat sehingga bentuk dan volumenya TETAP!',
        },
      },
      {
        id: 'liquid', num: 2, emoji: '💧', color: '#2563EB',
        px: 500, py: 344, boxX: 0, boxY: 0, boxW: 0,
        label: { en: 'Liquid', id: 'Cair' }, sub: { en: '', id: '' },
        title: { en: '2. Liquid Particles (Zat Cair)', id: '2. Partikel Zat Cair' },
        desc: {
          en: 'Still close together but free to slide smoothly past one another — liquids flow to match their container shape while keeping FIXED volume!',
          id: 'Masih berdekatan tetapi bebas bergeser dan mengalir — bentuk mengikuti wadahnya, namun volumenya tetap!',
        },
      },
      {
        id: 'gas', num: 3, emoji: '💨', color: '#EA580C',
        px: 798, py: 294, boxX: 0, boxY: 0, boxW: 0,
        label: { en: 'Gas', id: 'Gas' }, sub: { en: '', id: '' },
        title: { en: '3. Gas Particles (Zat Gas)', id: '3. Partikel Zat Gas' },
        desc: {
          en: 'Far apart and zooming rapidly in every direction — gases expand to fill the ENTIRE container (variable shape & volume)!',
          id: 'Sangat berjauhan dan bergerak cepat ke segala arah — gas mengisi seluruh ruang wadah (bentuk & volume berubah)!',
        },
      },
    ]}
    tripleBottomRibbons={[
      { text: { en: 'Fixed Shape • Fixed Volume', id: 'Bentuk Tetap • Volume Tetap' }, textFill: '#BAE6FD' },
      { text: { en: 'Follows Container • Fixed Volume', id: 'Ikuti Wadah • Volume Tetap' }, textFill: '#BFDBFE' },
      { text: { en: 'Fills Whole Space • Compressible', id: 'Isi Penuh Ruang • Dapat Ditekan' }, textFill: '#FED7AA' },
    ]}
  />
);

// =========================================================================
// 3. CHAPTER 2 — 3D LAB CUTAWAY: DISSOLVING VS. FILTRATION
// =========================================================================
export const MatterDissolveFilterCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="🧪"
    headerTitle={{ en: '3D Chemistry Cutaway: Dissolving vs. Filtration — Tap Pins 1–4!', id: 'Lab 3D Cutaway: Pelarutan vs. Filtrasi — Ketuk Pin 1–4!' }}
    standardBadge="Cambridge 5Cc.02 • Separation Lab"
    imageHref="/images/diagrams/ch2-dissolve-filter-3d.webp"
    defaultPinId="residue"
    hideSideBoxes
    dualTopPills={[
      { x: 24, w: 452, text: { en: '🥤 DISSOLVING (Soluble Sugar)', id: '🥤 MELARUT (Gula Larut di Air)' }, border: '#0284C7', textFill: '#0C4A6E', pinId: 'solution' },
      { x: 524, w: 452, text: { en: '🧪 FILTRATION (Insoluble Sand)', id: '🧪 FILTRASI (Menyaring Pasir)' }, border: '#D97706', textFill: '#92400E', pinId: 'residue' },
    ]}
    pins={[
      {
        id: 'solute', num: 1, emoji: '🥄', color: '#0284C7',
        px: 300, py: 164, boxX: 0, boxY: 0, boxW: 0,
        label: { en: 'Solute', id: 'Zat Terlarut' }, sub: { en: '', id: '' },
        title: { en: '1. Soluble Solute (Sugar Crystals)', id: '1. Zat Terlarut (Kristal Gula)' },
        desc: {
          en: 'Sugar is SOLUBLE — its solid crystals break into invisible tiny molecules that spread evenly among water particles!',
          id: 'Gula bersifat LARUT — kristalnya terpecah menjadi partikel sangat halus yang tersebar merata di antara partikel air!',
        },
      },
      {
        id: 'solution', num: 2, emoji: '💧', color: '#2563EB',
        px: 266, py: 368, boxX: 0, boxY: 0, boxW: 0,
        label: { en: 'Solution', id: 'Larutan' }, sub: { en: '', id: '' },
        title: { en: '2. Clear Solution (Larutan Jernih)', id: '2. Larutan Jernih (Masih Ada Gula!)' },
        desc: {
          en: 'The sugar did NOT disappear! Total mass stays conserved, and you can recover the solid sugar again by EVAPORATION!',
          id: 'Gula TIDAK hilang! Massa total tetap sama, dan kristal gula bisa dipisahkan kembali dengan cara PENGUAPAN (evaporasi)!',
        },
      },
      {
        id: 'residue', num: 3, emoji: '⏳', color: '#D97706',
        px: 734, py: 158, boxX: 0, boxY: 0, boxW: 0,
        label: { en: 'Residue', id: 'Residu' }, sub: { en: '', id: '' },
        title: { en: '3. Sand Residue Trapped in Filter Paper', id: '3. Residu Pasir Tertahan Kertas Saring' },
        desc: {
          en: 'Sand grains are INSOLUBLE and much bigger than the microscopic pores in filter paper, so they stay trapped cleanly on top!',
          id: 'Butiran pasir TIDAK LARUT dan jauh lebih besar dari pori kertas saring sehingga tertahan sebagai residu di corong!',
        },
      },
      {
        id: 'filtrate', num: 4, emoji: '✨', color: '#0D9488',
        px: 734, py: 446, boxX: 0, boxY: 0, boxW: 0,
        label: { en: 'Filtrate', id: 'Filtrat' }, sub: { en: '', id: '' },
        title: { en: '4. Pure Water Filtrate (Filtrat Air Bersih)', id: '4. Filtrat Air Jernih Hasil Saringan' },
        desc: {
          en: 'Tiny liquid water molecules slip straight through the filter pores into the lower Erlenmeyer flask as crystal-clear filtrate!',
          id: 'Partikel air yang sangat kecil lolos menembus pori kertas saring menuju labu di bawah sebagai filtrat jernih!',
        },
      },
    ]}
    dualBottomRibbons={[
      { text: { en: 'Soluble → Passes Filter • Separate by Evaporation!', id: 'Larut → Lolos Saringan • Pisahkan dengan Evaporasi!' }, textFill: '#BAE6FD' },
      { text: { en: 'Insoluble → Trapped as Residue • Clear Filtrate Drips!', id: 'Tak Larut → Tertahan Residu • Air Jernih Menetes!' }, textFill: '#FEF08A' },
    ]}
  />
);

// =========================================================================
// 4. CHAPTER 7 — 3D ISOMETRIC CUTAWAY DIORAMA: INDONESIAN RICE-FIELD FOOD WEB
// =========================================================================
export const EcoFoodWebCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="🌾"
    headerTitle={{ en: '3D Cutaway Indonesian Sawah Food Web — Tap Levels 1–6!', id: 'Diorama 3D Cutaway Jaring Makanan Sawah — Ketuk Pin 1–6!' }}
    standardBadge="Merdeka IPAS Kls 5 Bab 2 • Cambridge 5Be"
    imageHref="/images/diagrams/ch7-foodweb-3d.webp"
    topTitlePill={{
      x: 230,
      w: 540,
      text: { en: '🌾 3D SAWAH ECOSYSTEM & ENERGY FLOW', id: '🌾 DIORAMA 3D EKOSISTEM SAWAH & ALIRAN ENERGI' },
      border: '#15803D',
      textFill: '#14532D',
    }}
    defaultPinId="producer"
    pins={[
      {
        id: 'herbivore', num: 2, emoji: '🦗', color: '#65A30D',
        px: 326, py: 174, boxX: 14, boxY: 74, boxW: 204,
        label: { en: 'Consumer I', id: 'Konsumen I' },
        sub: { en: 'Grasshopper (Herbivore)', id: 'Belalang (Herbivora)' },
        title: { en: '2. Primary Consumer (Grasshopper)', id: '2. Konsumen I — Belalang (Herbivora)' },
        desc: {
          en: 'First animal level in the food chain — eats green rice leaves directly to obtain plant energy!',
          id: 'Tingkat hewan pertama — memakan daun padi secara langsung untuk mendapatkan energi tumbuhan!',
        },
      },
      {
        id: 'producer', num: 1, emoji: '🌾', color: '#15803D',
        px: 310, py: 244, boxX: 14, boxY: 222, boxW: 204,
        label: { en: 'Producer (Padi)', id: 'Produsen (Padi)' },
        sub: { en: 'Sun → Food maker!', id: 'Surya → Pemasak energi!' },
        title: { en: '1. Producer — Rice Plants (Tanaman Padi)', id: '1. Produsen — Tanaman Padi' },
        desc: {
          en: 'Captures Sunlight through photosynthesis to build chemical food energy that feeds the ENTIRE sawah food web!',
          id: 'Menangkap cahaya Matahari lewat fotosintesis untuk memasak makanan bagi SELURUH jaring makanan sawah!',
        },
      },
      {
        id: 'decomposer', num: 6, emoji: '🍄', color: '#92400E',
        px: 274, py: 378, boxX: 14, boxY: 370, boxW: 204,
        label: { en: 'Decomposer', id: 'Pengurai (Jamur)' },
        sub: { en: 'Recycles humus soil', id: 'Ubah sisa jadi humus' },
        title: { en: '6. Decomposers — Fungi & Earthworms', id: '6. Pengurai — Jamur, Bakteri & Cacing' },
        desc: {
          en: 'Break down dead leaves and organisms in the soil cutaway back into rich mineral humus that feeds new rice plants!',
          id: 'Menguraikan sisa makhluk hidup di lapisan tanah menjadi humus kaya mineral yang menyuburkan padi kembali!',
        },
      },
      {
        id: 'apex', num: 5, emoji: '🦅', color: '#B45309',
        px: 666, py: 112, boxX: 782, boxY: 74, boxW: 204,
        label: { en: 'Apex Predator', id: 'Predator Puncak' },
        sub: { en: 'Javan Eagle (Top!)', id: 'Elang Jawa (Puncak!)' },
        title: { en: '5. Apex Predator — Javan Hawk-Eagle (Elang)', id: '5. Predator Puncak — Elang Jawa' },
        desc: {
          en: 'Soars at the top of the sawah ecosystem keeping snake and rat populations naturally balanced!',
          id: 'Berada di puncak rantai makanan sawah untuk menjaga populasi ular dan tikus tetap seimbang alami!',
        },
      },
      {
        id: 'snake', num: 4, emoji: '🐍', color: '#EA580C',
        px: 690, py: 260, boxX: 782, boxY: 222, boxW: 204,
        label: { en: 'Consumer III', id: 'Konsumen III' },
        sub: { en: 'Rice-Field Snake', id: 'Ular Sawah (Karnivora)' },
        title: { en: '4. Tertiary Consumer — Snake (Ular Sawah)', id: '4. Konsumen III — Ular Sawah' },
        desc: {
          en: 'Hunts frogs and field rats — if snakes vanish, rice-eating rat populations explode and ruin harvests!',
          id: 'Memangsa katak dan tikus — jika ular punah, hama tikus akan meledak dan merusak panen petani!',
        },
      },
      {
        id: 'frog', num: 3, emoji: '🐸', color: '#0D9488',
        px: 548, py: 304, boxX: 782, boxY: 370, boxW: 204,
        label: { en: 'Consumer II', id: 'Konsumen II' },
        sub: { en: 'Frog eats insects', id: 'Katak pemakan serangga' },
        title: { en: '3. Secondary Consumer — Rice-Field Frog (Katak)', id: '3. Konsumen II — Katak Sawah' },
        desc: {
          en: 'Farmer’s natural ally! Eats pest grasshoppers and insects along the irrigation channel.',
          id: 'Sahabat alami petani! Memangsa belalang dan serangga hama di sekitar saluran irigasi sawah.',
        },
      },
    ]}
    bottomRibbon={{
      en: '☀️ Sun → 🌾 Producer (Padi) → 🦗 Consumer I → 🐸 Consumer II → 🐍 Consumer III → 🦅 Apex → 🍄 Decomposer!',
      id: '☀️ Surya → 🌾 Produsen (Padi) → 🦗 Konsumen I → 🐸 Konsumen II → 🐍 Konsumen III → 🦅 Puncak → 🍄 Pengurai!',
    }}
  />
);

// =========================================================================
// 5. CHAPTER 7 — 3D ISOMETRIC CUTAWAY DIORAMA: EARTH WATER CYCLE & AQUIFER
// =========================================================================
export const EcoWaterCycleCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="🌧️"
    headerTitle={{ en: '3D Cutaway Water Cycle & Aquifer Diorama — Tap Stages 1–5!', id: 'Diorama 3D Cutaway Siklus Air & Air Tanah — Ketuk Tahap 1–5!' }}
    standardBadge="Merdeka IPAS Kls 5 Bab 4 • Cambridge 5ESc"
    imageHref="/images/diagrams/ch7-watercycle-3d.webp"
    topTitlePill={{
      x: 245,
      w: 510,
      text: { en: '🌧️ 3D EARTH WATER CYCLE & GROUNDWATER', id: '🌧️ DIORAMA 3D SIKLUS AIR & AKUIFER TANAH' },
      border: '#0284C7',
      textFill: '#0C4A6E',
    }}
    defaultPinId="evap"
    pins={[
      {
        id: 'precip', num: 3, emoji: '🌧️', color: '#2563EB',
        px: 348, py: 125, boxX: 14, boxY: 74, boxW: 204,
        label: { en: 'Precipitation', id: 'Presipitasi (Hujan)' },
        sub: { en: 'Heavy drops fall down', id: 'Titik air jatuh ke Bumi' },
        title: { en: '3. Precipitation (Presipitasi / Hujan)', id: '3. Presipitasi (Turunnya Hujan)' },
        desc: {
          en: 'When cloud droplets merge and grow too heavy to float, gravity pulls them down onto mountains and forests as rain!',
          id: 'Saat butiran awan menyatu dan terlalu berat melayang, gravitasi menjatuhkannya ke gunung & hutan sebagai hujan!',
        },
      },
      {
        id: 'runoff', num: 4, emoji: '🏞️', color: '#0D9488',
        px: 416, py: 288, boxX: 14, boxY: 222, boxW: 204,
        label: { en: 'Surface Runoff', id: 'Aliran Sungai' },
        sub: { en: 'Rivers return to sea', id: 'Mengalir kembali ke laut' },
        title: { en: '4. Surface Runoff & Collection (Aliran Permukaan)', id: '4. Aliran Permukaan (Air Terjun & Sungai)' },
        desc: {
          en: 'Rainwater cascades down mountain waterfalls into lakes and winding rivers, supplying freshwater before reaching the ocean!',
          id: 'Air hujan mengalir menuruni lereng gunung ke danau dan sungai, menjadi sumber air tawar sebelum kembali ke laut!',
        },
      },
      {
        id: 'infil', num: 5, emoji: '🌳', color: '#15803D',
        px: 336, py: 410, boxX: 14, boxY: 370, boxW: 204,
        label: { en: 'Infiltration', id: 'Infiltrasi (Air Tanah)' },
        sub: { en: 'Forest roots → Aquifer', id: 'Akar hutan → Akuifer' },
        title: { en: '5. Infiltration & Underground Aquifer (Air Tanah)', id: '5. Infiltrasi & Lapisan Akuifer Bawah Tanah' },
        desc: {
          en: 'Forest roots help rainwater soak cleanly through topsoil and rock layers into the glowing underground aquifer — preventing floods!',
          id: 'Akar pohon membantu air meresap ke pori tanah dan batuan membentuk cadangan air tanah (akuifer) pencegah banjir!',
        },
      },
      {
        id: 'cond', num: 2, emoji: '☁️', color: '#4F46E5',
        px: 582, py: 132, boxX: 782, boxY: 136, boxW: 204,
        label: { en: 'Condensation', id: 'Kondensasi (Awan)' },
        sub: { en: 'Vapor cools → Clouds', id: 'Uap dingin → Awan' },
        title: { en: '2. Condensation (Kondensasi / Pembentukan Awan)', id: '2. Kondensasi (Pengembunan Menjadi Awan)' },
        desc: {
          en: 'High in the cold sky, invisible rising water vapor cools down and condenses into millions of tiny cloud droplets!',
          id: 'Di langit tinggi yang dingin, uap air tak terlihat mendingin dan mengembun menjadi jutaan titik air pembentuk awan!',
        },
      },
      {
        id: 'evap', num: 1, emoji: '☀️', color: '#EA580C',
        px: 730, py: 286, boxX: 782, boxY: 312, boxW: 204,
        label: { en: 'Evaporation', id: 'Evaporasi (Menguap)' },
        sub: { en: 'Sun heats ocean water', id: 'Surya uapkan air laut' },
        title: { en: '1. Evaporation (Evaporasi / Penguapan)', id: '1. Evaporasi (Penguapan Air Laut)' },
        desc: {
          en: 'Solar heat warms liquid ocean water until it turns into rising water vapor (leaving ocean salt behind so rain is freshwater)!',
          id: 'Panas Matahari menguapkan air laut naik ke udara (garam tertinggal di laut sehingga hujan turun sebagai air tawar)!',
        },
      },
    ]}
    bottomRibbon={{
      en: '♾️ Endless Cycle: 1. Evaporation (☀️) → 2. Condensation (☁️) → 3. Precipitation (🌧️) → 4. Runoff & 5. Infiltration (🌳)!',
      id: '♾️ Siklus Abadi: 1. Evaporasi (☀️) → 2. Kondensasi (☁️) → 3. Presipitasi (🌧️) → 4. Sungai & 5. Infiltrasi (🌳)!',
    }}
  />
);

// =========================================================================
// 6. CHAPTER 8 — 3D CUTAWAY PLANET EARTH AS A GIANT MAGNET
// =========================================================================
export const MagEarthFieldCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="🧭"
    headerTitle={{ en: '3D Cutaway Earth Magnetosphere — Tap Pins 1–4 to Explore!', id: 'Potongan 3D Magnet Raksasa Bumi — Ketuk Pin 1–4!' }}
    standardBadge="Merdeka IPAS Kls 5 Bab 3 • Cambridge 5Pf"
    imageHref="/images/diagrams/ch8-earth-magnet-3d.webp"
    bgClass="bg-[#0A1428]"
    darkBackdrop
    topTitlePill={{
      x: 245,
      w: 510,
      text: { en: '🌍 3D CUTAWAY: PLANET EARTH AS A GIANT MAGNET', id: '🌍 POTONGAN 3D: BUMI SEBAGAI MAGNET RAKSASA' },
      border: '#38BDF8',
      textFill: '#BAE6FD',
      bgFill: '#0F172A',
    }}
    defaultPinId="north"
    pins={[
      {
        id: 'north', num: 1, emoji: '🧭', color: '#2563EB',
        px: 506, py: 224, boxX: 14, boxY: 96, boxW: 214,
        label: { en: 'North Pole Secret', id: 'Rahasia Kutub Utara' },
        sub: { en: 'Acts like Magnetic S!', id: 'Kutub Selatan Magnet!' },
        title: { en: '1. Geographic North Pole = Magnetic South!', id: '1. Kutub Utara Geografis = Kutub Selatan Magnet!' },
        desc: {
          en: 'Because opposite poles attract, Earth’s Arctic North behaves like a BLUE Magnetic South pole — pulling every red North compass needle toward it!',
          id: 'Karena kutub tak senama tarik-menarik, Kutub Utara Bumi bersifat Kutub Selatan Magnet (biru) yang menarik jarum Utara kompas!',
        },
      },
      {
        id: 'shield', num: 2, emoji: '🛡️', color: '#0284C7',
        px: 240, py: 294, boxX: 14, boxY: 324, boxW: 214,
        label: { en: 'Magnetic Shield', id: 'Perisai Medan Magnet' },
        sub: { en: 'Blocks solar storms!', id: 'Tangkis badai Matahari!' },
        title: { en: '2. Magnetosphere Protective Loops', id: '2. Medan Magnet Pelindung (Magnetosfer)' },
        desc: {
          en: 'Invisible magnetic field lines loop far into space, deflecting harmful solar wind particles and creating glowing emerald polar Auroras!',
          id: 'Garis medan magnet melengkung jauh ke angkasa menangkis radiasi badai Matahari sekaligus membentuk cahaya Aurora indah di kutub!',
        },
      },
      {
        id: 'core', num: 3, emoji: '🌋', color: '#EA580C',
        px: 572, py: 300, boxX: 772, boxY: 96, boxW: 214,
        label: { en: 'Molten Iron Core', id: 'Inti Besi Cair Bumi' },
        sub: { en: 'Swirling dynamo power', id: 'Dinamo pembuat medan' },
        title: { en: '3. Swirling Molten Iron–Nickel Outer Core', id: '3. Inti Luar Besi–Nikel Cair yang Berputar' },
        desc: {
          en: 'Earth does not hold a literal metal bar — swirling hot liquid iron deep inside the outer core generates electric currents that power Earth’s magnetic field!',
          id: 'Bumi tidak punya batang magnet asli — arus besi cair panas yang berputar di inti luar menghasilkan medan magnet raksasa Bumi!',
        },
      },
      {
        id: 'south', num: 4, emoji: '🔴', color: '#DC2626',
        px: 488, py: 326, boxX: 772, boxY: 324, boxW: 214,
        label: { en: 'South Pole End', id: 'Ujung Kutub Selatan' },
        sub: { en: 'Acts like Magnetic N!', id: 'Kutub Utara Magnet!' },
        title: { en: '4. Geographic South Pole = Magnetic North!', id: '4. Kutub Selatan Geografis = Kutub Utara Magnet!' },
        desc: {
          en: 'Field lines emerge near Antarctica (RED Magnetic North end) and curve gracefully around the entire planet back into the Arctic!',
          id: 'Garis gaya magnet keluar dari sekitar Antarktika (kutub Utara magnet merah) lalu melengkung mengelilingi Bumi menuju Kutub Utara!',
        },
      },
    ]}
    bottomRibbon={{
      en: '🧭 Why Compasses Point North: Opposite Poles Attract — Red North Needle Pulls Toward Earth’s Magnetic South at the Arctic!',
      id: '🧭 Rahasia Kompas: Kutub Tak Senama Tarik-Menarik — Jarum Utara Kompas Ditarik Kutub Selatan Magnet di Utara Bumi!',
    }}
  />
);

// =========================================================================
// 7. CHAPTER 8 — 3D STUDIO MODEL: COPPER-COIL NAIL ELECTROMAGNET
// =========================================================================
export const MagElectromagnetCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="⚡"
    headerTitle={{ en: '3D Studio Electromagnet Lab — Tap Parts 1–4 to Inspect!', id: 'Model 3D Studio Elektromagnet — Ketuk Bagian 1–4!' }}
    standardBadge="Merdeka IPAS Kls 5 Bab 3 • Electromagnetism"
    imageHref="/images/diagrams/ch8-electromagnet-3d.webp"
    topTitlePill={{
      x: 240,
      w: 520,
      text: { en: '⚡ 3D ELECTROMAGNET: ELECTRICITY → MAGNETISM!', id: '⚡ ELEKTROMAGNET 3D: LISTRIK → MAGNET SEMENTARA!' },
      border: '#D97706',
      textFill: '#92400E',
    }}
    defaultPinId="coil"
    pins={[
      {
        id: 'battery', num: 1, emoji: '🔋', color: '#2563EB',
        px: 238, py: 332, boxX: 16, boxY: 74, boxW: 210, anchor: 'bottom',
        label: { en: 'Battery Cell', id: 'Sumber Baterai' },
        sub: { en: 'More cells = Stronger!', id: 'Tambah sel = Makin kuat!' },
        title: { en: '1. Battery Power Source (Sumber Arus DC)', id: '1. Baterai Sumber Arus Listrik' },
        desc: {
          en: 'Pushes electric current through the copper coil. Adding a second battery in series pushes stronger current and lifts MORE paperclips!',
          id: 'Mengalirkan arus listrik melewati kumparan tembaga. Menambah jumlah baterai memperbesar arus sehingga tarikan magnet makin kuat!',
        },
      },
      {
        id: 'coil', num: 2, emoji: '🌀', color: '#EA580C',
        px: 562, py: 222, boxX: 392, boxY: 64, boxW: 216, anchor: 'bottom',
        label: { en: 'Copper Coils', id: 'Lilitan Tembaga' },
        sub: { en: 'More turns = Stronger!', id: 'Lilitan rapat = Makin kuat!' },
        title: { en: '2. Tightly Wound Copper Wire Coils (Kumparan)', id: '2. Lilitan Kawat Tembaga Rapat' },
        desc: {
          en: 'Electric current circling tightly through many turns creates a focused magnetic field — doubling the turns dramatically boosts lifting strength!',
          id: 'Arus listrik yang mengalir memutar pada banyak lilitan menghasilkan medan magnet kuat — makin banyak lilitan, makin kuat magnetnya!',
        },
      },
      {
        id: 'tip', num: 3, emoji: '📎', color: '#059669',
        px: 822, py: 288, boxX: 774, boxY: 74, boxW: 210, anchor: 'bottom',
        label: { en: 'Iron Nail Core', id: 'Inti Paku Besi' },
        sub: { en: 'Lifts steel clips!', id: 'Menarik klip baja!' },
        title: { en: '3. Soft Iron Nail Core & Magnetized Tip', id: '3. Inti Paku Besi & Ujung Termagnetisasi' },
        desc: {
          en: 'The iron nail multiplies the coil’s magnetic field hundreds of times to lift steel paperclips — just like giant scrapyard cranes and Maglev trains!',
          id: 'Paku besi melipatgandakan kekuatan medan magnet hingga ratusan kali untuk menarik klip besi — prinsip derek rongsokan & kereta Maglev!',
        },
      },
      {
        id: 'switch', num: 4, emoji: '🔴', color: '#DC2626',
        px: 576, py: 392, boxX: 750, boxY: 422, boxW: 234,
        label: { en: 'ON/OFF Switch', id: 'Sakelar ON/OFF' },
        sub: { en: 'Switch OFF → Clips drop!', id: 'Matikan → Klip jatuh!' },
        title: { en: '4. Switch Control (Temporary Magnet!)', id: '4. Sakelar Pengendali (Magnet Sementara!)' },
        desc: {
          en: 'The superpower of an electromagnet: flip the switch OFF, electricity stops, magnetism vanishes, and the paperclips drop cleanly!',
          id: 'Keunggulan utama elektromagnet: saat sakelar diputus (OFF), arus listrik berhenti, sifat magnet hilang, dan klip langsung lepas!',
        },
      },
    ]}
    bottomRibbon={{
      en: '💡 3 Ways to Boost an Electromagnet: (1) More Wire Coils • (2) Stronger Battery Current • (3) Soft Iron Core Inside!',
      id: '💡 3 Cara Memperkuat Elektromagnet: (1) Perbanyak Lilitan • (2) Tambah Baterai • (3) Gunakan Inti Paku Besi!',
    }}
  />
);

// =========================================================================
// 8. CHAPTER 9 — 3D CUTAWAY HUMAN RESPIRATORY SYSTEM (LUNGS & ALVEOLI)
// =========================================================================
export const BodyLungsCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="🫁"
    headerTitle={{ en: '3D Cutaway Human Lungs & Alveoli — Tap Parts 1–6!', id: 'Potongan 3D Paru-Paru & Alveolus — Ketuk Bagian 1–6!' }}
    standardBadge="Cambridge 6Bs.02 • Merdeka IPAS Kls 5 Bab 5"
    imageHref="/images/diagrams/ch9-lungs-cutaway-3d.webp"
    topTitlePill={{
      x: 245,
      w: 510,
      text: { en: '🫁 3D CUTAWAY HUMAN RESPIRATORY SYSTEM', id: '🫁 POTONGAN 3D SISTEM PERNAPASAN MANUSIA' },
      border: '#0284C7',
      textFill: '#0C4A6E',
    }}
    defaultPinId="alveoli"
    pins={[
      {
        id: 'trachea', num: 1, emoji: '🌬️', color: '#0284C7',
        px: 500, py: 158, boxX: 16, boxY: 74, boxW: 212,
        label: { en: 'Trachea', id: 'Trakea (Tenggorokan)' },
        sub: { en: 'Ringed windpipe', id: 'Saluran cincin tulang rawan' },
        title: { en: '1. Trachea (Windpipe / Tenggorokan)', id: '1. Trakea (Batang Tenggorokan)' },
        desc: {
          en: 'Sturdy C-shaped cartilage rings hold the windpipe open 24/7 while tiny cilia sweep dust upward out of your airways!',
          id: 'Cincin tulang rawan menjaga saluran napas tetap terbuka, sementara rambut getar silia menyapu debu keluar!',
        },
      },
      {
        id: 'bronchi', num: 2, emoji: '🌿', color: '#0D9488',
        px: 486, py: 242, boxX: 16, boxY: 222, boxW: 212,
        label: { en: 'Main Bronchi', id: 'Bronkus Kiri & Kanan' },
        sub: { en: 'Splits into 2 lungs', id: 'Cabang ke 2 paru-paru' },
        title: { en: '2. Left & Right Main Bronchi (Bronkus)', id: '2. Bronkus Utama (Cabang Trakea)' },
        desc: {
          en: 'The windpipe forks into two main branches carrying clean filtered air smoothly into both the right and left lungs!',
          id: 'Trakea bercabang dua menjadi bronkus kanan dan kiri untuk menyalurkan udara bersih ke kedua paru-paru!',
        },
      },
      {
        id: 'pleura', num: 3, emoji: '🛡️', color: '#E11D48',
        px: 394, py: 326, boxX: 16, boxY: 370, boxW: 212,
        label: { en: 'Spongy Lungs', id: 'Paru-Paru Elastis' },
        sub: { en: 'Protected by ribcage', id: 'Dilindungi tulang rusuk' },
        title: { en: '3. Right (3 Lobes) & Left (2 Lobes) Lungs', id: '3. Paru Kanan (3 Lobus) & Kiri (2 Lobus)' },
        desc: {
          en: 'Your left lung is slightly smaller with 2 lobes to make cozy space for your beating heart, all shielded safely inside your ribcage!',
          id: 'Paru kiri sedikit lebih kecil (2 lobus) memberi ruang bagi jantung; keduanya dilindungi rapat oleh tulang rusuk!',
        },
      },
      {
        id: 'bronchioles', num: 4, emoji: '🌳', color: '#0891B2',
        px: 586, py: 274, boxX: 772, boxY: 74, boxW: 212,
        label: { en: 'Bronchioles', id: 'Bronkiolus' },
        sub: { en: 'Fine airway twigs', id: 'Ranting saluran halus' },
        title: { en: '4. Bronchioles (Airway Tree Branches)', id: '4. Bronkiolus (Cabang Halus Paru)' },
        desc: {
          en: 'Thousands of tiny turquoise airway twigs branch deep across the lung interior leading straight into microscopic alveoli!',
          id: 'Ribuan cabang ranting halus yang menyebarkan udara ke seluruh penjuru paru-paru menuju kantung alveolus!',
        },
      },
      {
        id: 'alveoli', num: 5, emoji: '🫧', color: '#EA580C',
        px: 626, py: 344, boxX: 772, boxY: 222, boxW: 212,
        label: { en: 'Alveoli Sacs', id: 'Alveolus (Pertukaran)' },
        sub: { en: 'O₂ in • CO₂ out!', id: 'Tukar O₂ ↔ CO₂!' },
        title: { en: '5. Alveoli Grape-Like Air Sacs (Alveolus)', id: '5. Alveolus (Kantung Udara Anggur)' },
        desc: {
          en: 'Over 300 million paper-thin air sacs wrapped in blood capillaries — Oxygen (O₂) jumps into blood while waste CO₂ exits to be exhaled!',
          id: 'Lebih dari 300 juta kantung tipis berkapiler darah tempat Oksigen (O₂) masuk ke darah dan gas buang CO₂ keluar!',
        },
      },
      {
        id: 'diaphragm', num: 6, emoji: '💪', color: '#DC2626',
        px: 534, py: 422, boxX: 772, boxY: 370, boxW: 212,
        label: { en: 'Diaphragm', id: 'Otot Diafragma' },
        sub: { en: 'Pulls down to inhale!', id: 'Mendatar saat hirup!' },
        title: { en: '6. Diaphragm Dome Muscle (Otot Diafragma)', id: '6. Otot Diafragma (Kubah Bawah Paru)' },
        desc: {
          en: 'When you INHALE, the diaphragm contracts and flattens downward pulling fresh air in; when you EXHALE, it relaxes upward pushing CO₂ out!',
          id: 'Saat MENGHIRUP, diafragma berkontraksi mendatar menarik udara masuk; saat MENGHEMBUS, ia melengkung naik mendorong CO₂ keluar!',
        },
      },
    ]}
    bottomRibbon={{
      en: '🌬️ Fresh Breath Journey: Nose → Trachea → Bronchi → Bronchioles → Alveoli (O₂ → Blood / CO₂ → Out!)',
      id: '🌬️ Jalur Napas: Hidung → Trakea → Bronkus → Bronkiolus → Alveolus (O₂ Masuk Darah / CO₂ Keluar!)',
    }}
  />
);

// =========================================================================
// 9. CHAPTER 9 — 3D CUTAWAY HUMAN DIGESTIVE SYSTEM
// =========================================================================
export const BodyDigestiveCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="🍎"
    headerTitle={{ en: '3D Cutaway Human Digestive Tract — Tap Organs 1–6!', id: 'Potongan 3D Sistem Pencernaan Manusia — Ketuk Organ 1–6!' }}
    standardBadge="Cambridge 5Bs.01 • Merdeka IPAS Kls 5 Bab 5"
    imageHref="/images/diagrams/ch9-digestive-cutaway-3d.webp"
    topTitlePill={{
      x: 245,
      w: 510,
      text: { en: '🍎 3D CUTAWAY HUMAN DIGESTIVE SYSTEM', id: '🍎 POTONGAN 3D SISTEM PENCERNAAN MANUSIA' },
      border: '#D97706',
      textFill: '#92400E',
    }}
    defaultPinId="stomach"
    pins={[
      {
        id: 'mouth', num: 1, emoji: '👄', color: '#E11D48',
        px: 468, py: 136, boxX: 16, boxY: 74, boxW: 214,
        label: { en: 'Mouth & Saliva', id: 'Mulut & Air Liur' },
        sub: { en: 'Teeth + Amylase enzyme', id: 'Gigi + Enzim Ptialin' },
        title: { en: '1. Mouth — Mechanical & Chemical Start', id: '1. Mulut — Pencernaan Mekanis & Kimiawi' },
        desc: {
          en: 'Teeth chew food into small bits (mechanical) while saliva amylase enzyme starts turning rice/bread starch into sweet glucose!',
          id: 'Gigi mengunyah makanan (mekanis) sementara enzim amilase/ptialin di air liur mulai mengubah nasi/pati menjadi gula!',
        },
      },
      {
        id: 'esophagus', num: 2, emoji: '⬇️', color: '#EA580C',
        px: 500, py: 230, boxX: 16, boxY: 222, boxW: 214,
        label: { en: 'Esophagus', id: 'Kerongkongan' },
        sub: { en: 'Peristalsis wave push', id: 'Gerak peristaltik turun' },
        title: { en: '2. Esophagus (Kerongkongan — Gerak Peristaltik)', id: '2. Kerongkongan (Esofagus)' },
        desc: {
          en: 'Rhythmic wave-like muscle squeezes (peristalsis) gently push chewed food straight down into the stomach — even if upside down!',
          id: 'Otot dinding kerongkongan meremas bergelombang (gerak peristaltik) mendorong makanan turun lancar menuju lambung!',
        },
      },
      {
        id: 'liver', num: 3, emoji: '🧪', color: '#92400E',
        px: 464, py: 314, boxX: 16, boxY: 370, boxW: 214,
        label: { en: 'Liver & Bile', id: 'Hati & Empedu' },
        sub: { en: 'Breaks down fats', id: 'Cerna lemak makanan' },
        title: { en: '3. Liver & Emerald Gallbladder (Hati & Empedu)', id: '3. Hati & Kantung Empedu' },
        desc: {
          en: 'The liver produces green bile (stored in the gallbladder) that emulsifies fatty oils into tiny droplets for easy digestion!',
          id: 'Hati menghasilkan cairan empedu (disimpan di kantung empedu hijau) untuk memecah lemak agar mudah dicerna!',
        },
      },
      {
        id: 'stomach', num: 4, emoji: '🥣', color: '#D97706',
        px: 534, py: 342, boxX: 770, boxY: 74, boxW: 214,
        label: { en: 'Stomach', id: 'Lambung (Asam HCl)' },
        sub: { en: 'Acid kills germs + Pepsin', id: 'Bunuh kuman + Pepsin' },
        title: { en: '4. Cutaway J-Shaped Stomach (Lambung)', id: '4. Potongan Lambung (Asam HCl & Enzim)' },
        desc: {
          en: 'Muscular ridges churn food with strong HCl acid (killing swallowed germs!) and pepsin enzyme to break down proteins!',
          id: 'Dinding berotot mengaduk makanan dengan asam lambung HCl (pembunuh kuman!) dan enzim pepsin pemecah protein!',
        },
      },
      {
        id: 'small', num: 5, emoji: '✨', color: '#15803D',
        px: 500, py: 422, boxX: 770, boxY: 222, boxW: 214,
        label: { en: 'Small Intestine', id: 'Usus Halus (Vili)' },
        sub: { en: 'Absorbs nutrients!', id: 'Menyerap sari makanan!' },
        title: { en: '5. Coiled Small Intestine (~6 Meters Long!)', id: '5. Usus Halus (±6 Meter — Penyerapan Sari!)' },
        desc: {
          en: 'Star nutrient absorber! Millions of microscopic finger-like VILLI soak digested vitamins, sugars, and proteins straight into the bloodstream!',
          id: 'Pusat penyerapan nutrisi! Jutaan jonjot halus VILI menyerap sari makanan hasil cerna langsung ke pembuluh darah!',
        },
      },
      {
        id: 'large', num: 6, emoji: '💧', color: '#0284C7',
        px: 556, py: 446, boxX: 770, boxY: 370, boxW: 214,
        label: { en: 'Large Intestine', id: 'Usus Besar (Kolon)' },
        sub: { en: 'Reabsorbs leftover water', id: 'Serap sisa air & serat' },
        title: { en: '6. Large Intestine / Colon (Usus Besar)', id: '6. Usus Besar (Penyerapan Air)' },
        desc: {
          en: 'Frames the small intestine, reabsorbing remaining water and minerals with helpful gut bacteria before waste exits cleanly!',
          id: 'Mengelilingi usus halus, menyerap kembali sisa air dan mineral dibantu bakteri baik sebelum sisa dibuang lewat anus!',
        },
      },
    ]}
    bottomRibbon={{
      en: '🍎 Food Journey: Mouth → Esophagus → Stomach (Acid) → Small Intestine (Nutrients!) → Large Intestine (Water) → Anus!',
      id: '🍎 Jalur Makanan: Mulut → Kerongkongan → Lambung (HCl) → Usus Halus (Sari Makanan!) → Usus Besar (Air) → Anus!',
    }}
  />
);

// =========================================================================
// 10. CHAPTER 9 — 3D CUTAWAY 4-CHAMBER HUMAN HEART & DOUBLE CIRCULATION
// =========================================================================
export const BodyHeartCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="❤️"
    headerTitle={{ en: '3D Cutaway 4-Chamber Human Heart — Tap Parts 1–6!', id: 'Potongan 3D Jantung 4 Ruang — Ketuk Bagian 1–6!' }}
    standardBadge="Cambridge 6Bs.01 • Double Circulation"
    imageHref="/images/diagrams/ch9-heart-cutaway-3d.webp"
    topTitlePill={{
      x: 245,
      w: 510,
      text: { en: '❤️ 3D CUTAWAY 4-CHAMBER HUMAN HEART', id: '❤️ POTONGAN 3D JANTUNG 4 RUANG MANUSIA' },
      border: '#DC2626',
      textFill: '#991B1B',
    }}
    defaultPinId="lvent"
    pins={[
      {
        id: 'ratrium', num: 1, emoji: '🔵', color: '#2563EB',
        px: 398, py: 294, boxX: 16, boxY: 74, boxW: 214,
        label: { en: 'Right Atrium', id: 'Serambi Kanan' },
        sub: { en: 'Receives CO₂ blood', id: 'Terima darah kaya CO₂' },
        title: { en: '1. Right Atrium (Serambi Kanan — Blue Side)', id: '1. Serambi Kanan (Sisi Biru / Miskin O₂)' },
        desc: {
          en: 'Receives oxygen-poor blood returning from the entire body via the Vena Cava and passes it down to the Right Ventricle!',
          id: 'Menerima darah kaya CO₂ (miskin oksigen) dari seluruh tubuh lewat pembuluh Vena lalu mengalirkan ke Bilik Kanan!',
        },
      },
      {
        id: 'valves', num: 2, emoji: '🚪', color: '#475569',
        px: 438, py: 364, boxX: 16, boxY: 222, boxW: 214,
        label: { en: 'Heart Valves', id: 'Katup Satu Arah' },
        sub: { en: 'Creates “lub-dub” beat!', id: 'Cegah darah balik arah!' },
        title: { en: '2. White One-Way Valves (Katup Jantung)', id: '2. Katup Jantung Satu Arah (Bunyi Lub-Dub!)' },
        desc: {
          en: 'Crisp white flap doors ensure blood flows STRICTLY one way — snapping shut cleanly to produce your “lub-dub” heartbeat!',
          id: 'Pintu katup putih menjaga aliran darah HANYA satu arah — bunyi menutupnya menghasilkan detak “lub-dub” jantungmu!',
        },
      },
      {
        id: 'rvent', num: 3, emoji: '🫁', color: '#1D4ED8',
        px: 472, py: 422, boxX: 16, boxY: 370, boxW: 214,
        label: { en: 'Right Ventricle', id: 'Bilik Kanan' },
        sub: { en: 'Pumps blood → Lungs!', id: 'Pompa darah → Paru!' },
        title: { en: '3. Right Ventricle (Bilik Kanan → Paru-Paru)', id: '3. Bilik Kanan (Pompa ke Paru-Paru)' },
        desc: {
          en: 'Squeezes oxygen-poor blood up through the blue Pulmonary Artery straight into the lungs to swap CO₂ for fresh Oxygen!',
          id: 'Memompa darah kaya CO₂ naik melalui Arteri Pulmonalis menuju paru-paru agar ditukar dengan Oksigen segar!',
        },
      },
      {
        id: 'aorta', num: 4, emoji: '🔴', color: '#DC2626',
        px: 486, py: 138, boxX: 770, boxY: 74, boxW: 214,
        label: { en: 'Aorta Artery', id: 'Pembuluh Aorta' },
        sub: { en: 'Largest artery → Body!', id: 'Nadi terbesar → Tubuh!' },
        title: { en: '4. Looping Red Aorta Arch (Arteri Terbesar)', id: '4. Aorta (Pembuluh Nadi Utama ke Seluruh Tubuh)' },
        desc: {
          en: 'The body’s largest high-pressure artery highway carrying bright oxygen-rich blood from the Left Ventricle to your brain, muscles, and toes!',
          id: 'Pembuluh nadi terbesar pengangkut darah bersih kaya oksigen dari Bilik Kiri menuju otak, otot, dan seluruh tubuh!',
        },
      },
      {
        id: 'latrium', num: 5, emoji: '✨', color: '#E11D48',
        px: 572, py: 248, boxX: 770, boxY: 222, boxW: 214,
        label: { en: 'Left Atrium', id: 'Serambi Kiri' },
        sub: { en: 'Receives fresh O₂!', id: 'Terima darah kaya O₂!' },
        title: { en: '5. Left Atrium (Serambi Kiri — Red Side)', id: '5. Serambi Kiri (Sisi Merah / Kaya O₂)' },
        desc: {
          en: 'Welcomes freshly oxygenated bright-red blood returning from the lungs and drops it smoothly into the powerful Left Ventricle!',
          id: 'Menerima darah bersih kaya oksigen yang baru pulang dari paru-paru lalu meneruskannya ke Bilik Kiri!',
        },
      },
      {
        id: 'lvent', num: 6, emoji: '💪', color: '#B91C1C',
        px: 594, py: 382, boxX: 770, boxY: 370, boxW: 214,
        label: { en: 'Left Ventricle', id: 'Bilik Kiri (Tebal!)' },
        sub: { en: 'Strongest body pump!', id: 'Pompa terkuat ke tubuh!' },
        title: { en: '6. Thick Muscular Left Ventricle (Bilik Kiri)', id: '6. Bilik Kiri (Dinding Otot Paling Tebal!)' },
        desc: {
          en: 'Notice its extra-thick muscular wall! It pumps oxygen-rich blood through the Aorta all the way across your entire body every second!',
          id: 'Perhatikan dinding ototnya yang paling tebal! Bilik Kiri memompa darah kaya O₂ ke seluruh tubuh lewat Aorta setiap detik!',
        },
      },
    ]}
    bottomRibbon={{
      en: '❤️ Double Circulation: Body (CO₂) → Right Heart → Lungs (Fresh O₂!) → Left Heart → Aorta → Whole Body!',
      id: '❤️ Peredaran Darah Ganda: Tubuh (CO₂) → Jantung Kanan → Paru (Tukar O₂!) → Jantung Kiri → Aorta → Seluruh Tubuh!',
    }}
  />
);

// =========================================================================
// 11. CHAPTER 10 — 3D MACRO CUTAWAY: ELECTRICAL CABLE (CONDUCTOR VS INSULATOR)
// =========================================================================
export const ElecCableCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="🔌"
    headerTitle={{ en: '3D Macro Cutaway Power Cable — Tap Layers 1–4!', id: 'Potongan Makro 3D Kabel Listrik — Ketuk Lapisan 1–4!' }}
    standardBadge="Cambridge 6Pe.02 • Conductors & Insulators"
    imageHref="/images/diagrams/ch10-cable-cutaway-3d.webp"
    topTitlePill={{
      x: 225,
      w: 550,
      text: { en: '🔌 3D CABLE CUTAWAY: COPPER CONDUCTOR + PVC INSULATOR', id: '🔌 POTONGAN 3D KABEL: KONDUKTOR TEMBAGA + ISOLATOR PVC' },
      border: '#D97706',
      textFill: '#92400E',
    }}
    defaultPinId="copper"
    pins={[
      {
        id: 'outer', num: 1, emoji: '🛡️', color: '#334155',
        px: 316, py: 266, boxX: 20, boxY: 66, boxW: 230, anchor: 'bottom',
        label: { en: 'Outer Rubber Jacket', id: 'Jaket Karet Luar' },
        sub: { en: 'INSULATOR protects hands!', id: 'ISOLATOR lindungi tangan!' },
        title: { en: '1. Outer Rubber / PVC Jacket (Isolator Luar)', id: '1. Jaket Karet / PVC Luar (Isolator)' },
        desc: {
          en: 'Thick flexible rubber-plastic insulator blocks electricity from escaping — keeping your fingers 100% safe when plugging in appliances!',
          id: 'Lapisan karet-plastik isolator tebal menahan arus listrik agar tidak bocor — menjaga tanganmu aman saat memegang kabel!',
        },
      },
      {
        id: 'sleeves', num: 2, emoji: '🎨', color: '#0284C7',
        px: 586, py: 226, boxX: 378, boxY: 66, boxW: 244, anchor: 'bottom',
        label: { en: 'Colored PVC Sleeves', id: 'Selubung PVC Warna' },
        sub: { en: 'Stops short circuits!', id: 'Cegah korsleting!' },
        title: { en: '2. Individual Colored Insulators (Live & Neutral)', id: '2. Selubung Isolator Warna-Warni (Fasa & Netral)' },
        desc: {
          en: 'Separate brown (Live) and blue (Neutral) plastic coatings keep the copper wires from touching and causing dangerous short circuits!',
          id: 'Lapisan plastik cokelat (Fasa) dan biru (Netral) memisahkan kabel tembaga agar tidak bersentuhan dan memicu korsleting!',
        },
      },
      {
        id: 'copper', num: 3, emoji: '⚡', color: '#EA580C',
        px: 742, py: 280, boxX: 744, boxY: 66, boxW: 236, anchor: 'bottom',
        label: { en: 'Copper Strands', id: 'Serat Tembaga' },
        sub: { en: 'Super CONDUCTOR metal!', id: 'Logam KONDUKTOR cepat!' },
        title: { en: '3. Braided Copper Core (Konduktor Tembaga)', id: '3. Inti Serat Tembaga (Konduktor Listrik)' },
        desc: {
          en: 'Copper metal is an outstanding electrical CONDUCTOR with super low resistance — letting electric current zip smoothly to bulbs and fans!',
          id: 'Logam tembaga adalah KONDUKTOR listrik unggul berhambatan sangat rendah — menghantarkan arus lancar menuju lampu dan alat rumah!',
        },
      },
      {
        id: 'earth', num: 4, emoji: '🌿', color: '#15803D',
        px: 588, py: 332, boxX: 360, boxY: 424, boxW: 280, anchor: 'top',
        label: { en: 'Yellow-Green Earth Wire', id: 'Kabel Ground (Kuning-Hijau)' },
        sub: { en: 'Safety ground path!', id: 'Pengaman arus bocor ke tanah!' },
        title: { en: '4. Yellow-Green Earth / Ground Safety Wire', id: '4. Kabel Pembumian / Ground (Kuning-Hijau)' },
        desc: {
          en: 'Special international safety wire that guides accidental stray current safely into the ground so metal appliances never shock you!',
          id: 'Kabel pengaman standar internasional yang menyalurkan arus bocor ke tanah agar bodi logam kulkas atau mesin cuci tidak menyetrum!',
        },
      },
    ]}
    bottomRibbon={{
      en: '⚡ Smart Safety Design: Copper CONDUCTOR inside moves electricity • PVC Rubber INSULATOR outside keeps people safe!',
      id: '⚡ Desain Cerdas & Aman: Tembaga KONDUKTOR di dalam mengalirkan listrik • Karet PVC ISOLATOR di luar melindungi kita!',
    }}
  />
);

// =========================================================================
// 12. CHAPTER 11 — 3D CUTAWAY VACUUM THERMOS FLASK (3 HEAT TRANSFER BLOCKERS)
// =========================================================================
export const SpaceHeatThermosCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => (
  <CutawayDiagramShell
    lang={lang}
    headerEmoji="🫖"
    headerTitle={{ en: '3D Cutaway Vacuum Thermos — How It Beats ALL 3 Heat Losses!', id: 'Potongan 3D Termos Vakum — Cara Menahan 3 Perpindahan Kalor!' }}
    standardBadge="Merdeka IPAS Kls 6 • Conduction, Convection & Radiation"
    imageHref="/images/diagrams/ch11-thermos-cutaway-3d.webp"
    topTitlePill={{
      x: 235,
      w: 530,
      text: { en: '🫖 3D VACUUM THERMOS: CONDUCTION • CONVECTION • RADIATION', id: '🫖 POTONGAN 3D TERMOS: KONDUKSI • KONVEKSI • RADIASI' },
      border: '#0284C7',
      textFill: '#0C4A6E',
    }}
    defaultPinId="vacuum"
    pins={[
      {
        id: 'lid', num: 1, emoji: '🔒', color: '#1E3A8A',
        px: 500, py: 102, boxX: 16, boxY: 74, boxW: 224,
        label: { en: 'Insulated Lid', id: 'Tutup Isolator Rapat' },
        sub: { en: 'Blocks CONVECTION!', id: 'Menahan KONVEKSI!' },
        title: { en: '1. Plastic Screw Lid & Silicone Seal (Tutup Isolator)', id: '1. Tutup Plastik & Karet Rapat (Penahan Konveksi)' },
        desc: {
          en: 'Traps warm rising steam inside so hot air cannot circulate out — stopping heat escape by CONVECTION and evaporation!',
          id: 'Mengunci uap panas agar udara panas tidak mengalir keluar — menghentikan hilangnya kalor secara KONVEKSI dan penguapan!',
        },
      },
      {
        id: 'vacuum', num: 2, emoji: '🌌', color: '#0284C7',
        px: 446, py: 256, boxX: 16, boxY: 222, boxW: 224,
        label: { en: 'Empty Vacuum Gap', id: 'Ruang Hampa (Vakum)' },
        sub: { en: '0 air → 0 Conduction!', id: 'Tanpa udara → 0 Konduksi!' },
        title: { en: '2. Double-Wall Vacuum Gap (Ruang Hampa Udara)', id: '2. Ruang Hampa Udara (Vakum) di Antara Dinding' },
        desc: {
          en: 'All air is pumped out between the walls! With ZERO particles inside the vacuum, heat cannot cross by CONDUCTION or CONVECTION!',
          id: 'Seluruh udara disedot keluar dari celah dinding ganda! Tanpa partikel udara, panas tidak bisa merambat lewat KONDUKSI maupun KONVEKSI!',
        },
      },
      {
        id: 'pad', num: 3, emoji: '🛡️', color: '#475569',
        px: 470, py: 486, boxX: 16, boxY: 370, boxW: 224,
        label: { en: 'Rubber Cushion', id: 'Bantalan Karet Bawah' },
        sub: { en: 'Insulator base support', id: 'Isolator penahan kaca' },
        title: { en: '3. Insulating Rubber Cushion Base (Bantalan Isolator)', id: '3. Bantalan Karet Isolator Penopang' },
        desc: {
          en: 'Cushions the fragile glass flask safely away from the metal outer wall while blocking conductive heat leaks downward!',
          id: 'Menahan botol kaca bagian dalam agar tidak menyentuh logam luar sekaligus mencegah perpindahan panas konduksi ke bawah!',
        },
      },
      {
        id: 'shell', num: 4, emoji: '✨', color: '#0D9488',
        px: 572, py: 204, boxX: 760, boxY: 74, boxW: 224,
        label: { en: 'Outer Steel Shell', id: 'Dinding Luar Pelindung' },
        sub: { en: 'Cool to touch outside!', id: 'Tetap dingin dipegang!' },
        title: { en: '4. Sturdy Outer Stainless Shell (Cangkang Luar)', id: '4. Cangkang Luar Baja Tahan Karat' },
        desc: {
          en: 'Protects the inner vacuum chamber from bumps — notice the outside feels cool even when boiling tea sits inches away!',
          id: 'Melindungi tabung vakum di dalam dari benturan — bagian luarnya tetap terasa sejuk meski teh di dalam sangat panas!',
        },
      },
      {
        id: 'silver', num: 5, emoji: '🪞', color: '#D97706',
        px: 544, py: 296, boxX: 760, boxY: 222, boxW: 224,
        label: { en: 'Silvered Mirror Wall', id: 'Dinding Kaca Perak' },
        sub: { en: 'Reflects RADIATION!', id: 'Pantulkan RADIASI!' },
        title: { en: '5. Shiny Silvered Inner Wall (Dinding Kaca Mengilap)', id: '5. Lapisan Kaca Perak Mengilap (Penahan Radiasi)' },
        desc: {
          en: 'Even though RADIATION waves can cross empty vacuum, the mirror-bright silver coating reflects infrared heat right back into your tea!',
          id: 'Meski gelombang RADIASI bisa menembus ruang hampa, lapisan perak mengilap memantulkan pancaran panas kembali ke dalam teh!',
        },
      },
      {
        id: 'tea', num: 6, emoji: '☕', color: '#EA580C',
        px: 500, py: 356, boxX: 760, boxY: 370, boxW: 224,
        label: { en: 'Hot Tea Inside', id: 'Teh Panas di Dalam' },
        sub: { en: 'Stays warm for hours!', id: 'Tetap panas berjam-jam!' },
        title: { en: '6. Trapped Thermal Energy (Kalor Terjaga Lama)', id: '6. Energi Panas Terjaga Berjam-Jam' },
        desc: {
          en: 'Works in reverse too! Pour icy water inside and the exact same 3 barriers stop outside heat from entering, keeping ice cold all day!',
          id: 'Berlaku sebaliknya juga! Jika diisi air es, 3 pelindung yang sama mencegah panas dari luar masuk sehingga minuman tetap dingin seharian!',
        },
      },
    ]}
    bottomRibbon={{
      en: '🔥 Genius Physics: Vacuum blocks Conduction & Convection • Silver Mirror reflects Radiation • Tight Lid traps rising Steam!',
      id: '🔥 Fisika Cerdas: Vakum tahan Konduksi & Konveksi • Cermin Perak pantulkan Radiasi • Tutup Rapat kunci uap panas!',
    }}
  />
);

// =========================================================================
// 13. CHAPTER 11 — 3D PLANETARIUM SOLAR SYSTEM (SUN + ALL 8 PLANETS!)
// =========================================================================
interface SolarBody {
  id: string;
  num: number;
  emoji: string;
  px: number;
  py: number;
  tagY: number;
  color: string;
  name: BiText;
  category: BiText;
  orbit: BiText;
  fact: BiText;
}

const SOLAR_BODIES: SolarBody[] = [
  {
    id: 'sun', num: 0, emoji: '☀️', px: 64, py: 282, tagY: 102, color: '#F59E0B',
    name: { en: 'The Sun', id: 'Matahari' },
    category: { en: 'G-Type Yellow Star (99.8% of System Mass)', id: 'Bintang Pusat (99,8% Massa Tata Surya)' },
    orbit: { en: 'Center anchor — gravity holds all 8 planets!', id: 'Pusat gravitasi pengikat seluruh 8 planet!' },
    fact: { en: 'Produces light & heat via nuclear fusion; sunlight takes 8 minutes 20 seconds to reach Earth!', id: 'Menghasilkan cahaya & panas; sinar Matahari butuh 8 menit 20 detik untuk tiba di Bumi!' },
  },
  {
    id: 'mercury', num: 1, emoji: '🪨', px: 180, py: 282, tagY: 348, color: '#94A3B8',
    name: { en: '1. Mercury', id: '1. Merkurius' },
    category: { en: 'Inner Rocky Planet • Smallest & Closest', id: 'Planet Dalam Berbatu • Terkecil & Terdekat' },
    orbit: { en: '88 Earth days (fastest orbit!)', id: '88 hari Bumi (revolusi tercepat!)' },
    fact: { en: 'No thick atmosphere to trap heat — scorching +430°C by day and freezing −180°C at night!', id: 'Hampir tanpa atmosfer sehingga sangat panas siang hari (+430°C) dan sangat beku malam hari (−180°C)!' },
  },
  {
    id: 'venus', num: 2, emoji: '🟡', px: 252, py: 282, tagY: 206, color: '#FBBF24',
    name: { en: '2. Venus', id: '2. Venus' },
    category: { en: 'Inner Rocky Planet • Hottest Planet!', id: 'Planet Dalam Berbatu • Planet Terpanas!' },
    orbit: { en: '225 Earth days • Spins backward (East→West)!', id: '225 hari Bumi • Rotasi berlawanan (Timur→Barat)!' },
    fact: { en: 'Thick CO₂ clouds create a runaway greenhouse effect (~465°C) — glowing bright as the Morning Star!', id: 'Awan CO₂ tebal memicu efek rumah kaca ekstrem (~465°C) — bersinar paling terang sebagai Bintang Kejora!' },
  },
  {
    id: 'earth', num: 3, emoji: '🌍', px: 338, py: 282, tagY: 364, color: '#38BDF8',
    name: { en: '3. Earth', id: '3. Bumi' },
    category: { en: 'Inner Rocky Planet • Only Known Life!', id: 'Planet Dalam Berbatu • Planet Kehidupan!' },
    orbit: { en: '365¼ days orbit • 24h spin • 23.5° tilt (Seasons!)', id: '365¼ hari revolusi • 24 jam rotasi • miring 23,5°!' },
    fact: { en: 'Liquid oceans, breathable O₂ atmosphere, protective magnetic shield, and 1 faithful Moon!', id: 'Memiliki air cair, atmosfer kaya O₂, perisai medan magnet, dan 1 satelit alami (Bulan)!' },
  },
  {
    id: 'mars', num: 4, emoji: '🔴', px: 422, py: 282, tagY: 212, color: '#EF4444',
    name: { en: '4. Mars', id: '4. Mars' },
    category: { en: 'Inner Rocky Planet • The Red Planet', id: 'Planet Dalam Berbatu • Planet Merah' },
    orbit: { en: '687 Earth days • 2 tiny moons (Phobos & Deimos)', id: '687 hari Bumi • 2 bulan kecil (Phobos & Deimos)' },
    fact: { en: 'Rusty iron-oxide dust paints Mars red — home to Olympus Mons, the tallest volcano in the Solar System!', id: 'Debu oksida besi membuat Mars tampak merah — rumah bagi Olympus Mons, gunung tertinggi di Tata Surya!' },
  },
  {
    id: 'jupiter', num: 5, emoji: '🟠', px: 530, py: 282, tagY: 386, color: '#FB923C',
    name: { en: '5. Jupiter', id: '5. Jupiter' },
    category: { en: 'Outer Gas Giant • Largest Planet!', id: 'Planet Luar Raksasa Gas • Terbesar!' },
    orbit: { en: '11.9 Earth years • Fastest 10-hour spin!', id: '11,9 tahun Bumi • Rotasi tercepat (~10 jam)!' },
    fact: { en: 'So massive over 1,300 Earths fit inside, with the Great Red Spot storm raging for centuries and 95+ moons!', id: 'Sangat raksasa (muat >1.300 Bumi) dengan badai Bintik Merah Besar dan lebih dari 95 bulan!' },
  },
  {
    id: 'saturn', num: 6, emoji: '🪐', px: 686, py: 282, tagY: 186, color: '#FDE047',
    name: { en: '6. Saturn', id: '6. Saturnus' },
    category: { en: 'Outer Gas Giant • Ringed Jewel!', id: 'Planet Luar Raksasa Gas • Bercincin Indah!' },
    orbit: { en: '29.5 Earth years • 140+ moons (Titan!)', id: '29,5 tahun Bumi • >140 bulan (termasuk Titan!)' },
    fact: { en: 'Its dazzling wide rings are made of billions of orbiting water-ice chunks and rocky dust!', id: 'Cincin lebarnya tersusun dari miliaran bongkahan es dan debu batuan yang mengorbit indah!' },
  },
  {
    id: 'uranus', num: 7, emoji: '🩵', px: 826, py: 282, tagY: 368, color: '#22D3EE',
    name: { en: '7. Uranus', id: '7. Uranus' },
    category: { en: 'Outer Ice Giant • Sideways Roller!', id: 'Planet Luar Raksasa Es • Berputar Miring 98°!' },
    orbit: { en: '84 Earth years • Tilted ~98° on its side!', id: '84 tahun Bumi • Poros miring ekstrem ~98°!' },
    fact: { en: 'Methane gas gives Uranus its pale ice-cyan glow, and it literally rolls sideways around the Sun!', id: 'Gas metana memberi warna biru es lembut, dan poros miringnya membuatnya menggelinding menyamping!' },
  },
  {
    id: 'neptune', num: 8, emoji: '🔵', px: 924, py: 282, tagY: 206, color: '#3B82F6',
    name: { en: '8. Neptune', id: '8. Neptunus' },
    category: { en: 'Outer Ice Giant • Farthest & Windiest!', id: 'Planet Luar Raksasa Es • Terjauh & Terkencang!' },
    orbit: { en: '165 Earth years (longest orbit!)', id: '165 tahun Bumi (revolusi terlama!)' },
    fact: { en: 'Deep royal-blue world whipped by supersonic winds over 2,000 km/h — the farthest major planet from the Sun!', id: 'Planet biru tua terjauh dari Matahari dengan hembusan angin supersonik lebih dari 2.000 km/jam!' },
  },
];

export const SpaceSolarSystemCutaway3D: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [selectedId, setSelectedId] = useState('earth');
  const body = SOLAR_BODIES.find((b) => b.id === selectedId) || SOLAR_BODIES[3];
  const txt = (b: BiText) => (lang === 'id' ? b.id : b.en);

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3 min-w-0 max-w-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🪐 <Bi inline lang={lang} text={{ en: '3D Planetarium Solar System — Tap the Sun or Any Planet 1–8!', id: 'Planetarium 3D Tata Surya — Ketuk Matahari atau Planet 1–8!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Merdeka IPAS Kls 6 Bab 5 • Cambridge 6ESs
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#070D1D] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <image
            href="/images/diagrams/ch11-solar-system-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Top Title Pill */}
          <rect x="235" y="10" width="530" height="36" rx="18" fill="#0F172A" fillOpacity="0.94" stroke="#FACC15" strokeWidth="2.5" />
          <text x="500" y="34" textAnchor="middle" fill="#FEF08A" fontSize="15.5" fontWeight="900">
            {lang === 'id' ? '🪐 MODEL 3D TATA SURYA: MATAHARI + 8 PLANET BERURUTAN' : '🪐 3D SOLAR SYSTEM: THE SUN + 8 PLANETS IN ORDER'}
          </text>

          {/* Asteroid Belt Divider (Inner Rocky vs Outer Gas/Ice Giants) */}
          <line x1="462" y1="62" x2="462" y2="494" stroke="#94A3B8" strokeOpacity="0.65" strokeWidth="2.2" strokeDasharray="6 7" />
          <rect x="130" y="58" width="316" height="28" rx="14" fill="#1E293B" fillOpacity="0.88" stroke="#F97316" strokeWidth="1.8" />
          <text x="288" y="77" textAnchor="middle" fill="#FED7AA" fontSize="12.5" fontWeight="900">
            {lang === 'id' ? '🪨 Planet Dalam Berbatu (1–4)' : '🪨 Inner Rocky Planets (1–4)'}
          </text>
          <rect x="480" y="58" width="356" height="28" rx="14" fill="#1E293B" fillOpacity="0.88" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="658" y="77" textAnchor="middle" fill="#BAE6FD" fontSize="12.5" fontWeight="900">
            {lang === 'id' ? '💨 Planet Luar Raksasa Gas & Es (5–8)' : '💨 Outer Gas & Ice Giants (5–8)'}
          </text>
          <rect x="394" y="458" width="136" height="24" rx="12" fill="#0F172A" fillOpacity="0.9" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="462" y="474" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="800">
            {lang === 'id' ? '☄️ Sabuk Asteroid' : '☄️ Asteroid Belt'}
          </text>

          {/* Interactive Non-Overlapping Planet Hotspots + Floating Tags */}
          {SOLAR_BODIES.map((b) => {
            const isAct = b.id === selectedId;
            const pillW = b.id === 'sun' ? 92 : 106;
            const pillX = Math.max(12, Math.min(1000 - pillW - 12, b.px - pillW / 2));
            return (
              <g key={b.id} onClick={() => setSelectedId(b.id)} className="cursor-pointer">
                {/* Invisible generous click hitbox over the 3D planet itself */}
                <circle
                  cx={b.px}
                  cy={b.py}
                  r={b.id === 'jupiter' ? 58 : b.id === 'saturn' ? 50 : 34}
                  fill="transparent"
                  stroke={isAct ? '#FDE047' : 'transparent'}
                  strokeWidth="3.2"
                  strokeDasharray={isAct ? '7 5' : undefined}
                />
                {/* Short stem to floating label pill */}
                <line
                  x1={b.px}
                  y1={b.tagY > b.py ? b.tagY - 14 : b.tagY + 14}
                  x2={b.px}
                  y2={b.tagY > b.py ? b.py + 28 : b.py - 28}
                  stroke={isAct ? '#FDE047' : b.color}
                  strokeOpacity="0.75"
                  strokeWidth="2"
                />
                <rect
                  x={pillX}
                  y={b.tagY - 14}
                  width={pillW}
                  height="28"
                  rx="14"
                  fill={isAct ? '#EE7B24' : '#0F172A'}
                  fillOpacity="0.94"
                  stroke={isAct ? '#FEF08A' : b.color}
                  strokeWidth={isAct ? 2.8 : 2}
                />
                <text
                  x={pillX + pillW / 2}
                  y={b.tagY + 5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="900"
                >
                  {txt(b.name)}
                </text>
              </g>
            );
          })}

          {/* Bottom Summary Ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#0F172A" fillOpacity="0.94" stroke="#FACC15" strokeWidth="1.6" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '🌟 Hafalan Urutan 8 Planet: Me-Ve-Bu-Ma (Berbatu) | Sabuk Asteroid | Ju-Sa-U-Ne (Raksasa Gas & Es)!'
              : '🌟 Memory Trick: My Very Educated Mother (Rocky) | Asteroid Belt | Just Served Us Noodles (Giants)!'}
          </text>
        </svg>
      </div>

      {/* Interactive Planet Inspector */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {SOLAR_BODIES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                selectedId === b.id ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              {b.emoji} {txt(b.name)}
            </button>
          ))}
        </div>
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933] space-y-1">
          <div className="font-fun font-bold text-sm text-[#1D476E]">
            {body.emoji} {txt(body.name)} — <span className="text-[#D95B24]"><Bi inline lang={lang} text={body.category} /></span>
          </div>
          <div className="text-xs font-bold text-[#0369A1]">
            🛸 <Bi inline lang={lang} text={body.orbit} />
          </div>
          <p className="text-xs sm:text-sm text-[#334155]">
            💡 <Bi inline lang={lang} text={body.fact} />
          </p>
        </div>
      </div>
    </div>
  );
};
