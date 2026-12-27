import React, { useState } from 'react';
import { LangMode } from '../types/curriculum';
import { Bi } from './CollageDecor';
import { IndoBiodiversity3DDiagram, IndoHistory3DDiagram, WorldContinents3DDiagram } from './IndonesiaWorldDiagrams';

interface DiagramProps {
  diagramId: string;
  lang: LangMode;
}

// =========================================================================
// 1. PLANT ORGANS: 3D SOIL CUTAWAY ROOTS + 3D STEM CUTAWAY + 3D LEAF VEINS
// =========================================================================
const PlantOrgansTypesDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [view, setView] = useState<'roots' | 'transport' | 'leaves'>('roots');
  const [rootPin, setRootPin] = useState<'taproot' | 'fibrous' | 'hairs'>('taproot');

  const ROOT_PINS = {
    taproot: {
      emoji: '🥕',
      title: { en: 'Dicot Taproot (Akar Tunggang)', id: 'Akar Tunggang (Dikotil)' },
      desc: {
        en: 'One thick central main root grows deep into subsoil to anchor tall woody trees (mango, teak, carrot, beans) and reach deep groundwater!',
        id: 'Satu akar utama besar menghujam dalam ke lapisan tanah untuk menopang pohon tinggi (mangga, jati, wortel, kacang) dan menjangkau air dalam!',
      },
    },
    fibrous: {
      emoji: '🌾',
      title: { en: 'Monocot Fibrous Roots (Akar Serabut)', id: 'Akar Serabut (Monokotil)' },
      desc: {
        en: 'Dozens of fine equal-sized roots fan outward near topsoil — great for gripping soil against erosion (rice, corn, grass, coconut)!',
        id: 'Puluhan serabut akar halus berukuran sama menyebar dekat permukaan tanah — hebat menahan erosi (padi, jagung, rumput, kelapa)!',
      },
    },
    hairs: {
      emoji: '💧',
      title: { en: 'Root Hairs & Soil Layers (Rambut Akar)', id: 'Rambut Akar & Lapisan Tanah' },
      desc: {
        en: 'Microscopic root hairs branch off both root types to multiply surface area and drink water + dissolved minerals from dark humus topsoil!',
        id: 'Rambut akar halus bercabang dari akar untuk memperluas bidang serap air & mineral dari lapisan tanah humus!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D5A20]">
          🖼️ <Bi inline lang={lang} text={{ en: '3D Cutaway Botanical Diagrams — Tap to Switch!', id: 'Diagram 3D Cutaway Botani — Ketuk untuk Ganti!' }} />
        </span>
        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'roots', label: { en: '🌱 3D Roots Cutaway', id: '🌱 3D Akar Cutaway' } },
            { id: 'transport', label: { en: '🎋 3D Xylem vs Phloem', id: '🎋 3D Xilem vs Floem' } },
            { id: 'leaves', label: { en: '🍃 4 Leaf Veins', id: '🍃 4 Tulang Daun' } },
          ] as const).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setView(t.id)}
              className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
                view === t.id ? 'bg-[#3A7D34] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#E5F6DF]'
              }`}
            >
              {lang === 'id' ? t.label.id : t.label.en}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: REAL 3D SOIL BLOCK CUTAWAY IMAGE + INTERACTIVE BILINGUAL OVERLAY */}
      {view === 'roots' && (
        <div className="space-y-2.5">
          <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#FAF8F2] shadow-inner">
            <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
              <image
                href="/images/diagrams/ch1-roots-3d.webp"
                x="0"
                y="0"
                width="1000"
                height="562"
                preserveAspectRatio="xMidYMid slice"
              />

              {/* Top Bilingual Title Pills */}
              <g onClick={() => setRootPin('taproot')} className="cursor-pointer">
                <rect x="78" y="8" width="380" height="36" rx="18" fill="#FFFDF7" fillOpacity="0.95" stroke="#1D5A20" strokeWidth="3" />
                <text x="268" y="32" textAnchor="middle" fill="#1D5A20" fontSize="18" fontWeight="900">
                  {lang === 'id' ? '🥕 AKAR TUNGGANG (Dikotil)' : '🥕 TAPROOT (Dicot Plants)'}
                </text>
              </g>

              <g onClick={() => setRootPin('fibrous')} className="cursor-pointer">
                <rect x="530" y="8" width="400" height="36" rx="18" fill="#FFFDF7" fillOpacity="0.95" stroke="#1D476E" strokeWidth="3" />
                <text x="730" y="32" textAnchor="middle" fill="#1D476E" fontSize="18" fontWeight="900">
                  {lang === 'id' ? '🌾 AKAR SERABUT (Monokotil)' : '🌾 FIBROUS ROOTS (Monocot)'}
                </text>
              </g>

              {/* Interactive Glowing Hotspot Pins on the 3D Cutaway */}
              <g onClick={() => setRootPin('taproot')} className="cursor-pointer">
                <circle cx="292" cy="395" r="24" fill="#F7CB3D" fillOpacity="0.35" className="animate-ping" />
                <circle cx="292" cy="395" r="16" fill={rootPin === 'taproot' ? '#EE7B24' : '#3A7D34'} stroke="#FFFFFF" strokeWidth="3.5" />
                <text x="292" y="401" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">1</text>
              </g>

              <g onClick={() => setRootPin('hairs')} className="cursor-pointer">
                <circle cx="378" cy="350" r="16" fill={rootPin === 'hairs' ? '#EE7B24' : '#224E7A'} stroke="#FFFFFF" strokeWidth="3.5" />
                <text x="378" y="356" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">2</text>
              </g>

              <g onClick={() => setRootPin('fibrous')} className="cursor-pointer">
                <circle cx="712" cy="388" r="24" fill="#38BDF8" fillOpacity="0.35" className="animate-ping" />
                <circle cx="712" cy="388" r="16" fill={rootPin === 'fibrous' ? '#EE7B24' : '#224E7A'} stroke="#FFFFFF" strokeWidth="3.5" />
                <text x="712" y="394" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">3</text>
              </g>

              {/* Clean Bottom Example Ribbons */}
              <rect x="86" y="516" width="390" height="36" rx="18" fill="#1F2933" fillOpacity="0.88" />
              <text x="281" y="539" textAnchor="middle" fill="#FEF3C7" fontSize="15" fontWeight="800">
                {lang === 'id' ? '1 Akar Utama Dalam • Mangga, Wortel, Kacang' : '1 Deep Main Root • Mango, Carrot, Beans'}
              </text>

              <rect x="524" y="516" width="390" height="36" rx="18" fill="#1F2933" fillOpacity="0.88" />
              <text x="719" y="539" textAnchor="middle" fill="#BAE6FD" fontSize="15" fontWeight="800">
                {lang === 'id' ? 'Serabut Halus Menyebar • Padi, Jagung, Kelapa' : 'Spreading Fine Web • Rice, Corn, Coconut'}
              </text>
            </svg>
          </div>

          {/* Interactive Pin Inspector Strip */}
          <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
              <span className="font-fun font-bold text-[#D95B24] mr-1.5">
                {ROOT_PINS[rootPin].emoji} {lang === 'id' ? ROOT_PINS[rootPin].title.id : ROOT_PINS[rootPin].title.en}:
              </span>
              <Bi inline lang={lang} text={ROOT_PINS[rootPin].desc} />
            </div>
            <div className="flex gap-1.5 shrink-0">
              {(['taproot', 'hairs', 'fibrous'] as const).map((k, idx) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setRootPin(k)}
                  className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                    rootPin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
                  }`}
                >
                  Pin {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VOLUMETRIC 3D CYLINDRICAL STEM CUTAWAY (XYLEM VS PHLOEM) */}
      {view === 'transport' && (
        <svg viewBox="0 0 760 290" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#FFFDF7] to-[#F3EEE0] select-none">
          <defs>
            <linearGradient id="stemBark3d" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1B4D24" />
              <stop offset="22%" stopColor="#439A46" />
              <stop offset="48%" stopColor="#7AD151" />
              <stop offset="78%" stopColor="#2F7A33" />
              <stop offset="100%" stopColor="#143D1B" />
            </linearGradient>
            <linearGradient id="stemCavity3d" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1A3B22" />
              <stop offset="50%" stopColor="#2D5A36" />
              <stop offset="100%" stopColor="#132D19" />
            </linearGradient>
            <linearGradient id="xylemGlass3d" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0369A1" />
              <stop offset="35%" stopColor="#7DD3FC" />
              <stop offset="65%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#075985" />
            </linearGradient>
            <linearGradient id="phloemGlass3d" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="35%" stopColor="#FEF08A" />
              <stop offset="65%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
            <radialGradient id="waterBead3d" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>
            <radialGradient id="sugarBead3d" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
            <filter id="soft3dShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#1F2933" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* Ground shadow under cylinder */}
          <ellipse cx="380" cy="248" rx="95" ry="15" fill="#1F2933" opacity="0.16" />

          {/* Main 3D Cylindrical Stem Body */}
          <g filter="url(#soft3dShadow)">
            {/* Back outer stem cylinder */}
            <path d="M294,52 L294,228 A86,22 0 0,0 466,228 L466,52 Z" fill="url(#stemBark3d)" stroke="#143D1B" strokeWidth="2.5" />

            {/* Cutaway Recessed Interior Chamber */}
            <path d="M312,72 L312,216 A68,17 0 0,0 448,216 L448,72 Z" fill="url(#stemCavity3d)" />
            {/* Cutaway thick green tissue edge highlights */}
            <path d="M312,72 L312,216" stroke="#BEF264" strokeWidth="4" />
            <path d="M448,72 L448,216" stroke="#86EFAC" strokeWidth="4" />

            {/* 3D Top Elliptical Cross-Section Rim */}
            <ellipse cx="380" cy="52" rx="86" ry="22" fill="#84CC16" stroke="#143D1B" strokeWidth="2.5" />
            <ellipse cx="380" cy="52" rx="72" ry="17" fill="#D9F99D" stroke="#4D7C0F" strokeWidth="1.5" />
            <ellipse cx="380" cy="52" rx="54" ry="12" fill="#ECFCCB" />

            {/* XYLEM 3D Translucent Glass Vessels (Left Half of Core) */}
            {[328, 352].map((vx) => (
              <g key={vx}>
                <rect x={vx} y="62" width="18" height="162" rx="9" fill="url(#xylemGlass3d)" stroke="#E0F2FE" strokeWidth="1.2" />
                {/* Specular glass reflection */}
                <line x1={vx + 5} y1="68" x2={vx + 5} y2="216" stroke="#FFFFFF" strokeWidth="2" opacity="0.65" />
              </g>
            ))}
            {/* Animated Upward Water Flow & 3D Droplets */}
            <line x1="349" y1="212" x2="349" y2="80" stroke="#E0F2FE" strokeWidth="4" strokeDasharray="8 8" className="animate-dash-flow" />
            <polygon points="339,86 359,86 349,66" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.5" />
            {[192, 152, 114].map((by, i) => (
              <circle key={i} cx={i % 2 === 0 ? 337 : 361} cy={by} r="6.5" fill="url(#waterBead3d)" />
            ))}

            {/* PHLOEM 3D Translucent Golden Sieve Vessels (Right Half of Core) */}
            {[390, 414].map((vx) => (
              <g key={vx}>
                <rect x={vx} y="62" width="18" height="162" rx="9" fill="url(#phloemGlass3d)" stroke="#FEF9C3" strokeWidth="1.2" />
                {/* Sieve plate rings */}
                <line x1={vx + 2} y1="115" x2={vx + 16} y2="115" stroke="#92400E" strokeWidth="2" strokeDasharray="3 2" />
                <line x1={vx + 2} y1="168" x2={vx + 16} y2="168" stroke="#92400E" strokeWidth="2" strokeDasharray="3 2" />
                <line x1={vx + 5} y1="68" x2={vx + 5} y2="216" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
              </g>
            ))}
            {/* Animated Downward Glucose Flow & 3D Sugar Beads */}
            <line x1="411" y1="76" x2="411" y2="206" stroke="#FEF9C3" strokeWidth="4" strokeDasharray="8 8" className="animate-dash-flow" />
            <polygon points="401,200 421,200 411,220" fill="#FEF08A" stroke="#92400E" strokeWidth="1.5" />
            {[94, 140, 184].map((by, i) => (
              <circle key={i} cx={i % 2 === 0 ? 399 : 423} cy={by} r="6.5" fill="url(#sugarBead3d)" />
            ))}

            {/* Bottom Cutaway Lip Collar */}
            <path d="M294,218 A86,22 0 0,0 466,218 L466,232 A86,22 0 0,1 294,232 Z" fill="url(#stemBark3d)" stroke="#143D1B" strokeWidth="2" />
          </g>

          {/* Leader Lines + Crisp Bilingual Callout Cards */}
          <line x1="252" y1="126" x2="326" y2="126" stroke="#0284C7" strokeWidth="3" />
          <circle cx="328" cy="126" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="18" y="64" width="236" height="130" rx="16" fill="#E3F1FA" stroke="#224E7A" strokeWidth="2.5" />
          <text x="136" y="92" textAnchor="middle" fill="#1D476E" fontSize="15" fontWeight="900">💧 XILEM (Xylem)</text>
          <text x="136" y="116" textAnchor="middle" fill="#0369A1" fontSize="12.5" fontWeight="800">
            {lang === 'id' ? 'Arah: NAIK ↑ (Satu Arah)' : 'Flow: UPWARD ↑ (One-Way)'}
          </text>
          <text x="136" y="140" textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="700">
            {lang === 'id' ? 'Memompa Air & Mineral' : 'Pumps Water & Minerals'}
          </text>
          <text x="136" y="159" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">
            {lang === 'id' ? 'dari Akar → menuju Daun' : 'from Roots → up to Leaves'}
          </text>
          <text x="136" y="180" textAnchor="middle" fill="#0284C7" fontSize="10.5" fontWeight="800">
            {lang === 'id' ? '(Pembuluh kayu di bagian dalam)' : '(Inner woody water vessels)'}
          </text>

          <line x1="508" y1="126" x2="434" y2="126" stroke="#D97706" strokeWidth="3" />
          <circle cx="432" cy="126" r="6" fill="#FDE047" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="506" y="64" width="236" height="130" rx="16" fill="#FFF3CC" stroke="#D97706" strokeWidth="2.5" />
          <text x="624" y="92" textAnchor="middle" fill="#9A3412" fontSize="15" fontWeight="900">🍬 FLOEM (Phloem)</text>
          <text x="624" y="116" textAnchor="middle" fill="#B45309" fontSize="12.5" fontWeight="800">
            {lang === 'id' ? 'Arah: Ke Seluruh Tubuh ↕' : 'Flow: All Organs ↕'}
          </text>
          <text x="624" y="140" textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="700">
            {lang === 'id' ? 'Menyalurkan Karbohidrat/Gula' : 'Delivers Glucose Sugar Food'}
          </text>
          <text x="624" y="159" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">
            {lang === 'id' ? 'hasil Fotosintesis dari Daun' : 'from Leaves to Roots & Fruit'}
          </text>
          <text x="624" y="180" textAnchor="middle" fill="#B45309" fontSize="10.5" fontWeight="800">
            {lang === 'id' ? '(Pembuluh tapis kulit batang)' : '(Outer sieve food tubes)'}
          </text>

          <rect x="130" y="254" width="500" height="28" rx="14" fill="#1F2933" />
          <text x="380" y="273" textAnchor="middle" fill="#F7CB3D" fontSize="12" fontWeight="800">
            {lang === 'id' ? '💡 Tips Ingat: Xilem = Air naik ↑ | Floem = Food (Makanan) ke seluruh tubuh ↕' : '💡 Memory Trick: Phloem starts with "F" sound → carries FOOD everywhere!'}
          </text>
        </svg>
      )}

      {/* TAB 3: VOLUMETRIC 3D-SHADED 4 LEAF VENATIONS BOTANICAL SHOWCASE */}
      {view === 'leaves' && (
        <svg viewBox="0 0 760 250" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#FFFDF7] to-[#F5F1E3] select-none">
          <defs>
            <linearGradient id="leafEmerald3d" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="35%" stopColor="#34A853" />
              <stop offset="100%" stopColor="#14532D" />
            </linearGradient>
            <linearGradient id="leafLime3d" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BEF264" />
              <stop offset="45%" stopColor="#4D9E2A" />
              <stop offset="100%" stopColor="#1B5E20" />
            </linearGradient>
            <linearGradient id="leafDeep3d" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="45%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <filter id="leafDrop3d" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="2" dy="6" stdDeviation="4" floodColor="#1F2933" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* Card 1: Menyirip (Pinnate — Mango Leaf) */}
          <g transform="translate(98, 102)" filter="url(#leafDrop3d)">
            <path d="M-74,10 Q-58,-44 10,-32 Q62,-22 76,-4 Q46,34 -14,34 Q-56,34 -74,10 Z" fill="url(#leafEmerald3d)" stroke="#14532D" strokeWidth="2.2" />
            <path d="M-84,14 Q-74,10 68,-3" fill="none" stroke="#ECFCCB" strokeWidth="3.2" strokeLinecap="round" />
            {[
              [-48, 8, -28, -22, -26, 28],
              [-26, 6, -2, -28, 0, 29],
              [-2, 3, 22, -24, 24, 24],
              [22, 0, 44, -17, 44, 15],
            ].map(([x1, y1, tx, ty, bx, by], idx) => (
              <g key={idx} stroke="#DCFCE7" strokeWidth="1.8" strokeLinecap="round" fill="none">
                <path d={`M${x1},${y1} Q${(x1 + tx) / 2},${y1 - 8} ${tx},${ty}`} />
                <path d={`M${x1},${y1} Q${(x1 + bx) / 2},${y1 + 8} ${bx},${by}`} />
              </g>
            ))}
          </g>
          <text x="98" y="185" textAnchor="middle" fill="#1D5A20" fontSize="13.5" fontWeight="900">1. Menyirip (Pinnate)</text>
          <text x="98" y="204" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
            {lang === 'id' ? 'Seperti sirip ikan' : 'Feather / fishbone ribs'}
          </text>
          <text x="98" y="222" textAnchor="middle" fill="#B84710" fontSize="11" fontWeight="800">Mangga, Jambu, Nangka</text>

          {/* Card 2: Menjari (Palmate — Cassava/Papaya) */}
          <g transform="translate(286, 108)" filter="url(#leafDrop3d)">
            <path d="M0,48 L0,22" stroke="#166534" strokeWidth="4.5" strokeLinecap="round" />
            {[-64, -32, 0, 32, 64].map((deg, idx) => {
              const len = idx === 2 ? 70 : idx === 1 || idx === 3 ? 62 : 48;
              return (
                <g key={deg} transform={`rotate(${deg} 0 18)`}>
                  <path
                    d={`M0,18 Q-14,${18 - len * 0.45} 0,${18 - len} Q14,${18 - len * 0.45} 0,18 Z`}
                    fill="url(#leafLime3d)"
                    stroke="#14532D"
                    strokeWidth="2"
                  />
                  <line x1="0" y1="18" x2="0" y2={18 - len + 6} stroke="#ECFCCB" strokeWidth="2" strokeLinecap="round" />
                </g>
              );
            })}
          </g>
          <text x="286" y="185" textAnchor="middle" fill="#1D5A20" fontSize="13.5" fontWeight="900">2. Menjari (Palmate)</text>
          <text x="286" y="204" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
            {lang === 'id' ? 'Seperti 5 jari tangan' : 'Radiates like hand fingers'}
          </text>
          <text x="286" y="222" textAnchor="middle" fill="#B84710" fontSize="11" fontWeight="800">Pepaya, Singkong, Jarak</text>

          {/* Card 3: Sejajar (Parallel — Rice/Corn) */}
          <g transform="translate(474, 102)" filter="url(#leafDrop3d)">
            <path d="M-74,28 Q-12,-46 76,-12 Q10,4 -74,28 Z" fill="url(#leafLime3d)" stroke="#14532D" strokeWidth="2.2" />
            <path d="M-66,24 Q-10,-32 68,-11" fill="none" stroke="#ECFCCB" strokeWidth="2.6" />
            <path d="M-62,25 Q-8,-22 60,-9" fill="none" stroke="#ECFCCB" strokeWidth="1.6" opacity="0.9" />
            <path d="M-56,26 Q-4,-12 50,-7" fill="none" stroke="#ECFCCB" strokeWidth="1.6" opacity="0.9" />
            <path d="M-48,26 Q0,-2 38,-4" fill="none" stroke="#ECFCCB" strokeWidth="1.4" opacity="0.85" />
          </g>
          <text x="474" y="185" textAnchor="middle" fill="#1D5A20" fontSize="13.5" fontWeight="900">3. Sejajar (Parallel)</text>
          <text x="474" y="204" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
            {lang === 'id' ? 'Garis lurus sejajar memanjang' : 'Straight side-by-side lines'}
          </text>
          <text x="474" y="222" textAnchor="middle" fill="#B84710" fontSize="11" fontWeight="800">Padi, Jagung, Kelapa</text>

          {/* Card 4: Melengkung (Curved — Betel/Sirih) */}
          <g transform="translate(662, 102)" filter="url(#leafDrop3d)">
            <path d="M0,48 L0,30" stroke="#065F46" strokeWidth="4" strokeLinecap="round" />
            <path d="M0,-48 C48,-24 58,24 0,34 C-58,24 -48,-24 0,-48 Z" fill="url(#leafDeep3d)" stroke="#064E3B" strokeWidth="2.2" />
            <line x1="0" y1="32" x2="0" y2="-44" stroke="#D1FAE5" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M0,26 Q34,2 0,-40 M0,26 Q-34,2 0,-40" fill="none" stroke="#A7F3D0" strokeWidth="2" />
            <path d="M0,28 Q18,2 0,-36 M0,28 Q-18,2 0,-36" fill="none" stroke="#D1FAE5" strokeWidth="1.6" />
          </g>
          <text x="662" y="185" textAnchor="middle" fill="#1D5A20" fontSize="13.5" fontWeight="900">4. Melengkung (Curved)</text>
          <text x="662" y="204" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
            {lang === 'id' ? 'Garis melengkung ke ujung' : 'Graceful arching veins'}
          </text>
          <text x="662" y="222" textAnchor="middle" fill="#B84710" fontSize="11" fontWeight="800">Sirih, Eceng Gondok</text>
        </svg>
      )}
    </div>
  );
};

// =========================================================================
// 2. PHOTOSYNTHESIS INSIDE A LEAF — 3D MACRO CUTAWAY (Lesson 2)
// =========================================================================
const LeafPhotosynthesisCutaway: React.FC<{ lang: LangMode }> = ({ lang }) => {
  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7] p-4 space-y-2">
      <div className="font-fun font-bold text-xs uppercase text-[#1D5A20]">
        🔬 <Bi inline lang={lang} text={{ en: '3D Leaf Cross-Section Cutaway: Chlorophyll & Stomata in Action!', id: 'Penampang 3D Cutaway Daun: Klorofil & Stomata Bekerja!' }} />
      </div>
      <svg viewBox="0 0 760 275" className="w-full h-auto rounded-xl border border-[#1F2933]/25 bg-gradient-to-b from-[#E0F2FE] via-[#F7FBEA] to-[#FAF5E8] select-none">
        <defs>
          <linearGradient id="sunBeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FDE047" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="cuticleTop" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#65A30D" />
            <stop offset="50%" stopColor="#A3E635" />
            <stop offset="100%" stopColor="#4D7C0F" />
          </linearGradient>
          <radialGradient id="chloro3d" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="55%" stopColor="#16A34A" />
            <stop offset="100%" stopColor="#14532D" />
          </radialGradient>
          <radialGradient id="o2Bubble3d" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#0284C7" />
          </radialGradient>
        </defs>

        {/* Sunbeams pouring onto leaf top */}
        <polygon points="150,8 270,8 345,84 190,84" fill="url(#sunBeamGrad)" />
        <polygon points="295,8 415,8 495,84 345,84" fill="url(#sunBeamGrad)" />
        <text x="278" y="32" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="900">
          ☀️ {lang === 'id' ? 'Energi Cahaya Matahari Masuk!' : 'Sunlight Energy Enters Leaf!'}
        </text>

        {/* 3D Leaf Slab Top Perspective Surface */}
        <polygon points="120,84 620,84 665,58 175,58" fill="url(#cuticleTop)" stroke="#14532D" strokeWidth="2.5" />
        {/* Front Cutaway Cross-Section Block */}
        <rect x="120" y="84" width="500" height="118" rx="4" fill="#DCFCE7" stroke="#14532D" strokeWidth="2.5" />
        {/* Right 3D Side Extrusion */}
        <polygon points="620,84 665,58 665,176 620,202" fill="#2E7D32" stroke="#14532D" strokeWidth="2.5" />

        {/* Upper Epidermis Band */}
        <rect x="122" y="86" width="496" height="16" fill="#BEF264" stroke="#4D7C0F" strokeWidth="1" />

        {/* Palisade Mesophyll Cells packed with 3D Chloroplasts! */}
        {[134, 178, 222, 266, 310, 442, 486, 530, 574].map((cx) => (
          <g key={cx}>
            <rect x={cx} y="106" width="38" height="62" rx="8" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.8" />
            <ellipse cx={cx + 12} cy="122" rx="7" ry="4.5" fill="url(#chloro3d)" />
            <ellipse cx={cx + 26} cy="134" rx="7" ry="4.5" fill="url(#chloro3d)" />
            <ellipse cx={cx + 14} cy="148" rx="7" ry="4.5" fill="url(#chloro3d)" />
            <ellipse cx={cx + 25} cy="158" rx="6.5" ry="4" fill="url(#chloro3d)" />
          </g>
        ))}

        {/* Center Cutaway Leaf Vein (Xylem Water IN + Phloem Sugar OUT!) */}
        <circle cx="394" cy="142" r="32" fill="#FEF9C3" stroke="#15803D" strokeWidth="2.5" />
        <circle cx="384" cy="136" r="11" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        <text x="384" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="900">H₂O</text>
        <circle cx="406" cy="148" r="11" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
        <text x="406" y="152" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="900">Gula</text>

        {/* Lower Epidermis with 2 Open Stomata Pores */}
        <rect x="122" y="182" width="108" height="18" fill="#86EFAC" stroke="#15803D" strokeWidth="1.2" />
        <rect x="278" y="182" width="166" height="18" fill="#86EFAC" stroke="#15803D" strokeWidth="1.2" />
        <rect x="492" y="182" width="126" height="18" fill="#86EFAC" stroke="#15803D" strokeWidth="1.2" />

        {/* Stoma 1 (CO₂ Entering) */}
        <ellipse cx="236" cy="191" rx="8" ry="11" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
        <ellipse cx="272" cy="191" rx="8" ry="11" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
        <path d="M254,248 L254,180" stroke="#475569" strokeWidth="4" strokeDasharray="5 4" className="animate-dash-flow" />
        <polygon points="246,186 262,186 254,172" fill="#475569" />
        <rect x="160" y="244" width="188" height="26" rx="13" fill="#E2E8F0" stroke="#334155" strokeWidth="1.8" />
        <text x="254" y="261" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="900">
          🌬️ CO₂ {lang === 'id' ? 'Masuk via Stomata ↑' : 'Enters Stomata ↑'}
        </text>

        {/* Stoma 2 (O₂ Exiting!) */}
        <ellipse cx="450" cy="191" rx="8" ry="11" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
        <ellipse cx="486" cy="191" rx="8" ry="11" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
        <circle cx="468" cy="212" r="10" fill="url(#o2Bubble3d)" />
        <circle cx="458" cy="233" r="8" fill="url(#o2Bubble3d)" />
        <circle cx="480" cy="238" r="11" fill="url(#o2Bubble3d)" />
        <rect x="386" y="244" width="194" height="26" rx="13" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
        <text x="483" y="261" textAnchor="middle" fill="#0369A1" fontSize="11.5" fontWeight="900">
          🫧 O₂ {lang === 'id' ? 'Keluar ke Udara ↓' : 'Released to Air ↓'}
        </text>

        {/* Right Callout for Chloroplasts */}
        <rect x="572" y="14" width="174" height="38" rx="10" fill="#FFFDF7" stroke="#15803D" strokeWidth="2" />
        <text x="659" y="31" textAnchor="middle" fill="#14532D" fontSize="11.5" fontWeight="900">
          🍃 {lang === 'id' ? 'Klorofil (Dapur Daun)' : 'Chlorophyll Engines'}
        </text>
        <text x="659" y="45" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">
          {lang === 'id' ? 'Menangkap sinar matahari!' : 'Trap sunlight inside cells!'}
        </text>
      </svg>
    </div>
  );
};

// =========================================================================
// 3. COMPLETE FLOWER ANATOMY — REAL 3D CUTAWAY + INTERACTIVE LABELS!
// =========================================================================
const FlowerAnatomyDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [selectedOrgan, setSelectedOrgan] = useState<'stamen' | 'petals' | 'sepals' | 'stigma' | 'ovary' | 'pedicel'>('ovary');

  const PARTS = {
    stamen: {
      emoji: '🌼',
      label: { en: 'Stamen (Benang Sari)', id: 'Benang Sari (Stamen)' },
      sub: { en: 'Male • Anther makes pollen', id: 'Jantan • Penghasil serbuk sari' },
      note: {
        en: 'The male reproductive organ! Its thin filament holds up the golden powdery ANTHER packed with pollen grains.',
        id: 'Alat kelamin jantan bunga! Tangkai sari menyangga kepala sari (anther) kuning penghasil serbuk sari.',
      },
      box: { x: 16, y: 112, w: 235, h: 68, fill: '#FEF9C3', stroke: '#D97706', titleColor: '#92400E' },
      target: { x: 441, y: 178 },
      lineStart: { x: 251, y: 146 },
    },
    petals: {
      emoji: '🌸',
      label: { en: 'Petals (Mahkota)', id: 'Mahkota (Petals)' },
      sub: { en: 'Bright colors attract bees', id: 'Warna cerah penarik serangga' },
      note: {
        en: 'Brightly colored, fragrant petals act like natural billboards inviting bees, butterflies & sunbirds to visit!',
        id: 'Mahkota bunga berwarna mencolok dan harum memikat lebah, kupu-kupu, serta burung madu untuk membantu penyerbukan!',
      },
      box: { x: 16, y: 218, w: 235, h: 68, fill: '#FFE4E6', stroke: '#E11D48', titleColor: '#9F1239' },
      target: { x: 326, y: 242 },
      lineStart: { x: 251, y: 252 },
    },
    sepals: {
      emoji: '🌿',
      label: { en: 'Sepals (Kelopak)', id: 'Kelopak (Sepals)' },
      sub: { en: 'Protects flower bud', id: 'Melindungi kuncup bunga' },
      note: {
        en: 'Tough green leaf-like sepals wrap tightly around the flower bud before it opens to shield delicate petals inside.',
        id: 'Kelopak hijau melingkupi bunga saat masih kuncup bagaikan perisai pelindung dari hujan dan serangga pengganggu.',
      },
      box: { x: 16, y: 342, w: 235, h: 68, fill: '#DCFCE7', stroke: '#16A34A', titleColor: '#166534' },
      target: { x: 392, y: 362 },
      lineStart: { x: 251, y: 376 },
    },
    stigma: {
      emoji: '✨',
      label: { en: 'Stigma & Style', id: 'Kepala & Tangkai Putik' },
      sub: { en: 'Sticky top catches pollen', id: 'Lengket penangkap serbuk sari' },
      note: {
        en: 'The sticky top pad (Stigma) catches pollen grains during Pollination; a pollen tube then grows down the Style toward the ovary!',
        id: 'Kepala putik (stigma) yang lengket menangkap serbuk sari saat penyerbukan lalu meneruskannya turun lewat tangkai putik!',
      },
      box: { x: 748, y: 92, w: 236, h: 68, fill: '#DCFCE7', stroke: '#15803D', titleColor: '#14532D' },
      target: { x: 510, y: 126 },
      lineStart: { x: 748, y: 126 },
    },
    ovary: {
      emoji: '🍎',
      label: { en: 'Ovary & Ovules', id: 'Bakal Buah & Bakal Biji' },
      sub: { en: 'Ovary→Fruit • Ovules→Seeds', id: 'Bakal buah→Buah • Biji→Biji!' },
      note: {
        en: 'Inside this sliced-open 3D green Ovary sit 6 pearl-yellow OVULES! After Fertilisation, ovules become SEEDS and the ovary swells into FRUIT!',
        id: 'Di dalam potongan 3D bakal buah hijau ini tersimpan 6 bakal biji! Usai pembuahan, bakal biji menjadi BIJI dan bakal buah membesar menjadi BUAH!',
      },
      box: { x: 748, y: 292, w: 236, h: 74, fill: '#E3F1FA', stroke: '#224E7A', titleColor: '#1D476E' },
      target: { x: 522, y: 332 },
      lineStart: { x: 748, y: 329 },
    },
    pedicel: {
      emoji: '🎋',
      label: { en: 'Pedicel (Tangkai)', id: 'Tangkai Bunga' },
      sub: { en: 'Connects flower to stem', id: 'Penopang bunga pada batang' },
      note: {
        en: 'The green stalk supports the blooming flower toward sunlight and delivers water & nutrients straight from the stem.',
        id: 'Tangkai menghubungkan bunga dengan batang serta menyalurkan air dan zat hara agar bunga tetap segar.',
      },
      box: { x: 748, y: 432, w: 236, h: 68, fill: '#FAF5E8', stroke: '#1F2933', titleColor: '#1F2933' },
      target: { x: 506, y: 468 },
      lineStart: { x: 748, y: 466 },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7] p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-fun font-bold text-xs uppercase text-[#B84710]">
          🌺 <Bi inline lang={lang} text={{ en: '3D Cutaway Flower Anatomy — Tap Any Label to Inspect!', id: 'Anatomi Bunga Sempurna 3D Cutaway — Ketuk Label untuk Detail!' }} />
        </div>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#FFE4E6] text-[#9F1239] border border-[#E11D48]/40">
          Cambridge 5Bs.01
        </span>
      </div>

      <div className="rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#FAF8F4]">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          {/* Museum-grade 3D Cutaway Flower Render */}
          <image
            href="/images/diagrams/ch1-flower-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Interactive Precision Callouts & Leader Lines */}
          {(Object.keys(PARTS) as Array<keyof typeof PARTS>).map((key) => {
            const p = PARTS[key];
            const active = selectedOrgan === key;
            return (
              <g
                key={key}
                onClick={() => setSelectedOrgan(key)}
                className="cursor-pointer"
              >
                {/* White Halo Leader Line + Colored Line */}
                <line
                  x1={p.lineStart.x}
                  y1={p.lineStart.y}
                  x2={p.target.x}
                  y2={p.target.y}
                  stroke="#FFFFFF"
                  strokeWidth={active ? 7 : 5}
                  strokeLinecap="round"
                />
                <line
                  x1={p.lineStart.x}
                  y1={p.lineStart.y}
                  x2={p.target.x}
                  y2={p.target.y}
                  stroke={active ? '#EE7B24' : '#1F2933'}
                  strokeWidth={active ? 3.5 : 2.2}
                  strokeLinecap="round"
                />
                {/* Target Pin Dot right on the 3D anatomy */}
                <circle
                  cx={p.target.x}
                  cy={p.target.y}
                  r={active ? 10 : 7}
                  fill={active ? '#EE7B24' : p.box.stroke}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />

                {/* Label Callout Box */}
                <rect
                  x={p.box.x}
                  y={p.box.y}
                  width={p.box.w}
                  height={p.box.h}
                  rx="14"
                  fill={p.box.fill}
                  stroke={active ? '#EE7B24' : p.box.stroke}
                  strokeWidth={active ? 4 : 2.5}
                />
                <text
                  x={p.box.x + p.box.w / 2}
                  y={p.box.y + 29}
                  textAnchor="middle"
                  fill={p.box.titleColor}
                  fontSize="16"
                  fontWeight="900"
                >
                  {p.emoji} {lang === 'id' ? p.label.id : p.label.en}
                </text>
                <text
                  x={p.box.x + p.box.w / 2}
                  y={p.box.y + 51}
                  textAnchor="middle"
                  fill="#334155"
                  fontSize="12.5"
                  fontWeight="700"
                >
                  {lang === 'id' ? p.sub.id : p.sub.en}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Selected Organ Inspector */}
      <div className="rounded-xl bg-[#FAF5E8] border-2 border-[#1F2933] px-4 py-3 text-xs sm:text-sm font-semibold text-[#1F2933]">
        <span className="font-fun font-bold text-[#D95B24] mr-1.5">
          {PARTS[selectedOrgan].emoji}{' '}
          {lang === 'id' ? PARTS[selectedOrgan].label.id : PARTS[selectedOrgan].label.en}:
        </span>
        <Bi inline lang={lang} text={PARTS[selectedOrgan].note} />
      </div>
    </div>
  );
};

// =========================================================================
// 4. 5-STAGE FLOWERING PLANT LIFE CYCLE — VOLUMETRIC 3D BOTANICAL DIORAMA
// =========================================================================
const PlantLifeCycleDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7] p-4 space-y-2">
      <div className="font-fun font-bold text-xs uppercase text-[#1D5A20]">
        🔄 <Bi inline lang={lang} text={{ en: '3D Botanical Life Cycle of Flowering Plants (Cambridge 5Bp.02)', id: 'Siklus Hidup 5 Tahap Tumbuhan Berbunga (Cambridge 5Bp.02)' }} />
      </div>
      <svg viewBox="0 0 760 310" className="w-full h-auto rounded-2xl border border-[#1F2933]/25 bg-gradient-to-b from-[#F4FAED] via-[#FFFDF7] to-[#F7F1DF] select-none">
        <defs>
          <radialGradient id="seed3d" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="60%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </radialGradient>
          <linearGradient id="soilMini3d" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5C3A21" />
            <stop offset="55%" stopColor="#8B5A2B" />
            <stop offset="100%" stopColor="#4A2E1A" />
          </linearGradient>
          <radialGradient id="apple3d" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FCA5A5" />
            <stop offset="55%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#991B1B" />
          </radialGradient>
          <filter id="nodeShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#1F2933" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Animated Emerald Cycle Orbit */}
        <ellipse cx="380" cy="155" rx="255" ry="96" fill="none" stroke="#3A7D34" strokeWidth="5" strokeDasharray="11 8" className="animate-dash-flow" />

        {/* Center Badge */}
        <g filter="url(#nodeShadow)">
          <rect x="292" y="126" width="176" height="58" rx="18" fill="#FFFDF7" stroke="#1F2933" strokeWidth="2.5" />
          <text x="380" y="150" textAnchor="middle" fill="#1D5A20" fontSize="13.5" fontWeight="900">
            {lang === 'id' ? 'SIKLUS HIDUP' : 'LIFE CYCLE'}
          </text>
          <text x="380" y="170" textAnchor="middle" fill="#D95B24" fontSize="12" fontWeight="800">
            {lang === 'id' ? 'Tumbuhan Berbunga ↻' : 'Flowering Plants ↻'}
          </text>
        </g>

        {/* STAGE 1: 3D Cutaway Bean Seed (Left) */}
        <g transform="translate(116, 152)" filter="url(#nodeShadow)">
          <rect x="-92" y="-50" width="184" height="100" rx="18" fill="#FFFDF7" stroke="#D97706" strokeWidth="2.5" />
          {/* 3D Cutaway Bean showing cotyledon + green embryo */}
          <ellipse cx="0" cy="-14" rx="26" ry="18" fill="url(#seed3d)" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="2" cy="-14" rx="19" ry="12" fill="#FEF9C3" />
          <path d="M-8,-14 Q2,-22 10,-10" fill="none" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <text x="0" y="20" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="900">
            {lang === 'id' ? '1. Biji (Seed)' : '1. Dormant Seed'}
          </text>
          <text x="0" y="37" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
            {lang === 'id' ? 'Embrio + Bekal Kotiledon' : 'Embryo + Cotyledon food'}
          </text>
        </g>

        {/* STAGE 2: 3D Cutaway Germinating Sprout (Top Left) */}
        <g transform="translate(268, 56)" filter="url(#nodeShadow)">
          <rect x="-94" y="-44" width="188" height="88" rx="18" fill="#FFFDF7" stroke="#16A34A" strokeWidth="2.5" />
          <rect x="-34" y="-12" width="68" height="18" rx="5" fill="url(#soilMini3d)" />
          <path d="M0,-12 Q-4,0 -10,4 M0,-12 Q4,-1 10,3" fill="none" stroke="#FDE68A" strokeWidth="2.5" />
          <path d="M0,-12 Q0,-28 8,-34" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="14" cy="-32" rx="8" ry="4" fill="#4ADE80" stroke="#15803D" strokeWidth="1.2" transform="rotate(-18 14 -32)" />
          <text x="0" y="20" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="900">
            {lang === 'id' ? '2. Perkecambahan' : '2. Germination'}
          </text>
          <text x="0" y="36" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
            {lang === 'id' ? 'Air + Hangat + O₂ (No Light!)' : 'Water + Warmth + O₂'}
          </text>
        </g>

        {/* STAGE 3: 3D Sunlit Young Seedling (Top Right) */}
        <g transform="translate(492, 56)" filter="url(#nodeShadow)">
          <rect x="-94" y="-44" width="188" height="88" rx="18" fill="#FFFDF7" stroke="#059669" strokeWidth="2.5" />
          <circle cx="48" cy="-26" r="10" fill="#FACC15" />
          <rect x="-26" y="-8" width="52" height="12" rx="4" fill="url(#soilMini3d)" />
          <line x1="0" y1="-8" x2="0" y2="-32" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="-14" cy="-22" rx="13" ry="6" fill="#34D399" stroke="#065F46" strokeWidth="1.4" transform="rotate(-24 -14 -22)" />
          <ellipse cx="14" cy="-24" rx="13" ry="6" fill="#22C55E" stroke="#065F46" strokeWidth="1.4" transform="rotate(24 14 -24)" />
          <text x="0" y="20" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="900">
            {lang === 'id' ? '3. Tumbuhan Muda' : '3. Seedling Growth'}
          </text>
          <text x="0" y="36" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
            {lang === 'id' ? 'Daun mulai fotosintesis!' : 'Leaves photosynthesize!'}
          </text>
        </g>

        {/* STAGE 4: 3D Flowering Adult + Bee Pollinator (Right) */}
        <g transform="translate(644, 152)" filter="url(#nodeShadow)">
          <rect x="-92" y="-50" width="184" height="100" rx="18" fill="#FFFDF7" stroke="#DB2777" strokeWidth="2.5" />
          {/* Miniature 3D Sunflower */}
          <g transform="translate(-8, -16)">
            {Array.from({ length: 10 }).map((_, i) => (
              <ellipse key={i} cx="0" cy="-16" rx="5" ry="10" fill="#FACC15" stroke="#B45309" strokeWidth="1" transform={`rotate(${i * 36})`} />
            ))}
            <circle r="10" fill="#78350F" stroke="#F59E0B" strokeWidth="1.5" />
          </g>
          <text x="34" y="-14" fontSize="18">🐝</text>
          <text x="0" y="20" textAnchor="middle" fill="#9D174D" fontSize="12" fontWeight="900">
            {lang === 'id' ? '4. Berbunga & Serbuk' : '4. Flowering & Pollination'}
          </text>
          <text x="0" y="37" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
            {lang === 'id' ? 'Penyerbukan → Pembuahan' : 'Pollination → Fertilisation'}
          </text>
        </g>

        {/* STAGE 5: 3D Cutaway Fruit & Dispersal (Bottom Center) */}
        <g transform="translate(380, 254)" filter="url(#nodeShadow)">
          <rect x="-126" y="-44" width="252" height="88" rx="18" fill="#FFFDF7" stroke="#E11D48" strokeWidth="2.5" />
          {/* 3D Cutaway Red Fruit revealing 2 seeds */}
          <circle cx="-42" cy="-14" r="18" fill="url(#apple3d)" stroke="#991B1B" strokeWidth="1.5" />
          <ellipse cx="-42" cy="-14" rx="12" ry="14" fill="#FEF9C3" />
          <ellipse cx="-46" cy="-14" rx="2.5" ry="4" fill="#78350F" />
          <ellipse cx="-38" cy="-14" rx="2.5" ry="4" fill="#78350F" />
          {/* Floating Wind Parachute Seed */}
          <path d="M22,-28 Q34,-34 46,-28 M34,-31 L34,-12" stroke="#64748B" strokeWidth="1.8" fill="none" />
          <ellipse cx="34" cy="-9" rx="3" ry="5" fill="#92400E" />
          <text x="0" y="20" textAnchor="middle" fill="#9F1239" fontSize="12" fontWeight="900">
            {lang === 'id' ? '5. Buah & Penyebaran Biji' : '5. Fruit & Seed Dispersal'}
          </text>
          <text x="0" y="36" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">
            {lang === 'id' ? 'Angin, Air, Hewan & Letupan!' : 'Wind, Water, Animals & Burst!'}
          </text>
        </g>
      </svg>
    </div>
  );
};

// =========================================================================
// 5. CHAPTER 2 — 3D CUTAWAY PARTICLE MODEL TRIO (SOLID, LIQUID & GAS)
// =========================================================================
const MatterParticles3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [selected, setSelected] = useState<'solid' | 'liquid' | 'gas'>('solid');

  const META = {
    solid: {
      emoji: '🧊',
      title: { en: 'SOLID (Zat Padat)', id: 'ZAT PADAT (Solid)' },
      desc: {
        en: 'Particles pack tightly in rigid 3D lattice rows and only vibrate in place → Fixed shape, fixed volume, cannot be compressed!',
        id: 'Partikel tersusun sangat rapat teratur dalam kisi 3D dan hanya bergetar di tempat → Bentuk tetap, volume tetap, tidak bisa dimampatkan!',
      },
    },
    liquid: {
      emoji: '💧',
      title: { en: 'LIQUID (Zat Cair)', id: 'ZAT CAIR (Liquid)' },
      desc: {
        en: 'Particles remain close together yet slide & roll smoothly past one another → Flows to fit its container while keeping a fixed volume!',
        id: 'Partikel tetap berdekatan namun saling meluncur bebas → Mengalir mengikuti bentuk wadah dengan volume tetap!',
      },
    },
    gas: {
      emoji: '💨',
      title: { en: 'GAS (Zat Gas)', id: 'ZAT GAS (Gas)' },
      desc: {
        en: 'Particles zoom rapidly far apart with huge empty gaps between them → Fills any room and can be squeezed (compressed) easily!',
        id: 'Partikel melesat bebas berjauhan dengan ruang kosong besar di antaranya → Mengisi seluruh ruang dan mudah dimampatkan!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          ⚛️ <Bi inline lang={lang} text={{ en: '3D Cutaway Particle Chambers — Tap Any State to Inspect!', id: 'Tabung 3D Cutaway Model Partikel — Ketuk Wujud untuk Detail!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Cambridge 4Cm.02
        </span>
      </div>

      <svg viewBox="0 0 780 285" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#FFFDF7] to-[#EEF4F8] select-none">
        <defs>
          <linearGradient id="ch2Glass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.45" />
            <stop offset="20%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#E2E8F0" stopOpacity="0.18" />
            <stop offset="88%" stopColor="#BAE6FD" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="ch2IceBall" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#0369A1" />
          </radialGradient>
          <radialGradient id="ch2LiqBall" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="48%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </radialGradient>
          <radialGradient id="ch2GasBall" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#EA580C" />
          </radialGradient>
          <filter id="ch2Shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#1E293B" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* CHAMBER 1: SOLID */}
        <g onClick={() => setSelected('solid')} className="cursor-pointer" filter="url(#ch2Shadow)">
          <rect x="24" y="14" width="224" height="256" rx="20" fill={selected === 'solid' ? '#E3F1FA' : '#FFFFFF'} stroke={selected === 'solid' ? '#EE7B24' : '#1F2933'} strokeWidth={selected === 'solid' ? 3.5 : 2} />
          <text x="136" y="42" textAnchor="middle" fill="#1D476E" fontSize="15" fontWeight="900">🧊 SOLID (Padat)</text>
          {/* 3D Glass Beaker */}
          <ellipse cx="136" cy="70" rx="68" ry="12" fill="#E0F2FE" stroke="#64748B" strokeWidth="2" />
          <path d="M68,70 L68,214 A68,12 0 0,0 204,214 L204,70 Z" fill="url(#ch2Glass)" stroke="#64748B" strokeWidth="2" />
          {/* 3D Isometric Ice Cube inside */}
          <polygon points="88,118 176,118 190,104 102,104" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="88" y="118" width="88" height="92" rx="6" fill="#BAE6FD" fillOpacity="0.48" stroke="#0284C7" strokeWidth="2" />
          {/* Tight 4x4 Solid Lattice Spheres */}
          {Array.from({ length: 16 }).map((_, i) => (
            <circle key={i} cx={102 + (i % 4) * 20} cy={132 + Math.floor(i / 4) * 20} r="8.5" fill="url(#ch2IceBall)" stroke="#0C4A6E" strokeWidth="0.9" />
          ))}
          <rect x="76" y="76" width="8" height="128" rx="4" fill="#FFFFFF" opacity="0.45" />
          <text x="136" y="252" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="800">
            {lang === 'id' ? 'Rapat • Bentuk & Volume Tetap' : 'Locked Rows • Fixed Shape'}
          </text>
        </g>

        {/* CHAMBER 2: LIQUID */}
        <g onClick={() => setSelected('liquid')} className="cursor-pointer" filter="url(#ch2Shadow)">
          <rect x="278" y="14" width="224" height="256" rx="20" fill={selected === 'liquid' ? '#E3F1FA' : '#FFFFFF'} stroke={selected === 'liquid' ? '#EE7B24' : '#1F2933'} strokeWidth={selected === 'liquid' ? 3.5 : 2} />
          <text x="390" y="42" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="900">💧 LIQUID (Cair)</text>
          <ellipse cx="390" cy="70" rx="68" ry="12" fill="#E0F2FE" stroke="#64748B" strokeWidth="2" />
          <path d="M322,70 L322,214 A68,12 0 0,0 458,214 L458,70 Z" fill="url(#ch2Glass)" stroke="#64748B" strokeWidth="2" />
          {/* Flowing Liquid Volume + Meniscus */}
          <path d="M325,134 L325,213 A65,11 0 0,0 455,213 L455,134 Z" fill="#38BDF8" fillOpacity="0.38" />
          <ellipse cx="390" cy="134" rx="65" ry="10" fill="#7DD3FC" fillOpacity="0.6" stroke="#0284C7" strokeWidth="1.5" />
          {/* Close Sliding Liquid Spheres */}
          {[
            [342, 152], [368, 148], [394, 154], [420, 149], [440, 158],
            [338, 176], [363, 172], [388, 179], [414, 173], [438, 180],
            [346, 200], [372, 204], [398, 201], [424, 203],
          ].map(([lx, ly], i) => (
            <circle key={i} cx={lx} cy={ly} r="8.5" fill="url(#ch2LiqBall)" stroke="#1E3A8A" strokeWidth="0.9" className="animate-pulse" />
          ))}
          <rect x="330" y="76" width="8" height="128" rx="4" fill="#FFFFFF" opacity="0.45" />
          <text x="390" y="252" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="800">
            {lang === 'id' ? 'Meluncur • Mengikuti Wadah' : 'Sliding Close • Fits Cup'}
          </text>
        </g>

        {/* CHAMBER 3: GAS */}
        <g onClick={() => setSelected('gas')} className="cursor-pointer" filter="url(#ch2Shadow)">
          <rect x="532" y="14" width="224" height="256" rx="20" fill={selected === 'gas' ? '#FFF8D6' : '#FFFFFF'} stroke={selected === 'gas' ? '#EE7B24' : '#1F2933'} strokeWidth={selected === 'gas' ? 3.5 : 2} />
          <text x="644" y="42" textAnchor="middle" fill="#B45309" fontSize="15" fontWeight="900">💨 GAS (Gas)</text>
          {/* Sealed 3D Glass Jar with Lid */}
          <ellipse cx="644" cy="70" rx="68" ry="12" fill="#FEF08A" fillOpacity="0.45" stroke="#B45309" strokeWidth="2.5" />
          <path d="M576,70 L576,214 A68,12 0 0,0 712,214 L712,70 Z" fill="url(#ch2Glass)" stroke="#64748B" strokeWidth="2" />
          {/* Fast Zooming Gas Spheres with Motion Trails */}
          {[
            [604, 104, -14, 10], [678, 108, 14, 10], [634, 138, -12, 10],
            [688, 162, 12, 8], [598, 178, -10, 10], [652, 198, 14, -8],
          ].map(([gx, gy, dx, dy], i) => (
            <g key={i} className="animate-pulse">
              <line x1={gx} y1={gy} x2={gx + dx} y2={gy + dy} stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
              <circle cx={gx} cy={gy} r="8" fill="url(#ch2GasBall)" stroke="#9A3412" strokeWidth="1" />
            </g>
          ))}
          <rect x="584" y="76" width="8" height="128" rx="4" fill="#FFFFFF" opacity="0.45" />
          <text x="644" y="252" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="800">
            {lang === 'id' ? 'Berjauhan • Mudah Ditekan' : 'Far Apart • Compressible!'}
          </text>
        </g>
      </svg>

      {/* Interactive Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] px-4 py-3 text-xs sm:text-sm font-semibold text-[#1F2933]">
        <span className="font-fun font-bold text-[#D95B24] mr-1.5">
          {META[selected].emoji} {lang === 'id' ? META[selected].title.id : META[selected].title.en}:
        </span>
        <Bi inline lang={lang} text={META[selected].desc} />
      </div>
    </div>
  );
};

// =========================================================================
// 6. CHAPTER 2 — INTERACTIVE 3D 6-WAY PHASE-CHANGE TRIANGLE
// =========================================================================
const MatterPhaseTriangleDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type PhaseKey = 'melt' | 'freeze' | 'evap' | 'cond' | 'subl' | 'depos';
  const [active, setActive] = useState<PhaseKey>('melt');

  const CHANGES: Record<PhaseKey, { heat: 'add' | 'remove'; label: { en: string; id: string }; example: { en: string; id: string } }> = {
    melt: { heat: 'add', label: { en: '🔥 Melting (Mencair)', id: '🔥 Mencair (Padat → Cair)' }, example: { en: 'Solid absorbs heat → Ice cube melts at 0°C, butter & chocolate melt!', id: 'Zat padat menyerap kalor → Es mencair di 0°C, mentega & cokelat meleleh!' } },
    freeze: { heat: 'remove', label: { en: '❄️ Freezing (Membeku)', id: '❄️ Membeku (Cair → Padat)' }, example: { en: 'Liquid releases heat → Water freezes at 0°C, melted wax & jelly harden!', id: 'Zat cair melepas kalor → Air membeku di 0°C, lilin & agar-agar mengeras!' } },
    evap: { heat: 'add', label: { en: '🔥 Evaporation (Menguap)', id: '🔥 Menguap (Cair → Gas)' }, example: { en: 'Liquid absorbs heat → Wet clothes dry in sun; pure water boils at 100°C!', id: 'Zat cair menyerap kalor → Jemuran mengering; air murni mendidih di 100°C!' } },
    cond: { heat: 'remove', label: { en: '❄️ Condensation (Mengembun)', id: '❄️ Mengembun (Gas → Cair)' }, example: { en: 'Gas releases heat → Morning dew on leaves, sky clouds & drops outside iced glass!', id: 'Gas melepas kalor → Embun pagi di daun, awan & titik air di luar gelas es!' } },
    subl: { heat: 'add', label: { en: '🔥 Sublimation (Menyublim)', id: '🔥 Menyublim (Padat → Gas)' }, example: { en: 'Solid jumps straight to Gas → Camphor mothballs (kapur barus) & dry ice fog!', id: 'Padat langsung jadi Gas → Kapur barus di lemari mengecil & asap es kering!' } },
    depos: { heat: 'remove', label: { en: '❄️ Deposition (Mengkristal)', id: '❄️ Mengkristal (Gas → Padat)' }, example: { en: 'Gas crystallizes straight to Solid → White freezer frost & snowflakes in cold clouds!', id: 'Gas langsung jadi kristal Padat → Bunga es di dinding freezer & butiran salju!' } },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🔺 <Bi inline lang={lang} text={{ en: 'Interactive 6-Way Phase-Change Triangle — Tap Any Process!', id: 'Segitiga 6 Perubahan Wujud Interaktif — Ketuk Prosesnya!' }} />
        </span>
        <div className="flex items-center gap-2 text-[11px] font-fun font-bold">
          <span className="px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#991B1B] border border-[#DC2626]/50">🔥 {lang === 'id' ? 'Menyerap Kalor' : 'Adding Heat'}</span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] border border-[#0284C7]/50">❄️ {lang === 'id' ? 'Melepas Kalor' : 'Removing Heat'}</span>
        </div>
      </div>

      <svg viewBox="0 0 760 325" className="w-full h-auto rounded-2xl border border-[#1F2933]/25 bg-gradient-to-b from-[#F5FAFE] via-[#FFFDF7] to-[#FAF5E8] select-none">
        <defs>
          <radialGradient id="triIce" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#0284C7" />
          </radialGradient>
          <radialGradient id="triWater" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="55%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </radialGradient>
          <radialGradient id="triGas" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="60%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </radialGradient>
          <filter id="triShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#1F2933" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* LEFT EDGE: SOLID <-> GAS (Sublimation / Deposition) */}
        <line x1="176" y1="214" x2="318" y2="74" stroke="#EA580C" strokeWidth={active === 'subl' ? 6 : 3.5} strokeDasharray="8 6" className="animate-dash-flow" />
        <line x1="336" y1="90" x2="196" y2="228" stroke="#0284C7" strokeWidth={active === 'depos' ? 6 : 3.5} strokeDasharray="8 6" className="animate-dash-flow" />

        {/* RIGHT EDGE: LIQUID <-> GAS (Evaporation / Condensation) */}
        <line x1="584" y1="214" x2="442" y2="74" stroke="#EA580C" strokeWidth={active === 'evap' ? 6 : 3.5} strokeDasharray="8 6" className="animate-dash-flow" />
        <line x1="424" y1="90" x2="564" y2="228" stroke="#0284C7" strokeWidth={active === 'cond' ? 6 : 3.5} strokeDasharray="8 6" className="animate-dash-flow" />

        {/* BOTTOM EDGE: SOLID <-> LIQUID (Melting / Freezing) */}
        <line x1="215" y1="252" x2="545" y2="252" stroke="#EA580C" strokeWidth={active === 'melt' ? 6 : 3.5} strokeDasharray="8 6" className="animate-dash-flow" />
        <line x1="545" y1="286" x2="215" y2="286" stroke="#0284C7" strokeWidth={active === 'freeze' ? 6 : 3.5} strokeDasharray="8 6" className="animate-dash-flow" />

        {/* 3 SCULPTED 3D STATE NODES */}
        {/* TOP: GAS */}
        <g transform="translate(380, 58)" filter="url(#triShadow)">
          <rect x="-86" y="-42" width="172" height="84" rx="22" fill="#FFFDF7" stroke="#D97706" strokeWidth="3" />
          <circle cx="-18" cy="-8" r="16" fill="url(#triGas)" opacity="0.85" />
          <circle cx="4" cy="-14" r="20" fill="url(#triGas)" />
          <circle cx="24" cy="-6" r="14" fill="url(#triGas)" opacity="0.9" />
          <text x="0" y="29" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="900">💨 GAS (Uap)</text>
        </g>

        {/* BOTTOM-LEFT: SOLID */}
        <g transform="translate(128, 265)" filter="url(#triShadow)">
          <rect x="-88" y="-44" width="176" height="88" rx="22" fill="#FFFDF7" stroke="#0284C7" strokeWidth="3" />
          <polygon points="-24,-24 14,-24 24,-34 -14,-34" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="-24" y="-24" width="38" height="32" rx="4" fill="url(#triIce)" stroke="#0369A1" strokeWidth="1.8" />
          <polygon points="14,-24 24,-34 24,-2 14,8" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.5" />
          <text x="0" y="31" textAnchor="middle" fill="#0C4A6E" fontSize="14" fontWeight="900">🧊 SOLID (Padat)</text>
        </g>

        {/* BOTTOM-RIGHT: LIQUID */}
        <g transform="translate(632, 265)" filter="url(#triShadow)">
          <rect x="-88" y="-44" width="176" height="88" rx="22" fill="#FFFDF7" stroke="#1D4ED8" strokeWidth="3" />
          <path d="M0,-36 C16,-14 22,-4 22,2 A22,18 0 0,1 -22,2 C-22,-4 -16,-14 0,-36 Z" fill="url(#triWater)" stroke="#1E3A8A" strokeWidth="1.8" />
          <text x="0" y="31" textAnchor="middle" fill="#1E3A8A" fontSize="14" fontWeight="900">💧 LIQUID (Cair)</text>
        </g>

        {/* 6 CLICKABLE PHASE-CHANGE PILLS */}
        {/* Sublimation (outer left) */}
        <g onClick={() => setActive('subl')} className="cursor-pointer">
          <rect x="28" y="102" width="176" height="32" rx="16" fill={active === 'subl' ? '#EA580C' : '#FEE2E2'} stroke="#991B1B" strokeWidth="2" />
          <text x="116" y="123" textAnchor="middle" fill={active === 'subl' ? '#FFFFFF' : '#991B1B'} fontSize="11.5" fontWeight="900">
            🔥 {lang === 'id' ? 'Menyublim ↑' : 'Sublimation ↑'}
          </text>
        </g>

        {/* Deposition (inner left) */}
        <g onClick={() => setActive('depos')} className="cursor-pointer">
          <rect x="192" y="152" width="172" height="32" rx="16" fill={active === 'depos' ? '#0284C7' : '#E0F2FE'} stroke="#0369A1" strokeWidth="2" />
          <text x="278" y="173" textAnchor="middle" fill={active === 'depos' ? '#FFFFFF' : '#0369A1'} fontSize="11.5" fontWeight="900">
            ❄️ {lang === 'id' ? 'Mengkristal ↓' : 'Deposition ↓'}
          </text>
        </g>

        {/* Evaporation (outer right) */}
        <g onClick={() => setActive('evap')} className="cursor-pointer">
          <rect x="556" y="102" width="176" height="32" rx="16" fill={active === 'evap' ? '#EA580C' : '#FEE2E2'} stroke="#991B1B" strokeWidth="2" />
          <text x="644" y="123" textAnchor="middle" fill={active === 'evap' ? '#FFFFFF' : '#991B1B'} fontSize="11.5" fontWeight="900">
            🔥 {lang === 'id' ? 'Menguap ↑' : 'Evaporation ↑'}
          </text>
        </g>

        {/* Condensation (inner right) */}
        <g onClick={() => setActive('cond')} className="cursor-pointer">
          <rect x="396" y="152" width="172" height="32" rx="16" fill={active === 'cond' ? '#0284C7' : '#E0F2FE'} stroke="#0369A1" strokeWidth="2" />
          <text x="482" y="173" textAnchor="middle" fill={active === 'cond' ? '#FFFFFF' : '#0369A1'} fontSize="11.5" fontWeight="900">
            ❄️ {lang === 'id' ? 'Mengembun ↓' : 'Condensation ↓'}
          </text>
        </g>

        {/* Melting (bottom upper) */}
        <g onClick={() => setActive('melt')} className="cursor-pointer">
          <rect x="292" y="232" width="176" height="32" rx="16" fill={active === 'melt' ? '#EA580C' : '#FEE2E2'} stroke="#991B1B" strokeWidth="2" />
          <text x="380" y="253" textAnchor="middle" fill={active === 'melt' ? '#FFFFFF' : '#991B1B'} fontSize="11.5" fontWeight="900">
            🔥 {lang === 'id' ? 'Mencair →' : 'Melting →'}
          </text>
        </g>

        {/* Freezing (bottom lower) */}
        <g onClick={() => setActive('freeze')} className="cursor-pointer">
          <rect x="292" y="272" width="176" height="32" rx="16" fill={active === 'freeze' ? '#0284C7' : '#E0F2FE'} stroke="#0369A1" strokeWidth="2" />
          <text x="380" y="293" textAnchor="middle" fill={active === 'freeze' ? '#FFFFFF' : '#0369A1'} fontSize="11.5" fontWeight="900">
            ❄️ {lang === 'id' ? '← Membeku' : '← Freezing'}
          </text>
        </g>
      </svg>

      {/* Live Selected Phase-Change Detail Box */}
      <div
        className={`rounded-xl border-2 px-4 py-3 text-xs sm:text-sm font-semibold ${
          CHANGES[active].heat === 'add'
            ? 'bg-[#FFF0DB] border-[#EA580C] text-[#7C2D12]'
            : 'bg-[#E3F1FA] border-[#0284C7] text-[#0C4A6E]'
        }`}
      >
        <span className="font-fun font-bold mr-1.5">
          {lang === 'id' ? CHANGES[active].label.id : CHANGES[active].label.en}:
        </span>
        <Bi inline lang={lang} text={CHANGES[active].example} />
      </div>
    </div>
  );
};

// =========================================================================
// 7. CHAPTER 2 — 3D CUTAWAY DISSOLVING & FILTRATION CHEMISTRY LAB DIAGRAM
// =========================================================================
const MatterDissolveFilterDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🧪 <Bi inline lang={lang} text={{ en: '3D Cutaway Lab: Dissolving (Mass Conserved!) vs. Filtration', id: 'Lab 3D Cutaway: Pelarutan (Massa Kekal!) vs. Penyaringan (Filtrasi)' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]/40">
          Cambridge 5Cc.04 & 5Cm.02
        </span>
      </div>

      <svg viewBox="0 0 780 285" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#FFFDF7] to-[#F2F6FA] select-none">
        <defs>
          <linearGradient id="flaskGlass3d" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.4" />
            <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="75%" stopColor="#E0F2FE" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.48" />
          </linearGradient>
          <radialGradient id="saltCrystal3d" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#F59E0B" />
          </radialGradient>
        </defs>

        {/* Center divider */}
        <line x1="390" y1="16" x2="390" y2="270" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 6" />

        {/* LEFT PANEL: DISSOLVING & MASS CONSERVATION */}
        <text x="195" y="34" textAnchor="middle" fill="#1D476E" fontSize="14.5" fontWeight="900">
          🥤 {lang === 'id' ? '1. Melarut (Solute + Solvent)' : '1. Dissolving (Solute + Solvent)'}
        </text>

        {/* Spoon dropping salt */}
        <path d="M198,54 L268,46" stroke="#B45309" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="188" cy="56" rx="16" ry="7" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
        <circle cx="184" cy="72" r="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
        <circle cx="192" cy="84" r="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
        <circle cx="186" cy="96" r="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
        <text x="276" y="54" fill="#92400E" fontSize="11" fontWeight="900">10 g Salt</text>

        {/* Beaker of Water Solution */}
        <ellipse cx="190" cy="98" rx="64" ry="11" fill="#E0F2FE" stroke="#475569" strokeWidth="2" />
        <path d="M126,98 L126,214 A64,11 0 0,0 254,214 L254,98 Z" fill="url(#flaskGlass3d)" stroke="#475569" strokeWidth="2" />
        <path d="M129,128 L129,213 A61,10 0 0,0 251,213 L251,128 Z" fill="#38BDF8" fillOpacity="0.42" />
        <ellipse cx="190" cy="128" rx="61" ry="9" fill="#7DD3FC" fillOpacity="0.6" />

        {/* Dispersed dissolved solute particles inside solution */}
        {[[152, 152], [186, 146], [220, 158], [164, 182], [202, 178], [232, 192], [148, 200], [184, 202]].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r="4.5" fill="url(#saltCrystal3d)" stroke="#B45309" strokeWidth="0.8" />
        ))}

        {/* Digital Mass Balance Base */}
        <rect x="96" y="218" width="188" height="36" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <rect x="134" y="225" width="112" height="22" rx="6" fill="#10B981" />
        <text x="190" y="241" textAnchor="middle" fill="#064E3B" fontSize="13.5" fontWeight="900">110.0 g ✓</text>
        <text x="195" y="272" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="800">
          {lang === 'id' ? '100g Air + 10g Garam = 110g (Massa Kekal!)' : '100g Water + 10g Salt = 110g (Mass Conserved!)'}
        </text>

        {/* RIGHT PANEL: 3D CUTAWAY FILTRATION FUNNEL + CONICAL FLASK */}
        <text x="585" y="34" textAnchor="middle" fill="#1D5A20" fontSize="14.5" fontWeight="900">
          ☕ {lang === 'id' ? '2. Penyaringan (Filtrasi Pasir + Air)' : '2. Filtration (Sand + Water)'}
        </text>

        {/* Cutaway 3D Glass Funnel + Folded White Filter Paper */}
        <polygon points="498,64 632,64 576,144 554,144" fill="url(#flaskGlass3d)" stroke="#475569" strokeWidth="2.5" />
        <rect x="556" y="144" width="18" height="34" fill="url(#flaskGlass3d)" stroke="#475569" strokeWidth="2" />
        {/* White Filter Paper Cone Inside Cutaway */}
        <polygon points="508,68 622,68 572,138 558,138" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
        {/* Trapped Insoluble Golden-Brown Sand Residue on Filter Paper! */}
        <path d="M528,96 Q565,86 602,96 L572,134 L558,134 Z" fill="#D97706" opacity="0.82" />
        {[[544, 104], [558, 100], [574, 102], [588, 106], [552, 114], [568, 116], [580, 114], [564, 126]].map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r="3.5" fill="#78350F" />
        ))}

        {/* Clean Pure Water Droplets Dripping Out */}
        <circle cx="565" cy="186" r="4.5" fill="#38BDF8" className="animate-pulse" />
        <circle cx="565" cy="202" r="4.5" fill="#0EA5E9" />

        {/* Conical Erlenmeyer Flask catching Clear Filtrate */}
        <path d="M546,162 L584,162 L628,246 A12,10 0 0,1 616,256 L514,256 A12,10 0 0,1 502,246 Z" fill="url(#flaskGlass3d)" stroke="#475569" strokeWidth="2.5" />
        <path d="M524,214 L606,214 L624,247 A8,6 0 0,1 616,254 L514,254 A8,6 0 0,1 506,247 Z" fill="#38BDF8" fillOpacity="0.45" />

        {/* Precision Labels Right Side */}
        <line x1="600" y1="104" x2="646" y2="96" stroke="#92400E" strokeWidth="2" />
        <rect x="646" y="78" width="122" height="36" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="707" y="95" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="900">
          {lang === 'id' ? 'Residu (Pasir)' : 'Residue (Sand)'}
        </text>
        <text x="707" y="109" textAnchor="middle" fill="#78350F" fontSize="9.5" fontWeight="700">
          {lang === 'id' ? 'Tertahan di kertas' : 'Trapped on paper'}
        </text>

        <line x1="612" y1="234" x2="646" y2="228" stroke="#0284C7" strokeWidth="2" />
        <rect x="646" y="210" width="122" height="36" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
        <text x="707" y="227" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="900">
          {lang === 'id' ? 'Filtrat (Air)' : 'Clear Filtrate'}
        </text>
        <text x="707" y="241" textAnchor="middle" fill="#0C4A6E" fontSize="9.5" fontWeight="700">
          {lang === 'id' ? 'Lolos jernih!' : 'Pure liquid drips!'}
        </text>

        <text x="585" y="274" textAnchor="middle" fill="#1D5A20" fontSize="10.2" fontWeight="800">
          {lang === 'id' ? 'Filtrasi: padat tak larut • Garam larut: Penguapan!' : 'Filtration: insoluble solids • Dissolved salt: Evaporation!'}
        </text>
      </svg>
    </div>
  );
};

// =========================================================================
// 8. CHAPTER 3 — VOLUMETRIC 3D FORCE ARROWS EXPLORER (BALANCED VS UNBALANCED)
// =========================================================================
const ForcesArrows3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type ScenarioKey = 'rest' | 'accel' | 'cruise';
  const [scenario, setScenario] = useState<ScenarioKey>('accel');

  const SCENARIOS: Record<
    ScenarioKey,
    {
      tab: { en: string; id: string };
      badge: { en: string; id: string };
      equation: { en: string; id: string };
      summary: { en: string; id: string };
    }
  > = {
    rest: {
      tab: { en: '📚 1. Resting Book (Balanced)', id: '📚 1. Buku Diam (Seimbang)' },
      badge: { en: 'BALANCED FORCES • Net Force = 0 N', id: 'GAYA SEIMBANG • Gaya Total = 0 N' },
      equation: {
        en: '⬆️ Normal Force (15 N) = ⬇️ Gravity / Weight (15 N) → Net Force = 0 N',
        id: '⬆️ Gaya Normal (15 N) = ⬇️ Gravitasi / Berat (15 N) → Gaya Total = 0 N',
      },
      summary: {
        en: 'Two equal arrows point in opposite directions! They cancel out completely, so the heavy science book stays perfectly still on the desk.',
        id: 'Dua panah sama panjang menunjuk arah berlawanan! Keduanya saling meniadakan sehingga buku IPA tetap diam di atas meja.',
      },
    },
    accel: {
      tab: { en: '🏎️ 2. Speeding Rover (Unbalanced)', id: '🏎️ 2. Rover Melesat (Tak Seimbang)' },
      badge: { en: 'UNBALANCED FORCES • Net Force = 28 N →', id: 'GAYA TAK SEIMBANG • Total = 28 N →' },
      equation: {
        en: '➡️ Forward Push (40 N) − ⬅️ Friction (12 N) = 28 N Right → ACCELERATES!',
        id: '➡️ Gaya Dorong (40 N) − ⬅️ Gaya Gesek (12 N) = 28 N Kanan → MAKIN CEPAT!',
      },
      summary: {
        en: 'The orange forward arrow is MUCH longer than the purple friction arrow! Unbalanced horizontal forces make the rover speed up to the right.',
        id: 'Panah dorong oranye JAUH lebih panjang daripada panah gesekan ungu! Gaya tak seimbang membuat rover melesat semakin cepat ke kanan.',
      },
    },
    cruise: {
      tab: { en: '✈️ 3. Cruising Jet (Balanced Motion!)', id: '✈️ 3. Pesawat Stabil (Gerak Seimbang!)' },
      badge: { en: 'BALANCED AT STEADY SPEED • Net = 0 N', id: 'SEIMBANG KECEPATAN TETAP • Total = 0 N' },
      equation: {
        en: '⬆️ Lift (50 kN) = ⬇️ Weight (50 kN)  &  ➡️ Thrust (30 kN) = ⬅️ Drag (30 kN)',
        id: '⬆️ Angkat (50 kN) = ⬇️ Berat (50 kN)  &  ➡️ Dorong (30 kN) = ⬅️ Hambatan (30 kN)',
      },
      summary: {
        en: 'Cambridge Myth-Buster! Balanced forces do NOT only mean stopped — when Thrust equals Air Resistance, a jet keeps gliding at a steady speed!',
        id: 'Fakta Penting Cambridge! Gaya seimbang BUKAN cuma berarti diam — saat Dorongan = Hambatan Udara, pesawat meluncur stabil dengan kecepatan tetap!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🏹 <Bi inline lang={lang} text={{ en: '3D Force Diagram Explorer — Arrow Length = Force Size!', id: 'Penjelajah Diagram Gaya 3D — Panjang Panah = Besar Gaya!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#FFF0DB] text-[#9A3412] border border-[#EE7B24]/50">
          Cambridge 5Pf.01 & 6Pf.01
        </span>
      </div>

      {/* 3 Scenario Switcher Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {(['rest', 'accel', 'cruise'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setScenario(k)}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              scenario === k
                ? 'bg-[#EE7B24] text-white shadow-[2px_2px_0px_#1F2933]'
                : 'bg-white text-[#1F2933] hover:bg-[#FFF0DB]'
            }`}
          >
            {lang === 'id' ? SCENARIOS[k].tab.id : SCENARIOS[k].tab.en}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 780 300" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#E8F4FD] via-[#FFFDF7] to-[#F5EFE0] select-none">
        <defs>
          <linearGradient id="f3dBookCover" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="f3dWoodDesk" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="f3dRoverRed" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="55%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#9A3412" />
          </linearGradient>
          <linearGradient id="f3dJetBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <filter id="f3dShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#1E293B" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* Top Status Ribbon */}
        <rect x="210" y="10" width="360" height="30" rx="15" fill={scenario === 'accel' ? '#EA580C' : '#1D5A20'} stroke="#1F2933" strokeWidth="2" />
        <text x="390" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
          {lang === 'id' ? SCENARIOS[scenario].badge.id : SCENARIOS[scenario].badge.en}
        </text>

        {/* SCENARIO 1: BALANCED RESTING 3D SCIENCE BOOK ON DESK */}
        {scenario === 'rest' && (
          <g>
            {/* Wooden 3D Desk Surface */}
            <polygon points="110,192 670,192 710,234 70,234" fill="url(#f3dWoodDesk)" stroke="#78350F" strokeWidth="2.5" />
            <rect x="70" y="234" width="640" height="16" rx="4" fill="#78350F" />

            {/* 3D Thick Science Book */}
            <g filter="url(#f3dShadow)">
              <polygon points="300,152 462,152 492,130 330,130" fill="url(#f3dBookCover)" stroke="#1E3A8A" strokeWidth="2" />
              <rect x="300" y="152" width="162" height="40" rx="4" fill="#FEFCE8" stroke="#1E3A8A" strokeWidth="2" />
              <line x1="308" y1="165" x2="454" y2="165" stroke="#CBD5E1" strokeWidth="2" />
              <line x1="308" y1="178" x2="454" y2="178" stroke="#CBD5E1" strokeWidth="2" />
              <polygon points="462,152 492,130 492,170 462,192" fill="#1E40AF" stroke="#1E3A8A" strokeWidth="2" />
              <text x="392" y="145" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="900">IPAS BOOK</text>
            </g>

            {/* UPWARD NORMAL FORCE ARROW (length = 68px, starts cleanly at book top surface) */}
            <line x1="390" y1="128" x2="390" y2="62" stroke="#15803D" strokeWidth="9" strokeLinecap="round" />
            <polygon points="390,44 374,70 406,70" fill="#15803D" />
            <rect x="424" y="62" width="194" height="42" rx="12" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.2" />
            <text x="521" y="80" textAnchor="middle" fill="#14532D" fontSize="12" fontWeight="900">
              ⬆️ {lang === 'id' ? 'Gaya Normal (Meja)' : 'Normal Force (Desk)'}
            </text>
            <text x="521" y="96" textAnchor="middle" fill="#15803D" fontSize="12" fontWeight="900">15 N</text>

            {/* DOWNWARD WEIGHT / GRAVITY ARROW (equal length = 72px) */}
            <line x1="390" y1="184" x2="390" y2="256" stroke="#DC2626" strokeWidth="9" strokeLinecap="round" />
            <polygon points="390,274 374,248 406,248" fill="#DC2626" />
            <rect x="424" y="218" width="194" height="42" rx="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
            <text x="521" y="236" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="900">
              ⬇️ {lang === 'id' ? 'Gravitasi / Berat' : 'Gravity / Weight'}
            </text>
            <text x="521" y="252" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="900">15 N</text>
          </g>
        )}

        {/* SCENARIO 2: UNBALANCED ACCELERATING 3D ROVER */}
        {scenario === 'accel' && (
          <g>
            {/* 3D Perspective Road Track */}
            <polygon points="40,210 740,210 765,244 15,244" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            <line x1="40" y1="227" x2="740" y2="227" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="16 14" />

            {/* 3D Speeding Explorer Rover */}
            <g filter="url(#f3dShadow)">
              <rect x="308" y="148" width="144" height="48" rx="14" fill="url(#f3dRoverRed)" stroke="#1F2933" strokeWidth="2.5" />
              <path d="M336,148 Q372,110 416,148 Z" fill="#BAE6FD" stroke="#1F2933" strokeWidth="2.5" />
              <circle cx="342" cy="198" r="19" fill="#1F2933" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="342" cy="198" r="7" fill="#F7CB3D" />
              <circle cx="420" cy="198" r="19" fill="#1F2933" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="420" cy="198" r="7" fill="#F7CB3D" />
            </g>

            {/* Balanced Vertical Pair (Subtle Reference) */}
            <line x1="380" y1="126" x2="380" y2="78" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
            <polygon points="380,64 369,82 391,82" fill="#15803D" />
            <rect x="404" y="64" width="136" height="28" rx="10" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.8" />
            <text x="472" y="82" textAnchor="middle" fill="#14532D" fontSize="11" fontWeight="900">⬆️ Normal: 20 N</text>

            <line x1="380" y1="208" x2="380" y2="254" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
            <polygon points="380,268 369,250 391,250" fill="#DC2626" />
            <rect x="404" y="242" width="136" height="28" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
            <text x="472" y="260" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="900">⬇️ Weight: 20 N</text>

            {/* LONG BOLD FORWARD PUSH ARROW (40 N — length 220px!) */}
            <line x1="458" y1="170" x2="684" y2="170" stroke="#EA580C" strokeWidth="11" strokeLinecap="round" />
            <polygon points="712,170 676,152 676,188" fill="#EA580C" />
            <rect x="488" y="114" width="194" height="42" rx="12" fill="#FFF0DB" stroke="#EA580C" strokeWidth="2.5" />
            <text x="585" y="132" textAnchor="middle" fill="#9A3412" fontSize="12" fontWeight="900">
              ➡️ {lang === 'id' ? 'Gaya Dorong (BESAR!)' : 'Push Force (BIG!)'}
            </text>
            <text x="585" y="148" textAnchor="middle" fill="#EA580C" fontSize="13" fontWeight="900">40 N</text>

            {/* SHORT BACKWARD FRICTION ARROW (12 N — length 70px!) */}
            <line x1="302" y1="170" x2="226" y2="170" stroke="#7C3AED" strokeWidth="8" strokeLinecap="round" />
            <polygon points="204,170 232,156 232,184" fill="#7C3AED" />
            <rect x="34" y="142" width="160" height="50" rx="12" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="2.2" />
            <text x="114" y="163" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="900">
              ⬅️ {lang === 'id' ? 'Gesekan (Kecil)' : 'Friction (Small)'}
            </text>
            <text x="114" y="181" textAnchor="middle" fill="#7C3AED" fontSize="13" fontWeight="900">12 N</text>
          </g>
        )}

        {/* SCENARIO 3: BALANCED CRUISING 3D AIRPLANE AT STEADY SPEED */}
        {scenario === 'cruise' && (
          <g>
            {/* Soft Sky Clouds */}
            <ellipse cx="145" cy="84" rx="52" ry="18" fill="#FFFFFF" opacity="0.85" />
            <ellipse cx="645" cy="96" rx="58" ry="20" fill="#FFFFFF" opacity="0.85" />
            <ellipse cx="170" cy="242" rx="46" ry="15" fill="#FFFFFF" opacity="0.7" />

            {/* 3D Sleek Cruising Airplane */}
            <g filter="url(#f3dShadow)">
              {/* Tail fin */}
              <polygon points="300,154 274,112 316,112 332,154" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
              {/* Fuselage */}
              <path d="M294,164 Q294,142 336,142 L462,142 Q502,146 510,164 Q502,182 462,182 L322,182 Q294,178 294,164 Z" fill="url(#f3dJetBody)" stroke="#1E293B" strokeWidth="2.5" />
              {/* Cockpit window */}
              <path d="M468,146 Q492,150 496,160 L468,160 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.5" />
              {/* Passenger windows */}
              {[344, 366, 388, 410, 432].map((wx) => (
                <circle key={wx} cx={wx} cy="158" r="4.5" fill="#0EA5E9" stroke="#1E293B" strokeWidth="1" />
              ))}
              {/* Swept 3D Wing */}
              <polygon points="366,168 424,168 386,204 348,204" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2" />
            </g>

            {/* UPWARD LIFT (50 kN) */}
            <line x1="395" y1="134" x2="395" y2="74" stroke="#15803D" strokeWidth="8" strokeLinecap="round" />
            <polygon points="395,56 381,80 409,80" fill="#15803D" />
            <rect x="422" y="56" width="150" height="36" rx="11" fill="#DCFCE7" stroke="#15803D" strokeWidth="2" />
            <text x="497" y="79" textAnchor="middle" fill="#14532D" fontSize="11.5" fontWeight="900">
              ⬆️ {lang === 'id' ? 'Angkat: 50 kN' : 'Lift: 50 kN'}
            </text>

            {/* DOWNWARD WEIGHT (50 kN) */}
            <line x1="395" y1="196" x2="395" y2="256" stroke="#DC2626" strokeWidth="8" strokeLinecap="round" />
            <polygon points="395,274 381,250 409,250" fill="#DC2626" />
            <rect x="422" y="238" width="150" height="36" rx="11" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
            <text x="497" y="261" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="900">
              ⬇️ {lang === 'id' ? 'Berat: 50 kN' : 'Weight: 50 kN'}
            </text>

            {/* FORWARD THRUST (30 kN — length 112px) */}
            <line x1="518" y1="164" x2="626" y2="164" stroke="#EA580C" strokeWidth="9" strokeLinecap="round" />
            <polygon points="648,164 620,150 620,178" fill="#EA580C" />
            <rect x="572" y="112" width="184" height="38" rx="11" fill="#FFF0DB" stroke="#EA580C" strokeWidth="2.2" />
            <text x="664" y="136" textAnchor="middle" fill="#9A3412" fontSize="12" fontWeight="900">
              ➡️ {lang === 'id' ? 'Dorong: 30 kN' : 'Thrust: 30 kN'}
            </text>

            {/* BACKWARD AIR RESISTANCE / DRAG (EQUAL 30 kN — length 112px) */}
            <line x1="286" y1="164" x2="178" y2="164" stroke="#7C3AED" strokeWidth="9" strokeLinecap="round" />
            <polygon points="156,164 184,150 184,178" fill="#7C3AED" />
            <rect x="26" y="112" width="194" height="38" rx="11" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="2.2" />
            <text x="123" y="136" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="900">
              ⬅️ {lang === 'id' ? 'Hambatan: 30 kN' : 'Air Drag: 30 kN'}
            </text>
          </g>
        )}
      </svg>

      {/* Net Force Equation + Plain-English/Indonesian Summary */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 space-y-1.5">
        <div className="font-fun font-bold text-xs sm:text-sm text-[#1D476E]">
          📐 <Bi inline lang={lang} text={SCENARIOS[scenario].equation} />
        </div>
        <p className="text-xs sm:text-sm font-semibold text-[#334155]">
          <Bi inline lang={lang} text={SCENARIOS[scenario].summary} />
        </p>
      </div>
    </div>
  );
};

// =========================================================================
// 9. CHAPTER 3 — 3D DIORAMA: GRAVITY, MASS VS. WEIGHT (EARTH VS. MOON)
// =========================================================================
const ForcesGravityMoonDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type GravPin = 'earth-weight' | 'apple' | 'moon-weight' | 'vacuum';
  const [pin, setPin] = useState<GravPin>('earth-weight');

  const PINS: Record<GravPin, { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }> = {
    'earth-weight': {
      emoji: '🌍',
      title: { en: 'Earth Gravity (10 N/kg)', id: 'Gravitasi Bumi (10 N/kg)' },
      desc: {
        en: 'Earth is massive, so it pulls strongly! An astronaut with 42 kg of mass feels a 420 N downward Weight force pinning their boots firmly to the scale.',
        id: 'Bumi bermassa sangat besar sehingga tarikannya kuat! Astronot bermassa 42 kg merasakan gaya Berat 420 N yang menarik kuat ke timbangan.',
      },
    },
    apple: {
      emoji: '🍎',
      title: { en: 'Gravity Pulls Toward Earth’s Center', id: 'Gravitasi Menarik ke Pusat Bumi' },
      desc: {
        en: 'Gravity is a non-contact pull! No matter where you stand on our round Earth, released apples always fall straight toward the planet’s center.',
        id: 'Gravitasi adalah gaya tak sentuh! Di belahan Bumi mana pun kamu berdiri, apel yang lepas selalu jatuh lurus menuju pusat Bumi.',
      },
    },
    'moon-weight': {
      emoji: '🌙',
      title: { en: 'Moon 1/6 Gravity — Same Mass, Less Weight!', id: 'Gravitasi Bulan 1/6 — Massa Sama, Berat Turun!' },
      desc: {
        en: 'The astronaut did NOT lose any body matter! Mass is still 42 kg, but because the Moon has 1/6th of Earth’s gravity, Weight drops to 70 N — letting them bounce super high!',
        id: 'Tubuh astronot TIDAK menyusut! Massa tetap 42 kg, tetapi karena gravitasi Bulan hanya 1/6 Bumi, gaya Berat turun jadi 70 N — melompat jauh lebih tinggi!',
      },
    },
    vacuum: {
      emoji: '🪶',
      title: { en: 'Apollo 15 Vacuum Drop: Feather = Hammer!', id: 'Uji Vakum Apollo 15: Bulu = Palu!' },
      desc: {
        en: 'The Moon has NO air (vacuum), so there is ZERO air resistance! When dropped together, the light feather and heavy metal hammer hit the ground at the exact same instant!',
        id: 'Bulan TIDAK punya udara (vakum), jadi hambatan udaranya NOL! Saat dijatuhkan bersamaan, bulu ringan dan palu besi menyentuh tanah tepat bersamaan!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🚀 <Bi inline lang={lang} text={{ en: '3D Cutaway Diorama: Earth vs. Moon Gravity — Tap Pins 1–4!', id: 'Diorama 3D: Gravitasi Bumi vs. Bulan — Ketuk Pin 1–4!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Cambridge 6Pf.02 & 6Pf.03
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#FAF8F2] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <image
            href="/images/diagrams/ch3-gravity-moon-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Top Bilingual Title Pills */}
          <g onClick={() => setPin('earth-weight')} className="cursor-pointer">
            <rect x="28" y="12" width="444" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.95" stroke="#1D5A20" strokeWidth="3" />
            <text x="250" y="38" textAnchor="middle" fill="#1D5A20" fontSize="18" fontWeight="900">
              {lang === 'id' ? '🌍 BUMI • Gravitasi Kuat (10 N/kg)' : '🌍 EARTH • Strong Gravity (10 N/kg)'}
            </text>
          </g>

          <g onClick={() => setPin('moon-weight')} className="cursor-pointer">
            <rect x="528" y="12" width="444" height="40" rx="20" fill="#1E293B" fillOpacity="0.94" stroke="#F7CB3D" strokeWidth="3" />
            <text x="750" y="38" textAnchor="middle" fill="#FEF08A" fontSize="18" fontWeight="900">
              {lang === 'id' ? '🌙 BULAN • 1/6 Gravitasi (1,6 N/kg)' : '🌙 MOON • 1/6 Gravity (1.6 N/kg)'}
            </text>
          </g>

          {/* EARTH: LONG RED DOWNWARD WEIGHT ARROW (144px tall) */}
          <g onClick={() => setPin('earth-weight')} className="cursor-pointer">
            <line x1="158" y1="186" x2="158" y2="314" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" opacity="0.9" />
            <line x1="158" y1="186" x2="158" y2="312" stroke="#DC2626" strokeWidth="9" strokeLinecap="round" />
            <polygon points="158,338 140,304 176,304" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="16" y="206" width="128" height="60" rx="14" fill="#FFFDF7" fillOpacity="0.96" stroke="#DC2626" strokeWidth="3" />
            <text x="80" y="231" textAnchor="middle" fill="#991B1B" fontSize="14.5" fontWeight="900">
              ⬇️ {lang === 'id' ? 'BERAT' : 'WEIGHT'}
            </text>
            <text x="80" y="254" textAnchor="middle" fill="#DC2626" fontSize="19" fontWeight="900">420 N</text>
          </g>

          {/* MOON: SHORT GOLD DOWNWARD WEIGHT ARROW (48px tall) */}
          <g onClick={() => setPin('moon-weight')} className="cursor-pointer">
            <rect x="832" y="76" width="148" height="60" rx="14" fill="#1E293B" fillOpacity="0.95" stroke="#F7CB3D" strokeWidth="3" />
            <text x="906" y="100" textAnchor="middle" fill="#FDE047" fontSize="14.5" fontWeight="900">
              ⬇️ {lang === 'id' ? 'BERAT' : 'WEIGHT'}
            </text>
            <text x="906" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">70 N (1/6)</text>
            <line x1="906" y1="146" x2="906" y2="188" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" opacity="0.85" />
            <line x1="906" y1="146" x2="906" y2="186" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
            <polygon points="906,208 891,180 921,180" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
          </g>

          {/* 4 INTERACTIVE HOTSPOT PINS */}
          <g onClick={() => setPin('earth-weight')} className="cursor-pointer">
            <circle cx="264" cy="378" r="24" fill="#F7CB3D" fillOpacity="0.4" />
            <circle cx="264" cy="378" r="16" fill={pin === 'earth-weight' ? '#EE7B24' : '#1D5A20'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="264" y="384" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">1</text>
          </g>

          <g onClick={() => setPin('apple')} className="cursor-pointer">
            <circle cx="364" cy="316" r="23" fill="#EF4444" fillOpacity="0.35" />
            <circle cx="364" cy="316" r="16" fill={pin === 'apple' ? '#EE7B24' : '#DC2626'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="364" y="322" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">2</text>
          </g>

          <g onClick={() => setPin('moon-weight')} className="cursor-pointer">
            <circle cx="738" cy="376" r="24" fill="#38BDF8" fillOpacity="0.4" />
            <circle cx="738" cy="376" r="16" fill={pin === 'moon-weight' ? '#EE7B24' : '#1D476E'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="738" y="382" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">3</text>
          </g>

          <g onClick={() => setPin('vacuum')} className="cursor-pointer">
            <circle cx="628" cy="274" r="23" fill="#F7CB3D" fillOpacity="0.4" />
            <circle cx="628" cy="274" r="16" fill={pin === 'vacuum' ? '#EE7B24' : '#7C3AED'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="628" y="280" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">4</text>
          </g>

          {/* Clean Bottom Comparison Ribbons on Tabletop */}
          <rect x="34" y="510" width="432" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="250" y="534" textAnchor="middle" fill="#FEF3C7" fontSize="15.5" fontWeight="800">
            {lang === 'id' ? 'Massa: 42 kg • Berat: 420 N (Tarikan Kuat!)' : 'Mass: 42 kg • Weight: 420 N (Strong Pull!)'}
          </text>

          <rect x="534" y="510" width="432" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="750" y="534" textAnchor="middle" fill="#BAE6FD" fontSize="15.5" fontWeight="800">
            {lang === 'id' ? 'Massa: 42 kg (SAMA!) • Berat: 70 N (1/6!)' : 'Mass: 42 kg (SAME!) • Weight: 70 N (1/6!)'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['earth-weight', 'apple', 'moon-weight', 'vacuum'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 10. CHAPTER 3 — 3D CUTAWAY BUOYANCY: FLOATING STEEL SHIP VS. SUNK BALL
// =========================================================================
const ForcesBuoyancy3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type BuoyPin = 'hull' | 'upthrust' | 'ball';
  const [pin, setPin] = useState<BuoyPin>('hull');

  const PINS: Record<BuoyPin, { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }> = {
    hull: {
      emoji: '🚢',
      title: { en: 'Hollow Air-Filled Hull (Lambung Berongga)', id: 'Lambung Kapal Berongga Udara' },
      desc: {
        en: 'Even though the ship is built from heavy steel, its wide hollow hull traps tons of light air inside! Its overall average density becomes LESS than water, so it floats!',
        id: 'Walau terbuat dari baja berat, lambung lebar berongganya memerangkap banyak udara ringan! Massa jenis rata-ratanya lebih kecil daripada air sehingga mengapung!',
      },
    },
    upthrust: {
      emoji: '🌊',
      title: { en: 'Balanced Upthrust = Weight (Gaya Apung)', id: 'Gaya Apung Seimbang = Berat' },
      desc: {
        en: 'The wide hull pushes aside (displaces) a huge volume of water. Water pushes back upward with an equal Upthrust force — balancing Weight so the cargo ship floats safely!',
        id: 'Lambung lebar memindahkan volume air sangat besar. Air mendorong balik ke atas dengan Gaya Apung yang sama besar dengan Berat kapal sehingga kapal terapung stabil!',
      },
    },
    ball: {
      emoji: '⚙️',
      title: { en: 'Solid Cutaway Steel Ball (Baja Pejal)', id: 'Bola Baja Pejal (Padat Tanpa Rongga)' },
      desc: {
        en: 'Look inside the cutaway wedge: 100% solid heavy steel with zero trapped air! It pushes aside very little water, so downward Weight beats weak Upthrust → SINKS straight to the pebbles!',
        id: 'Lihat potongan dalamnya: 100% baja pejal padat tanpa udara! Hanya sedikit air yang dipindahkan, sehingga gaya Berat jauh lebih besar daripada Gaya Apung → TENGGELAM ke dasar!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          ⚓ <Bi inline lang={lang} text={{ en: '3D Cutaway Aquarium: Why Steel Ships Float & Steel Balls Sink!', id: 'Akuarium 3D Cutaway: Mengapa Kapal Baja Mengapung & Bola Baja Tenggelam!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]/40">
          Cambridge 6Pf.04
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#FAF8F2] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <image
            href="/images/diagrams/ch3-buoyancy-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Top Bilingual Title Pills */}
          <g onClick={() => setPin('hull')} className="cursor-pointer">
            <rect x="26" y="12" width="448" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#15803D" strokeWidth="3" />
            <text x="250" y="38" textAnchor="middle" fill="#14532D" fontSize="17.5" fontWeight="900">
              {lang === 'id' ? '🚢 KAPAL BAJA BERONGGA → MENGAPUNG!' : '🚢 HOLLOW STEEL SHIP → FLOATS!'}
            </text>
          </g>

          <g onClick={() => setPin('ball')} className="cursor-pointer">
            <rect x="526" y="12" width="448" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#DC2626" strokeWidth="3" />
            <text x="750" y="38" textAnchor="middle" fill="#991B1B" fontSize="17.5" fontWeight="900">
              {lang === 'id' ? '⚙️ BOLA BAJA PEJAL → TENGGELAM!' : '⚙️ SOLID STEEL BALL → SINKS!'}
            </text>
          </g>

          {/* LEFT SHIP: EQUAL MEDIUM WEIGHT ARROW (DOWN) */}
          <g onClick={() => setPin('hull')} className="cursor-pointer">
            <line x1="226" y1="112" x2="226" y2="188" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" opacity="0.9" />
            <line x1="226" y1="112" x2="226" y2="186" stroke="#DC2626" strokeWidth="8.5" strokeLinecap="round" />
            <polygon points="226,210 210,180 242,180" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="18" y="126" width="188" height="54" rx="14" fill="#FFFDF7" fillOpacity="0.96" stroke="#DC2626" strokeWidth="2.8" />
            <text x="112" y="150" textAnchor="middle" fill="#991B1B" fontSize="14.5" fontWeight="900">
              ⬇️ {lang === 'id' ? 'BERAT KAPAL' : 'SHIP WEIGHT'}
            </text>
            <text x="112" y="170" textAnchor="middle" fill="#DC2626" fontSize="13.5" fontWeight="800">
              {lang === 'id' ? '= Gaya Apung' : '= Upthrust'}
            </text>
          </g>

          {/* LEFT SHIP: EQUAL MEDIUM UPTHRUST ARROW (UP FROM UNDER HULL) */}
          <g onClick={() => setPin('upthrust')} className="cursor-pointer">
            <line x1="408" y1="398" x2="408" y2="322" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" opacity="0.9" />
            <line x1="408" y1="398" x2="408" y2="324" stroke="#15803D" strokeWidth="8.5" strokeLinecap="round" />
            <polygon points="408,298 392,328 424,328" fill="#15803D" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="172" y="338" width="212" height="54" rx="14" fill="#FFFDF7" fillOpacity="0.96" stroke="#15803D" strokeWidth="2.8" />
            <text x="278" y="362" textAnchor="middle" fill="#14532D" fontSize="14.5" fontWeight="900">
              ⬆️ {lang === 'id' ? 'GAYA APUNG' : 'UPTHRUST'}
            </text>
            <text x="278" y="382" textAnchor="middle" fill="#15803D" fontSize="13.5" fontWeight="800">
              {lang === 'id' ? 'Seimbang → Mengapung!' : 'Balanced → Floats!'}
            </text>
          </g>

          {/* RIGHT SOLID BALL: LONG HEAVY WEIGHT ARROW (DOWN) */}
          <g onClick={() => setPin('ball')} className="cursor-pointer">
            <line x1="638" y1="126" x2="638" y2="264" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" opacity="0.9" />
            <line x1="638" y1="126" x2="638" y2="262" stroke="#DC2626" strokeWidth="9.5" strokeLinecap="round" />
            <polygon points="638,290 620,254 656,254" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="668" y="138" width="214" height="56" rx="14" fill="#FFFDF7" fillOpacity="0.96" stroke="#DC2626" strokeWidth="3" />
            <text x="775" y="162" textAnchor="middle" fill="#991B1B" fontSize="15" fontWeight="900">
              ⬇️ {lang === 'id' ? 'BERAT BESAR!' : 'HEAVY WEIGHT!'}
            </text>
            <text x="775" y="183" textAnchor="middle" fill="#DC2626" fontSize="13.5" fontWeight="800">
              {lang === 'id' ? 'Berat > Gaya Apung' : 'Weight > Upthrust'}
            </text>
          </g>

          {/* RIGHT SOLID BALL: SHORT WEAK UPTHRUST ARROW (UP) */}
          <g onClick={() => setPin('ball')} className="cursor-pointer">
            <line x1="744" y1="418" x2="744" y2="372" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" opacity="0.9" />
            <line x1="744" y1="418" x2="744" y2="374" stroke="#0284C7" strokeWidth="7.5" strokeLinecap="round" />
            <polygon points="744,352 730,378 758,378" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="770" y="356" width="210" height="54" rx="14" fill="#FFFDF7" fillOpacity="0.96" stroke="#0284C7" strokeWidth="2.8" />
            <text x="875" y="380" textAnchor="middle" fill="#0C4A6E" fontSize="14" fontWeight="900">
              ⬆️ {lang === 'id' ? 'GAYA APUNG KECIL' : 'SMALL UPTHRUST'}
            </text>
            <text x="875" y="400" textAnchor="middle" fill="#0284C7" fontSize="13" fontWeight="800">
              {lang === 'id' ? 'Kalah → Tenggelam!' : 'Too Weak → Sinks!'}
            </text>
          </g>

          {/* 3 INTERACTIVE HOTSPOT PINS */}
          <g onClick={() => setPin('hull')} className="cursor-pointer">
            <circle cx="422" cy="242" r="24" fill="#F7CB3D" fillOpacity="0.45" />
            <circle cx="422" cy="242" r="16" fill={pin === 'hull' ? '#EE7B24' : '#15803D'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="422" y="248" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">1</text>
          </g>

          <g onClick={() => setPin('upthrust')} className="cursor-pointer">
            <circle cx="322" cy="284" r="23" fill="#38BDF8" fillOpacity="0.45" />
            <circle cx="322" cy="284" r="16" fill={pin === 'upthrust' ? '#EE7B24' : '#0284C7'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="322" y="290" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">2</text>
          </g>

          <g onClick={() => setPin('ball')} className="cursor-pointer">
            <circle cx="642" cy="370" r="24" fill="#EF4444" fillOpacity="0.4" />
            <circle cx="642" cy="370" r="16" fill={pin === 'ball' ? '#EE7B24' : '#DC2626'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="642" y="376" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">3</text>
          </g>

          {/* Clean Bottom Explanation Ribbons on Studio Table */}
          <rect x="34" y="510" width="432" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="250" y="534" textAnchor="middle" fill="#BBF7D0" fontSize="14.5" fontWeight="800">
            {lang === 'id' ? 'Rongga Udara Luas → Air Dipindahkan Besar → Mengapung!' : 'Hollow Air Hull → Huge Water Displaced → Floats!'}
          </text>

          <rect x="534" y="510" width="432" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="750" y="534" textAnchor="middle" fill="#FECACA" fontSize="14.5" fontWeight="800">
            {lang === 'id' ? 'Baja Padat Tanpa Rongga → Berat Menang → Tenggelam!' : 'Compact Solid Steel → Weight Wins → Sinks!'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex gap-1.5 shrink-0">
          {(['hull', 'upthrust', 'ball'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 11. CHAPTER 4 — 3D ARCHITECTURAL CUTAWAY: RUMAH GADANG VS. RUMAH HONAI
// =========================================================================
const CultureHouses3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type HousePin = 'gonjong' | 'stilts' | 'loft' | 'hearth';
  const [pin, setPin] = useState<HousePin>('gonjong');

  const PINS: Record<HousePin, { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }> = {
    gonjong: {
      emoji: '⛰️',
      title: { en: 'Curved Gonjong Roof (Atap Gonjong)', id: 'Atap Gonjong Melengkung' },
      desc: {
        en: 'Inspired by Minangkabau buffalo horns, the steep curved roof sheds heavy tropical rain fast so water never pools or rots the timber!',
        id: 'Terinspirasi tanduk kerbau Minangkabau, atap curam melengkung ini mengalirkan air hujan deras dengan cepat agar kayu tidak lapuk!',
      },
    },
    stilts: {
      emoji: '🌬️',
      title: { en: 'Cool Stilt Airflow Space (Kolong Panggung)', id: 'Kolong Rumah Panggung Sejuk' },
      desc: {
        en: 'Tall wooden stilts joined with flexible wooden pegs (pasak) let cool breezes sweep under the floor, protect from river floods, and flex safely during earthquakes!',
        id: 'Tiang kayu panggung bersambung pasak kayu mengalirkan angin sejuk dari bawah, melindungi dari banjir, dan lentur tahan gempa!',
      },
    },
    loft: {
      emoji: '🌾',
      title: { en: 'Insulated Thatch Dome & Sleeping Loft', id: 'Kubah Jerami Tebal & Loteng Tidur' },
      desc: {
        en: 'Thick layered straw insulates against freezing highland winds, while warm air rises gently from the fire below into the cozy upper sleeping loft!',
        id: 'Lapisan jerami tebal menahan angin gunung yang dingin, sementara udara hangat dari bawah naik perlahan menghangatkan loteng tidur di atas!',
      },
    },
    hearth: {
      emoji: '🔥',
      title: { en: 'Central Stone Hearth (Tungku Perapian)', id: 'Tungku Perapian Tengah Hangat' },
      desc: {
        en: 'With compact circular wooden walls and minimal drafts, a small stone fire warms the whole family comfortably through chilly 15°C Papua highland nights!',
        id: 'Dengan dinding kayu bundar rapat tanpa banyak celah angin, tungku batu mungil cukup menghangatkan seluruh keluarga di malam pegunungan Papua!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#B84710]">
          🏛️ <Bi inline lang={lang} text={{ en: '3D Cutaway Nusantara Architecture — Tap Pins 1–4!', id: 'Arsitektur 3D Cutaway Rumah Adat Nusantara — Ketuk Pin 1–4!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#FFF0DB] text-[#9A3412] border border-[#EE7B24]/50">
          Merdeka Bab 6 × Cambridge GP
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#FAF8F2] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <image
            href="/images/diagrams/ch4-houses-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Top Bilingual Title Pills */}
          <g onClick={() => setPin('gonjong')} className="cursor-pointer">
            <rect x="24" y="12" width="448" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#B83227" strokeWidth="3" />
            <text x="248" y="38" textAnchor="middle" fill="#991B1B" fontSize="17.5" fontWeight="900">
              {lang === 'id' ? '🏠 RUMAH GADANG (Sumatera Barat)' : '🏠 RUMAH GADANG (West Sumatra)'}
            </text>
          </g>

          <g onClick={() => setPin('loft')} className="cursor-pointer">
            <rect x="528" y="12" width="448" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#1D476E" strokeWidth="3" />
            <text x="752" y="38" textAnchor="middle" fill="#1D476E" fontSize="17.5" fontWeight="900">
              {lang === 'id' ? '🏕️ RUMAH HONAI (Pegunungan Papua)' : '🏕️ RUMAH HONAI (Papua Highlands)'}
            </text>
          </g>

          {/* 4 INTERACTIVE HOTSPOT PINS */}
          <g onClick={() => setPin('gonjong')} className="cursor-pointer">
            <circle cx="256" cy="146" r="24" fill="#F7CB3D" fillOpacity="0.45" />
            <circle cx="256" cy="146" r="16" fill={pin === 'gonjong' ? '#EE7B24' : '#B83227'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="256" y="152" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">1</text>
          </g>

          <g onClick={() => setPin('stilts')} className="cursor-pointer">
            <circle cx="282" cy="382" r="24" fill="#38BDF8" fillOpacity="0.45" />
            <circle cx="282" cy="382" r="16" fill={pin === 'stilts' ? '#EE7B24' : '#15803D'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="282" y="388" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">2</text>
          </g>

          <g onClick={() => setPin('loft')} className="cursor-pointer">
            <circle cx="774" cy="246" r="24" fill="#F7CB3D" fillOpacity="0.45" />
            <circle cx="774" cy="246" r="16" fill={pin === 'loft' ? '#EE7B24' : '#1D476E'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="774" y="252" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">3</text>
          </g>

          <g onClick={() => setPin('hearth')} className="cursor-pointer">
            <circle cx="750" cy="348" r="24" fill="#FB923C" fillOpacity="0.48" />
            <circle cx="750" cy="348" r="16" fill={pin === 'hearth' ? '#EE7B24' : '#DC2626'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="750" y="354" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">4</text>
          </g>

          {/* Clean Bottom Adaptation Ribbons */}
          <rect x="26" y="510" width="444" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="248" y="534" textAnchor="middle" fill="#FEF3C7" fontSize="14.5" fontWeight="800">
            {lang === 'id' ? 'Tropis Panas & Hujan → Atap Curam + Kolong Sejuk' : 'Hot & Rainy → Steep Roof + Cool Stilt Airflow'}
          </text>

          <rect x="530" y="510" width="444" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="752" y="534" textAnchor="middle" fill="#BAE6FD" fontSize="14.5" fontWeight="800">
            {lang === 'id' ? 'Gunung Dingin → Kubah Jerami + Tungku Hangat' : 'Cold Highlands → Thick Straw Dome + Warm Hearth'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['gonjong', 'stilts', 'loft', 'hearth'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 12. CHAPTER 4 — INTERACTIVE 3D NEEDS & PRIORITY PYRAMID
// =========================================================================
const EconomyNeedsPyramid3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type TierKey = 'primary' | 'secondary' | 'tertiary';
  const [tier, setTier] = useState<TierKey>('primary');

  const TIERS: Record<
    TierKey,
    { emoji: string; badge: { en: string; id: string }; rule: { en: string; id: string }; items: { en: string; id: string } }
  > = {
    primary: {
      emoji: '🍚',
      badge: { en: 'LEVEL 1: PRIMARY NEEDS (Kebutuhan Primer)', id: 'TINGKAT 1: KEBUTUHAN PRIMER (Wajib Hidup)' },
      rule: {
        en: 'PRIORITY #1 (Must Fulfill First!) — Without Food & Water (Pangan), Clothing (Sandang), and Shelter (Papan), humans cannot survive healthily.',
        id: 'PRIORITAS #1 (Wajib Didahulukan!) — Tanpa Pangan (makanan/air), Sandang (pakaian), dan Papan (rumah), manusia tidak bisa bertahan hidup sehat.',
      },
      items: {
        en: 'Examples: Rice & veggies, clean drinking water, school uniform, safe family home, essential medicine.',
        id: 'Contoh: Nasi & sayur bergizi, air minum bersih, pakaian sehari-hari, rumah tinggal aman, obat saat sakit.',
      },
    },
    secondary: {
      emoji: '📚',
      badge: { en: 'LEVEL 2: SECONDARY NEEDS (Kebutuhan Sekunder)', id: 'TINGKAT 2: KEBUTUHAN SEKUNDER (Penunjang)' },
      rule: {
        en: 'PRIORITY #2 (After Primary Is Met!) — Supports education, comfort, health, and getting to school smoothly.',
        id: 'PRIORITAS #2 (Setelah Primer Terpenuhi!) — Menunjang belajar, kenyamanan, kesehatan, dan transportasi harian.',
      },
      items: {
        en: 'Examples: School textbooks, backpack, study desk, eyeglasses, bicycle to school, basic family phone.',
        id: 'Contoh: Buku sekolah, tas punggung, meja belajar, kacamata baca, sepeda ke sekolah, alat komunikasi.',
      },
    },
    tertiary: {
      emoji: '💎',
      badge: { en: 'LEVEL 3: TERTIARY WANTS (Kebutuhan Tersier / Keinginan)', id: 'TINGKAT 3: KEBUTUHAN TERSIER (Keinginan / Mewah)' },
      rule: {
        en: 'PRIORITY #3 (Delay or Save Up!) — Fun luxury extras you can happily live without until Needs & Savings are safely covered!',
        id: 'PRIORITAS #3 (Tunda / Tabung Dulu!) — Keinginan mewah atau koleksi yang boleh dibeli hanya jika Kebutuhan & Tabungan sudah aman!',
      },
      items: {
        en: 'Examples: Rare collectible toys, expensive game skins, luxury jewelry, designer sneakers.',
        id: 'Contoh: Mainan koleksi mahal, skin game berbayar, perhiasan mewah, sepatu edisi kolektor.',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🔺 <Bi inline lang={lang} text={{ en: 'Interactive 3D Priority Pyramid — Tap Any Level to Inspect!', id: 'Piramida 3D Skala Prioritas Kebutuhan — Ketuk Tiap Tingkat!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]/40">
          Merdeka Bab 7 Topik A
        </span>
      </div>

      <svg viewBox="0 0 780 300" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#FFFDF7] to-[#F3EEE0] select-none">
        <defs>
          <linearGradient id="pyrGreen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="65%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>
          <linearGradient id="pyrBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="65%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="pyrGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="65%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <filter id="pyrShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#1E293B" floodOpacity="0.2" />
          </filter>
        </defs>

        {/* LEVEL 3 PEAK: TERTIARY WANTS */}
        <g onClick={() => setTier('tertiary')} className="cursor-pointer" filter="url(#pyrShadow)">
          <polygon
            points="250,24 328,108 172,108"
            fill="url(#pyrGold)"
            stroke={tier === 'tertiary' ? '#1F2933' : '#9A3412'}
            strokeWidth={tier === 'tertiary' ? 4 : 2.2}
          />
          <polygon points="250,24 328,108 352,96 250,24" fill="#C2410C" opacity="0.85" />
          <text x="250" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">💎</text>
          <text x="250" y="96" textAnchor="middle" fill="#1F2933" fontSize="12" fontWeight="900">
            {lang === 'id' ? '3. TERSIER' : '3. TERTIARY'}
          </text>
          {/* Right Callout Card */}
          <line x1="336" y1="68" x2="432" y2="68" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="5 4" />
          <rect
            x="434"
            y="34"
            width="324"
            height="68"
            rx="14"
            fill={tier === 'tertiary' ? '#FFF0DB' : '#FFFFFF'}
            stroke={tier === 'tertiary' ? '#EA580C' : '#CBD5E1'}
            strokeWidth={tier === 'tertiary' ? 3 : 2}
          />
          <text x="452" y="59" fill="#9A3412" fontSize="13.5" fontWeight="900">
            💎 {lang === 'id' ? '3. Tersier (Keinginan / Mewah)' : '3. Tertiary Wants (Luxury)'}
          </text>
          <text x="452" y="81" fill="#475569" fontSize="11.5" fontWeight="700">
            {lang === 'id' ? 'Mainan koleksi, skin game → Tunda / Tabung!' : 'Rare toys, game skins → Delay or Save!'}
          </text>
        </g>

        {/* LEVEL 2 MIDDLE: SECONDARY NEEDS */}
        <g onClick={() => setTier('secondary')} className="cursor-pointer" filter="url(#pyrShadow)">
          <polygon
            points="166,116 334,116 394,194 106,194"
            fill="url(#pyrBlue)"
            stroke={tier === 'secondary' ? '#1F2933' : '#0369A1'}
            strokeWidth={tier === 'secondary' ? 4 : 2.2}
          />
          <polygon points="334,116 394,194 416,180 356,106" fill="#0369A1" opacity="0.85" />
          <text x="250" y="150" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
            📚 {lang === 'id' ? '2. SEKUNDER' : '2. SECONDARY'}
          </text>
          <text x="250" y="172" textAnchor="middle" fill="#0C4A6E" fontSize="11.5" fontWeight="900">
            {lang === 'id' ? 'Belajar, Sepeda & Kenyamanan' : 'Books, Bike & Daily Comfort'}
          </text>
          {/* Right Callout Card */}
          <line x1="382" y1="154" x2="432" y2="154" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="5 4" />
          <rect
            x="434"
            y="118"
            width="324"
            height="70"
            rx="14"
            fill={tier === 'secondary' ? '#E3F1FA' : '#FFFFFF'}
            stroke={tier === 'secondary' ? '#0284C7' : '#CBD5E1'}
            strokeWidth={tier === 'secondary' ? 3 : 2}
          />
          <text x="452" y="144" fill="#0C4A6E" fontSize="13.5" fontWeight="900">
            📚 {lang === 'id' ? '2. Sekunder (Penunjang Hidup)' : '2. Secondary Needs (Support)'}
          </text>
          <text x="452" y="167" fill="#334155" fontSize="11.5" fontWeight="700">
            {lang === 'id' ? 'Buku, tas, sepeda, kacamata → Prioritas #2!' : 'Books, backpack, bike, glasses → Priority #2!'}
          </text>
        </g>

        {/* LEVEL 1 BASE: PRIMARY NEEDS */}
        <g onClick={() => setTier('primary')} className="cursor-pointer" filter="url(#pyrShadow)">
          <polygon
            points="98,202 402,202 456,282 44,282"
            fill="url(#pyrGreen)"
            stroke={tier === 'primary' ? '#1F2933' : '#14532D'}
            strokeWidth={tier === 'primary' ? 4 : 2.2}
          />
          <polygon points="402,202 456,282 476,266 422,190" fill="#166534" opacity="0.88" />
          <text x="250" y="236" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
            🍚 1. {lang === 'id' ? 'KEBUTUHAN PRIMER' : 'PRIMARY NEEDS'}
          </text>
          <text x="250" y="261" textAnchor="middle" fill="#052E16" fontSize="12.5" fontWeight="900">
            {lang === 'id' ? 'Pangan • Sandang • Papan (WAJIB #1!)' : 'Food/Water • Clothing • Shelter (#1 FIRST!)'}
          </text>
          {/* Right Callout Card */}
          <rect
            x="484"
            y="204"
            width="274"
            height="76"
            rx="14"
            fill={tier === 'primary' ? '#E5F6DF' : '#FFFFFF'}
            stroke={tier === 'primary' ? '#15803D' : '#CBD5E1'}
            strokeWidth={tier === 'primary' ? 3 : 2}
          />
          <text x="500" y="230" fill="#14532D" fontSize="13.5" fontWeight="900">
            🍚 {lang === 'id' ? '1. Primer (Wajib Utama!)' : '1. Primary (Survival First!)'}
          </text>
          <text x="500" y="251" fill="#166534" fontSize="11.2" fontWeight="700">
            {lang === 'id' ? 'Pangan, Sandang, Papan + Obat' : 'Food, Water, Clothes, Home'}
          </text>
          <text x="500" y="268" fill="#15803D" fontSize="10.8" fontWeight="800">
            {lang === 'id' ? '★ Selalu Penuhi Paling Awal!' : '★ Always Cover #1 First!'}
          </text>
        </g>
      </svg>

      {/* Interactive Tier Detail Box */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3.5 space-y-1.5">
        <div className="font-fun font-bold text-xs sm:text-sm text-[#D95B24]">
          {TIERS[tier].emoji} {lang === 'id' ? TIERS[tier].badge.id : TIERS[tier].badge.en}
        </div>
        <p className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <Bi inline lang={lang} text={TIERS[tier].rule} />
        </p>
        <p className="text-xs font-bold text-[#1D476E]">
          <Bi inline lang={lang} text={TIERS[tier].items} />
        </p>
      </div>
    </div>
  );
};

// =========================================================================
// 13. CHAPTER 4 — 3D ISOMETRIC DIORAMA: ECONOMIC SUPPLY CHAIN
// =========================================================================
const EconomySupplyChain3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type ChainPin = 'producer' | 'transport' | 'market' | 'consumer';
  const [pin, setPin] = useState<ChainPin>('producer');

  const PINS: Record<ChainPin, { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }> = {
    producer: {
      emoji: '👨‍🌾',
      title: { en: '1. Production (Petani = Produsen)', id: '1. Produksi (Petani = Produsen)' },
      desc: {
        en: 'Village farmers plant, irrigate, and harvest golden rice paddy — turning seeds, soil, and sunlight into essential food goods!',
        id: 'Petani desa menanam, mengairi, dan memanen padi emas — menghasilkan bahan pangan pokok yang dibutuhkan semua warga!',
      },
    },
    transport: {
      emoji: '🚚',
      title: { en: '2a. Distribution Transport (Truk Ekspedisi)', id: '2a. Distribusi Angkutan (Truk Kargo)' },
      desc: {
        en: 'Delivery trucks and cargo ships carry milled rice sacks safely from rural farms along roads and seas to towns and cities!',
        id: 'Truk ekspedisi dan kapal kargo mengangkut karung beras dari desa melewati jalan raya dan lautan hingga sampai ke kota!',
      },
    },
    market: {
      emoji: '🏪',
      title: { en: '2b. Market Retail (Pedagang Pasar UMKM)', id: '2b. Pasar & Pedagang UMKM' },
      desc: {
        en: 'Friendly traditional market stalls and shops display fresh harvests so neighborhood families can easily buy exact portions with Rupiah or QRIS!',
        id: 'Pedagang pasar tradisional dan toko UMKM menyediakan hasil panen segar agar keluarga mudah membeli dengan Rupiah atau QRIS!',
      },
    },
    consumer: {
      emoji: '🍽️',
      title: { en: '3. Consumption (Keluarga = Konsumen)', id: '3. Konsumsi (Keluarga = Konsumen)' },
      desc: {
        en: 'Inside the sunlit cutaway home, parents and children cook and enjoy nutritious steamed rice — completing the community economic chain!',
        id: 'Di dalam rumah hangat ini, orang tua dan anak-anak memasak serta menyantap nasi bergizi — melengkapi rantai ekonomi masyarakat!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🚚 <Bi inline lang={lang} text={{ en: '3D Cutaway Economic Supply Chain — Tap Pins 1–4!', id: 'Diorama 3D Cutaway Rantai Ekonomi — Ketuk Pin 1–4!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Merdeka Bab 7 Topik C × Cambridge GP
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#FAF8F2] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <image
            href="/images/diagrams/ch4-supply-chain-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* 3 Top Flow Stage Banners Connected by Arrows */}
          <g onClick={() => setPin('producer')} className="cursor-pointer">
            <rect x="22" y="12" width="288" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#15803D" strokeWidth="3" />
            <text x="166" y="38" textAnchor="middle" fill="#14532D" fontSize="16.5" fontWeight="900">
              {lang === 'id' ? '🌾 1. PRODUKSI (Desa)' : '🌾 1. PRODUCTION (Farm)'}
            </text>
          </g>

          <line x1="316" y1="32" x2="342" y2="32" stroke="#1F2933" strokeWidth="4" strokeLinecap="round" />
          <polygon points="352,32 338,24 338,40" fill="#1F2933" />

          <g onClick={() => setPin('transport')} className="cursor-pointer">
            <rect x="356" y="12" width="288" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#EA580C" strokeWidth="3" />
            <text x="500" y="38" textAnchor="middle" fill="#9A3412" fontSize="16.5" fontWeight="900">
              {lang === 'id' ? '🚚 2. DISTRIBUSI (Pasar)' : '🚚 2. DISTRIBUTION (Market)'}
            </text>
          </g>

          <line x1="650" y1="32" x2="676" y2="32" stroke="#1F2933" strokeWidth="4" strokeLinecap="round" />
          <polygon points="686,32 672,24 672,40" fill="#1F2933" />

          <g onClick={() => setPin('consumer')} className="cursor-pointer">
            <rect x="690" y="12" width="288" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#1D476E" strokeWidth="3" />
            <text x="834" y="38" textAnchor="middle" fill="#1D476E" fontSize="16.5" fontWeight="900">
              {lang === 'id' ? '🍽️ 3. KONSUMSI (Rumah)' : '🍽️ 3. CONSUMPTION (Home)'}
            </text>
          </g>

          {/* 4 INTERACTIVE HOTSPOT PINS ON THE 3D DIORAMA */}
          <g onClick={() => setPin('producer')} className="cursor-pointer">
            <circle cx="272" cy="282" r="24" fill="#4ADE80" fillOpacity="0.45" />
            <circle cx="272" cy="282" r="16" fill={pin === 'producer' ? '#EE7B24' : '#15803D'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="272" y="288" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">1</text>
          </g>

          <g onClick={() => setPin('transport')} className="cursor-pointer">
            <circle cx="562" cy="340" r="24" fill="#F7CB3D" fillOpacity="0.48" />
            <circle cx="562" cy="340" r="16" fill={pin === 'transport' ? '#EE7B24' : '#D97706'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="562" y="346" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">2</text>
          </g>

          <g onClick={() => setPin('market')} className="cursor-pointer">
            <circle cx="592" cy="224" r="24" fill="#FB923C" fillOpacity="0.45" />
            <circle cx="592" cy="224" r="16" fill={pin === 'market' ? '#EE7B24' : '#C2410C'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="592" y="230" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">3</text>
          </g>

          <g onClick={() => setPin('consumer')} className="cursor-pointer">
            <circle cx="824" cy="296" r="24" fill="#38BDF8" fillOpacity="0.45" />
            <circle cx="824" cy="296" r="16" fill={pin === 'consumer' ? '#EE7B24' : '#1D476E'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="824" y="302" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">4</text>
          </g>

          {/* 3 Clean Bottom Role Ribbons */}
          <rect x="24" y="510" width="286" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="167" y="534" textAnchor="middle" fill="#BBF7D0" fontSize="14" fontWeight="800">
            {lang === 'id' ? 'Petani = Produsen (Menghasilkan)' : 'Farmer = Producer (Creates Goods)'}
          </text>

          <rect x="357" y="510" width="286" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="500" y="534" textAnchor="middle" fill="#FED7AA" fontSize="14" fontWeight="800">
            {lang === 'id' ? 'Truk & Pasar = Distributor' : 'Truck & Stall = Distributor'}
          </text>

          <rect x="690" y="510" width="286" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="833" y="534" textAnchor="middle" fill="#BAE6FD" fontSize="14" fontWeight="800">
            {lang === 'id' ? 'Keluarga = Konsumen (Menikmati)' : 'Family = Consumer (Uses Goods)'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['producer', 'transport', 'market', 'consumer'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 14. CHAPTER 5 — INTERACTIVE 3D MIRRORS & 45° SUBMARINE PERISCOPE EXPLORER
// =========================================================================
const LightMirrorsPeriscope3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type MirrorTab = 'periscope' | 'mirrors';
  const [tab, setTab] = useState<MirrorTab>('periscope');

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🪞 <Bi inline lang={lang} text={{ en: '3D Reflection Explorer: 45° Periscope vs. 3 Mirror Types!', id: 'Penjelajah Pemantulan 3D: Periskop 45° vs. 3 Jenis Cermin!' }} />
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTab('periscope')}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              tab === 'periscope' ? 'bg-[#224E7A] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#E3F1FA]'
            }`}
          >
            🔭 {lang === 'id' ? '1. Periskop 45° Cutaway' : '1. 45° Periscope Cutaway'}
          </button>
          <button
            type="button"
            onClick={() => setTab('mirrors')}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              tab === 'mirrors' ? 'bg-[#EE7B24] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF0DB]'
            }`}
          >
            🪞 {lang === 'id' ? '2. 3 Jenis Cermin' : '2. 3 Mirror Types'}
          </button>
        </div>
      </div>

      {tab === 'periscope' && (
        <svg viewBox="0 0 780 300" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#DBEAFE] via-[#E0F2FE] to-[#1E3A5F] select-none">
          <defs>
            <linearGradient id="periTube3d" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="30%" stopColor="#64748B" />
              <stop offset="70%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="periMirror3d" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          {/* Sky + Ocean Surface Line */}
          <rect x="0" y="128" width="780" height="172" fill="#0C4A6E" opacity="0.82" />
          <path d="M0,128 Q60,118 120,128 T240,128 T360,128 T480,128 T600,128 T720,128 T780,128" fill="none" stroke="#BAE6FD" strokeWidth="4" />

          {/* Cargo Ship above ocean on LEFT */}
          <g transform="translate(80, 62)">
            <rect x="26" y="16" width="50" height="24" rx="4" fill="#FFFDF7" stroke="#1F2933" strokeWidth="2" />
            <rect x="38" y="4" width="14" height="14" fill="#DC2626" stroke="#1F2933" strokeWidth="2" />
            <path d="M6,40 L108,40 L94,64 L18,64 Z" fill="#EA580C" stroke="#1F2933" strokeWidth="2.5" />
            <text x="56" y="-6" textAnchor="middle" fill="#1D476E" fontSize="12" fontWeight="900">
              🚢 {lang === 'id' ? 'Kapal di Atas Laut' : 'Ship Above Waves'}
            </text>
          </g>

          {/* 3D Cutaway Z-Shaped Periscope Tube */}
          <path
            d="M320,56 L422,56 L422,256 L532,256 L532,202 L462,202 L462,108 L320,108 Z"
            fill="url(#periTube3d)"
            stroke="#0F172A"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Cutaway Inner Hollow Wall */}
          <path
            d="M324,64 L414,64 L414,248 L528,248 L528,210 L454,210 L454,100 L324,100 Z"
            fill="#1E293B"
          />

          {/* TOP 45° PLANE MIRROR */}
          <line x1="398" y1="62" x2="454" y2="112" stroke="url(#periMirror3d)" strokeWidth="9" strokeLinecap="round" />
          <rect x="466" y="44" width="182" height="44" rx="12" fill="#FFFDF7" stroke="#1D476E" strokeWidth="2.2" />
          <text x="557" y="64" textAnchor="middle" fill="#1D476E" fontSize="11.5" fontWeight="900">
            🪞 {lang === 'id' ? 'Cermin Datar #1 (45°)' : 'Plane Mirror #1 (45°)'}
          </text>
          <text x="557" y="80" textAnchor="middle" fill="#0284C7" fontSize="10.5" fontWeight="800">
            {lang === 'id' ? 'Pantul 90° ke bawah!' : 'Reflects 90° straight down!'}
          </text>

          {/* BOTTOM 45° PLANE MIRROR */}
          <line x1="406" y1="196" x2="462" y2="246" stroke="url(#periMirror3d)" strokeWidth="9" strokeLinecap="round" />
          <rect x="190" y="204" width="194" height="44" rx="12" fill="#FFFDF7" stroke="#1D476E" strokeWidth="2.2" />
          <text x="287" y="224" textAnchor="middle" fill="#1D476E" fontSize="11.5" fontWeight="900">
            🪞 {lang === 'id' ? 'Cermin Datar #2 (45°)' : 'Plane Mirror #2 (45°)'}
          </text>
          <text x="287" y="240" textAnchor="middle" fill="#0284C7" fontSize="10.5" fontWeight="800">
            {lang === 'id' ? 'Pantul 90° lurus ke mata!' : 'Reflects 90° into eye!'}
          </text>

          {/* STRAIGHT GOLDEN LIGHT RAY PATH WITH ARROWS */}
          <polyline
            points="196,84 432,84 432,226 570,226"
            fill="none"
            stroke="#FDE047"
            strokeWidth="5.5"
            strokeDasharray="10 6"
            className="animate-dash-flow"
          />
          <polygon points="310,84 294,76 294,92" fill="#FDE047" />
          <polygon points="432,168 424,152 440,152" fill="#FDE047" />
          <polygon points="562,226 546,218 546,234" fill="#FDE047" />

          {/* Sailor Eye Underwater on RIGHT */}
          <g transform="translate(626, 224)">
            <path d="M-34,0 Q0,-26 34,0 Q0,26 -34,0 Z" fill="#FFFFFF" stroke="#1F2933" strokeWidth="3" />
            <circle cx="-6" cy="0" r="13" fill="#2563EB" />
            <circle cx="-8" cy="0" r="6" fill="#0F172A" />
            <circle cx="-11" cy="-4" r="3" fill="#FFFFFF" />
            <text x="0" y="-34" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="900">
              👁️ {lang === 'id' ? 'Mata Pelaut' : 'Sailor’s Eye'}
            </text>
          </g>

          {/* Bottom Rule Ribbon */}
          <rect x="130" y="264" width="520" height="28" rx="14" fill="#0F172A" fillOpacity="0.88" />
          <text x="390" y="282" textAnchor="middle" fill="#FEF08A" fontSize="11.5" fontWeight="800">
            {lang === 'id'
              ? 'Cahaya TETAP merambat lurus — dua cermin miring 45° memantulkannya 2×90°!'
              : 'Light STILL travels strictly straight — two 45° mirrors bounce it twice by 90°!'}
          </text>
        </svg>
      )}

      {tab === 'mirrors' && (
        <svg viewBox="0 0 780 275" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#0F1B2B] to-[#1E293B] select-none">
          {/* PANEL 1: PLANE MIRROR */}
          <g transform="translate(18, 16)">
            <rect x="0" y="0" width="234" height="242" rx="18" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
            <text x="117" y="28" textAnchor="middle" fill="#7DD3FC" fontSize="14" fontWeight="900">
              1. {lang === 'id' ? 'Cermin Datar' : 'Plane Mirror'}
            </text>
            {/* Flat mirror bar */}
            <rect x="172" y="54" width="12" height="122" rx="3" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="2" />
            {/* Parallel incoming & reflected rays */}
            <line x1="36" y1="78" x2="170" y2="96" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="170" y1="96" x2="36" y2="114" stroke="#38BDF8" strokeWidth="3.5" />
            <line x1="36" y1="126" x2="170" y2="144" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="170" y1="144" x2="36" y2="162" stroke="#38BDF8" strokeWidth="3.5" />
            <text x="117" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
              {lang === 'id' ? 'Tegak • Sama Besar' : 'Upright • Same Size'}
            </text>
            <text x="117" y="224" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontWeight="700">
              {lang === 'id' ? 'Cermin rias & Periskop' : 'Bathroom & Periscope'}
            </text>
          </g>

          {/* PANEL 2: CONVEX MIRROR (SPREADING WIDE VIEW) */}
          <g transform="translate(273, 16)">
            <rect x="0" y="0" width="234" height="242" rx="18" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
            <text x="117" y="28" textAnchor="middle" fill="#FDE047" fontSize="14" fontWeight="900">
              2. {lang === 'id' ? 'Cermin Cembung' : 'Convex Mirror'}
            </text>
            {/* Outward bulging mirror */}
            <path d="M182,54 Q152,115 182,176" fill="none" stroke="#BAE6FD" strokeWidth="10" strokeLinecap="round" />
            {/* Parallel incoming rays diverge outward */}
            <line x1="36" y1="84" x2="166" y2="84" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="166" y1="84" x2="54" y2="52" stroke="#38BDF8" strokeWidth="3.5" />
            <line x1="36" y1="115" x2="161" y2="115" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="36" y1="146" x2="166" y2="146" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="166" y1="146" x2="54" y2="178" stroke="#38BDF8" strokeWidth="3.5" />
            <text x="117" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
              {lang === 'id' ? 'Diperkecil • Sudut Luas!' : 'Smaller • Wide Road View!'}
            </text>
            <text x="117" y="224" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
              {lang === 'id' ? 'Spion mobil & tikungan' : 'Side mirrors & corners'}
            </text>
          </g>

          {/* PANEL 3: CONCAVE MIRROR (FOCUSING / MAGNIFYING) */}
          <g transform="translate(528, 16)">
            <rect x="0" y="0" width="234" height="242" rx="18" fill="#1E293B" stroke="#22C55E" strokeWidth="2.5" />
            <text x="117" y="28" textAnchor="middle" fill="#86EFAC" fontSize="14" fontWeight="900">
              3. {lang === 'id' ? 'Cermin Cekung' : 'Concave Mirror'}
            </text>
            {/* Inward curved mirror */}
            <path d="M162,54 Q192,115 162,176" fill="none" stroke="#BAE6FD" strokeWidth="10" strokeLinecap="round" />
            {/* Parallel rays converge to bright focal point */}
            <line x1="36" y1="78" x2="170" y2="78" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="170" y1="78" x2="88" y2="115" stroke="#4ADE80" strokeWidth="3.5" />
            <line x1="36" y1="115" x2="176" y2="115" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="36" y1="152" x2="170" y2="152" stroke="#FACC15" strokeWidth="3.5" />
            <line x1="170" y1="152" x2="88" y2="115" stroke="#4ADE80" strokeWidth="3.5" />
            <circle cx="88" cy="115" r="7" fill="#FDE047" stroke="#FFFFFF" strokeWidth="2" />
            <text x="117" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
              {lang === 'id' ? 'Fokus / Diperbesar Dekat' : 'Focuses / Magnifies Close'}
            </text>
            <text x="117" y="224" textAnchor="middle" fill="#BBF7D0" fontSize="10.5" fontWeight="700">
              {lang === 'id' ? 'Dokter gigi & reflektor senter' : 'Dentist & torch reflector'}
            </text>
          </g>
        </svg>
      )}
    </div>
  );
};

// =========================================================================
// 15. CHAPTER 5 — 3D OPTICAL LAB: REFRACTION IN WATER VS. PRISM DISPERSION
// =========================================================================
const LightRefractionPrism3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type OptPin = 'air' | 'bend' | 'white' | 'rainbow';
  const [pin, setPin] = useState<OptPin>('bend');

  const PINS: Record<OptPin, { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }> = {
    air: {
      emoji: '💨',
      title: { en: 'Fast Light in Air (Medium Renggang)', id: 'Cahaya Cepat di Udara' },
      desc: {
        en: 'Above the water line, light zips super fast through air straight from the yellow pencil to your eye — showing its true position!',
        id: 'Di atas permukaan air, cahaya melaju sangat cepat melewati udara lurus dari pensil menuju matamu — menampilkan posisi aslinya!',
      },
    },
    bend: {
      emoji: '💧',
      title: { en: 'Refraction Bend at Water Line (Pembiasan)', id: 'Pembelokan Cahaya di Batas Air (Refraksi)' },
      desc: {
        en: 'Water is denser than air! Light rays leaving the underwater pencil speed up and BEND when entering air, making the straight pencil look shifted & thicker!',
        id: 'Air lebih rapat daripada udara! Sinar dari bagian pensil di dalam air melaju lebih cepat dan MEMBELOK saat keluar ke udara sehingga pensil tampak patah & lebih besar!',
      },
    },
    white: {
      emoji: '🔦',
      title: { en: 'White Light = Hidden Mix of 7 Colors!', id: 'Cahaya Putih = Gabungan 7 Warna!' },
      desc: {
        en: 'This crisp white beam entering the glass prism already carries Red, Orange, Yellow, Green, Blue, Indigo, and Violet blended tightly together!',
        id: 'Berkas cahaya putih yang masuk ke prisma ini sebenarnya sudah mengandung Merah, Jingga, Kuning, Hijau, Biru, Nila, dan Ungu yang menyatu!',
      },
    },
    rainbow: {
      emoji: '🌈',
      title: { en: 'Prism Dispersion: ROYGBIV / Me-Ji-Ku-Hi-Bi-Ni-U', id: 'Dispersi Prisma: Me-Ji-Ku-Hi-Bi-Ni-U' },
      desc: {
        en: 'Inside glass, Red bends the least (top band) while Violet bends the most (bottom band) — fanning white light cleanly into the 7 rainbow colors!',
        id: 'Di dalam kaca, Merah paling sedikit dibiaskan (paling atas) dan Ungu paling banyak dibiaskan (paling bawah) — menguraikan cahaya putih jadi pelangi!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🌈 <Bi inline lang={lang} text={{ en: '3D Optical Lab: Refraction vs. Prism Dispersion — Tap Pins 1–4!', id: 'Lab Optik 3D: Pembiasan vs. Dispersi Prisma — Ketuk Pin 1–4!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#FFF8D6] text-[#9A6500] border border-[#E5A910]/60">
          Cambridge 6Pl.02
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#0F172A] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <image
            href="/images/diagrams/ch5-refraction-prism-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Top Bilingual Title Pills */}
          <g onClick={() => setPin('bend')} className="cursor-pointer">
            <rect x="24" y="12" width="448" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#0284C7" strokeWidth="3" />
            <text x="248" y="38" textAnchor="middle" fill="#0C4A6E" fontSize="17" fontWeight="900">
              {lang === 'id' ? '🥤 PEMBIASAN (Refraksi di Air)' : '🥤 REFRACTION (Bending in Water)'}
            </text>
          </g>

          <g onClick={() => setPin('rainbow')} className="cursor-pointer">
            <rect x="528" y="12" width="448" height="40" rx="20" fill="#1E293B" fillOpacity="0.94" stroke="#F7CB3D" strokeWidth="3" />
            <text x="752" y="38" textAnchor="middle" fill="#FEF08A" fontSize="17" fontWeight="900">
              {lang === 'id' ? '🌈 PENGURAIAN (Dispersi Prisma)' : '🌈 DISPERSION (Prism Rainbow)'}
            </text>
          </g>

          {/* 4 INTERACTIVE HOTSPOT PINS */}
          <g onClick={() => setPin('air')} className="cursor-pointer">
            <circle cx="348" cy="148" r="23" fill="#38BDF8" fillOpacity="0.4" />
            <circle cx="348" cy="148" r="16" fill={pin === 'air' ? '#EE7B24' : '#0284C7'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="348" y="154" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">1</text>
          </g>

          <g onClick={() => setPin('bend')} className="cursor-pointer">
            <circle cx="268" cy="272" r="24" fill="#F7CB3D" fillOpacity="0.45" />
            <circle cx="268" cy="272" r="16" fill={pin === 'bend' ? '#EE7B24' : '#1D476E'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="268" y="278" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">2</text>
          </g>

          <g onClick={() => setPin('white')} className="cursor-pointer">
            <circle cx="596" cy="196" r="23" fill="#FFFFFF" fillOpacity="0.4" />
            <circle cx="596" cy="196" r="16" fill={pin === 'white' ? '#EE7B24' : '#334155'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="596" y="202" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">3</text>
          </g>

          <g onClick={() => setPin('rainbow')} className="cursor-pointer">
            <circle cx="894" cy="296" r="24" fill="#F7CB3D" fillOpacity="0.45" />
            <circle cx="894" cy="296" r="16" fill={pin === 'rainbow' ? '#EE7B24' : '#7C3AED'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="894" y="302" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">4</text>
          </g>

          {/* Clean Bottom Comparison Ribbons */}
          <rect x="26" y="510" width="444" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="248" y="534" textAnchor="middle" fill="#BAE6FD" fontSize="14.5" fontWeight="800">
            {lang === 'id' ? 'Udara ↔ Air: Kecepatan Berubah → Pensil Tampak Patah!' : 'Air ↔ Water: Light Changes Speed → Looks Bent!'}
          </text>

          <rect x="530" y="510" width="444" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="752" y="534" textAnchor="middle" fill="#FEF08A" fontSize="14.5" fontWeight="800">
            {lang === 'id' ? 'Cahaya Putih → Me-Ji-Ku-Hi-Bi-Ni-U (7 Warna!)' : 'White Light → R-O-Y-G-B-I-V (7 Colors!)'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['air', 'bend', 'white', 'rainbow'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 16. CHAPTER 5 — 3D CUTAWAY HUMAN EYE ANATOMY (6 INTERACTIVE CALLOUTS!)
// =========================================================================
const LightEyeCutaway3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type EyePart = 'cornea' | 'iris' | 'pupil' | 'lens' | 'retina' | 'nerve';
  const [part, setPart] = useState<EyePart>('cornea');

  const PARTS: Record<EyePart, { num: number; emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }> = {
    cornea: {
      num: 1,
      emoji: '🛡️',
      title: { en: '1. Cornea (Kornea)', id: '1. Kornea (Selaput Bening)' },
      desc: {
        en: 'Clear curved protective glass-like window at the front of the eye — lets light pass through and begins bending (focusing) rays inward!',
        id: 'Selaput bening melengkung pelindung bagian depan mata — meneruskan cahaya sekaligus mulai memfokuskan sinar masuk!',
      },
    },
    iris: {
      num: 2,
      emoji: '🎨',
      title: { en: '2. Iris (Selaput Pelangi)', id: '2. Iris (Selaput Pelangi)' },
      desc: {
        en: 'The colorful muscular ring (brown, black, or blue) that automatically opens or closes the pupil depending on room brightness!',
        id: 'Cincin otot pemberi warna mata yang otomatis melebarkan atau mengecilkan ukuran pupil sesuai terang-gelapnya cahaya!',
      },
    },
    pupil: {
      num: 3,
      emoji: '⚫',
      title: { en: '3. Pupil (Anak Mata)', id: '3. Pupil (Anak Mata)' },
      desc: {
        en: 'The dark central opening controlling light entry: SHRINKS in bright midday sun to protect the retina, and WIDENS in dim rooms so you see better!',
        id: 'Celah hitam pengatur banyak cahaya masuk: MENGECIL di tempat terang agar tak silau, dan MELEBAR di tempat gelap!',
      },
    },
    lens: {
      num: 4,
      emoji: '🔍',
      title: { en: '4. Eye Lens (Lensa Mata)', id: '4. Lensa Mata (Daya Akomodasi)' },
      desc: {
        en: 'Crystal-clear flexible biconvex lens that thickens for nearby books and flattens for distant trees so images focus razor-sharp onto the retina!',
        id: 'Lensa bening lentur yang bisa mencembung untuk benda dekat dan memipih untuk benda jauh agar bayangan jatuh tepat tajam di retina!',
      },
    },
    retina: {
      num: 5,
      emoji: '🖼️',
      title: { en: '5. Retina (Selaput Jala)', id: '5. Retina (Selaput Jala)' },
      desc: {
        en: 'Light-sensitive golden-coral screen lining the back wall of the eyeball — captures sharp upside-down images using millions of light-detecting cells!',
        id: 'Layar peka cahaya di dinding belakang bola mata — menangkap bayangan tajam (terbalik) lewat jutaan sel penerima cahaya!',
      },
    },
    nerve: {
      num: 6,
      emoji: '🧠',
      title: { en: '6. Optic Nerve (Saraf Optik)', id: '6. Saraf Optik (Ke Otak)' },
      desc: {
        en: 'Super-fast nerve cable sending electrical signals from the retina straight to your brain — which instantly flips the image upright so you see clearly!',
        id: 'Kabel saraf cepat pengirim sinyal bayangan dari retina menuju otak — otak langsung membalik bayangan jadi tegak dan bermakna!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          👁️ <Bi inline lang={lang} text={{ en: '3D Cutaway Human Eye Model — Tap Any Part 1–6 to Inspect!', id: 'Model 3D Cutaway Mata Manusia — Ketuk Bagian 1–6 untuk Detail!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Merdeka IPAS Kls 5 Bab 1 Topik B
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#F1F3F5] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <image
            href="/images/diagrams/ch5-eye-cutaway-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Top Title Pill */}
          <rect x="275" y="10" width="450" height="36" rx="18" fill="#FFFDF7" fillOpacity="0.95" stroke="#1D476E" strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill="#1D476E" fontSize="16.5" fontWeight="900">
            {lang === 'id' ? '👁️ POTONGAN 3D MATA MANUSIA' : '👁️ 3D CUTAWAY HUMAN EYE'}
          </text>

          {/* Subtle Golden Light-Ray Path Focusing onto Retina */}
          <polyline
            points="214,262 326,272 378,272 672,282"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="3.5"
            strokeDasharray="8 6"
            opacity="0.72"
            className="animate-dash-flow"
          />
          <polyline
            points="214,302 326,292 378,292 672,282"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="3.5"
            strokeDasharray="8 6"
            opacity="0.72"
            className="animate-dash-flow"
          />

          {/* LEFT SIDE CALLOUTS (1, 2, 3, 4 — strictly non-crossing!) */}
          {/* 1. CORNEA */}
          <g onClick={() => setPart('cornea')} className="cursor-pointer">
            <line x1="208" y1="92" x2="274" y2="196" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="208" y1="92" x2="274" y2="196" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
            <circle cx="274" cy="196" r="13" fill={part === 'cornea' ? '#EE7B24' : '#0284C7'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="274" y="201" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">1</text>
            <rect x="16" y="66" width="194" height="52" rx="14" fill={part === 'cornea' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'cornea' ? '#EE7B24' : '#0284C7'} strokeWidth="2.8" />
            <text x="113" y="89" textAnchor="middle" fill="#0C4A6E" fontSize="14.5" fontWeight="900">
              1. {lang === 'id' ? 'Kornea' : 'Cornea'}
            </text>
            <text x="113" y="108" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">
              {lang === 'id' ? 'Kubah bening depan' : 'Clear front window'}
            </text>
          </g>

          {/* 2. IRIS */}
          <g onClick={() => setPart('iris')} className="cursor-pointer">
            <line x1="208" y1="206" x2="318" y2="226" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="208" y1="206" x2="318" y2="226" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
            <circle cx="318" cy="226" r="13" fill={part === 'iris' ? '#EE7B24' : '#2563EB'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="318" y="231" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">2</text>
            <rect x="16" y="180" width="194" height="52" rx="14" fill={part === 'iris' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'iris' ? '#EE7B24' : '#2563EB'} strokeWidth="2.8" />
            <text x="113" y="203" textAnchor="middle" fill="#1E3A8A" fontSize="14.5" fontWeight="900">
              2. Iris
            </text>
            <text x="113" y="222" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">
              {lang === 'id' ? 'Pengatur lebar pupil' : 'Colored aperture ring'}
            </text>
          </g>

          {/* 3. PUPIL */}
          <g onClick={() => setPart('pupil')} className="cursor-pointer">
            <line x1="208" y1="322" x2="326" y2="282" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="208" y1="322" x2="326" y2="282" stroke="#1F2933" strokeWidth="3" strokeLinecap="round" />
            <circle cx="326" cy="282" r="13" fill={part === 'pupil' ? '#EE7B24' : '#1F2933'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="326" y="287" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">3</text>
            <rect x="16" y="296" width="194" height="52" rx="14" fill={part === 'pupil' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'pupil' ? '#EE7B24' : '#1F2933'} strokeWidth="2.8" />
            <text x="113" y="319" textAnchor="middle" fill="#1F2933" fontSize="14.5" fontWeight="900">
              3. Pupil
            </text>
            <text x="113" y="338" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">
              {lang === 'id' ? 'Celah masuk cahaya' : 'Light entry opening'}
            </text>
          </g>

          {/* 4. EYE LENS */}
          <g onClick={() => setPart('lens')} className="cursor-pointer">
            <line x1="208" y1="438" x2="376" y2="338" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="208" y1="438" x2="376" y2="338" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
            <circle cx="376" cy="338" r="13" fill={part === 'lens' ? '#EE7B24' : '#0D9488'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="376" y="343" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">4</text>
            <rect x="16" y="412" width="194" height="52" rx="14" fill={part === 'lens' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'lens' ? '#EE7B24' : '#0D9488'} strokeWidth="2.8" />
            <text x="113" y="435" textAnchor="middle" fill="#115E59" fontSize="14.5" fontWeight="900">
              4. {lang === 'id' ? 'Lensa Mata' : 'Eye Lens'}
            </text>
            <text x="113" y="454" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">
              {lang === 'id' ? 'Memfokuskan cahaya' : 'Focuses near & far'}
            </text>
          </g>

          {/* RIGHT SIDE CALLOUTS (5, 6) */}
          {/* 5. RETINA */}
          <g onClick={() => setPart('retina')} className="cursor-pointer">
            <line x1="760" y1="126" x2="644" y2="188" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="760" y1="126" x2="644" y2="188" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
            <circle cx="644" cy="188" r="13" fill={part === 'retina' ? '#EE7B24' : '#EA580C'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="644" y="193" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">5</text>
            <rect x="760" y="96" width="222" height="58" rx="14" fill={part === 'retina' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'retina' ? '#EE7B24' : '#EA580C'} strokeWidth="2.8" />
            <text x="871" y="121" textAnchor="middle" fill="#9A3412" fontSize="15" fontWeight="900">
              5. Retina
            </text>
            <text x="871" y="142" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">
              {lang === 'id' ? 'Layar penangkap bayangan' : 'Light-sensitive screen'}
            </text>
          </g>

          {/* 6. OPTIC NERVE */}
          <g onClick={() => setPart('nerve')} className="cursor-pointer">
            <line x1="812" y1="380" x2="806" y2="296" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="812" y1="380" x2="806" y2="296" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
            <circle cx="806" cy="296" r="13" fill={part === 'nerve' ? '#EE7B24' : '#7C3AED'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="806" y="301" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">6</text>
            <rect x="760" y="380" width="222" height="58" rx="14" fill={part === 'nerve' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'nerve' ? '#EE7B24' : '#7C3AED'} strokeWidth="2.8" />
            <text x="871" y="405" textAnchor="middle" fill="#5B21B6" fontSize="15" fontWeight="900">
              6. {lang === 'id' ? 'Saraf Optik' : 'Optic Nerve'}
            </text>
            <text x="871" y="426" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">
              {lang === 'id' ? 'Kirim sinyal ke otak!' : 'Sends signals to brain!'}
            </text>
          </g>

          {/* Bottom Light Journey Ribbon */}
          <rect x="115" y="512" width="770" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="15" fontWeight="800">
            {lang === 'id'
              ? '☀️ Jalur Cahaya: Kornea → Pupil → Lensa Mata → Retina → Saraf Optik → Otak!'
              : '☀️ Light Journey: Cornea → Pupil → Lens → Retina → Optic Nerve → Brain!'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PARTS[part].emoji} {lang === 'id' ? PARTS[part].title.id : PARTS[part].title.en}:
          </span>
          <Bi inline lang={lang} text={PARTS[part].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['cornea', 'iris', 'pupil', 'lens', 'retina', 'nerve'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPart(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                part === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              #{idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 17. CHAPTER 6 — INTERACTIVE 3D OSCILLOSCOPE: PITCH (HZ) VS VOLUME (DB)
// =========================================================================
const SoundPitchVolume3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type WaveCompare = 'pitch' | 'volume';
  const [mode, setMode] = useState<WaveCompare>('pitch');

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          〰️ <Bi inline lang={lang} text={{ en: '3D Wave Explorer: Never Confuse Pitch vs. Volume!', id: 'Penjelajah Gelombang 3D: Bedakan Tinggi Nada vs. Volume!' }} />
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('pitch')}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              mode === 'pitch' ? 'bg-[#EE7B24] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF0DB]'
            }`}
          >
            🎵 {lang === 'id' ? '1. Tinggi Nada (Frekuensi)' : '1. High vs. Low Pitch'}
          </button>
          <button
            type="button"
            onClick={() => setMode('volume')}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              mode === 'volume' ? 'bg-[#224E7A] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#E3F1FA]'
            }`}
          >
            🔊 {lang === 'id' ? '2. Volume (Amplitudo)' : '2. Loud vs. Soft Volume'}
          </button>
        </div>
      </div>

      <svg viewBox="0 0 780 260" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#0E1E33] to-[#172C47] select-none">
        {/* Center Divider */}
        <line x1="390" y1="18" x2="390" y2="244" stroke="#475569" strokeWidth="2" strokeDasharray="6 6" />

        {mode === 'pitch' ? (
          <>
            {/* LEFT: HIGH PITCH (Many tight waves, medium height) */}
            <rect x="22" y="16" width="346" height="32" rx="16" fill="#EA580C" />
            <text x="195" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
              🐦 {lang === 'id' ? 'NADA TINGGI (Frekuensi Tinggi)' : 'HIGH PITCH (High Frequency)'}
            </text>
            <line x1="32" y1="130" x2="358" y2="130" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 5" />
            <path
              d="M36,130 Q49,84 62,130 T88,130 T114,130 T140,130 T166,130 T192,130 T218,130 T244,130 T270,130 T296,130 T322,130 T348,130"
              fill="none"
              stroke="#FDE047"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <text x="195" y="210" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="800">
              {lang === 'id' ? 'Gelombang RAPAT • Getaran Cepat (Hz Tinggi)' : 'Waves PACKED TIGHT • Fast Vibrations (High Hz)'}
            </text>
            <text x="195" y="232" textAnchor="middle" fill="#CBD5E1" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Contoh: Peluit, Burung, Angklung Pendek' : 'Ex: Whistle, Bird Chirp, Short Bamboo Tube'}
            </text>

            {/* RIGHT: LOW PITCH (Few wide waves, SAME medium height!) */}
            <rect x="412" y="16" width="346" height="32" rx="16" fill="#0284C7" />
            <text x="585" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
              🥁 {lang === 'id' ? 'NADA RENDAH (Frekuensi Rendah)' : 'LOW PITCH (Low Frequency)'}
            </text>
            <line x1="422" y1="130" x2="748" y2="130" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 5" />
            <path
              d="M426,130 Q466,84 506,130 T586,130 T666,130 T746,130"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <text x="585" y="210" textAnchor="middle" fill="#BAE6FD" fontSize="12.5" fontWeight="800">
              {lang === 'id' ? 'Gelombang RENGGANG • Getaran Lambat (Hz Rendah)' : 'Waves SPREAD WIDE • Slow Vibrations (Low Hz)'}
            </text>
            <text x="585" y="232" textAnchor="middle" fill="#CBD5E1" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Contoh: Bedug, Guntur, Angklung Panjang' : 'Ex: Bass Drum, Lion Roar, Long Bamboo Tube'}
            </text>
          </>
        ) : (
          <>
            {/* LEFT: LOUD VOLUME (Tall Amplitude, SAME frequency!) */}
            <rect x="22" y="16" width="346" height="32" rx="16" fill="#DC2626" />
            <text x="195" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
              🔊 {lang === 'id' ? 'VOLUME KERAS (Amplitudo Besar)' : 'LOUD VOLUME (Large Amplitude)'}
            </text>
            <line x1="32" y1="130" x2="358" y2="130" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 5" />
            <path
              d="M36,130 Q62,54 88,130 T140,130 T192,130 T244,130 T296,130 T348,130"
              fill="none"
              stroke="#FB923C"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <text x="195" y="212" textAnchor="middle" fill="#FED7AA" fontSize="12.5" fontWeight="800">
              {lang === 'id' ? 'Puncak TINGGI • Energi Getaran Besar (dB Tinggi)' : 'TALL Wave Peaks • Big Vibration Energy (High dB)'}
            </text>
            <text x="195" y="234" textAnchor="middle" fill="#CBD5E1" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Dipukul / Dipetik KUAT • Hati-hati ≥85 dB!' : 'Struck / Plucked HARD • Protect ears ≥85 dB!'}
            </text>

            {/* RIGHT: SOFT VOLUME (Short Amplitude, SAME frequency!) */}
            <rect x="412" y="16" width="346" height="32" rx="16" fill="#15803D" />
            <text x="585" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
              🤫 {lang === 'id' ? 'VOLUME PELAN (Amplitudo Kecil)' : 'SOFT VOLUME (Small Amplitude)'}
            </text>
            <line x1="422" y1="130" x2="748" y2="130" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 5" />
            <path
              d="M426,130 Q452,108 478,130 T530,130 T582,130 T634,130 T686,130 T738,130"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <text x="585" y="212" textAnchor="middle" fill="#BBF7D0" fontSize="12.5" fontWeight="800">
              {lang === 'id' ? 'Puncak PENDEK • Getaran Lembut (dB Rendah)' : 'SHORT Wave Peaks • Gentle Vibrations (Low dB)'}
            </text>
            <text x="585" y="234" textAnchor="middle" fill="#CBD5E1" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Contoh: Bisikan Lembut (~25 dB) • Aman!' : 'Ex: Quiet Whisper (~25 dB) • Gentle & Safe!'}
            </text>
          </>
        )}
      </svg>
    </div>
  );
};

// =========================================================================
// 18. CHAPTER 6 — 3D CUTAWAY: ECHO CONCRETE ROOM VS. SOUNDPROOF STUDIO
// =========================================================================
const SoundEchoStudio3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type AcPin = 'hard' | 'bounce' | 'foam' | 'carpet';
  const [pin, setPin] = useState<AcPin>('foam');

  const PINS: Record<AcPin, { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }> = {
    hard: {
      emoji: '🧱',
      title: { en: 'Hard Smooth Concrete & Tile', id: 'Dinding Beton & Keramik Keras Licin' },
      desc: {
        en: 'Hard, flat surfaces cannot soak up vibrations — they act like acoustic mirrors bouncing sound waves straight back across the room!',
        id: 'Permukaan keras dan rata tidak dapat menyerap getaran — dinding beton memantulkan gelombang bunyi kembali seperti cermin bunyi!',
      },
    },
    bounce: {
      emoji: '📣',
      title: { en: 'Bouncing Reflections (Gema & Gaung)', id: 'Pantulan Bunyi (Gema & Gaung)' },
      desc: {
        en: 'Reflected waves overlap the original speaker sound inside an empty hall (muddy Gaung!), or arrive clearly later off a far canyon cliff (Echo / Gema)!',
        id: 'Gelombang pantul bertumpuk dengan suara asli di ruang kosong (Gaung!), atau terdengar jelas setelah bunyi asli di tebing jauh (Gema)!',
      },
    },
    foam: {
      emoji: '🧽',
      title: { en: 'Pyramid Acoustic Foam & Velvet Curtains', id: 'Busa Akustik Piramida & Tirai Tebal' },
      desc: {
        en: 'Soft, bumpy porous foam and heavy curtains trap sound waves inside millions of tiny air pockets, converting sound energy into tiny harmless warmth!',
        id: 'Busa berpori berbentuk piramida dan tirai kain tebal menjebak gelombang bunyi di pori-pori udara sehingga pantulan gaung hilang!',
      },
    },
    carpet: {
      emoji: '🎙️',
      title: { en: 'Plush Wool Carpet & Crisp Studio Audio', id: 'Karpet Wol Empuk & Suara Studio Jernih' },
      desc: {
        en: 'Covering floor and walls with soft absorbers muffles excess bounce so studio microphones and movie cinemas deliver crisp, clean sound!',
        id: 'Melapisi lantai dengan karpet empuk dan dinding dengan busa membuat mikrofon studio dan bioskop menghasilkan audio yang sangat jernih!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🎙️ <Bi inline lang={lang} text={{ en: '3D Cutaway Acoustic Lab: Sound Reflection vs. Muffling — Tap Pins 1–4!', id: 'Lab Akustik 3D: Pemantulan vs. Peredam Bunyi — Ketuk Pin 1–4!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Cambridge 5Ps.04 • Merdeka Topik C
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#EEF2F6] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <image
            href="/images/diagrams/ch6-echo-studio-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Top Bilingual Title Pills */}
          <g onClick={() => setPin('hard')} className="cursor-pointer">
            <rect x="24" y="12" width="448" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#DC2626" strokeWidth="3" />
            <text x="248" y="38" textAnchor="middle" fill="#991B1B" fontSize="16.5" fontWeight="900">
              {lang === 'id' ? '📣 RUANG KOSONG → GAUNG / GEMA!' : '📣 HARD EMPTY ROOM → ECHOES!'}
            </text>
          </g>

          <g onClick={() => setPin('foam')} className="cursor-pointer">
            <rect x="528" y="12" width="448" height="40" rx="20" fill="#FFFDF7" fillOpacity="0.96" stroke="#15803D" strokeWidth="3" />
            <text x="752" y="38" textAnchor="middle" fill="#14532D" fontSize="16.5" fontWeight="900">
              {lang === 'id' ? '🎙️ STUDIO BERBUSA → SUARA JERNIH!' : '🎙️ FOAM STUDIO → SOUND MUFFLED!'}
            </text>
          </g>

          {/* LEFT OVERLAY: SOUND WAVES BOUNCING BACK OFF HARD CONCRETE WALL */}
          <path d="M210,334 Q275,296 346,272" fill="none" stroke="#F59E0B" strokeWidth="4.5" strokeDasharray="8 6" className="animate-dash-flow" />
          <path d="M346,272 Q290,322 222,366" fill="none" stroke="#EF4444" strokeWidth="4.5" strokeDasharray="8 6" className="animate-dash-flow" />
          <polygon points="214,370 232,368 223,354" fill="#EF4444" />

          {/* RIGHT OVERLAY: SOUND WAVES SMOOTHLY ABSORBED BY SOFT FOAM & CURTAINS */}
          <path d="M680,334 Q725,308 764,288" fill="none" stroke="#38BDF8" strokeWidth="4.5" strokeDasharray="7 6" opacity="0.88" className="animate-dash-flow" />
          <circle cx="772" cy="284" r="9" fill="#22C55E" fillOpacity="0.45" />

          {/* 4 INTERACTIVE HOTSPOT PINS */}
          <g onClick={() => setPin('hard')} className="cursor-pointer">
            <circle cx="372" cy="240" r="23" fill="#EF4444" fillOpacity="0.38" />
            <circle cx="372" cy="240" r="16" fill={pin === 'hard' ? '#EE7B24' : '#DC2626'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="372" y="246" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">1</text>
          </g>

          <g onClick={() => setPin('bounce')} className="cursor-pointer">
            <circle cx="282" cy="316" r="23" fill="#F59E0B" fillOpacity="0.42" />
            <circle cx="282" cy="316" r="16" fill={pin === 'bounce' ? '#EE7B24' : '#D97706'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="282" y="322" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">2</text>
          </g>

          <g onClick={() => setPin('foam')} className="cursor-pointer">
            <circle cx="614" cy="232" r="23" fill="#22C55E" fillOpacity="0.42" />
            <circle cx="614" cy="232" r="16" fill={pin === 'foam' ? '#EE7B24' : '#15803D'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="614" y="238" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">3</text>
          </g>

          <g onClick={() => setPin('carpet')} className="cursor-pointer">
            <circle cx="748" cy="404" r="23" fill="#38BDF8" fillOpacity="0.42" />
            <circle cx="748" cy="404" r="16" fill={pin === 'carpet' ? '#EE7B24' : '#1D476E'} stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="748" y="410" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">4</text>
          </g>

          {/* Clean Bottom Comparison Ribbons */}
          <rect x="26" y="510" width="444" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="248" y="534" textAnchor="middle" fill="#FECACA" fontSize="14.5" fontWeight="800">
            {lang === 'id' ? 'Dinding Beton Keras → Memantulkan Bunyi (Gaung!)' : 'Hard Concrete & Tile → Reflects Waves Back!'}
          </text>

          <rect x="530" y="510" width="444" height="38" rx="19" fill="#1F2933" fillOpacity="0.92" />
          <text x="752" y="534" textAnchor="middle" fill="#BBF7D0" fontSize="14.5" fontWeight="800">
            {lang === 'id' ? 'Busa, Tirai & Karpet → Menyerap Bunyi (Peredam!)' : 'Foam, Curtains & Rug → Absorbs Excess Sound!'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['hard', 'bounce', 'foam', 'carpet'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 19. CHAPTER 6 — 3D CUTAWAY HUMAN EAR ANATOMY (6 INTERACTIVE CALLOUTS!)
// =========================================================================
const SoundEarCutaway3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type EarPart = 'pinna' | 'eardrum' | 'ossicles' | 'canals' | 'cochlea' | 'nerve';
  const [part, setPart] = useState<EarPart>('pinna');

  const PARTS: Record<EarPart, { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }> = {
    pinna: {
      emoji: '👂',
      title: { en: '1. Outer Ear: Pinna & Ear Canal', id: '1. Telinga Luar: Daun & Saluran Telinga' },
      desc: {
        en: 'Your curved outer ear (Pinna) gathers sound waves from the air and funnels them down the Ear Canal toward the eardrum while earwax traps dust!',
        id: 'Daun telinga menangkap gelombang bunyi dari udara lalu menyalurkannya melewati Saluran Telinga menuju gendang telinga (kotoran telinga menyaring debu)!',
      },
    },
    eardrum: {
      emoji: '🥁',
      title: { en: '2. Eardrum (Gendang Telinga)', id: '2. Gendang Telinga (Membran Timpani)' },
      desc: {
        en: 'A delicate, stretched pearl-thin membrane that vibrates instantly whenever sound waves hit it — passing vibrations into the middle ear!',
        id: 'Selaput tipis elastis yang langsung bergetar begitu gelombang bunyi menabraknya, lalu meneruskan getaran ke telinga tengah!',
      },
    },
    ossicles: {
      emoji: '🦴',
      title: { en: '3. 3 Tiny Ossicle Bones (Martil, Landasan, Sanggurdi)', id: '3. 3 Tulang Pendengaran (Martil–Landasan–Sanggurdi)' },
      desc: {
        en: 'The 3 smallest bones in the entire human body amplify eardrum vibrations cleanly into the inner ear! Below sits the Eustachian tube equalizing air pressure!',
        id: 'Tiga tulang terkecil di tubuh manusia ini memperkuat getaran menuju telinga dalam! Di bawahnya terdapat Saluran Eustachius penyeimbang tekanan udara!',
      },
    },
    canals: {
      emoji: '⚖️',
      title: { en: '4. Semicircular Canals (Body Balance!)', id: '4. Saluran Setengah Lingkaran (Keseimbangan!)' },
      desc: {
        en: 'Three fluid-filled glass-like arches acting as your built-in gyroscope — sensing head motion so you stay balanced walking, running, or biking!',
        id: 'Tiga saluran melengkung berisi cairan yang bekerja seperti kompas keseimbangan — menjaga tubuhmu tetap tegak saat berjalan atau bersepeda!',
      },
    },
    cochlea: {
      emoji: '🐚',
      title: { en: '5. Cochlea (Rumah Siput)', id: '5. Koklea (Rumah Siput)' },
      desc: {
        en: 'Coiled like a turquoise snail shell and lined with microscopic hair cells that convert liquid vibrations into electrical nerve signals!',
        id: 'Berbentuk spiral seperti rumah siput dan berisi ribuan sel rambut halus pengubah getaran menjadi sinyal listrik saraf!',
      },
    },
    nerve: {
      emoji: '🧠',
      title: { en: '6. Auditory Nerve (Saraf Pendengaran)', id: '6. Saraf Pendengaran (Menuju Otak)' },
      desc: {
        en: 'High-speed nerve cables zip sound signals straight to your brain so you immediately understand speech, music, and safety alarms!',
        id: 'Kabel saraf cepat menghantarkan impuls bunyi langsung ke otak agar kamu seketika mengenali suara, musik, dan peringatan bahaya!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          👂 <Bi inline lang={lang} text={{ en: '3D Cutaway Human Ear Model — Tap Parts #1–#6 to Inspect!', id: 'Model 3D Cutaway Telinga Manusia — Ketuk Bagian #1–#6!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Merdeka IPAS Kls 5 Bab 1 Topik D
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#F7F6F2] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <image
            href="/images/diagrams/ch6-ear-cutaway-3d.webp"
            x="0"
            y="0"
            width="1000"
            height="562"
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Top Title Pill */}
          <rect x="285" y="6" width="430" height="34" rx="17" fill="#FFFDF7" fillOpacity="0.95" stroke="#1D476E" strokeWidth="2.6" />
          <text x="500" y="29" textAnchor="middle" fill="#1D476E" fontSize="16" fontWeight="900">
            {lang === 'id' ? '👂 POTONGAN 3D TELINGA MANUSIA' : '👂 3D CUTAWAY HUMAN EAR'}
          </text>

          {/* 1. PINNA & EAR CANAL (Left Margin) */}
          <g onClick={() => setPart('pinna')} className="cursor-pointer">
            <line x1="196" y1="108" x2="216" y2="178" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="196" y1="108" x2="216" y2="178" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
            <circle cx="216" cy="178" r="13" fill={part === 'pinna' ? '#EE7B24' : '#EA580C'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="216" y="183" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">1</text>
            <rect x="14" y="60" width="194" height="54" rx="14" fill={part === 'pinna' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'pinna' ? '#EE7B24' : '#EA580C'} strokeWidth="2.8" />
            <text x="111" y="83" textAnchor="middle" fill="#9A3412" fontSize="14" fontWeight="900">
              1. {lang === 'id' ? 'Daun & Saluran' : 'Pinna & Canal'}
            </text>
            <text x="111" y="103" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Telinga Luar' : 'Outer Ear Funnel'}
            </text>
          </g>

          {/* 2. EARDRUM (Bottom-Center-Left Margin) */}
          <g onClick={() => setPart('eardrum')} className="cursor-pointer">
            <line x1="464" y1="444" x2="504" y2="322" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="464" y1="444" x2="504" y2="322" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
            <circle cx="504" cy="322" r="13" fill={part === 'eardrum' ? '#EE7B24' : '#DC2626'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="504" y="327" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">2</text>
            <rect x="358" y="444" width="212" height="52" rx="14" fill={part === 'eardrum' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'eardrum' ? '#EE7B24' : '#DC2626'} strokeWidth="2.8" />
            <text x="464" y="467" textAnchor="middle" fill="#991B1B" fontSize="14" fontWeight="900">
              2. {lang === 'id' ? 'Gendang Telinga' : 'Eardrum'}
            </text>
            <text x="464" y="486" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Bergetar saat bunyi masuk' : 'Vibrates with sound'}
            </text>
          </g>

          {/* 3. 3 OSSICLE BONES (Top-Center Margin) */}
          <g onClick={() => setPart('ossicles')} className="cursor-pointer">
            <line x1="454" y1="108" x2="522" y2="232" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="454" y1="108" x2="522" y2="232" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
            <circle cx="522" cy="232" r="13" fill={part === 'ossicles' ? '#EE7B24' : '#B45309'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="522" y="237" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">3</text>
            <rect x="348" y="54" width="212" height="54" rx="14" fill={part === 'ossicles' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'ossicles' ? '#EE7B24' : '#B45309'} strokeWidth="2.8" />
            <text x="454" y="77" textAnchor="middle" fill="#78350F" fontSize="14" fontWeight="900">
              3. {lang === 'id' ? '3 Tulang Telinga' : '3 Ossicle Bones'}
            </text>
            <text x="454" y="96" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Martil, Landasan, Sanggurdi' : 'Amplifies vibrations'}
            </text>
          </g>

          {/* 4. SEMICIRCULAR CANALS (Top-Right-Center Margin) */}
          <g onClick={() => setPart('canals')} className="cursor-pointer">
            <line x1="690" y1="108" x2="646" y2="152" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="690" y1="108" x2="646" y2="152" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
            <circle cx="646" cy="152" r="13" fill={part === 'canals' ? '#EE7B24' : '#0284C7'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="646" y="157" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">4</text>
            <rect x="578" y="54" width="224" height="54" rx="14" fill={part === 'canals' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'canals' ? '#EE7B24' : '#0284C7'} strokeWidth="2.8" />
            <text x="690" y="77" textAnchor="middle" fill="#0C4A6E" fontSize="13.5" fontWeight="900">
              4. {lang === 'id' ? 'Saluran ½ Lingkaran' : 'Semicircular Canals'}
            </text>
            <text x="690" y="96" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Alat Keseimbangan Tubuh!' : 'Body Balance Sensor!'}
            </text>
          </g>

          {/* 5. COCHLEA (Bottom-Right Margin) */}
          <g onClick={() => setPart('cochlea')} className="cursor-pointer">
            <line x1="838" y1="444" x2="732" y2="338" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="838" y1="444" x2="732" y2="338" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
            <circle cx="732" cy="338" r="13" fill={part === 'cochlea' ? '#EE7B24' : '#0D9488'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="732" y="343" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">5</text>
            <rect x="748" y="444" width="236" height="52" rx="14" fill={part === 'cochlea' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'cochlea' ? '#EE7B24' : '#0D9488'} strokeWidth="2.8" />
            <text x="866" y="467" textAnchor="middle" fill="#115E59" fontSize="14" fontWeight="900">
              5. {lang === 'id' ? 'Koklea (Rumah Siput)' : 'Cochlea (Spiral)'}
            </text>
            <text x="866" y="486" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Ubah getaran jadi sinyal' : 'Vibrations → Signals'}
            </text>
          </g>

          {/* 6. AUDITORY NERVE (Mid-Right Margin Above Nerves) */}
          <g onClick={() => setPart('nerve')} className="cursor-pointer">
            <line x1="872" y1="176" x2="818" y2="208" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="872" y1="176" x2="818" y2="208" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
            <circle cx="818" cy="208" r="13" fill={part === 'nerve' ? '#EE7B24' : '#7C3AED'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="818" y="213" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">6</text>
            <rect x="814" y="120" width="172" height="56" rx="14" fill={part === 'nerve' ? '#FFF0DB' : '#FFFDF7'} stroke={part === 'nerve' ? '#EE7B24' : '#7C3AED'} strokeWidth="2.8" />
            <text x="900" y="144" textAnchor="middle" fill="#5B21B6" fontSize="13.5" fontWeight="900">
              6. {lang === 'id' ? 'Saraf Telinga' : 'Auditory Nerve'}
            </text>
            <text x="900" y="164" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Kirim sinyal ke otak!' : 'Sends signals to brain!'}
            </text>
          </g>

          {/* Bottom Hearing Journey Ribbon */}
          <rect x="64" y="514" width="872" height="36" rx="18" fill="#1F2933" fillOpacity="0.92" />
          <text x="500" y="537" textAnchor="middle" fill="#BAE6FD" fontSize="14.5" fontWeight="800">
            {lang === 'id'
              ? '🔊 Jalur Bunyi: Daun Telinga → Saluran → Gendang → 3 Tulang → Koklea → Saraf → Otak!'
              : '🔊 Sound Path: Pinna → Canal → Eardrum → 3 Ossicles → Cochlea → Auditory Nerve → Brain!'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PARTS[part].emoji} {lang === 'id' ? PARTS[part].title.id : PARTS[part].title.en}:
          </span>
          <Bi inline lang={lang} text={PARTS[part].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['pinna', 'eardrum', 'ossicles', 'canals', 'cochlea', 'nerve'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPart(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                part === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              #{idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 20. CHAPTER 7 — INTERACTIVE 3D SYMBIOSIS TRIO EXPLORER (+/+, +/0, +/-)
// =========================================================================
const EcoSymbiosis3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type SymKey = 'mutual' | 'commensal' | 'parasite';
  const [sym, setSym] = useState<SymKey>('mutual');

  const META: Record<
    SymKey,
    {
      score: string;
      color: string;
      border: string;
      title: { en: string; id: string };
      pairA: { emoji: string; role: { en: string; id: string }; effect: string };
      pairB: { emoji: string; role: { en: string; id: string }; effect: string };
      desc: { en: string; id: string };
    }
  > = {
    mutual: {
      score: '+ / +',
      color: '#15803D',
      border: 'border-[#15803D] bg-[#E5F6DF]',
      title: { en: '1. Mutualism (Both Win!)', id: '1. Mutualisme (Saling Untung!)' },
      pairA: { emoji: '🐝', role: { en: 'Honeybee / Starling', id: 'Lebah / Burung Jalak' }, effect: '+ Gets Sweet Nectar / Ticks!' },
      pairB: { emoji: '🌺', role: { en: 'Flower / Water Buffalo', id: 'Bunga / Kerbau' }, effect: '+ Pollinated / Clean Skin!' },
      desc: {
        en: 'BOTH partners benefit! Bees get energy-rich nectar while flowers get pollinated; Starling birds eat itchy ticks off buffaloes!',
        id: 'KEDUA makhluk hidup sama-sama diuntungkan! Lebah mendapat nektar dan bunga terbantu penyerbukan; Jalak makan kutu di punggung kerbau!',
      },
    },
    commensal: {
      score: '+ / 0',
      color: '#0284C7',
      border: 'border-[#0284C7] bg-[#E3F1FA]',
      title: { en: '2. Commensalism (One Wins, Host Neutral)', id: '2. Komensalisme (Satu Untung, Inang Netral)' },
      pairA: { emoji: '🌸', role: { en: 'Wild Orchid / Remora', id: 'Anggrek / Ikan Remora' }, effect: '+ Gets Sunlight Perch / Ride!' },
      pairB: { emoji: '🌳', role: { en: 'Mango Tree / Shark', id: 'Pohon Mangga / Hiu' }, effect: '0 Neither Helped Nor Harmed!' },
      desc: {
        en: 'ONE partner gains a sunny branch or protection (+), while the host makes its own food unaffected (0)!',
        id: 'SATU pihak untung mendapat tempat terang atau perlindungan (+), sedangkan inangnya tidak dirugikan maupun diuntungkan (0)!',
      },
    },
    parasite: {
      score: '+ / −',
      color: '#DC2626',
      border: 'border-[#DC2626] bg-[#FEE2E2]',
      title: { en: '3. Parasitism (Parasite Wins, Host Harmed!)', id: '3. Parasitisme (Parasit Untung, Inang Rugi!)' },
      pairA: { emoji: '🦟', role: { en: 'Mosquito / Benalu / Rafflesia', id: 'Nyamuk / Benalu / Rafflesia' }, effect: '+ Steals Blood or Plant Sap!' },
      pairB: { emoji: '🌿', role: { en: 'Human / Mango Host Vine', id: 'Manusia / Pohon Inang' }, effect: '− Loses Nutrients / Gets Itchy!' },
      desc: {
        en: 'The parasite gains nutrients or blood (+) while weakening or harming its living host (−)!',
        id: 'Parasit mengambil sari makanan atau darah (+) sementara inangnya menjadi lemah, gatal, atau merugi (−)!',
      },
    },
  };

  const cur = META[sym];

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D5A20]">
          🤝 <Bi inline lang={lang} text={{ en: 'Interactive Symbiosis Scoreboard — Tap All 3 Types!', id: 'Papan Skor Simbiosis Interaktif — Ketuk Ke-3 Jenisnya!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]/40">
          Merdeka IPAS Kls 5 Bab 2
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {(['mutual', 'commensal', 'parasite'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setSym(k)}
            className={`px-3 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
              sym === k ? 'bg-[#F7CB3D] text-[#1F2933] shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF8D6]'
            }`}
          >
            {META[k].score} {lang === 'id' ? META[k].title.id.split('(')[0] : META[k].title.en.split('(')[0]}
          </button>
        ))}
      </div>

      <div className={`rounded-2xl border-2 p-4 space-y-3 ${cur.border}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-editorial font-extrabold text-lg text-[#1F2933]">
            {lang === 'id' ? cur.title.id : cur.title.en}
          </h4>
          <span
            className="px-3.5 py-1 rounded-full font-fun font-extrabold text-sm text-white border-2 border-[#1F2933]"
            style={{ backgroundColor: cur.color }}
          >
            Score: {cur.score}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3.5 flex items-center gap-3">
            <span className="text-4xl">{cur.pairA.emoji}</span>
            <div>
              <div className="font-fun font-bold text-sm text-[#1F2933]">{lang === 'id' ? cur.pairA.role.id : cur.pairA.role.en}</div>
              <div className="text-xs font-extrabold text-[#15803D] mt-0.5">{cur.pairA.effect}</div>
            </div>
          </div>
          <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3.5 flex items-center gap-3">
            <span className="text-4xl">{cur.pairB.emoji}</span>
            <div>
              <div className="font-fun font-bold text-sm text-[#1F2933]">{lang === 'id' ? cur.pairB.role.id : cur.pairB.role.en}</div>
              <div className="text-xs font-extrabold mt-0.5" style={{ color: cur.color }}>{cur.pairB.effect}</div>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm font-semibold text-[#1F2933] bg-white/80 rounded-xl p-3 border border-[#1F2933]/20">
          <Bi inline lang={lang} text={cur.desc} />
        </p>
      </div>
    </div>
  );
};

// =========================================================================
// 21. CHAPTER 7 — VOLUMETRIC 3D CUTAWAY RICE-FIELD FOOD WEB & SOIL DECOMPOSERS
// =========================================================================
const EcoFoodWeb3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type OrgKey = 'padi' | 'grasshopper' | 'rat' | 'frog' | 'snake' | 'eagle' | 'decomposer';
  const [selected, setSelected] = useState<OrgKey>('padi');

  const ORGS: Record<
    OrgKey,
    { emoji: string; role: { en: string; id: string }; desc: { en: string; id: string }; links: OrgKey[] }
  > = {
    padi: {
      emoji: '🌾',
      role: { en: 'Producer (Produsen) — 100% Energy Base', id: 'Produsen (Tumbuhan Hijau) — Dasar 100% Energi' },
      desc: {
        en: 'Rice plants trap sunlight via photosynthesis! They form the widest energy base feeding BOTH grasshoppers AND field rats!',
        id: 'Tanaman padi menangkap energi Matahari lewat fotosintesis! Menjadi dasar piramida energi yang memberi makan belalang DAN tikus!',
      },
      links: ['grasshopper', 'rat', 'decomposer'],
    },
    grasshopper: {
      emoji: '🦗',
      role: { en: 'Primary Consumer I (Herbivore)', id: 'Konsumen Tingkat I (Herbivora)' },
      desc: {
        en: 'Eats green rice leaves directly (~10% energy transferred from Padi) and passes energy upward when eaten by frogs!',
        id: 'Memakan daun padi langsung (~10% energi berpindah dari Padi) dan meneruskan energi saat dimangsa katak!',
      },
      links: ['padi', 'frog'],
    },
    rat: {
      emoji: '🐭',
      role: { en: 'Primary Consumer I (Herbivore / Pest)', id: 'Konsumen Tingkat I (Herbivora / Hama)' },
      desc: {
        en: 'Feeds on golden rice grains — controlled naturally by rice-field snakes and eagles so farmers keep healthy harvests!',
        id: 'Memakan bulir padi — populasinya dikendalikan secara alami oleh ular sawah dan elang agar panen petani tetap aman!',
      },
      links: ['padi', 'snake', 'eagle'],
    },
    frog: {
      emoji: '🐸',
      role: { en: 'Secondary Consumer II (Carnivore)', id: 'Konsumen Tingkat II (Karnivora)' },
      desc: {
        en: 'Hunts grasshoppers and insects around the wet paddy water channel, and in turn feeds rice-field snakes!',
        id: 'Memangsa belalang dan serangga di saluran air sawah, lalu menjadi mangsa ular sawah!',
      },
      links: ['grasshopper', 'snake'],
    },
    snake: {
      emoji: '🐍',
      role: { en: 'Secondary / Tertiary Consumer', id: 'Konsumen Tingkat II / III (Karnivora)' },
      desc: {
        en: 'Hunts BOTH frogs AND field rats! Removing snakes triggers a domino rat explosion that destroys rice crops!',
        id: 'Memangsa katak DAN tikus sawah! Jika ular diburu habis, tikus meledak dan merusak panen padi petani!',
      },
      links: ['frog', 'rat', 'eagle'],
    },
    eagle: {
      emoji: '🦅',
      role: { en: 'Apex Predator (Konsumen Puncak — ~0.1% Energy)', id: 'Predator Puncak (Konsumen Akhir — ~0,1% Energi)' },
      desc: {
        en: 'Soars above the paddy hunting snakes and rats! Because energy shrinks up the pyramid, only a few eagles live per valley.',
        id: 'Terbang tinggi memangsa ular dan tikus! Karena energi mengecil di puncak piramida, jumlah elang paling sedikit.',
      },
      links: ['snake', 'rat', 'decomposer'],
    },
    decomposer: {
      emoji: '🍄',
      role: { en: 'Underground Decomposers (Pengurai Tanah)', id: 'Pengurai / Dekomposer (Jamur, Bakteri & Cacing)' },
      desc: {
        en: 'Inside the rich cutaway soil layer, mushrooms, bacteria, and earthworms recycle fallen stalks & dead organisms back into fertile humus for new rice plants!',
        id: 'Di lapisan tanah subur ini, jamur, bakteri, dan cacing menguraikan sisa tumbuhan & hewan mati kembali menjadi humus subur bagi padi!',
      },
      links: ['padi', 'eagle'],
    },
  };

  const isHighlighted = (a: OrgKey, b: OrgKey) =>
    (selected === a && ORGS[a].links.includes(b)) || (selected === b && ORGS[b].links.includes(a));

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D5A20]">
          🌾 <Bi inline lang={lang} text={{ en: 'Interactive 3D Cutaway Rice-Field Food Web — Tap Any Organism!', id: 'Diorama 3D Cutaway Jaring Makanan Sawah — Ketuk Makhluk Hidupnya!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]/40">
          Cambridge 6Be.01 • Merdeka Bab 2
        </span>
      </div>

      <svg viewBox="0 0 780 340" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#BAE6FD] via-[#E0F2FE] to-[#FAF5E8] select-none">
        <defs>
          <linearGradient id="fwSoil3d" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#78350F" />
            <stop offset="55%" stopColor="#5C280B" />
            <stop offset="100%" stopColor="#3B1A07" />
          </linearGradient>
          <linearGradient id="fwPaddy3d" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="50%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#22C55E" />
          </linearGradient>
          <filter id="fwShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#1E293B" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* Radiant Golden Sun (Origin of ALL Energy) */}
        <circle cx="62" cy="48" r="28" fill="#FDE047" stroke="#F59E0B" strokeWidth="3" />
        <text x="62" y="54" textAnchor="middle" fontSize="22">☀️</text>
        <line x1="80" y1="74" x2="112" y2="144" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="6 5" className="animate-dash-flow" />

        {/* 3D Isometric Raised Rice Paddy Block + Cutaway Underground Soil Layer */}
        <polygon points="28,226 752,226 768,256 12,256" fill="url(#fwPaddy3d)" stroke="#14532D" strokeWidth="2.2" />
        {/* Paddy Water Channel */}
        <polygon points="282,226 420,226 436,256 266,256" fill="#38BDF8" opacity="0.65" />
        {/* Rich Underground Soil Cutaway Slice (Decomposer Zone!) */}
        <rect x="12" y="256" width="756" height="72" rx="8" fill="url(#fwSoil3d)" stroke="#1F2933" strokeWidth="2.5" />
        <line x1="22" y1="292" x2="758" y2="292" stroke="#92400E" strokeWidth="2" strokeDasharray="10 8" opacity="0.5" />

        {/* ENERGY TRANSFER ARROWS (Food -> Eater, lighting up dynamically!) */}
        {[
          { from: 'padi' as OrgKey, to: 'grasshopper' as OrgKey, x1: 162, y1: 170, x2: 244, y2: 120 },
          { from: 'padi' as OrgKey, to: 'rat' as OrgKey, x1: 168, y1: 204, x2: 246, y2: 208 },
          { from: 'grasshopper' as OrgKey, to: 'frog' as OrgKey, x1: 356, y1: 112, x2: 432, y2: 112 },
          { from: 'frog' as OrgKey, to: 'snake' as OrgKey, x1: 530, y1: 132, x2: 562, y2: 176 },
          { from: 'rat' as OrgKey, to: 'snake' as OrgKey, x1: 356, y1: 208, x2: 492, y2: 208 },
          { from: 'snake' as OrgKey, to: 'eagle' as OrgKey, x1: 598, y1: 176, x2: 652, y2: 108 },
          { from: 'rat' as OrgKey, to: 'eagle' as OrgKey, x1: 344, y1: 190, x2: 632, y2: 88 },
          { from: 'decomposer' as OrgKey, to: 'padi' as OrgKey, x1: 256, y1: 288, x2: 132, y2: 234 },
        ].map((e, i) => {
          const hot = isHighlighted(e.from, e.to);
          return (
            <line
              key={i}
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke={hot ? '#EE7B24' : '#334155'}
              strokeWidth={hot ? 5 : 2.5}
              strokeDasharray="8 5"
              opacity={hot ? 1 : 0.45}
              className="animate-dash-flow"
            />
          );
        })}

        {/* 7 CLICKABLE ORGANISM NODES */}
        {/* 1. PADI (Producer) */}
        <g onClick={() => setSelected('padi')} className="cursor-pointer" filter="url(#fwShadow)">
          <rect x="42" y="148" width="128" height="72" rx="16" fill={selected === 'padi' ? '#DCFCE7' : '#FFFDF7'} stroke={selected === 'padi' ? '#EE7B24' : '#15803D'} strokeWidth={selected === 'padi' ? 3.5 : 2.5} />
          <text x="106" y="182" textAnchor="middle" fontSize="28">🌾</text>
          <text x="106" y="206" textAnchor="middle" fill="#14532D" fontSize="11.5" fontWeight="900">
            {lang === 'id' ? 'Padi (Produsen)' : 'Rice (Producer)'}
          </text>
        </g>

        {/* 2. GRASSHOPPER (Consumer I) */}
        <g onClick={() => setSelected('grasshopper')} className="cursor-pointer" filter="url(#fwShadow)">
          <rect x="234" y="76" width="124" height="68" rx="16" fill={selected === 'grasshopper' ? '#FFF0DB' : '#FFFDF7'} stroke={selected === 'grasshopper' ? '#EE7B24' : '#15803D'} strokeWidth={selected === 'grasshopper' ? 3.5 : 2.2} />
          <text x="296" y="108" textAnchor="middle" fontSize="26">🦗</text>
          <text x="296" y="131" textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="900">
            {lang === 'id' ? 'Belalang (K-I)' : 'Grasshopper'}
          </text>
        </g>

        {/* 3. FIELD RAT (Consumer I) */}
        <g onClick={() => setSelected('rat')} className="cursor-pointer" filter="url(#fwShadow)">
          <rect x="234" y="174" width="124" height="68" rx="16" fill={selected === 'rat' ? '#FFF0DB' : '#FFFDF7'} stroke={selected === 'rat' ? '#EE7B24' : '#B45309'} strokeWidth={selected === 'rat' ? 3.5 : 2.2} />
          <text x="296" y="206" textAnchor="middle" fontSize="26">🐭</text>
          <text x="296" y="229" textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="900">
            {lang === 'id' ? 'Tikus (K-I)' : 'Field Rat'}
          </text>
        </g>

        {/* 4. FROG (Consumer II) */}
        <g onClick={() => setSelected('frog')} className="cursor-pointer" filter="url(#fwShadow)">
          <rect x="430" y="76" width="116" height="68" rx="16" fill={selected === 'frog' ? '#FFF0DB' : '#FFFDF7'} stroke={selected === 'frog' ? '#EE7B24' : '#0284C7'} strokeWidth={selected === 'frog' ? 3.5 : 2.2} />
          <text x="488" y="108" textAnchor="middle" fontSize="26">🐸</text>
          <text x="488" y="131" textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="900">
            {lang === 'id' ? 'Katak (K-II)' : 'Frog (C-II)'}
          </text>
        </g>

        {/* 5. RICE SNAKE (Consumer II/III) */}
        <g onClick={() => setSelected('snake')} className="cursor-pointer" filter="url(#fwShadow)">
          <rect x="492" y="174" width="126" height="68" rx="16" fill={selected === 'snake' ? '#FFF0DB' : '#FFFDF7'} stroke={selected === 'snake' ? '#EE7B24' : '#1D476E'} strokeWidth={selected === 'snake' ? 3.5 : 2.2} />
          <text x="555" y="206" textAnchor="middle" fontSize="26">🐍</text>
          <text x="555" y="229" textAnchor="middle" fill="#1F2933" fontSize="11.5" fontWeight="900">
            {lang === 'id' ? 'Ular Sawah' : 'Rice Snake'}
          </text>
        </g>

        {/* 6. EAGLE (Apex Predator) */}
        <g onClick={() => setSelected('eagle')} className="cursor-pointer" filter="url(#fwShadow)">
          <rect x="614" y="32" width="136" height="72" rx="16" fill={selected === 'eagle' ? '#FEE2E2' : '#FFFDF7'} stroke={selected === 'eagle' ? '#EE7B24' : '#DC2626'} strokeWidth={selected === 'eagle' ? 3.5 : 2.5} />
          <text x="682" y="66" textAnchor="middle" fontSize="28">🦅</text>
          <text x="682" y="90" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="900">
            {lang === 'id' ? 'Elang (Puncak!)' : 'Eagle (Apex!)'}
          </text>
        </g>

        {/* 7. UNDERGROUND DECOMPOSER BAR (Mushrooms, Bacteria & Earthworms inside Soil Cutaway!) */}
        <g onClick={() => setSelected('decomposer')} className="cursor-pointer">
          <rect x="210" y="266" width="380" height="52" rx="14" fill={selected === 'decomposer' ? '#FEF3C7' : '#FFFDF7'} stroke={selected === 'decomposer' ? '#EE7B24' : '#D97706'} strokeWidth={selected === 'decomposer' ? 3.5 : 2.2} />
          <text x="400" y="289" textAnchor="middle" fill="#78350F" fontSize="13" fontWeight="900">
            🍄🪱 {lang === 'id' ? 'PENGURAI TANAH (Jamur, Bakteri & Cacing)' : 'SOIL DECOMPOSERS (Fungi, Bacteria & Worms)'}
          </text>
          <text x="400" y="307" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">
            {lang === 'id' ? 'Menguraikan sisa makhluk hidup kembali menjadi humus bagi Padi!' : 'Recycles dead matter back into rich humus for Rice plants!'}
          </text>
        </g>
      </svg>

      {/* Interactive Organism Inspector */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 text-xs sm:text-sm font-semibold text-[#1F2933]">
        <span className="font-fun font-bold text-[#D95B24] mr-1.5">
          {ORGS[selected].emoji} {lang === 'id' ? ORGS[selected].role.id : ORGS[selected].role.en}:
        </span>
        <Bi inline lang={lang} text={ORGS[selected].desc} />
      </div>
    </div>
  );
};

// =========================================================================
// 22. CHAPTER 7 — VOLUMETRIC 3D ISOMETRIC CUTAWAY WATER CYCLE EARTH-BLOCK
// =========================================================================
const EcoWaterCycle3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type CyclePin = 'evap' | 'transp' | 'cond' | 'precip' | 'infilt';
  const [pin, setPin] = useState<CyclePin>('evap');

  const PINS: Record<
    CyclePin,
    { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }
  > = {
    evap: {
      emoji: '☀️',
      title: { en: '1. Evaporation (Evaporasi — Ocean to Vapor)', id: '1. Evaporasi (Penguapan Air Laut)' },
      desc: {
        en: 'Heat energy from the Sun warms liquid ocean, river, and lake water — turning it into invisible water vapor gas that rises high into the sky (leaving sea salt behind!).',
        id: 'Energi panas Matahari menghangatkan air laut, sungai, dan danau — mengubahnya menjadi gas uap air tak kasatmata yang naik ke angkasa (garam laut tertinggal!).',
      },
    },
    transp: {
      emoji: '🌳',
      title: { en: '2. Transpiration (Transpirasi — Forest Breathing)', id: '2. Transpirasi (Penguapan dari Hutan)' },
      desc: {
        en: 'Green forest trees pull groundwater up through their roots and release pure water vapor through tiny leaf pores (stomata), feeding fresh rain clouds!',
        id: 'Pepohonan hutan menyerap air tanah lewat akar lalu melepaskan uap air murni melalui stomata daun — ikut membentuk awan hujan!',
      },
    },
    cond: {
      emoji: '☁️',
      title: { en: '3. Condensation (Kondensasi — Clouds Form)', id: '3. Kondensasi (Pengembunan Jadi Awan)' },
      desc: {
        en: 'High in the cold upper atmosphere, invisible water vapor COOLS DOWN and turns back into billions of tiny liquid water droplets or ice crystals — creating visible clouds!',
        id: 'Di langit tinggi yang dingin, uap air MENDINGIN dan berubah kembali menjadi miliaran titik air mikroskopis atau kristal es — membentuk awan yang terlihat!',
      },
    },
    precip: {
      emoji: '🌧️',
      title: { en: '4. Precipitation (Presipitasi — Rain Falls)', id: '4. Presipitasi (Hujan Turun ke Bumi)' },
      desc: {
        en: 'When cloud droplets merge and grow too heavy for rising air currents to hold up, Earth’s gravity pulls them down as rain (or snow on icy peaks)!',
        id: 'Saat butiran air di awan bergabung menjadi terlalu berat untuk ditopang angin, gravitasi Bumi menariknya jatuh sebagai hujan (atau salju di puncak es)!',
      },
    },
    infilt: {
      emoji: '💧',
      title: { en: '5. Infiltration & Aquifer (Infiltrasi & Air Tanah)', id: '5. Infiltrasi & Akuifer (Resapan Air Tanah)' },
      desc: {
        en: 'Tree roots & porous forest soil soak rainwater deep underground through gravel layers into glowing clean groundwater aquifers — preventing floods while rivers carry surface runoff back to the ocean!',
        id: 'Akar pohon & tanah hutan berpori menyerap air hujan menembus kerikil masuk ke cadangan air tanah (akuifer) bersih — mencegah banjir sambil sungai mengalirkan sisa air kembali ke laut!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🌍 <Bi inline lang={lang} text={{ en: '3D Cutaway Water Cycle Diorama — Tap Pins 1–5 to Trace Every Stage!', id: 'Diorama 3D Cutaway Siklus Air — Ketuk Pin 1–5 untuk Telusuri Setiap Tahap!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Cambridge 5ESc.01 • Merdeka Bab 4
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#E0F2FE] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <defs>
            <linearGradient id="wcSky3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="48%" stopColor="#DBEAFE" />
              <stop offset="100%" stopColor="#FFFDF7" />
            </linearGradient>
            <radialGradient id="wcSunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="1" />
              <stop offset="52%" stopColor="#FACC15" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="wcOceanTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient id="wcOceanCut" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="65%" stopColor="#0369A1" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </linearGradient>
            <linearGradient id="wcLandTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="55%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
            <linearGradient id="wcMtnLit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="60%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
            <linearGradient id="wcMtnShade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#15803D" />
              <stop offset="100%" stopColor="#14532D" />
            </linearGradient>
            <linearGradient id="wcTopsoil" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7C441D" />
              <stop offset="100%" stopColor="#5C2D0C" />
            </linearGradient>
            <linearGradient id="wcGravel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D6A873" />
              <stop offset="100%" stopColor="#A67643" />
            </linearGradient>
            <linearGradient id="wcAquifer" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
            <linearGradient id="wcBedrock" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="wcDarkCloud" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#CBD5E1" />
              <stop offset="55%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <filter id="wcSoftShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0F172A" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* Studio Sky Backdrop */}
          <rect x="0" y="0" width="1000" height="562" fill="url(#wcSky3d)" />

          {/* Floating Block Ground Cast Shadow */}
          <ellipse cx="500" cy="494" rx="438" ry="18" fill="#0F172A" opacity="0.14" />

          {/* 3D GOLDEN SUN (Upper-Left) */}
          <circle cx="96" cy="112" r="64" fill="url(#wcSunGlow)" />
          <circle cx="96" cy="112" r="34" fill="#FACC15" stroke="#F59E0B" strokeWidth="3.5" />
          <circle cx="88" cy="103" r="10" fill="#FEF9C3" opacity="0.7" />
          {/* Gentle diagonal sunlight beams warming the ocean */}
          <line x1="126" y1="142" x2="178" y2="210" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 6" opacity="0.55" />
          <line x1="94" y1="154" x2="112" y2="230" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 6" opacity="0.55" />

          {/* ========================================================== */}
          {/* 3D ISOMETRIC EARTH-BLOCK DIORAMA (OCEAN + MOUNTAIN + CUTAWAY) */}
          {/* ========================================================== */}
          <g filter="url(#wcSoftShadow)">
            {/* OCEAN SURFACE (Top-Left Isometric Face) */}
            <polygon
              points="58,344 156,278 430,278 368,344"
              fill="url(#wcOceanTop)"
              stroke="#0369A1"
              strokeWidth="2"
            />
            {/* Shimmering Ocean Ripples */}
            <path d="M132,306 Q162,299 192,306" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
            <path d="M214,324 Q248,317 282,324" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
            <path d="M112,330 Q140,324 168,330" fill="none" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />

            {/* LAND & VALLEY PLAIN (Top-Right Isometric Face) */}
            <polygon
              points="368,344 430,278 886,278 942,344"
              fill="url(#wcLandTop)"
              stroke="#15803D"
              strokeWidth="2"
            />

            {/* VOLCANIC EMERALD MOUNTAIN RANGE (Sculpted Lit + Shaded 3D Facets) */}
            <polygon points="622,294 794,178 758,312" fill="url(#wcMtnLit)" stroke="#15803D" strokeWidth="2" />
            <polygon points="794,178 914,298 758,312" fill="url(#wcMtnShade)" stroke="#14532D" strokeWidth="2" />
            {/* Secondary Foothill */}
            <polygon points="518,302 640,236 706,314" fill="url(#wcMtnLit)" stroke="#15803D" strokeWidth="1.8" />
            <polygon points="640,236 742,308 706,314" fill="url(#wcMtnShade)" />
            {/* Subtle Peak Mist Cap */}
            <polygon points="764,199 794,178 818,202 792,208" fill="#F8FAFC" opacity="0.88" />

            {/* WINDING BLUE RIVER FLOWING DOWNHILL FROM MOUNTAIN TO OCEAN */}
            <path
              d="M748,256 C702,276 664,284 612,296 C552,308 498,298 446,314 C412,324 388,324 362,328"
              fill="none"
              stroke="#0284C7"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <path
              d="M748,256 C702,276 664,284 612,296 C552,308 498,298 446,314 C412,324 388,324 362,328"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="12 10"
              className="animate-dash-flow"
            />

            {/* SCULPTED MINIATURE 3D FOREST TREES (Transpiration & Infiltration Zone!) */}
            {[
              { x: 526, y: 292, s: 1 },
              { x: 562, y: 282, s: 1.15 },
              { x: 598, y: 294, s: 0.95 },
              { x: 656, y: 286, s: 1.05 },
              { x: 704, y: 316, s: 1.1 },
              { x: 746, y: 320, s: 1.05 },
              { x: 834, y: 296, s: 1.1 },
              { x: 874, y: 312, s: 1.0 },
            ].map((t, idx) => (
              <g key={idx} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
                <rect x="-3.5" y="4" width="7" height="14" rx="2" fill="#78350F" />
                <polygon points="0,-24 -15,6 15,6" fill="#15803D" stroke="#14532D" strokeWidth="1.5" />
                <polygon points="0,-32 -12,-6 12,-6" fill="#22C55E" stroke="#15803D" strokeWidth="1.2" />
              </g>
            ))}

            {/* FRONT VERTICAL CUTAWAY — DEEP OCEAN FACE (Left) */}
            <rect x="58" y="344" width="310" height="142" fill="url(#wcOceanCut)" stroke="#1F2933" strokeWidth="2.5" />
            {/* Ocean Sea-Floor Sand Strip */}
            <path d="M58,456 Q160,446 260,456 T368,450 L368,486 L58,486 Z" fill="#C29B61" stroke="#78350F" strokeWidth="1.5" />
            {/* Underwater Light Shafts */}
            <polygon points="108,346 144,346 184,452 138,452" fill="#7DD3FC" opacity="0.16" />
            <polygon points="212,346 254,346 296,452 246,452" fill="#7DD3FC" opacity="0.14" />

            {/* FRONT VERTICAL CUTAWAY — GEOLOGICAL SOIL / GRAVEL / AQUIFER / BEDROCK (Right) */}
            {/* Layer 1: Rich Brown Topsoil with Roots */}
            <rect x="368" y="344" width="574" height="38" fill="url(#wcTopsoil)" stroke="#1F2933" strokeWidth="2" />
            {/* Layer 2: Permeable Tan Sand & Gravel */}
            <rect x="368" y="382" width="574" height="44" fill="url(#wcGravel)" stroke="#1F2933" strokeWidth="1.8" />
            {/* Gravel Pebbles */}
            {[408, 456, 512, 578, 636, 702, 766, 822, 888].map((px, i) => (
              <ellipse key={i} cx={px} cy={398 + (i % 3) * 8} rx="7" ry="4" fill="#92400E" opacity="0.35" />
            ))}
            {/* Layer 3: Deep Slate Bedrock */}
            <rect x="368" y="426" width="574" height="60" fill="url(#wcBedrock)" stroke="#1F2933" strokeWidth="2.5" />

            {/* GLOWING LUMINOUS BLUE UNDERGROUND GROUNDWATER AQUIFER VEIN */}
            <path
              d="M368,422 C448,418 524,424 612,422 C712,420 794,412 878,396 C904,392 924,396 938,404 L938,434 C878,448 784,456 664,456 C552,456 460,452 368,452 Z"
              fill="url(#wcAquifer)"
              stroke="#BAE6FD"
              strokeWidth="2.5"
              opacity="0.95"
            />
            {/* Animated Groundwater Flow Back to Ocean */}
            <path
              d="M890,418 C792,434 696,438 584,438 C496,438 432,436 376,436"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeDasharray="10 8"
              opacity="0.85"
              className="animate-dash-flow"
            />
            <polygon points="366,436 382,428 382,444" fill="#E0F2FE" />

            {/* Downward Rain Infiltration Streams Through Soil Into Aquifer */}
            {[720, 774, 834].map((ix, idx) => (
              <g key={idx}>
                <line
                  x1={ix}
                  y1="348"
                  x2={ix - 6}
                  y2="412"
                  stroke="#38BDF8"
                  strokeWidth="4"
                  strokeDasharray="6 6"
                  className="animate-dash-flow"
                />
                <polygon points={`${ix - 6},418 ${ix - 12},406 ${ix},406`} fill="#7DD3FC" />
              </g>
            ))}

            {/* Tree Root Fibres Inside Topsoil Holding Water */}
            <path d="M704,344 Q698,364 686,374 M704,344 Q712,366 724,376" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M746,344 Q740,362 732,374 M746,344 Q756,364 766,374" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M834,344 Q828,364 818,376 M834,344 Q844,364 854,374" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* ========================================================== */}
          {/* ATMOSPHERIC CLOUDS, RISING VAPOR & FALLING RAIN STREAKS */}
          {/* ========================================================== */}
          {/* 1. Rising Golden-Blue Evaporation Vapor (Ocean -> White Cloud) */}
          <path
            d="M172,306 C158,266 196,242 204,200 C210,168 256,144 334,132"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="5"
            strokeDasharray="10 7"
            className="animate-dash-flow"
          />
          <polygon points="342,130 326,124 328,140" fill="#F59E0B" />
          <path d="M236,304 Q224,274 242,248 T244,204" fill="none" stroke="#0EA5E9" strokeWidth="3.5" strokeDasharray="6 6" opacity="0.7" className="animate-dash-flow" />

          {/* 2. Rising Mint-Green Transpiration Vapor (Forest -> Clouds) */}
          <path
            d="M562,272 C560,234 550,206 520,164"
            fill="none"
            stroke="#16A34A"
            strokeWidth="4.5"
            strokeDasharray="8 6"
            className="animate-dash-flow"
          />
          <polygon points="514,156 516,172 529,163" fill="#16A34A" />

          {/* 3. Fluffy Sculpted 3D White Cumulus Cloud (Condensation) */}
          <g filter="url(#wcSoftShadow)">
            <ellipse cx="436" cy="138" rx="76" ry="24" fill="#E2E8F0" />
            <circle cx="386" cy="126" r="28" fill="#FFFFFF" />
            <circle cx="434" cy="112" r="36" fill="#FFFFFF" />
            <circle cx="482" cy="126" r="26" fill="#FFFFFF" />
            <rect x="382" y="126" width="102" height="24" rx="12" fill="#FFFFFF" />
          </g>

          {/* Wind Drift Arrow Between White Cloud -> Heavy Rain Cloud */}
          <line x1="528" y1="126" x2="640" y2="126" stroke="#1D476E" strokeWidth="4.5" strokeDasharray="9 6" className="animate-dash-flow" />
          <polygon points="650,126 634,118 634,134" fill="#1D476E" />

          {/* 4. Dark Heavy 3D Rain Cloud (Precipitation over Volcanic Peak) */}
          <g filter="url(#wcSoftShadow)">
            <ellipse cx="772" cy="138" rx="92" ry="24" fill="#334155" />
            <circle cx="712" cy="124" r="30" fill="url(#wcDarkCloud)" />
            <circle cx="766" cy="108" r="38" fill="url(#wcDarkCloud)" />
            <circle cx="826" cy="122" r="30" fill="url(#wcDarkCloud)" />
            <rect x="708" y="122" width="122" height="26" rx="13" fill="#475569" />
          </g>

          {/* Falling Silvery-Blue Rain Streaks onto Mountain Forest */}
          {[704, 730, 756, 782, 808, 834].map((rx, idx) => (
            <line
              key={idx}
              x1={rx}
              y1="156"
              x2={rx - 12}
              y2={idx % 2 === 0 ? 228 : 206}
              stroke="#0284C7"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="9 7"
              className="animate-dash-flow"
            />
          ))}

          {/* ========================================================== */}
          {/* NON-OVERLAPPING TOP TITLE, 5 STAGE BADGES & INTERACTIVE PINS */}
          {/* ========================================================== */}
          {/* Top Main Title Pill */}
          <rect x="230" y="10" width="540" height="36" rx="18" fill="#FFFDF7" fillOpacity="0.96" stroke="#1D476E" strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill="#1D476E" fontSize="16.5" fontWeight="900">
            {lang === 'id' ? '🌍 DIORAMA 3D CUTAWAY SIKLUS AIR BUMI' : '🌍 3D CUTAWAY EARTH WATER CYCLE DIORAMA'}
          </text>

          {/* Stage Badge 1 + Pin 1: Evaporation */}
          <g onClick={() => setPin('evap')} className="cursor-pointer">
            <rect x="24" y="190" width="246" height="34" rx="17" fill={pin === 'evap' ? '#FFF0DB' : '#FFFDF7'} stroke={pin === 'evap' ? '#EE7B24' : '#D97706'} strokeWidth="2.6" />
            <text x="147" y="212" textAnchor="middle" fill="#9A3412" fontSize="13.5" fontWeight="900">
              ☀️ {lang === 'id' ? '1. Evaporasi (Laut)' : '1. Evaporation (Ocean)'}
            </text>
            <circle cx="192" cy="260" r="22" fill="#F7CB3D" fillOpacity="0.45" />
            <circle cx="192" cy="260" r="15" fill={pin === 'evap' ? '#EE7B24' : '#D97706'} stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="192" y="265" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">1</text>
          </g>

          {/* Stage Badge 2 + Pin 2: Transpiration */}
          <g onClick={() => setPin('transp')} className="cursor-pointer">
            <rect x="440" y="190" width="236" height="34" rx="17" fill={pin === 'transp' ? '#DCFCE7' : '#FFFDF7'} stroke={pin === 'transp' ? '#EE7B24' : '#15803D'} strokeWidth="2.6" />
            <text x="558" y="212" textAnchor="middle" fill="#14532D" fontSize="13.5" fontWeight="900">
              🌳 {lang === 'id' ? '2. Transpirasi (Hutan)' : '2. Transpiration (Trees)'}
            </text>
            <circle cx="562" cy="256" r="22" fill="#4ADE80" fillOpacity="0.45" />
            <circle cx="562" cy="256" r="15" fill={pin === 'transp' ? '#EE7B24' : '#15803D'} stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="562" y="261" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">2</text>
          </g>

          {/* Stage Badge 3 + Pin 3: Condensation */}
          <g onClick={() => setPin('cond')} className="cursor-pointer">
            <rect x="318" y="54" width="236" height="32" rx="16" fill={pin === 'cond' ? '#E0F2FE' : '#FFFDF7'} stroke={pin === 'cond' ? '#EE7B24' : '#0284C7'} strokeWidth="2.6" />
            <text x="436" y="75" textAnchor="middle" fill="#0C4A6E" fontSize="13.5" fontWeight="900">
              ☁️ {lang === 'id' ? '3. Kondensasi (Awan)' : '3. Condensation (Clouds)'}
            </text>
            <circle cx="436" cy="126" r="22" fill="#38BDF8" fillOpacity="0.42" />
            <circle cx="436" cy="126" r="15" fill={pin === 'cond' ? '#EE7B24' : '#0284C7'} stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="436" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">3</text>
          </g>

          {/* Stage Badge 4 + Pin 4: Precipitation */}
          <g onClick={() => setPin('precip')} className="cursor-pointer">
            <rect x="652" y="54" width="246" height="32" rx="16" fill={pin === 'precip' ? '#E0F2FE' : '#FFFDF7'} stroke={pin === 'precip' ? '#EE7B24' : '#1D476E'} strokeWidth="2.6" />
            <text x="775" y="75" textAnchor="middle" fill="#1D476E" fontSize="13.5" fontWeight="900">
              🌧️ {lang === 'id' ? '4. Presipitasi (Hujan)' : '4. Precipitation (Rain)'}
            </text>
            <circle cx="772" cy="182" r="22" fill="#0EA5E9" fillOpacity="0.45" />
            <circle cx="772" cy="182" r="15" fill={pin === 'precip' ? '#EE7B24' : '#1D476E'} stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="772" y="187" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">4</text>
          </g>

          {/* Stage Badge 5 + Pin 5: Infiltration & Underground Aquifer */}
          <g onClick={() => setPin('infilt')} className="cursor-pointer">
            <rect x="390" y="420" width="248" height="34" rx="17" fill={pin === 'infilt' ? '#E0F2FE' : '#FFFDF7'} stroke={pin === 'infilt' ? '#EE7B24' : '#0284C7'} strokeWidth="2.6" />
            <text x="514" y="442" textAnchor="middle" fill="#0C4A6E" fontSize="13.5" fontWeight="900">
              💧 {lang === 'id' ? '5. Infiltrasi & Akuifer' : '5. Infiltration & Aquifer'}
            </text>
            <circle cx="672" cy="437" r="22" fill="#22D3EE" fillOpacity="0.48" />
            <circle cx="672" cy="437" r="15" fill={pin === 'infilt' ? '#EE7B24' : '#0369A1'} stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="672" y="442" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">5</text>
          </g>

          {/* Clean Cutaway Strata Legend on Ocean Floor */}
          <rect x="74" y="410" width="276" height="34" rx="14" fill="#0F172A" fillOpacity="0.72" />
          <text x="212" y="432" textAnchor="middle" fill="#BAE6FD" fontSize="13" fontWeight="800">
            🌊 {lang === 'id' ? 'Lautan (~97% Air Bumi)' : 'Ocean (~97% Earth’s Water)'}
          </text>

          {/* Bottom Summary Cycle Ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#1F2933" fillOpacity="0.93" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '♻️ Siklus Air Tertutup: Evaporasi + Transpirasi → Kondensasi → Presipitasi → Infiltrasi & Sungai → Laut!'
              : '♻️ Closed Water Cycle: Evaporation + Transpiration → Condensation → Precipitation → Infiltration & River → Ocean!'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['evap', 'transp', 'cond', 'precip', 'infilt'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 23. CHAPTER 8 — VOLUMETRIC 3D CUTAWAY EARTH CORE & GEOMAGNETIC SHIELD
// =========================================================================
const MagEarthField3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type EarthPin = 'core' | 'field' | 'compass' | 'shield';
  const [pin, setPin] = useState<EarthPin>('core');

  const PINS: Record<
    EarthPin,
    { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }
  > = {
    core: {
      emoji: '🔥',
      title: { en: '1. Swirling Liquid Iron Outer Core (Geodynamo)', id: '1. Inti Luar Besi Cair Berputar (Geodinamo)' },
      desc: {
        en: 'Deep beneath the crust and orange mantle, a spinning ocean of molten liquid iron & nickel acts like a giant natural electrical dynamo — generating Earth’s magnetic field!',
        id: 'Jauh di bawah kerak dan mantel Bumi, lautan besi-nikel cair panas yang berputar bekerja bak dinamo raksasa penghasil medan magnet Bumi!',
      },
    },
    field: {
      emoji: '🌀',
      title: { en: '2. Invisible 3D Magnetic Field Lines', id: '2. Garis Medan Magnet 3D Tak Terlihat' },
      desc: {
        en: 'Invisible magnetic arcs loop symmetrically around the entire planet! Fun science twist: Geographic North acts magnetically like a South pole — attracting every compass North tip!',
        id: 'Garis gaya magnet melengkung simetris mengelilingi seluruh Bumi! Fakta uniknya: Utara Geografis bersifat seperti kutub Selatan magnet sehingga menarik ujung Utara kompas!',
      },
    },
    compass: {
      emoji: '🧭',
      title: { en: '3. Compass Needle Aligns North–South', id: '3. Jarum Kompas Selalu Mengarah Utara–Selatan' },
      desc: {
        en: 'Inside every compass is a tiny floating magnet! Its red North tip swings automatically along Earth’s field lines to guide hikers, ships, and migrating sea turtles!',
        id: 'Di dalam kompas terdapat magnet jarum ringan yang otomatis sejajar mengikuti garis medan magnet Bumi — memandu pendaki, kapal, dan penyu laut!',
      },
    },
    shield: {
      emoji: '🛡️',
      title: { en: '4. Solar Wind Shield & Glowing Auroras', id: '4. Perisai Angin Matahari & Cahaya Aurora' },
      desc: {
        en: 'Earth’s geomagnetic field deflects harmful high-energy solar wind particles safely around our atmosphere — and near the poles paints dazzling green & purple Auroras!',
        id: 'Medan magnet Bumi menangkis radiasi angin matahari berbahaya menjauhi atmosfer kita — dan di dekat kutub menciptakan cahaya Aurora hijau-ungu yang indah!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🌍 <Bi inline lang={lang} text={{ en: '3D Cutaway Earth Core & Geomagnetic Shield — Tap Pins 1–4!', id: 'Potongan 3D Inti Bumi & Medan Magnet — Ketuk Pin 1–4!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]/40">
          Merdeka Kls 5 Bab 3 • Geodynamo
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#0B162C] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <defs>
            <radialGradient id="magSpaceBg" cx="50%" cy="50%" r="72%">
              <stop offset="0%" stopColor="#162E52" />
              <stop offset="60%" stopColor="#0D1E3A" />
              <stop offset="100%" stopColor="#071022" />
            </radialGradient>
            <radialGradient id="magSunSide" cx="0%" cy="50%" r="100%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="magEarthOcean" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </radialGradient>
            <radialGradient id="magMantle3d" cx="35%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="65%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#9A3412" />
            </radialGradient>
            <radialGradient id="magOuterCore3d" cx="40%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
            <radialGradient id="magInnerCore3d" cx="38%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#FEF9C3" />
              <stop offset="100%" stopColor="#FDE047" />
            </radialGradient>
            <filter id="magGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#38BDF8" floodOpacity="0.55" />
            </filter>
          </defs>

          {/* Deep Space Starfield Backdrop */}
          <rect x="0" y="0" width="1000" height="562" fill="url(#magSpaceBg)" />
          {[
            [62, 68, 2], [148, 224, 1.5], [186, 444, 2.2], [296, 86, 1.8], [344, 472, 1.6],
            [642, 74, 2.1], [728, 466, 1.8], [912, 82, 2], [936, 336, 1.6], [858, 456, 2],
            [424, 488, 1.5], [612, 492, 1.9], [774, 162, 1.4], [122, 344, 1.8],
          ].map(([sx, sy, sr], idx) => (
            <circle key={idx} cx={sx} cy={sy} r={sr} fill="#E0F2FE" opacity={idx % 2 === 0 ? 0.85 : 0.55} />
          ))}

          {/* Left Edge Solar Wind Glow + Deflected Golden Solar Wind Waves */}
          <ellipse cx="0" cy="282" rx="138" ry="220" fill="url(#magSunSide)" />
          <path d="M22,226 C118,226 178,220 228,176 C262,146 286,118 320,96" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeDasharray="10 7" opacity="0.82" className="animate-dash-flow" />
          <path d="M22,282 C108,282 162,276 206,246 C234,226 244,198 272,162" fill="none" stroke="#FDE047" strokeWidth="3.2" strokeDasharray="9 7" opacity="0.72" className="animate-dash-flow" />
          <path d="M22,338 C118,338 178,344 228,388 C262,418 286,446 320,468" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeDasharray="10 7" opacity="0.82" className="animate-dash-flow" />
          {/* Glowing Cyan Magnetopause Shield Arc */}
          <path d="M332,90 C196,154 196,410 332,474" fill="none" stroke="#38BDF8" strokeWidth="5" opacity="0.55" filter="url(#magGlow)" />

          {/* SYMMETRIC 3D TOROIDAL GEOMAGNETIC FIELD ARCS (Looping Bottom -> Top) */}
          <g fill="none" strokeLinecap="round">
            {/* Left Side Loops */}
            <path d="M510,434 C340,462 292,356 292,286 C292,216 340,110 510,138" stroke="#38BDF8" strokeWidth="3.2" strokeDasharray="10 7" opacity="0.88" className="animate-dash-flow" />
            <path d="M510,436 C384,430 342,344 342,286 C342,228 384,142 510,136" stroke="#7DD3FC" strokeWidth="2.4" strokeDasharray="8 6" opacity="0.7" className="animate-dash-flow" />
            {/* Right Side Loops */}
            <path d="M510,434 C680,462 728,356 728,286 C728,216 680,110 510,138" stroke="#38BDF8" strokeWidth="3.2" strokeDasharray="10 7" opacity="0.88" className="animate-dash-flow" />
            <path d="M510,436 C636,430 678,344 678,286 C678,228 636,142 510,136" stroke="#7DD3FC" strokeWidth="2.4" strokeDasharray="8 6" opacity="0.7" className="animate-dash-flow" />
          </g>

          {/* Shimmering Polar Aurora Crown */}
          <path d="M456,138 Q510,112 564,138" fill="none" stroke="#4ADE80" strokeWidth="6" strokeLinecap="round" opacity="0.78" />
          <path d="M472,146 Q510,126 548,146" fill="none" stroke="#A78BFA" strokeWidth="4" strokeLinecap="round" opacity="0.72" />

          {/* ========================================================== */}
          {/* SCULPTED 3D CUTAWAY PLANET EARTH (CX=510, CY=286, R=144) */}
          {/* ========================================================== */}
          <circle cx="510" cy="286" r="144" fill="url(#magEarthOcean)" stroke="#7DD3FC" strokeWidth="3" />
          {/* Stylized Emerald Continents on Left/Upper Sphere */}
          <path d="M402,212 C424,186 472,174 504,190 C492,216 474,238 446,246 C420,252 396,236 402,212 Z" fill="#22C55E" opacity="0.88" />
          <path d="M376,282 C398,266 436,274 452,304 C462,334 446,374 422,382 C394,370 370,322 376,282 Z" fill="#16A34A" opacity="0.86" />
          <ellipse cx="486" cy="252" rx="22" ry="11" fill="#4ADE80" opacity="0.85" />
          <ellipse cx="470" cy="340" rx="18" ry="12" fill="#22C55E" opacity="0.82" />

          {/* FRONT-RIGHT 90° GEOLOGICAL CUTAWAY SLICE */}
          {/* Mantle Wedge */}
          <path d="M510,286 L510,148 A138,138 0 0,1 648,286 L648,286 A138,138 0 0,1 510,424 Z" fill="url(#magMantle3d)" stroke="#7C2D12" strokeWidth="2.5" />
          {/* Liquid Iron Outer Core (Swirling Geodynamo!) */}
          <path d="M510,286 L510,196 A90,90 0 0,1 600,286 A90,90 0 0,1 510,376 Z" fill="url(#magOuterCore3d)" stroke="#92400E" strokeWidth="2.2" />
          {/* Swirling Molten Iron Current Arcs */}
          <path d="M532,226 A56,56 0 0,1 576,278" fill="none" stroke="#9A3412" strokeWidth="3" strokeDasharray="7 5" opacity="0.7" className="animate-dash-flow" />
          <path d="M574,302 A56,56 0 0,1 530,348" fill="none" stroke="#9A3412" strokeWidth="3" strokeDasharray="7 5" opacity="0.7" className="animate-dash-flow" />
          {/* Radiant Solid Inner Core */}
          <circle cx="510" cy="286" r="42" fill="url(#magInnerCore3d)" stroke="#F59E0B" strokeWidth="2.5" />

          {/* Subtle Internal Magnetic Axis Reference Bar */}
          <rect x="496" y="218" width="28" height="68" rx="6" fill="#2563EB" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="496" y="286" width="28" height="68" rx="6" fill="#DC2626" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="2" />
          <text x="510" y="258" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">S</text>
          <text x="510" y="326" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">N</text>

          {/* Geographic Pole Mini-Tags */}
          <rect x="454" y="96" width="112" height="26" rx="13" fill="#FFFDF7" stroke="#2563EB" strokeWidth="2" />
          <text x="510" y="114" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="900">
            ↑ {lang === 'id' ? 'Utara Bumi' : 'Geo North'}
          </text>
          <rect x="450" y="446" width="120" height="26" rx="13" fill="#FFFDF7" stroke="#DC2626" strokeWidth="2" />
          <text x="510" y="464" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="900">
            ↓ {lang === 'id' ? 'Selatan Bumi' : 'Geo South'}
          </text>

          {/* FLOATING 3D BRASS EXPLORER COMPASS (Right Side) */}
          <g transform="translate(848, 266)">
            <circle cx="0" cy="0" r="64" fill="#D97706" stroke="#FEF08A" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="54" fill="#FFFDF7" stroke="#1F2933" strokeWidth="2.5" />
            <text x="0" y="-36" textAnchor="middle" fill="#DC2626" fontSize="15" fontWeight="900">N</text>
            <text x="0" y="48" textAnchor="middle" fill="#1F2933" fontSize="14" fontWeight="900">S</text>
            <text x="-40" y="5" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="800">W</text>
            <text x="40" y="5" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="800">E</text>
            {/* Magnetized Red/Blue Needle Pointing North */}
            <polygon points="0,-32 -10,0 10,0" fill="#DC2626" stroke="#1F2933" strokeWidth="1.5" />
            <polygon points="0,32 -10,0 10,0" fill="#2563EB" stroke="#1F2933" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="6" fill="#FACC15" stroke="#1F2933" strokeWidth="2" />
          </g>

          {/* ========================================================== */}
          {/* NON-OVERLAPPING TOP TITLE, 4 CALLOUT BADGES & INTERACTIVE PINS */}
          {/* ========================================================== */}
          <rect x="206" y="10" width="588" height="36" rx="18" fill="#FFFDF7" fillOpacity="0.96" stroke="#38BDF8" strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill="#0C4A6E" fontSize="16" fontWeight="900">
            {lang === 'id' ? '🌍 POTONGAN 3D INTI BUMI & PERISAI MEDAN MAGNET' : '🌍 3D CUTAWAY EARTH CORE & GEOMAGNETIC SHIELD'}
          </text>

          {/* PIN 1: Liquid Iron Core */}
          <g onClick={() => setPin('core')} className="cursor-pointer">
            <line x1="684" y1="406" x2="564" y2="332" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
            <line x1="684" y1="406" x2="564" y2="332" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="684" y="386" width="286" height="40" rx="20" fill={pin === 'core' ? '#FEF3C7' : '#FFFDF7'} stroke={pin === 'core' ? '#EE7B24' : '#F59E0B'} strokeWidth="2.8" />
            <text x="827" y="411" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="900">
              🔥 {lang === 'id' ? '1. Inti Luar Besi Cair' : '1. Liquid Iron Outer Core'}
            </text>
            <circle cx="564" cy="332" r="20" fill="#FACC15" fillOpacity="0.45" />
            <circle cx="564" cy="332" r="14" fill={pin === 'core' ? '#EE7B24' : '#D97706'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="564" y="337" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">1</text>
          </g>

          {/* PIN 2: Invisible Field Lines */}
          <g onClick={() => setPin('field')} className="cursor-pointer">
            <line x1="274" y1="396" x2="306" y2="316" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
            <line x1="274" y1="396" x2="306" y2="316" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="28" y="384" width="256" height="40" rx="20" fill={pin === 'field' ? '#E0F2FE' : '#FFFDF7'} stroke={pin === 'field' ? '#EE7B24' : '#0284C7'} strokeWidth="2.8" />
            <text x="156" y="409" textAnchor="middle" fill="#0C4A6E" fontSize="14" fontWeight="900">
              🌀 {lang === 'id' ? '2. Garis Medan Magnet' : '2. Magnetic Field Lines'}
            </text>
            <circle cx="306" cy="316" r="20" fill="#38BDF8" fillOpacity="0.45" />
            <circle cx="306" cy="316" r="14" fill={pin === 'field' ? '#EE7B24' : '#0284C7'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="306" y="321" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">2</text>
          </g>

          {/* PIN 3: Compass Alignment */}
          <g onClick={() => setPin('compass')} className="cursor-pointer">
            <rect x="708" y="100" width="266" height="40" rx="20" fill={pin === 'compass' ? '#FEE2E2' : '#FFFDF7'} stroke={pin === 'compass' ? '#EE7B24' : '#DC2626'} strokeWidth="2.8" />
            <text x="841" y="125" textAnchor="middle" fill="#991B1B" fontSize="14" fontWeight="900">
              🧭 {lang === 'id' ? '3. Kompas → Utara Bumi' : '3. Compass Points North'}
            </text>
            <circle cx="848" cy="182" r="20" fill="#F87171" fillOpacity="0.45" />
            <circle cx="848" cy="182" r="14" fill={pin === 'compass' ? '#EE7B24' : '#DC2626'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="848" y="187" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">3</text>
          </g>

          {/* PIN 4: Solar Shield & Aurora */}
          <g onClick={() => setPin('shield')} className="cursor-pointer">
            <line x1="186" y1="140" x2="242" y2="178" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
            <line x1="186" y1="140" x2="242" y2="178" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="28" y="100" width="276" height="40" rx="20" fill={pin === 'shield' ? '#DCFCE7' : '#FFFDF7'} stroke={pin === 'shield' ? '#EE7B24' : '#16A34A'} strokeWidth="2.8" />
            <text x="166" y="125" textAnchor="middle" fill="#14532D" fontSize="14" fontWeight="900">
              🛡️ {lang === 'id' ? '4. Perisai Surya & Aurora' : '4. Solar Shield & Aurora'}
            </text>
            <circle cx="242" cy="178" r="20" fill="#4ADE80" fillOpacity="0.45" />
            <circle cx="242" cy="178" r="14" fill={pin === 'shield' ? '#EE7B24' : '#16A34A'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="242" y="183" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">4</text>
          </g>

          {/* Bottom Summary Ribbon */}
          <rect x="28" y="512" width="944" height="38" rx="19" fill="#0F172A" fillOpacity="0.92" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '🌍 Inti Besi Cair Berputar → Medan Magnet Bumi → Memandu Kompas & Penyu + Menangkis Radiasi Matahari!'
              : '🌍 Spinning Liquid Iron Core → Geomagnetic Field → Guides Compasses & Turtles + Shields Solar Wind!'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['core', 'field', 'compass', 'shield'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 24. CHAPTER 8 — INTERACTIVE 3D WORKSHOP: 3 WAYS TO MAKE A MAGNET + DOMAINS
// =========================================================================
const Mag3Ways3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type MagMethod = 'stroke' | 'induction' | 'electro' | 'demag';
  const [method, setMethod] = useState<MagMethod>('stroke');

  const aligned = method !== 'demag';

  const NOTES: Record<MagMethod, { en: string; id: string }> = {
    stroke: {
      en: 'Stroking ONE WAY repeatedly aligns internal domains! Rule: Starting end A = SAME pole (N), Final tip B = OPPOSITE pole (S)!',
      id: 'Menggosok SEARAH berulang menata domain magnet! Aturan: Ujung awal A = kutub SAMA (U), ujung terakhir B = kutub BERLAWANAN (S)!',
    },
    induction: {
      en: 'Holding a strong permanent magnet near soft iron temporarily lines up its domains — nearest tip gets OPPOSITE pole & lifts paperclips!',
      id: 'Mendekatkan magnet tetap ke besi lunak membuat domainnya sejajar sementara — ujung terdekat jadi kutub BERLAWANAN & menarik klip!',
    },
    electro: {
      en: 'DC battery current spiraling through coiled copper wire creates a powerful aligned magnetic field — disconnect battery to turn OFF!',
      id: 'Arus listrik DC pada lilitan tembaga menciptakan medan magnet kuat — putus baterai untuk langsung mematikan kemagnetannya!',
    },
    demag: {
      en: 'Extreme FIRE HEAT, repeated HAMMERING/DROPPING, or AC current violently shake domains back into chaos — destroying the magnet!',
      id: 'DIBAKAR/panas ekstrem, DIPUKUL/dijatuhkan berulang, atau arus AC mengacak domain kembali berantakan — sifat magnet pun hilang!',
    },
  };

  const randomAngles = [-145, 52, -78, 128, -22, 165, 92, -110, 34, -158];

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D5A20]">
          🔬 <Bi inline lang={lang} text={{ en: 'Interactive 3D Magnet Workshop + Domain X-Ray!', id: 'Bengkel 3D Cara Membuat Magnet + X-Ray Domain!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]/40">
          Merdeka IPAS Kls 5 Bab 3
        </span>
      </div>

      {/* 4 Mode Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(
          [
            { id: 'stroke', label: { en: '1. ✋ Stroking', id: '1. ✋ Menggosok' } },
            { id: 'induction', label: { en: '2. 🧲 Induction', id: '2. 🧲 Induksi' } },
            { id: 'electro', label: { en: '3. 🔋 Electromagnet', id: '3. 🔋 Elektromagnet' } },
            { id: 'demag', label: { en: '4. 🔨 Demagnetize', id: '4. 🔨 Hilang Sifat' } },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMethod(m.id)}
            className={`px-2.5 py-2 min-h-[38px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              method === m.id
                ? m.id === 'demag'
                  ? 'bg-[#DC2626] text-white shadow-[3px_3px_0px_#1F2933]'
                  : 'bg-[#3A7D34] text-white shadow-[3px_3px_0px_#1F2933]'
                : 'bg-white hover:bg-[#FFF8D6]'
            }`}
          >
            {lang === 'id' ? m.label.id : m.label.en}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 780 326" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-gradient-to-b from-[#FFFDF7] to-[#F3EAD6] select-none">
        <defs>
          <linearGradient id="nailSteel3d" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="45%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        {/* TOP WORKSHOP STAGE (y=12..214) */}
        {method === 'stroke' && (
          <g>
            {/* One-Way Looping Stroke Path */}
            <path
              d="M232,126 L536,126 C578,126 576,42 418,42 L262,42 C202,42 198,108 228,124"
              fill="none"
              stroke="#EE7B24"
              strokeWidth="4.5"
              strokeDasharray="10 6"
              className="animate-dash-flow"
            />
            <polygon points="416,126 398,117 398,135" fill="#EE7B24" />
            <polygon points="354,42 372,33 372,51" fill="#EE7B24" />

            {/* Moving Bar Magnet Tilted */}
            <g transform="translate(362, 62) rotate(-28)">
              <rect x="0" y="0" width="54" height="32" rx="5" fill="#2563EB" stroke="#1F2933" strokeWidth="2.5" />
              <rect x="54" y="0" width="54" height="32" rx="5" fill="#DC2626" stroke="#1F2933" strokeWidth="2.5" />
              <text x="27" y="22" textAnchor="middle" fill="#FFF" fontSize="16" fontWeight="900">S</text>
              <text x="81" y="22" textAnchor="middle" fill="#FFF" fontSize="16" fontWeight="900">N</text>
            </g>

            {/* Steel Bar Being Magnetized */}
            <rect x="218" y="142" width="344" height="36" rx="10" fill="url(#nailSteel3d)" stroke="#1F2933" strokeWidth="3" />
            <rect x="220" y="144" width="66" height="32" rx="8" fill="#DC2626" opacity="0.88" />
            <rect x="494" y="144" width="66" height="32" rx="8" fill="#2563EB" opacity="0.88" />
            <text x="253" y="166" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="900">A (N)</text>
            <text x="527" y="166" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="900">B (S)</text>
            <text x="390" y="165" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="900">
              {lang === 'id' ? 'Batang Baja → Searah!' : 'Steel Bar → One Way!'}
            </text>

            {/* Helpful Callout Labels */}
            <rect x="30" y="140" width="166" height="40" rx="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
            <text x="113" y="165" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="900">
              {lang === 'id' ? 'Awal A = Sama (U)' : 'Start A = Same (N)'}
            </text>
            <rect x="584" y="140" width="174" height="40" rx="12" fill="#E0F2FE" stroke="#2563EB" strokeWidth="2" />
            <text x="671" y="165" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="900">
              {lang === 'id' ? 'Akhir B = Lawan (S)!' : 'Last B = Opposite (S)!'}
            </text>
          </g>
        )}

        {method === 'induction' && (
          <g>
            {/* Upper Permanent Magnet Held Close (Non-Contact Gap!) */}
            <rect x="322" y="18" width="136" height="34" rx="8" fill="#2563EB" stroke="#1F2933" strokeWidth="2.5" />
            <rect x="322" y="52" width="136" height="34" rx="8" fill="#DC2626" stroke="#1F2933" strokeWidth="2.5" />
            <text x="390" y="41" textAnchor="middle" fill="#FFF" fontSize="16" fontWeight="900">S ({lang === 'id' ? 'Magnet Tetap' : 'Permanent'})</text>
            <text x="390" y="75" textAnchor="middle" fill="#FFF" fontSize="16" fontWeight="900">N</text>

            {/* Invisible Induction Field Lines Across Air Gap */}
            {[354, 390, 426].map((gx) => (
              <line key={gx} x1={gx} y1="88" x2={gx} y2="116" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="5 4" className="animate-dash-flow" />
            ))}
            <rect x="490" y="88" width="234" height="32" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            <text x="607" y="109" textAnchor="middle" fill="#0C4A6E" fontSize="12" fontWeight="900">
              ✨ {lang === 'id' ? 'Induksi Tanpa Sentuh!' : 'Non-Contact Induction!'}
            </text>

            {/* Induced Soft Iron Nail */}
            <rect x="366" y="118" width="48" height="62" rx="8" fill="url(#nailSteel3d)" stroke="#1F2933" strokeWidth="2.5" />
            <rect x="368" y="120" width="44" height="24" rx="6" fill="#2563EB" opacity="0.88" />
            <rect x="368" y="154" width="44" height="24" rx="6" fill="#DC2626" opacity="0.88" />
            <text x="390" y="137" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="900">S</text>
            <text x="390" y="171" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="900">N</text>

            {/* Hanging Paperclips Chain */}
            <text x="390" y="204" textAnchor="middle" fontSize="22">📎📎📎</text>
            <rect x="52" y="132" width="276" height="44" rx="12" fill="#E5F6DF" stroke="#15803D" strokeWidth="2" />
            <text x="190" y="159" textAnchor="middle" fill="#14532D" fontSize="12.5" fontWeight="900">
              {lang === 'id' ? 'Ujung Terdekat → Kutub Berlawanan (S)!' : 'Nearest Tip → Opposite Pole (S)!'}
            </text>
          </g>
        )}

        {method === 'electro' && (
          <g>
            {/* DC Battery Box Left */}
            <rect x="64" y="64" width="128" height="76" rx="14" fill="#F7CB3D" stroke="#1F2933" strokeWidth="3" />
            <rect x="192" y="88" width="14" height="28" rx="4" fill="#1F2933" />
            <text x="128" y="96" textAnchor="middle" fill="#1F2933" fontSize="16" fontWeight="900">🔋 1.5V DC</text>
            <text x="128" y="120" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="900">
              + {lang === 'id' ? 'Arus Searah' : 'Direct Current'} −
            </text>

            {/* Connecting Insulated Wires */}
            <path d="M206,102 L262,102 L262,82 L310,82" fill="none" stroke="#DC2626" strokeWidth="5" strokeDasharray="8 5" className="animate-dash-flow" />
            <path d="M128,140 L128,176 L588,176 L588,128 L556,128" fill="none" stroke="#1F2933" strokeWidth="5" strokeDasharray="8 5" className="animate-dash-flow" />

            {/* Soft Iron Nail Core */}
            <rect x="292" y="86" width="286" height="36" rx="10" fill="url(#nailSteel3d)" stroke="#1F2933" strokeWidth="3" />
            <text x="314" y="110" textAnchor="middle" fill="#DC2626" fontSize="16" fontWeight="900">N</text>
            <text x="556" y="110" textAnchor="middle" fill="#2563EB" fontSize="16" fontWeight="900">S</text>

            {/* Tight Orange Copper Coil Windings */}
            {[340, 362, 384, 406, 428, 450, 472, 494, 516].map((cx) => (
              <rect key={cx} x={cx} y="76" width="11" height="56" rx="5.5" fill="#EA580C" stroke="#7C2D12" strokeWidth="2" />
            ))}

            {/* Glowing Magnetic Field Arcs + Lifted Clips */}
            <path d="M310,68 Q435,16 560,68" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="8 5" className="animate-dash-flow" />
            <text x="652" y="110" textAnchor="middle" fontSize="28">📎📎📎</text>
            <text x="652" y="142" textAnchor="middle" fill="#15803D" fontSize="12.5" fontWeight="900">
              {lang === 'id' ? 'ON → Menarik Kuat!' : 'ON → Strong Pull!'}
            </text>
          </g>
        )}

        {method === 'demag' && (
          <g>
            {/* 3 Demagnetization Causes Side-by-Side */}
            <g transform="translate(36, 30)">
              <rect x="0" y="0" width="220" height="164" rx="16" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
              <text x="110" y="64" textAnchor="middle" fontSize="48">🔥</text>
              <text x="110" y="108" textAnchor="middle" fill="#991B1B" fontSize="15" fontWeight="900">
                1. {lang === 'id' ? 'Dibakar / Panas' : 'Extreme Heat'}
              </text>
              <text x="110" y="134" textAnchor="middle" fill="#7F1D1D" fontSize="12" fontWeight="700">
                {lang === 'id' ? 'Atom bergetar liar → acak!' : 'Atoms jiggle → domains scatter!'}
              </text>
            </g>

            <g transform="translate(280, 30)">
              <rect x="0" y="0" width="220" height="164" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
              <text x="110" y="64" textAnchor="middle" fontSize="48">🔨</text>
              <text x="110" y="108" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="900">
                2. {lang === 'id' ? 'Dipukul / Dijatuhkan' : 'Hammering / Drops'}
              </text>
              <text x="110" y="134" textAnchor="middle" fill="#78350F" fontSize="12" fontWeight="700">
                {lang === 'id' ? 'Benturan goyahkan domain!' : 'Hard shocks knock rows loose!'}
              </text>
            </g>

            <g transform="translate(524, 30)">
              <rect x="0" y="0" width="220" height="164" rx="16" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
              <text x="110" y="64" textAnchor="middle" fontSize="48">⚡</text>
              <text x="110" y="108" textAnchor="middle" fill="#5B21B6" fontSize="15" fontWeight="900">
                3. {lang === 'id' ? 'Arus Bolak-Balik (AC)' : 'Alternating Current'}
              </text>
              <text x="110" y="134" textAnchor="middle" fill="#4C1D95" fontSize="12" fontWeight="700">
                {lang === 'id' ? 'Arah kutub terus dibalik!' : 'Rapid flips scramble poles!'}
              </text>
            </g>
          </g>
        )}

        {/* BOTTOM MICROSCOPIC MAGNETIC DOMAINS X-RAY WINDOW (y=220..312) */}
        <rect x="34" y="218" width="712" height="94" rx="16" fill="#0F172A" stroke={aligned ? '#22C55E' : '#EF4444'} strokeWidth="3" />
        <text x="390" y="242" textAnchor="middle" fill={aligned ? '#86EFAC' : '#FCA5A5'} fontSize="13.5" fontWeight="900">
          {aligned
            ? lang === 'id'
              ? '🔬 X-RAY MAGNET ELEMENTER (DOMAIN): SEJAJAR RAPI → MAGNET KUAT!'
              : '🔬 MICROSCOPIC MAGNETIC DOMAINS: NEATLY ALIGNED → STRONG MAGNET!'
            : lang === 'id'
              ? '💥 X-RAY MAGNET ELEMENTER (DOMAIN): ACAK BERANTAKAN → SIFAT MAGNET HILANG!'
              : '💥 MICROSCOPIC MAGNETIC DOMAINS: SCRAMBLED CHAOS → MAGNETISM LOST!'}
        </text>
        {Array.from({ length: 10 }).map((_, idx) => {
          const cx = 86 + idx * 67;
          const cy = 278;
          const deg = aligned ? 0 : randomAngles[idx];
          return (
            <g key={idx} transform={`translate(${cx}, ${cy}) rotate(${deg})`}>
              <rect x="-24" y="-12" width="48" height="24" rx="12" fill={aligned ? '#1E3A5F' : '#3F1D2B'} stroke={aligned ? '#38BDF8' : '#F87171'} strokeWidth="2" />
              <line x1="-14" y1="0" x2="10" y2="0" stroke={aligned ? '#4ADE80' : '#FCA5A5'} strokeWidth="3.5" strokeLinecap="round" />
              <polygon points="16,0 7,-6 7,6" fill={aligned ? '#4ADE80' : '#FCA5A5'} />
            </g>
          );
        })}
      </svg>

      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 text-xs sm:text-sm font-semibold text-[#1F2933]">
        <span className="font-fun font-bold text-[#D95B24] mr-1.5">💡 {lang === 'id' ? 'Aturan Kunci:' : 'Key Rule:'}</span>
        <Bi inline lang={lang} text={NOTES[method]} />
      </div>
    </div>
  );
};

// =========================================================================
// 25. CHAPTER 8 — 3D CUTAWAY SCRAPYARD ELECTROMAGNET CRANE (ON/OFF SWITCH!)
// =========================================================================
const MagElectromagnet3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [powered, setPowered] = useState(true);
  type CranePin = 'power' | 'coil' | 'core' | 'sort';
  const [pin, setPin] = useState<CranePin>('coil');

  const PINS: Record<
    CranePin,
    { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }
  > = {
    power: {
      emoji: '⚡',
      title: { en: '1. Switchable DC Power Supply', id: '1. Sumber Listrik DC Bersakelar' },
      desc: {
        en: 'Closing the switch sends strong electric current into the crane coils (magnet ON!). Opening the switch cuts current so magnetism vanishes instantly (OFF!).',
        id: 'Menutup sakelar mengalirkan arus listrik kuat ke kumparan derek (magnet ON!). Membuka sakelar memutus arus sehingga sifat magnet langsung hilang (OFF!).',
      },
    },
    coil: {
      emoji: '🌀',
      title: { en: '2. Hundreds of Insulated Copper Coils', id: '2. Ratusan Lilitan Kawat Tembaga' },
      desc: {
        en: 'Copper conducts electricity smoothly with low resistance. The MORE tight copper turns wrapped around the core, the stronger the magnetic lifting field!',
        id: 'Tembaga menghantarkan listrik sangat lancar. Semakin BANYAK lilitan tembaga rapat mengelilingi inti, semakin kuat daya angkat magnetnya!',
      },
    },
    core: {
      emoji: '🔩',
      title: { en: '3. Soft-Iron Core (Inti Besi Lunak)', id: '3. Inti Besi Lunak (Amplifier Medan)' },
      desc: {
        en: 'Soft iron amplifies the coil’s magnetic field over 100× when powered ON — AND immediately loses its magnetism when switched OFF so cars drop cleanly!',
        id: 'Besi lunak memperkuat medan magnet lilitan hingga >100× saat ON — DAN langsung melepaskan kemagnetan saat OFF agar besi jatuh mulus!',
      },
    },
    sort: {
      emoji: '♻️',
      title: { en: '4. Smart Metal Sorting: Steel vs. Aluminum', id: '4. Pemilahan Cerdas: Baja vs. Aluminium' },
      desc: {
        en: 'Even at full crane power, only ferromagnetic STEEL jumps upward — leaving non-magnetic Aluminum soda cans and plastic bottles cleanly behind on the ground!',
        id: 'Meski derek menyala penuh, hanya BAJA feromagnetik yang terangkat — kaleng Aluminium dan botol plastik tetap tertinggal di bawah!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🏗️ <Bi inline lang={lang} text={{ en: '3D Cutaway Electromagnet Crane — Flip the Power Switch!', id: 'Potongan 3D Derek Elektromagnet — Tekan Sakelar Listrik!' }} />
        </span>
        <button
          type="button"
          onClick={() => setPowered((p) => !p)}
          className={`px-3.5 py-1.5 min-h-[38px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer transition ${
            powered ? 'bg-[#16A34A] text-white' : 'bg-[#DC2626] text-white'
          }`}
        >
          {powered
            ? lang === 'id' ? '⚡ Listrik ON (Menarik Baja!)' : '⚡ Power ON (Lifting Steel!)'
            : lang === 'id' ? '🔌 Listrik OFF (Lepas Baja!)' : '🔌 Power OFF (Dropped!)'}
        </button>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#DBEAFE] shadow-inner">
        <svg viewBox="0 0 820 364" className="w-full h-auto block select-none">
          <defs>
            <linearGradient id="craneSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="72%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
            <linearGradient id="craneIron" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="820" height="364" fill="url(#craneSky)" />
          {/* Scrapyard Ground Concrete Floor */}
          <rect x="0" y="294" width="820" height="70" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />

          {/* Yellow Industrial Crane Boom Arm */}
          <rect x="20" y="22" width="520" height="24" rx="6" fill="#F59E0B" stroke="#1F2933" strokeWidth="3" />
          <line x1="364" y1="46" x2="364" y2="96" stroke="#1F2933" strokeWidth="7" />

          {/* DC Power Generator Box on Left */}
          <g onClick={() => setPin('power')} className="cursor-pointer">
            <rect x="34" y="68" width="166" height="86" rx="14" fill="#1E293B" stroke={powered ? '#22C55E' : '#EF4444'} strokeWidth="3.5" />
            <text x="117" y="96" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="900">
              ⚡ {lang === 'id' ? 'SUMBER DC' : 'DC POWER'}
            </text>
            <rect x="58" y="108" width="118" height="30" rx="10" fill={powered ? '#16A34A' : '#DC2626'} />
            <text x="117" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
              {powered ? 'SWITCH: ON' : 'SWITCH: OFF'}
            </text>
          </g>

          {/* Power Cable From Generator -> Crane Electromagnet */}
          <path
            d="M200,112 C250,112 274,98 310,112"
            fill="none"
            stroke={powered ? '#F59E0B' : '#64748B'}
            strokeWidth="5.5"
            strokeDasharray={powered ? '10 6' : 'none'}
            className={powered ? 'animate-dash-flow' : undefined}
          />

          {/* 3D CUTAWAY ELECTROMAGNET DISC (Showing Copper Coils + Soft Iron Core!) */}
          <g>
            {/* Outer Steel Housing */}
            <rect x="262" y="94" width="204" height="72" rx="18" fill="#334155" stroke="#1F2933" strokeWidth="3.5" />
            {/* Cutaway Front Window Revealing Coils + Iron Core */}
            <rect x="276" y="104" width="176" height="52" rx="10" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2" />
            {/* Soft Iron Core Center */}
            <rect x="328" y="106" width="72" height="48" rx="6" fill="url(#craneIron)" stroke="#E2E8F0" strokeWidth="2" />
            <text x="364" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">
              {lang === 'id' ? 'INTI BESI' : 'IRON CORE'}
            </text>
            {/* Left & Right Copper Coil Windings */}
            {[286, 300, 314, 404, 418, 432].map((cx) => (
              <rect key={cx} x={cx} y="108" width="10" height="44" rx="4" fill={powered ? '#FB923C' : '#9A3412'} stroke="#431407" strokeWidth="1.5" />
            ))}
          </g>

          {/* Glowing Magnetic Field Arcs (ONLY Visible When Power ON!) */}
          {powered && (
            <g fill="none" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="8 6" className="animate-dash-flow">
              <path d="M294,166 Q364,218 434,166" />
              <path d="M324,166 Q364,200 404,166" />
            </g>
          )}

          {/* FERROMAGNETIC SCRAP STEEL CAR (Lifts Smoothly When ON, Drops When OFF!) */}
          <g style={{ transform: `translateY(${powered ? -72 : 0}px)`, transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }}>
            <rect x="280" y="246" width="168" height="48" rx="12" fill="#DC2626" stroke="#1F2933" strokeWidth="3" />
            <rect x="308" y="226" width="112" height="24" rx="8" fill="#EF4444" stroke="#1F2933" strokeWidth="2.5" />
            <circle cx="316" cy="294" r="14" fill="#1F2933" />
            <circle cx="412" cy="294" r="14" fill="#1F2933" />
            <text x="364" y="276" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
              🚗 {lang === 'id' ? 'MOBIL BAJA (2 TON)' : 'STEEL CAR (2 TONS)'}
            </text>
          </g>

          {/* NON-MAGNETIC ALUMINUM CAN & PLASTIC BOTTLE LEFT BEHIND ON GROUND */}
          <g onClick={() => setPin('sort')} className="cursor-pointer">
            <rect x="574" y="232" width="212" height="62" rx="14" fill="#FFFDF7" stroke="#64748B" strokeWidth="2.5" />
            <text x="680" y="260" textAnchor="middle" fill="#1F2933" fontSize="13.5" fontWeight="900">
              🥫 {lang === 'id' ? 'Kaleng Aluminium' : 'Aluminum Can'}
            </text>
            <text x="680" y="280" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="800">
              {lang === 'id' ? '✗ Non-Magnetik (Tetap Diam!)' : '✗ Non-Magnetic (Stays Put!)'}
            </text>
          </g>

          {/* 4 INTERACTIVE NUMBERED PINS */}
          {[
            { k: 'power' as CranePin, x: 117, y: 170, n: '1', c: '#D97706' },
            { k: 'coil' as CranePin, x: 294, y: 80, n: '2', c: '#EA580C' },
            { k: 'core' as CranePin, x: 432, y: 80, n: '3', c: '#0284C7' },
            { k: 'sort' as CranePin, x: 680, y: 214, n: '4', c: '#15803D' },
          ].map((p) => (
            <g key={p.k} onClick={() => setPin(p.k)} className="cursor-pointer">
              <circle cx={p.x} cy={p.y} r="19" fill="#FFFFFF" fillOpacity="0.45" />
              <circle cx={p.x} cy={p.y} r="13" fill={pin === p.k ? '#EE7B24' : p.c} stroke="#FFFFFF" strokeWidth="2.8" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">{p.n}</text>
            </g>
          ))}

          {/* Status Footer Bar */}
          <rect x="44" y="320" width="732" height="32" rx="16" fill="#0F172A" fillOpacity="0.92" />
          <text x="410" y="341" textAnchor="middle" fill={powered ? '#86EFAC' : '#FEF08A'} fontSize="13" fontWeight="800">
            {powered
              ? lang === 'id'
                ? '⚡ Listrik ON → Lilitan Tembaga + Inti Besi Lunak menjadi Elektromagnet Super Kuat → Baja Terangkat!'
                : '⚡ Power ON → Copper Coils + Soft-Iron Core become a Giant Electromagnet → Lifts Steel Cleanly!'
              : lang === 'id'
                ? '🔌 Listrik OFF → Arus Terputus → Medan Magnet Hilang Seketika → Baja Dilepas Aman ke Bak Daur Ulang!'
                : '🔌 Power OFF → Current Stops → Magnetism Vanishes Instantly → Steel Drops Safely Into Recycling Bin!'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['power', 'coil', 'core', 'sort'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 26. CHAPTER 9 — 3D CUTAWAY LUNGS, DIAPHRAGM & ALVEOLI GAS EXCHANGE
// =========================================================================
const BodyLungsCutaway3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [inhaling, setInhaling] = useState(true);
  type LungPin = 'trachea' | 'bronchi' | 'lungs' | 'alveoli' | 'diaphragm';
  const [pin, setPin] = useState<LungPin>('alveoli');

  const PINS: Record<
    LungPin,
    { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }
  > = {
    trachea: {
      emoji: '🌬️',
      title: { en: '1. Trachea (Windpipe / Tenggorokan)', id: '1. Trakea (Saluran Napas Bercincin)' },
      desc: {
        en: 'Sturdy tube reinforced by C-shaped cartilage rings so your airway NEVER collapses! Tiny moving cilia hairs sweep trapped dust upward away from your lungs.',
        id: 'Saluran napas yang diperkuat cincin tulang rawan agar tidak pernah kempis! Rambut halus silia menyapu debu keluar dari paru-paru.',
      },
    },
    bronchi: {
      emoji: '🌿',
      title: { en: '2. Bronchi & Bronchioles (Bronkus)', id: '2. Bronkus & Bronkiolus (Cabang Udara)' },
      desc: {
        en: 'The trachea splits into two main Bronchi (left & right) and branches like an upside-down tree into thousands of tiny Bronchioles leading straight to alveoli!',
        id: 'Trakea bercabang menjadi dua Bronkus (kanan & kiri) lalu meranting seperti pohon terbalik menjadi ribuan Bronkiolus menuju alveolus!',
      },
    },
    lungs: {
      emoji: '🫁',
      title: { en: '3. Elastic Spongy Lungs (Paru-Paru)', id: '3. Paru-Paru Elastis (Dilindungi Rusuk)' },
      desc: {
        en: 'Shielded by your ribcage! Right lung has 3 lobes and Left lung has 2 lobes — leaving cozy space right next to your beating heart!',
        id: 'Dilindungi tulang rusuk! Paru-paru kanan punya 3 lobus dan paru-paru kiri punya 2 lobus — menyisakan ruang nyaman untuk jantung!',
      },
    },
    alveoli: {
      emoji: '🫧',
      title: { en: '4. Microscopic Alveoli (Gas Exchange!)', id: '4. Alveolus (Pusat Pertukaran O₂ & CO₂!)' },
      desc: {
        en: '300 million paper-thin grape-like air sacs wrapped in red blood capillaries: fresh Oxygen (O₂) jumps INTO blood while waste Carbon Dioxide (CO₂) exits to be exhaled!',
        id: '300 juta kantung udara tipis berbentuk anggur yang diselimuti kapiler darah: Oksigen (O₂) masuk ke darah dan Karbon Dioksida (CO₂) keluar diembuskan!',
      },
    },
    diaphragm: {
      emoji: '💪',
      title: { en: '5. Diaphragm Muscle (Otot Diafragma)', id: '5. Otot Diafragma (Pompa Pernapasan)' },
      desc: {
        en: 'Dome-shaped sheet of muscle below your lungs: flattens DOWN when you INHALE (drawing air in), and arches UP when you EXHALE (pushing CO₂ out)!',
        id: 'Otot berbentuk kubah di bawah paru-paru: mendatar TURUN saat TARIK napas (menyedot udara), dan melengkung NAIK saat HEMBUS napas!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🫁 <Bi inline lang={lang} text={{ en: '3D Cutaway Lungs & Alveoli — Toggle Inhale vs. Exhale!', id: 'Potongan 3D Paru-Paru & Alveolus — Uji Tarik vs. Hembus Napas!' }} />
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setInhaling(true)}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              inhaling ? 'bg-[#0284C7] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#E0F2FE]'
            }`}
          >
            🌬️ {lang === 'id' ? 'Tarik Napas (Inhale)' : 'Inhale (O₂ In)'}
          </button>
          <button
            type="button"
            onClick={() => setInhaling(false)}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              !inhaling ? 'bg-[#EA580C] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF0DB]'
            }`}
          >
            💨 {lang === 'id' ? 'Hembus Napas (Exhale)' : 'Exhale (CO₂ Out)'}
          </button>
        </div>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#F0F9FF] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <defs>
            <linearGradient id="lungBg3d" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="55%" stopColor="#FFFDF7" />
              <stop offset="100%" stopColor="#FEF2F2" />
            </linearGradient>
            <radialGradient id="lungPink3d" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="60%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </radialGradient>
            <linearGradient id="lungCut3d" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="100%" stopColor="#FECDD3" />
            </linearGradient>
            <linearGradient id="capBloodGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="48%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1000" height="562" fill="url(#lungBg3d)" />

          {/* Top Title Pill */}
          <rect x="194" y="10" width="612" height="36" rx="18" fill="#FFFDF7" stroke="#0284C7" strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill="#0C4A6E" fontSize="15.5" fontWeight="900">
            {lang === 'id' ? '🫁 POTONGAN 3D PARU-PARU, DIAFRAGMA & ALVEOLUS' : '🫁 3D CUTAWAY LUNGS, DIAPHRAGM & ALVEOLI EXCHANGE'}
          </text>

          {/* LEFT/CENTER: 3D CUTAWAY CHEST & LUNGS (x=100..520) */}
          <g>
            {/* Subtle Ribcage Frame */}
            <rect x="108" y="64" width="424" height="424" rx="28" fill="#FFFFFF" fillOpacity="0.65" stroke="#BAE6FD" strokeWidth="2.5" />

            {/* Ringed Cartilage Trachea */}
            <rect x="304" y="76" width="32" height="106" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
            {[94, 112, 130, 148, 166].map((ry) => (
              <line key={ry} x1="306" y1={ry} x2="334" y2={ry} stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" />
            ))}
            {/* Airflow Arrow Inside Trachea */}
            <line
              x1="320"
              y1={inhaling ? 80 : 178}
              x2="320"
              y2={inhaling ? 174 : 84}
              stroke={inhaling ? '#0284C7' : '#EA580C'}
              strokeWidth="4.5"
              strokeDasharray="7 5"
              className="animate-dash-flow"
            />
            <polygon
              points={inhaling ? '320,180 312,166 328,166' : '320,78 312,92 328,92'}
              fill={inhaling ? '#0284C7' : '#EA580C'}
            />

            {/* Expanding/Contracting Lung Group */}
            <g
              style={{
                transformOrigin: '320px 280px',
                transform: `scale(${inhaling ? 1.05 : 0.94})`,
                transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Viewer-Left Lung (Whole 3D Sculpted Rose-Pink Lobe) */}
              <path
                d="M294,186 C236,174 166,226 154,304 C146,356 178,388 238,382 C278,378 296,364 298,322 Z"
                fill="url(#lungPink3d)"
                stroke="#9F1239"
                strokeWidth="3"
              />
              {/* Glossy Lobe Highlight */}
              <path d="M192,248 Q228,214 268,224" fill="none" stroke="#FFE4E6" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
              <path d="M174,316 Q216,304 282,314" fill="none" stroke="#BE123C" strokeWidth="2.5" opacity="0.45" />

              {/* Viewer-Right Lung (3D CUTAWAY Revealing Bronchial Tree + Alveoli Clusters!) */}
              <path
                d="M346,186 C404,174 474,226 486,304 C494,356 462,388 402,382 C362,378 344,364 342,322 Z"
                fill="url(#lungCut3d)"
                stroke="#BE123C"
                strokeWidth="3.5"
              />
              {/* Main Bronchi & Branching Bronchioles */}
              <path d="M320,178 L368,218 L412,248 M368,218 L428,216 M368,218 L398,298 M398,298 L442,322 M398,298 L374,344" fill="none" stroke="#0284C7" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M320,178 L272,218" fill="none" stroke="#0284C7" strokeWidth="7" strokeLinecap="round" />
              {/* Tiny Grape-Like Alveoli Clusters at Bronchiole Tips */}
              {[
                [434, 214], [444, 222], [420, 254], [430, 264], [448, 326], [456, 336], [374, 348], [386, 354],
              ].map(([ax, ay], i) => (
                <circle key={i} cx={ax} cy={ay} r="9" fill="#FDA4AF" stroke="#BE123C" strokeWidth="2" />
              ))}
            </g>

            {/* Red Muscular Dome DIAPHRAGM (Animates Flat Down vs Arched Up!) */}
            <path
              d={inhaling ? 'M146,422 Q320,432 494,422 L494,442 Q320,450 146,442 Z' : 'M146,434 Q320,378 494,434 L494,450 Q320,398 146,450 Z'}
              fill="#DC2626"
              stroke="#7F1D1D"
              strokeWidth="3"
            />
            <rect x="196" y="454" width="248" height="26" rx="13" fill={inhaling ? '#0284C7' : '#EA580C'} />
            <text x="320" y="471" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">
              {inhaling
                ? lang === 'id' ? '↓ Diafragma Mendatar → Udara Masuk!' : '↓ Diaphragm Flattens → Air Rushes In!'
                : lang === 'id' ? '↑ Diafragma Melengkung → CO₂ Keluar!' : '↑ Diaphragm Arches → CO₂ Pushes Out!'}
            </text>
          </g>

          {/* ZOOM CONNECTOR BEAM FROM CUTAWAY ALVEOLI -> RIGHT MICROSCOPE WINDOW */}
          <polygon points="452,326 588,128 588,434" fill="#38BDF8" fillOpacity="0.14" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="6 5" />

          {/* RIGHT SIDE: MAGNIFIED 3D ALVEOLUS GAS EXCHANGE WINDOW (x=586..968, y=64..488) */}
          <g>
            <rect x="586" y="64" width="382" height="424" rx="28" fill="#0F172A" stroke="#38BDF8" strokeWidth="3.5" />
            <rect x="614" y="80" width="326" height="32" rx="16" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.8" />
            <text x="777" y="101" textAnchor="middle" fill="#7DD3FC" fontSize="13.5" fontWeight="900">
              🔬 {lang === 'id' ? 'ZOOM MIKROSKOP: 1 ALVEOLUS' : 'MICROSCOPE ZOOM: 1 ALVEOLUS'}
            </text>

            {/* Bronchiole Neck Entering Alveolus Air Sac */}
            <rect x="752" y="120" width="50" height="58" rx="8" fill="#38BDF8" fillOpacity="0.28" stroke="#7DD3FC" strokeWidth="2.5" />
            {/* Thin-Walled Grape-Like Alveolus Air Sac */}
            <circle cx="777" cy="242" r="82" fill="#FFE4E6" fillOpacity="0.18" stroke="#FDA4AF" strokeWidth="5" />
            <text x="777" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="900">
              {lang === 'id' ? 'Kantung Udara' : 'Alveolus Air Sac'}
            </text>
            <text x="777" y="238" textAnchor="middle" fill="#7DD3FC" fontSize="12.5" fontWeight="800">
              {inhaling ? '↓ Fresh O₂ Enters!' : '↑ Waste CO₂ Exits!'}
            </text>

            {/* Wrapping Blood Capillary Below Alveolus (Blue O₂-Poor -> Red O₂-Rich!) */}
            <path
              d="M614,352 C666,352 706,334 777,334 C848,334 888,352 940,352"
              fill="none"
              stroke="url(#capBloodGrad)"
              strokeWidth="36"
              strokeLinecap="round"
            />
            <path
              d="M618,352 C668,352 708,334 777,334 C846,334 886,352 936,352"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeDasharray="10 8"
              opacity="0.7"
              className="animate-dash-flow"
            />

            {/* O₂ JUMPING DOWN INTO BLOOD (Right Arrow) */}
            <line x1="816" y1="264" x2="836" y2="328" stroke="#4ADE80" strokeWidth="5" strokeLinecap="round" />
            <polygon points="838,334 826,322 842,318" fill="#4ADE80" />
            <rect x="836" y="264" width="114" height="32" rx="12" fill="#14532D" stroke="#4ADE80" strokeWidth="2" />
            <text x="893" y="285" textAnchor="middle" fill="#BBF7D0" fontSize="12.5" fontWeight="900">
              O₂ → {lang === 'id' ? 'Darah!' : 'Blood!'}
            </text>

            {/* CO₂ JUMPING UP OUT OF BLOOD INTO ALVEOLUS (Left Arrow) */}
            <line x1="718" y1="330" x2="736" y2="268" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
            <polygon points="738,260 726,272 742,276" fill="#FACC15" />
            <rect x="604" y="264" width="118" height="32" rx="12" fill="#78350F" stroke="#FACC15" strokeWidth="2" />
            <text x="663" y="285" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="900">
              CO₂ ↑ {lang === 'id' ? 'Keluar!' : 'Exhale!'}
            </text>

            {/* Capillary Flow Labels */}
            <rect x="606" y="400" width="156" height="34" rx="12" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="1.8" />
            <text x="684" y="421" textAnchor="middle" fill="#DBEAFE" fontSize="11.5" fontWeight="900">
              🔵 {lang === 'id' ? 'Darah Kaya CO₂' : 'CO₂-Rich Blood'}
            </text>
            <rect x="792" y="400" width="156" height="34" rx="12" fill="#7F1D1D" stroke="#F87171" strokeWidth="1.8" />
            <text x="870" y="421" textAnchor="middle" fill="#FEE2E2" fontSize="11.5" fontWeight="900">
              🔴 {lang === 'id' ? 'Darah Kaya O₂!' : 'O₂-Rich Blood!'}
            </text>
            <text x="777" y="464" textAnchor="middle" fill="#CBD5E1" fontSize="11.5" fontWeight="700">
              {lang === 'id' ? 'Kapiler tipis 1 lapis sel menukar gas super cepat!' : '1-cell-thick capillary swaps O₂ & CO₂ in milliseconds!'}
            </text>
          </g>

          {/* 5 INTERACTIVE NUMBERED PINS */}
          {[
            { k: 'trachea' as LungPin, x: 368, y: 118, n: '1', c: '#0284C7' },
            { k: 'bronchi' as LungPin, x: 378, y: 214, n: '2', c: '#1D476E' },
            { k: 'lungs' as LungPin, x: 224, y: 278, n: '3', c: '#E11D48' },
            { k: 'alveoli' as LungPin, x: 777, y: 168, n: '4', c: '#15803D' },
            { k: 'diaphragm' as LungPin, x: 168, y: 428, n: '5', c: '#DC2626' },
          ].map((p) => (
            <g key={p.k} onClick={() => setPin(p.k)} className="cursor-pointer">
              <circle cx={p.x} cy={p.y} r="20" fill="#FFFFFF" fillOpacity="0.45" />
              <circle cx={p.x} cy={p.y} r="14" fill={pin === p.k ? '#EE7B24' : p.c} stroke="#FFFFFF" strokeWidth="3" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">{p.n}</text>
            </g>
          ))}

          {/* Bottom Summary Ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#1F2933" fillOpacity="0.93" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '🫁 Jalur Napas: Hidung → Trakea → Bronkus → Bronkiolus → Alveolus (O₂ Masuk Darah, CO₂ Keluar!)'
              : '🫁 Air Pathway: Nose → Trachea → Bronchi → Bronchioles → Alveoli (O₂ Enters Blood, CO₂ Exits!)'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['trachea', 'bronchi', 'lungs', 'alveoli', 'diaphragm'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 27. CHAPTER 9 — 3D CUTAWAY DIGESTIVE SYSTEM & SMALL INTESTINE VILLI ZOOM
// =========================================================================
const BodyDigestiveCutaway3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type DigPin = 'mouth' | 'esophagus' | 'stomach' | 'liver' | 'small' | 'large';
  const [pin, setPin] = useState<DigPin>('small');

  const PINS: Record<
    DigPin,
    { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }
  > = {
    mouth: {
      emoji: '🦷',
      title: { en: '1. Mouth (Mechanical + Saliva Amylase)', id: '1. Mulut (Gigi Mekanis + Enzim Ptialin)' },
      desc: {
        en: 'Teeth chop food mechanically while salivary glands release Amylase (Ptialin) enzyme that starts breaking starchy rice into sweet simple sugars!',
        id: 'Gigi mengunyah makanan secara mekanis sementara air liur mengeluarkan enzim Ptialin (Amilase) yang mulai mengubah pati jadi gula sederhana!',
      },
    },
    esophagus: {
      emoji: '🌊',
      title: { en: '2. Esophagus (Peristalsis Waves)', id: '2. Kerongkongan (Gerak Peristaltik)' },
      desc: {
        en: 'Muscular food pipe ~25 cm long using automatic smooth-muscle wave squeezes (Peristalsis) to push swallowed food cleanly down into your stomach!',
        id: 'Saluran otot ~25 cm yang mendorong makanan turun menuju lambung memakai gerakan meremas otomatis (Gerak Peristaltik)!',
      },
    },
    stomach: {
      emoji: '🧪',
      title: { en: '3. Stomach (Acid HCl + Pepsin Churner)', id: '3. Lambung (Asam HCl + Enzim Pepsin)' },
      desc: {
        en: 'J-shaped muscular sac producing strong Hydrochloric Acid (HCl) to kill swallowed germs plus Pepsin enzyme to break down proteins into nutrient soup!',
        id: 'Kantung otot berbentuk J yang menghasilkan Asam Klorida (HCl) pembunuh kuman serta enzim Pepsin pemecah protein menjadi bubur makanan!',
      },
    },
    liver: {
      emoji: '🟢',
      title: { en: '4. Liver, Gallbladder & Pancreas Helpers', id: '4. Hati, Empedu & Pankreas (Kelenjar Pembantu)' },
      desc: {
        en: 'The Liver produces green Bile (emulsifies fats into tiny droplets) and the Pancreas sends powerful enzymes into the Small Intestine to finish chemical digestion!',
        id: 'Hati menghasilkan cairan Empedu (memecah lemak) dan Pankreas mengirim enzim pencerna menuju Usus Halus agar makanan siap diserap!',
      },
    },
    small: {
      emoji: '🧬',
      title: { en: '5. Small Intestine (~6m) & Microscopic Villi', id: '5. Usus Halus (~6m) & Jonjot Vili Penyerap' },
      desc: {
        en: 'Star nutrient absorber! Millions of finger-like VILLI line its inner walls, absorbing >90% of glucose, amino acids, fats, and vitamins straight into your blood!',
        id: 'Bintang penyerap gizi! Jutaan jonjot VILI melapisi dinding dalamnya untuk menyerap >90% glukosa, asam amino, lemak, dan vitamin ke pembuluh darah!',
      },
    },
    large: {
      emoji: '💧',
      title: { en: '6. Large Intestine (Water Reabsorption)', id: '6. Usus Besar (Penyerapan Air & Sisa)' },
      desc: {
        en: 'Reabsorbs leftover water & minerals back into your body while helpful gut bacteria produce Vitamin K — leaving solid waste to exit cleanly via Anus!',
        id: 'Menyerap kembali sisa air & mineral sambil dibantu bakteri baik penghasil Vitamin K sebelum ampas padat dikeluarkan lewat Anus!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#9A3412]">
          🍎 <Bi inline lang={lang} text={{ en: '3D Cutaway Digestive System & Villi Zoom — Tap Pins 1–6!', id: 'Potongan 3D Sistem Pencernaan & Zoom Vili — Ketuk Pin 1–6!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#FFF0DB] text-[#9A3412] border border-[#EA580C]/40">
          Merdeka Kls 5 Bab 5 • Cambridge 5Bs
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#FFFDF7] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <defs>
            <linearGradient id="digBg3d" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF7ED" />
              <stop offset="55%" stopColor="#FFFDF7" />
              <stop offset="100%" stopColor="#FEF2F2" />
            </linearGradient>
            <linearGradient id="stomachAcid3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1000" height="562" fill="url(#digBg3d)" />

          {/* Top Title Pill */}
          <rect x="190" y="10" width="620" height="36" rx="18" fill="#FFFDF7" stroke="#EA580C" strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill="#9A3412" fontSize="15.5" fontWeight="900">
            {lang === 'id' ? '🍎 POTONGAN 3D SALURAN PENCERNAAN & VILI USUS HALUS' : '🍎 3D CUTAWAY DIGESTIVE TRACT & SMALL INTESTINE VILLI'}
          </text>

          {/* LEFT/CENTER: CLEAN ANATOMICAL TORSO + 6 DIGESTIVE ORGANS (x=96..536) */}
          <g>
            {/* Friendly Stylized Upper-Body Silhouette Frame */}
            <rect x="108" y="64" width="424" height="424" rx="28" fill="#FFFFFF" fillOpacity="0.72" stroke="#FED7AA" strokeWidth="2.5" />
            {/* Head + Neck + Torso Soft Contour */}
            <circle cx="320" cy="100" r="32" fill="#FFEDD5" stroke="#FB923C" strokeWidth="2" />
            <path d="M214,174 C214,146 254,136 320,136 C386,136 426,146 426,174 L426,466 C426,474 418,480 408,480 L232,480 C222,480 214,474 214,466 Z" fill="#FFEDD5" fillOpacity="0.58" stroke="#FB923C" strokeWidth="2" />

            {/* 1. Mouth */}
            <ellipse cx="320" cy="108" rx="20" ry="10" fill="#FB7185" stroke="#9F1239" strokeWidth="2" />
            {/* 2. Muscular Esophagus */}
            <rect x="311" y="116" width="18" height="92" rx="8" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="2.5" />
            <line x1="320" y1="122" x2="320" y2="202" stroke="#FACC15" strokeWidth="4.5" strokeDasharray="7 6" className="animate-dash-flow" />

            {/* 4. Liver (Top-Left Abdomen) + Green Gallbladder */}
            <path d="M236,214 C236,188 292,182 322,202 C314,228 282,248 242,250 C234,242 234,226 236,214 Z" fill="#991B1B" stroke="#450A0A" strokeWidth="2.5" />
            <ellipse cx="288" cy="242" rx="14" ry="8" fill="#16A34A" stroke="#14532D" strokeWidth="2" />

            {/* 3. J-Shaped 3D Cutaway Stomach with Golden HCl Acid Pool! */}
            <path
              d="M322,204 C354,196 404,218 400,262 C396,294 348,304 322,286 C306,274 310,236 322,204 Z"
              fill="#FB923C"
              stroke="#9A3412"
              strokeWidth="3"
            />
            {/* Cutaway Acid Pool Inside Stomach */}
            <path d="M328,256 Q358,246 390,258 C388,284 352,292 328,278 Z" fill="url(#stomachAcid3d)" opacity="0.92" />
            <circle cx="348" cy="268" r="3.5" fill="#FFFFFF" opacity="0.85" />
            <circle cx="366" cy="274" r="4.5" fill="#FFFFFF" opacity="0.85" />

            {/* 6. Large Intestine Frame (Outer Colon Loop) */}
            <path
              d="M250,428 L250,318 C250,302 264,296 280,296 L360,296 C378,296 390,304 390,320 L390,418 C390,432 374,438 354,438 L320,438 L320,468"
              fill="none"
              stroke="#C2410C"
              strokeWidth="26"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M250,428 L250,318 C250,302 264,296 280,296 L360,296 C378,296 390,304 390,320 L390,418 C390,432 374,438 354,438 L320,438 L320,468"
              fill="none"
              stroke="#FDBA74"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.4"
            />

            {/* 5. Coiled 6m Small Intestine Inside Colon */}
            <path
              d="M282,324 C320,318 358,324 358,338 C358,352 282,352 282,366 C282,380 358,380 358,394 C358,408 286,408 294,418"
              fill="none"
              stroke="#F472B6"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M282,324 C320,318 358,324 358,338 C358,352 282,352 282,366 C282,380 358,380 358,394 C358,408 286,408 294,418"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="4"
              strokeDasharray="8 7"
              className="animate-dash-flow"
            />
          </g>

          {/* ZOOM BEAM FROM SMALL INTESTINE -> RIGHT VILLI WINDOW */}
          <polygon points="366,368 586,144 586,442" fill="#F472B6" fillOpacity="0.14" stroke="#EC4899" strokeWidth="1.5" strokeDasharray="6 5" />

          {/* RIGHT SIDE: MAGNIFIED 3D VILLI NUTRIENT ABSORPTION WINDOW */}
          <g>
            <rect x="586" y="64" width="382" height="424" rx="28" fill="#1E1B4B" stroke="#F472B6" strokeWidth="3.5" />
            <rect x="608" y="80" width="338" height="32" rx="16" fill="#312E81" stroke="#F472B6" strokeWidth="1.8" />
            <text x="777" y="101" textAnchor="middle" fill="#FBCFE8" fontSize="13.5" fontWeight="900">
              🔬 {lang === 'id' ? 'ZOOM VILI USUS HALUS (SERAP SARI)' : 'ZOOM: SMALL INTESTINE VILLI'}
            </text>

            {/* Digested Nutrient Soup Above Villi */}
            <rect x="608" y="128" width="338" height="62" rx="14" fill="#FEF3C7" fillOpacity="0.14" stroke="#FACC15" strokeWidth="1.5" strokeDasharray="6 4" />
            <text x="777" y="152" textAnchor="middle" fill="#FEF08A" fontSize="11.8" fontWeight="900">
              ✨ {lang === 'id' ? 'Sari Makanan: Glukosa, Protein & Vitamin' : 'Nutrients: Glucose, Amino Acids & Vitamins'}
            </text>
            {[648, 706, 764, 824, 886].map((nx, idx) => (
              <circle key={idx} cx={nx} cy={174} r="6.5" fill={idx % 2 === 0 ? '#4ADE80' : '#FACC15'} />
            ))}

            {/* 3 Sculpted Finger-Like Villi Projections With Inner Red Capillaries! */}
            {[676, 777, 878].map((vx, i) => (
              <g key={i}>
                {/* Outer Villus Tissue Finger */}
                <path
                  d={`M${vx - 44},382 L${vx - 34},238 C${vx - 34},204 ${vx + 34},204 ${vx + 34},238 L${vx + 44},382 Z`}
                  fill="#F472B6"
                  stroke="#FBCFE8"
                  strokeWidth="3"
                />
                {/* Inner Scarlet Blood Capillary Loop */}
                <path
                  d={`M${vx - 14},386 L${vx - 12},248 C${vx - 12},228 ${vx + 12},228 ${vx + 12},248 L${vx + 14},386`}
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                {/* Nutrient Absorption Arrow Crossing Into Capillary */}
                <line x1={vx} y1="186" x2={vx} y2="232" stroke="#4ADE80" strokeWidth="4" strokeDasharray="5 4" className="animate-dash-flow" />
                <polygon points={`${vx},238 ${vx - 7},226 ${vx + 7},226`} fill="#4ADE80" />
              </g>
            ))}

            {/* Main Bloodstream Carrying Nutrients Out to Body Cells */}
            <rect x="608" y="382" width="338" height="48" rx="14" fill="#DC2626" stroke="#FCA5A5" strokeWidth="2.5" />
            <text x="777" y="405" textAnchor="middle" fill="#FFFFFF" fontSize="12.8" fontWeight="900">
              ❤️ {lang === 'id' ? 'Nutrisi Masuk Darah → Seluruh Tubuh!' : 'Nutrients Enter Blood → Whole Body!'}
            </text>
            <line x1="636" y1="420" x2="918" y2="420" stroke="#FEF08A" strokeWidth="3" strokeDasharray="10 8" opacity="0.85" className="animate-dash-flow" />
            <text x="777" y="458" textAnchor="middle" fill="#E0E7FF" fontSize="11.8" fontWeight="700">
              {lang === 'id' ? 'Jutaan jonjot vili memperluas permukaan serap hingga >90%!' : 'Millions of finger-like villi absorb >90% of food nutrients!'}
            </text>
          </g>

          {/* 6 INTERACTIVE NUMBERED PINS */}
          {[
            { k: 'mouth' as DigPin, x: 374, y: 104, n: '1', c: '#E11D48' },
            { k: 'esophagus' as DigPin, x: 368, y: 162, n: '2', c: '#D97706' },
            { k: 'stomach' as DigPin, x: 422, y: 248, n: '3', c: '#EA580C' },
            { k: 'liver' as DigPin, x: 222, y: 218, n: '4', c: '#15803D' },
            { k: 'small' as DigPin, x: 320, y: 366, n: '5', c: '#DB2777' },
            { k: 'large' as DigPin, x: 224, y: 382, n: '6', c: '#9A3412' },
          ].map((p) => (
            <g key={p.k} onClick={() => setPin(p.k)} className="cursor-pointer">
              <circle cx={p.x} cy={p.y} r="20" fill="#FFFFFF" fillOpacity="0.45" />
              <circle cx={p.x} cy={p.y} r="14" fill={pin === p.k ? '#EE7B24' : p.c} stroke="#FFFFFF" strokeWidth="3" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">{p.n}</text>
            </g>
          ))}

          {/* Bottom Summary Ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#1F2933" fillOpacity="0.93" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '🍎 Perjalanan Makanan: Mulut → Kerongkongan → Lambung (HCl) → Usus Halus (Vili Serap Sari!) → Usus Besar (Serap Air)'
              : '🍎 Food Journey: Mouth → Esophagus → Stomach (HCl) → Small Intestine (Villi Absorb Nutrients!) → Large Intestine'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['mouth', 'esophagus', 'stomach', 'liver', 'small', 'large'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 28. CHAPTER 9 — 3D CUTAWAY 4-CHAMBER HEART & DOUBLE CIRCULATION EXPLORER
// =========================================================================
const BodyHeartCutaway3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type HeartPin = 'ra' | 'rv' | 'la' | 'lv' | 'aorta' | 'valves';
  const [pin, setPin] = useState<HeartPin>('lv');

  const PINS: Record<
    HeartPin,
    { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }
  > = {
    ra: {
      emoji: '🔵',
      title: { en: '1. Right Atrium (Serambi Kanan)', id: '1. Serambi Kanan (Right Atrium)' },
      desc: {
        en: 'Upper-right receiving chamber! Collects returning oxygen-poor blood from your entire body via the Vena Cava and passes it down to the Right Ventricle.',
        id: 'Ruang penerima kanan atas! Menerima darah miskin oksigen dari seluruh tubuh lewat Vena Kava lalu meneruskannya ke Bilik Kanan.',
      },
    },
    rv: {
      emoji: '🫁',
      title: { en: '2. Right Ventricle → Lungs (Small Loop)', id: '2. Bilik Kanan → Paru-Paru (Peredaran Kecil)' },
      desc: {
        en: 'Pumps oxygen-poor blood UP through the Pulmonary Artery straight to your LUNGS to drop off CO₂ and pick up fresh Oxygen!',
        id: 'Memompa darah miskin oksigen lewat Arteri Pulmonalis menuju PARU-PARU untuk membuang CO₂ dan mengambil Oksigen segar!',
      },
    },
    la: {
      emoji: '🔴',
      title: { en: '3. Left Atrium ← From Lungs', id: '3. Serambi Kiri ← Dari Paru-Paru' },
      desc: {
        en: 'Receives bright oxygen-RICH blood returning from the lungs via Pulmonary Veins and guides it down into the mighty Left Ventricle!',
        id: 'Menerima darah segar KAYA OKSIGEN dari paru-paru lewat Vena Pulmonalis lalu mengalirkan ke Bilik Kiri!',
      },
    },
    lv: {
      emoji: '💪',
      title: { en: '4. Left Ventricle (Thickest Muscle Wall!)', id: '4. Bilik Kiri (Dinding Otot Paling Tebal!)' },
      desc: {
        en: 'Powerhouse of the heart! Has the thickest muscular wall because it pumps oxygen-rich blood through the Aorta all the way from your brain to your toes!',
        id: 'Ruang pemompa terkuat! Berdinding otot paling tebal karena memompa darah kaya oksigen lewat Aorta dari otak hingga ujung kaki!',
      },
    },
    aorta: {
      emoji: '🚀',
      title: { en: '5. Aorta Artery → Entire Body (Large Loop)', id: '5. Arteri Aorta → Seluruh Tubuh (Peredaran Besar)' },
      desc: {
        en: 'Largest high-pressure artery in your body! Arches gracefully over the heart, branching out to deliver Oxygen and digested nutrients to every organ and muscle!',
        id: 'Pembuluh nadi terbesar di tubuh! Melengkung di atas jantung dan bercabang mengantar Oksigen serta sari makanan ke seluruh organ dan otot!',
      },
    },
    valves: {
      emoji: '🚪',
      title: { en: '6. One-Way Heart Valves (“LUB-DUB!”)', id: '6. Katup Jantung Satu Arah (Bunyi “LUB-DUB!”)' },
      desc: {
        en: 'Four delicate one-way trapdoors keep blood flowing strictly forward — never backward! Their rhythmic snap shut creates the “LUB-DUB” sound doctors hear with a stethoscope!',
        id: 'Empat katup satu arah menjaga darah tak pernah berbalik! Suara katup menutup bergantian menciptakan detak “LUB-DUB” di stetoskop dokter!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#991B1B]">
          🫀 <Bi inline lang={lang} text={{ en: '3D Cutaway 4-Chamber Heart & Double Loop — Tap Pins 1–6!', id: 'Potongan 3D Jantung 4 Ruang & Peredaran Ganda — Ketuk Pin 1–6!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#991B1B] border border-[#C53030]/40">
          Cambridge 6Bs.01 • Merdeka Kls 5–6
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#0F172A] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <defs>
            <radialGradient id="heartBg" cx="50%" cy="48%" r="65%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#090F1D" />
            </radialGradient>
            <linearGradient id="heartWall" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="55%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1000" height="562" fill="url(#heartBg)" />

          {/* Top Title Pill */}
          <rect x="180" y="10" width="640" height="36" rx="18" fill="#FFFDF7" stroke="#EF4444" strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill="#991B1B" fontSize="15.5" fontWeight="900">
            {lang === 'id' ? '🫀 POTONGAN 3D JANTUNG 4 RUANG & PEREDARAN DARAH GANDA' : '🫀 3D CUTAWAY 4-CHAMBER HEART & DOUBLE CIRCULATION'}
          </text>

          {/* LEFT DESTINATION BOX: LUNGS (PULMONARY LOOP) */}
          <g>
            <rect x="34" y="168" width="212" height="122" rx="22" fill="#1E3A5F" stroke="#38BDF8" strokeWidth="3" />
            <text x="140" y="206" textAnchor="middle" fontSize="34">🫁</text>
            <text x="140" y="238" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
              {lang === 'id' ? 'PARU-PARU (Lungs)' : 'LUNGS (Pulmonary)'}
            </text>
            <text x="140" y="262" textAnchor="middle" fill="#7DD3FC" fontSize="12" fontWeight="800">
              {lang === 'id' ? 'Buang CO₂ → Ambil O₂!' : 'Drop CO₂ → Load O₂!'}
            </text>
          </g>

          {/* RIGHT DESTINATION BOX: WHOLE BODY CELLS (SYSTEMIC LOOP) */}
          <g>
            <rect x="754" y="168" width="212" height="122" rx="22" fill="#3B1D2A" stroke="#F87171" strokeWidth="3" />
            <text x="860" y="206" textAnchor="middle" fontSize="34">🏃</text>
            <text x="860" y="238" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
              {lang === 'id' ? 'SELURUH TUBUH' : 'ENTIRE BODY'}
            </text>
            <text x="860" y="262" textAnchor="middle" fill="#FCA5A5" fontSize="12" fontWeight="800">
              {lang === 'id' ? 'Antar O₂ & Nutrisi!' : 'Deliver O₂ & Fuel!'}
            </text>
          </g>

          {/* DOUBLE-LOOP CIRCULATION HIGHWAYS */}
          {/* 1. Pulmonary Artery (Blue: Right Ventricle -> Lungs) */}
          <path d="M446,204 C446,102 254,94 140,164" fill="none" stroke="#3B82F6" strokeWidth="14" strokeLinecap="round" />
          <path d="M446,204 C446,102 254,94 140,164" fill="none" stroke="#BAE6FD" strokeWidth="4" strokeDasharray="10 8" className="animate-dash-flow" />

          {/* 2. Pulmonary Vein (Red: Lungs -> Left Atrium) */}
          <path d="M140,294 C140,428 296,470 554,470 C650,470 676,348 614,244" fill="none" stroke="#EF4444" strokeWidth="12" strokeLinecap="round" opacity="0.88" />
          <path d="M140,294 C140,428 296,470 554,470 C650,470 676,348 614,244" fill="none" stroke="#FEF08A" strokeWidth="3.5" strokeDasharray="10 8" className="animate-dash-flow" />

          {/* 3. Aorta (Bold Scarlet: Left Ventricle -> Whole Body) */}
          <path d="M542,208 C542,96 742,90 860,164" fill="none" stroke="#DC2626" strokeWidth="16" strokeLinecap="round" />
          <path d="M542,208 C542,96 742,90 860,164" fill="none" stroke="#FEF08A" strokeWidth="4.5" strokeDasharray="10 8" className="animate-dash-flow" />

          {/* 4. Vena Cava (Blue: Whole Body -> Right Atrium) */}
          <path d="M860,294 C860,442 700,486 432,486 C332,486 306,336 382,238" fill="none" stroke="#2563EB" strokeWidth="12" strokeLinecap="round" opacity="0.88" />
          <path d="M860,294 C860,442 700,486 432,486 C332,486 306,336 382,238" fill="none" stroke="#BAE6FD" strokeWidth="3.5" strokeDasharray="10 8" className="animate-dash-flow" />

          {/* ========================================================== */}
          {/* CENTRAL SCULPTED 3D CUTAWAY 4-CHAMBER HUMAN HEART */}
          {/* ========================================================== */}
          <g>
            {/* Outer Muscular Heart Silhouette (Thicker Left Ventricle Wall!) */}
            <path
              d="M500,174 C434,154 358,196 364,284 C370,362 436,426 502,442 C572,426 640,362 638,278 C636,192 566,154 500,174 Z"
              fill="url(#heartWall)"
              stroke="#FCA5A5"
              strokeWidth="4"
            />

            {/* RIGHT ATRIUM (Viewer Left-Top — Blue O₂-Poor) */}
            <rect x="382" y="198" width="104" height="74" rx="22" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="2.8" />
            <text x="434" y="230" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
              {lang === 'id' ? 'Serambi' : 'Right'}
            </text>
            <text x="434" y="248" textAnchor="middle" fill="#DBEAFE" fontSize="12.5" fontWeight="900">
              {lang === 'id' ? 'Kanan' : 'Atrium'}
            </text>

            {/* RIGHT VENTRICLE (Viewer Left-Bottom — Blue O₂-Poor) */}
            <path d="M388,292 L486,292 L486,408 C432,398 394,354 388,292 Z" fill="#1E40AF" stroke="#93C5FD" strokeWidth="2.8" />
            <text x="442" y="336" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
              {lang === 'id' ? 'Bilik' : 'Right'}
            </text>
            <text x="442" y="354" textAnchor="middle" fill="#DBEAFE" fontSize="12.5" fontWeight="900">
              {lang === 'id' ? 'Kanan' : 'Ventricle'}
            </text>

            {/* LEFT ATRIUM (Viewer Right-Top — Crimson O₂-Rich) */}
            <rect x="514" y="198" width="104" height="74" rx="22" fill="#DC2626" stroke="#FCA5A5" strokeWidth="2.8" />
            <text x="566" y="230" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
              {lang === 'id' ? 'Serambi' : 'Left'}
            </text>
            <text x="566" y="248" textAnchor="middle" fill="#FEE2E2" fontSize="12.5" fontWeight="900">
              {lang === 'id' ? 'Kiri' : 'Atrium'}
            </text>

            {/* LEFT VENTRICLE (Viewer Right-Bottom — Crimson O₂-Rich + Extra Thick Wall!) */}
            <path d="M514,292 L610,292 C604,354 566,398 514,408 Z" fill="#991B1B" stroke="#FCA5A5" strokeWidth="4.5" />
            <text x="558" y="336" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
              {lang === 'id' ? 'Bilik' : 'Left'}
            </text>
            <text x="558" y="354" textAnchor="middle" fill="#FEE2E2" fontSize="12.5" fontWeight="900">
              {lang === 'id' ? 'Kiri' : 'Ventricle'}
            </text>

            {/* Central Muscular SEPTUM Wall */}
            <rect x="491" y="204" width="18" height="214" rx="9" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="2" />

            {/* Glowing Golden ONE-WAY VALVES Between Atria & Ventricles */}
            <line x1="412" y1="282" x2="462" y2="282" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
            <line x1="538" y1="282" x2="588" y2="282" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
          </g>

          {/* Clean Color Key Tags Top-Left & Top-Right */}
          <rect x="40" y="64" width="234" height="32" rx="16" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="2" />
          <text x="157" y="85" textAnchor="middle" fill="#DBEAFE" fontSize="12.5" fontWeight="900">
            🔵 {lang === 'id' ? 'Darah Miskin O₂ (Kaya CO₂)' : 'O₂-Poor Blood (Blue Code)'}
          </text>
          <rect x="726" y="64" width="234" height="32" rx="16" fill="#7F1D1D" stroke="#F87171" strokeWidth="2" />
          <text x="843" y="85" textAnchor="middle" fill="#FEE2E2" fontSize="12.5" fontWeight="900">
            🔴 {lang === 'id' ? 'Darah Kaya O₂ (Segar!)' : 'O₂-Rich Blood (Red Code)'}
          </text>

          {/* 6 INTERACTIVE NUMBERED PINS */}
          {[
            { k: 'ra' as HeartPin, x: 374, y: 212, n: '1', c: '#2563EB' },
            { k: 'rv' as HeartPin, x: 382, y: 368, n: '2', c: '#0284C7' },
            { k: 'la' as HeartPin, x: 626, y: 212, n: '3', c: '#DC2626' },
            { k: 'lv' as HeartPin, x: 618, y: 368, n: '4', c: '#991B1B' },
            { k: 'aorta' as HeartPin, x: 654, y: 112, n: '5', c: '#EA580C' },
            { k: 'valves' as HeartPin, x: 500, y: 282, n: '6', c: '#D97706' },
          ].map((p) => (
            <g key={p.k} onClick={() => setPin(p.k)} className="cursor-pointer">
              <circle cx={p.x} cy={p.y} r="20" fill="#FFFFFF" fillOpacity="0.4" />
              <circle cx={p.x} cy={p.y} r="14" fill={pin === p.k ? '#EE7B24' : p.c} stroke="#FFFFFF" strokeWidth="3" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">{p.n}</text>
            </g>
          ))}

          {/* Bottom Summary Ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#0F172A" fillOpacity="0.95" stroke="#F87171" strokeWidth="1.8" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.2" fontWeight="800">
            {lang === 'id'
              ? '🫀 Peredaran Ganda: Kecil (Bilik Kanan → Paru-Paru → Serambi Kiri) • Besar (Bilik Kiri → Aorta → Tubuh → Serambi Kanan)'
              : '🫀 Double Loop: Pulmonary (Right Ventricle → Lungs → Left Atrium) • Systemic (Left Ventricle → Aorta → Body → Right Atrium)'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['ra', 'rv', 'la', 'lv', 'aorta', 'valves'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 29. CHAPTER 10 — 3D CUTAWAY ELECTRICAL POWER CABLE & ELECTRON HIGHWAY
// =========================================================================
const ElecCableCutaway3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type CablePin = 'pvc' | 'rubber' | 'copper' | 'electrons';
  const [pin, setPin] = useState<CablePin>('copper');

  const PINS: Record<
    CablePin,
    { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }
  > = {
    pvc: {
      emoji: '🛡️',
      title: { en: '1. Outer PVC Plastic Jacket (Insulator)', id: '1. Selubung Luar Plastik PVC (Isolator)' },
      desc: {
        en: 'Flexible outer PVC plastic armor blocks 220V electricity from escaping to your fingers and protects the cable from scratches and splashes!',
        id: 'Lapisan luar plastik PVC lentur menahan arus 220V agar tidak menyengat tanganmu sekaligus melindungi kabel dari gesekan dan air!',
      },
    },
    rubber: {
      emoji: '🧤',
      title: { en: '2. Inner Color-Coded Sleeves (Insulator)', id: '2. Selubung Karet Warna (Isolator Dalam)' },
      desc: {
        en: 'Separate red & blue rubber coats keep the incoming and returning copper wires safely apart so they never touch and cause a dangerous short circuit!',
        id: 'Lapisan karet merah & biru memisahkan kawat tembaga masuk dan kembali agar tidak pernah bersentuhan (mencegah korsleting berbahaya)!',
      },
    },
    copper: {
      emoji: '🪙',
      title: { en: '3. Twisted Copper Strands (Conductor)', id: '3. Serabut Kawat Tembaga (Konduktor)' },
      desc: {
        en: 'Copper metal is packed with free-moving electrons — letting electric current zip smoothly with very low resistance to power your devices!',
        id: 'Logam tembaga kaya elektron bebas — mengalirkan arus listrik sangat lancar dengan hambatan rendah untuk menyalakan alat rumah tangga!',
      },
    },
    electrons: {
      emoji: '⚡',
      title: { en: '4. Microscopic Secret: Free vs. Locked Electrons', id: '4. Rahasia Mikroskopis: Elektron Bebas vs. Terkunci' },
      desc: {
        en: 'Inside Conductors (Copper, Steel, Graphite), outer electrons hop freely from atom to atom! Inside Insulators (PVC, Rubber, Wood), electrons stay locked tight!',
        id: 'Di dalam Konduktor (Tembaga, Baja, Grafit), elektron melompat bebas antaratom! Di dalam Isolator (Plastik, Karet, Kayu), elektron terkunci rapat!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🔌 <Bi inline lang={lang} text={{ en: '3D Cutaway Power Cable & Atomic Electron Flow — Tap Pins 1–4!', id: 'Potongan 3D Kabel Listrik & Aliran Elektron — Ketuk Pin 1–4!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#FFF3CC] text-[#8E5300] border border-[#D98B1E]/50">
          Cambridge 4Pe.04 • Cable Safety
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#0F172A] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <defs>
            <linearGradient id="pvcOuter3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#64748B" />
              <stop offset="30%" stopColor="#334155" />
              <stop offset="75%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="redInsul3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F87171" />
              <stop offset="50%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
            <linearGradient id="blueInsul3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
            <linearGradient id="copperStrand3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FED7AA" />
              <stop offset="45%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#9A3412" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1000" height="562" fill="#0F172A" />

          {/* Top Title Pill */}
          <rect x="184" y="10" width="632" height="36" rx="18" fill="#FFFDF7" stroke="#F59E0B" strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill="#9A3412" fontSize="15.5" fontWeight="900">
            {lang === 'id' ? '🔌 POTONGAN 3D KABEL LISTRIK: KONDUKTOR VS. ISOLATOR' : '🔌 3D CUTAWAY POWER CABLE: CONDUCTOR VS. INSULATOR'}
          </text>

          {/* UPPER STAGE: STEPPED 3D CYLINDRICAL POWER CABLE CUTAWAY (y=68..276) */}
          <rect x="38" y="64" width="924" height="218" rx="24" fill="#1E293B" stroke="#334155" strokeWidth="2.5" />

          {/* Layer 1: Outer Flexible PVC Jacket (Left) */}
          <rect x="64" y="112" width="308" height="122" rx="20" fill="url(#pvcOuter3d)" stroke="#94A3B8" strokeWidth="3" />
          <ellipse cx="372" cy="173" rx="18" ry="61" fill="#475569" stroke="#CBD5E1" strokeWidth="2.5" />
          <text x="210" y="168" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
            🛡️ {lang === 'id' ? 'JAKET PLASTIK PVC' : 'PVC PLASTIC JACKET'}
          </text>
          <text x="210" y="192" textAnchor="middle" fill="#94A3B8" fontSize="12.5" fontWeight="800">
            {lang === 'id' ? '(Isolator Pelindung Luar)' : '(Outer Safety Insulator)'}
          </text>

          {/* Layer 2: Inner Color-Coded Rubber Sleeves (Center) */}
          <rect x="372" y="124" width="234" height="44" rx="12" fill="url(#redInsul3d)" stroke="#FCA5A5" strokeWidth="2.2" />
          <rect x="372" y="178" width="234" height="44" rx="12" fill="url(#blueInsul3d)" stroke="#93C5FD" strokeWidth="2.2" />
          <text x="488" y="151" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
            {lang === 'id' ? 'Karet Isolator (+)' : 'Rubber Sleeve (Live)'}
          </text>
          <text x="488" y="205" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
            {lang === 'id' ? 'Karet Isolator (−)' : 'Rubber Sleeve (Return)'}
          </text>

          {/* Layer 3: Exposed Twisted Copper Conductor Core (Right) */}
          <rect x="606" y="132" width="318" height="28" rx="10" fill="url(#copperStrand3d)" stroke="#FDBA74" strokeWidth="2" />
          <rect x="606" y="186" width="318" height="28" rx="10" fill="url(#copperStrand3d)" stroke="#FDBA74" strokeWidth="2" />
          {/* Flowing Golden Electrons Along Copper Strands */}
          <line x1="620" y1="146" x2="910" y2="146" stroke="#FEF08A" strokeWidth="5" strokeDasharray="10 12" className="animate-dash-flow" />
          <line x1="910" y1="200" x2="620" y2="200" stroke="#FEF08A" strokeWidth="5" strokeDasharray="10 12" className="animate-dash-flow" />
          <rect x="640" y="84" width="268" height="32" rx="16" fill="#7C2D12" stroke="#FB923C" strokeWidth="2" />
          <text x="774" y="105" textAnchor="middle" fill="#FED7AA" fontSize="13" fontWeight="900">
            ⚡ {lang === 'id' ? 'Inti Tembaga = Konduktor!' : 'Copper Core = Conductor!'}
          </text>

          {/* LOWER STAGE: ATOMIC ZOOM COMPARISON (CONDUCTOR VS INSULATOR, y=300..492) */}
          {/* LEFT: CONDUCTOR ATOMIC ZOOM */}
          <rect x="38" y="300" width="444" height="192" rx="22" fill="#14532D" fillOpacity="0.48" stroke="#4ADE80" strokeWidth="2.8" />
          <text x="260" y="330" textAnchor="middle" fill="#86EFAC" fontSize="14.5" fontWeight="900">
            ⚡ {lang === 'id' ? 'KONDUKTOR (Tembaga / Grafit): Elektron Bebas!' : 'CONDUCTOR (Copper / Graphite): Free Electrons!'}
          </text>
          {[104, 182, 260, 338, 416].map((ax, i) => (
            <g key={i}>
              <circle cx={ax} cy="396" r="24" fill="#EA580C" stroke="#FED7AA" strokeWidth="2.5" />
              <text x={ax} y="402" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">+</text>
            </g>
          ))}
          <line x1="76" y1="364" x2="444" y2="364" stroke="#FDE047" strokeWidth="5" strokeDasharray="12 10" className="animate-dash-flow" />
          <line x1="76" y1="432" x2="444" y2="432" stroke="#FDE047" strokeWidth="5" strokeDasharray="12 10" className="animate-dash-flow" />
          <text x="260" y="472" textAnchor="middle" fill="#DCFCE7" fontSize="12.5" fontWeight="800">
            {lang === 'id' ? 'Elektron (e⁻) meluncur bebas → Arus listrik mengalir lancar!' : 'Free electrons (e⁻) zip atom-to-atom → Current flows smoothly!'}
          </text>

          {/* RIGHT: INSULATOR ATOMIC ZOOM */}
          <rect x="518" y="300" width="444" height="192" rx="22" fill="#7F1D1D" fillOpacity="0.48" stroke="#F87171" strokeWidth="2.8" />
          <text x="740" y="330" textAnchor="middle" fill="#FCA5A5" fontSize="14.5" fontWeight="900">
            🛡️ {lang === 'id' ? 'ISOLATOR (Plastik / Karet): Elektron Terkunci!' : 'INSULATOR (PVC / Rubber): Electrons Locked!'}
          </text>
          {[584, 662, 740, 818, 896].map((ax, i) => (
            <g key={i}>
              <circle cx={ax} cy="396" r="24" fill="#475569" stroke="#F87171" strokeWidth="2.5" />
              <circle cx={ax + 14} cy="382" r="7" fill="#FCA5A5" />
              <text x={ax} y="402" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">🔒</text>
            </g>
          ))}
          <text x="740" y="472" textAnchor="middle" fill="#FEE2E2" fontSize="12.5" fontWeight="800">
            {lang === 'id' ? 'Elektron terikat kuat → Arus terhenti → Tangan aman!' : 'Electrons held tight → Blocks electric shock → Safe to touch!'}
          </text>

          {/* 4 INTERACTIVE NUMBERED PINS */}
          {[
            { k: 'pvc' as CablePin, x: 210, y: 244, n: '1', c: '#475569' },
            { k: 'rubber' as CablePin, x: 488, y: 244, n: '2', c: '#2563EB' },
            { k: 'copper' as CablePin, x: 774, y: 244, n: '3', c: '#EA580C' },
            { k: 'electrons' as CablePin, x: 500, y: 396, n: '4', c: '#16A34A' },
          ].map((p) => (
            <g key={p.k} onClick={() => setPin(p.k)} className="cursor-pointer">
              <circle cx={p.x} cy={p.y} r="20" fill="#FFFFFF" fillOpacity="0.4" />
              <circle cx={p.x} cy={p.y} r="14" fill={pin === p.k ? '#EE7B24' : p.c} stroke="#FFFFFF" strokeWidth="3" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">{p.n}</text>
            </g>
          ))}

          {/* Bottom Summary Ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '⚡ Desain Kabel Aman: Inti Tembaga di Dalam (Konduktor) + Jaket Plastik/Karet di Luar (Isolator Pelindung)!'
              : '⚡ Safe Cable Design: Copper Strands Inside (Conductor) + Flexible PVC/Rubber Outside (Safety Insulator)!'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['pvc', 'rubber', 'copper', 'electrons'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 30. CHAPTER 10 — INTERACTIVE CAMBRIDGE 6Pe.01 CIRCUIT SYMBOL TRANSLATOR
// =========================================================================
const ElecSymbols3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type SymKey = 'cell' | 'battery' | 'lamp' | 'switch' | 'buzzer' | 'motor';
  const [sym, setSym] = useState<SymKey>('cell');

  const INFO: Record<
    SymKey,
    { label: { en: string; id: string }; rule: { en: string; id: string } }
  > = {
    cell: {
      label: { en: '1. Single Cell (1.5V)', id: '1. Satu Sel (1,5V)' },
      rule: {
        en: 'LONG thin line = Positive (+); SHORT thick line = Negative (−)! Never reverse them!',
        id: 'Garis PANJANG tipis = Positif (+); Garis PENDEK tebal = Negatif (−)! Jangan tertukar!',
      },
    },
    battery: {
      label: { en: '2. Battery (2+ Cells)', id: '2. Baterai (2+ Sel)' },
      rule: {
        en: 'Two or more cells joined + to − in series (dashed bridge between outer long & short bars) → higher voltage!',
        id: 'Dua atau lebih sel terhubung + ke − secara seri → menggandakan dorongan tegangan (3,0V+)!',
      },
    },
    lamp: {
      label: { en: '3. Lamp / Bulb', id: '3. Lampu / Bohlam' },
      rule: {
        en: 'Clean circle with an “X” inside — turns electrical energy into bright light energy!',
        id: 'Lingkaran rapi berisi tanda silang “X” — mengubah energi listrik menjadi energi cahaya!',
      },
    },
    switch: {
      label: { en: '4. Open / Closed Switch', id: '4. Sakelar Buka / Tutup' },
      rule: {
        en: 'Two contact dots with a hinged bar: angled UP = Open (OFF), flat closed = Closed (ON)!',
        id: 'Dua titik kontak dengan tuas: terangkat = Terbuka (MATI), menempel rata = Tertutup (NYALA)!',
      },
    },
    buzzer: {
      label: { en: '5. Electric Buzzer', id: '5. Bel Listrik (Buzzer)' },
      rule: {
        en: 'Half-circle sound cup on two wire legs — converts electrical energy into loud sound vibrations!',
        id: 'Setengah lingkaran berkaki dua — mengubah energi listrik menjadi gelombang bunyi bel!',
      },
    },
    motor: {
      label: { en: '6. Electric Motor', id: '6. Motor Listrik' },
      rule: {
        en: 'Clean circle with a bold “M” inside — spins fans, blenders, and toy cars using electromagnetism!',
        id: 'Lingkaran rapi berisi huruf “M” — memutar baling-baling kipas, blender, dan mobil mainan!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          📐 <Bi inline lang={lang} text={{ en: 'Cambridge 6Pe.01 Symbol Translator — Tap Any Component!', id: 'Penerjemah Simbol Rangkaian Cambridge 6Pe.01 — Ketuk Komponen!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
          Cambridge 6Pe.01 Global Standard
        </span>
      </div>

      {/* 6 Component Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
        {(['cell', 'battery', 'lamp', 'switch', 'buzzer', 'motor'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setSym(k)}
            className={`px-2 py-2 min-h-[38px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              sym === k ? 'bg-[#224E7A] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#E3F1FA]'
            }`}
          >
            {lang === 'id' ? INFO[k].label.id : INFO[k].label.en}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 820 278" className="w-full h-auto rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7] select-none">
        {/* LEFT PANEL: REAL-WORLD 3D COMPONENT */}
        <rect x="20" y="18" width="358" height="200" rx="18" fill="#FAF5E8" stroke="#D97706" strokeWidth="2.5" />
        <text x="199" y="46" textAnchor="middle" fill="#9A3412" fontSize="13.5" fontWeight="900">
          🔧 {lang === 'id' ? 'KOMPONEN NYATA (3D)' : 'REAL-WORLD COMPONENT'}
        </text>

        {/* RIGHT PANEL: CAMBRIDGE STANDARD CIRCUIT SYMBOL */}
        <rect x="442" y="18" width="358" height="200" rx="18" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
        <text x="621" y="46" textAnchor="middle" fill="#7DD3FC" fontSize="13.5" fontWeight="900">
          📐 {lang === 'id' ? 'SIMBOL STANDAR CAMBRIDGE' : 'STANDARD CAMBRIDGE SYMBOL'}
        </text>

        {/* Center Equals/Arrow Bridge */}
        <circle cx="410" cy="118" r="22" fill="#EE7B24" stroke="#1F2933" strokeWidth="2.5" />
        <text x="410" y="125" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">→</text>

        {/* CELL */}
        {sym === 'cell' && (
          <g>
            {/* Real AA Cell */}
            <rect x="114" y="92" width="166" height="62" rx="10" fill="#F59E0B" stroke="#1F2933" strokeWidth="3" />
            <rect x="114" y="92" width="52" height="62" rx="8" fill="#1F2933" />
            <rect x="280" y="108" width="14" height="30" rx="4" fill="#CBD5E1" stroke="#1F2933" strokeWidth="2.5" />
            <text x="140" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">−</text>
            <text x="234" y="131" textAnchor="middle" fill="#1F2933" fontSize="24" fontWeight="900">+ 1.5V</text>
            {/* Cambridge Cell Symbol */}
            <line x1="490" y1="126" x2="604" y2="126" stroke="#FFFFFF" strokeWidth="4.5" />
            <line x1="604" y1="84" x2="604" y2="168" stroke="#4ADE80" strokeWidth="4.5" />
            <line x1="636" y1="104" x2="636" y2="148" stroke="#F87171" strokeWidth="10" />
            <line x1="636" y1="126" x2="752" y2="126" stroke="#FFFFFF" strokeWidth="4.5" />
            <text x="582" y="92" textAnchor="middle" fill="#4ADE80" fontSize="22" fontWeight="900">+</text>
            <text x="662" y="92" textAnchor="middle" fill="#F87171" fontSize="22" fontWeight="900">−</text>
            <text x="621" y="196" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="800">
              {lang === 'id' ? 'Garis Panjang = (+), Pendek Tebal = (−)' : 'Long Thin = (+), Short Thick = (−)'}
            </text>
          </g>
        )}

        {/* BATTERY */}
        {sym === 'battery' && (
          <g>
            {/* 2 Real AA Cells Joined + to - */}
            <rect x="70" y="96" width="114" height="52" rx="8" fill="#F59E0B" stroke="#1F2933" strokeWidth="2.5" />
            <rect x="184" y="110" width="10" height="24" fill="#94A3B8" stroke="#1F2933" strokeWidth="2" />
            <rect x="196" y="96" width="114" height="52" rx="8" fill="#F59E0B" stroke="#1F2933" strokeWidth="2.5" />
            <rect x="310" y="110" width="10" height="24" fill="#94A3B8" stroke="#1F2933" strokeWidth="2" />
            <text x="128" y="128" textAnchor="middle" fill="#1F2933" fontSize="14" fontWeight="900">− 1.5V +</text>
            <text x="254" y="128" textAnchor="middle" fill="#1F2933" fontSize="14" fontWeight="900">− 1.5V +</text>
            <text x="199" y="182" textAnchor="middle" fill="#9A3412" fontSize="13" fontWeight="900">Total = 3.0V (+ → −)</text>
            {/* Cambridge Battery Symbol */}
            <line x1="480" y1="126" x2="554" y2="126" stroke="#FFFFFF" strokeWidth="4.5" />
            <line x1="554" y1="86" x2="554" y2="166" stroke="#4ADE80" strokeWidth="4.5" />
            <line x1="578" y1="106" x2="578" y2="146" stroke="#F87171" strokeWidth="9" />
            <line x1="586" y1="126" x2="652" y2="126" stroke="#94A3B8" strokeWidth="3.5" strokeDasharray="6 5" />
            <line x1="656" y1="86" x2="656" y2="166" stroke="#4ADE80" strokeWidth="4.5" />
            <line x1="680" y1="106" x2="680" y2="146" stroke="#F87171" strokeWidth="9" />
            <line x1="680" y1="126" x2="762" y2="126" stroke="#FFFFFF" strokeWidth="4.5" />
            <text x="621" y="196" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="800">
              {lang === 'id' ? '2+ Pasang Sel = Baterai!' : '2+ Cell Pairs = Battery!'}
            </text>
          </g>
        )}

        {/* LAMP */}
        {sym === 'lamp' && (
          <g>
            <circle cx="199" cy="112" r="42" fill="#FEF08A" stroke="#D97706" strokeWidth="3.5" />
            <rect x="179" y="152" width="40" height="28" rx="6" fill="#94A3B8" stroke="#1F2933" strokeWidth="2.5" />
            <text x="199" y="124" textAnchor="middle" fontSize="34">💡</text>
            {/* Cambridge Lamp Symbol */}
            <line x1="490" y1="126" x2="581" y2="126" stroke="#FFFFFF" strokeWidth="4.5" />
            <circle cx="621" cy="126" r="40" fill="#1E293B" stroke="#FEF08A" strokeWidth="4.5" />
            <line x1="593" y1="98" x2="649" y2="154" stroke="#FEF08A" strokeWidth="4.5" />
            <line x1="649" y1="98" x2="593" y2="154" stroke="#FEF08A" strokeWidth="4.5" />
            <line x1="661" y1="126" x2="752" y2="126" stroke="#FFFFFF" strokeWidth="4.5" />
            <text x="621" y="196" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="800">
              {lang === 'id' ? 'Lingkaran + Tanda X = Lampu' : 'Circle + Cross (X) = Lamp'}
            </text>
          </g>
        )}

        {/* SWITCH */}
        {sym === 'switch' && (
          <g>
            <rect x="116" y="132" width="166" height="32" rx="8" fill="#1E293B" stroke="#1F2933" strokeWidth="2.5" />
            <circle cx="148" cy="130" r="10" fill="#F59E0B" stroke="#1F2933" strokeWidth="2.5" />
            <circle cx="250" cy="130" r="10" fill="#F59E0B" stroke="#1F2933" strokeWidth="2.5" />
            <line x1="148" y1="130" x2="236" y2="86" stroke="#DC2626" strokeWidth="8" strokeLinecap="round" />
            <text x="199" y="192" textAnchor="middle" fill="#991B1B" fontSize="13" fontWeight="900">
              {lang === 'id' ? 'Tuas Terangkat = Terbuka (OFF)' : 'Lever Raised = Open (OFF)'}
            </text>
            {/* Cambridge Switch Symbol */}
            <line x1="490" y1="136" x2="574" y2="136" stroke="#FFFFFF" strokeWidth="4.5" />
            <circle cx="574" cy="136" r="8" fill="#0F172A" stroke="#FACC15" strokeWidth="4" />
            <line x1="580" y1="132" x2="660" y2="90" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="668" cy="136" r="8" fill="#0F172A" stroke="#FACC15" strokeWidth="4" />
            <line x1="676" y1="136" x2="752" y2="136" stroke="#FFFFFF" strokeWidth="4.5" />
            <text x="621" y="196" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="800">
              {lang === 'id' ? 'Terbuka = OFF • Tertutup Rata = ON' : 'Open = OFF • Flat Closed = ON'}
            </text>
          </g>
        )}

        {/* BUZZER */}
        {sym === 'buzzer' && (
          <g>
            <circle cx="199" cy="122" r="44" fill="#334155" stroke="#1F2933" strokeWidth="3.5" />
            <circle cx="199" cy="122" r="14" fill="#0F172A" />
            <text x="199" y="188" textAnchor="middle" fill="#1F2933" fontSize="13" fontWeight="900">🔔 Electronic Buzzer</text>
            {/* Cambridge Buzzer Symbol */}
            <line x1="490" y1="156" x2="594" y2="156" stroke="#FFFFFF" strokeWidth="4.5" />
            <line x1="594" y1="156" x2="594" y2="128" stroke="#FFFFFF" strokeWidth="4.5" />
            <line x1="648" y1="156" x2="648" y2="128" stroke="#FFFFFF" strokeWidth="4.5" />
            <line x1="648" y1="156" x2="752" y2="156" stroke="#FFFFFF" strokeWidth="4.5" />
            <path d="M576,128 L666,128 A45,45 0 0,0 576,128 Z" fill="#1E293B" stroke="#38BDF8" strokeWidth="4.5" />
            <text x="621" y="196" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="800">
              {lang === 'id' ? 'Kubah Setengah Lingkaran = Bel' : 'Half-Circle Cup = Buzzer'}
            </text>
          </g>
        )}

        {/* MOTOR */}
        {sym === 'motor' && (
          <g>
            <rect x="136" y="88" width="112" height="72" rx="14" fill="#64748B" stroke="#1F2933" strokeWidth="3" />
            <rect x="248" y="114" width="38" height="20" rx="4" fill="#CBD5E1" stroke="#1F2933" strokeWidth="2.5" />
            <text x="192" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">⚙️ DC</text>
            <text x="199" y="190" textAnchor="middle" fill="#1F2933" fontSize="13" fontWeight="900">Electric Fan Motor</text>
            {/* Cambridge Motor Symbol */}
            <line x1="490" y1="126" x2="581" y2="126" stroke="#FFFFFF" strokeWidth="4.5" />
            <circle cx="621" cy="126" r="40" fill="#1E293B" stroke="#4ADE80" strokeWidth="4.5" />
            <text x="621" y="140" textAnchor="middle" fill="#4ADE80" fontSize="38" fontWeight="900">M</text>
            <line x1="661" y1="126" x2="752" y2="126" stroke="#FFFFFF" strokeWidth="4.5" />
            <text x="621" y="196" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="800">
              {lang === 'id' ? 'Lingkaran + Huruf M = Motor' : 'Circle + Letter M = Motor'}
            </text>
          </g>
        )}

        {/* Bottom Drawing Rule Bar */}
        <rect x="20" y="232" width="780" height="34" rx="17" fill="#1F2933" />
        <text x="410" y="254" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="800">
          💡 {lang === 'id' ? INFO[sym].rule.id : INFO[sym].rule.en}
        </text>
      </svg>
    </div>
  );
};

// =========================================================================
// 31. CHAPTER 10 — 3D SERIES VS PARALLEL FAILURE-TEST ARENA (BREAK BULB 1!)
// =========================================================================
const ElecSeriesParallel3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [bulb1Broken, setBulb1Broken] = useState(false);
  type SpPin = 's-dim' | 's-fail' | 'p-bright' | 'p-live';
  const [pin, setPin] = useState<SpPin>('p-live');

  const PINS: Record<
    SpPin,
    { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }
  > = {
    's-dim': {
      emoji: '⛓️',
      title: { en: '1. Series Shared Voltage (Dimmer)', id: '1. Seri Berbagi Tegangan (Lebih Redup)' },
      desc: {
        en: 'In a Series loop, both bulbs share the 3.0V battery (only 1.5V each!), so both glow equally DIM compared to Parallel!',
        id: 'Pada rangkaian Seri, kedua lampu membagi tegangan 3,0V (hanya 1,5V tiap lampu!), sehingga keduanya menyala sama REDUP!',
      },
    },
    's-fail': {
      emoji: '💥',
      title: { en: '2. Series Single-Loop Failure!', id: '2. Kelemahan Seri: Satu Putus, Semua Padam!' },
      desc: {
        en: 'Try clicking “Break Bulb 1”! Because Series has only ONE continuous pathway, one burnt bulb breaks the whole loop so Bulb 2 dies instantly too!',
        id: 'Coba klik “Putus Lampu 1”! Karena Seri hanya punya SATU jalur, satu lampu putus langsung memutus arus sehingga Lampu 2 ikut padam!',
      },
    },
    'p-bright': {
      emoji: '✨',
      title: { en: '3. Parallel Full Voltage (Super Bright!)', id: '3. Paralel Tegangan Penuh (Sangat Terang!)' },
      desc: {
        en: 'Every parallel branch connects directly across the full 3.0V battery — so BOTH bulbs glow at maximum 100% brightness!',
        id: 'Setiap cabang paralel tersambung langsung ke baterai 3,0V penuh — sehingga KEDUA lampu menyala terang maksimal 100%!',
      },
    },
    'p-live': {
      emoji: '🏠',
      title: { en: '4. Parallel Resilience (Why Homes Use It!)', id: '4. Keunggulan Paralel (Dipakai di Rumah!)' },
      desc: {
        en: 'Even when Bulb 1 breaks, Branch 2 stays a complete unbroken loop — so Bulb 2 keeps shining brightly without interruption!',
        id: 'Meski Lampu 1 putus, Cabang 2 tetap membentuk lintasan tertutup utuh — sehingga Lampu 2 terus menyala terang tanpa terganggu!',
      },
    },
  };

  const seriesLive = !bulb1Broken;

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          ⚡ <Bi inline lang={lang} text={{ en: 'Series vs. Parallel Break-a-Bulb Test — Try Breaking Bulb 1!', id: 'Arena Uji Seri vs. Paralel — Coba Putuskan Lampu 1!' }} />
        </span>
        <button
          type="button"
          onClick={() => setBulb1Broken((b) => !b)}
          className={`px-3.5 py-1.5 min-h-[38px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer transition ${
            bulb1Broken ? 'bg-[#16A34A] text-white' : 'bg-[#DC2626] text-white'
          }`}
        >
          {bulb1Broken
            ? lang === 'id' ? '🔧 Perbaiki Lampu 1' : '🔧 Repair Bulb 1'
            : lang === 'id' ? '💥 Simulasikan Lampu 1 Putus!' : '💥 Break Bulb 1 (Test!)'}
        </button>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#0F172A] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <rect x="0" y="0" width="1000" height="562" fill="#0F172A" />

          {/* Top Title Pill */}
          <rect x="176" y="10" width="648" height="36" rx="18" fill="#FFFDF7" stroke="#38BDF8" strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill="#0C4A6E" fontSize="15.5" fontWeight="900">
            {lang === 'id' ? '⚡ UJI BANDING: RANGKAIAN SERI VS. RANGKAIAN PARALEL' : '⚡ HEAD-TO-HEAD TEST: SERIES VS. PARALLEL CIRCUITS'}
          </text>

          {/* ================= LEFT: SERIES CIRCUIT PANEL ================= */}
          <rect x="28" y="62" width="456" height="428" rx="24" fill="#1E293B" stroke={seriesLive ? '#F59E0B' : '#EF4444'} strokeWidth="3" />
          <rect x="86" y="76" width="340" height="34" rx="17" fill="#78350F" stroke="#FACC15" strokeWidth="2" />
          <text x="256" y="98" textAnchor="middle" fill="#FEF08A" fontSize="14.5" fontWeight="900">
            ⛓️ {lang === 'id' ? 'RANGKAIAN SERI (1 Jalur)' : 'SERIES CIRCUIT (1 Loop)'}
          </text>

          {/* Series Single Loop Wire */}
          <rect x="92" y="160" width="336" height="202" rx="12" fill="none" stroke={seriesLive ? '#F59E0B' : '#64748B'} strokeWidth="6" />
          {seriesLive && (
            <rect x="92" y="160" width="336" height="202" rx="12" fill="none" stroke="#FEF08A" strokeWidth="3.5" strokeDasharray="10 18" className="animate-dash-flow" />
          )}

          {/* Series Battery */}
          <rect x="52" y="220" width="80" height="76" rx="12" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="92" y="252" textAnchor="middle" fill="#1F2933" fontSize="14" fontWeight="900">🔋 3.0V</text>
          <text x="92" y="274" textAnchor="middle" fill="#78350F" fontSize="11.5" fontWeight="800">2 Cells</text>

          {/* Series Bulb 1 */}
          <g transform="translate(206, 160)">
            {seriesLive && <circle cx="0" cy="0" r="38" fill="#FACC15" opacity="0.28" />}
            <circle cx="0" cy="0" r="26" fill={seriesLive ? '#FDE047' : '#334155'} stroke={bulb1Broken ? '#EF4444' : '#FFFFFF'} strokeWidth="3" />
            <text x="0" y="8" textAnchor="middle" fontSize="22">{bulb1Broken ? '💥' : '🕯️'}</text>
            <text x="0" y="46" textAnchor="middle" fill={bulb1Broken ? '#FCA5A5' : '#FEF08A'} fontSize="12" fontWeight="900">
              {bulb1Broken ? 'Bulb 1: BROKEN!' : 'Bulb 1 (1.5V Dim)'}
            </text>
          </g>

          {/* Series Bulb 2 */}
          <g transform="translate(342, 160)">
            {seriesLive && <circle cx="0" cy="0" r="38" fill="#FACC15" opacity="0.28" />}
            <circle cx="0" cy="0" r="26" fill={seriesLive ? '#FDE047' : '#334155'} stroke="#FFFFFF" strokeWidth="3" />
            <text x="0" y="8" textAnchor="middle" fontSize="22">{seriesLive ? '🕯️' : '⚫'}</text>
            <text x="0" y="46" textAnchor="middle" fill={seriesLive ? '#FEF08A' : '#FCA5A5'} fontSize="12" fontWeight="900">
              {seriesLive ? 'Bulb 2 (1.5V Dim)' : 'Bulb 2: OFF TOO!'}
            </text>
          </g>

          {/* Series Status Card */}
          <rect x="50" y="410" width="412" height="58" rx="14" fill={seriesLive ? '#451A03' : '#7F1D1D'} stroke={seriesLive ? '#F59E0B' : '#F87171'} strokeWidth="2" />
          <text x="256" y="435" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
            {seriesLive
              ? lang === 'id' ? '🕯️ Keduanya Menyala REDUP (Berbagi 3V → 1,5V)' : '🕯️ Both Glow DIM (Sharing 3.0V → 1.5V Each)'
              : lang === 'id' ? '❌ SEMUA PADAM! Jalur Tunggal Terputus!' : '❌ BOTH OFF! Single Loop Broken!'}
          </text>
          <text x="256" y="456" textAnchor="middle" fill="#FED7AA" fontSize="11.5" fontWeight="700">
            {lang === 'id' ? 'Arus hanya punya 1 lintasan tunggal.' : 'Current has only 1 single path around the loop.'}
          </text>

          {/* ================= RIGHT: PARALLEL CIRCUIT PANEL ================= */}
          <rect x="516" y="62" width="456" height="428" rx="24" fill="#1E293B" stroke="#4ADE80" strokeWidth="3" />
          <rect x="572" y="76" width="344" height="34" rx="17" fill="#14532D" stroke="#4ADE80" strokeWidth="2" />
          <text x="744" y="98" textAnchor="middle" fill="#BBF7D0" fontSize="14.5" fontWeight="900">
            🌿 {lang === 'id' ? 'RANGKAIAN PARALEL (2 Cabang)' : 'PARALLEL CIRCUIT (2 Branches)'}
          </text>

          {/* Parallel Outer Main Loop (Branch 2 stays LIVE always!) */}
          <path d="M580,258 L580,362 L916,362 L916,258 L580,258" fill="none" stroke="#4ADE80" strokeWidth="6" strokeLinejoin="round" />
          <path d="M580,258 L580,362 L916,362 L916,258 L580,258" fill="none" stroke="#FEF08A" strokeWidth="3.5" strokeDasharray="10 18" className="animate-dash-flow" />

          {/* Parallel Branch 1 (Top Loop — Breaks independently if Bulb 1 breaks!) */}
          <path d="M652,258 L652,160 L916,160 L916,258" fill="none" stroke={!bulb1Broken ? '#4ADE80' : '#64748B'} strokeWidth="6" strokeLinejoin="round" />
          {!bulb1Broken && (
            <path d="M652,258 L652,160 L916,160 L916,258" fill="none" stroke="#FEF08A" strokeWidth="3.5" strokeDasharray="10 18" className="animate-dash-flow" />
          )}

          {/* Parallel Battery */}
          <rect x="540" y="274" width="80" height="76" rx="12" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="580" y="306" textAnchor="middle" fill="#1F2933" fontSize="14" fontWeight="900">🔋 3.0V</text>
          <text x="580" y="328" textAnchor="middle" fill="#78350F" fontSize="11.5" fontWeight="800">2 Cells</text>

          {/* Parallel Bulb 1 (Branch 1) */}
          <g transform="translate(784, 160)">
            {!bulb1Broken && <circle cx="0" cy="0" r="46" fill="#FACC15" opacity="0.45" />}
            <circle cx="0" cy="0" r="26" fill={!bulb1Broken ? '#FEF08A' : '#334155'} stroke={bulb1Broken ? '#EF4444' : '#FFFFFF'} strokeWidth="3" />
            <text x="0" y="8" textAnchor="middle" fontSize="24">{bulb1Broken ? '💥' : '💡'}</text>
            <text x="0" y="44" textAnchor="middle" fill={bulb1Broken ? '#FCA5A5' : '#86EFAC'} fontSize="12" fontWeight="900">
              {bulb1Broken ? 'Branch 1: BROKEN' : 'Bulb 1 (3.0V SUPER BRIGHT!)'}
            </text>
          </g>

          {/* Parallel Bulb 2 (Branch 2 — ALWAYS BLAZING BRIGHT!) */}
          <g transform="translate(784, 258)">
            <circle cx="0" cy="0" r="48" fill="#FACC15" opacity="0.52" />
            <circle cx="0" cy="0" r="26" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="0" y="8" textAnchor="middle" fontSize="24">💡</text>
            <text x="0" y="46" textAnchor="middle" fill="#86EFAC" fontSize="12" fontWeight="900">
              {bulb1Broken ? 'Bulb 2: STAYS SUPER BRIGHT!' : 'Bulb 2 (3.0V SUPER BRIGHT!)'}
            </text>
          </g>

          {/* Parallel Status Card */}
          <rect x="538" y="410" width="412" height="58" rx="14" fill="#14532D" stroke="#4ADE80" strokeWidth="2" />
          <text x="744" y="435" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
            {!bulb1Broken
              ? lang === 'id' ? '✨ Keduanya SANGAT TERANG (Masing-Masing 3,0V!)' : '✨ Both SUPER BRIGHT (Full 3.0V Each!)'
              : lang === 'id' ? '✅ LAMPU 2 TETAP MENYALA TERANG!' : '✅ BULB 2 STAYS BLAZING BRIGHT!'}
          </text>
          <text x="744" y="456" textAnchor="middle" fill="#BBF7D0" fontSize="11.5" fontWeight="700">
            {lang === 'id' ? 'Cabang 2 tetap membentuk rangkaian tertutup mandiri.' : 'Branch 2 remains a complete independent closed loop.'}
          </text>

          {/* 4 INTERACTIVE NUMBERED PINS */}
          {[
            { k: 's-dim' as SpPin, x: 146, y: 126, n: '1', c: '#D97706' },
            { k: 's-fail' as SpPin, x: 404, y: 266, n: '2', c: '#DC2626' },
            { k: 'p-bright' as SpPin, x: 688, y: 126, n: '3', c: '#0284C7' },
            { k: 'p-live' as SpPin, x: 894, y: 318, n: '4', c: '#16A34A' },
          ].map((p) => (
            <g key={p.k} onClick={() => setPin(p.k)} className="cursor-pointer">
              <circle cx={p.x} cy={p.y} r="19" fill="#FFFFFF" fillOpacity="0.4" />
              <circle cx={p.x} cy={p.y} r="13" fill={pin === p.k ? '#EE7B24' : p.c} stroke="#FFFFFF" strokeWidth="2.8" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">{p.n}</text>
            </g>
          ))}

          {/* Bottom Summary Ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#1E293B" stroke="#4ADE80" strokeWidth="1.8" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '🏠 Kesimpulan: Seri hemat kabel tapi 1 putus semua mati • Paralel terang penuh & mandiri (dipakai di rumah & lampu jalan!)'
              : '🏠 Key Takeaway: Series saves wire yet 1 fault kills all • Parallel gives full brightness & independence (used in homes!)'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['s-dim', 's-fail', 'p-bright', 'p-live'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 32. CHAPTER 11 — 3D CUTAWAY HEAT TRANSFERS & VACUUM THERMOS FLASK
// =========================================================================
const SpaceHeatThermos3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type HeatPin = 'stopper' | 'vacuum' | 'mirror' | 'pot';
  const [pin, setPin] = useState<HeatPin>('vacuum');

  const PINS: Record<
    HeatPin,
    { emoji: string; title: { en: string; id: string }; desc: { en: string; id: string } }
  > = {
    stopper: {
      emoji: '🧢',
      title: { en: '1. Plastic/Cork Insulator Stopper', id: '1. Tutup Plastik/Gabus (Isolator)' },
      desc: {
        en: 'Plastic and cork are top thermal insulators! Sealing the lid tightly prevents hot steam from escaping upward by Convection and slows Conduction out the top!',
        id: 'Plastik dan gabus adalah isolator panas hebat! Tutup rapat mencegah uap panas keluar ke atas secara Konveksi dan menghambat Konduksi!',
      },
    },
    vacuum: {
      emoji: '🌌',
      title: { en: '2. Airless Double-Wall Vacuum Gap', id: '2. Ruang Hampa (Vakum) Dinding Ganda' },
      desc: {
        en: 'Because Conduction and Convection BOTH require matter particles, pumping all air out between the double glass walls stops heat escape cold!',
        id: 'Karena Konduksi dan Konveksi wajib memakai partikel zat, menyedot habis udara di antara dinding kaca ganda langsung menghentikan keduanya!',
      },
    },
    mirror: {
      emoji: '🪞',
      title: { en: '3. Shiny Silvered Mirror Inner Lining', id: '3. Lapisan Kaca Perak Mengilap (Cermin)' },
      desc: {
        en: 'Even in a vacuum, infrared Radiation waves can escape — so the mirror-like silver coating reflects heat Radiation straight back into the hot cocoa!',
        id: 'Meski di ruang hampa, gelombang Radiasi tetap bisa memancar — makanya lapisan perak mengilap memantulkan Radiasi panas kembali ke dalam minuman!',
      },
    },
    pot: {
      emoji: '🍲',
      title: { en: '4. All 3 Heat Transfers on One Campfire', id: '4. Ketiga Perpindahan Kalor Sekaligus' },
      desc: {
        en: 'Conduction travels along the solid metal handle, Convection circulates boiling soup up & down, and Radiation warms nearby hands sideways through air!',
        id: 'Konduksi merambat di gagang logam padat, Konveksi memutar air mendidih naik-turun, dan Radiasi menghangatkan tangan di samping api!',
      },
    },
  };

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#9A3412]">
          🔥 <Bi inline lang={lang} text={{ en: '3D Cutaway Heat Transfers vs. Vacuum Thermos — Tap Pins 1–4!', id: 'Potongan 3D Perpindahan Kalor vs. Termos Vakum — Ketuk Pin 1–4!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#FFF0DB] text-[#9A3412] border border-[#EA580C]/40">
          Cambridge 6Cp.02 • Merdeka Kalor
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#0F172A] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <defs>
            <linearGradient id="cocoaHot3d" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id="thermosSteel3d" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="50%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1000" height="562" fill="#0F172A" />

          {/* Top Title Pill */}
          <rect x="172" y="10" width="656" height="36" rx="18" fill="#FFFDF7" stroke="#F59E0B" strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill="#9A3412" fontSize="15.5" fontWeight="900">
            {lang === 'id' ? '🔥 3 PERPINDAHAN KALOR VS. POTONGAN 3D TERMOS VAKUM' : '🔥 3 HEAT TRANSFERS VS. 3D CUTAWAY VACUUM THERMOS'}
          </text>

          {/* ================= LEFT: 3 HEAT TRANSFERS IN ACTION ================= */}
          <rect x="28" y="62" width="456" height="428" rx="24" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.8" />
          <rect x="82" y="76" width="348" height="32" rx="16" fill="#7C2D12" stroke="#FB923C" strokeWidth="2" />
          <text x="256" y="97" textAnchor="middle" fill="#FED7AA" fontSize="13.5" fontWeight="900">
            🍲 {lang === 'id' ? 'KONDUKSI, KONVEKSI & RADIASI' : 'CONDUCTION, CONVECTION & RADIATION'}
          </text>

          {/* Campfire Flame */}
          <path d="M188,438 Q216,356 244,412 Q266,336 292,410 Q320,360 342,438 Z" fill="#EA580C" />
          <path d="M216,438 Q242,378 264,418 Q286,374 314,438 Z" fill="#FACC15" />

          {/* Boiling Metal Pot */}
          <rect x="174" y="218" width="176" height="134" rx="14" fill="#64748B" stroke="#E2E8F0" strokeWidth="3" />
          <rect x="184" y="242" width="156" height="100" rx="8" fill="#0EA5E9" fillOpacity="0.72" />
          {/* Convection Current Arrows Inside Water */}
          <line x1="262" y1="334" x2="262" y2="254" stroke="#EF4444" strokeWidth="5" strokeDasharray="7 5" className="animate-dash-flow" />
          <polygon points="262,248 254,262 270,262" fill="#EF4444" />
          <line x1="212" y1="256" x2="212" y2="332" stroke="#BAE6FD" strokeWidth="4.5" strokeDasharray="7 5" className="animate-dash-flow" />
          <line x1="312" y1="256" x2="312" y2="332" stroke="#BAE6FD" strokeWidth="4.5" strokeDasharray="7 5" className="animate-dash-flow" />
          <rect x="150" y="160" width="224" height="36" rx="14" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
          <text x="262" y="183" textAnchor="middle" fill="#BAE6FD" fontSize="12.5" fontWeight="900">
            🍲 {lang === 'id' ? 'KONVEKSI: Cairan Berputar!' : 'CONVECTION: Fluid Loops!'}
          </text>

          {/* Hot Metal Handle (Conduction!) */}
          <rect x="350" y="254" width="114" height="22" rx="8" fill="#EF4444" stroke="#FEF08A" strokeWidth="2.5" />
          <line x1="358" y1="265" x2="454" y2="265" stroke="#FEF08A" strokeWidth="4" strokeDasharray="7 6" className="animate-dash-flow" />
          <rect x="342" y="294" width="132" height="44" rx="12" fill="#7F1D1D" stroke="#F87171" strokeWidth="2" />
          <text x="408" y="313" textAnchor="middle" fill="#FEE2E2" fontSize="11.5" fontWeight="900">
            🥄 {lang === 'id' ? 'KONDUKSI' : 'CONDUCTION'}
          </text>
          <text x="408" y="330" textAnchor="middle" fill="#FEF08A" fontSize="10.5" fontWeight="800">
            {lang === 'id' ? 'Lewat Logam Padat!' : 'Through Solid Metal!'}
          </text>

          {/* Radiation Waves Toward Hand */}
          <path d="M180,382 Q132,366 94,382" fill="none" stroke="#FACC15" strokeWidth="4.5" strokeDasharray="8 6" className="animate-dash-flow" />
          <path d="M180,408 Q132,424 94,408" fill="none" stroke="#FB923C" strokeWidth="4.5" strokeDasharray="8 6" className="animate-dash-flow" />
          <text x="64" y="404" textAnchor="middle" fontSize="34">✋</text>
          <rect x="44" y="314" width="122" height="42" rx="12" fill="#78350F" stroke="#FACC15" strokeWidth="2" />
          <text x="105" y="332" textAnchor="middle" fill="#FEF08A" fontSize="11.5" fontWeight="900">
            ☀️ {lang === 'id' ? 'RADIASI' : 'RADIATION'}
          </text>
          <text x="105" y="348" textAnchor="middle" fill="#FED7AA" fontSize="10.5" fontWeight="800">
            {lang === 'id' ? 'Gelombang Panas!' : 'Heat Waves!'}
          </text>

          {/* ================= RIGHT: 3D CUTAWAY VACUUM THERMOS FLASK ================= */}
          <rect x="516" y="62" width="456" height="428" rx="24" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.8" />
          <rect x="564" y="76" width="360" height="32" rx="16" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
          <text x="744" y="97" textAnchor="middle" fill="#BAE6FD" fontSize="13.5" fontWeight="900">
            🧊 {lang === 'id' ? 'POTONGAN 3D TERMOS (TAHAN SEMUA KALOR!)' : '3D CUTAWAY THERMOS (BLOCKS ALL 3!)'}
          </text>

          {/* Sculpted 3D Cutaway Thermos Body */}
          {/* Plastic/Cork Insulator Stopper */}
          <rect x="612" y="132" width="96" height="46" rx="10" fill="#D97706" stroke="#FEF08A" strokeWidth="2.8" />
          {/* Outer Stainless Body */}
          <rect x="566" y="176" width="188" height="284" rx="28" fill="url(#thermosSteel3d)" stroke="#FFFFFF" strokeWidth="3" />
          {/* Dark Empty VACUUM Gap Layer */}
          <rect x="582" y="190" width="156" height="256" rx="20" fill="#090F1D" stroke="#38BDF8" strokeWidth="2.2" strokeDasharray="6 4" />
          {/* Shiny Silvered Mirror Inner Glass Wall */}
          <rect x="602" y="206" width="116" height="224" rx="16" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="3.5" />
          {/* Steaming Hot 85°C Cocoa Core */}
          <rect x="610" y="250" width="100" height="172" rx="12" fill="url(#cocoaHot3d)" />
          <text x="660" y="328" textAnchor="middle" fill="#FEF08A" fontSize="22" fontWeight="900">85°C</text>
          <text x="660" y="352" textAnchor="middle" fill="#FED7AA" fontSize="12" fontWeight="800">
            {lang === 'id' ? 'Tetap Panas!' : 'Stays Hot!'}
          </text>
          {/* Mirror Radiation Bounce Arrows Inside */}
          <path d="M626,282 L614,274 L628,266" fill="none" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          <path d="M694,282 L706,274 L692,266" fill="none" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />

          {/* Clean Right-Side Callout Badges */}
          <g onClick={() => setPin('stopper')} className="cursor-pointer">
            <line x1="710" y1="154" x2="778" y2="154" stroke="#FACC15" strokeWidth="2.8" />
            <rect x="778" y="132" width="178" height="46" rx="12" fill={pin === 'stopper' ? '#FEF3C7' : '#FFFDF7'} stroke={pin === 'stopper' ? '#EE7B24' : '#D97706'} strokeWidth="2.5" />
            <text x="867" y="152" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="900">
              1. {lang === 'id' ? 'Tutup Isolator' : 'Insulator Lid'}
            </text>
            <text x="867" y="169" textAnchor="middle" fill="#475569" fontSize="10.8" fontWeight="700">
              {lang === 'id' ? 'Cegah konveksi uap' : 'Stops steam rising'}
            </text>
          </g>

          <g onClick={() => setPin('vacuum')} className="cursor-pointer">
            <line x1="738" y1="252" x2="778" y2="252" stroke="#38BDF8" strokeWidth="2.8" />
            <rect x="778" y="228" width="178" height="50" rx="12" fill={pin === 'vacuum' ? '#E0F2FE' : '#FFFDF7'} stroke={pin === 'vacuum' ? '#EE7B24' : '#0284C7'} strokeWidth="2.5" />
            <text x="867" y="249" textAnchor="middle" fill="#0C4A6E" fontSize="12.5" fontWeight="900">
              2. {lang === 'id' ? 'Ruang Vakum' : 'Vacuum Gap'}
            </text>
            <text x="867" y="267" textAnchor="middle" fill="#475569" fontSize="10.8" fontWeight="700">
              {lang === 'id' ? '0 Udara → 0 Konduksi' : 'No air → No conduction'}
            </text>
          </g>

          <g onClick={() => setPin('mirror')} className="cursor-pointer">
            <line x1="718" y1="354" x2="778" y2="354" stroke="#E2E8F0" strokeWidth="2.8" />
            <rect x="778" y="330" width="178" height="50" rx="12" fill={pin === 'mirror' ? '#FEF3C7' : '#FFFDF7'} stroke={pin === 'mirror' ? '#EE7B24' : '#64748B'} strokeWidth="2.5" />
            <text x="867" y="351" textAnchor="middle" fill="#1E293B" fontSize="12.5" fontWeight="900">
              3. {lang === 'id' ? 'Dinding Cermin' : 'Silver Mirror'}
            </text>
            <text x="867" y="369" textAnchor="middle" fill="#475569" fontSize="10.8" fontWeight="700">
              {lang === 'id' ? 'Pantulkan Radiasi!' : 'Reflects Radiation!'}
            </text>
          </g>

          {/* 4 INTERACTIVE NUMBERED PINS */}
          {[
            { k: 'stopper' as HeatPin, x: 660, y: 154, n: '1', c: '#D97706' },
            { k: 'vacuum' as HeatPin, x: 592, y: 274, n: '2', c: '#0284C7' },
            { k: 'mirror' as HeatPin, x: 716, y: 382, n: '3', c: '#475569' },
            { k: 'pot' as HeatPin, x: 262, y: 386, n: '4', c: '#DC2626' },
          ].map((p) => (
            <g key={p.k} onClick={() => setPin(p.k)} className="cursor-pointer">
              <circle cx={p.x} cy={p.y} r="19" fill="#FFFFFF" fillOpacity="0.4" />
              <circle cx={p.x} cy={p.y} r="13" fill={pin === p.k ? '#EE7B24' : p.c} stroke="#FFFFFF" strokeWidth="2.8" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">{p.n}</text>
            </g>
          ))}

          {/* Bottom Summary Ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '🔥 Aturan Emas Kalor: Panas SELALU mengalir dari Suhu Tinggi → Suhu Rendah (Konduksi, Konveksi, Radiasi)!'
              : '🔥 Golden Heat Rule: Thermal energy ALWAYS flows from Hotter → Cooler (via Conduction, Convection & Radiation)!'}
          </text>
        </svg>
      </div>

      {/* Interactive Pin Inspector Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
          <span className="font-fun font-bold text-[#D95B24] mr-1.5">
            {PINS[pin].emoji} {lang === 'id' ? PINS[pin].title.id : PINS[pin].title.en}:
          </span>
          <Bi inline lang={lang} text={PINS[pin].desc} />
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(['stopper', 'vacuum', 'mirror', 'pot'] as const).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setPin(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                pin === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              Pin {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 33. CHAPTER 11 — INTERACTIVE 3D SOLAR SYSTEM EXPLORER (SUN + 8 PLANETS!)
// =========================================================================
const SpaceSolarSystem3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  type BodyKey = 'sun' | 'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune';
  const [selected, setSelected] = useState<BodyKey>('earth');

  const BODIES: Record<
    BodyKey,
    {
      name: { en: string; id: string };
      x: number;
      y: number;
      r: number;
      color1: string;
      color2: string;
      tag: { en: string; id: string };
      fact: { en: string; id: string };
    }
  > = {
    sun: {
      name: { en: 'Sun', id: 'Matahari' },
      x: 52,
      y: 280,
      r: 86,
      color1: '#FEF08A',
      color2: '#EA580C',
      tag: { en: 'Central Star • 99.8% Mass', id: 'Bintang Pusat • 99,8% Massa' },
      fact: {
        en: 'Our blazing star! Its immense Gravity holds all 8 planets in curved orbits while radiating light & warmth across space!',
        id: 'Bintang pusat Tata Surya! Gravitasinya yang luar biasa menahan ke-8 planet tetap di orbit sambil memancarkan cahaya & kalor!',
      },
    },
    mercury: {
      name: { en: 'Mercury', id: 'Merkurius' },
      x: 184,
      y: 280,
      r: 14,
      color1: '#CBD5E1',
      color2: '#64748B',
      tag: { en: '1st • Rocky Inner • Smallest', id: 'Ke-1 • Planet Dalam • Terkecil' },
      fact: {
        en: 'Smallest planet & fastest year (only 88 Earth days!) — covered in craters with scorching days & freezing nights!',
        id: 'Planet terkecil dengan orbit tercepat (hanya 88 hari Bumi!) — berkawah penuh, super panas siang dan membeku malam!',
      },
    },
    venus: {
      name: { en: 'Venus', id: 'Venus' },
      x: 244,
      y: 280,
      r: 20,
      color1: '#FDE68A',
      color2: '#D97706',
      tag: { en: '2nd • Rocky Inner • HOTTEST!', id: 'Ke-2 • Planet Dalam • TERPANAS!' },
      fact: {
        en: 'HOTTEST planet (~465°C!) — hotter than Mercury because its super-thick CO₂ clouds trap runaway greenhouse heat!',
        id: 'Planet TERPANAS (~465°C!) — lebih panas dari Merkurius akibat awan CO₂ tebal yang memerangkap efek rumah kaca!',
      },
    },
    earth: {
      name: { en: 'Earth', id: 'Bumi' },
      x: 312,
      y: 280,
      r: 23,
      color1: '#38BDF8',
      color2: '#15803D',
      tag: { en: '3rd • Rocky Inner • Our Home!', id: 'Ke-3 • Planet Dalam • Rumah Kita!' },
      fact: {
        en: 'The only known planet with liquid oceans, oxygen-rich air, a geomagnetic shield, and thriving life — 1 year = 365¼ days!',
        id: 'Satu-satunya planet dengan lautan cair, udara beroksigen, perisai magnet, dan kehidupan — 1 revolusi = 365¼ hari!',
      },
    },
    mars: {
      name: { en: 'Mars', id: 'Mars' },
      x: 382,
      y: 280,
      r: 18,
      color1: '#FB923C',
      color2: '#B91C1C',
      tag: { en: '4th • Rocky Inner • Red Planet', id: 'Ke-4 • Planet Dalam • Planet Merah' },
      fact: {
        en: 'Called the Red Planet from rusty iron-oxide dust — home to Olympus Mons, the tallest volcano in the Solar System!',
        id: 'Dijuluki Planet Merah karena debu oksida besi — memiliki gunung api tertinggi di Tata Surya (Olympus Mons)!',
      },
    },
    jupiter: {
      name: { en: 'Jupiter', id: 'Jupiter' },
      x: 536,
      y: 280,
      r: 52,
      color1: '#FED7AA',
      color2: '#C2410C',
      tag: { en: '5th • Gas Giant • LARGEST!', id: 'Ke-5 • Raksasa Gas • TERBESAR!' },
      fact: {
        en: 'King of Planets! Over 1,300 Earths could fit inside Jupiter — famous for its centuries-old Great Red Spot storm!',
        id: 'Planet TERBESAR! Lebih dari 1.300 Bumi muat di dalamnya — terkenal dengan badai raksasa Bintik Merah Besar!',
      },
    },
    saturn: {
      name: { en: 'Saturn', id: 'Saturnus' },
      x: 682,
      y: 280,
      r: 42,
      color1: '#FEF08A',
      color2: '#B45309',
      tag: { en: '6th • Gas Giant • Icy Rings!', id: 'Ke-6 • Raksasa Gas • Cincin Es!' },
      fact: {
        en: 'Adorned with breathtaking rings of ice & rock! Less dense than liquid water — Saturn would actually float in a giant tub!',
        id: 'Memiliki cincin megah dari es & batuan! Massa jenisnya lebih kecil dari air sehingga secara teori bisa mengapung!',
      },
    },
    uranus: {
      name: { en: 'Uranus', id: 'Uranus' },
      x: 812,
      y: 280,
      r: 28,
      color1: '#A5F3FC',
      color2: '#0284C7',
      tag: { en: '7th • Ice Giant • Tilted 98°', id: 'Ke-7 • Raksasa Es • Miring 98°' },
      fact: {
        en: 'Freezing cyan Ice Giant tilted sideways at 98° — rolling around the Sun like a cosmic barrel with faint vertical rings!',
        id: 'Raksasa Es biru muda yang miring rebah 98° — menggelinding mengelilingi Matahari dengan cincin vertikal tipis!',
      },
    },
    neptune: {
      name: { en: 'Neptune', id: 'Neptunus' },
      x: 916,
      y: 280,
      r: 27,
      color1: '#60A5FA',
      color2: '#1D4ED8',
      tag: { en: '8th • Ice Giant • Farthest!', id: 'Ke-8 • Raksasa Es • Terjauh!' },
      fact: {
        en: 'Farthest major planet from the Sun — whipped by supersonic 2,100 km/h blue winds and taking 165 Earth years per orbit!',
        id: 'Planet terjauh dari Matahari — diterjang angin supersonik 2.100 km/jam dan butuh 165 tahun Bumi untuk 1 kali revolusi!',
      },
    },
  };

  const order: BodyKey[] = ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
  const cur = BODIES[selected];

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D476E]">
          🪐 <Bi inline lang={lang} text={{ en: 'Interactive 3D Solar System Explorer — Tap Any Planet!', id: 'Penjelajah 3D Tata Surya Interaktif — Ketuk Planet Mana Saja!' }} />
        </span>
        <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E3ECFA] text-[#1D3E63] border border-[#224E7A]/40">
          Cambridge 6ESs.01 • Merdeka Bab 5
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#070D1D] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <defs>
            <radialGradient id="ssSpaceBg" cx="12%" cy="50%" r="85%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="55%" stopColor="#0D1830" />
              <stop offset="100%" stopColor="#050914" />
            </radialGradient>
            {order.map((k) => (
              <radialGradient key={k} id={`grad-${k}`} cx="32%" cy="32%" r="70%">
                <stop offset="0%" stopColor={BODIES[k].color1} />
                <stop offset="100%" stopColor={BODIES[k].color2} />
              </radialGradient>
            ))}
          </defs>

          <rect x="0" y="0" width="1000" height="562" fill="url(#ssSpaceBg)" />

          {/* Crisp Starfield */}
          {[
            [140, 88], [218, 152], [352, 114], [472, 138], [608, 102], [752, 126], [892, 92], [954, 184],
            [176, 444], [296, 464], [412, 432], [588, 456], [734, 442], [866, 468], [948, 398],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={i % 2 === 0 ? 2 : 1.3} fill="#E0F2FE" opacity="0.72" />
          ))}

          {/* Top Title Pill */}
          <rect x="186" y="10" width="628" height="36" rx="18" fill="#FFFDF7" stroke="#FACC15" strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill="#1D3E63" fontSize="15.5" fontWeight="900">
            {lang === 'id' ? '🪐 PETA 3D TATA SURYA: 4 PLANET DALAM VS. 4 PLANET LUAR' : '🪐 3D SOLAR SYSTEM MAP: 4 ROCKY INNER VS. 4 OUTER GIANTS'}
          </text>

          {/* Group Banners */}
          <rect x="156" y="64" width="256" height="32" rx="16" fill="#78350F" fillOpacity="0.85" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="284" y="85" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="900">
            🪨 {lang === 'id' ? '4 PLANET DALAM (BERBATU)' : '4 ROCKY INNER PLANETS'}
          </text>

          <rect x="492" y="64" width="462" height="32" rx="16" fill="#1E3A8A" fillOpacity="0.85" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="723" y="85" textAnchor="middle" fill="#BAE6FD" fontSize="12.5" fontWeight="900">
            🪐 {lang === 'id' ? '4 PLANET LUAR (RAKSASA GAS & ES)' : '4 OUTER GIANTS (GAS & ICE GIANTS)'}
          </text>

          {/* Subtle Orbital Elliptical Guide Lines */}
          {order.slice(1).map((k) => {
            const b = BODIES[k];
            const isSel = selected === k;
            return (
              <ellipse
                key={`orb-${k}`}
                cx="30"
                cy="280"
                rx={b.x - 30}
                ry={Math.min(200, (b.x - 30) * 0.42)}
                fill="none"
                stroke={isSel ? '#FACC15' : '#38BDF8'}
                strokeWidth={isSel ? 2.6 : 1.1}
                strokeDasharray={isSel ? 'none' : '5 6'}
                opacity={isSel ? 0.9 : 0.25}
              />
            );
          })}

          {/* ROCKY ASTEROID BELT BETWEEN MARS & JUPITER (x=428..460) */}
          <g>
            {[156, 182, 206, 232, 258, 286, 314, 342, 368, 396].map((ay, idx) => (
              <circle key={idx} cx={434 + (idx % 3) * 8} cy={ay} r={idx % 2 === 0 ? 3.5 : 2.3} fill="#94A3B8" opacity="0.82" />
            ))}
            <rect x="394" y="424" width="110" height="24" rx="12" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="449" y="440" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="900">
              ☄️ {lang === 'id' ? 'Sabuk Asteroid' : 'Asteroid Belt'}
            </text>
          </g>

          {/* ALL 9 CLICKABLE CELESTIAL BODIES (SUN + 8 PLANETS!) */}
          {order.map((k) => {
            const b = BODIES[k];
            const isSel = selected === k;
            return (
              <g key={k} onClick={() => setSelected(k)} className="cursor-pointer">
                {/* Selection Glow Halo */}
                {isSel && (
                  <circle cx={b.x} cy={b.y} r={b.r + 12} fill="none" stroke="#FACC15" strokeWidth="3.5" strokeDasharray="6 4" />
                )}

                {/* Saturn Back Ring Half */}
                {k === 'saturn' && (
                  <ellipse
                    cx={b.x}
                    cy={b.y}
                    rx="74"
                    ry="17"
                    transform={`rotate(-18 ${b.x} ${b.y})`}
                    fill="none"
                    stroke="#FDE68A"
                    strokeWidth="9"
                    opacity="0.82"
                  />
                )}

                {/* Uranus Vertical Faint Ring */}
                {k === 'uranus' && (
                  <ellipse cx={b.x} cy={b.y} rx="10" ry="44" fill="none" stroke="#BAE6FD" strokeWidth="3.5" opacity="0.72" />
                )}

                {/* Planet / Sun Sphere */}
                <circle cx={b.x} cy={b.y} r={b.r} fill={`url(#grad-${k})`} stroke={isSel ? '#FFFFFF' : '#FFFFFF33'} strokeWidth={isSel ? 3 : 1.2} />

                {/* Jupiter Great Red Spot + Bands */}
                {k === 'jupiter' && (
                  <g opacity="0.72">
                    <line x1={b.x - 46} y1={b.y - 16} x2={b.x + 46} y2={b.y - 16} stroke="#9A3412" strokeWidth="5" strokeLinecap="round" />
                    <line x1={b.x - 48} y1={b.y + 8} x2={b.x + 48} y2={b.y + 8} stroke="#B45309" strokeWidth="6" strokeLinecap="round" />
                    <ellipse cx={b.x + 14} cy={b.y + 18} rx="12" ry="7" fill="#DC2626" />
                  </g>
                )}

                {/* Earth Green Continent Patch */}
                {k === 'earth' && (
                  <ellipse cx={b.x - 4} cy={b.y - 4} rx="9" ry="7" fill="#4ADE80" opacity="0.85" />
                )}

                {/* Clean Planet Name Below */}
                <text
                  x={b.x}
                  y={k === 'sun' ? 394 : k === 'jupiter' || k === 'saturn' ? 364 : 344}
                  textAnchor="middle"
                  fill={isSel ? '#FACC15' : '#E2E8F0'}
                  fontSize={isSel ? '13.5' : '12'}
                  fontWeight="900"
                >
                  {lang === 'id' ? b.name.id : b.name.en}
                </text>
              </g>
            );
          })}

          {/* Bottom Summary Ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '🪐 Urutan Planet: Me-Ve-Bu-Ma (Dalam Berbatu) • Sabuk Asteroid • Ju-Sa-U-Nep (Luar Raksasa) — Dijaga Gravitasi Matahari!'
              : '🪐 Planet Order: Mercury-Venus-Earth-Mars (Rocky) • Asteroid Belt • Jupiter-Saturn-Uranus-Neptune (Giants) — Held by Sun’s Gravity!'}
          </text>
        </svg>
      </div>

      {/* Interactive Planet Data Strip */}
      <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs sm:text-sm font-semibold text-[#1F2933]">
            <span className="font-fun font-bold text-[#D95B24] mr-1.5">
              🪐 {lang === 'id' ? cur.name.id : cur.name.en} ({lang === 'id' ? cur.tag.id : cur.tag.en}):
            </span>
            <Bi inline lang={lang} text={cur.fact} />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {order.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSelected(k)}
              className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                selected === k ? 'bg-[#EE7B24] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
              }`}
            >
              {lang === 'id' ? BODIES[k].name.id : BODIES[k].name.en}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 34. CHAPTER 11 — 3D SOLAR VS LUNAR ECLIPSE & UMBRA/PENUMBRA SIMULATOR
// =========================================================================
const SpaceEclipses3DDiagram: React.FC<{ lang: LangMode }> = ({ lang }) => {
  const [eclipse, setEclipse] = useState<'solar' | 'lunar'>('solar');

  return (
    <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-fun font-bold text-xs uppercase text-[#1D3E63]">
          🌑 <Bi inline lang={lang} text={{ en: '3D Eclipse Ray & Umbra/Penumbra Simulator — Switch Mode!', id: 'Simulator 3D Sinar Gerhana & Umbra/Penumbra — Pilih Jenisnya!' }} />
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setEclipse('solar')}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              eclipse === 'solar' ? 'bg-[#EE7B24] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF0DB]'
            }`}
          >
            🌑 {lang === 'id' ? '1. Gerhana Matahari (M–B–Bu)' : '1. Solar Eclipse (S–M–E)'}
          </button>
          <button
            type="button"
            onClick={() => setEclipse('lunar')}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              eclipse === 'lunar' ? 'bg-[#991B1B] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-white hover:bg-[#FEE2E2]'
            }`}
          >
            🌕 {lang === 'id' ? '2. Gerhana Bulan (M–Bu–B)' : '2. Lunar Eclipse (S–E–M)'}
          </button>
        </div>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-[#1F2933] bg-[#070D1D] shadow-inner">
        <svg viewBox="0 0 1000 562" className="w-full h-auto block select-none">
          <defs>
            <radialGradient id="eclSun3d" cx="45%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="60%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
            <radialGradient id="eclEarth3d" cx="35%" cy="35%" r="68%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="60%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="1000" height="562" fill="#070D1D" />

          {/* Top Title Pill */}
          <rect x="176" y="10" width="648" height="36" rx="18" fill="#FFFDF7" stroke={eclipse === 'solar' ? '#F59E0B' : '#EF4444'} strokeWidth="2.8" />
          <text x="500" y="34" textAnchor="middle" fill={eclipse === 'solar' ? '#9A3412' : '#991B1B'} fontSize="15.5" fontWeight="900">
            {eclipse === 'solar'
              ? lang === 'id' ? '🌑 GERHANA MATAHARI: MATAHARI — BULAN — BUMI (SIANG)' : '🌑 SOLAR ECLIPSE: SUN — MOON — EARTH (DAYTIME)'
              : lang === 'id' ? '🌕 GERHANA BULAN: MATAHARI — BUMI — BULAN (MALAM)' : '🌕 LUNAR ECLIPSE: SUN — EARTH — MOON (NIGHTTIME)'}
          </text>

          {/* BLAZING SUN ON FAR LEFT */}
          <circle cx="136" cy="282" r="96" fill="url(#eclSun3d)" stroke="#FEF08A" strokeWidth="4" />
          <text x="136" y="290" textAnchor="middle" fill="#7C2D12" fontSize="22" fontWeight="900">☀️ SUN</text>

          {eclipse === 'solar' ? (
            <g>
              {/* Outer PENUMBRA Light-Shadow Cone */}
              <polygon points="136,186 500,248 804,132 804,432 500,316 136,378" fill="#64748B" fillOpacity="0.22" />
              {/* Inner Pitch-Black UMBRA Cone Reaching Earth */}
              <polygon points="500,248 756,274 756,290 500,316" fill="#020617" fillOpacity="0.92" stroke="#F87171" strokeWidth="2" />
              {/* Crisp Straight Golden Sunlight Ray Lines */}
              <line x1="136" y1="186" x2="778" y2="282" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.82" />
              <line x1="136" y1="378" x2="778" y2="282" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.82" />

              {/* MOON IN THE MIDDLE (NEW MOON) */}
              <circle cx="500" cy="282" r="34" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="2.5" />
              <path d="M500,248 A34,34 0 0,1 500,316 Z" fill="#1E293B" />

              {/* PLANET EARTH ON RIGHT */}
              <circle cx="818" cy="282" r="92" fill="url(#eclEarth3d)" stroke="#7DD3FC" strokeWidth="3" />
              <ellipse cx="798" cy="242" rx="34" ry="22" fill="#22C55E" opacity="0.82" />
              <ellipse cx="836" cy="316" rx="28" ry="20" fill="#16A34A" opacity="0.8" />
              {/* Tiny Dark Total-Eclipse Umbra Spot on Earth! */}
              <circle cx="732" cy="282" r="14" fill="#020617" stroke="#EF4444" strokeWidth="2.5" />

              {/* Clean Non-Overlapping Labels */}
              <rect x="348" y="164" width="212" height="36" rx="14" fill="#1E293B" stroke="#CBD5E1" strokeWidth="2" />
              <text x="454" y="187" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900">
                🌑 {lang === 'id' ? 'Bulan (Fase Bulan Baru)' : 'Moon (New Moon)'}
              </text>

              <rect x="516" y="352" width="204" height="44" rx="12" fill="#7F1D1D" stroke="#F87171" strokeWidth="2" />
              <text x="618" y="371" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
                UMBRA ({lang === 'id' ? 'Total!' : 'Total!'})
              </text>
              <text x="618" y="388" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">
                {lang === 'id' ? 'Bayangan inti paling gelap' : 'Darkest central shadow'}
              </text>

              <rect x="618" y="102" width="204" height="42" rx="12" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
              <text x="720" y="120" textAnchor="middle" fill="#E2E8F0" fontSize="12.5" fontWeight="900">
                PENUMBRA ({lang === 'id' ? 'Sebagian' : 'Partial'})
              </text>
              <text x="720" y="136" textAnchor="middle" fill="#94A3B8" fontSize="10.8" fontWeight="700">
                {lang === 'id' ? 'Bayangan kabur luar' : 'Outer lighter shadow'}
              </text>

              <rect x="708" y="408" width="234" height="40" rx="14" fill="#78350F" stroke="#FACC15" strokeWidth="2" />
              <text x="825" y="433" textAnchor="middle" fill="#FEF08A" fontSize="12.5" fontWeight="900">
                ⚠️ {lang === 'id' ? 'Wajib Kacamata Gerhana!' : 'Use ISO Eclipse Glasses!'}
              </text>
            </g>
          ) : (
            <g>
              {/* Outer PENUMBRA Cone Behind Earth */}
              <polygon points="136,186 492,196 894,94 894,470 492,368 136,378" fill="#64748B" fillOpacity="0.22" />
              {/* Huge Dark UMBRA Cone Cast By Earth Across the Moon */}
              <polygon points="492,196 896,244 896,320 492,368" fill="#020617" fillOpacity="0.92" stroke="#F87171" strokeWidth="2" />
              {/* Straight Golden Rays Passing Earth */}
              <line x1="136" y1="186" x2="896" y2="244" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.82" />
              <line x1="136" y1="378" x2="896" y2="320" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.82" />

              {/* PLANET EARTH IN THE MIDDLE */}
              <circle cx="492" cy="282" r="86" fill="url(#eclEarth3d)" stroke="#7DD3FC" strokeWidth="3" />
              <ellipse cx="472" cy="246" rx="30" ry="20" fill="#22C55E" opacity="0.85" />
              <path d="M492,196 A86,86 0 0,1 492,368 Z" fill="#0F172A" fillOpacity="0.62" />

              {/* COPPER-RED FULL “BLOOD MOON” INSIDE EARTH'S UMBRA! */}
              <circle cx="806" cy="282" r="38" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="3.5" />
              <circle cx="796" cy="272" r="10" fill="#991B1B" opacity="0.7" />
              <circle cx="820" cy="296" r="8" fill="#7F1D1D" opacity="0.7" />

              {/* Clean Non-Overlapping Labels */}
              <rect x="378" y="114" width="228" height="36" rx="14" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" />
              <text x="492" y="137" textAnchor="middle" fill="#BAE6FD" fontSize="13.5" fontWeight="900">
                🌍 {lang === 'id' ? 'Bumi di Tengah (Penghalang)' : 'Earth Blocks Sunlight'}
              </text>

              <rect x="692" y="140" width="234" height="44" rx="12" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="2" />
              <text x="809" y="159" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
                🌕 {lang === 'id' ? 'Bulan Merah (Purnama)' : 'Red “Blood Moon” (Full)'}
              </text>
              <text x="809" y="176" textAnchor="middle" fill="#FECACA" fontSize="11" fontWeight="700">
                {lang === 'id' ? 'Masuk Umbra Bumi!' : 'Inside Earth’s Umbra!'}
              </text>

              <rect x="678" y="408" width="256" height="40" rx="14" fill="#14532D" stroke="#4ADE80" strokeWidth="2" />
              <text x="806" y="433" textAnchor="middle" fill="#BBF7D0" fontSize="12.5" fontWeight="900">
                ✅ {lang === 'id' ? '100% Aman Dilihat Langsung!' : '100% Safe With Naked Eyes!'}
              </text>
            </g>
          )}

          {/* Bottom Summary Ribbon */}
          <rect x="24" y="512" width="952" height="38" rx="19" fill="#1E293B" stroke="#FACC15" strokeWidth="1.8" />
          <text x="500" y="536" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="800">
            {lang === 'id'
              ? '🌑 Ingat Rumusnya: Gerhana Matahari = M–B–Bu (Siang) • Gerhana Bulan = M–Bu–B (Malam Purnama)!'
              : '🌑 Easy Formula: Solar Eclipse = Sun–Moon–Earth (Day) • Lunar Eclipse = Sun–Earth–Moon (Full Moon Night)!'}
          </text>
        </svg>
      </div>
    </div>
  );
};

export const ChapterDiagram: React.FC<DiagramProps> = ({ diagramId, lang }) => {
  switch (diagramId) {
    case 'plant-organs-types':
      return <PlantOrgansTypesDiagram lang={lang} />;
    case 'leaf-photosynthesis-3d':
      return <LeafPhotosynthesisCutaway lang={lang} />;
    case 'flower-anatomy':
      return <FlowerAnatomyDiagram lang={lang} />;
    case 'plant-life-cycle':
      return <PlantLifeCycleDiagram lang={lang} />;
    case 'matter-particles-3d':
      return <MatterParticles3DDiagram lang={lang} />;
    case 'matter-phase-triangle-3d':
      return <MatterPhaseTriangleDiagram lang={lang} />;
    case 'matter-dissolve-filter-3d':
      return <MatterDissolveFilterDiagram lang={lang} />;
    case 'forces-arrows-3d':
      return <ForcesArrows3DDiagram lang={lang} />;
    case 'forces-gravity-moon-3d':
      return <ForcesGravityMoonDiagram lang={lang} />;
    case 'forces-buoyancy-3d':
      return <ForcesBuoyancy3DDiagram lang={lang} />;
    case 'culture-houses-3d':
      return <CultureHouses3DDiagram lang={lang} />;
    case 'economy-needs-pyramid-3d':
      return <EconomyNeedsPyramid3DDiagram lang={lang} />;
    case 'economy-supply-chain-3d':
      return <EconomySupplyChain3DDiagram lang={lang} />;
    case 'light-mirrors-periscope-3d':
      return <LightMirrorsPeriscope3DDiagram lang={lang} />;
    case 'light-refraction-prism-3d':
      return <LightRefractionPrism3DDiagram lang={lang} />;
    case 'light-eye-cutaway-3d':
      return <LightEyeCutaway3DDiagram lang={lang} />;
    case 'sound-pitch-volume-3d':
      return <SoundPitchVolume3DDiagram lang={lang} />;
    case 'sound-echo-studio-3d':
      return <SoundEchoStudio3DDiagram lang={lang} />;
    case 'sound-ear-cutaway-3d':
      return <SoundEarCutaway3DDiagram lang={lang} />;
    case 'eco-foodweb-3d':
      return <EcoFoodWeb3DDiagram lang={lang} />;
    case 'eco-symbiosis-3d':
      return <EcoSymbiosis3DDiagram lang={lang} />;
    case 'eco-watercycle-3d':
      return <EcoWaterCycle3DDiagram lang={lang} />;
    case 'mag-earth-field-3d':
      return <MagEarthField3DDiagram lang={lang} />;
    case 'mag-3ways-3d':
      return <Mag3Ways3DDiagram lang={lang} />;
    case 'mag-electromagnet-3d':
      return <MagElectromagnet3DDiagram lang={lang} />;
    case 'body-lungs-cutaway-3d':
      return <BodyLungsCutaway3DDiagram lang={lang} />;
    case 'body-digestive-cutaway-3d':
      return <BodyDigestiveCutaway3DDiagram lang={lang} />;
    case 'body-heart-cutaway-3d':
      return <BodyHeartCutaway3DDiagram lang={lang} />;
    case 'elec-cable-cutaway-3d':
      return <ElecCableCutaway3DDiagram lang={lang} />;
    case 'elec-symbols-3d':
      return <ElecSymbols3DDiagram lang={lang} />;
    case 'elec-series-parallel-3d':
      return <ElecSeriesParallel3DDiagram lang={lang} />;
    case 'space-heat-thermos-3d':
      return <SpaceHeatThermos3DDiagram lang={lang} />;
    case 'space-solar-system-3d':
      return <SpaceSolarSystem3DDiagram lang={lang} />;
    case 'space-eclipses-3d':
      return <SpaceEclipses3DDiagram lang={lang} />;
    case 'indo-biodiversity-3d':
      return <IndoBiodiversity3DDiagram lang={lang} />;
    case 'indo-history-3d':
      return <IndoHistory3DDiagram lang={lang} />;
    case 'world-continents-3d':
      return <WorldContinents3DDiagram lang={lang} />;
    default:
      return null;
  }
};
