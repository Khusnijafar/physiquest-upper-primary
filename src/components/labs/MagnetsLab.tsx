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

export const MagnetsLab: React.FC<MagnetsLabProps> = ({ lang, onInteract, completedQuests, onQuestComplete }) => {
  const [leftFlipped, setLeftFlipped] = useState(false);  // false = [N | S], true = [S | N]
  const [rightFlipped, setRightFlipped] = useState(false); // false = [N | S], true = [S | N]
  const [testedIds, setTestedIds] = useState<string[]>(['nail']);
  const [activeObjId, setActiveObjId] = useState<string>('nail');

  const leftFacing = leftFlipped ? 'N' : 'S';
  const rightFacing = rightFlipped ? 'S' : 'N';
  const attracts = leftFacing !== rightFacing;

  const activeObj = SORTER_OBJECTS.find((o) => o.id === activeObjId) || SORTER_OBJECTS[0];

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
      hint: { en: 'Test Aluminum Can, Copper Wire, or Gold Ring in the sorter!', id: 'Uji Kaleng Aluminium, Kawat Tembaga, atau Cincin Emas!' },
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
      {/* PART 1: POLE INTERACTION */}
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
          <div className="flex gap-2">
            <button
              onClick={() => { setLeftFlipped(!leftFlipped); onInteract?.(); }}
              className="px-3.5 py-2 rounded-xl bg-[#EE7B24] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
            >
              🔄 Flip Magnet A
            </button>
            <button
              onClick={() => { setRightFlipped(!rightFlipped); onInteract?.(); }}
              className="px-3.5 py-2 rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
            >
              🔄 Flip Magnet B
            </button>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-[#2A343D] bg-[#FAF5E8] p-4">
          <svg viewBox="0 0 700 175" className="w-full h-auto select-none">
            {/* Magnetic Field Arcs */}
            {attracts ? (
              <g stroke="#3A7D34" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.75">
                <path d="M 310 88 Q 350 40 390 88" />
                <path d="M 310 88 Q 350 136 390 88" />
                <line x1="312" y1="88" x2="388" y2="88" strokeWidth="3.5" />
              </g>
            ) : (
              <g stroke="#DC2626" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.75">
                <path d="M 275 88 Q 325 32 325 14" />
                <path d="M 275 88 Q 325 144 325 162" />
                <path d="M 425 88 Q 375 32 375 14" />
                <path d="M 425 88 Q 375 144 375 162" />
              </g>
            )}

            {/* Magnet A */}
            <g style={{ transform: `translateX(${attracts ? 48 : 0}px)`, transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <rect x="85" y="60" width="95" height="56" rx="8" fill={leftFlipped ? '#2563EB' : '#DC2626'} stroke="#1F2933" strokeWidth="3" />
              <rect x="180" y="60" width="95" height="56" rx="8" fill={leftFlipped ? '#DC2626' : '#2563EB'} stroke="#1F2933" strokeWidth="3" />
              <text x="132" y="96" textAnchor="middle" fill="#FFF" fontSize="24" fontWeight="900">{leftFlipped ? 'S' : 'N'}</text>
              <text x="227" y="96" textAnchor="middle" fill="#FFF" fontSize="24" fontWeight="900">{leftFlipped ? 'N' : 'S'}</text>
              <text x="180" y="142" textAnchor="middle" fill="#1F2933" fontSize="12" fontWeight="800">Magnet A</text>
            </g>

            {/* Magnet B */}
            <g style={{ transform: `translateX(${attracts ? -48 : 0}px)`, transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <rect x="425" y="60" width="95" height="56" rx="8" fill={rightFlipped ? '#2563EB' : '#DC2626'} stroke="#1F2933" strokeWidth="3" />
              <rect x="520" y="60" width="95" height="56" rx="8" fill={rightFlipped ? '#DC2626' : '#2563EB'} stroke="#1F2933" strokeWidth="3" />
              <text x="472" y="96" textAnchor="middle" fill="#FFF" fontSize="24" fontWeight="900">{rightFlipped ? 'S' : 'N'}</text>
              <text x="567" y="96" textAnchor="middle" fill="#FFF" fontSize="24" fontWeight="900">{rightFlipped ? 'N' : 'S'}</text>
              <text x="520" y="142" textAnchor="middle" fill="#1F2933" fontSize="12" fontWeight="800">Magnet B</text>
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

      {/* PART 2: 8-OBJECT MAGNETIC SORTER */}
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
    </div>
  );
};
