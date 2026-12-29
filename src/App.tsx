import React, { useState, useEffect, lazy, Suspense } from 'react';
import { CHAPTERS } from './data/chapters';
import { getLocalDateKey, getYesterdayDateKey } from './data/gamification';
import { LangMode, OsnBestRecord, UserProgress } from './types/curriculum';
import { Header, NavTab } from './components/Header';
import { HomeView } from './components/HomeView';
import { isSoundMuted, playClickSound, setSoundMuted } from './utils/soundFx';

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
  streakDays: 1,
  lastActiveDate: null,
  dailyQuestDoneDate: null,
  selectedAvatarId: 'globe-kid',
  completedLabQuests: [],
  sequencingDone: [],
  matchBlitzHighScore: 0,
  osnBestScore: null,
  osnAttempts: 0,
};

const STORAGE_KEY = 'ipasquest_upper_primary_v2';

interface AppRouteState {
  ipas: true;
  tab: NavTab;
  chapterId: string;
}

const VALID_TABS: NavTab[] = ['home', 'chapter', 'labs', 'tests', 'glossary'];

function parseRouteFromHash(hash: string): { tab: NavTab; chapterId: string } {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { tab: 'home', chapterId: CHAPTERS[0].id };
  }
  const parts = cleaned.split('/').filter(Boolean);
  if (parts[0] === 'chapter') {
    const found = CHAPTERS.find((c) => c.id === parts[1]);
    return { tab: 'chapter', chapterId: found ? found.id : CHAPTERS[0].id };
  }
  if (VALID_TABS.includes(parts[0] as NavTab)) {
    return { tab: parts[0] as NavTab, chapterId: CHAPTERS[0].id };
  }
  return { tab: 'home', chapterId: CHAPTERS[0].id };
}

function buildHashForRoute(tab: NavTab, chapterId: string): string {
  if (tab === 'home') return '#/';
  if (tab === 'chapter') return `#/chapter/${chapterId}`;
  return `#/${tab}`;
}

