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
  { id: 'ice', label: { en: 'Smooth Ice', id: 'Es Licin' }, frictionCoeff: 4, color: '#9FD9F3', pattern: '❄️', desc: { en: 'Very low friction!', id: 'Gesekan sangat kecil!' } },
  { id: 'wood', label: { en: 'Polished Wood', id: 'Kayu Halus' }, frictionCoeff: 12, color: '#D9A76A', pattern: '🪵', desc: { en: 'Medium-low friction', id: 'Gesekan sedang-rendah' } },
  { id: 'grass', label: { en: 'Meadow Grass', id: 'Rumput Taman' }, frictionCoeff: 24, color: '#5D9B3D', pattern: '🌿', desc: { en: 'Medium-high friction', id: 'Gesekan sedang-tinggi' } },
  { id: 'sandpaper', label: { en: 'Rough Sandpaper', id: 'Amplas Kasar' }, frictionCoeff: 38, color: '#C66C3A', pattern: '🪨', desc: { en: 'Very high friction!', id: 'Gesekan sangat besar!' } },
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
    const travelPct = netForce <= 0 ? 14 : Math.min(84, 14 + Math.round((netForce / 75) * 70));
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
              🚀 <Bi inline lang={lang} text={{ en: 'Interactive Force & Friction Simulator', id: 'Simulator Gaya & Gesekan Interaktif' }} />
            </span>
            <h3 className="text-xl font-editorial font-bold mt-1.5">
              <Bi lang={lang} text={{ en: 'Push the Explorer Cart & Watch the Force Arrows!', id: 'Dorong Kereta Penjelajah & Amati Panah Gayanya!' }} />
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

        {/* Interactive Stage SVG */}
        <div className="relative rounded-2xl border-2 border-[#2A343D] overflow-hidden bg-gradient-to-b from-[#D7EEF7] via-[#EEF7FA] to-[#FAF3E0] p-4">
          <svg viewBox="0 0 720 230" className="w-full h-auto select-none">
            {/* Background paper hills */}
            <path d="M0,165 L120,105 L260,150 L420,90 L570,145 L720,102 L720,175 L0,175 Z" fill="#EC8334" opacity="0.32" />
            {/* Surface Track */}
            <rect x="0" y="170" width="720" height="60" fill={surface.color} stroke="#2A343D" strokeWidth="2.5" />
            {/* Ruler markers */}
            {[0, 50, 100, 150, 200, 250].map((cm, idx) => (
              <g key={cm} transform={`translate(${90 + idx * 112}, 172)`}>
                <line x1="0" y1="0" x2="0" y2="12" stroke="#1F2933" strokeWidth="2" />
                <text x="0" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1F2933">{cm} cm</text>
              </g>
            ))}

            {/* Animated Cart Group */}
            <g style={{ transform: `translateX(${(cartPos - 14) * 6.5}px)`, transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}>
              {/* Gravity downward arrow */}
              <line x1="120" y1="138" x2="120" y2={138 + Math.min(48, weightN * 1.0)} stroke="#7E3AF2" strokeWidth="4" />
              <polygon points={`113,${135 + Math.min(48, weightN * 1.0)} 127,${135 + Math.min(48, weightN * 1.0)} 120,${148 + Math.min(48, weightN * 1.0)}`} fill="#7E3AF2" />
              <text x="128" y="162" fontSize="11" fontWeight="800" fill="#5B21B6">Gravity {weightN}N</text>

              {/* Normal upward arrow */}
              <line x1="120" y1="98" x2="120" y2={98 - Math.min(44, weightN * 0.95)} stroke="#0D9488" strokeWidth="4" />
              <polygon points={`113,${101 - Math.min(44, weightN * 0.95)} 127,${101 - Math.min(44, weightN * 0.95)} 120,${88 - Math.min(44, weightN * 0.95)}`} fill="#0D9488" />
              <text x="128" y="72" fontSize="11" fontWeight="800" fill="#0F766E">Upward {weightN}N</text>

              {/* Push Force Arrow (Right) */}
              {pushForce > 0 && (
                <g>
                  <line x1="168" y1="120" x2={168 + pushForce * 1.7} y2="120" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
                  <polygon points={`${164 + pushForce * 1.7},111 ${164 + pushForce * 1.7},129 ${180 + pushForce * 1.7},120`} fill="#EA580C" />
                  <text x={174 + pushForce * 0.7} y="106" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C2410C">Push {pushForce}N</text>
                </g>
              )}

              {/* Friction Force Arrow (Left) */}
              {activeFriction > 0 && (
                <g>
                  <line x1="72" y1="156" x2={Math.max(12, 72 - activeFriction * 1.4)} y2="156" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
                  <polygon points={`${Math.max(12, 72 - activeFriction * 1.4) + 5},149 ${Math.max(12, 72 - activeFriction * 1.4) + 5},163 ${Math.max(4, 72 - activeFriction * 1.4 - 7)},156`} fill="#DC2626" />
                  <text x="44" y="142" textAnchor="middle" fontSize="11" fontWeight="800" fill="#B91C1C">Friction {activeFriction}N</text>
                </g>
              )}

              {/* Cart Body */}
              <rect x="74" y="98" width="92" height="52" rx="12" fill="#F7CB3D" stroke="#1F2933" strokeWidth="3" />
              <rect x="86" y="108" width="68" height="22" rx="6" fill="#FFFDF7" stroke="#1F2933" strokeWidth="2" />
              <text x="120" y="124" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1F2933">{massKg} kg</text>
              {/* Wheels */}
              <circle cx="95" cy="156" r="13" fill="#2A343D" />
              <circle cx="95" cy="156" r="5" fill="#F3EAD6" />
              <circle cx="145" cy="156" r="13" fill="#2A343D" />
              <circle cx="145" cy="156" r="5" fill="#F3EAD6" />
            </g>
          </svg>

          {/* Status Pill */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 bg-[#FFFDF7] rounded-xl border-2 border-[#2A343D] px-4 py-2.5">
            <div className="text-sm font-bold">
              {netForce > 0 ? (
                <span className="text-[#2B6E2A]">
                  ✅ <Bi inline lang={lang} text={{
                    en: `UNBALANCED! Net Force = ${netForce} N right → Cart accelerates!`,
                    id: `TIDAK SEIMBANG! Resultan Gaya = ${netForce} N ke kanan → Kereta melaju!`,
                  }} />
                </span>
              ) : (
                <span className="text-[#B84710]">
                  ⚖️ <Bi inline lang={lang} text={{
                    en: `BALANCED! Push (${pushForce} N) ≤ Max Friction (${maxFriction} N) → Cart stays still!`,
                    id: `SEIMBANG! Dorongan (${pushForce} N) ≤ Gesekan Maks (${maxFriction} N) → Kereta tetap diam!`,
                  }} />
                </span>
              )}
            </div>
            <button
              onClick={runTrial}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EE7B24] hover:bg-[#D95B24] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] active:translate-y-0.5 cursor-pointer"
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
              ⚖️ <Bi inline lang={lang} text={{ en: `Cart Mass: ${massKg} kg (Weight: ${weightN} N)`, id: `Massa: ${massKg} kg (Berat: ${weightN} N)` }} />
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((m) => (
                <button
                  key={m}
                  onClick={() => { setMassKg(m); onInteract?.(); }}
                  className={`flex-1 py-1.5 rounded-lg font-fun font-bold text-sm border-2 border-[#2A343D] cursor-pointer transition ${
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
                  className={`px-2 py-1.5 rounded-lg text-xs font-fun font-bold border-2 border-[#2A343D] cursor-pointer transition ${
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
