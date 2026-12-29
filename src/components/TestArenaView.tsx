import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { ALL_QUIZ_QUESTIONS, CHAPTERS, GRADE_META } from '../data/chapters';
import { FAIR_TEST_CHALLENGES, MYTH_BUSTERS } from '../data/assessments';
import { GradeLevel, LangMode, OsnBestRecord, QuizQuestion, UserProgress } from '../types/curriculum';
import { Bi, WashiTape } from './CollageDecor';
import { MultipleChoiceQuiz } from './QuizEngine';
import { DailyQuestWidget, MatchBlitzGame, SequencingChallengeGame } from './InteractiveChallengeModes';
import { OlympiadCbtArena } from './OlympiadCbtArena';
import { SEQUENCING_CHALLENGES } from '../data/gamification';
import { playCorrectSound, playQuestClearSound, playWrongSound } from '../utils/soundFx';
import { Trophy, Zap, SearchCheck, ShieldAlert, BookCheck, Timer, RotateCcw, Award, Lightbulb, ListOrdered, Puzzle, Medal } from 'lucide-react';

type ArenaMode = 'menu' | 'osn-cbt' | 'mega-exam' | 'fair-test' | 'lightning' | 'myth-buster' | 'chapter-quick' | 'sequencing' | 'match-blitz';

interface TestArenaViewProps {
  lang: LangMode;
  progress: UserProgress;
  autoOpenOsn?: boolean;
  onConsumedAutoOsn?: () => void;
  onChapterQuizDone: (chapterId: string, score: number, total: number) => void;
  onMegaExamDone: (score: number, total: number) => void;
  onFairTestDone: (score: number, total: number) => void;
  onLightningDone: (score: number) => void;
  onMythSolved: (mythId: string) => void;
  onSequencingSolved: (challengeId: string) => void;
  onMatchBlitzScore: (score: number) => void;
  onOsnComplete?: (record: OsnBestRecord, xpAwarded: number) => void;
  onCompleteDailyQuest: (score: number) => void;
  onInstantXp: (amount: number) => void;
}

