import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { LangMode, MatchPair, QuizQuestion, TrueFalseItem } from '../types/curriculum';
import { Bi } from './CollageDecor';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Sparkles, Trophy } from 'lucide-react';

// =========================================================================
// 1. MULTIPLE CHOICE QUIZ ENGINE (Chapters & Mega Exam)
// =========================================================================
export const MultipleChoiceQuiz: React.FC<{
  questions: QuizQuestion[];
  lang: LangMode;
  title: { en: string; id: string };
  onComplete: (score: number, total: number) => void;
}> = ({ questions, lang, title, onComplete }) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[index];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      const finalScore = score;
      setFinished(true);
      onComplete(finalScore, questions.length);
      if (finalScore / questions.length >= 0.7) {
        confetti({ particleCount: 75, spread: 68, origin: { y: 0.65 } });
      }
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
    return (
      <div className="scrapbook-card rounded-3xl p-6 sm:p-8 text-center bg-[#FFFDF7] space-y-4">
        <div className="text-5xl">{pct >= 80 ? '🏆' : pct >= 60 ? '🌟' : '💪'}</div>
        <h3 className="text-2xl sm:text-3xl font-editorial font-extrabold">
          <Bi lang={lang} text={{ en: 'Quiz Complete!', id: 'Kuis Selesai!' }} />
        </h3>
        <div className="text-4xl font-fun font-bold text-[#D95B24]">
          {score} / {questions.length} ({pct}%)
        </div>
        <div className="text-2xl tracking-widest">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i}>{i < stars ? '⭐' : '☆'}</span>
          ))}
        </div>
        <p className="text-sm sm:text-base font-semibold max-w-md mx-auto text-[#475569]">
          <Bi lang={lang} text={
            pct >= 80
              ? { en: 'Superb Cambridge Physicist! You truly understand these physics concepts!', id: 'Luar biasa! Kamu benar-benar menguasai konsep fisika bab ini!' }
              : { en: 'Awesome effort! Review the fun concepts or watch the YouTube video, then try again to get 3 stars!', id: 'Usaha hebat! Ulangi materi atau tonton lagi video YouTube-nya, lalu coba lagi untuk 3 bintang!' }
          } />
        </p>
        <button
          onClick={handleRestart}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EE7B24] hover:bg-[#D95B24] text-white font-fun font-bold border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <Bi inline lang={lang} text={{ en: 'Play Again', id: 'Coba Lagi' }} />
        </button>
      </div>
    );
  }

  return (
    <div className="scrapbook-card rounded-3xl p-5 sm:p-7 bg-[#FFFDF7] space-y-5">
      {/* Top Progress */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-fun font-bold text-xs uppercase text-[#224E7A]">
            {lang === 'id' ? title.id : title.en}
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-fun font-bold bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24]">
              Q {index + 1} / {questions.length}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-fun font-bold bg-[#E3F1FA] text-[#1D476E]">
              {q.type === 'cambridge-enquiry' ? '🔬 Cambridge Enquiry' : q.type === 'application' ? '🌍 Real-World' : '💡 Concept'}
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-fun font-bold bg-[#E5F6DF] text-[#225824]">
              {q.difficulty}
            </span>
          </div>
        </div>
        <div className="font-fun font-bold text-sm px-3 py-1 rounded-xl bg-[#F7CB3D] border-2 border-[#1F2933]">
          ⭐ {score} {lang === 'id' ? 'Benar' : 'Correct'}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2.5 rounded-full bg-[#EFE7D4] overflow-hidden border border-[#1F2933]/20">
        <div
          className="h-full bg-[#EE7B24] transition-all duration-300"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div className="rounded-2xl bg-[#FAF5E8] border-2 border-[#1F2933] p-4 sm:p-5">
        <h4 className="text-lg sm:text-xl font-editorial font-bold text-[#1F2933]">
          <Bi lang={lang} text={q.question} idClassName="text-sm sm:text-base font-bold text-[#224E7A] italic mt-1.5" />
        </h4>
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 gap-3">
        {q.options.map((opt, idx) => {
          const isChosen = selected === idx;
          const isRight = idx === q.correctIndex;
          let style = 'bg-white hover:bg-[#FFF8D6] border-[#1F2933]';
          if (selected !== null) {
            if (isRight) style = 'bg-[#E5F6DF] border-[#2B6E2A] ring-2 ring-[#3A7D34]';
            else if (isChosen) style = 'bg-[#FEE2E2] border-[#DC2626]';
            else style = 'bg-white/60 border-[#1F2933]/30 opacity-70';
          }
          const letters = ['A', 'B', 'C', 'D'];
          return (
            <button
              key={idx}
              disabled={selected !== null}
              onClick={() => handleSelect(idx)}
              className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border-2 transition flex items-start gap-3 cursor-pointer disabled:cursor-default ${style}`}
            >
              <span className="w-7 h-7 shrink-0 rounded-lg bg-[#FAF5E8] border-2 border-[#1F2933] font-fun font-bold text-sm flex items-center justify-center">
                {letters[idx]}
              </span>
              <div className="flex-1 font-semibold text-sm sm:text-base">
                <Bi lang={lang} text={opt} idClassName="text-xs sm:text-sm opacity-80 italic mt-0.5" />
              </div>
              {selected !== null && isRight && <CheckCircle2 className="w-6 h-6 text-[#2B6E2A] shrink-0" />}
              {selected !== null && isChosen && !isRight && <XCircle className="w-6 h-6 text-[#DC2626] shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Instant Bilingual Feedback */}
      {selected !== null && (
        <div
          className={`rounded-2xl border-2 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
            selected === q.correctIndex
              ? 'bg-[#E5F6DF] border-[#2B6E2A]'
              : 'bg-[#FFF0DB] border-[#D95B24]'
          }`}
        >
          <div className="space-y-1">
            <div className="font-fun font-bold text-sm">
              {selected === q.correctIndex
                ? lang === 'id' ? '🎉 Tepat Sekali! (+15 XP)' : '🎉 Spot On! (+15 XP)'
                : lang === 'id' ? '💡 Yuk Pelajari Penjelasannya!' : '💡 Let’s Check Why!'}
            </div>
            <p className="text-sm font-semibold">
              <Bi lang={lang} text={q.explanation} idClassName="text-xs italic opacity-85 mt-1" />
            </p>
          </div>
          <button
            onClick={handleNext}
            className="shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#224E7A] hover:bg-[#193B5E] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
          >
            {index + 1 < questions.length
              ? lang === 'id' ? 'Soal Berikutnya' : 'Next Question'
              : lang === 'id' ? 'Lihat Hasil!' : 'See Results!'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 2. RAPID TRUE / FALSE MISCONCEPTION CHALLENGE
// =========================================================================
export const TrueFalseQuiz: React.FC<{
  items: TrueFalseItem[];
  lang: LangMode;
  onComplete: (score: number, total: number) => void;
}> = ({ items, lang, onComplete }) => {
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const item = items[idx];

  const pick = (val: boolean) => {
    if (answer !== null) return;
    setAnswer(val);
    if (val === item.isTrue) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 < items.length) {
      setIdx((i) => i + 1);
      setAnswer(null);
    } else {
      setDone(true);
      onComplete(score, items.length);
      if (score / items.length >= 0.7) {
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
      }
    }
  };

  if (done) {
    return (
      <div className="scrapbook-card rounded-3xl p-6 text-center bg-[#FFFDF7] space-y-3">
        <div className="text-4xl">⚡</div>
        <h4 className="text-2xl font-editorial font-extrabold">
          <Bi lang={lang} text={{ en: `True/False Score: ${score} / ${items.length}!`, id: `Skor Benar/Salah: ${score} / ${items.length}!` }} />
        </h4>
        <button
          onClick={() => { setIdx(0); setAnswer(null); setScore(0); setDone(false); }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3A7D34] text-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Retry
        </button>
      </div>
    );
  }

  return (
    <div className="scrapbook-card rounded-3xl p-5 sm:p-7 bg-[#FFFDF7] space-y-5">
      <div className="flex items-center justify-between">
        <span className="px-3 py-1 rounded-full bg-[#E3F1FA] text-[#1D476E] font-fun font-bold text-xs">
          ⚡ True or False • {idx + 1} / {items.length}
        </span>
        <span className="font-fun font-bold text-sm">⭐ {score}</span>
      </div>

      <div className="rounded-2xl bg-[#FFF8D6] border-2 border-[#1F2933] p-5 text-center">
        <h4 className="text-lg sm:text-xl font-editorial font-bold">
          “<Bi inline lang={lang} text={item.statement} />”
        </h4>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          disabled={answer !== null}
          onClick={() => pick(true)}
          className={`py-4 rounded-2xl font-fun font-bold text-lg border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] cursor-pointer transition ${
            answer === null
              ? 'bg-[#E5F6DF] hover:bg-[#C9EDBD] text-[#1D5A20]'
              : item.isTrue
                ? 'bg-[#3A7D34] text-white'
                : answer === true
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-gray-100 opacity-50'
          }`}
        >
          ✅ TRUE / BENAR
        </button>
        <button
          disabled={answer !== null}
          onClick={() => pick(false)}
          className={`py-4 rounded-2xl font-fun font-bold text-lg border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] cursor-pointer transition ${
            answer === null
              ? 'bg-[#FEE2E2] hover:bg-[#FECACA] text-[#991B1B]'
              : !item.isTrue
                ? 'bg-[#3A7D34] text-white'
                : answer === false
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-gray-100 opacity-50'
          }`}
        >
          ❌ FALSE / SALAH
        </button>
      </div>

      {answer !== null && (
        <div className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm font-semibold">
            <Bi lang={lang} text={item.explanation} idClassName="text-xs italic opacity-85 mt-1" />
          </p>
          <button
            onClick={next}
            className="shrink-0 px-4 py-2 rounded-xl bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
          >
            {idx + 1 < items.length ? 'Next →' : 'Finish!'}
          </button>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 3. INTERACTIVE CLICK-TO-MATCH GAME
// =========================================================================
export const MatchGame: React.FC<{
  pairs: MatchPair[];
  lang: LangMode;
  onComplete: () => void;
}> = ({ pairs, lang, onComplete }) => {
  const shuffledRight = useMemo(() => {
    return [...pairs].sort((a, b) => a.right.en.localeCompare(b.right.en));
  }, [pairs]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);

  const handleRightClick = (rightId: string) => {
    if (!selectedLeft || matchedIds.includes(rightId)) return;
    if (selectedLeft === rightId) {
      const updated = [...matchedIds, rightId];
      setMatchedIds(updated);
      setSelectedLeft(null);
      if (updated.length === pairs.length) {
        confetti({ particleCount: 65, spread: 70, origin: { y: 0.65 } });
        onComplete();
      }
    } else {
      setWrongFlash(rightId);
      setTimeout(() => setWrongFlash(null), 500);
    }
  };

  return (
    <div className="scrapbook-card rounded-3xl p-5 sm:p-7 bg-[#FFFDF7] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-editorial font-bold text-xl">
            🧩 <Bi inline lang={lang} text={{ en: 'Concept Matcher Challenge', id: 'Tantangan Jodohkan Konsep' }} />
          </h4>
          <p className="text-xs sm:text-sm font-semibold opacity-80">
            <Bi inline lang={lang} text={{ en: 'Tap one yellow card on the LEFT, then tap its matching clue on the RIGHT!', id: 'Ketuk satu kartu di KIRI, lalu ketuk pasangan yang cocok di KANAN!' }} />
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34] font-fun font-bold text-xs">
          {matchedIds.length} / {pairs.length} Matched
        </span>
      </div>

      {matchedIds.length === pairs.length ? (
        <div className="rounded-2xl bg-[#E5F6DF] border-2 border-[#2B6E2A] p-6 text-center space-y-3">
          <Trophy className="w-10 h-10 text-[#E5A910] mx-auto" />
          <div className="font-editorial font-extrabold text-2xl">
            <Bi lang={lang} text={{ en: 'All Pairs Matched! (+40 XP)', id: 'Semua Pasangan Cocok! (+40 XP)' }} />
          </div>
          <button
            onClick={() => { setMatchedIds([]); setSelectedLeft(null); }}
            className="px-4 py-2 rounded-xl bg-[#3A7D34] text-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
          >
            Play Again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2.5">
            {pairs.map((p) => {
              const matched = matchedIds.includes(p.id);
              const active = selectedLeft === p.id;
              return (
                <button
                  key={p.id}
                  disabled={matched}
                  onClick={() => setSelectedLeft(p.id)}
                  className={`w-full text-left p-3.5 rounded-xl border-2 font-fun font-bold text-sm transition cursor-pointer ${
                    matched
                      ? 'bg-[#E5F6DF] border-[#3A7D34] opacity-55 line-through'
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
              const flashing = wrongFlash === p.id;
              return (
                <button
                  key={p.id}
                  disabled={matched || !selectedLeft}
                  onClick={() => handleRightClick(p.id)}
                  className={`w-full text-left p-3.5 rounded-xl border-2 font-semibold text-sm transition cursor-pointer ${
                    matched
                      ? 'bg-[#E5F6DF] border-[#3A7D34] opacity-55'
                      : flashing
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
      )}
    </div>
  );
};
