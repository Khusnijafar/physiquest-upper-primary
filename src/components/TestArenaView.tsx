import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { ALL_QUIZ_QUESTIONS, CHAPTERS } from '../data/chapters';
import { FAIR_TEST_CHALLENGES, MYTH_BUSTERS } from '../data/assessments';
import { LangMode, QuizQuestion, UserProgress } from '../types/curriculum';
import { Bi, WashiTape } from './CollageDecor';
import { MultipleChoiceQuiz } from './QuizEngine';
import { Trophy, Zap, SearchCheck, ShieldAlert, BookCheck, Timer, RotateCcw, Award } from 'lucide-react';

type ArenaMode = 'menu' | 'mega-exam' | 'fair-test' | 'lightning' | 'myth-buster' | 'chapter-quick';

interface TestArenaViewProps {
  lang: LangMode;
  progress: UserProgress;
  onChapterQuizDone: (chapterId: string, score: number, total: number) => void;
  onMegaExamDone: (score: number, total: number) => void;
  onFairTestDone: (score: number, total: number) => void;
  onLightningDone: (score: number) => void;
  onMythSolved: (mythId: string) => void;
}

export const TestArenaView: React.FC<TestArenaViewProps> = ({
  lang,
  progress,
  onChapterQuizDone,
  onMegaExamDone,
  onFairTestDone,
  onLightningDone,
  onMythSolved,
}) => {
  const [mode, setMode] = useState<ArenaMode>('menu');
  const [quickChapterId, setQuickChapterId] = useState(CHAPTERS[0].id);

  // Mega Exam state (20 shuffled questions across all 6 chapters!)
  const [examSeed, setExamSeed] = useState(1);
  const megaQuestions = useMemo(() => {
    const shuffled = [...ALL_QUIZ_QUESTIONS].sort((a, b) => {
      const ha = (a.id.charCodeAt(2) * 31 + a.id.charCodeAt(a.id.length - 1) * examSeed) % 97;
      const hb = (b.id.charCodeAt(2) * 31 + b.id.charCodeAt(b.id.length - 1) * examSeed) % 97;
      return ha - hb;
    });
    return shuffled.slice(0, 20);
  }, [examSeed]);

  const [studentName, setStudentName] = useState('');
  const [lastMegaResult, setLastMegaResult] = useState<{ score: number; total: number } | null>(null);

  // Fair Test Detective state
  const [ftIndex, setFtIndex] = useState(0);
  const [ftChoice, setFtChoice] = useState<number | null>(null);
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
      if (lightningScore >= 5) confetti({ particleCount: 70, spread: 70 });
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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-10 space-y-6">
      {/* Arena Hero Banner */}
      <div className="relative rounded-3xl border-[3px] border-[#1F2933] crumpled-yellow paper-grain p-6 sm:p-8 shadow-[6px_7px_0px_#224E7A]">
        <WashiTape color="blue" className="absolute -top-3 left-10 -rotate-2" />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#224E7A] text-white font-fun font-bold text-xs">
              🏆 <Bi inline lang={lang} text={{ en: '140+ Questions • 5 Assessment Modes', id: '140+ Soal • 5 Mode Uji Pemahaman' }} />
            </span>
            <h1 className="text-3xl sm:text-4xl font-editorial font-extrabold mt-2 text-[#1F2933]">
              <Bi lang={lang} text={{ en: 'Physics Understanding Test Arena', id: 'Arena Test Uji Pemahaman Fisika SD' }} idClassName="text-lg sm:text-xl text-[#224E7A] italic mt-1" />
            </h1>
          </div>

          {mode !== 'menu' && (
            <button
              onClick={() => { setMode('menu'); setLightningActive(false); }}
              className="px-4 py-2.5 rounded-xl bg-[#FFFDF7] hover:bg-[#FAF5E8] font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
            >
              ← {lang === 'id' ? 'Kembali ke Menu Tes' : 'Back to Test Modes'}
            </button>
          )}
        </div>
      </div>

      {/* ================================================================ */}
      {/* ARENA MENU (5 TEST MODES)                                        */}
      {/* ================================================================ */}
      {mode === 'menu' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Mode 1: Mega Mixed Exam */}
            <div className="scrapbook-card scrapbook-card-hover rounded-3xl p-6 bg-[#FFFDF7] flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24] font-fun font-bold text-xs">
                    🏅 Ujian Akhir / Full Exam
                  </span>
                  {progress.megaExamBest && (
                    <span className="font-fun font-bold text-xs text-[#2B6E2A]">
                      Best: {progress.megaExamBest.score}/{progress.megaExamBest.total}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-editorial font-extrabold mt-3">
                  <Bi lang={lang} text={{ en: '20-Question Mega Physics Exam', id: 'Ujian Akhir Fisika 20 Soal' }} idClassName="text-sm text-[#D95B24] italic mt-0.5" />
                </h2>
                <p className="text-sm font-semibold text-[#475569] mt-2">
                  <Bi lang={lang} text={{
                    en: 'Randomized questions from ALL 6 chapters! Earn an Official Upper Primary Physics Explorer Certificate when you finish!',
                    id: '20 soal acak dari SEMUA 6 bab! Dapatkan Sertifikat Penjelajah Fisika SD resmi saat kamu menyelesaikannya!',
                  }} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
              </div>
              <button
                onClick={() => { setExamSeed((s) => s + 1); setLastMegaResult(null); setMode('mega-exam'); }}
                className="w-full py-3 rounded-2xl bg-[#EE7B24] hover:bg-[#D95B24] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer flex items-center justify-center gap-2"
              >
                <Trophy className="w-4 h-4" />
                <Bi inline lang={lang} text={{ en: 'Start 20-Question Exam', id: 'Mulai Ujian 20 Soal' }} />
              </button>
            </div>

            {/* Mode 2: Cambridge Fair Test Detective */}
            <div className="scrapbook-card scrapbook-card-hover rounded-3xl p-6 bg-[#FFFDF7] flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34] font-fun font-bold text-xs">
                    🔬 Cambridge Scientific Enquiry
                  </span>
                  {progress.fairTestBest && (
                    <span className="font-fun font-bold text-xs text-[#2B6E2A]">
                      Best: {progress.fairTestBest.score}/{progress.fairTestBest.total}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-editorial font-extrabold mt-3">
                  <Bi lang={lang} text={{ en: 'Fair Test Detective (8 Cases)', id: 'Detektif Uji Adil (8 Kasus Ilmiah)' }} idClassName="text-sm text-[#3A7D34] italic mt-0.5" />
                </h2>
                <p className="text-sm font-semibold text-[#475569] mt-2">
                  <Bi lang={lang} text={{
                    en: 'Spot unfair experiments, identify independent/dependent/controlled variables, catch data anomalies, and draw real conclusions!',
                    id: 'Temukan kesalahan eksperimen, kenali variabel bebas/terikat/kontrol, deteksi data anomali, dan tarik kesimpulan ilmiah!',
                  }} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
              </div>
              <button
                onClick={() => { setFtIndex(0); setFtChoice(null); setFtScore(0); setFtDone(false); setMode('fair-test'); }}
                className="w-full py-3 rounded-2xl bg-[#3A7D34] hover:bg-[#2B6229] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer flex items-center justify-center gap-2"
              >
                <SearchCheck className="w-4 h-4" />
                <Bi inline lang={lang} text={{ en: 'Solve 8 Lab Mysteries', id: 'Pecahkan 8 Kasus Lab' }} />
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
                  <Bi lang={lang} text={{ en: '60-Second Lightning Round!', id: 'Kuis Kilat 60 Detik!' }} idClassName="text-sm text-[#224E7A] italic mt-0.5" />
                </h2>
                <p className="text-sm font-semibold text-[#475569] mt-2">
                  <Bi lang={lang} text={{
                    en: 'Race the clock! Answer as many Upper Primary Physics questions as you can in 60 seconds and build your streak combo!',
                    id: 'Berpacu dengan waktu! Jawab soal fisika SD sebanyak mungkin dalam 60 detik dan raih kombo beruntun!',
                  }} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
              </div>
              <button
                onClick={startLightning}
                className="w-full py-3 rounded-2xl bg-[#224E7A] hover:bg-[#193B5E] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-[#F7CB3D]" />
                <Bi inline lang={lang} text={{ en: 'Launch 60s Arcade!', id: 'Mulai Kuis Kilat 60 Detik!' }} />
              </button>
            </div>

            {/* Mode 4: Physics Myth Buster */}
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
                  <Bi lang={lang} text={{ en: 'Physics Myth Buster (12 Cards)', id: 'Pembasmi Mitos Fisika (12 Kartu)' }} idClassName="text-sm text-[#DC2626] italic mt-0.5" />
                </h2>
                <p className="text-sm font-semibold text-[#475569] mt-2">
                  <Bi lang={lang} text={{
                    en: 'Are all metals magnetic? Do heavy objects fall faster in space? Decide FACT or MYTH on 12 tricky science statements!',
                    id: 'Apakah semua logam magnetik? Apakah benda berat jatuh lebih cepat di ruang hampa? Tentukan FAKTA atau MITOS!',
                  }} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
              </div>
              <button
                onClick={() => { setMythIdx(0); setMythPick(null); setMode('myth-buster'); }}
                className="w-full py-3 rounded-2xl bg-[#F7CB3D] hover:bg-[#F5B82E] text-[#1F2933] font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldAlert className="w-4 h-4" />
                <Bi inline lang={lang} text={{ en: 'Bust Science Myths!', id: 'Bongkar Mitos Sains!' }} />
              </button>
            </div>
          </div>

          {/* Mode 5: Chapter-by-Chapter Scoreboard & Direct Practice */}
          <div className="scrapbook-card rounded-3xl p-6 bg-[#FFFDF7]">
            <div className="flex items-center gap-2 mb-4">
              <BookCheck className="w-6 h-6 text-[#D95B24]" />
              <h3 className="text-xl sm:text-2xl font-editorial font-extrabold">
                <Bi inline lang={lang} text={{ en: 'Chapter-by-Chapter Practice Quizzes', id: 'Kuis Latihan Per Bab (Pilih Bab)' }} />
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {CHAPTERS.map((ch) => {
                const mcq = progress.chapterQuizBest[ch.id];
                const tf = progress.chapterTFBest[ch.id];
                const matchDone = progress.chapterMatchDone.includes(ch.id);
                return (
                  <div key={ch.id} className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 flex flex-col justify-between gap-3">
                    <div>
                      <div className="font-fun font-bold text-sm">
                        {ch.emoji} {lang === 'id' ? `Bab ${ch.number}: ${ch.title.id}` : `Ch ${ch.number}: ${ch.title.en}`}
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
                      className="w-full py-2 rounded-xl bg-white hover:bg-[#F7CB3D] font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition"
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

      {/* ================================================================ */}
      {/* ACTIVE MODE: 20-QUESTION MEGA EXAM + CERTIFICATE                 */}
      {/* ================================================================ */}
      {mode === 'mega-exam' && (
        <div className="space-y-5">
          {!lastMegaResult && (
            <div className="scrapbook-card rounded-2xl p-4 bg-[#FFF8D6] flex flex-wrap items-center gap-3">
              <label className="font-fun font-bold text-sm">
                🪪 <Bi inline lang={lang} text={{ en: 'Explorer Name (for your Certificate):', id: 'Nama Siswa (untuk Sertifikat):' }} />
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder={lang === 'id' ? 'Ketik namamu di sini...' : 'Type your name here...'}
                className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border-2 border-[#1F2933] bg-white font-semibold text-sm"
              />
            </div>
          )}

          <MultipleChoiceQuiz
            key={`mega-${examSeed}`}
            questions={megaQuestions}
            lang={lang}
            title={{ en: 'Mega Upper Primary Physics Exam (20 Questions)', id: 'Ujian Akhir Fisika SD (20 Soal)' }}
            onComplete={(score, total) => {
              setLastMegaResult({ score, total });
              onMegaExamDone(score, total);
            }}
          />

          {/* Official Certificate when completed! */}
          {lastMegaResult && (
            <div className="relative rounded-3xl border-[4px] border-[#1F2933] bg-[#FFFDF7] p-6 sm:p-10 text-center shadow-[8px_8px_0px_#EE7B24]">
              <WashiTape color="yellow" className="absolute -top-3 left-1/2 -translate-x-1/2" />
              <Award className="w-14 h-14 text-[#E5A910] mx-auto" />
              <div className="font-fun font-bold text-xs uppercase tracking-widest text-[#224E7A] mt-2">
                PhysiQuest! • Kurikulum Merdeka × Cambridge Primary
              </div>
              <h3 className="text-3xl sm:text-4xl font-editorial font-extrabold mt-2 text-[#1F2933]">
                Certificate of Physics Mastery
              </h3>
              <p className="font-fun font-bold text-sm text-[#D95B24] italic">Sertifikat Penguasaan Fisika SD Kelas Atas</p>
              <div className="my-5 py-3 border-y-2 border-dashed border-[#1F2933]/30">
                <div className="text-xs uppercase font-bold opacity-70">Awarded to / Diberikan kepada</div>
                <div className="text-2xl sm:text-3xl font-editorial font-extrabold text-[#224E7A] mt-1">
                  {studentName.trim() || 'Super Science Explorer'}
                </div>
              </div>
              <p className="text-sm sm:text-base font-bold">
                Score: <span className="text-[#D95B24] text-xl">{lastMegaResult.score} / {lastMegaResult.total}</span> (
                {Math.round((lastMegaResult.score / lastMegaResult.total) * 100)}%)
              </p>
              <button
                onClick={() => window.print()}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
              >
                🖨️ {lang === 'id' ? 'Cetak Sertifikat' : 'Print Certificate'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ================================================================ */}
      {/* ACTIVE MODE: CAMBRIDGE FAIR TEST DETECTIVE                       */}
      {/* ================================================================ */}
      {mode === 'fair-test' && (
        <div className="scrapbook-card rounded-3xl p-6 sm:p-8 bg-[#FFFDF7] space-y-5">
          {ftDone ? (
            <div className="text-center space-y-4 py-4">
              <div className="text-5xl">🕵️‍♂️</div>
              <h3 className="text-3xl font-editorial font-extrabold">
                Fair Test Score: {ftScore} / {FAIR_TEST_CHALLENGES.length}
              </h3>
              <button
                onClick={() => { setFtIndex(0); setFtChoice(null); setFtScore(0); setFtDone(false); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3A7D34] text-white font-fun font-bold border-2 border-[#1F2933] cursor-pointer"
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
                  <span className="font-fun font-bold text-sm">⭐ {ftScore} Solved</span>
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
                    const answered = ftChoice !== null;
                    const right = idx === c.correctIndex;
                    return (
                      <button
                        key={idx}
                        disabled={answered}
                        onClick={() => {
                          setFtChoice(idx);
                          if (right) setFtScore((s) => s + 1);
                        }}
                        className={`p-4 rounded-2xl border-2 text-left text-sm font-semibold cursor-pointer transition ${
                          !answered
                            ? 'bg-white border-[#1F2933] hover:bg-[#FFF8D6]'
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
                        } else {
                          setFtDone(true);
                          onFairTestDone(ftScore, FAIR_TEST_CHALLENGES.length);
                          if (ftScore >= 6) confetti({ particleCount: 70, spread: 70 });
                        }
                      }}
                      className="shrink-0 px-5 py-2.5 rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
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

      {/* ================================================================ */}
      {/* ACTIVE MODE: 60-SECOND LIGHTNING ARCADE                          */}
      {/* ================================================================ */}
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
              <h3 className="text-3xl font-editorial font-extrabold">
                Time’s Up! Final Score: {lightningScore}
              </h3>
              <button
                onClick={startLightning}
                className="px-6 py-3 rounded-2xl bg-[#EE7B24] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] cursor-pointer"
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
                        } else {
                          setLightningStreak(0);
                          setLightningFlash('wrong');
                        }
                        setTimeout(() => setLightningFlash(null), 260);
                        setLightningIdx((i) => i + 1);
                      }}
                      className="p-4 rounded-2xl border-2 border-[#1F2933] bg-white hover:bg-[#FFF8D6] text-left font-semibold text-sm cursor-pointer shadow-[3px_3px_0px_#1F2933] active:translate-y-0.5"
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

      {/* ================================================================ */}
      {/* ACTIVE MODE: PHYSICS MYTH BUSTER                                 */}
      {/* ================================================================ */}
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
                  if (m.isFact) onMythSolved(m.id);
                }}
                className={`py-4 rounded-2xl font-fun font-bold text-lg border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] cursor-pointer ${
                  mythPick === null ? 'bg-[#E5F6DF] hover:bg-[#C6EBB9] text-[#1D5A20]' : m.isFact ? 'bg-[#3A7D34] text-white' : 'bg-gray-100 opacity-50'
                }`}
              >
                🔬 REAL FACT / FAKTA
              </button>
              <button
                disabled={mythPick !== null}
                onClick={() => {
                  setMythPick(false);
                  if (!m.isFact) onMythSolved(m.id);
                }}
                className={`py-4 rounded-2xl font-fun font-bold text-lg border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] cursor-pointer ${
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
                  className="shrink-0 px-5 py-2.5 rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
                >
                  Next Card →
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* ================================================================ */}
      {/* ACTIVE MODE: DIRECT CHAPTER QUIZ                                 */}
      {/* ================================================================ */}
      {mode === 'chapter-quick' && (
        <MultipleChoiceQuiz
          key={`arena-ch-${quickChapter.id}`}
          questions={quickChapter.quiz}
          lang={lang}
          title={{
            en: `Chapter ${quickChapter.number}: ${quickChapter.title.en}`,
            id: `Bab ${quickChapter.number}: ${quickChapter.title.id}`,
          }}
          onComplete={(score, total) => onChapterQuizDone(quickChapter.id, score, total)}
        />
      )}
    </div>
  );
};
