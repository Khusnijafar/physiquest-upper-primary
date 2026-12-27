import React, { useState } from 'react';
import { CHAPTERS, GRADE_META } from '../../data/chapters';
import { IPA_LAB_QUEST_IDS, TOTAL_IPA_LAB_QUESTS } from '../../data/gamification';
import { GradeLevel, LangMode } from '../../types/curriculum';
import { Bi, WashiTape } from '../CollageDecor';
import { ForcesLab } from './ForcesLab';
import { LightLab } from './LightLab';
import { SoundLab } from './SoundLab';
import { ElectricityLab } from './ElectricityLab';
import { MagnetsLab } from './MagnetsLab';
import { EnergySpaceLab } from './EnergySpaceLab';
import { PlantsLab } from './PlantsLab';
import { MatterLab } from './MatterLab';
import { CultureEconomyLab } from './CultureEconomyLab';
import { EcosystemLab } from './EcosystemLab';
import { HumanBodyLab } from './HumanBodyLab';
import { IndonesiaWorldLab } from './IndonesiaWorldLab';

export const ChapterLabRenderer: React.FC<{
  chapterId: string;
  lang: LangMode;
  onInteract?: () => void;
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}> = ({ chapterId, lang, onInteract, completedQuests = [], onQuestComplete }) => {
  switch (chapterId) {
    case 'plants-photosynthesis':
      return <PlantsLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'states-of-matter':
      return <MatterLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'forces-motion':
      return <ForcesLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'culture-economy':
      return <CultureEconomyLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'light-shadows':
      return <LightLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'sound-vibrations':
      return <SoundLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'ecosystems-earth':
      return <EcosystemLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'magnets-magnetism':
      return <MagnetsLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'human-body-systems':
      return <HumanBodyLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'electricity-circuits':
      return <ElectricityLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'energy-heat-space':
      return <EnergySpaceLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    case 'indonesia-history-world':
      return <IndonesiaWorldLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
    default:
      return <PlantsLab lang={lang} onInteract={onInteract} completedQuests={completedQuests} onQuestComplete={onQuestComplete} />;
  }
};

export const PhysicsLabHub: React.FC<{
  lang: LangMode;
  labsTried: string[];
  completedLabQuests: string[];
  onLabTried: (chapterId: string) => void;
  onLabQuestComplete: (questId: string) => void;
}> = ({ lang, labsTried, completedLabQuests, onLabTried, onLabQuestComplete }) => {
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeLevel>('all');
  const [selectedId, setSelectedId] = useState(CHAPTERS[0].id);

  const visibleChapters = gradeFilter === 'all' ? CHAPTERS : CHAPTERS.filter((c) => c.grade === gradeFilter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Banner */}
      <div className="relative rounded-3xl border-[3px] border-[#1F2933] crumpled-green paper-grain p-6 sm:p-8 text-white shadow-[6px_7px_0px_#1F2933] overflow-hidden">
        <WashiTape color="yellow" className="absolute -top-2.5 left-8 -rotate-3" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#F7CB3D] text-[#1F2933] font-fun font-bold text-xs border-2 border-[#1F2933]">
              🧪 <Bi inline lang={lang} text={{ en: '12 Interactive IPAS Labs • Grades 4, 5 & 6', id: '12 Lab Virtual IPAS Interaktif • Kelas 4, 5 & 6' }} />
            </span>
            <h1 className="text-3xl sm:text-4xl font-editorial font-extrabold mt-2">
              <Bi lang={lang} text={{ en: 'IPAS Interactive Lab & Simulation Bench', id: 'Taman Eksperimen Virtual IPAS SD' }} idClassName="text-lg sm:text-xl text-[#FFF3C4] font-normal italic mt-1" />
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/95 font-semibold">
              <Bi lang={lang} text={{
                en: 'Experiment across Biology, Matter, Physics, and Social Studies — from Photosynthesis and Particles to Circuits, Heartbeat & Nusantara Time Zones!',
                id: 'Bereksperimen di Biologi, Wujud Zat, Fisika, hingga IPS — mulai dari Fotosintesis & Partikel hingga Listrik, Jantung & Zona Waktu Nusantara!',
              }} idClassName="text-sm text-[#E5F6DF] italic mt-0.5" />
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <div className="bg-[#FFFDF7] text-[#1F2933] rounded-2xl border-2 border-[#1F2933] px-4 py-2.5 text-center shadow-[4px_4px_0px_#1F2933]">
              <div className="font-fun font-bold text-2xl text-[#2B6E2A]">{labsTried.length} / {CHAPTERS.length}</div>
              <div className="text-[11px] font-fun font-bold">
                <Bi inline lang={lang} text={{ en: 'Labs Explored', id: 'Lab Dicoba' }} />
              </div>
            </div>
            <div className="bg-[#F7CB3D] text-[#1F2933] rounded-2xl border-2 border-[#1F2933] px-4 py-2.5 text-center shadow-[4px_4px_0px_#1F2933]">
              <div className="font-fun font-bold text-2xl text-[#9A3412]">🎯 {completedLabQuests.length} / {TOTAL_IPA_LAB_QUESTS}</div>
              <div className="text-[11px] font-fun font-bold">
                <Bi inline lang={lang} text={{ en: 'IPAS Lab Quests', id: 'Misi Lab IPAS' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grade Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {(['all', 4, 5, 6] as const).map((g) => (
          <button
            key={String(g)}
            onClick={() => {
              setGradeFilter(g);
              if (g !== 'all') {
                const first = CHAPTERS.find((c) => c.grade === g);
                if (first) setSelectedId(first.id);
              }
            }}
            className={`px-4 py-2 rounded-full font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
              gradeFilter === g
                ? 'bg-[#224E7A] text-white shadow-[3px_3px_0px_#1F2933]'
                : 'bg-[#FFFDF7] hover:bg-[#FFF5D6]'
            }`}
          >
            {g === 'all'
              ? lang === 'id' ? '🌟 Semua Kelas (12 Lab)' : '🌟 All Grades (12 Labs)'
              : `${GRADE_META[g].emoji} ${lang === 'id' ? GRADE_META[g].label.id : GRADE_META[g].label.en} (4)`}
          </button>
        ))}
      </div>

      {/* Lab Selector Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {visibleChapters.map((ch) => {
          const active = selectedId === ch.id;
          const tried = labsTried.includes(ch.id);
          const questIds = IPA_LAB_QUEST_IDS[ch.id] || [];
          const qDone = questIds.filter((q) => completedLabQuests.includes(q)).length;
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
              <div className="flex items-center justify-between gap-1">
                <span className="text-xl">{ch.emoji}</span>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-fun font-bold px-2 py-0.5 rounded-full bg-white/80 border border-[#1F2933]/30">
                    {lang === 'id' ? `Kls ${ch.grade}` : `G${ch.grade}`}
                  </span>
                  {questIds.length > 0 ? (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-fun font-bold ${
                      qDone === questIds.length ? 'bg-[#3A7D34] text-white' : 'bg-[#FFF0DB] text-[#B84710]'
                    }`}>
                      🎯 {qDone}/{questIds.length}
                    </span>
                  ) : tried ? (
                    <span className="text-xs bg-[#3A7D34] text-white px-1.5 py-0.5 rounded-full font-fun font-bold">✓</span>
                  ) : null}
                </div>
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
        completedQuests={completedLabQuests}
        onQuestComplete={onLabQuestComplete}
      />
    </div>
  );
};
