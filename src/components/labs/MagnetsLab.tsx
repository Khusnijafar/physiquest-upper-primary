import React, { useState } from 'react';
import { LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { LabQuestBanner } from './LabQuestBanner';

interface MagnetsLabProps {
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}

const SORTER_OBJECTS = [
  { id: 'nail', emoji: '🔩', name: { en: 'Iron Nail', id: 'Paku Besi' }, magnetic: true, note: { en: 'Iron is ferromagnetic — snaps right on!', id: 'Besi bersifat feromagnetik — langsung menempel!' } },
  { id: 'clip', emoji: '📎', name: { en: 'Steel Paperclip', id: 'Klip Baja' }, magnetic: true, note: { en: 'Steel contains iron — strongly magnetic!', id: 'Baja mengandung besi — ditarik kuat!' } },
  { id: 'nickel', emoji: '🪙', name: { en: 'Nickel Coin', id: 'Koin Nikel' }, magnetic: true, note: { en: 'Nickel is one of the 4 magnetic metals!', id: 'Nikel termasuk 4 logam magnetik!' } },
  { id: 'can', emoji: '🥫', name: { en: 'Aluminum Can', id: 'Kaleng Aluminium' }, magnetic: false, note: { en: 'Surprise! Aluminum is a metal, yet NON-magnetic!', id: 'Kejutan! Aluminium itu logam, tapi NON-magnetik!' } },
  { id: 'copper', emoji: '🔌', name: { en: 'Copper Wire', id: 'Kawat Tembaga' }, magnetic: false, note: { en: 'Copper conducts electricity, NOT magnetism!', id: 'Tembaga menghantarkan listrik, BUKAN magnetik!' } },
  { id: 'gold', emoji: '💍', name: { en: 'Gold Ring', id: 'Cincin Emas' }, magnetic: false, note: { en: 'Pure gold is NON-magnetic!', id: 'Emas murni bersifat NON-magnetik!' } },
  { id: 'plastic', emoji: '🧱', name: { en: 'Plastic Brick', id: 'Balok Plastik' }, magnetic: false, note: { en: 'Plastic is non-metal and non-magnetic.', id: 'Plastik bukan logam dan non-magnetik.' } },
  { id: 'wood', emoji: '🪵', name: { en: 'Wooden Ruler', id: 'Penggaris Kayu' }, magnetic: false, note: { en: 'Wood is completely non-magnetic.', id: 'Kayu sama sekali tidak ditarik magnet.' } },
];

type LabTab = 'poles' | 'sorter' | 'electromagnet';

export const MagnetsLab: React.FC<MagnetsLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [tab, setTab] = useState<LabTab>('poles');

  // Tab 1: Poles
  const [leftFlipped, setLeftFlipped] = useState(false);  // false = [N | S], true = [S | N]
  const [rightFlipped, setRightFlipped] = useState(false); // false = [N | S], true = [S | N]

  // Tab 2: 8-Object Sorter
  const [testedIds, setTestedIds] = useState<string[]>(['nail']);
  const [activeObjId, setActiveObjId] = useState<string>('nail');

  // Tab 3: Electromagnet Fair-Test Studio (Cambridge TWSa!)
  const [powerOn, setPowerOn] = useState(true);
  const [coils, setCoils] = useState<10 | 20 | 40>(20);
  const [cells, setCells] = useState<1 | 2>(1);
  const [core, setCore] = useState<'iron' | 'plastic'>('iron');

  const leftFacing = leftFlipped ? 'N' : 'S';
  const rightFacing = rightFlipped ? 'S' : 'N';
  const attracts = leftFacing !== rightFacing;

  const activeObj = SORTER_OBJECTS.find((o) => o.id === activeObjId) || SORTER_OBJECTS[0];

  // Electromagnet paperclip calculation:
  // Soft Iron Core: 10 coils -> 3/6 clips, 20 coils -> 6/12 clips, 40 coils -> 12/24 clips (1 vs 2 batteries)
  // Plastic Core or Power OFF: 0 clips!
  const clipsLifted = !powerOn || core === 'plastic' ? 0 : (coils / 10) * 3 * cells;

  const quests = [
    {
      id: 'mag-q1',
      title: { en: 'Make the Two Magnets REPEL!', id: 'Buat Kedua Magnet TOLAK-MENOLAK!' },
      hint: { en: 'Flip one magnet so LIKE poles (N–N or S–S) face each other!', id: 'Balik satu magnet agar kutub SENAMA (U–U atau S–S) berhadapan!' },
      achieved: !attracts,
    },
    {
      id: 'mag-q2',
      title: { en: 'Catch a Tricky Non-Magnetic Metal', id: 'Temukan Logam Pengecoh Non-Magnetik' },
      hint: { en: 'Open Sorter and test Aluminum Can, Copper Wire, or Gold Ring!', id: 'Buka Sorter dan uji Kaleng Aluminium, Kawat Tembaga, atau Cincin Emas!' },
      achieved: testedIds.some((id) => ['can', 'copper', 'gold'].includes(id)),
    },
    {
      id: 'mag-q3',
      title: { en: 'Test All 8 Everyday Objects', id: 'Uji Semua 8 Benda Sehari-hari' },
      hint: { en: `Tap every item in the Sorter Challenge (${testedIds.length}/8 tested).`, id: `Ketuk seluruh benda pada tantangan uji (${testedIds.length}/8 diuji).` },
      achieved: testedIds.length >= SORTER_OBJECTS.length,
    },
  ];

  return (
    <div className="space-y-5">
      <LabQuestBanner
        lang={lang}
        quests={quests}
        completedQuests={completedQuests}
        onQuestComplete={onQuestComplete}
      />

      {/* 3-in-1 Studio Navigation Pills */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'poles', emoji: '🧲', en: '1. Poles & Fields', idLabel: '1. Kutub & Medan' },
            { id: 'sorter', emoji: '🔍', en: '2. 8-Object Sorter', idLabel: '2. Uji 8 Benda' },
            { id: 'electromagnet', emoji: '⚡', en: '3. Electromagnet Fair Test', idLabel: '3. Uji Adil Elektromagnet' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              onInteract?.();
            }}
            className={`px-4 py-2.5 min-h-[42px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
              tab === t.id
                ? 'bg-[#3A7D34] text-white shadow-[3px_3px_0px_#1F2933]'
                : 'bg-[#FFFDF7] text-[#1F2933] hover:bg-[#E5F6DF]'
            }`}
          >
            {t.emoji} {lang === 'id' ? t.idLabel : t.en}
          </button>
        ))}
      </div>

      {/* TAB 1: POLE INTERACTION */}
      {tab === 'poles' && (
        <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#E5F6DF] text-[#225824] border border-[#3A7D34]">
                🧲 <Bi inline lang={lang} text={{ en: 'Magnetic Poles & Field Explorer', id: 'Simulator Kutub & Medan Magnet' }} />
              </span>
              <h3 className="text-xl font-editorial font-bold mt-1.5">
                <Bi lang={lang} text={{ en: 'Flip the Poles: Attract or Repel?', id: 'Balik Kutub Magnet: Tarik atau Tolak?' }} />
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => { setLeftFlipped(!leftFlipped); onInteract?.(); }}
                className="px-3.5 py-2 rounded-xl bg-[#EE7B24] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
              >
                🔄 Flip Magnet A
              </button>
              <button
                type="button"
                onClick={() => { setRightFlipped(!rightFlipped); onInteract?.(); }}
                className="px-3.5 py-2 rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
              >
                🔄 Flip Magnet B
              </button>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-[#2A343D] bg-[#FAF5E8] p-4">
            <svg viewBox="0 0 700 185" className="w-full h-auto select-none">
              <defs>
                <filter id="barDrop" x="-10%" y="-10%" width="120%" height="130%">
                  <feDropShadow dx="0" dy="5" stdDeviation="3" floodColor="#1E293B" floodOpacity="0.22" />
                </filter>
              </defs>

              {/* Magnetic Field Arcs */}
              {attracts ? (
                <g stroke="#16A34A" strokeWidth="3" strokeDasharray="7 6" fill="none" opacity="0.82" className="animate-dash-flow">
                  <path d="M 310 92 Q 350 38 390 92" />
                  <path d="M 310 92 Q 350 146 390 92" />
                  <line x1="312" y1="92" x2="388" y2="92" strokeWidth="4" />
                </g>
              ) : (
                <g stroke="#DC2626" strokeWidth="3" strokeDasharray="7 6" fill="none" opacity="0.82" className="animate-dash-flow">
                  <path d="M 275 92 Q 325 32 325 14" />
                  <path d="M 275 92 Q 325 152 325 170" />
                  <path d="M 425 92 Q 375 32 375 14" />
                  <path d="M 425 92 Q 375 152 375 170" />
                </g>
              )}

              {/* Magnet A */}
              <g filter="url(#barDrop)" style={{ transform: `translateX(${attracts ? 48 : 0}px)`, transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}>
                <rect x="85" y="64" width="95" height="56" rx="8" fill={leftFlipped ? '#2563EB' : '#DC2626'} stroke="#1F2933" strokeWidth="3" />
                <rect x="180" y="64" width="95" height="56" rx="8" fill={leftFlipped ? '#DC2626' : '#2563EB'} stroke="#1F2933" strokeWidth="3" />
                <text x="132" y="100" textAnchor="middle" fill="#FFF" fontSize="24" fontWeight="900">{leftFlipped ? 'S' : 'N'}</text>
                <text x="227" y="100" textAnchor="middle" fill="#FFF" fontSize="24" fontWeight="900">{leftFlipped ? 'N' : 'S'}</text>
                <text x="180" y="148" textAnchor="middle" fill="#1F2933" fontSize="13" fontWeight="900">Magnet A</text>
              </g>

              {/* Magnet B */}
              <g filter="url(#barDrop)" style={{ transform: `translateX(${attracts ? -48 : 0}px)`, transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}>
                <rect x="425" y="64" width="95" height="56" rx="8" fill={rightFlipped ? '#2563EB' : '#DC2626'} stroke="#1F2933" strokeWidth="3" />
                <rect x="520" y="64" width="95" height="56" rx="8" fill={rightFlipped ? '#DC2626' : '#2563EB'} stroke="#1F2933" strokeWidth="3" />
                <text x="472" y="100" textAnchor="middle" fill="#FFF" fontSize="24" fontWeight="900">{rightFlipped ? 'S' : 'N'}</text>
                <text x="567" y="100" textAnchor="middle" fill="#FFF" fontSize="24" fontWeight="900">{rightFlipped ? 'N' : 'S'}</text>
                <text x="520" y="148" textAnchor="middle" fill="#1F2933" fontSize="13" fontWeight="900">Magnet B</text>
              </g>
            </svg>

            <div className={`text-center py-2.5 px-4 rounded-xl font-fun font-bold text-sm border-2 border-[#2A343D] ${
              attracts ? 'bg-[#E5F6DF] text-[#1D5A20]' : 'bg-[#FEE2E2] text-[#991B1B]'
            }`}>
              {attracts ? (
                <Bi inline lang={lang} text={{
                  en: `🤝 ${leftFacing} faces ${rightFacing} → OPPOSITE POLES ATTRACT! (Pull together!)`,
                  id: `🤝 ${leftFacing} bertemu ${rightFacing} → KUTUB BERBEDA TARIK-MENARIK!`,
                }} />
              ) : (
                <Bi inline lang={lang} text={{
                  en: `↔️ ${leftFacing} faces ${rightFacing} → LIKE POLES REPEL! (Push apart!)`,
                  id: `↔️ ${leftFacing} bertemu ${rightFacing} → KUTUB SENAMA TOLAK-MENOLAK!`,
                }} />
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 8-OBJECT MAGNETIC SORTER */}
      {tab === 'sorter' && (
        <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7]">
          <h4 className="font-editorial font-bold text-lg mb-1">
            🔍 <Bi inline lang={lang} text={{ en: 'Magnetic vs. Non-Magnetic Sorter Challenge', id: 'Tantangan Uji Benda Magnetik vs. Non-Magnetik' }} />
          </h4>
          <p className="text-sm opacity-80 mb-4">
            <Bi inline lang={lang} text={{
              en: 'Tap any everyday object below to test it with our giant horseshoe magnet! Watch out for tricky metals!',
              id: 'Ketuk benda sehari-hari di bawah untuk mengujinya dengan magnet ladam! Hati-hati dengan logam pengecoh!',
            }} />
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
            {SORTER_OBJECTS.map((obj) => {
              const tested = testedIds.includes(obj.id);
              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => {
                    setActiveObjId(obj.id);
                    if (!tested) setTestedIds((prev) => [...prev, obj.id]);
                    onInteract?.();
                  }}
                  className={`p-3 rounded-xl border-2 border-[#2A343D] text-left cursor-pointer transition ${
                    activeObjId === obj.id
                      ? 'bg-[#F7CB3D] shadow-[3px_3px_0px_#1F2933] -translate-y-0.5'
                      : tested
                        ? obj.magnetic ? 'bg-[#E5F6DF]' : 'bg-[#F3EAD6]'
                        : 'bg-white hover:bg-[#FFF8D6]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{obj.emoji}</span>
                    {tested && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-fun font-bold ${
                        obj.magnetic ? 'bg-[#3A7D34] text-white' : 'bg-[#64748B] text-white'
                      }`}>
                        {obj.magnetic ? '🧲 YES' : '✗ NO'}
                      </span>
                    )}
                  </div>
                  <div className="font-fun font-bold text-xs sm:text-sm mt-1">
                    {lang === 'id' ? obj.name.id : obj.name.en}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Result Box */}
          <div className={`rounded-xl border-2 border-[#2A343D] p-4 flex flex-wrap items-center justify-between gap-3 ${
            activeObj.magnetic ? 'bg-[#E5F6DF]' : 'bg-[#FFF0DB]'
          }`}>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{activeObj.magnetic ? '🧲' : '🚫'}</span>
              <div>
                <div className="font-fun font-bold text-base">
                  {activeObj.emoji} {lang === 'id' ? activeObj.name.id : activeObj.name.en} →{' '}
                  {activeObj.magnetic
                    ? lang === 'id' ? 'MAGNETIK (Menempel!)' : 'MAGNETIC (Sticks!)'
                    : lang === 'id' ? 'NON-MAGNETIK (Tidak ditarik!)' : 'NON-MAGNETIC (Not attracted!)'}
                </div>
                <p className="text-sm font-semibold opacity-90">
                  <Bi inline lang={lang} text={activeObj.note} />
                </p>
              </div>
            </div>
            <div className="text-xs font-fun font-bold px-3 py-1 rounded-full bg-white border border-[#2A343D]">
              {testedIds.length} / {SORTER_OBJECTS.length} Tested
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ELECTROMAGNET FAIR-TEST STUDIO (CAMBRIDGE TWSa!) */}
      {tab === 'electromagnet' && (
        <div className="scrapbook-card rounded-2xl p-5 bg-[#FFFDF7] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-fun font-bold bg-[#FFF3CC] text-[#8E5300] border border-[#D98B1E]">
                ⚡ <Bi inline lang={lang} text={{ en: 'Cambridge Fair Test Studio — Electromagnet Strength!', id: 'Studio Uji Adil Cambridge — Kekuatan Elektromagnet!' }} />
              </span>
              <h3 className="text-xl font-editorial font-bold mt-1.5">
                <Bi lang={lang} text={{ en: 'How Many Steel Paperclips Can Your Electromagnet Lift?', id: 'Berapa Klip Baja yang Mampu Diangkat Elektromagnetmu?' }} />
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setPowerOn((p) => !p);
                onInteract?.();
              }}
              className={`px-4 py-2 rounded-xl font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer ${
                powerOn ? 'bg-[#16A34A] text-white' : 'bg-[#DC2626] text-white'
              }`}
            >
              {powerOn ? '⚡ Switch: ON' : '🔌 Switch: OFF'}
            </button>
          </div>

          {/* 3 Fair-Test Control Groups */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Control 1: Coils */}
            <div className="rounded-xl border-2 border-[#1F2933] bg-[#FAF5E8] p-3">
              <div className="font-fun font-bold text-xs uppercase text-[#1D476E] mb-2">
                🌀 {lang === 'id' ? 'Jumlah Lilitan Kawat' : 'Copper Wire Coils'}
              </div>
              <div className="flex gap-1.5">
                {([10, 20, 40] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => { setCoils(n); onInteract?.(); }}
                    className={`flex-1 py-2 rounded-lg font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                      coils === n ? 'bg-[#EE7B24] text-white' : 'bg-white hover:bg-[#FFF0DB]'
                    }`}
                  >
                    {n} {lang === 'id' ? 'Lilit' : 'Turns'}
                  </button>
                ))}
              </div>
            </div>

            {/* Control 2: Batteries */}
            <div className="rounded-xl border-2 border-[#1F2933] bg-[#FAF5E8] p-3">
              <div className="font-fun font-bold text-xs uppercase text-[#1D476E] mb-2">
                🔋 {lang === 'id' ? 'Jumlah Baterai (1,5V)' : 'Battery Cells (1.5V)'}
              </div>
              <div className="flex gap-1.5">
                {([1, 2] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => { setCells(c); onInteract?.(); }}
                    className={`flex-1 py-2 rounded-lg font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                      cells === c ? 'bg-[#224E7A] text-white' : 'bg-white hover:bg-[#E3F1FA]'
                    }`}
                  >
                    {c} × 1.5V ({c * 1.5}V)
                  </button>
                ))}
              </div>
            </div>

            {/* Control 3: Core Material */}
            <div className="rounded-xl border-2 border-[#1F2933] bg-[#FAF5E8] p-3">
              <div className="font-fun font-bold text-xs uppercase text-[#1D476E] mb-2">
                🔩 {lang === 'id' ? 'Bahan Inti (Core)' : 'Core Material'}
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => { setCore('iron'); onInteract?.(); }}
                  className={`flex-1 py-2 rounded-lg font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                    core === 'iron' ? 'bg-[#3A7D34] text-white' : 'bg-white hover:bg-[#E5F6DF]'
                  }`}
                >
                  🔩 {lang === 'id' ? 'Besi Lunak' : 'Soft Iron'}
                </button>
                <button
                  type="button"
                  onClick={() => { setCore('plastic'); onInteract?.(); }}
                  className={`flex-1 py-2 rounded-lg font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                    core === 'plastic' ? 'bg-[#DC2626] text-white' : 'bg-white hover:bg-[#FEE2E2]'
                  }`}
                >
                  🥤 {lang === 'id' ? 'Plastik' : 'Plastic'}
                </button>
              </div>
            </div>
          </div>

          {/* Live Animated Electromagnet SVG Rig */}
          <div className="rounded-2xl border-2 border-[#1F2933] bg-[#0F172A] p-4">
            <svg viewBox="0 0 740 245" className="w-full h-auto select-none">
              {/* Battery Pack (Left) */}
              <rect x="34" y="64" width="120" height="72" rx="12" fill="#F7CB3D" stroke="#FFFFFF" strokeWidth="2.5" />
              <text x="94" y="96" textAnchor="middle" fill="#1F2933" fontSize="15" fontWeight="900">
                🔋 {cells * 1.5}V DC
              </text>
              <text x="94" y="118" textAnchor="middle" fill="#78350F" fontSize="11.5" fontWeight="800">
                {cells} {cells === 1 ? 'Cell' : 'Cells'} • {powerOn ? 'CLOSED' : 'OPEN'}
              </text>

              {/* Wires */}
              <path
                d="M154,84 L242,84"
                fill="none"
                stroke={powerOn ? '#FACC15' : '#64748B'}
                strokeWidth="5"
                strokeDasharray={powerOn ? '8 5' : 'none'}
                className={powerOn ? 'animate-dash-flow' : undefined}
              />
              <path
                d="M154,116 L204,116 L204,186 L498,186 L498,116 L464,116"
                fill="none"
                stroke={powerOn ? '#38BDF8' : '#64748B'}
                strokeWidth="5"
                strokeDasharray={powerOn ? '8 5' : 'none'}
                className={powerOn ? 'animate-dash-flow' : undefined}
              />

              {/* Nail / Plastic Straw Core */}
              <rect
                x="232"
                y="84"
                width="260"
                height="34"
                rx="10"
                fill={core === 'iron' ? '#94A3B8' : '#F472B6'}
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <polygon
                points="492,86 520,101 492,116"
                fill={core === 'iron' ? '#CBD5E1' : '#F9A8D4'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />

              {/* Visual Wire Coils Scaling With Selected Turn Count */}
              {Array.from({ length: coils === 10 ? 5 : coils === 20 ? 9 : 15 }).map((_, i, arr) => {
                const startX = 256;
                const span = 212;
                const x = startX + (i / Math.max(1, arr.length - 1)) * span;
                return (
                  <rect
                    key={i}
                    x={x}
                    y="75"
                    width="9"
                    height="52"
                    rx="4.5"
                    fill={powerOn ? '#FB923C' : '#9A3412'}
                    stroke="#431407"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* Glowing Field Arcs When Magnetized */}
              {clipsLifted > 0 && (
                <g fill="none" stroke="#38BDF8" strokeWidth={cells === 2 ? 3.5 : 2.5} strokeDasharray="8 6" opacity="0.88" className="animate-dash-flow">
                  <path d="M250,68 Q370,14 495,68" />
                  <path d="M250,134 Q370,174 495,134" />
                </g>
              )}

              {/* Lifted Steel Paperclips Counter Card (Right) */}
              <rect x="546" y="34" width="166" height="176" rx="16" fill="#1E293B" stroke={clipsLifted > 0 ? '#4ADE80' : '#64748B'} strokeWidth="3" />
              <text x="629" y="64" textAnchor="middle" fill="#BAE6FD" fontSize="13" fontWeight="900">
                📎 {lang === 'id' ? 'KLIP TERANGKAT' : 'CLIPS LIFTED'}
              </text>
              <text x="629" y="122" textAnchor="middle" fill={clipsLifted > 0 ? '#4ADE80' : '#94A3B8'} fontSize="50" fontWeight="900">
                {clipsLifted}
              </text>
              <text x="629" y="154" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="800">
                {core === 'plastic'
                  ? lang === 'id' ? 'Inti Plastik = 0!' : 'Plastic Core = 0!'
                  : !powerOn
                    ? lang === 'id' ? 'Sakelar OFF = 0!' : 'Switch OFF = 0!'
                    : `${coils} Turns × ${cells * 1.5}V`}
              </text>
              <text x="629" y="188" textAnchor="middle" fontSize="18">
                {clipsLifted === 0 ? '—' : clipsLifted <= 6 ? '📎📎📎' : clipsLifted <= 12 ? '📎📎📎📎📎' : '📎📎📎📎📎📎📎'}
              </text>

              {/* Bottom Fair Test Tip */}
              <rect x="34" y="206" width="490" height="28" rx="14" fill="#1E293B" />
              <text x="279" y="224" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="800">
                {lang === 'id'
                  ? '💡 Uji Adil: Ubah SATU variabel saja (lilitan ATAU baterai) untuk hasil akurat!'
                  : '💡 Fair Test Rule: Change ONLY ONE variable (coils OR cells) at a time!'}
              </text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};
