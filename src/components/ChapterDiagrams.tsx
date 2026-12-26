import React, { useState } from 'react';
import { LangMode } from '../types/curriculum';
import { Bi } from './CollageDecor';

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
    default:
      return null;
  }
};
