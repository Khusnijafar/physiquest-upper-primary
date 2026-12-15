import React, { useState } from 'react';
import { CHAPTERS } from '../../data/chapters';
import { LangMode } from '../../types/curriculum';
import { Bi, WashiTape } from '../CollageDecor';
import { ForcesLab } from './ForcesLab';
import { LightLab } from './LightLab';
import { SoundLab } from './SoundLab';
import { ElectricityLab } from './ElectricityLab';
import { MagnetsLab } from './MagnetsLab';
import { EnergySpaceLab } from './EnergySpaceLab';

export const ChapterLabRenderer: React.FC<{
  chapterId: string;
  lang: LangMode;
  onInteract?: () => void;
}> = ({ chapterId, lang, onInteract }) => {
  switch (chapterId) {
    case 'forces-motion':
      return <ForcesLab lang={lang} onInteract={onInteract} />;
    case 'light-shadows':
      return <LightLab lang={lang} onInteract={onInteract} />;
    case 'sound-vibrations':
      return <SoundLab lang={lang} onInteract={onInteract} />;
    case 'electricity-circuits':
      return <ElectricityLab lang={lang} onInteract={onInteract} />;
    case 'magnets-magnetism':
      return <MagnetsLab lang={lang} onInteract={onInteract} />;
    case 'energy-heat-space':
      return <EnergySpaceLab lang={lang} onInteract={onInteract} />;
    default:
      return <ForcesLab lang={lang} onInteract={onInteract} />;
  }
};

export const PhysicsLabHub: React.FC<{
  lang: LangMode;
  labsTried: string[];
  onLabTried: (chapterId: string) => void;
}> = ({ lang, labsTried, onLabTried }) => {
  const [selectedId, setSelectedId] = useState(CHAPTERS[0].id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Banner */}
      <div className="relative rounded-3xl border-[3px] border-[#1F2933] crumpled-green paper-grain p-6 sm:p-8 text-white shadow-[6px_7px_0px_#1F2933] overflow-hidden">
        <WashiTape color="yellow" className="absolute -top-2.5 left-8 -rotate-3" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#F7CB3D] text-[#1F2933] font-fun font-bold text-xs border-2 border-[#1F2933]">
              🧪 <Bi inline lang={lang} text={{ en: 'Hands-On Cambridge Virtual Lab Bench', id: 'Meja Eksperimen Virtual Cambridge' }} />
            </span>
            <h1 className="text-3xl sm:text-4xl font-editorial font-extrabold mt-2">
              <Bi lang={lang} text={{ en: 'Interactive Physics Playground', id: 'Taman Eksperimen Fisika Interaktif' }} idClassName="text-lg sm:text-xl text-[#FFF3C4] font-normal italic mt-1" />
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/95 font-semibold">
              <Bi lang={lang} text={{
                en: 'Test hypotheses, change variables, and see invisible physics forces come alive across all 6 Upper Primary chapters!',
                id: 'Uji hipotesismu, ubah variabel, dan lihat gaya fisika tak terlihat menjadi nyata di semua 6 bab IPA SD!',
              }} idClassName="text-sm text-[#E5F6DF] italic mt-0.5" />
            </p>
          </div>
          <div className="bg-[#FFFDF7] text-[#1F2933] rounded-2xl border-2 border-[#1F2933] px-5 py-3 text-center shadow-[4px_4px_0px_#1F2933]">
            <div className="font-fun font-bold text-2xl text-[#2B6E2A]">{labsTried.length} / 6</div>
            <div className="text-xs font-fun font-bold">
              <Bi inline lang={lang} text={{ en: 'Labs Explored', id: 'Lab Dicoba' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Lab Selector Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {CHAPTERS.map((ch) => {
          const active = selectedId === ch.id;
          const tried = labsTried.includes(ch.id);
          return (
            <button
              key={ch.id}
              onClick={() => setSelectedId(ch.id)}
              className={`p-3 rounded-2xl border-2 border-[#1F2933] text-left cursor-pointer transition ${
                active
                  ? 'bg-[#F7CB3D] shadow-[4px_4px_0px_#1F2933] -translate-y-0.5'
                  : 'bg-[#FFFDF7] hover:bg-[#FFF5D6]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{ch.emoji}</span>
                {tried && <span className="text-xs bg-[#3A7D34] text-white px-1.5 py-0.5 rounded-full font-fun font-bold">✓</span>}
              </div>
              <div className="font-fun font-bold text-xs sm:text-sm mt-1.5 leading-snug">
                {lang === 'id' ? ch.title.id : ch.title.en}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Lab */}
      <ChapterLabRenderer
        chapterId={selectedId}
        lang={lang}
        onInteract={() => onLabTried(selectedId)}
      />
    </div>
  );
};
