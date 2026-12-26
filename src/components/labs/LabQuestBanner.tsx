import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { BiText, LangMode } from '../../types/curriculum';
import { Bi } from '../CollageDecor';
import { playQuestClearSound } from '../../utils/soundFx';
import { CheckCircle2, Sparkles, Target } from 'lucide-react';

export interface LabQuestItem {
  id: string;
  title: BiText;
  hint: BiText;
  achieved: boolean;
}

interface LabQuestBannerProps {
  lang: LangMode;
  quests: LabQuestItem[];
  completedQuests?: string[];
  onQuestComplete?: (questId: string) => void;
}

export const LabQuestBanner: React.FC<LabQuestBannerProps> = ({
  lang,
  quests,
  completedQuests = [],
  onQuestComplete,
}) => {
  const firedRef = useRef<Set<string>>(new Set(completedQuests));
  const [recentBanner, setRecentBanner] = useState<BiText | null>(null);

  useEffect(() => {
    completedQuests.forEach((id) => firedRef.current.add(id));
  }, [completedQuests]);

  useEffect(() => {
    for (const q of quests) {
      if (q.achieved && !firedRef.current.has(q.id)) {
        firedRef.current.add(q.id);
        onQuestComplete?.(q.id);
        playQuestClearSound();
        confetti({ particleCount: 45, spread: 58, origin: { y: 0.72 } });
        setRecentBanner(q.title);
      }
    }
  }, [quests, onQuestComplete]);

  useEffect(() => {
    if (!recentBanner) return;
    const t = setTimeout(() => setRecentBanner(null), 4200);
    return () => clearTimeout(t);
  }, [recentBanner]);

  const doneCount = quests.filter(
    (q) => q.achieved || completedQuests.includes(q.id)
  ).length;
  const allDone = doneCount === quests.length;

  return (
    <div
      className={`rounded-2xl border-2 border-[#1F2933] p-4 space-y-3 transition ${
        allDone
          ? 'bg-[#E5F6DF] shadow-[3px_3px_0px_#2B6E2A]'
          : 'bg-[#FFF8D6] shadow-[3px_3px_0px_#1F2933]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-[#EE7B24] text-white border-2 border-[#1F2933] flex items-center justify-center shrink-0">
            <Target className="w-4 h-4" />
          </span>
          <div>
            <div className="font-fun font-bold text-xs sm:text-sm text-[#1F2933]">
              <Bi
                inline
                lang={lang}
                text={{
                  en: 'Guided Lab Quests (+25 XP each!)',
                  id: 'Misi Eksperimen Terpandu (+25 XP tiap misi!)',
                }}
              />
            </div>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] ${
            allDone ? 'bg-[#3A7D34] text-white' : 'bg-white text-[#1F2933]'
          }`}
        >
          {allDone ? '🏆 ' : '🎯 '}
          {doneCount} / {quests.length}{' '}
          {lang === 'id' ? 'Misi Selesai' : 'Quests Cleared'}
        </span>
      </div>

      {recentBanner && (
        <div className="rounded-xl bg-[#3A7D34] text-white border-2 border-[#1F2933] px-3.5 py-2 font-fun font-bold text-xs sm:text-sm flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-[#F7CB3D] shrink-0" />
          <span>
            {lang === 'id'
              ? `Misi Berhasil (+25 XP): ${recentBanner.id}`
              : `Quest Cleared (+25 XP): ${recentBanner.en}`}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {quests.map((q, idx) => {
          const isDone = q.achieved || completedQuests.includes(q.id);
          return (
            <div
              key={q.id}
              className={`rounded-xl border-2 p-3 transition flex flex-col justify-between gap-1.5 ${
                isDone
                  ? 'bg-white border-[#2B6E2A] ring-2 ring-[#3A7D34]/30'
                  : 'bg-[#FFFDF7] border-[#1F2933]/35'
              }`}
            >
              <div className="flex items-start justify-between gap-1.5">
                <span className="font-fun font-bold text-xs text-[#1F2933] leading-snug">
                  <span className="text-[#D95B24] mr-1">#{idx + 1}</span>
                  <Bi inline lang={lang} text={q.title} />
                </span>
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-[#2B6E2A] shrink-0 mt-0.5" />
                ) : (
                  <span className="text-[10px] font-fun font-bold px-1.5 py-0.5 rounded bg-[#FFF0DB] text-[#B84710] shrink-0">
                    +25 XP
                  </span>
                )}
              </div>
              <p className="text-[11px] font-semibold text-[#475569] leading-snug">
                {isDone ? (
                  <span className="text-[#2B6E2A] font-bold">
                    ✓ {lang === 'id' ? 'Tercapai! Keren!' : 'Achieved! Great science!'}
                  </span>
                ) : (
                  <>
                    💡 <Bi inline lang={lang} text={q.hint} />
                  </>
                )}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
