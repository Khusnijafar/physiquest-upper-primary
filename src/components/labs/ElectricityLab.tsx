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

const BULB_TECH = [
  { id: 'incandescent', emoji: '🔥', name: { en: 'Incandescent (60W)', id: 'Lampu Pijar (60W)' }, watts: 60, heatPct: 90, color: '#DC2626' },
  { id: 'cfl', emoji: '🌀', name: { en: 'CFL Spiral (14W)', id: 'Neon CFL (14W)' }, watts: 14, heatPct: 40, color: '#D97706' },
  { id: 'led', emoji: '✨', name: { en: 'Modern LED (9W)', id: 'Lampu LED (9W)' }, watts: 9, heatPct: 12, color: '#16A34A' },
] as const;

export const ElectricityLab: React.FC<ElectricityLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [labTab, setLabTab] = useState<'workbench' | 'led'>('workbench');
  const [circuitType, setCircuitType] = useState<'series' | 'parallel'>('series');
  const [switchClosed, setSwitchClosed] = useState(true);
  const [cells, setCells] = useState(2);
  const [bulbs, setBulbs] = useState<1 | 2>(2);
  const [bulb1Broken, setBulb1Broken] = useState(false);
  const [testItemId, setTestItemId] = useState('wire');

  // Tab 2: Home LED Energy Saver Calculator
  const [bulbTechId, setBulbTechId] = useState<'incandescent' | 'cfl' | 'led'>('led');
  const [homeRooms, setHomeRooms] = useState(6);

  const testItem = TEST_ITEMS.find((t) => t.id === testItemId) || TEST_ITEMS[0];
  const baseSupplyOk = switchClosed && testItem.conductor;

  const bulb1Lit = baseSupplyOk && !bulb1Broken;
  const bulb2Lit = baseSupplyOk && bulbs === 2 && (circuitType === 'parallel' || !bulb1Broken);
  const isFlowing = bulb1Lit || bulb2Lit;

  // Brightness calculation (0 to 1)
  const brightness = !isFlowing
    ? 0
    : circuitType === 'parallel'
      ? Math.min(1, cells * 0.42)
      : Math.min(1, (cells * 0.42) / (bulbs === 2 ? 1.85 : 1));

  const brightnessLabel = !baseSupplyOk
    ? { en: 'OFF (Open Switch / Insulator)', id: 'MATI (Sakelar Terbuka / Isolator)' }
    : bulb1Broken && circuitType === 'series'
      ? { en: 'ALL OFF! (Series Broken Loop!) 💥', id: 'SEMUA PADAM! (Jalur Seri Putus!) 💥' }
      : bulb1Broken && circuitType === 'parallel' && bulbs === 2
        ? { en: 'BULB 2 STAYS BRIGHT! (Parallel!) ✨', id: 'LAMPU 2 TETAP TERANG! (Paralel!) ✨' }
        : brightness >= 0.8
          ? { en: 'SUPER BRIGHT! ✨', id: 'SANGAT TERANG! ✨' }
          : brightness >= 0.5
            ? { en: 'BRIGHT 💡', id: 'TERANG 💡' }
            : { en: 'DIM (Energy shared!) 🕯️', id: 'REDUP (Energi terbagi!) 🕯️' };

  const activeTech = BULB_TECH.find((t) => t.id === bulbTechId) || BULB_TECH[2];
  const totalWatts = activeTech.watts * homeRooms;
  const incWatts = 60 * homeRooms;
  const savedPct = Math.round(((incWatts - totalWatts) / incWatts) * 100);
  // Estimate 6 hrs/day * 30 days @ Rp 1,500 / kWh
  const monthlyKwh = (totalWatts * 6 * 30) / 1000;
  const monthlyRp = Math.round(monthlyKwh * 1500);
  const incMonthlyRp = Math.round(((incWatts * 6 * 30) / 1000) * 1500);

  const quests = [
    {
      id: 'elec-q1',
      title: { en: 'Light 2 Bulbs SUPER BRIGHT in Parallel!', id: 'Nyalakan 2 Lampu SANGAT TERANG (Paralel)!' },
      hint: { en: 'Switch to Parallel with 2 healthy bulbs, 2–3 cells, and Closed switch!', id: 'Pilih Paralel dengan 2 lampu utuh, 2–3 baterai, dan sakelar ON!' },
      achieved: circuitType === 'parallel' && bulbs === 2 && bulb1Lit && bulb2Lit && brightness >= 0.8,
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
            ⚡ <Bi inline lang={lang} text={{ en: 'Live Circuit, Fault Test & LED Energy Saver Lab', id: 'Lab Rangkaian Listrik, Uji Putus & Hemat Energi LED' }} />
          </span>
          <h3 className="text-xl font-editorial font-bold mt-1.5">
            <Bi lang={lang} text={{ en: 'Compare Series vs. Parallel, Test Materials & Save Home Energy!', id: 'Bandingkan Seri vs. Paralel, Uji Bahan & Hemat Listrik Rumah!' }} />
          </h3>
        </div>
      </div>

      {/* Guided Lab Quests */}
      <LabQuestBanner
        lang={lang}
        quests={quests}
        completedQuests={completedQuests}
        onQuestComplete={onQuestComplete}
      />

      {/* 2-Tab Studio Switch */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => { setLabTab('workbench'); onInteract?.(); }}
          className={`px-4 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
            labTab === 'workbench' ? 'bg-[#EE7B24] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
          }`}
        >
          ⚡ {lang === 'id' ? '1. Meja Rakit Seri/Paralel & Konduktor' : '1. Series/Parallel & Conductor Workbench'}
        </button>
        <button
          type="button"
          onClick={() => { setLabTab('led'); onInteract?.(); }}
          className={`px-4 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
            labTab === 'led' ? 'bg-[#16A34A] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-[#FAF5E8] hover:bg-[#E5F6DF]'
          }`}
        >
          💡 {lang === 'id' ? '2. Kalkulator Hemat Listrik LED' : '2. Home LED Energy Saver'}
        </button>
      </div>

      {labTab === 'workbench' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => { setCircuitType('series'); onInteract?.(); }}
                className={`px-3.5 py-2 rounded-xl font-fun font-bold text-sm border-2 border-[#2A343D] cursor-pointer ${
                  circuitType === 'series' ? 'bg-[#EE7B24] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white'
                }`}
              >
                ⛓️ Series / Seri
              </button>
              <button
                type="button"
                onClick={() => { setCircuitType('parallel'); onInteract?.(); }}
                className={`px-3.5 py-2 rounded-xl font-fun font-bold text-sm border-2 border-[#2A343D] cursor-pointer ${
                  circuitType === 'parallel' ? 'bg-[#224E7A] text-white shadow-[3px_3px_0px_#1F2933]' : 'bg-white'
                }`}
              >
                🌿 Parallel / Paralel
              </button>
            </div>
            <button
              type="button"
              onClick={() => { setBulb1Broken((b) => !b); onInteract?.(); }}
              className={`px-3.5 py-2 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer ${
                bulb1Broken ? 'bg-[#16A34A] text-white' : 'bg-[#DC2626] text-white'
              }`}
            >
              {bulb1Broken
                ? lang === 'id' ? '🔧 Perbaiki Lampu 1' : '🔧 Repair Bulb 1'
                : lang === 'id' ? '💥 Uji Putus Lampu 1' : '💥 Break Bulb 1'}
            </button>
          </div>

          {/* Interactive Circuit SVG */}
          <div className="rounded-2xl border-2 border-[#2A343D] bg-[#162336] p-4">
            <svg viewBox="0 0 700 285" className="w-full h-auto select-none">
              {/* Outer Loop Wires */}
              <path
                d="M 110 66 L 590 66 L 590 222 L 110 222 Z"
                fill="none"
                stroke={bulb1Lit ? '#F7CB3D' : '#64748B'}
                strokeWidth="6"
                strokeLinejoin="round"
              />
              {/* Keep lower return wire glowing when Parallel Bulb 2 stays lit! */}
              {circuitType === 'parallel' && bulb2Lit && (
                <path
                  d="M 110 66 L 285 66 L 285 138 L 590 138 L 590 222 L 110 222 Z"
                  fill="none"
                  stroke="#F7CB3D"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
              )}
              {/* Parallel Middle Branch */}
              {circuitType === 'parallel' && bulbs === 2 && (
                <>
                  <line
                    x1="285"
                    y1="138"
                    x2="590"
                    y2="138"
                    stroke={bulb2Lit ? '#F7CB3D' : '#64748B'}
                    strokeWidth="6"
                  />
                  <line
                    x1="285"
                    y1="66"
                    x2="285"
                    y2="138"
                    stroke={bulb2Lit ? '#F7CB3D' : '#64748B'}
                    strokeWidth="6"
                  />
                </>
              )}

              {/* Animated Electron Flow Dashes */}
              {bulb1Lit && (
                <path
                  d="M 110 66 L 590 66 L 590 222 L 110 222 Z"
                  fill="none"
                  stroke="#FFF7D6"
                  strokeWidth="4"
                  strokeDasharray="8 28"
                  className="animate-dash-flow"
                />
              )}
              {circuitType === 'parallel' && bulb2Lit && (
                <path
                  d="M 110 66 L 285 66 L 285 138 L 590 138 L 590 222 L 110 222 Z"
                  fill="none"
                  stroke="#FFF7D6"
                  strokeWidth="4"
                  strokeDasharray="8 28"
                  className="animate-dash-flow"
                />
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
                {bulb1Lit && (
                  <circle cx="0" cy="0" r={30 + brightness * 24} fill="#FACC15" opacity={brightness * 0.45} />
                )}
                <circle
                  cx="0"
                  cy="0"
                  r="24"
                  fill={bulb1Lit ? '#FEF08A' : '#334155'}
                  fillOpacity={bulb1Lit ? 0.35 + brightness * 0.65 : 1}
                  stroke={bulb1Broken ? '#EF4444' : '#FFFFFF'}
                  strokeWidth="3"
                />
                <text x="0" y="7" textAnchor="middle" fontSize="22">{bulb1Broken ? '💥' : '💡'}</text>
                <text x="0" y="-32" textAnchor="middle" fill={bulb1Broken ? '#FCA5A5' : '#FAF5E8'} fontSize="11" fontWeight="800">
                  {bulb1Broken ? 'Bulb 1 (Broken!)' : 'Bulb 1'}
                </text>
              </g>

              {/* Bulb 2 */}
              {bulbs === 2 && (
                <g transform={circuitType === 'series' ? 'translate(500, 66)' : 'translate(440, 138)'}>
                  {bulb2Lit && (
                    <circle cx="0" cy="0" r={30 + brightness * 24} fill="#FACC15" opacity={brightness * 0.45} />
                  )}
                  <circle
                    cx="0"
                    cy="0"
                    r="24"
                    fill={bulb2Lit ? '#FEF08A' : '#334155'}
                    fillOpacity={bulb2Lit ? 0.35 + brightness * 0.65 : 1}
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
                    type="button"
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
                  type="button"
                  onClick={() => { setBulbs(bulbs === 1 ? 2 : 1); onInteract?.(); }}
                  className="flex-1 py-1.5 rounded-lg font-fun font-bold text-sm border-2 border-[#2A343D] bg-white hover:bg-[#DCEEF7] cursor-pointer"
                >
                  {bulbs} Bulb{bulbs > 1 ? 's' : ''}
                </button>
                <button
                  type="button"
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
                    type="button"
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
      )}

      {labTab === 'led' && (
        <div className="rounded-2xl border-2 border-[#1F2933] bg-[#E5F6DF] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-editorial font-bold text-lg text-[#14532D]">
              💡 <Bi inline lang={lang} text={{ en: 'Indonesian Home Energy Saver: LED vs. Incandescent!', id: 'Simulator Hemat Energi Rumah: LED vs. Lampu Pijar!' }} />
            </h4>
            <span className="px-3 py-1 rounded-full font-fun font-bold text-xs bg-white border-2 border-[#1F2933] text-[#14532D]">
              {savedPct > 0 ? `🌿 ${savedPct}% Energy Saved!` : '🔥 Baseline (Most Heat Wasted!)'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {BULB_TECH.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => { setBulbTechId(t.id); onInteract?.(); }}
                className={`p-3 rounded-xl border-2 border-[#1F2933] text-left cursor-pointer transition ${
                  bulbTechId === t.id ? 'bg-[#F7CB3D] shadow-[3px_3px_0px_#1F2933]' : 'bg-white hover:bg-[#FFF8D6]'
                }`}
              >
                <div className="font-fun font-bold text-sm text-[#1F2933]">
                  {t.emoji} {lang === 'id' ? t.name.id : t.name.en}
                </div>
                <div className="text-xs font-semibold opacity-80 mt-0.5">
                  {lang === 'id' ? `Panas terbuang: ~${t.heatPct}%` : `Wasted heat: ~${t.heatPct}%`}
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#FFFDF7] border-2 border-[#1F2933] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="font-fun font-bold text-sm text-[#1F2933]">
                🏠 {lang === 'id' ? `Jumlah Lampu Menyala di Rumah: ${homeRooms} lampu` : `Home Bulbs Switched ON: ${homeRooms} bulbs`}
              </label>
              <input
                type="range"
                min={1}
                max={10}
                value={homeRooms}
                onChange={(e) => { setHomeRooms(Number(e.target.value)); onInteract?.(); }}
                className="w-44 accent-[#16A34A] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-[#FAF5E8] border-2 border-[#1F2933] p-3">
                <div className="text-xs font-fun font-bold text-[#475569]">{lang === 'id' ? 'Total Daya Listrik' : 'Total Electrical Power'}</div>
                <div className="font-fun font-extrabold text-3xl mt-1" style={{ color: activeTech.color }}>
                  {totalWatts} W
                </div>
              </div>
              <div className="rounded-xl bg-[#FAF5E8] border-2 border-[#1F2933] p-3">
                <div className="text-xs font-fun font-bold text-[#475569]">{lang === 'id' ? 'Estimasi Biaya / Bulan (6 jam/hari)' : 'Est. Monthly Cost (6 hrs/day)'}</div>
                <div className="font-fun font-extrabold text-2xl mt-1 text-[#1D476E]">
                  Rp {monthlyRp.toLocaleString('id-ID')}
                </div>
              </div>
              <div className="rounded-xl bg-[#DCFCE7] border-2 border-[#15803D] p-3">
                <div className="text-xs font-fun font-bold text-[#14532D]">{lang === 'id' ? 'Penghematan vs. Lampu Pijar' : 'Monthly Savings vs. 60W'}</div>
                <div className="font-fun font-extrabold text-2xl mt-1 text-[#15803D]">
                  Rp {(incMonthlyRp - monthlyRp).toLocaleString('id-ID')}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
