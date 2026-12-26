import React, { useState, useEffect, lazy, Suspense } from 'react';
import { CHAPTERS } from './data/chapters';
import { LangMode, UserProgress } from './types/curriculum';
import { Header, NavTab } from './components/Header';
import { HomeView } from './components/HomeView';

const ChapterView = lazy(() =>
  import('./components/ChapterView').then((m) => ({ default: m.ChapterView }))
);
const PhysicsLabHub = lazy(() =>
  import('./components/labs/PhysicsLabHub').then((m) => ({ default: m.PhysicsLabHub }))
);
const TestArenaView = lazy(() =>
  import('./components/TestArenaView').then((m) => ({ default: m.TestArenaView }))
);
const GlossaryBadgesView = lazy(() =>
  import('./components/GlossaryBadgesView').then((m) => ({ default: m.GlossaryBadgesView }))
);

const DEFAULT_PROGRESS: UserProgress = {
  xp: 20,
  completedChapters: [],
  watchedVideos: [],
  labsTried: [],
  chapterQuizBest: {},
  chapterTFBest: {},
  chapterMatchDone: [],
  megaExamBest: null,
  fairTestBest: null,
  lightningHighScore: 0,
  mythsSolved: [],
  masteredVocab: [],
};

const STORAGE_KEY = 'ipasquest_upper_primary_v2';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTERS[0].id);
  const [lang, setLang] = useState<LangMode>('bilingual');
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('physiquest_upper_primary_v1');
      if (saved) return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const activeChapter = CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];

  const handleSelectChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setActiveTab('chapter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addXp = (amount: number) => {
    setProgress((p) => ({ ...p, xp: p.xp + amount }));
  };

  const handleVideoWatched = (videoId: string) => {
    setProgress((p) => {
      if (p.watchedVideos.includes(videoId)) return p;
      return { ...p, watchedVideos: [...p.watchedVideos, videoId], xp: p.xp + 20 };
    });
  };

  const handleLabTried = (chapterId: string) => {
    setProgress((p) => {
      if (p.labsTried.includes(chapterId)) return p;
      return { ...p, labsTried: [...p.labsTried, chapterId], xp: p.xp + 25 };
    });
  };

  // Note: Per-question XP is already added live via onInstantXp, so completion saves best scores cleanly!
  const handleChapterQuizComplete = (chapterId: string, score: number, total: number) => {
    setProgress((p) => {
      const prev = p.chapterQuizBest[chapterId];
      const best = !prev || score > prev.score ? { score, total } : prev;
      return {
        ...p,
        chapterQuizBest: { ...p.chapterQuizBest, [chapterId]: best },
      };
    });
  };

  const handleChapterTFComplete = (chapterId: string, score: number, total: number) => {
    setProgress((p) => {
      const prev = p.chapterTFBest[chapterId];
      const best = !prev || score > prev.score ? { score, total } : prev;
      return {
        ...p,
        chapterTFBest: { ...p.chapterTFBest, [chapterId]: best },
      };
    });
  };

  const handleMatchComplete = (chapterId: string) => {
    setProgress((p) => {
      const already = p.chapterMatchDone.includes(chapterId);
      return {
        ...p,
        xp: p.xp + (already ? 15 : 40),
        chapterMatchDone: already ? p.chapterMatchDone : [...p.chapterMatchDone, chapterId],
      };
    });
  };

  const handleVocabToggle = (termEn: string) => {
    setProgress((p) => {
      const exists = p.masteredVocab.includes(termEn);
      return {
        ...p,
        xp: exists ? p.xp : p.xp + 5,
        masteredVocab: exists
          ? p.masteredVocab.filter((t) => t !== termEn)
          : [...p.masteredVocab, termEn],
      };
    });
  };

  const handleMegaExamDone = (score: number, total: number) => {
    setProgress((p) => {
      const best = !p.megaExamBest || score > p.megaExamBest.score ? { score, total } : p.megaExamBest;
      return { ...p, megaExamBest: best };
    });
  };

  const handleFairTestDone = (score: number, total: number) => {
    setProgress((p) => {
      const best = !p.fairTestBest || score > p.fairTestBest.score ? { score, total } : p.fairTestBest;
      return { ...p, fairTestBest: best };
    });
  };

  const handleLightningDone = (score: number) => {
    setProgress((p) => ({
      ...p,
      lightningHighScore: Math.max(p.lightningHighScore, score),
    }));
  };

  const handleMythSolved = (mythId: string) => {
    setProgress((p) => {
      if (p.mythsSolved.includes(mythId)) return p;
      return { ...p, xp: p.xp + 10, mythsSolved: [...p.mythsSolved, mythId] };
    });
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('physiquest_upper_primary_v1');
  };

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0">
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        lang={lang}
        onChangeLang={setLang}
        progress={progress}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            lang={lang}
            progress={progress}
            onSelectChapter={handleSelectChapter}
            onNavigate={handleNavigate}
          />
        )}

        <Suspense
          fallback={
            <div className="max-w-4xl mx-auto px-4 py-16 text-center font-fun font-bold text-lg text-[#224E7A]">
              🌏 Loading IPASQuest studio...
            </div>
          }
        >
          {activeTab === 'chapter' && (
            <ChapterView
              chapter={activeChapter}
              lang={lang}
              progress={progress}
              onSelectChapter={handleSelectChapter}
              onVideoWatched={handleVideoWatched}
              onLabTried={handleLabTried}
              onQuizComplete={handleChapterQuizComplete}
              onTFComplete={handleChapterTFComplete}
              onMatchComplete={handleMatchComplete}
              onVocabToggle={handleVocabToggle}
              onBonusXp={addXp}
            />
          )}

          {activeTab === 'labs' && (
            <PhysicsLabHub
              lang={lang}
              labsTried={progress.labsTried}
              onLabTried={handleLabTried}
            />
          )}

          {activeTab === 'tests' && (
            <TestArenaView
              lang={lang}
              progress={progress}
              onChapterQuizDone={handleChapterQuizComplete}
              onMegaExamDone={handleMegaExamDone}
              onFairTestDone={handleFairTestDone}
              onLightningDone={handleLightningDone}
              onMythSolved={handleMythSolved}
              onInstantXp={addXp}
            />
          )}

          {activeTab === 'glossary' && (
            <GlossaryBadgesView
              lang={lang}
              progress={progress}
              onResetProgress={handleResetProgress}
            />
          )}
        </Suspense>
      </main>

      {/* Playful Scrapbook Footer */}
      <footer className="bg-[#1F2933] text-[#FAF5E8] border-t-4 border-[#F7CB3D] py-8 mt-auto print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="font-editorial font-extrabold text-xl">
              🌏 IPAS<span className="text-[#F7CB3D]">Quest</span>! — IPAS SD Kelas 4, 5 & 6
            </div>
            <p className="text-xs text-[#CBE2EE] mt-1 font-semibold">
              Bilingual English–Indonesia • Kurikulum Merdeka IPAS (Fase B & C) × Cambridge Primary Science & Global Perspectives
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 text-xs font-fun font-bold">
            <span className="px-3 py-1 rounded-full bg-white/10">12 IPAS Chapters</span>
            <span className="px-3 py-1 rounded-full bg-white/10">36 YT Videos (ID + EN)</span>
            <span className="px-3 py-1 rounded-full bg-white/10">12 Interactive Labs</span>
            <span className="px-3 py-1 rounded-full bg-white/10">265+ Tests</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
