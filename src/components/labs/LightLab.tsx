import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';

interface LightLabProps {
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}

type OpticsMode = 'shadow' | 'mirror' | 'prism' | 'pupil';
type MatType = 'opaque' | 'translucent' | 'transparent';

export const LightLab: React.FC<LightLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [mode, setMode] = useState<OpticsMode>('shadow');
  const [distance, setDistance] = useState(25); // 10..48 cm from torch
  const [material, setMaterial] = useState<MatType>('opaque');
  const [mirrorAngle, setMirrorAngle] = useState(35); // 15..70 deg
  const [prismOn, setPrismOn] = useState(true);
  const [roomLight, setRoomLight] = useState(70); // 10..100 % brightness for Pupil Reflex!

  // Shadow height calculation (closer to torch = bigger shadow!)
  const puppetX = 128 + distance * 7.4;
  const shadowHeight = Math.round(240 - distance * 3.1);
  const shadowOpacity = material === 'opaque' ? 0.92 : material === 'translucent' ? 0.35 : 0.06;

  // Mirror geometry
  const rad = (mirrorAngle * Math.PI) / 180;
  const rayLen = 152;
  const hitX = 350;
  const hitY = 186;
  const inX = hitX - Math.sin(rad) * rayLen;
  const inY = hitY - Math.cos(rad) * rayLen;
  const outX = hitX + Math.sin(rad) * rayLen;
  const outY = hitY - Math.cos(rad) * rayLen;

  // Dynamic Pupil radius (Dark 10% -> wide 34px, Bright 100% -> tiny 11px!)
  const pupilR = Math.round(37 - roomLight * 0.26);

  const quests = [
    {
      id: 'light-q1',
      title: { en: 'Cast a GIANT Shadow (≤ 15 cm)', id: 'Buat Bayangan RAKSASA (≤ 15 cm)' },
      hint: { en: 'In Shadows mode, pick Opaque and slide distance to 15 cm or closer!', id: 'Di mode Bayangan, pilih Opak lalu geser jarak ke 15 cm atau lebih dekat!' },
      achieved: mode === 'shadow' && material === 'opaque' && distance <= 15,
    },
    {
      id: 'light-q2',
      title: { en: 'Make the Shadow Vanish Completely', id: 'Hilangkan Bayangan Sepenuhnya' },
      hint: { en: 'Swap the object to a Transparent (Glass) material!', id: 'Ganti benda menjadi bahan Bening (Kaca Transparan)!' },
      achieved: mode === 'shadow' && material === 'transparent',
    },
    {
      id: 'light-q3',
      title: { en: 'Split White Light into a Rainbow', id: 'Uraikan Cahaya Putih Jadi Pelangi' },
      hint: { en: 'Switch to the 🌈 Prism tab with the Torch turned ON!', id: 'Pindah ke tab 🌈 Prisma dengan Senter menyala (ON)!' },
      achieved: mode === 'prism' && prismOn,
    },
  ];

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#FFF8D6] text-[#9A6500] border border-[#E5A910]">
            🌈 <Bi inline lang={lang} text={{ en: '4-in-1 3D Optics, Prism & Human Eye Studio', id: 'Studio 3D Cahaya, Prisma & Mata 4-in-1' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Test Shadows, Mirrors, Rainbows & Live Pupil Reflex!', id: 'Uji Bayangan, Cermin, Pelangi & Refleks Pupil Mata!' }} />
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'shadow', label: { en: '🔦 Shadows', id: '🔦 Bayangan' } },
            { id: 'mirror', label: { en: '🪞 Mirror Law', id: '🪞 Cermin' } },
            { id: 'prism', label: { en: '🌈 Prism', id: '🌈 Prisma' } },
            { id: 'pupil', label: { en: '👁️ Pupil Reflex', id: '👁️ Refleks Pupil' } },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => { setMode(tab.id as OpticsMode); onInteract?.(); }}
              className={`px-3 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#2A343D] cursor-pointer transition ${
                mode === tab.id ? 'bg-[#F7CB3D] text-[#1F2933] shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF8D6]'
              }`}
            >
              {lang === 'id' ? tab.label.id : tab.label.en}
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

      {/* MODE 1: 3D SHADOWS & MATERIALS BENCH */}
      {mode === 'shadow' && (
        <>
          <div className="rounded-2xl border-2 border-[#2A343D] bg-gradient-to-b from-[#0F1B2B] to-[#1D2F45] p-3 overflow-hidden">
            <svg viewBox="0 0 700 245" className="w-full h-auto select-none">
              <defs>
                <linearGradient id="torchBody3d" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FDBA74" />
                  <stop offset="50%" stopColor="#EA580C" />
                  <stop offset="100%" stopColor="#9A3412" />
                </linearGradient>
                <linearGradient id="lightBeam3d" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#FCE068" stopOpacity="0.14" />
                </linearGradient>
                <linearGradient id="opaqueBlock3d" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F97316" />
                  <stop offset="65%" stopColor="#C2410C" />
                  <stop offset="100%" stopColor="#7C2D12" />
                </linearGradient>
              </defs>

              {/* 3D Lab Table Floor */}
              <polygon points="10,206 690,206 700,242 0,242" fill="#26384E" stroke="#334155" strokeWidth="1.5" />

              {/* Volumetric Light Cone */}
              <polygon
                points={`104,116 616,${116 - shadowHeight / 2 - 22} 616,${116 + shadowHeight / 2 + 22}`}
                fill="url(#lightBeam3d)"
              />
              {/* Straight light ray guides */}
              <line x1="104" y1="116" x2="616" y2={116 - shadowHeight / 2} stroke="#FDE047" strokeWidth="2" strokeDasharray="6 5" opacity="0.85" />
              <line x1="104" y1="116" x2="616" y2={116 + shadowHeight / 2} stroke="#FDE047" strokeWidth="2" strokeDasharray="6 5" opacity="0.85" />

              {/* 3D Sculpted Flashlight on Stand */}
              <rect x="44" y="132" width="12" height="74" rx="4" fill="#64748B" />
              <ellipse cx="50" cy="208" rx="22" ry="6" fill="#475569" />
              <rect x="20" y="99" width="68" height="34" rx="8" fill="url(#torchBody3d)" stroke="#FFF" strokeWidth="1.8" />
              <polygon points="88,94 106,86 106,146 88,138" fill="#FACC15" stroke="#FFF" strokeWidth="2" />
              <ellipse cx="106" cy="116" rx="4" ry="28" fill="#FEF9C3" />
              <text x="54" y="229" textAnchor="middle" fill="#FCE068" fontSize="11.5" fontWeight="800">Torch / Senter</text>

              {/* Movable 3D Test Block */}
              <g transform={`translate(${puppetX}, 74)`}>
                <line x1="0" y1="84" x2="0" y2="134" stroke="#94A3B8" strokeWidth="4" />
                <ellipse cx="0" cy="134" rx="18" ry="5" fill="#475569" />
                <rect
                  x="-14"
                  y="0"
                  width="28"
                  height="86"
                  rx="6"
                  fill={material === 'opaque' ? 'url(#opaqueBlock3d)' : material === 'translucent' ? '#93C5FD' : '#E0F2FE'}
                  fillOpacity={material === 'opaque' ? 1 : material === 'translucent' ? 0.55 : 0.2}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <rect x="-26" y="-28" width="52" height="20" rx="10" fill="#1E293B" stroke="#F7CB3D" strokeWidth="1.5" />
                <text x="0" y="-14" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="900">
                  {distance} cm
                </text>
              </g>

              {/* 3D White Projection Screen */}
              <rect x="614" y="14" width="22" height="204" rx="5" fill="#FAF5E8" stroke="#F7CB3D" strokeWidth="2.2" />
              {/* Cast Shadow */}
              <rect
                x="617"
                y={Math.max(18, 116 - shadowHeight / 2)}
                width="16"
                height={Math.min(196, shadowHeight)}
                rx="3"
                fill="#090E16"
                opacity={shadowOpacity}
              />
              <text x="666" y="114" textAnchor="middle" fill="#FAF5E8" fontSize="13" fontWeight="900">
                {material === 'transparent' ? '0 cm' : `${Math.round(shadowHeight * 0.25)} cm`}
              </text>
              <text x="666" y="131" textAnchor="middle" fill="#9EC8DB" fontSize="10.5" fontWeight="700">
                Shadow
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#FFF8D6] border-2 border-[#2A343D] p-4">
              <label className="block font-fun font-bold text-sm mb-2">
                📏 <Bi inline lang={lang} text={{ en: `Distance from Torch: ${distance} cm`, id: `Jarak dari Senter: ${distance} cm` }} />
              </label>
              <input
                type="range"
                min={10}
                max={48}
                value={distance}
                onChange={(e) => { setDistance(Number(e.target.value)); onInteract?.(); }}
                className="w-full accent-[#E59819] cursor-pointer"
              />
              <p className="text-xs font-semibold mt-2 text-[#7A4D00]">
                <Bi inline lang={lang} text={{
                  en: distance < 22 ? 'Super close to torch → GIANT shadow!' : distance > 36 ? 'Far from torch → SMALLER sharp shadow!' : 'Medium distance → Medium shadow!',
                  id: distance < 22 ? 'Sangat dekat senter → Bayangan RAKSASA!' : distance > 36 ? 'Jauh dari senter → Bayangan LEBIH KECIL!' : 'Jarak sedang → Bayangan sedang!',
                }} />
              </p>
            </div>

            <div className="rounded-xl bg-[#EEF6FA] border-2 border-[#2A343D] p-4">
              <label className="block font-fun font-bold text-sm mb-2">
                🧱 <Bi inline lang={lang} text={{ en: 'Swap Object Material:', id: 'Ganti Bahan Benda:' }} />
              </label>
              <div className="grid grid-cols-3 gap-2">
                {([
                  { id: 'opaque', en: 'Opaque (Wood)', idL: 'Opak (Kayu)' },
                  { id: 'translucent', en: 'Translucent (Frosted)', idL: 'Buram (Kaca Es)' },
                  { id: 'transparent', en: 'Transparent (Glass)', idL: 'Bening (Kaca)' },
                ] as const).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => { setMaterial(m.id); onInteract?.(); }}
                    className={`p-2 min-h-[40px] rounded-xl text-xs font-fun font-bold border-2 border-[#2A343D] cursor-pointer ${
                      material === m.id ? 'bg-[#224E7A] text-white' : 'bg-white hover:bg-[#DCEEF7]'
                    }`}
                  >
                    {lang === 'id' ? m.idL : m.en}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* MODE 2: 3D MIRROR LAW OF REFLECTION */}
      {mode === 'mirror' && (
        <>
          <div className="rounded-2xl border-2 border-[#2A343D] bg-gradient-to-b from-[#0F1B2B] to-[#1D2F45] p-3">
            <svg viewBox="0 0 700 240" className="w-full h-auto select-none">
              <defs>
                <linearGradient id="mirrorGlass3d" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#94A3B8" />
                  <stop offset="35%" stopColor="#E0F2FE" />
                  <stop offset="55%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#64748B" />
                </linearGradient>
              </defs>
              {/* Normal line */}
              <line x1={hitX} y1="26" x2={hitX} y2={hitY} stroke="#9EC8DB" strokeWidth="2.2" strokeDasharray="6 6" />
              <text x={hitX} y="18" textAnchor="middle" fill="#9EC8DB" fontSize="12" fontWeight="800">Normal Line (90°)</text>

              {/* Protractor Arc */}
              <path d={`M ${hitX - 88} ${hitY} A 88 88 0 0 1 ${hitX + 88} ${hitY}`} fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="2" />

              {/* Incoming Ray */}
              <line x1={inX} y1={inY} x2={hitX} y2={hitY} stroke="#F7CB3D" strokeWidth="6" strokeLinecap="round" />
              <circle cx={inX} cy={inY} r="11" fill="#EE7B24" stroke="#FFF" strokeWidth="2" />
              <rect x={Math.max(12, inX - 64)} y={Math.max(8, inY - 34)} width="112" height="22" rx="11" fill="#1E293B" stroke="#F7CB3D" strokeWidth="1.5" />
              <text x={Math.max(12, inX - 64) + 56} y={Math.max(8, inY - 34) + 15} textAnchor="middle" fill="#FEF08A" fontSize="11.5" fontWeight="900">
                Incident {mirrorAngle}°
              </text>

              {/* Reflected Ray */}
              <line x1={hitX} y1={hitY} x2={outX} y2={outY} stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
              <circle cx={outX} cy={outY} r="9" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
              <rect x={Math.min(576, outX - 48)} y={Math.max(8, outY - 34)} width="112" height="22" rx="11" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
              <text x={Math.min(576, outX - 48) + 56} y={Math.max(8, outY - 34) + 15} textAnchor="middle" fill="#7DD3FC" fontSize="11.5" fontWeight="900">
                Reflected {mirrorAngle}°
              </text>

              {/* Hit Sparkle */}
              <circle cx={hitX} cy={hitY} r="7" fill="#FFFFFF" />

              {/* 3D Beveled Plane Mirror */}
              <rect x="160" y={hitY} width="380" height="16" rx="4" fill="url(#mirrorGlass3d)" stroke="#FFFFFF" strokeWidth="2" />
              <rect x="160" y={hitY + 16} width="380" height="8" rx="2" fill="#334155" />
              <text x="350" y="230" textAnchor="middle" fill="#FAF5E8" fontSize="13" fontWeight="800">
                🪞 Flat Plane Mirror / Cermin Datar (∠i = ∠r)
              </text>
            </svg>
          </div>
          <div className="rounded-xl bg-[#FFF8D6] border-2 border-[#2A343D] p-4 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 w-full">
              <label className="block font-fun font-bold text-sm mb-2">
                📐 <Bi inline lang={lang} text={{ en: `Adjust Incoming Angle: ${mirrorAngle}°`, id: `Atur Sudut Datang: ${mirrorAngle}°` }} />
              </label>
              <input
                type="range"
                min={15}
                max={70}
                value={mirrorAngle}
                onChange={(e) => { setMirrorAngle(Number(e.target.value)); onInteract?.(); }}
                className="w-full accent-[#224E7A] cursor-pointer"
              />
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-white border-2 border-[#2A343D] font-fun font-bold text-sm text-[#1D476E]">
              Angle In ({mirrorAngle}°) = Angle Out ({mirrorAngle}°) ✨
            </div>
          </div>
        </>
      )}

      {/* MODE 3: 3D CRYSTAL PRISM RAINBOW */}
      {mode === 'prism' && (
        <>
          <div className="rounded-2xl border-2 border-[#2A343D] bg-gradient-to-b from-[#0B1220] to-[#162235] p-3">
            <svg viewBox="0 0 700 240" className="w-full h-auto select-none">
              <defs>
                <linearGradient id="crystalPrism3d" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
                  <stop offset="45%" stopColor="#BAE6FD" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.45" />
                </linearGradient>
              </defs>

              {/* Flashlight */}
              <rect x="24" y="106" width="76" height="32" rx="7" fill="#EA580C" stroke="#FFF" strokeWidth="2" />
              {prismOn && (
                <>
                  {/* White Light Beam */}
                  <polygon points="100,115 292,108 292,134 100,129" fill="#FFFFFF" opacity="0.95" />
                  {/* Rainbow Dispersion Rays */}
                  {[
                    { color: '#EF4444', y: 38, en: 'Red', id: 'Merah' },
                    { color: '#F97316', y: 63, en: 'Orange', id: 'Jingga' },
                    { color: '#FACC15', y: 88, en: 'Yellow', id: 'Kuning' },
                    { color: '#22C55E', y: 113, en: 'Green', id: 'Hijau' },
                    { color: '#3B82F6', y: 138, en: 'Blue', id: 'Biru' },
                    { color: '#6366F1', y: 163, en: 'Indigo', id: 'Nila' },
                    { color: '#A855F7', y: 188, en: 'Violet', id: 'Ungu' },
                  ].map((band) => (
                    <g key={band.en}>
                      <polygon
                        points={`342,118 588,${band.y - 8} 588,${band.y + 12} 342,126`}
                        fill={band.color}
                        opacity="0.9"
                      />
                      <text x="598" y={band.y + 6} fill={band.color} fontSize="12.5" fontWeight="900">
                        {lang === 'id' ? band.id : band.en}
                      </text>
                    </g>
                  ))}
                </>
              )}
              {/* 3D Faceted Glass Triangle Prism */}
              <polygon points="320,48 248,188 392,188" fill="url(#crystalPrism3d)" stroke="#FFFFFF" strokeWidth="3.2" />
              <line x1="320" y1="48" x2="338" y2="188" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.45" />
              <text x="320" y="216" textAnchor="middle" fill="#FAF5E8" fontSize="13" fontWeight="800">
                💎 3D Glass Prism / Prisma Kaca
              </text>
            </svg>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#FFF8D6] border-2 border-[#2A343D] p-4">
            <p className="text-sm font-bold">
              🌈 <Bi inline lang={lang} text={{
                en: 'White light splits into ROYGBIV because each color refracts slightly differently inside glass!',
                id: 'Cahaya putih terurai menjadi Me-Ji-Ku-Hi-Bi-Ni-U karena tiap warna membelok sedikit berbeda di kaca!',
              }} />
            </p>
            <button
              type="button"
              onClick={() => { setPrismOn(!prismOn); onInteract?.(); }}
              className="px-4 py-2 min-h-[42px] rounded-xl bg-[#EE7B24] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
            >
              {prismOn ? '🔦 Torch ON' : '⚫ Torch OFF'}
            </button>
          </div>
        </>
      )}

      {/* MODE 4: INTERACTIVE 3D HUMAN EYE PUPIL REFLEX SIMULATOR (MERDEKA TOPIK B!) */}
      {mode === 'pupil' && (
        <>
          <div
            className="rounded-2xl border-2 border-[#2A343D] p-4 transition-colors duration-300"
            style={{
              background: `linear-gradient(180deg, hsl(208, 65%, ${12 + roomLight * 0.72}%) 0%, hsl(45, 70%, ${18 + roomLight * 0.74}%) 100%)`,
            }}
          >
            <svg viewBox="0 0 700 225" className="w-full h-auto select-none">
              <defs>
                <radialGradient id="iris3d" cx="38%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="55%" stopColor="#1D4ED8" />
                  <stop offset="100%" stopColor="#1E3A8A" />
                </radialGradient>
                <radialGradient id="sclera3d" cx="50%" cy="45%" r="58%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="85%" stopColor="#F1F5F9" />
                  <stop offset="100%" stopColor="#CBD5E1" />
                </radialGradient>
              </defs>

              {/* Left Ambient Sun / Moon Indicator */}
              <circle cx="95" cy="112" r={20 + roomLight * 0.2} fill={roomLight > 55 ? '#FACC15' : '#94A3B8'} opacity="0.92" />
              <text x="95" y="182" textAnchor="middle" fill={roomLight > 55 ? '#1F2933' : '#F8FAFC'} fontSize="13" fontWeight="900">
                {roomLight > 70 ? '☀️ Bright Sun' : roomLight < 35 ? '🌙 Dim Room' : '💡 Normal Room'}
              </text>

              {/* Friendly 3D Stylized Eye Front View */}
              <path
                d="M210,112 Q350,18 490,112 Q350,206 210,112 Z"
                fill="url(#sclera3d)"
                stroke="#1F2933"
                strokeWidth="4"
              />
              {/* Sapphire Blue Iris Ring */}
              <circle cx="350" cy="112" r="56" fill="url(#iris3d)" stroke="#1E293B" strokeWidth="3" />
              {/* Dynamic Dark Pupil Opening */}
              <circle
                cx="350"
                cy="112"
                r={pupilR}
                fill="#090D16"
                style={{ transition: 'r 0.25s ease-out' }}
              />
              {/* Glossy Cornea Catchlight */}
              <circle cx="332" cy="94" r="10" fill="#FFFFFF" opacity="0.88" />
              <circle cx="368" cy="126" r="4.5" fill="#FFFFFF" opacity="0.65" />

              {/* Right Live Readout Badge */}
              <rect x="520" y="64" width="164" height="96" rx="16" fill="#FFFDF7" fillOpacity="0.95" stroke="#1F2933" strokeWidth="2.5" />
              <text x="602" y="90" textAnchor="middle" fill="#1D476E" fontSize="12" fontWeight="900">
                {lang === 'id' ? 'UKURAN PUPIL' : 'PUPIL SIZE'}
              </text>
              <text x="602" y="122" textAnchor="middle" fill="#D95B24" fontSize="22" fontWeight="900">
                {roomLight > 70 ? (lang === 'id' ? 'Kecil' : 'Small') : roomLight < 35 ? (lang === 'id' ? 'Lebar!' : 'Wide!') : (lang === 'id' ? 'Sedang' : 'Medium')}
              </text>
              <text x="602" y="144" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="800">
                {lang === 'id' ? `Cahaya: ${roomLight}%` : `Light: ${roomLight}%`}
              </text>
            </svg>
          </div>

          <div className="rounded-xl bg-[#FFF8D6] border-2 border-[#2A343D] p-4 space-y-2">
            <label className="block font-fun font-bold text-sm">
              ☀️ <Bi inline lang={lang} text={{ en: `Adjust Room Light Brightness: ${roomLight}%`, id: `Atur Kecerahan Cahaya Ruangan: ${roomLight}%` }} />
            </label>
            <input
              type="range"
              min={10}
              max={100}
              value={roomLight}
              onChange={(e) => { setRoomLight(Number(e.target.value)); onInteract?.(); }}
              className="w-full accent-[#EE7B24] cursor-pointer"
            />
            <p className="text-xs sm:text-sm font-bold text-[#1D476E]">
              <Bi inline lang={lang} text={{
                en: roomLight > 70
                  ? '☀️ Bright light! Your Iris contracts to SHRINK the pupil so harsh rays do not dazzle your retina!'
                  : roomLight < 35
                  ? '🌙 Dim room! Your Iris opens to WIDEN the pupil so extra light enters and helps you see!'
                  : '💡 Balanced lighting — comfortable medium pupil size for reading!',
                id: roomLight > 70
                  ? '☀️ Cahaya terang! Iris mengecilkan pupil agar sinar menyilaukan tidak merusak retina!'
                  : roomLight < 35
                  ? '🌙 Ruangan redup! Iris melebarkan pupil agar lebih banyak cahaya masuk membantu penglihatan!'
                  : '💡 Pencahayaan sedang — ukuran pupil nyaman untuk membaca!',
              }} />
            </p>
          </div>
        </>
      )}
    </div>
  );
};
