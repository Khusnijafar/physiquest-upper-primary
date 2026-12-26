import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';
import { RotateCcw, Play } from 'lucide-react';

interface ForcesLabProps {
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}

const SURFACES = [
  { id: 'ice', label: { en: 'Smooth Ice', id: 'Es Licin' }, frictionCoeff: 4, topColor: '#BAE6FD', sideColor: '#38BDF8', pattern: '❄️', desc: { en: 'Very low friction!', id: 'Gesekan sangat kecil!' } },
  { id: 'wood', label: { en: 'Polished Wood', id: 'Kayu Halus' }, frictionCoeff: 12, topColor: '#E5BA80', sideColor: '#B37A3E', pattern: '🪵', desc: { en: 'Medium-low friction', id: 'Gesekan sedang-rendah' } },
  { id: 'grass', label: { en: 'Meadow Grass', id: 'Rumput Taman' }, frictionCoeff: 24, topColor: '#6BB344', sideColor: '#3B7426', pattern: '🌿', desc: { en: 'Medium-high friction', id: 'Gesekan sedang-tinggi' } },
  { id: 'sandpaper', label: { en: 'Rough Sandpaper', id: 'Amplas Kasar' }, frictionCoeff: 38, topColor: '#D97B48', sideColor: '#8E411B', pattern: '🪨', desc: { en: 'Very high friction!', id: 'Gesekan sangat besar!' } },
];

