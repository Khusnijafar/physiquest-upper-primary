import React, { useEffect, useState } from 'react';
import { CHAPTERS, GRADE_META, STRAND_META } from '../data/chapters';
import { Chapter, GradeLevel, LangMode, UserProgress } from '../types/curriculum';
import { Bi, WashiTape } from './CollageDecor';
import { ChapterDiagram } from './ChapterDiagrams';
import { ChapterLabRenderer } from './labs/PhysicsLabHub';
import { MatchGame, MultipleChoiceQuiz, TrueFalseQuiz } from './QuizEngine';
import { speakText } from '../utils/speech';
import { playCorrectSound, playWrongSound } from '../utils/soundFx';
import {
  BookOpen,
  Video,
  FlaskConical,
  Layers,
  Trophy,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Sparkles,
  Scale,
  ArrowLeft,
  ArrowRight,
  Volume2,
  Eye,
  EyeOff,
  AlertTriangle,
  Beaker,
  GraduationCap,
} from 'lucide-react';

type ChapterTab = 'concepts' | 'videos' | 'lab' | 'vocab' | 'tests';
type TestSubMode = 'mcq' | 'tf' | 'match';

interface ChapterViewProps {
  chapter: Chapter;
  lang: LangMode;
  progress: UserProgress;
  onBackHome: () => void;
  onSelectChapter: (chapterId: string) => void;
  onVideoWatched: (videoId: string) => void;
  onLabTried: (chapterId: string) => void;
  onLabQuestComplete: (questId: string) => void;
  onQuizComplete: (chapterId: string, score: number, total: number) => void;
  onTFComplete: (chapterId: string, score: number, total: number) => void;
  onMatchComplete: (chapterId: string) => void;
  onVocabToggle: (termEn: string) => void;
  onBonusXp: (amount: number) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  lang,
  progress,
  onBackHome,
  onSelectChapter,
  onVideoWatched,
  onLabTried,
  onLabQuestComplete,
  onQuizComplete,
  onTFComplete,
  onMatchComplete,
  onVocabToggle,
  onBonusXp,
}) => {
  const [tab, setTab] = useState<ChapterTab>('concepts');
  const [videoIdx, setVideoIdx] = useState(0);
  const [revealedVideoAnswers, setRevealedVideoAnswers] = useState<Record<string, boolean>>({});
  const [testMode, setTestMode] = useState<TestSubMode>('mcq');
  const [quickChecks, setQuickChecks] = useState<Record<string, number>>({});
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [navGrade, setNavGrade] = useState<GradeLevel>(chapter.grade);

  // Keep grade selector & sub-tab state cleanly synced when navigating via Browser Back/Forward
  useEffect(() => {
    setNavGrade(chapter.grade);
    setTab('concepts');
    setVideoIdx(0);
    setRevealedVideoAnswers({});
  }, [chapter.id, chapter.grade]);

  const activeVideo = chapter.videos[videoIdx] || chapter.videos[0];
  const chIndex = CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prevChapter = chIndex > 0 ? CHAPTERS[chIndex - 1] : null;
  const nextChapter = chIndex < CHAPTERS.length - 1 ? CHAPTERS[chIndex + 1] : null;
  const strand = STRAND_META[chapter.strand];
  const grade = GRADE_META[chapter.grade];

  const switchChapter = (id: string) => {
    const target = CHAPTERS.find((c) => c.id === id);
    if (target) setNavGrade(target.grade);
    onSelectChapter(id);
    setVideoIdx(0);
    setRevealedVideoAnswers({});
    setTab('concepts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 min-w-0 w-full">
      {/* Grade-Grouped Chapter Quick Navigator + Back to Home */}
      <div className="scrapbook-card rounded-2xl p-3.5 bg-[#FFFDF7] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] bg-[#FFF8D6] hover:bg-[#F7CB3D] text-[#1F2933] shadow-[2px_2px_0px_#1F2933] cursor-pointer transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {lang === 'id' ? 'Beranda' : lang === 'en' ? 'Home' : 'Beranda / Home'}
            </button>
            {([4, 5, 6] as GradeLevel[]).map((g) => (
              <button
                key={g}
                onClick={() => setNavGrade(g)}
                className={`px-3.5 py-1.5 min-h-[38px] rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
                  navGrade === g ? 'bg-[#224E7A] text-white shadow-[2px_2px_0px_#1F2933]' : 'bg-[#FAF5E8] hover:bg-[#FFF5D6]'
                }`}
              >
                {GRADE_META[g].emoji} {lang === 'id' ? GRADE_META[g].label.id : GRADE_META[g].label.en}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CHAPTERS.filter((c) => c.grade === navGrade).map((c) => {
            const active = c.id === chapter.id;
            return (
              <button
                key={c.id}
                onClick={() => switchChapter(c.id)}
                className={`shrink-0 px-3.5 py-2 min-h-[38px] rounded-full font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
                  active
                    ? 'bg-[#EE7B24] text-white shadow-[2px_3px_0px_#1F2933]'
                    : 'bg-white hover:bg-[#FFF5D6]'
                }`}
              >
                {c.emoji} {lang === 'id' ? `Bab ${c.number}` : `Ch ${c.number}`}: {lang === 'id' ? c.title.id.split('&')[0] : c.title.en.split('&')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrapbook Chapter Header */}
      <div className="relative rounded-3xl border-[3px] border-[#1F2933] bg-[#FFFDF7] shadow-[6px_7px_0px_#1F2933] overflow-hidden">
        <WashiTape color="yellow" className="absolute -top-2.5 left-10 -rotate-3 z-20" />
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative border-b-2 lg:border-b-0 lg:border-r-2 border-[#1F2933] bg-[#F3EAD6]">
            <img
              src={chapter.image}
              alt={chapter.title.en}
              className="w-full h-full object-cover min-h-[220px]"
            />
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FFFDF7]/95 border-2 border-[#1F2933] font-fun font-bold text-xs">
              {chapter.emoji} {lang === 'id' ? `Bab ${chapter.number} dari ${CHAPTERS.length}` : `Chapter ${chapter.number} of ${CHAPTERS.length}`}
            </span>
          </div>

          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap gap-2 mb-2.5">
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-fun font-bold border ${grade.bg}`}>
                  {grade.emoji} {lang === 'id' ? grade.label.id : grade.label.en}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-fun font-bold border ${strand.pillClass}`}>
                  {strand.emoji} {lang === 'id' ? strand.label.id : strand.label.en}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-fun font-bold bg-[#E3F1FA] text-[#1D476E] border border-[#3B74A8]">
                  🇬🇧 Cambridge Inquiry
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-editorial font-extrabold text-[#1F2933]">
                <Bi lang={lang} text={chapter.title} idClassName="text-lg sm:text-xl text-[#D95B24] italic mt-1" />
              </h1>
              <p className="mt-2 text-sm font-semibold text-[#475569]">
                <Bi lang={lang} text={chapter.subtitle} idClassName="text-xs sm:text-sm italic opacity-85 mt-1" />
              </p>

              <div className="mt-3 rounded-xl bg-[#FAF5E8] border border-[#1F2933]/25 p-3 text-xs space-y-1">
                <div><strong>🇮🇩 Merdeka:</strong> {lang === 'id' ? chapter.merdekaRef.id : chapter.merdekaRef.en}</div>
                <div><strong>🇬🇧 Cambridge:</strong> {lang === 'id' ? chapter.cambridgeRef.id : chapter.cambridgeRef.en}</div>
              </div>
            </div>

            <div>
              <div className="font-fun font-bold text-xs uppercase text-[#224E7A] mb-1.5">
                🎯 <Bi inline lang={lang} text={{ en: 'What You Will Master:', id: 'Tujuan Belajar Bab Ini:' }} />
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-semibold">
                {chapter.learningGoals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 bg-[#FFF8D6]/60 rounded-lg p-2 border border-[#E5A910]/30">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3A7D34] shrink-0 mt-0.5" />
                    <span>{lang === 'id' ? goal.id : goal.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Interactive Chapter Tabs (5th tab spans full 2 cols on mobile — no orphan!) */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {([
          { id: 'concepts', icon: <BookOpen className="w-4 h-4" />, en: '1. Concepts', idL: '1. Materi' },
          { id: 'videos', icon: <Video className="w-4 h-4" />, en: `2. Videos (${chapter.videos.length})`, idL: `2. Video YT (${chapter.videos.length})` },
          { id: 'lab', icon: <FlaskConical className="w-4 h-4" />, en: '3. Virtual Lab', idL: '3. Lab Seru' },
          { id: 'vocab', icon: <Layers className="w-4 h-4" />, en: '4. Flashcards', idL: '4. Kosakata' },
          { id: 'tests', icon: <Trophy className="w-4 h-4" />, en: '5. Chapter Tests', idL: '5. Uji Paham' },
        ] as const).map((t, idx) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center justify-center gap-1.5 py-3 px-3 min-h-[46px] rounded-2xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              } ${
                active
                  ? 'bg-[#224E7A] text-white shadow-[3px_4px_0px_#1F2933] -translate-y-0.5'
                  : 'bg-[#FFFDF7] hover:bg-[#FFF5D6]'
              }`}
            >
              {t.icon}
              <span>{lang === 'id' ? t.idL : t.en}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: CONCEPTS & FAIR TEST */}
      {tab === 'concepts' && (
        <div className="space-y-6">
          {/* Chapter Sub-Topic Quick-Jump Roadmap */}
          <div className="scrapbook-card rounded-2xl p-4 bg-[#FFFDF7] space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-fun font-bold text-xs uppercase text-[#224E7A]">
                🗺️ <Bi inline lang={lang} text={{ en: `Chapter Roadmap (${chapter.concepts.length} Guided Lessons + Fair Test)`, id: `Peta Materi Bab (${chapter.concepts.length} Topik Lengkap + Uji Adil)` }} />
              </span>
              <span className="text-[11px] font-fun font-bold px-2.5 py-0.5 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]/40">
                🇮🇩 Merdeka × 🇬🇧 Cambridge Standardized
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {chapter.concepts.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => document.getElementById(`concept-${c.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="px-3 py-1.5 min-h-[36px] rounded-xl bg-[#FAF5E8] hover:bg-[#F7CB3D] border-2 border-[#1F2933] font-fun font-bold text-xs cursor-pointer transition text-left"
                >
                  <span className="text-[#D95B24] mr-1">{idx + 1}.</span>
                  {lang === 'id' ? c.title.id.split(':')[0] : c.title.en.split(':')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {chapter.concepts.map((concept, idx) => {
              const qcChoice = quickChecks[concept.id];
              const tapeColors = ['orange', 'yellow', 'blue', 'green'] as const;

              return (
                <div
                  key={concept.id}
                  id={`concept-${concept.id}`}
                  className="relative scrapbook-card rounded-3xl p-4 sm:p-7 bg-[#FFFDF7] scroll-mt-24 min-w-0 max-w-full"
                >
                  <WashiTape color={tapeColors[idx % 4]} className="absolute -top-2.5 right-8 rotate-2" />

                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-fun font-bold bg-[#1F2933] text-[#F7CB3D]">
                      {lang === 'id' ? `Topik ${idx + 1}` : `Lesson ${idx + 1}`}
                    </span>
                    <span className="px-3 py-0.5 rounded-full text-xs font-fun font-bold bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24]">
                      {lang === 'id' ? concept.badge.id : concept.badge.en}
                    </span>
                    {concept.standardTag && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-fun font-bold bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40">
                        <GraduationCap className="w-3 h-3" />
                        {lang === 'id' ? concept.standardTag.id : concept.standardTag.en}
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl sm:text-2xl font-editorial font-extrabold text-[#1F2933]">
                    <Bi lang={lang} text={concept.title} idClassName="text-base text-[#224E7A] italic mt-0.5" />
                  </h2>

                  <p className="mt-3 text-sm sm:text-base font-semibold text-[#334155] leading-relaxed">
                    <Bi lang={lang} text={concept.body} idClassName="text-sm text-[#475569] italic mt-2 pt-2 border-t border-dashed border-[#1F2933]/15" />
                  </p>

                  {/* Optional Interactive / Labeled SVG Diagram */}
                  {concept.diagramId && (
                    <div className="mt-5">
                      <ChapterDiagram diagramId={concept.diagramId} lang={lang} />
                    </div>
                  )}

                  {/* Optional Visual Key Points Breakdown Cards */}
                  {concept.keyPoints && concept.keyPoints.length > 0 && (
                    <div
                      className={`mt-5 grid grid-cols-1 gap-3 ${
                        concept.keyPoints.length === 3
                          ? 'sm:grid-cols-3'
                          : concept.keyPoints.length >= 4
                            ? 'sm:grid-cols-2'
                            : 'sm:grid-cols-2'
                      }`}
                    >
                      {concept.keyPoints.map((kp, kIdx) => (
                        <div
                          key={kIdx}
                          className="rounded-2xl border-2 border-[#1F2933]/80 bg-[#FAF5E8] p-3.5 space-y-1 shadow-[2px_3px_0px_rgba(31,41,51,0.12)]"
                        >
                          <div className="font-fun font-bold text-sm text-[#1F2933] flex items-center gap-1.5">
                            <span className="text-lg">{kp.emoji}</span>
                            <Bi inline lang={lang} text={kp.label} />
                          </div>
                          <p className="text-xs sm:text-sm font-semibold text-[#334155] leading-relaxed">
                            <Bi lang={lang} text={kp.detail} idClassName="text-xs italic text-[#475569] mt-0.5" />
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Optional Comparison Table */}
                  {concept.comparisonTable && (
                    <div className="mt-5 rounded-2xl border-2 border-[#1F2933] bg-white overflow-hidden max-w-full">
                      {concept.comparisonTable.title && (
                        <div className="px-4 py-2.5 bg-[#224E7A] text-white font-fun font-bold text-xs sm:text-sm">
                          📊 <Bi inline lang={lang} text={concept.comparisonTable.title} />
                        </div>
                      )}
                      <div className="overflow-x-auto max-w-full">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-[#FAF5E8] border-b-2 border-[#1F2933]">
                              {concept.comparisonTable.headers.map((h, hIdx) => (
                                <th key={hIdx} className="p-3 font-fun font-bold text-[#1F2933]">
                                  <Bi inline lang={lang} text={h} />
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {concept.comparisonTable.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="border-b border-[#1F2933]/15 last:border-b-0 odd:bg-white even:bg-[#FFFDF7]">
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className={`p-3 align-top ${cIdx === 0 ? 'font-bold text-[#1F2933]' : 'font-semibold text-[#334155]'}`}>
                                    <Bi lang={lang} text={cell} idClassName="text-[11px] sm:text-xs italic text-[#475569] mt-0.5" />
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Optional Cambridge Misconception Alert */}
                  {concept.misconceptionAlert && (
                    <div className="mt-5 rounded-2xl border-2 border-[#DC2626] bg-[#FEF2F2] p-4 space-y-1.5">
                      <div className="font-fun font-bold text-xs uppercase text-[#991B1B] flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" />
                        <Bi inline lang={lang} text={{ en: 'Watch Out! Common Science Misconception', id: 'Hati-Hati Salah Paham! (Cambridge Misconception Check)' }} />
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#991B1B]">
                        ❌ <Bi inline lang={lang} text={concept.misconceptionAlert.myth} />
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#1D5A20] bg-white/85 rounded-xl p-2.5 border border-[#3A7D34]/40">
                        ✅ <Bi inline lang={lang} text={concept.misconceptionAlert.truth} />
                      </div>
                    </div>
                  )}

                  {/* Optional Hands-On Mini Experiment / LKPD */}
                  {concept.miniActivity && (
                    <div className="mt-5 rounded-2xl border-2 border-[#7C3AED] bg-[#F5F3FF] p-4 space-y-2">
                      <div className="font-fun font-bold text-xs uppercase text-[#5B21B6] flex items-center gap-1.5">
                        <Beaker className="w-4 h-4" />
                        <Bi inline lang={lang} text={concept.miniActivity.title} />
                      </div>
                      {concept.miniActivity.materials && (
                        <div className="text-xs font-bold text-[#4C1D95] bg-white/80 rounded-lg px-3 py-1.5 border border-[#7C3AED]/25">
                          🧰 <Bi inline lang={lang} text={concept.miniActivity.materials} />
                        </div>
                      )}
                      <ol className="space-y-1.5 text-xs sm:text-sm font-semibold text-[#334155]">
                        {concept.miniActivity.steps.map((st, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2">
                            <span className="w-5 h-5 shrink-0 rounded-full bg-[#7C3AED] text-white font-fun font-bold text-[11px] flex items-center justify-center mt-0.5">
                              {sIdx + 1}
                            </span>
                            <span><Bi inline lang={lang} text={st} /></span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-5">
                    <div className="rounded-2xl bg-[#E5F6DF]/80 border-2 border-[#3A7D34] p-4">
                      <div className="font-fun font-bold text-xs uppercase text-[#1D5A20] flex items-center gap-1.5 mb-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        <Bi inline lang={lang} text={{ en: 'Real-World Example', id: 'Contoh Sehari-hari' }} />
                      </div>
                      <p className="text-xs sm:text-sm font-semibold">
                        <Bi lang={lang} text={concept.realWorldExample} idClassName="text-xs italic opacity-85 mt-1" />
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#FFF8D6] border-2 border-[#E5A910] p-4">
                      <div className="font-fun font-bold text-xs uppercase text-[#9A6500] flex items-center gap-1.5 mb-1">
                        <Lightbulb className="w-3.5 h-3.5" />
                        <Bi inline lang={lang} text={{ en: 'Did You Know?', id: 'Tahukah Kamu?' }} />
                      </div>
                      <p className="text-xs sm:text-sm font-semibold">
                        <Bi lang={lang} text={concept.funFact} idClassName="text-xs italic opacity-85 mt-1" />
                      </p>
                    </div>
                  </div>

                  {concept.quickCheck && (
                    <div className="mt-5 rounded-2xl bg-[#EEF6FA] border-2 border-[#224E7A] p-4 space-y-3">
                      <div className="font-fun font-bold text-xs uppercase text-[#1D476E]">
                        ⚡ <Bi inline lang={lang} text={{ en: 'Quick Check! Test Yourself Right Now', id: 'Cek Cepat! Uji Pemahamanmu Sekarang' }} />
                      </div>
                      <div className="font-bold text-sm sm:text-base">
                        <Bi lang={lang} text={concept.quickCheck.question} idClassName="text-xs sm:text-sm italic text-[#224E7A] mt-0.5" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {concept.quickCheck.options.map((opt, oIdx) => {
                          const answered = qcChoice !== undefined;
                          const isCorrect = oIdx === concept.quickCheck!.correctIndex;
                          const isPicked = qcChoice === oIdx;
                          return (
                            <button
                              key={oIdx}
                              disabled={answered}
                              onClick={() => {
                                setQuickChecks((prev) => ({ ...prev, [concept.id]: oIdx }));
                                if (isCorrect) {
                                  playCorrectSound();
                                  onBonusXp(10);
                                } else {
                                  playWrongSound();
                                }
                              }}
                              className={`p-3 min-h-[48px] rounded-xl border-2 text-left text-xs sm:text-sm font-semibold cursor-pointer transition ${
                                !answered
                                  ? 'bg-white border-[#1F2933] hover:bg-[#FFF8D6]'
                                  : isCorrect
                                    ? 'bg-[#E5F6DF] border-[#2B6E2A] font-bold'
                                    : isPicked
                                      ? 'bg-[#FEE2E2] border-[#DC2626]'
                                      : 'bg-white/50 border-[#1F2933]/25 opacity-60'
                              }`}
                            >
                              <Bi lang={lang} text={opt} idClassName="text-[11px] italic opacity-85 mt-0.5" />
                            </button>
                          );
                        })}
                      </div>
                      {qcChoice !== undefined && (
                        <div className="text-xs sm:text-sm font-bold text-[#1D476E] bg-white rounded-xl p-3 border border-[#224E7A]/40">
                          {qcChoice === concept.quickCheck.correctIndex ? '✅ Awesome! (+10 XP) ' : '💡 Tip: '}
                          <Bi inline lang={lang} text={concept.quickCheck.explanation} />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Cambridge Fair Test / Enquiry Investigation Card */}
          <div className="relative rounded-3xl border-[3px] border-[#1F2933] crumpled-green paper-grain p-6 sm:p-8 shadow-[6px_7px_0px_#1F2933]">
            <WashiTape color="cream" className="absolute -top-3 left-10 -rotate-3" />
            <div className="bg-[#FFFDF7] rounded-2xl border-2 border-[#1F2933] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34] font-fun font-bold text-xs">
                  <Scale className="w-3.5 h-3.5" /> Cambridge Enquiry & Fair Test Guide
                </span>
                <button
                  onClick={() => setTab('lab')}
                  className="px-3.5 py-2 min-h-[40px] rounded-xl bg-[#EE7B24] text-white font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer"
                >
                  🧪 Try Virtual Lab →
                </button>
              </div>

              <h3 className="text-xl sm:text-2xl font-editorial font-extrabold">
                <Bi lang={lang} text={chapter.fairTest.investigationTitle} idClassName="text-base text-[#3A7D34] italic mt-0.5" />
              </h3>
              <p className="font-bold text-sm sm:text-base bg-[#FAF5E8] p-3.5 rounded-xl border border-[#1F2933]/20">
                ❓ <Bi inline lang={lang} text={chapter.fairTest.question} />
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="rounded-xl bg-[#FFF0DB] border-2 border-[#EE7B24] p-4">
                  <div className="font-fun font-bold text-xs uppercase text-[#B84710]">1. Change / Compare</div>
                  <p className="text-xs sm:text-sm font-semibold mt-1">
                    <Bi lang={lang} text={chapter.fairTest.changeVar} idClassName="text-xs italic opacity-85 mt-1" />
                  </p>
                </div>
                <div className="rounded-xl bg-[#E3F1FA] border-2 border-[#224E7A] p-4">
                  <div className="font-fun font-bold text-xs uppercase text-[#1D476E]">2. Measure / Observe</div>
                  <p className="text-xs sm:text-sm font-semibold mt-1">
                    <Bi lang={lang} text={chapter.fairTest.measureVar} idClassName="text-xs italic opacity-85 mt-1" />
                  </p>
                </div>
                <div className="rounded-xl bg-[#E5F6DF] border-2 border-[#3A7D34] p-4">
                  <div className="font-fun font-bold text-xs uppercase text-[#1D5A20]">3. Keep the Same (Control)</div>
                  <ul className="text-xs font-semibold mt-1 space-y-1 list-disc list-inside">
                    {chapter.fairTest.keepSameVars.map((v, i) => (
                      <li key={i}>{lang === 'id' ? v.id : v.en}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold">
                <div className="rounded-xl bg-[#FFF8D6] p-3.5 border border-[#E5A910]">
                  <strong>💭 Prediction / Prediksi: </strong>
                  <Bi inline lang={lang} text={chapter.fairTest.predictionPrompt} />
                </div>
                <div className="rounded-xl bg-[#E5F6DF]/70 p-3.5 border border-[#3A7D34]">
                  <strong>💡 Conclusion / Kesimpulan: </strong>
                  <Bi inline lang={lang} text={chapter.fairTest.conclusion} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: YOUTUBE VIDEO THEATER (🇮🇩 Bahasa Indonesia + 🇬🇧 English + Reveal Answers!) */}
      {tab === 'videos' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {chapter.videos.map((v, idx) => {
              const watched = progress.watchedVideos.includes(v.id);
              const isIndo = v.videoLang === 'id';
              return (
                <button
                  key={v.id}
                  onClick={() => setVideoIdx(idx)}
                  className={`p-3.5 rounded-2xl border-2 border-[#1F2933] text-left cursor-pointer transition flex flex-col justify-between gap-2 ${
                    videoIdx === idx
                      ? 'bg-[#F7CB3D] shadow-[4px_4px_0px_#1F2933]'
                      : 'bg-[#FFFDF7] hover:bg-[#FFF8D6]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-fun font-bold border border-[#1F2933]/30 ${
                        isIndo ? 'bg-[#FEE2E2] text-[#991B1B]' : 'bg-[#E3F1FA] text-[#1D476E]'
                      }`}>
                        {isIndo ? '🇮🇩 Bahasa Indonesia' : '🇬🇧 English Kids'}
                      </span>
                      {watched && (
                        <span className="px-2 py-0.5 rounded-full bg-[#3A7D34] text-white font-fun font-bold text-[10px]">
                          ✓ Watched
                        </span>
                      )}
                    </div>
                    <div className="font-editorial font-bold text-sm sm:text-base mt-1.5 leading-snug">
                      <Bi lang={lang} text={v.title} idClassName="text-xs italic opacity-85 mt-0.5" />
                    </div>
                  </div>
                  <div className="text-[11px] font-fun font-bold text-[#224E7A]">
                    🎬 {v.channel} • {v.duration}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="relative scrapbook-card rounded-3xl p-4 sm:p-6 bg-[#FFFDF7]">
            <WashiTape color="orange" className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-3">
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-[3px] border-[#1F2933] bg-black shadow-md">
                  <iframe
                    key={activeVideo.youtubeId}
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0`}
                    title={activeVideo.title.en}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-fun font-bold text-[#224E7A] hover:underline"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <Bi inline lang={lang} text={{ en: 'Open directly on YouTube', id: 'Buka langsung di YouTube' }} />
                  </a>

                  <button
                    onClick={() => onVideoWatched(activeVideo.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
                      progress.watchedVideos.includes(activeVideo.id)
                        ? 'bg-[#E5F6DF] text-[#1D5A20]'
                        : 'bg-[#3A7D34] hover:bg-[#2B6229] text-white shadow-[3px_3px_0px_#1F2933]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {progress.watchedVideos.includes(activeVideo.id)
                      ? lang === 'id' ? 'Sudah Ditonton (+20 XP ✓)' : 'Marked Watched (+20 XP ✓)'
                      : lang === 'id' ? 'Tandai Selesai Nonton (+20 XP)' : 'Mark Video Watched (+20 XP)'}
                  </button>
                </div>
              </div>

              {/* Bilingual Video Study Guide with Interactive Reveal Answers! */}
              <div className="lg:col-span-4 rounded-2xl bg-[#FAF5E8] border-2 border-[#1F2933] p-4 space-y-3">
                <div className="font-fun font-bold text-xs uppercase text-[#D95B24]">
                  📝 <Bi inline lang={lang} text={{ en: 'Bilingual Video Study Guide', id: 'Panduan Belajar Video' }} />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#334155]">
                  <Bi lang={lang} text={activeVideo.summary} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
                <div className="pt-2 border-t border-[#1F2933]/15 space-y-2.5">
                  <div className="font-fun font-bold text-xs text-[#224E7A]">
                    👀 <Bi inline lang={lang} text={{ en: 'Think While Watching (Tap to Check Answer!):', id: 'Pikirkan Saat Menonton (Ketuk untuk Cek Jawaban!):' }} />
                  </div>
                  {activeVideo.watchQuestions.map((wq, i) => {
                    const key = `${activeVideo.id}-${i}`;
                    const open = !!revealedVideoAnswers[key];
                    const ans = activeVideo.watchAnswers?.[i];
                    return (
                      <div key={key} className="rounded-xl bg-white p-2.5 border border-[#1F2933]/20 text-xs font-semibold space-y-2">
                        <div>
                          <span className="font-fun font-bold text-[#EE7B24] mr-1">{i + 1}.</span>
                          <Bi inline lang={lang} text={wq} />
                        </div>
                        {ans && (
                          <>
                            <button
                              type="button"
                              onClick={() => setRevealedVideoAnswers((prev) => ({ ...prev, [key]: !prev[key] }))}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E3F1FA] hover:bg-[#CBE2EE] text-[#1D476E] font-fun font-bold text-[11px] cursor-pointer"
                            >
                              {open ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                              {open
                                ? lang === 'id' ? 'Sembunyikan Jawaban' : 'Hide Answer'
                                : lang === 'id' ? 'Lihat Pembahasan' : 'Reveal Answer'}
                            </button>
                            {open && (
                              <div className="rounded-lg bg-[#E5F6DF] border border-[#3A7D34]/40 p-2 text-[11px] font-bold text-[#1D5A20]">
                                💡 <Bi inline lang={lang} text={ans} />
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE LAB */}
      {tab === 'lab' && (
        <ChapterLabRenderer
          chapterId={chapter.id}
          lang={lang}
          onInteract={() => onLabTried(chapter.id)}
          completedQuests={progress.completedLabQuests}
          onQuestComplete={onLabQuestComplete}
        />
      )}

      {/* TAB 4: FLASHCARDS WITH AUDIO PRONUNCIATION */}
      {tab === 'vocab' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-editorial font-extrabold">
                🃏 <Bi inline lang={lang} text={{ en: 'Audio Bilingual IPAS Flashcards (Tap to Flip!)', id: 'Kartu Kosakata IPAS + Audio Pelafalan!' }} />
              </h2>
              <p className="text-xs font-semibold text-[#475569] mt-0.5">
                🔊 <Bi inline lang={lang} text={{ en: 'Press the speaker icons to hear English & Indonesian pronunciation!', id: 'Tekan ikon speaker untuk mendengar cara baca Inggris & Indonesia!' }} />
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FFF8D6] border-2 border-[#1F2933] font-fun font-bold text-xs">
              {chapter.vocab.filter((v) => progress.masteredVocab.includes(v.termEn)).length} / {chapter.vocab.length} Mastered
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {chapter.vocab.map((v) => {
              const flipped = !!flippedCards[v.termEn];
              const mastered = progress.masteredVocab.includes(v.termEn);

              return (
                <div
                  key={v.termEn}
                  onClick={() => setFlippedCards((prev) => ({ ...prev, [v.termEn]: !prev[v.termEn] }))}
                  className={`scrapbook-card rounded-2xl p-4 cursor-pointer min-h-[225px] flex flex-col justify-between transition ${
                    flipped ? 'bg-[#E3F1FA]' : 'bg-[#FFFDF7] hover:bg-[#FFF8D6]'
                  }`}
                >
                  {!flipped ? (
                    <>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-3xl">{v.emoji}</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); speakText(v.termEn, 'en-US'); }}
                            className="px-2 py-1 rounded-lg bg-[#E3F1FA] hover:bg-[#CBE2EE] border border-[#224E7A] text-[10px] font-fun font-bold text-[#1D476E] flex items-center gap-0.5 cursor-pointer"
                            title="Listen in English"
                          >
                            <Volume2 className="w-3 h-3" /> EN
                          </button>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); speakText(v.termId, 'id-ID'); }}
                            className="px-2 py-1 rounded-lg bg-[#FFF0DB] hover:bg-[#FDE2B8] border border-[#EE7B24] text-[10px] font-fun font-bold text-[#B84710] flex items-center gap-0.5 cursor-pointer"
                            title="Dengarkan Bahasa Indonesia"
                          >
                            <Volume2 className="w-3 h-3" /> ID
                          </button>
                        </div>
                      </div>
                      <div className="my-2 text-center">
                        <div className="font-editorial font-extrabold text-xl text-[#1F2933]">{v.termEn}</div>
                        <div className="text-xs font-mono text-[#64748B] mt-0.5">{v.pronunciation}</div>
                        <div className="font-fun font-bold text-base text-[#D95B24] mt-1">{v.termId}</div>
                        {mastered && <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full bg-[#3A7D34] text-white font-fun font-bold">✓ Mastered</span>}
                      </div>
                      <div className="text-center text-[11px] font-fun font-bold text-[#224E7A]">
                        👆 Tap card for meaning & example
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <div className="font-fun font-bold text-xs text-[#224E7A]">{v.emoji} {v.termEn} • {v.termId}</div>
                        <p className="text-xs font-bold leading-relaxed">
                          <Bi lang={lang} text={v.definition} idClassName="text-[11px] italic opacity-85 mt-1" />
                        </p>
                        <p className="text-[11px] bg-white/80 p-2 rounded-lg border border-[#224E7A]/25">
                          <strong>Ex:</strong> <Bi inline lang={lang} text={v.example} />
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onVocabToggle(v.termEn);
                        }}
                        className={`mt-2 w-full py-2 min-h-[38px] rounded-xl font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                          mastered ? 'bg-[#3A7D34] text-white' : 'bg-[#F7CB3D] text-[#1F2933]'
                        }`}
                      >
                        {mastered ? '✓ Mastered!' : '⭐ Mark as Learned'}
                      </button>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: CHAPTER TESTS (with Real-Time XP & Review!) */}
      {tab === 'tests' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => setTestMode('mcq')}
              className={`p-4 min-h-[56px] rounded-2xl border-2 border-[#1F2933] text-left cursor-pointer transition ${
                testMode === 'mcq' ? 'bg-[#EE7B24] text-white shadow-[4px_4px_0px_#1F2933]' : 'bg-[#FFFDF7] hover:bg-[#FFF0DB]'
              }`}
            >
              <div className="font-fun font-bold text-sm">📝 A. Concept & Inquiry Quiz</div>
              <div className="text-xs opacity-90 mt-0.5">{chapter.quiz.length} Questions • Hint + Review</div>
            </button>
            <button
              onClick={() => setTestMode('tf')}
              className={`p-4 min-h-[56px] rounded-2xl border-2 border-[#1F2933] text-left cursor-pointer transition ${
                testMode === 'tf' ? 'bg-[#224E7A] text-white shadow-[4px_4px_0px_#1F2933]' : 'bg-[#FFFDF7] hover:bg-[#E3F1FA]'
              }`}
            >
              <div className="font-fun font-bold text-sm">⚡ B. Rapid True / False</div>
              <div className="text-xs opacity-90 mt-0.5">{chapter.trueFalse.length} Misconception Checks</div>
            </button>
            <button
              onClick={() => setTestMode('match')}
              className={`p-4 min-h-[56px] rounded-2xl border-2 border-[#1F2933] text-left cursor-pointer transition ${
                testMode === 'match' ? 'bg-[#3A7D34] text-white shadow-[4px_4px_0px_#1F2933]' : 'bg-[#FFFDF7] hover:bg-[#E5F6DF]'
              }`}
            >
              <div className="font-fun font-bold text-sm">🧩 C. Concept Matcher</div>
              <div className="text-xs opacity-90 mt-0.5">{chapter.matchPairs.length} Bilingual Pairs to Match</div>
            </button>
          </div>

          {testMode === 'mcq' && (
            <MultipleChoiceQuiz
              key={`mcq-${chapter.id}`}
              questions={chapter.quiz}
              lang={lang}
              title={{
                en: `Chapter ${chapter.number} Mastery Quiz: ${chapter.title.en}`,
                id: `Kuis Pemahaman Bab ${chapter.number}: ${chapter.title.id}`,
              }}
              onInstantXp={onBonusXp}
              onComplete={(score, total) => onQuizComplete(chapter.id, score, total)}
            />
          )}

          {testMode === 'tf' && (
            <TrueFalseQuiz
              key={`tf-${chapter.id}`}
              items={chapter.trueFalse}
              lang={lang}
              onInstantXp={onBonusXp}
              onComplete={(score, total) => onTFComplete(chapter.id, score, total)}
            />
          )}

          {testMode === 'match' && (
            <MatchGame
              key={`match-${chapter.id}`}
              pairs={chapter.matchPairs}
              lang={lang}
              onComplete={() => onMatchComplete(chapter.id)}
            />
          )}
        </div>
      )}

      {/* Prev / Next Chapter Navigator */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-dashed border-[#1F2933]/20">
        {prevChapter ? (
          <button
            onClick={() => switchChapter(prevChapter.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#FFFDF7] hover:bg-[#FFF5D6] font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> {prevChapter.emoji} {lang === 'id' ? prevChapter.title.id : prevChapter.title.en}
          </button>
        ) : <div />}
        {nextChapter && (
          <button
            onClick={() => switchChapter(nextChapter.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#F7CB3D] hover:bg-[#F5B82E] font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
          >
            {nextChapter.emoji} {lang === 'id' ? nextChapter.title.id : nextChapter.title.en} <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