export default function App() {
  const initialRoute = parseRouteFromHash(window.location.hash);
  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab);
  const [activeChapterId, setActiveChapterId] = useState<string>(initialRoute.chapterId);
  const [autoOpenOsn, setAutoOpenOsn] = useState(false);
  const [lang, setLang] = useState<LangMode>('bilingual');
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());
  const [progress, setProgress] = useState<UserProgress>(() => {
    const today = getLocalDateKey();
    const yesterday = getYesterdayDateKey();
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('physiquest_upper_primary_v1');
      if (saved) {
        const parsed: UserProgress = { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
        let nextStreak = parsed.streakDays || 1;
        if (parsed.lastActiveDate === yesterday) {
          nextStreak = (parsed.streakDays || 1) + 1;
        } else if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
          nextStreak = 1;
        }
        return { ...parsed, streakDays: nextStreak, lastActiveDate: today };
      }
    } catch {
      // ignore storage errors
    }
    return { ...DEFAULT_PROGRESS, lastActiveDate: today };
  });

  // Sync browser History API so pressing Browser Back / Swipe Back returns to the
  // previous in-app screen (or Home) instead of exiting to Google!
  useEffect(() => {
    const current = parseRouteFromHash(window.location.hash);
    const baseUrl = window.location.pathname + window.location.search;
    const homeState: AppRouteState = { ipas: true, tab: 'home', chapterId: CHAPTERS[0].id };

    if (current.tab !== 'home') {
      // Seed an in-app Home history entry behind a direct deep-link so Browser Back lands on Home!
      window.history.replaceState(homeState, '', `${baseUrl}#/`);
      window.history.pushState(
        { ipas: true, tab: current.tab, chapterId: current.chapterId } satisfies AppRouteState,
        '',
        `${baseUrl}${buildHashForRoute(current.tab, current.chapterId)}`
      );
    } else if (!window.history.state?.ipas) {
      window.history.replaceState(homeState, '', baseUrl);
    }

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as Partial<AppRouteState> | null;
      if (state?.ipas && state.tab && VALID_TABS.includes(state.tab)) {
        setActiveTab(state.tab);
        if (state.chapterId && CHAPTERS.some((c) => c.id === state.chapterId)) {
          setActiveChapterId(state.chapterId);
        }
      } else {
        const parsed = parseRouteFromHash(window.location.hash);
        setActiveTab(parsed.tab);
        if (parsed.tab === 'chapter') {
          setActiveChapterId(parsed.chapterId);
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const pushRoute = (nextTab: NavTab, nextChapterId: string) => {
    if (nextTab === activeTab && (nextTab !== 'chapter' || nextChapterId === activeChapterId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const baseUrl = window.location.pathname + window.location.search;
    const nextHash = buildHashForRoute(nextTab, nextChapterId);
    const nextState: AppRouteState = { ipas: true, tab: nextTab, chapterId: nextChapterId };
    window.history.pushState(nextState, '', `${baseUrl}${nextHash}`);
    setActiveChapterId(nextChapterId);
    setActiveTab(nextTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) playClickSound();
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const activeChapter = CHAPTERS.find((c) => c.id === activeChapterId) || CHAPTERS[0];

  const handleSelectChapter = (chapterId: string) => {
    pushRoute('chapter', chapterId);
  };

  const handleNavigate = (tab: NavTab) => {
    pushRoute(tab, activeChapterId);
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

  const handleLabQuestComplete = (questId: string) => {
    setProgress((p) => {
      if (p.completedLabQuests.includes(questId)) return p;
      return {
        ...p,
        xp: p.xp + 25,
        completedLabQuests: [...p.completedLabQuests, questId],
      };
    });
  };

  const handleSequencingSolved = (challengeId: string) => {
    setProgress((p) => {
      if (p.sequencingDone.includes(challengeId)) return p;
      return {
        ...p,
        sequencingDone: [...p.sequencingDone, challengeId],
      };
    });
  };

  const handleMatchBlitzScore = (score: number) => {
    setProgress((p) => ({
      ...p,
      matchBlitzHighScore: Math.max(p.matchBlitzHighScore, score),
    }));
  };

  const handleCompleteDailyQuest = () => {
    const today = getLocalDateKey();
    setProgress((p) => {
      if (p.dailyQuestDoneDate === today) return p;
      return {
        ...p,
        xp: p.xp + 50,
        dailyQuestDoneDate: today,
        lastActiveDate: today,
        streakDays: Math.max(1, p.streakDays),
      };
    });
  };

  const handleSelectAvatar = (avatarId: string) => {
    playClickSound();
    setProgress((p) => ({ ...p, selectedAvatarId: avatarId }));
  };

  const handleOsnComplete = (record: OsnBestRecord, xpAwarded: number) => {
    setProgress((p) => {
      const prevBest = p.osnBestScore;
      const prevPct = prevBest && prevBest.maxPoints > 0 ? prevBest.points / prevBest.maxPoints : -999;
      const nextPct = record.maxPoints > 0 ? record.points / record.maxPoints : 0;
      const best = !prevBest || nextPct > prevPct || (nextPct === prevPct && record.points > prevBest.points)
        ? record
        : prevBest;
      return {
        ...p,
        xp: p.xp + xpAwarded,
        osnBestScore: best,
        osnAttempts: (p.osnAttempts || 0) + 1,
      };
    });
  };

  const handleLaunchOsn = () => {
    playClickSound();
    setAutoOpenOsn(true);
    pushRoute('tests', activeChapterId);
  };

  const handleResetProgress = () => {
    setProgress({ ...DEFAULT_PROGRESS, lastActiveDate: getLocalDateKey() });
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('physiquest_upper_primary_v1');
  };

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0 overflow-x-clip">
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        lang={lang}
        onChangeLang={setLang}
        progress={progress}
        soundMuted={muted}
        onToggleMute={handleToggleMute}
      />

      <main className="flex-1 min-w-0 w-full">
        {activeTab === 'home' && (
          <HomeView
            lang={lang}
            progress={progress}
            onSelectChapter={handleSelectChapter}
            onNavigate={handleNavigate}
            onLaunchOsn={handleLaunchOsn}
            onCompleteDailyQuest={handleCompleteDailyQuest}
            onInstantXp={addXp}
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
              onBackHome={() => handleNavigate('home')}
              onSelectChapter={handleSelectChapter}
              onVideoWatched={handleVideoWatched}
              onLabTried={handleLabTried}
              onLabQuestComplete={handleLabQuestComplete}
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
              completedLabQuests={progress.completedLabQuests}
              onLabTried={handleLabTried}
              onLabQuestComplete={handleLabQuestComplete}
            />
          )}

          {activeTab === 'tests' && (
            <TestArenaView
              lang={lang}
              progress={progress}
              autoOpenOsn={autoOpenOsn}
              onConsumedAutoOsn={() => setAutoOpenOsn(false)}
              onChapterQuizDone={handleChapterQuizComplete}
              onMegaExamDone={handleMegaExamDone}
              onFairTestDone={handleFairTestDone}
              onLightningDone={handleLightningDone}
              onMythSolved={handleMythSolved}
              onSequencingSolved={handleSequencingSolved}
              onMatchBlitzScore={handleMatchBlitzScore}
              onOsnComplete={handleOsnComplete}
              onCompleteDailyQuest={handleCompleteDailyQuest}
              onInstantXp={addXp}
            />
          )}

          {activeTab === 'glossary' && (
            <GlossaryBadgesView
              lang={lang}
              progress={progress}
              onSelectAvatar={handleSelectAvatar}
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
            <span className="px-3 py-1 rounded-full bg-white/10">12 Labs + 36 Quests</span>
            <span className="px-3 py-1 rounded-full bg-white/10">430+ Tests & OSN CBT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