export const ForcesLab: React.FC<ForcesLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [pushForce, setPushForce] = useState(35);
  const [surfaceId, setSurfaceId] = useState('wood');
  const [massKg, setMassKg] = useState(2);
  const [cartPos, setCartPos] = useState(14);
  const [trials, setTrials] = useState<Array<{ surface: string; push: number; friction: number; net: number; dist: number }>>([]);

  const surface = SURFACES.find((s) => s.id === surfaceId) || SURFACES[1];
  const maxFriction = Math.round(surface.frictionCoeff * (massKg * 0.65));
  const activeFriction = pushForce === 0 ? 0 : Math.min(pushForce, maxFriction);
  const netForce = Math.max(0, pushForce - maxFriction);
  const weightN = massKg * 10; // ~10 N per kg on Earth

  const quests = [
    {
      id: 'forces-q1',
      title: { en: 'Create BALANCED Forces on Sandpaper', id: 'Buat Gaya SEIMBANG di Amplas Kasar' },
      hint: { en: 'Pick Rough Sandpaper with a Push > 0 N that stays ≤ Friction (Net = 0 N).', id: 'Pilih Amplas Kasar dan atur Dorongan > 0 N hingga Resultan = 0 N.' },
      achieved: surfaceId === 'sandpaper' && pushForce > 0 && netForce === 0,
    },
    {
      id: 'forces-q2',
      title: { en: 'Zoom Past 200 cm on Smooth Ice!', id: 'Luncurkan Kereta > 200 cm di Es Licin!' },
      hint: { en: 'Pick Smooth Ice, raise Push Force high, and click Launch & Record!', id: 'Pilih Es Licin, besarkan Gaya Dorong, lalu klik Luncurkan & Catat!' },
      achieved: trials.some((t) => t.dist >= 200),
    },
    {
      id: 'forces-q3',
      title: { en: 'Log 3 Fair-Test Trials', id: 'Catat 3 Kali Percobaan Uji Adil' },
      hint: { en: `Click Launch & Record across 3 settings (${trials.length}/3 logged).`, id: `Klik Luncurkan & Catat pada 3 percobaan (${trials.length}/3 tercatat).` },
      achieved: trials.length >= 3,
    },
  ];

  const runTrial = () => {
    onInteract?.();
    const travelPct = netForce <= 0 ? 14 : Math.min(72, 14 + Math.round((netForce / 75) * 58));
    setCartPos(14);
    setTimeout(() => setCartPos(travelPct), 60);
    const distCm = netForce <= 0 ? 0 : Math.round((netForce * 4.5) / (1 + massKg * 0.15));
    setTrials((prev) => [
      { surface: lang === 'id' ? surface.label.id : surface.label.en, push: pushForce, friction: activeFriction, net: netForce, dist: distCm },
      ...prev.slice(0, 4),
    ]);
  };

  return (
    <div className="space-y-5">
      <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24]">
              🚀 <Bi inline lang={lang} text={{ en: '3D Cutaway Force & Friction Rover Track', id: 'Lintasan 3D Simulator Gaya & Gesekan Rover' }} />
            </span>
            <h3 className="text-xl font-editorial font-bold mt-1.5">
              <Bi lang={lang} text={{ en: 'Push the 3D Explorer Rover & Watch Live Force Arrows!', id: 'Dorong Rover 3D & Amati Panah Gaya Secara Langsung!' }} />
            </h3>
          </div>
          <button
            onClick={() => { setPushForce(35); setSurfaceId('wood'); setMassKg(2); setCartPos(14); setTrials([]); }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F3EAD6] hover:bg-[#E7DAC0] font-fun text-sm font-semibold border-2 border-[#2A343D] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>

        {/* Guided Lab Quests */}
        <div className="mb-4">
          <LabQuestBanner
            lang={lang}
            quests={quests}
            completedQuests={completedQuests}
            onQuestComplete={onQuestComplete}
          />
        </div>

        {/* Volumetric 3D Perspective Stage SVG */}
        <div className="relative rounded-2xl border-2 border-[#2A343D] overflow-hidden bg-gradient-to-b from-[#CBE8F8] via-[#E8F5FC] to-[#FAF3E0] p-3">
          <svg viewBox="0 0 760 275" className="w-full h-auto select-none rounded-xl">
            <defs>
              <linearGradient id="roverBody3d" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFE066" />
                <stop offset="50%" stopColor="#F5B82E" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id="roverCabin3d" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E0F2FE" />
                <stop offset="60%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0369A1" />
              </linearGradient>
              <radialGradient id="wheel3d" cx="38%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#64748B" />
                <stop offset="60%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </radialGradient>
              <filter id="roverShadow3d" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#1E293B" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* Layered Distant Collage Hills + Soft Clouds */}
            <ellipse cx="145" cy="40" rx="45" ry="14" fill="#FFFFFF" opacity="0.78" />
            <ellipse cx="585" cy="46" rx="54" ry="15" fill="#FFFFFF" opacity="0.72" />
            <path d="M0,185 L125,112 L275,164 L445,96 L605,156 L760,108 L760,192 L0,192 Z" fill="#EC8334" opacity="0.25" />
            <path d="M0,192 L180,140 L370,182 L550,132 L760,174 L760,196 L0,196 Z" fill="#3A7D34" opacity="0.22" />

            {/* 3D Perspective Track Cutaway Block */}
            <polygon points="18,188 742,188 758,214 2,214" fill={surface.topColor} stroke="#1F2933" strokeWidth="2.2" />
            <rect x="2" y="214" width="756" height="54" rx="4" fill={surface.sideColor} stroke="#1F2933" strokeWidth="2.2" />

            {/* Surface-specific 3D Texture Detail */}
            {surfaceId === 'ice' && (
              <g stroke="#FFFFFF" strokeWidth="2.5" opacity="0.65">
                <line x1="75" y1="196" x2="175" y2="196" />
                <line x1="295" y1="204" x2="430" y2="204" />
                <line x1="540" y1="195" x2="660" y2="195" />
              </g>
            )}
            {surfaceId === 'wood' && (
              <g stroke="#9A5B25" strokeWidth="1.6" opacity="0.45">
                <line x1="30" y1="196" x2="730" y2="196" />
                <line x1="20" y1="206" x2="740" y2="206" />
              </g>
            )}
            {surfaceId === 'grass' && (
              <g stroke="#2D6A23" strokeWidth="2.2" fill="none">
                {Array.from({ length: 24 }).map((_, i) => (
                  <path key={i} d={`M${32 + i * 30},208 L${28 + i * 30},196 M${36 + i * 30},208 L${40 + i * 30},195`} />
                ))}
              </g>
            )}
            {surfaceId === 'sandpaper' && (
              <g fill="#5C260B" opacity="0.55">
                {Array.from({ length: 42 }).map((_, i) => (
                  <circle key={i} cx={24 + (i * 17.5)} cy={193 + (i % 3) * 7} r="2.2" />
                ))}
              </g>
            )}

            {/* Ruler Markers along Cutaway Side */}
            {[0, 50, 100, 150, 200, 250].map((cm, idx) => (
              <g key={cm} transform={`translate(${92 + idx * 116}, 214)`}>
                <line x1="0" y1="0" x2="0" y2="14" stroke="#FFFDF7" strokeWidth="2.5" />
                <text x="0" y="34" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFFDF7">{cm} cm</text>
              </g>
            ))}

            {/* Animated 3D Explorer Rover + Live Force Arrows (Force pills layered ON TOP) */}
            <g style={{ transform: `translateX(${(cartPos - 14) * 6.0}px)`, transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}>
              {/* Ground Shadow under Rover */}
              <ellipse cx="122" cy="204" rx="58" ry="8" fill="#1F2933" opacity="0.24" />

              {/* 3D Shaded Science Explorer Rover Chassis (Painted BEFORE force arrows) */}
              <g filter="url(#roverShadow3d)">
                {/* Glass Dome Cockpit */}
                <path d="M90,124 Q122,94 156,124 Z" fill="url(#roverCabin3d)" stroke="#1F2933" strokeWidth="2.5" />
                <path d="M102,118 Q118,105 134,112" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
                {/* Main Sculpted Chassis */}
                <path d="M68,128 Q68,120 78,120 L166,120 Q178,120 180,134 L182,168 Q182,178 170,178 L76,178 Q66,178 66,168 Z" fill="url(#roverBody3d)" stroke="#1F2933" strokeWidth="3" />
                {/* Mass Cargo Display Panel */}
                <rect x="88" y="134" width="68" height="28" rx="8" fill="#FFFDF7" stroke="#1F2933" strokeWidth="2" />
                <text x="122" y="153" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1F2933">{massKg} kg</text>
                {/* Headlight */}
                <circle cx="176" cy="146" r="5" fill="#FEF08A" stroke="#1F2933" strokeWidth="1.5" />
                {/* 3D Wheels with Metallic Hubs */}
                <circle cx="94" cy="184" r="16" fill="url(#wheel3d)" stroke="#0F172A" strokeWidth="2.5" />
                <circle cx="94" cy="184" r="7" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
                <circle cx="152" cy="184" r="16" fill="url(#wheel3d)" stroke="#0F172A" strokeWidth="2.5" />
                <circle cx="152" cy="184" r="7" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
              </g>

              {/* Normal Upward Support Arrow (Teal) */}
              <line x1="122" y1="104" x2="122" y2={104 - Math.min(44, weightN * 0.9)} stroke="#0D9488" strokeWidth="5" strokeLinecap="round" />
              <polygon points={`114,${107 - Math.min(44, weightN * 0.9)} 130,${107 - Math.min(44, weightN * 0.9)} 122,${93 - Math.min(44, weightN * 0.9)}`} fill="#0D9488" />
              <rect x="136" y={Math.max(20, 86 - Math.min(44, weightN * 0.9))} width="88" height="22" rx="11" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.8" />
              <text x="180" y={Math.max(20, 86 - Math.min(44, weightN * 0.9)) + 15} textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#0F766E">Normal {weightN}N</text>

              {/* Gravity Downward Arrow (Violet — pill cleanly below wheels) */}
              <line x1="122" y1="178" x2="122" y2={178 + Math.min(50, weightN * 1.05)} stroke="#7E3AF2" strokeWidth="5" strokeLinecap="round" />
              <polygon points={`114,${175 + Math.min(50, weightN * 1.05)} 130,${175 + Math.min(50, weightN * 1.05)} 122,${189 + Math.min(50, weightN * 1.05)}`} fill="#7E3AF2" />
              <rect x="134" y="212" width="88" height="22" rx="11" fill="#F5F3FF" stroke="#7E3AF2" strokeWidth="1.8" />
              <text x="178" y="227" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#5B21B6">Weight {weightN}N</text>

              {/* Push Force Arrow Right (Orange — clamped cleanly inside stage) */}
              {pushForce > 0 && (
                <g>
                  <line x1="184" y1="146" x2={184 + Math.min(130, pushForce * 1.55)} y2="146" stroke="#EA580C" strokeWidth="7" strokeLinecap="round" />
                  <polygon points={`${180 + Math.min(130, pushForce * 1.55)},136 ${180 + Math.min(130, pushForce * 1.55)},156 ${198 + Math.min(130, pushForce * 1.55)},146`} fill="#EA580C" />
                  <rect x="192" y="114" width="84" height="22" rx="11" fill="#FFF0DB" stroke="#EA580C" strokeWidth="1.8" />
                  <text x="234" y="129" textAnchor="middle" fontSize="11" fontWeight="900" fill="#C2410C">Push {pushForce}N</text>
                </g>
              )}

              {/* Friction Force Arrow Left (Red — pill cleanly below-left, zero overlap with wheels or Weight pill) */}
              {activeFriction > 0 && (
                <g>
                  <line x1="76" y1="194" x2={Math.max(12, 76 - activeFriction * 1.2)} y2="194" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
                  <polygon points={`${Math.max(12, 76 - activeFriction * 1.2) + 6},186 ${Math.max(12, 76 - activeFriction * 1.2) + 6},202 ${Math.max(4, 76 - activeFriction * 1.2 - 8)},194`} fill="#DC2626" />
                  <rect x="6" y="212" width="96" height="22" rx="11" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
                  <text x="54" y="227" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#991B1B">Friction {activeFriction}N</text>
                </g>
              )}
            </g>
          </svg>

          {/* Status Pill */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 bg-[#FFFDF7] rounded-xl border-2 border-[#2A343D] px-4 py-2.5">
            <div className="text-sm font-bold">
              {netForce > 0 ? (
                <span className="text-[#2B6E2A]">
                  ✅ <Bi inline lang={lang} text={{
                    en: `UNBALANCED! Net Force = ${netForce} N right → Rover accelerates!`,
                    id: `TIDAK SEIMBANG! Resultan Gaya = ${netForce} N ke kanan → Rover melaju!`,
                  }} />
                </span>
              ) : (
                <span className="text-[#B84710]">
                  ⚖️ <Bi inline lang={lang} text={{
                    en: `BALANCED! Push (${pushForce} N) ≤ Max Friction (${maxFriction} N) → Rover stays still!`,
                    id: `SEIMBANG! Dorongan (${pushForce} N) ≤ Gesekan Maks (${maxFriction} N) → Rover tetap diam!`,
                  }} />
                </span>
              )}
            </div>
            <button
              onClick={runTrial}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-xl bg-[#EE7B24] hover:bg-[#D95B24] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] active:translate-y-0.5 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <Bi inline lang={lang} text={{ en: 'Launch & Record!', id: 'Luncurkan & Catat!' }} />
            </button>
          </div>
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
          {/* Push Slider */}
          <div className="rounded-xl bg-[#FFF6E5] border-2 border-[#2A343D] p-4">
            <label className="block font-fun font-bold text-sm mb-2">
              💪 <Bi inline lang={lang} text={{ en: `Push Force: ${pushForce} N`, id: `Gaya Dorong: ${pushForce} N` }} />
            </label>
            <input
              type="range"
              min={0}
              max={80}
              step={5}
              value={pushForce}
              onChange={(e) => { setPushForce(Number(e.target.value)); onInteract?.(); }}
              className="w-full accent-[#EE7B24] cursor-pointer"
            />
            <div className="flex justify-between text-xs font-bold opacity-70 mt-1">
              <span>0 N</span><span>40 N</span><span>80 N</span>
            </div>
          </div>

          {/* Mass Selector */}
          <div className="rounded-xl bg-[#EEF6FA] border-2 border-[#2A343D] p-4">
            <label className="block font-fun font-bold text-sm mb-2">
              ⚖️ <Bi inline lang={lang} text={{ en: `Rover Mass: ${massKg} kg (Weight: ${weightN} N)`, id: `Massa: ${massKg} kg (Berat: ${weightN} N)` }} />
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((m) => (
                <button
                  key={m}
                  onClick={() => { setMassKg(m); onInteract?.(); }}
                  className={`flex-1 py-2 min-h-[40px] rounded-lg font-fun font-bold text-sm border-2 border-[#2A343D] cursor-pointer transition ${
                    massKg === m ? 'bg-[#224E7A] text-white' : 'bg-white hover:bg-[#DCEEF7]'
                  }`}
                >
                  {m} kg
                </button>
              ))}
            </div>
          </div>

          {/* Surface Selector */}
          <div className="rounded-xl bg-[#EDF7E8] border-2 border-[#2A343D] p-4">
            <label className="block font-fun font-bold text-sm mb-2">
              🛤️ <Bi inline lang={lang} text={{ en: 'Track Surface', id: 'Permukaan Lintasan' }} />
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {SURFACES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSurfaceId(s.id); setCartPos(14); onInteract?.(); }}
                  className={`px-2 py-2 min-h-[38px] rounded-lg text-xs font-fun font-bold border-2 border-[#2A343D] cursor-pointer transition ${
                    surfaceId === s.id ? 'bg-[#3A7D34] text-white' : 'bg-white hover:bg-[#DCF0D4]'
                  }`}
                >
                  {s.pattern} {lang === 'id' ? s.label.id : s.label.en}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Fair Test Data Table */}
        {trials.length > 0 && (
          <div className="mt-5 rounded-xl bg-[#FAF5E8] border-2 border-[#2A343D] p-4">
            <h4 className="font-fun font-bold text-sm mb-2">
              📋 <Bi inline lang={lang} text={{ en: 'Cambridge Fair Test Data Log', id: 'Tabel Catatan Uji Adil Cambridge' }} />
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#2A343D]/30 font-fun">
                    <th className="py-1.5 pr-3">Surface</th>
                    <th className="py-1.5 pr-3">Push (N)</th>
                    <th className="py-1.5 pr-3">Friction (N)</th>
                    <th className="py-1.5 pr-3">Net Force (N)</th>
                    <th className="py-1.5">Distance (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {trials.map((t, i) => (
                    <tr key={i} className="border-b border-[#2A343D]/15">
                      <td className="py-1.5 pr-3 font-bold">{t.surface}</td>
                      <td className="py-1.5 pr-3">{t.push} N</td>
                      <td className="py-1.5 pr-3 text-[#B91C1C]">{t.friction} N</td>
                      <td className="py-1.5 pr-3 font-bold text-[#2B6E2A]">{t.net} N</td>
                      <td className="py-1.5 font-fun font-bold">{t.dist} cm</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
