import React, { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { CHAPTERS, GRADE_META, STRAND_META } from '../data/chapters';
import {
  getDailyQuestQuestions,
  getLocalDateKey,
  MATCH_BLITZ_ROUNDS,
  SEQUENCING_CHALLENGES,
} from '../data/gamification';
import { GradeLevel, LangMode, SequencingStep } from '../types/curriculum';
import { Bi } from './CollageDecor';
import {
  playClickSound,
  playCorrectSound,
  playQuestClearSound,
  playWrongSound,
} from '../utils/soundFx';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Flame,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';

// Deterministic non-identity shuffle so a sequencing challenge never starts already solved!
function shuffleStepsGuaranteed(steps: SequencingStep[], seedOffset = 0): SequencingStep[] {
  const arr = [...steps];
  const n = arr.length;
  if (n <= 1) return arr;
  // Rotate & swap deterministically
  for (let i = n - 1; i > 0; i--) {
    const j = (i * 7 + seedOffset + arr[i].id.charCodeAt(0)) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const alreadySolved = arr.every((s, idx) => s.id === steps[idx].id);
  if (alreadySolved) {
    [arr[0], arr[n - 1]] = [arr[n - 1], arr[0]];
  }
  return arr;
}

// =========================================================================
// 1. PROCESS SEQUENCING CHALLENGE (Urutkan Proses IPAS — Tap-to-Swap + ↑/↓)
// =========================================================================
export const SequencingChallengeGame: React.FC<{
  lang: LangMode;
  solvedIds: string[];
  onSolve: (challengeId: string) => void;
  onInstantXp: (amount: number) => void;
}> = ({ lang, solvedIds, onSolve, onInstantXp }) => {
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeLevel>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [seed, setSeed] = useState(1);

  const visibleChallenges = useMemo(
    () =>
      gradeFilter === 'all'
        ? SEQUENCING_CHALLENGES
        : SEQUENCING_CHALLENGES.filter((c) => c.grade === gradeFilter),
    [gradeFilter]
  );

  const challenge = visibleChallenges[activeIdx % visibleChallenges.length] || SEQUENCING_CHALLENGES[0];

  const [order, setOrder] = useState<SequencingStep[]>(() =>
    shuffleStepsGuaranteed(challenge.steps, 1)
  );
  const [selectedSwapIdx, setSelectedSwapIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [solvedNow, setSolvedNow] = useState(false);

  const loadChallenge = (idx: number, list = visibleChallenges, nextSeed = seed + 1) => {
    const target = list[idx % list.length] || SEQUENCING_CHALLENGES[0];
    setActiveIdx(idx % list.length);
    setSeed(nextSeed);
    setOrder(shuffleStepsGuaranteed(target.steps, nextSeed));
    setSelectedSwapIdx(null);
    setChecked(false);
    setSolvedNow(false);
  };

  const swapPositions = (i: number, j: number) => {
    if (solvedNow || i < 0 || j < 0 || i >= order.length || j >= order.length) return;
    playClickSound();
    setOrder((prev) => {
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
    setChecked(false);
    setSelectedSwapIdx(null);
  };

  const handleCardTap = (idx: number) => {
    if (solvedNow) return;
    if (selectedSwapIdx === null) {
      playClickSound();
      setSelectedSwapIdx(idx);
    } else if (selectedSwapIdx === idx) {
      setSelectedSwapIdx(null);
    } else {
      swapPositions(selectedSwapIdx, idx);
    }
  };

  const handleCheck = () => {
    setChecked(true);
    const allCorrect = order.every((step, i) => step.id === challenge.steps[i].id);
    if (allCorrect) {
      setSolvedNow(true);
      playQuestClearSound();
      confetti({ particleCount: 65, spread: 68, origin: { y: 0.65 } });
      if (!solvedIds.includes(challenge.id)) {
        onInstantXp(25);
      } else {
        onInstantXp(10);
      }
      onSolve(challenge.id);
    } else {
      playWrongSound();
    }
  };

  const correctSlotCount = order.filter((step, i) => step.id === challenge.steps[i].id).length;

  return (
    <div className="space-y-5">
      {/* Header & Grade Filter */}
      <div className="scrapbook-card rounded-3xl p-5 bg-[#FFFDF7] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24] font-fun font-bold text-xs">
              🔢 <Bi inline lang={lang} text={{ en: `Process Sequencing (${solvedIds.length}/${SEQUENCING_CHALLENGES.length} Cleared)`, id: `Urutkan Proses IPAS (${solvedIds.length}/${SEQUENCING_CHALLENGES.length} Selesai)` }} />
            </span>
            <h3 className="text-xl sm:text-2xl font-editorial font-extrabold mt-1.5">
              <Bi lang={lang} text={challenge.title} idClassName="text-sm sm:text-base text-[#D95B24] italic mt-0.5" />
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['all', 4, 5, 6] as const).map((g) => (
              <button
                key={String(g)}
                onClick={() => {
                  setGradeFilter(g);
                  const nextList = g === 'all' ? SEQUENCING_CHALLENGES : SEQUENCING_CHALLENGES.filter((c) => c.grade === g);
                  loadChallenge(0, nextList, seed + 1);
                }}
                className={`px-3 py-1.5 min-h-[38px] rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                  gradeFilter === g ? 'bg-[#224E7A] text-white' : 'bg-[#FAF5E8]'
                }`}
              >
                {g === 'all' ? (lang === 'id' ? 'Semua (10)' : 'All (10)') : `${GRADE_META[g].emoji} Kls ${g}`}
              </button>
            ))}
          </div>
        </div>

        {/* Challenge Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {visibleChallenges.map((c, idx) => {
            const done = solvedIds.includes(c.id);
            const active = c.id === challenge.id;
            return (
              <button
                key={c.id}
                onClick={() => loadChallenge(idx)}
                className={`shrink-0 px-3 py-1.5 min-h-[36px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
                  active
                    ? 'bg-[#F7CB3D] shadow-[2px_2px_0px_#1F2933]'
                    : done
                      ? 'bg-[#E5F6DF] text-[#1D5A20]'
                      : 'bg-white hover:bg-[#FFF8D6]'
                }`}
              >
                {done ? '✓ ' : `#${idx + 1} `}
                {lang === 'id' ? c.title.id.slice(0, 22) : c.title.en.slice(0, 22)}
                {(lang === 'id' ? c.title.id.length : c.title.en.length) > 22 ? '…' : ''}
              </button>
            );
          })}
        </div>

        {/* Prompt */}
        <div className="rounded-2xl bg-[#EEF6FA] border-2 border-[#224E7A] p-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-bold text-sm sm:text-base text-[#1F2933]">
            🧭 <Bi inline lang={lang} text={challenge.prompt} />
          </p>
          <span className="text-[11px] font-fun font-bold px-2.5 py-1 rounded-full bg-white border border-[#224E7A]/40 text-[#1D476E]">
            {STRAND_META[challenge.strand].emoji}{' '}
            {lang === 'id' ? 'Ketuk 2 kartu untuk tukar posisi, atau klik ↑ / ↓!' : 'Tap 2 cards to swap, or use ↑ / ↓ arrows!'}
          </span>
        </div>

        {/* Sortable Step Cards */}
        <div className="space-y-2.5">
          {order.map((step, idx) => {
            const isSlotRight = checked && step.id === challenge.steps[idx].id;
            const isSlotWrong = checked && step.id !== challenge.steps[idx].id;
            const isSelected = selectedSwapIdx === idx;

            return (
              <div
                key={step.id}
                onClick={() => handleCardTap(idx)}
                className={`rounded-2xl border-2 p-3.5 sm:p-4 flex items-center gap-3 cursor-pointer transition select-none ${
                  solvedNow || isSlotRight
                    ? 'bg-[#E5F6DF] border-[#2B6E2A]'
                    : isSlotWrong
                      ? 'bg-[#FEE2E2] border-[#DC2626]'
                      : isSelected
                        ? 'bg-[#F7CB3D] border-[#1F2933] shadow-[4px_4px_0px_#1F2933] scale-[1.01]'
                        : 'bg-white border-[#1F2933] hover:bg-[#FFF8D6]'
                }`}
              >
                <span className="w-8 h-8 shrink-0 rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm flex items-center justify-center border-2 border-[#1F2933]">
                  {idx + 1}
                </span>
                <span className="text-2xl shrink-0">{step.emoji}</span>
                <div className="flex-1 font-semibold text-sm sm:text-base">
                  <Bi lang={lang} text={step.text} idClassName="text-xs sm:text-sm italic opacity-85 mt-0.5" />
                </div>

                {!solvedNow && (
                  <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => swapPositions(idx, idx - 1)}
                      aria-label="Move step up"
                      className="w-10 h-10 rounded-xl bg-[#FAF5E8] hover:bg-[#F7CB3D] disabled:opacity-30 border-2 border-[#1F2933] flex items-center justify-center cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === order.length - 1}
                      onClick={() => swapPositions(idx, idx + 1)}
                      aria-label="Move step down"
                      className="w-10 h-10 rounded-xl bg-[#FAF5E8] hover:bg-[#F7CB3D] disabled:opacity-30 border-2 border-[#1F2933] flex items-center justify-center cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {solvedNow && <CheckCircle2 className="w-6 h-6 text-[#2B6E2A] shrink-0" />}
              </div>
            );
          })}
        </div>

        {/* Action Bar / Result */}
        {!solvedNow ? (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="text-xs sm:text-sm font-fun font-bold text-[#B84710]">
              {checked && (
                <span>
                  💡{' '}
                  {lang === 'id'
                    ? `${correctSlotCount} dari ${order.length} langkah sudah di posisi tepat — yuk geser kartu yang masih merah!`
                    : `${correctSlotCount} of ${order.length} steps are in the right spot — adjust the red cards!`}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => loadChallenge(activeIdx)}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[#FAF5E8] hover:bg-[#FFF5D6] font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" /> {lang === 'id' ? 'Acak Ulang' : 'Shuffle'}
              </button>
              <button
                type="button"
                onClick={handleCheck}
                className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#EE7B24] hover:bg-[#D95B24] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
              >
                ✅ {lang === 'id' ? 'Periksa Urutan!' : 'Check Order!'}
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-[#E5F6DF] border-2 border-[#2B6E2A] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-fun font-bold text-sm text-[#1D5A20]">
                🎉 {lang === 'id' ? 'Urutan Sempurna! (+25 XP masuk!)' : 'Perfect Sequence! (+25 XP added!)'}
              </div>
              <p className="text-sm font-semibold">
                <Bi lang={lang} text={challenge.explanation} idClassName="text-xs italic opacity-85 mt-1" />
              </p>
            </div>
            <button
              type="button"
              onClick={() => loadChallenge(activeIdx + 1)}
              className="shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
            >
              {lang === 'id' ? 'Tantangan Berikutnya' : 'Next Sequence'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// =========================================================================
// 2. TAP-TO-MATCH ARENA BLITZ (Multi-Grade Bilingual Matching Arcade!)
// =========================================================================
export const MatchBlitzGame: React.FC<{
  lang: LangMode;
  highScore: number;
  onScoreUpdate: (score: number) => void;
  onInstantXp: (amount: number) => void;
}> = ({ lang, highScore, onScoreUpdate, onInstantXp }) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongRightId, setWrongRightId] = useState<string | null>(null);
  const [sessionScore, setSessionScore] = useState(0);
  const [combo, setCombo] = useState(0);

  const round = MATCH_BLITZ_ROUNDS[roundIdx];

  const shuffledRight = useMemo(() => {
    return [...round.pairs].sort((a, b) => {
      const ha = (a.right.en.charCodeAt(0) * 19 + a.id.charCodeAt(a.id.length - 1) * 7) % 53;
      const hb = (b.right.en.charCodeAt(0) * 19 + b.id.charCodeAt(b.id.length - 1) * 7) % 53;
      return ha - hb;
    });
  }, [round]);

  const switchRound = (idx: number) => {
    setRoundIdx(idx % MATCH_BLITZ_ROUNDS.length);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongRightId(null);
  };

  const handleRightTap = (rightId: string) => {
    if (!selectedLeft || matchedIds.includes(rightId)) return;
    if (selectedLeft === rightId) {
      const nextMatched = [...matchedIds, rightId];
      const nextScore = sessionScore + 1;
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setSessionScore(nextScore);
      setCombo((c) => c + 1);
      onInstantXp(10);
      onScoreUpdate(nextScore);

      if (nextMatched.length === round.pairs.length) {
        playQuestClearSound();
        confetti({ particleCount: 65, spread: 70, origin: { y: 0.65 } });
        onInstantXp(20);
      } else {
        playCorrectSound();
      }
    } else {
      playWrongSound();
      setCombo(0);
      setWrongRightId(rightId);
      setTimeout(() => setWrongRightId(null), 480);
    }
  };

  const roundCleared = matchedIds.length === round.pairs.length;

  return (
    <div className="scrapbook-card rounded-3xl p-5 sm:p-7 bg-[#FFFDF7] space-y-5">
      {/* Header & Scoreboard */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A] font-fun font-bold text-xs">
            🧩 {round.emoji} {lang === 'id' ? round.gradeTag.id : round.gradeTag.en}
          </span>
          <h3 className="text-xl sm:text-2xl font-editorial font-extrabold mt-1.5">
            <Bi lang={lang} text={round.title} idClassName="text-sm sm:text-base text-[#224E7A] italic mt-0.5" />
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-fun font-bold text-xs sm:text-sm">
          <span className="px-3 py-1.5 rounded-xl bg-[#E5F6DF] border-2 border-[#1F2933]">
            ⭐ {lang === 'id' ? 'Skor' : 'Score'}: {sessionScore}
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-[#FFF0DB] border-2 border-[#1F2933]">
            🔥 Combo: {combo}×
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-[#F7CB3D] border-2 border-[#1F2933]">
            🏆 Best: {Math.max(highScore, sessionScore)}
          </span>
        </div>
      </div>

      {/* Round Tabs */}
      <div className="flex flex-wrap gap-2">
        {MATCH_BLITZ_ROUNDS.map((r, idx) => (
          <button
            key={r.id}
            onClick={() => switchRound(idx)}
            className={`px-3 py-1.5 min-h-[38px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
              roundIdx === idx ? 'bg-[#224E7A] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-[#FAF5E8] hover:bg-[#FFF8D6]'
            }`}
          >
            {r.emoji} {lang === 'id' ? r.gradeTag.id : r.gradeTag.en}
          </button>
        ))}
      </div>

      {roundCleared ? (
        <div className="rounded-2xl bg-[#E5F6DF] border-2 border-[#2B6E2A] p-6 text-center space-y-3">
          <Trophy className="w-12 h-12 text-[#E5A910] mx-auto" />
          <h4 className="font-editorial font-extrabold text-2xl">
            <Bi lang={lang} text={{ en: 'Round Cleared! +20 Bonus XP!', id: 'Ronde Selesai! +20 Bonus XP!' }} />
          </h4>
          <p className="text-sm font-semibold text-[#1D5A20]">
            {lang === 'id'
              ? `Total pasangan cocok sesi ini: ${sessionScore} • Lanjutkan ke ronde berikutnya untuk memecahkan rekor!`
              : `Session matches so far: ${sessionScore} • Continue to the next round to set a new high score!`}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => switchRound(roundIdx + 1)}
              className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#EE7B24] hover:bg-[#D95B24] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
            >
              🚀 {lang === 'id' ? 'Ronde Berikutnya →' : 'Next Blitz Round →'}
            </button>
            <button
              onClick={() => switchRound(roundIdx)}
              className="px-4 py-2.5 min-h-[44px] rounded-xl bg-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
            >
              🔄 {lang === 'id' ? 'Ulangi Ronde' : 'Replay Round'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#475569]">
            👆 <Bi inline lang={lang} text={{ en: 'Tap a concept on the LEFT, then tap its matching meaning on the RIGHT (+10 XP per match)!', id: 'Ketuk istilah di KIRI, lalu ketuk penjelasan yang cocok di KANAN (+10 XP per pasangan)!' }} />
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              {round.pairs.map((p) => {
                const matched = matchedIds.includes(p.id);
                const active = selectedLeft === p.id;
                return (
                  <button
                    key={p.id}
                    disabled={matched}
                    onClick={() => {
                      playClickSound();
                      setSelectedLeft(p.id);
                    }}
                    className={`w-full min-h-[50px] text-left p-3.5 rounded-xl border-2 font-fun font-bold text-sm transition cursor-pointer ${
                      matched
                        ? 'bg-[#E5F6DF] border-[#3A7D34] opacity-50 line-through'
                        : active
                          ? 'bg-[#F7CB3D] border-[#1F2933] shadow-[3px_3px_0px_#1F2933] scale-[1.01]'
                          : 'bg-[#FFF8D6] border-[#1F2933] hover:bg-[#FCE68B]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 inline mr-1.5 text-[#D95B24]" />
                    {lang === 'id' ? p.left.id : p.left.en}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2.5">
              {shuffledRight.map((p) => {
                const matched = matchedIds.includes(p.id);
                const wrong = wrongRightId === p.id;
                return (
                  <button
                    key={p.id}
                    disabled={matched || !selectedLeft}
                    onClick={() => handleRightTap(p.id)}
                    className={`w-full min-h-[50px] text-left p-3.5 rounded-xl border-2 font-semibold text-sm transition cursor-pointer ${
                      matched
                        ? 'bg-[#E5F6DF] border-[#3A7D34] opacity-50'
                        : wrong
                          ? 'bg-[#FEE2E2] border-[#DC2626]'
                          : selectedLeft
                            ? 'bg-[#EEF6FA] border-[#224E7A] hover:bg-[#D4EBF7]'
                            : 'bg-white border-[#1F2933]/35'
                    }`}
                  >
                    <Bi inline lang={lang} text={p.right} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 3. DAILY IPAS QUEST + STREAK WIDGET (3 Questions/Day • +50 Bonus XP!)
// =========================================================================
export const DailyQuestWidget: React.FC<{
  lang: LangMode;
  streakDays: number;
  dailyQuestDoneDate: string | null;
  onCompleteDaily: (score: number) => void;
  onInstantXp: (amount: number) => void;
}> = ({ lang, streakDays, dailyQuestDoneDate, onCompleteDaily, onInstantXp }) => {
  const todayKey = getLocalDateKey();
  const isCompletedToday = dailyQuestDoneDate === todayKey;
  const dailyQuestions = useMemo(() => getDailyQuestQuestions(CHAPTERS, todayKey), [todayKey]);

  const [open, setOpen] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finishedRun, setFinishedRun] = useState(false);

  const startQuest = () => {
    playClickSound();
    setOpen(true);
    setQIdx(0);
    setPicked(null);
    setScore(0);
    setFinishedRun(false);
  };

  const q = dailyQuestions[qIdx];

  return (
    <div className="scrapbook-card rounded-3xl p-5 sm:p-6 bg-gradient-to-r from-[#FFF8D6] via-[#FFFDF7] to-[#E5F6DF] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#EE7B24] text-white border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] flex items-center justify-center text-2xl shrink-0">
            {isCompletedToday ? '✅' : '🔥'}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#1F2933] text-[#F7CB3D] font-fun font-bold text-[11px] inline-flex items-center gap-1">
                <Flame className="w-3 h-3 text-[#EE7B24]" />
                {streakDays} {lang === 'id' ? 'Hari Streak' : streakDays === 1 ? 'Day Streak' : 'Days Streak'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#1F2933]/30 font-fun font-bold text-[11px] text-[#224E7A]">
                📅 {todayKey}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-editorial font-extrabold text-[#1F2933] mt-1">
              <Bi
                inline
                lang={lang}
                text={{
                  en: isCompletedToday
                    ? 'Daily IPAS Quest Complete! Awesome Streak!'
                    : 'Daily IPAS Quest: 3 Quick Questions (Grades 4, 5 & 6)!',
                  id: isCompletedToday
                    ? 'Misi Harian IPAS Hari Ini Tuntas! Keren!'
                    : 'Misi Harian IPAS: 3 Soal Kilat (Kelas 4, 5 & 6)!',
                }}
              />
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => (open ? setOpen(false) : startQuest())}
          className={`px-4 py-2.5 min-h-[44px] rounded-2xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer transition ${
            isCompletedToday
              ? 'bg-white hover:bg-[#E5F6DF] text-[#1D5A20]'
              : 'bg-[#EE7B24] hover:bg-[#D95B24] text-white'
          }`}
        >
          {open
            ? lang === 'id' ? 'Tutup Panel' : 'Hide Quest'
            : isCompletedToday
              ? lang === 'id' ? '✓ Selesai (+50 XP) • Latihan Lagi' : '✓ Done (+50 XP) • Replay'
              : lang === 'id' ? '🚀 Kerjakan Misi (+50 Bonus XP)' : '🚀 Play Daily Quest (+50 Bonus XP)'}
        </button>
      </div>

      {open && (
        <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FFFDF7] p-4 sm:p-5 space-y-4">
          {finishedRun ? (
            <div className="text-center space-y-3 py-2">
              <div className="text-4xl">🎉</div>
              <h4 className="font-editorial font-extrabold text-2xl text-[#1F2933]">
                {lang === 'id'
                  ? `Misi Harian Selesai! Skor: ${score} / ${dailyQuestions.length}`
                  : `Daily Quest Complete! Score: ${score} / ${dailyQuestions.length}`}
              </h4>
              <p className="text-xs sm:text-sm font-bold text-[#2B6E2A]">
                🔥 {lang === 'id' ? `Streak belajarmu sekarang ${streakDays} hari berturut-turut! +50 Bonus XP diraih!` : `Your study streak is now ${streakDays} day(s) in a row! +50 Bonus XP earned!`}
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2 min-h-[40px] rounded-xl bg-[#224E7A] text-white font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer"
              >
                {lang === 'id' ? 'Mantap! Tutup' : 'Awesome! Close'}
              </button>
            </div>
          ) : q ? (
            <>
              <div className="flex items-center justify-between text-xs font-fun font-bold">
                <span className="px-2.5 py-1 rounded-full bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24]">
                  🔥 Daily Question {qIdx + 1} / {dailyQuestions.length} • {lang === 'id' ? `Kelas ${qIdx + 4}` : `Grade ${qIdx + 4}`}
                </span>
                <span>⭐ {score} Correct</span>
              </div>

              <div className="font-editorial font-bold text-base sm:text-lg text-[#1F2933]">
                <Bi lang={lang} text={q.question} idClassName="text-xs sm:text-sm italic text-[#224E7A] mt-1" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, idx) => {
                  const answered = picked !== null;
                  const right = idx === q.correctIndex;
                  return (
                    <button
                      key={idx}
                      disabled={answered}
                      onClick={() => {
                        setPicked(idx);
                        if (right) {
                          setScore((s) => s + 1);
                          playCorrectSound();
                          onInstantXp(15);
                        } else {
                          playWrongSound();
                        }
                      }}
                      className={`p-3 min-h-[48px] rounded-xl border-2 text-left text-xs sm:text-sm font-semibold cursor-pointer transition ${
                        !answered
                          ? 'bg-white border-[#1F2933] hover:bg-[#FFF8D6]'
                          : right
                            ? 'bg-[#E5F6DF] border-[#2B6E2A] font-bold'
                            : picked === idx
                              ? 'bg-[#FEE2E2] border-[#DC2626]'
                              : 'bg-white/60 border-[#1F2933]/25 opacity-60'
                      }`}
                    >
                      <Bi lang={lang} text={opt} idClassName="text-[11px] italic opacity-85 mt-0.5" />
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <div className="rounded-xl bg-[#FAF5E8] border border-[#1F2933]/30 p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm font-semibold">
                    💡 <Bi inline lang={lang} text={q.explanation} />
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (qIdx + 1 < dailyQuestions.length) {
                        setQIdx((i) => i + 1);
                        setPicked(null);
                      } else {
                        setFinishedRun(true);
                        playQuestClearSound();
                        confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
                        onCompleteDaily(score);
                      }
                    }}
                    className="shrink-0 px-4 py-2 min-h-[40px] rounded-xl bg-[#3A7D34] text-white font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer"
                  >
                    {qIdx + 1 < dailyQuestions.length
                      ? lang === 'id' ? 'Soal Berikutnya →' : 'Next Question →'
                      : lang === 'id' ? 'Klaim +50 Bonus XP! 🎉' : 'Claim +50 Bonus XP! 🎉'}
                  </button>
                </div>
              )}
            </>
          ) : null}
        </div>
      )}
    </div>
  );
};
