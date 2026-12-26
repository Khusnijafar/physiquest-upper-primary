import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';

interface ElectricityLabProps {
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}

const TEST_ITEMS = [
  { id: 'wire', emoji: '🔗', label: { en: 'Copper Wire', id: 'Kawat Tembaga' }, conductor: true },
  { id: 'coin', emoji: '🪙', label: { en: 'Copper Coin', id: 'Koin Tembaga' }, conductor: true },
  { id: 'clip', emoji: '📎', label: { en: 'Steel Clip', id: 'Klip Baja' }, conductor: true },
  { id: 'graphite', emoji: '✏️', label: { en: 'Pencil Graphite', id: 'Grafit Pensil' }, conductor: true },
  { id: 'eraser', emoji: '🧽', label: { en: 'Rubber Eraser', id: 'Penghapus Karet' }, conductor: false },
  { id: 'plastic', emoji: '🥄', label: { en: 'Plastic Spoon', id: 'Sendok Plastik' }, conductor: false },
  { id: 'wood', emoji: '🪵', label: { en: 'Dry Wood Stick', id: 'Stik Kayu Kering' }, conductor: false },
];

export const ElectricityLab: React.FC<ElectricityLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [circuitType, setCircuitType] = useState<'series' | 'parallel'>('series');
  const [switchClosed, setSwitchClosed] = useState(true);
  const [cells, setCells] = useState(2);
  const [bulbs, setBulbs] = useState<1 | 2>(2);
  const [testItemId, setTestItemId] = useState('wire');

  const testItem = TEST_ITEMS.find((t) => t.id === testItemId) || TEST_ITEMS[0];
  const isFlowing = switchClosed && testItem.conductor;

  // Brightness calculation (0 to 1)
  const brightness = !isFlowing
    ? 0
    : circuitType === 'parallel'
      ? Math.min(1, cells * 0.42)
      : Math.min(1, (cells * 0.42) / (bulbs === 2 ? 1.85 : 1));

  const brightnessLabel = !isFlowing
    ? { en: 'OFF (Open / Insulator)', id: 'MATI (Terbuka / Isolator)' }
    : brightness >= 0.8
      ? { en: 'SUPER BRIGHT! ✨', id: 'SANGAT TERANG! ✨' }
      : brightness >= 0.5
        ? { en: 'BRIGHT 💡', id: 'TERANG 💡' }
        : { en: 'DIM (Energy shared!) 🕯️', id: 'REDUP (Energi terbagi!) 🕯️' };

  const quests = [
    {
      id: 'elec-q1',
      title: { en: 'Light 2 Bulbs SUPER BRIGHT in Parallel!', id: 'Nyalakan 2 Lampu SANGAT TERANG (Paralel)!' },
      hint: { en: 'Switch to Parallel with 2 bulbs, 2–3 cells, and Closed switch!', id: 'Pilih Paralel dengan 2 lampu, 2–3 baterai, dan sakelar ON!' },
      achieved: circuitType === 'parallel' && bulbs === 2 && isFlowing && brightness >= 0.8,
    },
    {
      id: 'elec-q2',
      title: { en: 'Test the Surprise Non-Metal Conductor!', id: 'Temukan Konduktor Non-Logam Unik!' },
      hint: { en: 'Insert Pencil Graphite in the gap while the switch is ON!', id: 'Pasang Grafit Pensil di celah kabel saat sakelar menyala!' },
      achieved: testItemId === 'graphite' && isFlowing,
    },
    {
      id: 'elec-q3',
      title: { en: 'Block Current Using an Insulator', id: 'Hentikan Arus dengan Isolator' },
      hint: { en: 'Insert Rubber Eraser, Plastic Spoon, or Dry Wood Stick!', id: 'Pasang Penghapus Karet, Sendok Plastik, atau Kayu Kering!' },
      achieved: !testItem.conductor,
    },
  ];

  return (
    <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#FFF3CC] text-[#8E5300] border border-[#D98B1E]">
            ⚡ <Bi inline lang={lang} text={{ en: 'Live Circuit & Conductor Workbench', id: 'Meja Rakit Rangkaian & Konduktor' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Compare Series vs. Parallel & Test Materials!', id: 'Bandingkan Seri vs. Paralel & Uji Bahan!' }} />
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => { setCircuitType('series'); onInteract?.(); }}
            className={`px-3.5 py-2 rounded-xl font-fun font-bold text-sm border-2 border-[#2A343D] cursor-pointer ${
              circuitType === 'series' ? 'bg-[#EE7B24] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white'
            }`}
          >
            ⛓️ Series / Seri
          </button>
          <button
            onClick={() => { setCircuitType('parallel'); onInteract?.(); }}
            className={`px-3.5 py-2 rounded-xl font-fun font-bold text-sm border-2 border-[#2A343D] cursor-pointer ${
              circuitType === 'parallel' ? 'bg-[#224E7A] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white'
            }`}
          >
            🌿 Parallel / Paralel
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

      {/* Interactive Circuit SVG */}
      <div className="rounded-2xl border-2 border-[#2A343D] bg-[#162336] p-4">
        <svg viewBox="0 0 700 285" className="w-full h-auto select-none">
          {/* Outer Loop Wires */}
          <path
            d="M 110 66 L 590 66 L 590 222 L 110 222 Z"
            fill="none"
            stroke={isFlowing ? '#F7CB3D' : '#64748B'}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          {/* Parallel Middle Branch */}
          {circuitType === 'parallel' && bulbs === 2 && (
            <line
              x1="285"
              y1="138"
              x2="590"
              y2="138"
              stroke={isFlowing ? '#F7CB3D' : '#64748B'}
              strokeWidth="6"
            />
          )}
          {circuitType === 'parallel' && bulbs === 2 && (
            <line
              x1="285"
              y1="66"
              x2="285"
              y2="138"
              stroke={isFlowing ? '#F7CB3D' : '#64748B'}
              strokeWidth="6"
            />
          )}

          {/* Animated Electron Flow Dashes */}
          {isFlowing && (
            <>
              <path
                d="M 110 66 L 590 66 L 590 222 L 110 222 Z"
                fill="none"
                stroke="#FFF7D6"
                strokeWidth="4"
                strokeDasharray="8 28"
                className="animate-dash-flow"
              />
              {circuitType === 'parallel' && bulbs === 2 && (
                <path
                  d="M 285 138 L 590 138"
                  fill="none"
                  stroke="#FFF7D6"
                  strokeWidth="4"
                  strokeDasharray="8 28"
                  className="animate-dash-flow"
                />
              )}
            </>
          )}

          {/* Battery Stack (Left side) */}
          <g transform="translate(68, 102)">
            <rect x="0" y="0" width="84" height="82" rx="12" fill="#2A343D" stroke="#F7CB3D" strokeWidth="2.5" />
            <text x="42" y="25" textAnchor="middle" fill="#F7CB3D" fontSize="13" fontWeight="800">
              {cells}× Cell
            </text>
            <text x="42" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
              {(cells * 1.5).toFixed(1)} V
            </text>
            <text x="42" y="68" textAnchor="middle" fill="#9EC8DB" fontSize="11" fontWeight="700">
              + / − Power
            </text>
          </g>

          {/* Switch (Bottom Left) */}
          <g transform="translate(215, 200)" onClick={() => { setSwitchClosed(!switchClosed); onInteract?.(); }} className="cursor-pointer">
            <rect x="-10" y="-12" width="110" height="50" rx="10" fill="#1E293B" stroke="#9EC8DB" strokeWidth="2" />
            <circle cx="12" cy="22" r="6" fill="#F7CB3D" />
            <circle cx="78" cy="22" r="6" fill="#F7CB3D" />
            <line
              x1="12"
              y1="22"
              x2="78"
              y2={switchClosed ? 22 : -2}
              stroke="#EE7B24"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <text x="45" y="58" textAnchor="middle" fill="#FAF5E8" fontSize="11" fontWeight="700">
              Switch: {switchClosed ? 'CLOSED (ON)' : 'OPEN (OFF)'}
            </text>
          </g>

          {/* Test Material Gap (Bottom Right) */}
          <g transform="translate(410, 200)">
            <rect x="-12" y="-12" width="136" height="48" rx="10" fill={testItem.conductor ? '#1E4620' : '#4C1D1D'} stroke="#FFFFFF" strokeWidth="2" />
            <text x="56" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
              {testItem.emoji} {lang === 'id' ? testItem.label.id : testItem.label.en}
            </text>
            <text x="56" y="58" textAnchor="middle" fill={testItem.conductor ? '#86EFAC' : '#FCA5A5'} fontSize="11" fontWeight="800">
              {testItem.conductor ? '✓ Conductor / Konduktor' : '✗ Insulator / Isolator'}
            </text>
          </g>

          {/* Bulb 1 */}
          <g transform={`translate(${bulbs === 2 && circuitType === 'series' ? 350 : 440}, 66)`}>
            {isFlowing && (
              <circle cx="0" cy="0" r={30 + brightness * 24} fill="#FACC15" opacity={brightness * 0.45} />
            )}
            <circle
              cx="0"
              cy="0"
              r="24"
              fill={isFlowing ? '#FEF08A' : '#334155'}
              fillOpacity={isFlowing ? 0.35 + brightness * 0.65 : 1}
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <text x="0" y="7" textAnchor="middle" fontSize="22">💡</text>
            <text x="0" y="-32" textAnchor="middle" fill="#FAF5E8" fontSize="11" fontWeight="800">Bulb 1</text>
          </g>

          {/* Bulb 2 */}
          {bulbs === 2 && (
            <g transform={circuitType === 'series' ? 'translate(500, 66)' : 'translate(440, 138)'}>
              {isFlowing && (
                <circle cx="0" cy="0" r={30 + brightness * 24} fill="#FACC15" opacity={brightness * 0.45} />
              )}
              <circle
                cx="0"
                cy="0"
                r="24"
                fill={isFlowing ? '#FEF08A' : '#334155'}
                fillOpacity={isFlowing ? 0.35 + brightness * 0.65 : 1}
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              <text x="0" y="7" textAnchor="middle" fontSize="22">💡</text>
              <text x="0" y={circuitType === 'series' ? -32 : 36} textAnchor="middle" fill="#FAF5E8" fontSize="11" fontWeight="800">
                Bulb 2
              </text>
            </g>
          )}
        </svg>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 bg-[#FFFDF7] rounded-xl border-2 border-[#2A343D] px-4 py-2 text-sm font-fun font-bold">
          <span>
            💡 <Bi inline lang={lang} text={{ en: 'Bulb Status:', id: 'Status Lampu:' }} />{' '}
            <span className={isFlowing ? 'text-[#B86E00]' : 'text-[#991B1B]'}>
              {lang === 'id' ? brightnessLabel.id : brightnessLabel.en}
            </span>
          </span>
          <span className="text-xs px-2.5 py-1 rounded-full bg-[#E3F1FA] text-[#1D476E]">
            {circuitType === 'series'
              ? lang === 'id' ? '1 Jalur Tunggal (Seri)' : '1 Single Loop (Series)'
              : lang === 'id' ? 'Cabang Terpisah (Paralel)' : 'Separate Branches (Parallel)'}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-[#FFF8D6] border-2 border-[#2A343D] p-3.5 space-y-2">
          <div className="font-fun font-bold text-sm">🔋 <Bi inline lang={lang} text={{ en: 'Battery Cells:', id: 'Jumlah Baterai:' }} /></div>
          <div className="flex gap-2">
            {[1, 2, 3].map((c) => (
              <button
                key={c}
                onClick={() => { setCells(c); onInteract?.(); }}
                className={`flex-1 py-1.5 rounded-lg font-fun font-bold text-sm border-2 border-[#2A343D] cursor-pointer ${
                  cells === c ? 'bg-[#EE7B24] text-white' : 'bg-white'
                }`}
              >
                {c} ({(c * 1.5).toFixed(1)}V)
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-[#EEF6FA] border-2 border-[#2A343D] p-3.5 space-y-2">
          <div className="font-fun font-bold text-sm">💡 <Bi inline lang={lang} text={{ en: 'Bulbs & Switch:', id: 'Lampu & Sakelar:' }} /></div>
          <div className="flex gap-2">
            <button
              onClick={() => { setBulbs(bulbs === 1 ? 2 : 1); onInteract?.(); }}
              className="flex-1 py-1.5 rounded-lg font-fun font-bold text-sm border-2 border-[#2A343D] bg-white hover:bg-[#DCEEF7] cursor-pointer"
            >
              {bulbs} Bulb{bulbs > 1 ? 's' : ''}
            </button>
            <button
              onClick={() => { setSwitchClosed(!switchClosed); onInteract?.(); }}
              className={`flex-1 py-1.5 rounded-lg font-fun font-bold text-sm border-2 border-[#2A343D] cursor-pointer ${
                switchClosed ? 'bg-[#3A7D34] text-white' : 'bg-[#DC2626] text-white'
              }`}
            >
              {switchClosed ? 'ON (Closed)' : 'OFF (Open)'}
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-[#EDF7E8] border-2 border-[#2A343D] p-3.5 space-y-2">
          <div className="font-fun font-bold text-sm">🧪 <Bi inline lang={lang} text={{ en: 'Insert Test Object in Gap:', id: 'Uji Benda di Celah Kabel:' }} /></div>
          <div className="flex flex-wrap gap-1.5">
            {TEST_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => { setTestItemId(item.id); onInteract?.(); }}
                className={`px-2 py-1 rounded-lg text-xs font-fun font-bold border border-[#2A343D] cursor-pointer ${
                  testItemId === item.id ? 'bg-[#224E7A] text-white' : 'bg-white hover:bg-[#DCF0D4]'
                }`}
              >
                {item.emoji} {lang === 'id' ? item.label.id : item.label.en}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