export const TestArenaView: React.FC<TestArenaViewProps> = ({
  lang,
  progress,
  autoOpenOsn,
  onConsumedAutoOsn,
  onChapterQuizDone,
  onMegaExamDone,
  onFairTestDone,
  onLightningDone,
  onMythSolved,
  onSequencingSolved,
  onMatchBlitzScore,
  onOsnComplete,
  onCompleteDailyQuest,
  onInstantXp,
}) => {
  const [mode, setMode] = useState<ArenaMode>(autoOpenOsn ? 'osn-cbt' : 'menu');

  useEffect(() => {
    if (autoOpenOsn) {
      setMode('osn-cbt');
      onConsumedAutoOsn?.();
    }
  }, [autoOpenOsn, onConsumedAutoOsn]);
  const [quickChapterId, setQuickChapterId] = useState(CHAPTERS[0].id);
  const [chapterListGrade, setChapterListGrade] = useState<'all' | GradeLevel>('all');
  const [examGrade, setExamGrade] = useState<'all' | GradeLevel>('all');

  const [examSeed, setExamSeed] = useState(1);
  const megaQuestions = useMemo(() => {
    const pool =
      examGrade === 'all'
        ? ALL_QUIZ_QUESTIONS
        : CHAPTERS.filter((c) => c.grade === examGrade).flatMap((c) => c.quiz);
    const shuffled = [...pool].sort((a, b) => {
      const ha = (a.id.charCodeAt(2) * 31 + a.id.charCodeAt(a.id.length - 1) * examSeed) % 97;
      const hb = (b.id.charCodeAt(2) * 31 + b.id.charCodeAt(b.id.length - 1) * examSeed) % 97;
      return ha - hb;
    });
    return shuffled.slice(0, 20);
  }, [examSeed, examGrade]);

  const [studentName, setStudentName] = useState('');
  const [lastMegaResult, setLastMegaResult] = useState<{ score: number; total: number } | null>(null);

  // Fair Test Detective state (+ 50:50 Scientist Hint!)
  const [ftIndex, setFtIndex] = useState(0);
  const [ftChoice, setFtChoice] = useState<number | null>(null);
  const [ftHiddenOpts, setFtHiddenOpts] = useState<number[]>([]);
  const [ftScore, setFtScore] = useState(0);
  const [ftDone, setFtDone] = useState(false);

  // 60-Second Lightning Arcade state
  const [timeLeft, setTimeLeft] = useState(60);
  const [lightningActive, setLightningActive] = useState(false);
  const [lightningScore, setLightningScore] = useState(0);
  const [lightningStreak, setLightningStreak] = useState(0);
  const [lightningIdx, setLightningIdx] = useState(0);
  const [lightningFlash, setLightningFlash] = useState<'correct' | 'wrong' | null>(null);

  const lightningPool: QuizQuestion[] = useMemo(() => {
    return [...ALL_QUIZ_QUESTIONS].sort(() => 0.5 - Math.random());
  }, [lightningActive]);

  useEffect(() => {
    if (!lightningActive) return;
    if (timeLeft <= 0) {
      setLightningActive(false);
      onLightningDone(lightningScore);
      if (lightningScore >= 5) {
        playQuestClearSound();
        confetti({ particleCount: 70, spread: 70 });
      }
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [lightningActive, timeLeft, lightningScore, onLightningDone]);

  // Myth Buster state
  const [mythIdx, setMythIdx] = useState(0);
  const [mythPick, setMythPick] = useState<boolean | null>(null);

  const startLightning = () => {
    setTimeLeft(60);
    setLightningScore(0);
    setLightningStreak(0);
    setLightningIdx(0);
    setLightningActive(true);
    setMode('lightning');
  };

  const quickChapter = CHAPTERS.find((c) => c.id === quickChapterId) || CHAPTERS[0];
  const visibleScoreChapters = chapterListGrade === 'all' ? CHAPTERS : CHAPTERS.filter((c) => c.grade === chapterListGrade);

  const launchExam = (gradeChoice: 'all' | GradeLevel) => {
    setExamGrade(gradeChoice);
    setExamSeed((s) => s + 1);
    setLastMegaResult(null);
    setMode('mega-exam');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-10 space-y-6">
      {/* Arena Hero Banner */}
      <div className="relative rounded-3xl border-[3px] border-[#1F2933] crumpled-yellow paper-grain p-6 sm:p-8 shadow-[6px_7px_0px_#224E7A]">
        <WashiTape color="blue" className="absolute -top-3 left-10 -rotate-2" />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#224E7A] text-white font-fun font-bold text-xs">
              🏆 <Bi inline lang={lang} text={{ en: '430+ Interactive Challenges • Grades 4, 5 & 6 • 8 Test Modes (+ OSN CBT!)', id: '430+ Tantangan Interaktif • Kelas 4, 5 & 6 • 8 Mode Uji (+ CBT OSN!)' }} />
            </span>
            <h1 className="text-3xl sm:text-4xl font-editorial font-extrabold mt-2 text-[#1F2933]">
              <Bi lang={lang} text={{ en: 'IPAS Understanding Test Arena', id: 'Arena Test Uji Pemahaman IPAS SD' }} idClassName="text-lg sm:text-xl text-[#224E7A] italic mt-1" />
            </h1>
          </div>

          {mode !== 'menu' && (
            <button
              onClick={() => { setMode('menu'); setLightningActive(false); }}
              className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[#FFFDF7] hover:bg-[#FAF5E8] font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
            >
              ← {lang === 'id' ? 'Kembali ke Menu Tes' : 'Back to Test Modes'}
            </button>
          )}
        </div>
      </div>

      {/* ARENA MENU */}
      {mode === 'menu' && (
        <div className="space-y-8">
          {/* Daily IPAS Quest + Streak Banner */}
          <DailyQuestWidget
            lang={lang}
            streakDays={progress.streakDays}
            dailyQuestDoneDate={progress.dailyQuestDoneDate}
            onCompleteDaily={onCompleteDailyQuest}
            onInstantXp={onInstantXp}
          />

          {/* SPOTLIGHT FEATURE: PAKET OSN-1 OLYMPIAD CBT SIMULATOR */}
          <div className="relative rounded-3xl border-[3px] border-[#1F2933] bg-gradient-to-br from-[#1D3E63] via-[#224E7A] to-[#0F233A] text-white p-6 sm:p-7 shadow-[6px_7px_0px_#EE7B24] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <WashiTape color="yellow" className="absolute -top-2.5 right-8 rotate-2" />
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#F7CB3D] text-[#1F2933] font-fun font-bold text-xs border-2 border-[#1F2933]">
                  🏅 BARU! Arena Olimpiade OSN & IMSO
                </span>
                <span className="px-3 py-1 rounded-full bg-white/15 text-[#FEF08A] font-fun font-bold text-xs">
                  Skor Resmi +4 / −1 / 0 • 45 Soal Seimbang (Biologi • Kimia • Fisika • Bumi)
                </span>
                {progress.osnBestScore && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#3A7D34] text-white font-fun font-bold text-xs">
                    Best: {progress.osnBestScore.points >= 0 ? `+${progress.osnBestScore.points}` : progress.osnBestScore.points}/{progress.osnBestScore.maxPoints}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-editorial font-extrabold">
                <Bi
                  lang={lang}
                  text={{
                    en: 'OSN IPA SD & IMSO Olympiad CBT Simulator',
                    id: 'Simulasi CBT Olimpiade Sains (OSN IPA SD & IMSO)',
                  }}
                  idClassName="text-base sm:text-lg text-[#FEF08A] italic font-bold mt-0.5"
                />
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#DBEAFE] leading-relaxed">
                <Bi
                  lang={lang}
                  text={{
                    en: 'Master 45 balanced OSN IPA & IMSO questions (Biology 40%, Physics 31%, Chemistry 18%, Earth 11%) with 18 SVG charts, 13 data tables, 14 short answers, domain drills & 3-step Coach solutions!',
                    id: 'Latihan 45 soal HOTS seimbang standar OSN 2025 (Biologi 40%, Fisika 31%, Kimia 18%, Bumi 11%) lengkap 18 grafik SVG, 13 tabel data, 14 isian singkat, filter bidang & pembahasan 3 langkah!',
                  }}
                  idClassName="text-xs italic text-[#E0F2FE] mt-1"
                />
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMode('osn-cbt')}
              className="shrink-0 px-6 py-4 min-h-[54px] rounded-2xl bg-[#F7CB3D] hover:bg-[#F5B82E] text-[#1F2933] font-fun font-bold text-sm sm:text-base border-2 border-[#1F2933] shadow-[4px_4px_0px_#EE7B24] hover:-translate-y-0.5 transition cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Medal className="w-5 h-5" />
              <Bi inline lang={lang} text={{ en: 'Enter OSN & IMSO CBT!', id: 'Masuk Arena CBT OSN!' }} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Mode 1: Grade-Targeted or Combined Mega IPAS Exam */}
            <div className="scrapbook-card scrapbook-card-hover rounded-3xl p-6 bg-[#FFFDF7] flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24] font-fun font-bold text-xs">
                    🏅 Ujian Akhir IPAS / Full Exam
                  </span>
                  {progress.megaExamBest && (
                    <span className="font-fun font-bold text-xs text-[#2B6E2A]">
                      Best: {progress.megaExamBest.score}/{progress.megaExamBest.total}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-editorial font-extrabold mt-3">
                  <Bi lang={lang} text={{ en: '20-Question IPAS Mastery Exam', id: 'Ujian Akhir IPAS 20 Soal (Pilih Kelas!)' }} idClassName="text-sm text-[#D95B24] italic mt-0.5" />
                </h2>
                <p className="text-sm font-semibold text-[#475569] mt-2">
                  <Bi lang={lang} text={{
                    en: 'Take a Grade 4, Grade 5, Grade 6, or Combined IPAS exam — now with 50:50 Hint, Answer Review, Domain Analysis & Certificate!',
                    id: 'Pilih ujian Kelas 4, Kelas 5, Kelas 6, atau Gabungan — lengkap Petunjuk 50:50, Review Jawaban, Analisis Bidang & Sertifikat!',
                  }} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
              </div>
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-2">
                  {([4, 5, 6] as GradeLevel[]).map((g) => (
                    <button
                      key={g}
                      onClick={() => launchExam(g)}
                      className="py-2.5 min-h-[42px] rounded-xl bg-[#FAF5E8] hover:bg-[#FFF0DB] font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer"
                    >
                      {GRADE_META[g].emoji} {lang === 'id' ? `Ujian Kls ${g}` : `Grade ${g}`}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => launchExam('all')}
                  className="w-full py-3 min-h-[48px] rounded-2xl bg-[#EE7B24] hover:bg-[#D95B24] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer flex items-center justify-center gap-2"
                >
                  <Trophy className="w-4 h-4" />
                  <Bi inline lang={lang} text={{ en: 'Start Combined 20-Q IPAS Exam', id: 'Mulai Ujian Gabungan 20 Soal' }} />
                </button>
              </div>
            </div>

            {/* Mode 2: Cambridge Scientific & Social Enquiry Detective */}
            <div className="scrapbook-card scrapbook-card-hover rounded-3xl p-6 bg-[#FFFDF7] flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34] font-fun font-bold text-xs">
                    🔬 Cambridge Enquiry & Fair Test
                  </span>
                  {progress.fairTestBest && (
                    <span className="font-fun font-bold text-xs text-[#2B6E2A]">
                      Best: {progress.fairTestBest.score}/{progress.fairTestBest.total}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-editorial font-extrabold mt-3">
                  <Bi lang={lang} text={{ en: `Enquiry Detective (${FAIR_TEST_CHALLENGES.length} Cases)`, id: `Detektif Ilmiah IPAS (${FAIR_TEST_CHALLENGES.length} Kasus)` }} idClassName="text-sm text-[#3A7D34] italic mt-0.5" />
                </h2>
                <p className="text-sm font-semibold text-[#475569] mt-2">
                  <Bi lang={lang} text={{
                    en: 'Solve real-world Biology, Matter, Physics, Ecology & Social-Economic investigation mysteries with Scientist Hints!',
                    id: 'Pecahkan kasus investigasi Biologi, Zat, Fisika, Ekosistem, hingga Ekonomi & ASEAN lengkap dengan Petunjuk Ilmuwan!',
                  }} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
              </div>
              <button
                onClick={() => { setFtIndex(0); setFtChoice(null); setFtHiddenOpts([]); setFtScore(0); setFtDone(false); setMode('fair-test'); }}
                className="w-full py-3 min-h-[48px] rounded-2xl bg-[#3A7D34] hover:bg-[#2B6229] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer flex items-center justify-center gap-2"
              >
                <SearchCheck className="w-4 h-4" />
                <Bi inline lang={lang} text={{ en: `Solve ${FAIR_TEST_CHALLENGES.length} IPAS Mysteries`, id: `Pecahkan ${FAIR_TEST_CHALLENGES.length} Kasus IPAS` }} />
              </button>
            </div>

            {/* Mode 3: 60-Second Lightning Quiz */}
            <div className="scrapbook-card scrapbook-card-hover rounded-3xl p-6 bg-[#FFFDF7] flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A] font-fun font-bold text-xs">
                    ⚡ Arcade Speed Run
                  </span>
                  <span className="font-fun font-bold text-xs text-[#224E7A]">
                    High Score: {progress.lightningHighScore}
                  </span>
                </div>
                <h2 className="text-2xl font-editorial font-extrabold mt-3">
                  <Bi lang={lang} text={{ en: '60-Second IPAS Lightning Round!', id: 'Kuis Kilat IPAS 60 Detik!' }} idClassName="text-sm text-[#224E7A] italic mt-0.5" />
                </h2>
                <p className="text-sm font-semibold text-[#475569] mt-2">
                  <Bi lang={lang} text={{
                    en: `Race the clock across all ${ALL_QUIZ_QUESTIONS.length} Grade 4–6 IPAS questions and rack up unstoppable streak combos!`,
                    id: `Berpacu dengan waktu menjawab ${ALL_QUIZ_QUESTIONS.length} bank soal IPAS Kelas 4–6 dan kumpulkan skor kombo beruntun!`,
                  }} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
              </div>
              <button
                onClick={startLightning}
                className="w-full py-3 min-h-[48px] rounded-2xl bg-[#224E7A] hover:bg-[#193B5E] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-[#F7CB3D]" />
                <Bi inline lang={lang} text={{ en: 'Launch 60s Arcade!', id: 'Mulai Kuis Kilat 60 Detik!' }} />
              </button>
            </div>

            {/* Mode 4: IPAS Myth Buster */}
            <div className="scrapbook-card scrapbook-card-hover rounded-3xl p-6 bg-[#FFFDF7] flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#FEE2E2] text-[#991B1B] border border-[#DC2626] font-fun font-bold text-xs">
                    💥 Misconception Challenge
                  </span>
                  <span className="font-fun font-bold text-xs text-[#991B1B]">
                    {progress.mythsSolved.length}/{MYTH_BUSTERS.length} Busted
                  </span>
                </div>
                <h2 className="text-2xl font-editorial font-extrabold mt-3">
                  <Bi lang={lang} text={{ en: `IPAS Myth Buster (${MYTH_BUSTERS.length} Cards)`, id: `Pembasmi Mitos IPAS (${MYTH_BUSTERS.length} Kartu)` }} idClassName="text-sm text-[#DC2626] italic mt-0.5" />
                </h2>
                <p className="text-sm font-semibold text-[#475569] mt-2">
                  <Bi lang={lang} text={{
                    en: 'Do orchids kill mango trees? Does Jakarta see sunrise before Papua? Sort FACT vs. MYTH across Biology, Physics, Matter & IPS!',
                    id: 'Apakah anggrek membunuh mangga? Apakah Jakarta terbit matahari sebelum Papua? Tentukan FAKTA atau MITOS!',
                  }} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
              </div>
              <button
                onClick={() => { setMythIdx(0); setMythPick(null); setMode('myth-buster'); }}
                className="w-full py-3 min-h-[48px] rounded-2xl bg-[#F7CB3D] hover:bg-[#F5B82E] text-[#1F2933] font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldAlert className="w-4 h-4" />
                <Bi inline lang={lang} text={{ en: 'Bust IPAS Myths!', id: 'Bongkar Mitos IPAS!' }} />
              </button>
            </div>

            {/* Mode 5 (NEW Paket B!): Process Sequencing Challenge */}
            <div className="scrapbook-card scrapbook-card-hover rounded-3xl p-6 bg-[#FFFDF7] flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#EDE9FE] text-[#5B21B6] border border-[#7C3AED] font-fun font-bold text-xs">
                    🔢 NEW! Process Ordering
                  </span>
                  <span className="font-fun font-bold text-xs text-[#5B21B6]">
                    {progress.sequencingDone.length}/{SEQUENCING_CHALLENGES.length} Cleared
                  </span>
                </div>
                <h2 className="text-2xl font-editorial font-extrabold mt-3">
                  <Bi lang={lang} text={{ en: 'Order the IPAS Process! (10 Challenges)', id: 'Urutkan Proses IPAS! (10 Tantangan)' }} idClassName="text-sm text-[#6D28D9] italic mt-0.5" />
                </h2>
                <p className="text-sm font-semibold text-[#475569] mt-2">
                  <Bi lang={lang} text={{
                    en: 'Swap & sort Photosynthesis, Water Cycle, Food Chains, Digestion, Sound Speed, Supply Chain & Sunrise WIB–WIT!',
                    id: 'Susun urutan Fotosintesis, Siklus Air, Rantai Makanan, Pencernaan, Kecepatan Bunyi, Distribusi & Zona Waktu!',
                  }} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
              </div>
              <button
                onClick={() => setMode('sequencing')}
                className="w-full py-3 min-h-[48px] rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer flex items-center justify-center gap-2"
              >
                <ListOrdered className="w-4 h-4" />
                <Bi inline lang={lang} text={{ en: 'Play Sequencing Challenge!', id: 'Main Urutkan Proses!' }} />
              </button>
            </div>

            {/* Mode 6 (NEW Paket B!): Tap-to-Match Arena Blitz */}
            <div className="scrapbook-card scrapbook-card-hover rounded-3xl p-6 bg-[#FFFDF7] flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#CCFBF1] text-[#0F766E] border border-[#0D9488] font-fun font-bold text-xs">
                    🧩 NEW! Bilingual Match Arcade
                  </span>
                  <span className="font-fun font-bold text-xs text-[#0F766E]">
                    Best: {progress.matchBlitzHighScore} Pairs
                  </span>
                </div>
                <h2 className="text-2xl font-editorial font-extrabold mt-3">
                  <Bi lang={lang} text={{ en: 'Tap-to-Match Blitz (30 Pairs • 5 Rounds)', id: 'Cocokkan Kilat IPAS (30 Pasangan • 5 Ronde)' }} idClassName="text-sm text-[#0F766E] italic mt-0.5" />
                </h2>
                <p className="text-sm font-semibold text-[#475569] mt-2">
                  <Bi lang={lang} text={{
                    en: 'Match EN–ID terms, Nusantara heritage, body organs, circuits & Cambridge lab tools for nonstop combo streaks!',
                    id: 'Cocokkan istilah EN–ID, budaya Nusantara, organ tubuh, listrik & alat lab Cambridge untuk kombo beruntun!',
                  }} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
              </div>
              <button
                onClick={() => setMode('match-blitz')}
                className="w-full py-3 min-h-[48px] rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer flex items-center justify-center gap-2"
              >
                <Puzzle className="w-4 h-4" />
                <Bi inline lang={lang} text={{ en: 'Launch Match Blitz!', id: 'Mulai Cocokkan Kilat!' }} />
              </button>
            </div>
          </div>

          {/* Mode 5: Chapter-by-Chapter Practice Quizzes */}
          <div className="scrapbook-card rounded-3xl p-6 bg-[#FFFDF7] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <BookCheck className="w-6 h-6 text-[#D95B24]" />
                <h3 className="text-xl sm:text-2xl font-editorial font-extrabold">
                  <Bi inline lang={lang} text={{ en: 'Chapter-by-Chapter IPAS Practice (12 Chapters)', id: 'Kuis Latihan Per Bab IPAS (12 Bab)' }} />
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['all', 4, 5, 6] as const).map((g) => (
                  <button
                    key={String(g)}
                    onClick={() => setChapterListGrade(g)}
                    className={`px-3.5 py-1.5 min-h-[38px] rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                      chapterListGrade === g ? 'bg-[#224E7A] text-white' : 'bg-[#FAF5E8]'
                    }`}
                  >
                    {g === 'all' ? (lang === 'id' ? 'Semua' : 'All') : `${GRADE_META[g].emoji} Kls ${g}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {visibleScoreChapters.map((ch) => {
                const mcq = progress.chapterQuizBest[ch.id];
                const tf = progress.chapterTFBest[ch.id];
                const matchDone = progress.chapterMatchDone.includes(ch.id);
                return (
                  <div key={ch.id} className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[10px] font-fun font-bold px-2 py-0.5 rounded-full border ${GRADE_META[ch.grade].bg}`}>
                          {lang === 'id' ? `Kelas ${ch.grade}` : `Grade ${ch.grade}`}
                        </span>
                        <span className="text-lg">{ch.emoji}</span>
                      </div>
                      <div className="font-fun font-bold text-sm mt-1.5">
                        {lang === 'id' ? `Bab ${ch.number}: ${ch.title.id}` : `Ch ${ch.number}: ${ch.title.en}`}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-fun font-bold">
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#1F2933]/30">
                          MCQ: {mcq ? `${mcq.score}/${mcq.total}` : '—'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#1F2933]/30">
                          T/F: {tf ? `${tf.score}/${tf.total}` : '—'}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#1F2933]/30">
                          Match: {matchDone ? '✓' : '—'}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => { setQuickChapterId(ch.id); setMode('chapter-quick'); }}
                      className="w-full py-2.5 min-h-[42px] rounded-xl bg-white hover:bg-[#F7CB3D] font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition"
                    >
                      📝 {lang === 'id' ? 'Kerjakan Kuis Bab Ini' : 'Take Chapter Quiz'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE MODE: MEGA IPAS EXAM + CERTIFICATE */}
      {mode === 'mega-exam' && (
        <div className="space-y-5">
          {!lastMegaResult && (
            <div className="scrapbook-card rounded-2xl p-4 bg-[#FFF8D6] flex flex-wrap items-center gap-3">
              <label className="font-fun font-bold text-sm">
                🪪 <Bi inline lang={lang} text={{ en: 'Student Name (for Certificate):', id: 'Nama Siswa (untuk Sertifikat):' }} />
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder={lang === 'id' ? 'Ketik namamu di sini...' : 'Type your name here...'}
                className="flex-1 min-w-[200px] px-3.5 py-2.5 rounded-xl border-2 border-[#1F2933] bg-white font-semibold text-sm"
              />
            </div>
          )}

          <MultipleChoiceQuiz
            key={`mega-${examGrade}-${examSeed}`}
            questions={megaQuestions}
            lang={lang}
            title={{
              en: examGrade === 'all' ? 'Mega Upper Primary IPAS Exam (Grades 4–6)' : `Grade ${examGrade} IPAS Mastery Exam`,
              id: examGrade === 'all' ? 'Ujian Akhir IPAS SD Gabungan (Kelas 4–6)' : `Ujian Penguasaan IPAS Kelas ${examGrade} SD`,
            }}
            onInstantXp={onInstantXp}
            onComplete={(score, total) => {
              setLastMegaResult({ score, total });
              onMegaExamDone(score, total);
            }}
          />

          {lastMegaResult && (
            <div className="relative rounded-3xl border-[4px] border-[#1F2933] bg-[#FFFDF7] p-6 sm:p-10 text-center shadow-[8px_8px_0px_#EE7B24]">
              <WashiTape color="yellow" className="absolute -top-3 left-1/2 -translate-x-1/2" />
              <Award className="w-14 h-14 text-[#E5A910] mx-auto" />
              <div className="font-fun font-bold text-xs uppercase tracking-widest text-[#224E7A] mt-2">
                IPASQuest! • Kurikulum Merdeka × Cambridge Primary ({examGrade === 'all' ? 'Grades 4–6' : `Grade ${examGrade}`})
              </div>
              <h3 className="text-3xl sm:text-4xl font-editorial font-extrabold mt-2 text-[#1F2933]">
                Certificate of IPAS Mastery
              </h3>
              <p className="font-fun font-bold text-sm text-[#D95B24] italic">
                Sertifikat Penguasaan IPAS SD ({examGrade === 'all' ? 'Kelas 4, 5 & 6' : `Kelas ${examGrade}`})
              </p>
              <div className="my-5 py-3 border-y-2 border-dashed border-[#1F2933]/30">
                <div className="text-xs uppercase font-bold opacity-70">Awarded to / Diberikan kepada</div>
                <div className="text-2xl sm:text-3xl font-editorial font-extrabold text-[#224E7A] mt-1">
                  {studentName.trim() || 'Super IPAS Explorer'}
                </div>
              </div>
              <p className="text-sm sm:text-base font-bold">
                Score: <span className="text-[#D95B24] text-xl">{lastMegaResult.score} / {lastMegaResult.total}</span> (
                {Math.round((lastMegaResult.score / lastMegaResult.total) * 100)}%)
              </p>
              <button
                onClick={() => window.print()}
                className="mt-4 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
              >
                🖨️ {lang === 'id' ? 'Cetak Sertifikat' : 'Print Certificate'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ACTIVE MODE: FAIR TEST / ENQUIRY DETECTIVE (with 50:50 Hint + Live XP!) */}
      {mode === 'fair-test' && (
        <div className="scrapbook-card rounded-3xl p-6 sm:p-8 bg-[#FFFDF7] space-y-5">
          {ftDone ? (
            <div className="text-center space-y-4 py-4">
              <div className="text-5xl">🕵️‍♂️</div>
              <h3 className="text-3xl font-editorial font-extrabold">
                Enquiry Score: {ftScore} / {FAIR_TEST_CHALLENGES.length}
              </h3>
              <button
                onClick={() => { setFtIndex(0); setFtChoice(null); setFtHiddenOpts([]); setFtScore(0); setFtDone(false); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#3A7D34] text-white font-fun font-bold border-2 border-[#1F2933] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Investigate Again
              </button>
            </div>
          ) : (() => {
            const c = FAIR_TEST_CHALLENGES[ftIndex];
            return (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34] font-fun font-bold text-xs">
                    🕵️ Case {ftIndex + 1} / {FAIR_TEST_CHALLENGES.length} • {lang === 'id' ? c.enquirySkill.id : c.enquirySkill.en}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={ftChoice !== null || ftHiddenOpts.length > 0}
                      onClick={() => {
                        const wrongs = c.options.map((_, i) => i).filter((i) => i !== c.correctIndex);
                        setFtHiddenOpts(wrongs.slice(0, 2));
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[38px] rounded-xl bg-[#FFF8D6] hover:bg-[#F7CB3D] disabled:opacity-45 font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-[#D95B24]" />
                      {lang === 'id' ? 'Petunjuk 50:50' : '50:50 Hint'}
                    </button>
                    <span className="font-fun font-bold text-sm">⭐ {ftScore} Solved</span>
                  </div>
                </div>

                <h3 className="text-2xl font-editorial font-extrabold">
                  <Bi lang={lang} text={c.title} idClassName="text-base text-[#3A7D34] italic" />
                </h3>

                <div className="rounded-2xl bg-[#FAF5E8] border-2 border-[#1F2933] p-4 sm:p-5 text-sm sm:text-base font-semibold">
                  <Bi lang={lang} text={c.scenario} idClassName="text-xs sm:text-sm italic opacity-85 mt-2 pt-2 border-t border-dashed border-[#1F2933]/20" />
                </div>

                <div className="font-editorial font-bold text-lg text-[#224E7A]">
                  ❓ <Bi inline lang={lang} text={c.question} />
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {c.options.map((opt, idx) => {
                    const hidden = ftHiddenOpts.includes(idx);
                    const answered = ftChoice !== null;
                    const right = idx === c.correctIndex;
                    return (
                      <button
                        key={idx}
                        disabled={answered || hidden}
                        onClick={() => {
                          setFtChoice(idx);
                          if (right) {
                            setFtScore((s) => s + 1);
                            playCorrectSound();
                            onInstantXp(15);
                          } else {
                            playWrongSound();
                          }
                        }}
                        className={`p-4 min-h-[52px] rounded-2xl border-2 text-left text-sm font-semibold cursor-pointer transition ${
                          !answered
                            ? hidden
                              ? 'bg-gray-100 border-dashed border-[#1F2933]/20 opacity-35 line-through'
                              : 'bg-white border-[#1F2933] hover:bg-[#FFF8D6]'
                            : right
                              ? 'bg-[#E5F6DF] border-[#2B6E2A] font-bold'
                              : ftChoice === idx
                                ? 'bg-[#FEE2E2] border-[#DC2626]'
                                : 'bg-white/60 border-[#1F2933]/20 opacity-65'
                        }`}
                      >
                        <Bi lang={lang} text={opt} idClassName="text-xs italic opacity-85 mt-0.5" />
                      </button>
                    );
                  })}
                </div>

                {ftChoice !== null && (
                  <div className="rounded-2xl bg-[#E3F1FA] border-2 border-[#224E7A] p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-sm font-semibold">
                      <Bi lang={lang} text={c.explanation} idClassName="text-xs italic opacity-85 mt-1" />
                    </p>
                    <button
                      onClick={() => {
                        if (ftIndex + 1 < FAIR_TEST_CHALLENGES.length) {
                          setFtIndex((i) => i + 1);
                          setFtChoice(null);
                          setFtHiddenOpts([]);
                        } else {
                          setFtDone(true);
                          onFairTestDone(ftScore, FAIR_TEST_CHALLENGES.length);
                          if (ftScore >= 8) confetti({ particleCount: 70, spread: 70 });
                        }
                      }}
                      className="shrink-0 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
                    >
                      {ftIndex + 1 < FAIR_TEST_CHALLENGES.length ? 'Next Case →' : 'See Final Score!'}
                    </button>
                  </div>
                )}
              </>
            );
          })()}
        </div>
      )}

      {/* ACTIVE MODE: 60-SECOND LIGHTNING */}
      {mode === 'lightning' && (
        <div className="scrapbook-card rounded-3xl p-6 sm:p-8 bg-[#FFFDF7] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl border-2 border-[#1F2933] font-fun font-bold text-xl ${
              timeLeft <= 10 ? 'bg-[#FEE2E2] text-[#DC2626] animate-pulse' : 'bg-[#F7CB3D]'
            }`}>
              <Timer className="w-5 h-5" /> {timeLeft}s
            </div>
            <div className="flex items-center gap-3 font-fun font-bold">
              <span className="px-3 py-1.5 rounded-xl bg-[#E5F6DF] border-2 border-[#1F2933]">⭐ Score: {lightningScore}</span>
              <span className="px-3 py-1.5 rounded-xl bg-[#FFF0DB] border-2 border-[#1F2933]">🔥 Streak: {lightningStreak}</span>
            </div>
          </div>

          {!lightningActive ? (
            <div className="text-center py-6 space-y-4">
              <div className="text-5xl">⚡</div>
              <h3 className="text-3xl font-editorial font-extrabold">Time’s Up! Final Score: {lightningScore}</h3>
              <button
                onClick={startLightning}
                className="px-6 py-3 min-h-[48px] rounded-2xl bg-[#EE7B24] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] cursor-pointer"
              >
                ⚡ Play 60s Round Again!
              </button>
            </div>
          ) : (() => {
            const q = lightningPool[lightningIdx % lightningPool.length];
            return (
              <div className={`space-y-4 transition ${lightningFlash === 'correct' ? 'ring-4 ring-[#3A7D34] rounded-2xl p-2' : lightningFlash === 'wrong' ? 'ring-4 ring-[#DC2626] rounded-2xl p-2' : ''}`}>
                <div className="rounded-2xl bg-[#FAF5E8] border-2 border-[#1F2933] p-5">
                  <h4 className="text-lg sm:text-xl font-editorial font-bold">
                    <Bi lang={lang} text={q.question} idClassName="text-sm italic text-[#224E7A] mt-1" />
                  </h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (idx === q.correctIndex) {
                          setLightningScore((s) => s + 1);
                          setLightningStreak((st) => st + 1);
                          setLightningFlash('correct');
                          playCorrectSound();
                          onInstantXp(10);
                        } else {
                          setLightningStreak(0);
                          setLightningFlash('wrong');
                          playWrongSound();
                        }
                        setTimeout(() => setLightningFlash(null), 260);
                        setLightningIdx((i) => i + 1);
                      }}
                      className="p-4 min-h-[52px] rounded-2xl border-2 border-[#1F2933] bg-white hover:bg-[#FFF8D6] text-left font-semibold text-sm cursor-pointer shadow-[3px_3px_0px_#1F2933] active:translate-y-0.5"
                    >
                      <Bi lang={lang} text={opt} idClassName="text-xs italic opacity-80 mt-0.5" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ACTIVE MODE: MYTH BUSTER */}
      {mode === 'myth-buster' && (() => {
        const m = MYTH_BUSTERS[mythIdx];
        return (
          <div className="scrapbook-card rounded-3xl p-6 sm:p-8 bg-[#FFFDF7] space-y-5">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-[#FEE2E2] text-[#991B1B] border border-[#DC2626] font-fun font-bold text-xs">
                💥 Card {mythIdx + 1} / {MYTH_BUSTERS.length}
              </span>
              <span className="font-fun font-bold text-xs">
                {progress.mythsSolved.length}/{MYTH_BUSTERS.length} Solved
              </span>
            </div>

            <div className="rounded-3xl bg-[#FFF8D6] border-[3px] border-[#1F2933] p-6 sm:p-8 text-center shadow-[4px_5px_0px_#1F2933]">
              <div className="text-3xl mb-2">🤔</div>
              <h3 className="text-xl sm:text-2xl font-editorial font-extrabold">
                “<Bi inline lang={lang} text={m.claim} />”
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                disabled={mythPick !== null}
                onClick={() => {
                  setMythPick(true);
                  if (m.isFact) {
                    playCorrectSound();
                    onMythSolved(m.id);
                  } else {
                    playWrongSound();
                  }
                }}
                className={`py-4 min-h-[54px] rounded-2xl font-fun font-bold text-base sm:text-lg border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] cursor-pointer ${
                  mythPick === null ? 'bg-[#E5F6DF] hover:bg-[#C6EBB9] text-[#1D5A20]' : m.isFact ? 'bg-[#3A7D34] text-white' : 'bg-gray-100 opacity-50'
                }`}
              >
                🔬 REAL FACT / FAKTA
              </button>
              <button
                disabled={mythPick !== null}
                onClick={() => {
                  setMythPick(false);
                  if (!m.isFact) {
                    playCorrectSound();
                    onMythSolved(m.id);
                  } else {
                    playWrongSound();
                  }
                }}
                className={`py-4 min-h-[54px] rounded-2xl font-fun font-bold text-base sm:text-lg border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] cursor-pointer ${
                  mythPick === null ? 'bg-[#FEE2E2] hover:bg-[#FECACA] text-[#991B1B]' : !m.isFact ? 'bg-[#D95B24] text-white' : 'bg-gray-100 opacity-50'
                }`}
              >
                💥 SCIENCE MYTH / MITOS
              </button>
            </div>

            {mythPick !== null && (
              <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="font-fun font-bold text-sm mb-1">
                    {mythPick === m.isFact ? '🎉 Nailed it! (+10 XP)' : '🤯 Gotcha! Now you know:'}
                  </div>
                  <p className="text-sm font-semibold">
                    <Bi lang={lang} text={m.reveal} idClassName="text-xs italic opacity-85 mt-1" />
                  </p>
                </div>
                <button
                  onClick={() => {
                    setMythIdx((i) => (i + 1) % MYTH_BUSTERS.length);
                    setMythPick(null);
                  }}
                  className="shrink-0 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
                >
                  Next Card →
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* ACTIVE MODE: PROCESS SEQUENCING */}
      {mode === 'sequencing' && (
        <SequencingChallengeGame
          lang={lang}
          solvedIds={progress.sequencingDone}
          onSolve={onSequencingSolved}
          onInstantXp={onInstantXp}
        />
      )}

      {/* ACTIVE MODE: TAP-TO-MATCH BLITZ */}
      {mode === 'match-blitz' && (
        <MatchBlitzGame
          lang={lang}
          highScore={progress.matchBlitzHighScore}
          onScoreUpdate={onMatchBlitzScore}
          onInstantXp={onInstantXp}
        />
      )}

      {/* ACTIVE MODE: PAKET OSN-1 OLYMPIAD CBT SIMULATOR */}
      {mode === 'osn-cbt' && (
        <OlympiadCbtArena
          lang={lang}
          bestRecord={progress.osnBestScore}
          attempts={progress.osnAttempts || 0}
          onExamComplete={(record, xpAwarded) => onOsnComplete?.(record, xpAwarded)}
          onExitArena={() => setMode('menu')}
        />
      )}

      {/* ACTIVE MODE: DIRECT CHAPTER QUIZ */}
      {mode === 'chapter-quick' && (
        <MultipleChoiceQuiz
          key={`arena-ch-${quickChapter.id}`}
          questions={quickChapter.quiz}
          lang={lang}
          title={{
            en: `Grade ${quickChapter.grade} • Chapter ${quickChapter.number}: ${quickChapter.title.en}`,
            id: `Kelas ${quickChapter.grade} • Bab ${quickChapter.number}: ${quickChapter.title.id}`,
          }}
          onInstantXp={onInstantXp}
          onComplete={(score, total) => onChapterQuizDone(quickChapter.id, score, total)}
        />
      )}
    </div>
  );
};
