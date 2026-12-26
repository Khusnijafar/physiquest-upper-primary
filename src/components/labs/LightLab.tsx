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

type OpticsMode = 'shadow' | 'mirror' | 'prism';
type MatType = 'opaque' | 'translucent' | 'transparent';

export const LightLab: React.FC<LightLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [mode, setMode] = useState<OpticsMode>('shadow');
  const [distance, setDistance] = useState(25); // 10..48 cm from torch
  const [material, setMaterial] = useState<MatType>('opaque');
  const [mirrorAngle, setMirrorAngle] = useState(35); // 15..70 deg
  const [prismOn, setPrismOn] = useState(true);

  // Shadow height calculation (closer to torch = bigger shadow!)
  const puppetX = 125 + distance * 7.5;
  const shadowHeight = Math.round(240 - distance * 3.1);
  const shadowOpacity = material === 'opaque' ? 0.92 : material === 'translucent' ? 0.35 : 0.06;

  // Mirror geometry
  const rad = (mirrorAngle * Math.PI) / 180;
  const rayLen = 155;
  const hitX = 350;
  const hitY = 185;
  const inX = hitX - Math.sin(rad) * rayLen;
  const inY = hitY - Math.cos(rad) * rayLen;
  const outX = hitX + Math.sin(rad) * rayLen;
  const outY = hitY - Math.cos(rad) * rayLen;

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
            🌈 <Bi inline lang={lang} text={{ en: '3-in-1 Optics & Light Studio', id: 'Studio Cahaya & Optik 3-in-1' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Explore Shadows, Mirror Reflections & Rainbows!', id: 'Eksplorasi Bayangan, Cermin & Prisma Pelangi!' }} />
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'shadow', label: { en: '🔦 Shadows', id: '🔦 Bayangan' } },
            { id: 'mirror', label: { en: '🪞 Mirror Law', id: '🪞 Cermin' } },
            { id: 'prism', label: { en: '🌈 Prism', id: '🌈 Prisma' } },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setMode(tab.id as OpticsMode); onInteract?.(); }}
              className={`px-3.5 py-2 rounded-xl font-fun font-bold text-sm border-2 border-[#2A343D] cursor-pointer transition ${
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

      {/* MODE 1: SHADOWS & MATERIALS */}
      {mode === 'shadow' && (
        <>
          <div className="rounded-2xl border-2 border-[#2A343D] bg-[#1A283A] p-3 overflow-hidden">
            <svg viewBox="0 0 700 240" className="w-full h-auto select-none">
              {/* Light Cone */}
              <polygon
                points={`95,120 620,${120 - shadowHeight / 2 - 22} 620,${120 + shadowHeight / 2 + 22}`}
                fill="#FCE068"
                opacity="0.24"
              />
              {/* Straight light ray guides */}
              <line x1="95" y1="120" x2="620" y2={120 - shadowHeight / 2} stroke="#F7CB3D" strokeWidth="2" strokeDasharray="6 5" />
              <line x1="95" y1="120" x2="620" y2={120 + shadowHeight / 2} stroke="#F7CB3D" strokeWidth="2" strokeDasharray="6 5" />

              {/* Flashlight */}
              <rect x="24" y="104" width="66" height="32" rx="6" fill="#EE7B24" stroke="#FFF" strokeWidth="2" />
              <polygon points="90,99 104,92 104,148 90,141" fill="#F7CB3D" stroke="#FFF" strokeWidth="2" />
              <text x="56" y="156" textAnchor="middle" fill="#FCE068" fontSize="11" fontWeight="700">Torch / Senter</text>

              {/* Movable Test Object */}
              <g transform={`translate(${puppetX}, 78)`}>
                <rect
                  x="-12"
                  y="0"
                  width="24"
                  height="84"
                  rx="6"
                  fill={material === 'opaque' ? '#D95B24' : material === 'translucent' ? '#9EC8DB' : '#E0F7FF'}
                  fillOpacity={material === 'opaque' ? 1 : material === 'translucent' ? 0.55 : 0.22}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <text x="0" y="-10" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">
                  {distance} cm
                </text>
              </g>

              {/* White Screen */}
              <rect x="618" y="14" width="18" height="212" rx="4" fill="#FAF5E8" stroke="#F7CB3D" strokeWidth="2" />
              {/* Cast Shadow */}
              <rect
                x="620"
                y={Math.max(18, 120 - shadowHeight / 2)}
                width="14"
                height={Math.min(204, shadowHeight)}
                rx="3"
                fill="#0D141F"
                opacity={shadowOpacity}
              />
              <text x="664" y="124" textAnchor="middle" fill="#FAF5E8" fontSize="12" fontWeight="800">
                {material === 'transparent' ? '0 cm' : `${Math.round(shadowHeight * 0.25)} cm`}
              </text>
              <text x="664" y="140" textAnchor="middle" fill="#9EC8DB" fontSize="10" fontWeight="700">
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
                  { id: 'opaque', en: 'Opaque (Cardboard)', idL: 'Opak (Kardus)' },
                  { id: 'translucent', en: 'Translucent (Frosted)', idL: 'Buram (Kaca Es)' },
                  { id: 'transparent', en: 'Transparent (Glass)', idL: 'Bening (Kaca)' },
                ] as const).map((m) => (
                  <button
                    key={m.id}
                    onClick={() => { setMaterial(m.id); onInteract?.(); }}
                    className={`p-2 rounded-xl text-xs font-fun font-bold border-2 border-[#2A343D] cursor-pointer ${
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

      {/* MODE 2: MIRROR REFLECTION */}
      {mode === 'mirror' && (
        <>
          <div className="rounded-2xl border-2 border-[#2A343D] bg-[#1A283A] p-3">
            <svg viewBox="0 0 700 235" className="w-full h-auto select-none">
              {/* Normal line */}
              <line x1={hitX} y1="22" x2={hitX} y2={hitY} stroke="#9EC8DB" strokeWidth="2" strokeDasharray="6 6" />
              <text x={hitX} y="15" textAnchor="middle" fill="#9EC8DB" fontSize="12" fontWeight="700">Normal Line (90°)</text>

              {/* Protractor Arc */}
              <path d={`M ${hitX - 80} ${hitY} A 80 80 0 0 1 ${hitX + 80} ${hitY}`} fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" />

              {/* Incoming Ray */}
              <line x1={inX} y1={inY} x2={hitX} y2={hitY} stroke="#F7CB3D" strokeWidth="5" strokeLinecap="round" />
              <circle cx={inX} cy={inY} r="10" fill="#EE7B24" stroke="#FFF" strokeWidth="2" />
              <text x={inX - 10} y={inY - 14} textAnchor="middle" fill="#FCE068" fontSize="12" fontWeight="800">
                Incident {mirrorAngle}°
              </text>

              {/* Reflected Ray */}
              <line x1={hitX} y1={hitY} x2={outX} y2={outY} stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
              <circle cx={outX} cy={outY} r="8" fill="#38BDF8" />
              <text x={outX + 10} y={outY - 14} textAnchor="middle" fill="#7DD3FC" fontSize="12" fontWeight="800">
                Reflected {mirrorAngle}°
              </text>

              {/* Flat Plane Mirror */}
              <rect x="170" y={hitY} width="360" height="16" rx="4" fill="#CBE2EE" stroke="#FFFFFF" strokeWidth="2.5" />
              <text x="350" y="222" textAnchor="middle" fill="#FAF5E8" fontSize="13" fontWeight="800">
                🪞 Flat Plane Mirror / Cermin Datar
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

      {/* MODE 3: PRISM RAINBOW */}
      {mode === 'prism' && (
        <>
          <div className="rounded-2xl border-2 border-[#2A343D] bg-[#141F2E] p-3">
            <svg viewBox="0 0 700 235" className="w-full h-auto select-none">
              {/* Flashlight */}
              <rect x="28" y="106" width="76" height="32" rx="6" fill="#EE7B24" stroke="#FFF" strokeWidth="2" />
              {prismOn && (
                <>
                  {/* White Light Beam */}
                  <polygon points="104,114 295,108 295,134 104,130" fill="#FFFFFF" opacity="0.92" />
                  {/* Rainbow Dispersion Rays */}
                  {[
                    { color: '#EF4444', y: 42, en: 'Red', id: 'Merah' },
                    { color: '#F97316', y: 66, en: 'Orange', id: 'Jingga' },
                    { color: '#FACC15', y: 90, en: 'Yellow', id: 'Kuning' },
                    { color: '#22C55E', y: 114, en: 'Green', id: 'Hijau' },
                    { color: '#3B82F6', y: 138, en: 'Blue', id: 'Biru' },
                    { color: '#6366F1', y: 162, en: 'Indigo', id: 'Nila' },
                    { color: '#A855F7', y: 186, en: 'Violet', id: 'Ungu' },
                  ].map((band) => (
                    <g key={band.en}>
                      <polygon
                        points={`342,118 595,${band.y - 8} 595,${band.y + 12} 342,126`}
                        fill={band.color}
                        opacity="0.88"
                      />
                      <text x="606" y={band.y + 6} fill={band.color} fontSize="12" fontWeight="800">
                        {lang === 'id' ? band.id : band.en}
                      </text>
                    </g>
                  ))}
                </>
              )}
              {/* Glass Triangle Prism */}
              <polygon points="320,52 252,188 388,188" fill="#CBE2EE" fillOpacity="0.32" stroke="#FFFFFF" strokeWidth="3.5" />
              <text x="320" y="212" textAnchor="middle" fill="#FAF5E8" fontSize="13" fontWeight="800">
                Glass Prism / Prisma Kaca
              </text>
            </svg>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#FFF8D6] border-2 border-[#2A343D] p-4">
            <p className="text-sm font-bold">
              🌈 <Bi inline lang={lang} text={{
                en: 'White light splits into ROYGBIV because each color bends slightly differently inside glass!',
                id: 'Cahaya putih terurai menjadi Me-Ji-Ku-Hi-Bi-Ni-U karena tiap warna membelok sedikit berbeda di kaca!',
              }} />
            </p>
            <button
              onClick={() => { setPrismOn(!prismOn); onInteract?.(); }}
              className="px-4 py-2 rounded-xl bg-[#EE7B24] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
            >
              {prismOn ? '🔦 Torch ON' : '⚫ Torch OFF'}
            </button>
          </div>
        </>
      )}
    </div>
  );
};
