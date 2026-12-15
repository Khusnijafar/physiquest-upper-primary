import React, { useState } from 'react';
import { CHAPTERS } from '../data/chapters';
import { Chapter, LangMode, UserProgress } from '../types/curriculum';
import { Bi, WashiTape } from './CollageDecor';
import { ChapterLabRenderer } from './labs/PhysicsLabHub';
import { MatchGame, MultipleChoiceQuiz, TrueFalseQuiz } from './QuizEngine';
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
} from 'lucide-react';

type ChapterTab = 'concepts' | 'videos' | 'lab' | 'vocab' | 'tests';
type TestSubMode = 'mcq' | 'tf' | 'match';

interface ChapterViewProps {
  chapter: Chapter;
  lang: LangMode;
  progress: UserProgress;
  onSelectChapter: (chapterId: string) => void;
  onVideoWatched: (videoId: string) => void;
  onLabTried: (chapterId: string) => void;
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
  onSelectChapter,
  onVideoWatched,
  onLabTried,
  onQuizComplete,
  onTFComplete,
  onMatchComplete,
  onVocabToggle,
  onBonusXp,
}) => {
  const [tab, setTab] = useState<ChapterTab>('concepts');
  const [videoIdx, setVideoIdx] = useState(0);
  const [testMode, setTestMode] = useState<TestSubMode>('mcq');
  const [quickChecks, setQuickChecks] = useState<Record<string, number>>({});
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const activeVideo = chapter.videos[videoIdx] || chapter.videos[0];
  const chIndex = CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prevChapter = chIndex > 0 ? CHAPTERS[chIndex - 1] : null;
  const nextChapter = chIndex < CHAPTERS.length - 1 ? CHAPTERS[chIndex + 1] : null;

  const switchChapter = (id: string) => {
    onSelectChapter(id);
    setVideoIdx(0);
    setTab('concepts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Chapter Quick Pill Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {CHAPTERS.map((c) => {
          const active = c.id === chapter.id;
          return (
            <button
              key={c.id}
              onClick={() => switchChapter(c.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
                active
                  ? 'bg-[#EE7B24] text-white shadow-[2px_3px_0px_#1F2933]'
                  : 'bg-[#FFFDF7] hover:bg-[#FFF5D6]'
              }`}
            >
              {c.emoji} {lang === 'id' ? `Bab ${c.number}` : `Ch ${c.number}`}: {lang === 'id' ? c.title.id.split('&')[0] : c.title.en.split('&')[0]}
            </button>
          );
        })}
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
              {chapter.emoji} {lang === 'id' ? `Bab ${chapter.number} dari 6` : `Chapter ${chapter.number} of 6`}
            </span>
          </div>

          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap gap-2 mb-2.5">
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-fun font-bold border ${chapter.badgeBg}`}>
                  {lang === 'id' ? chapter.gradeTag.id : chapter.gradeTag.en}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-fun font-bold bg-[#E3F1FA] text-[#1D476E] border border-[#3B74A8]">
                  🇬🇧 Cambridge Inquiry
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-fun font-bold bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]">
                  🇮🇩 Kurikulum Merdeka
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-editorial font-extrabold text-[#1F2933]">
                <Bi lang={lang} text={chapter.title} idClassName="text-lg sm:text-xl text-[#D95B24] italic mt-1" />
              </h1>
              <p className="mt-2 text-sm font-semibold text-[#475569]">
                <Bi lang={lang} text={chapter.subtitle} idClassName="text-xs sm:text-sm italic opacity-85 mt-1" />
              </p>

              {/* Curriculum Reference Box */}
              <div className="mt-3 rounded-xl bg-[#FAF5E8] border border-[#1F2933]/25 p-3 text-xs space-y-1">
                <div><strong>🇮🇩 Merdeka:</strong> {lang === 'id' ? chapter.merdekaRef.id : chapter.merdekaRef.en}</div>
                <div><strong>🇬🇧 Cambridge:</strong> {lang === 'id' ? chapter.cambridgeRef.id : chapter.cambridgeRef.en}</div>
              </div>
            </div>

            {/* Learning Goals */}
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

      {/* 5 Interactive Chapter Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {([
          { id: 'concepts', icon: <BookOpen className="w-4 h-4" />, en: '1. Concepts', idL: '1. Materi' },
          { id: 'videos', icon: <Video className="w-4 h-4" />, en: '2. YT Videos (2)', idL: '2. Video YT (2)' },
          { id: 'lab', icon: <FlaskConical className="w-4 h-4" />, en: '3. Virtual Lab', idL: '3. Lab Seru' },
          { id: 'vocab', icon: <Layers className="w-4 h-4" />, en: '4. Flashcards', idL: '4. Kosakata' },
          { id: 'tests', icon: <Trophy className="w-4 h-4" />, en: '5. Chapter Tests', idL: '5. Uji Paham' },
        ] as const).map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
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

      {/* ================================================================ */}
      {/* TAB 1: CONCEPTS & CAMBRIDGE FAIR TEST                            */}
      {/* ================================================================ */}
      {tab === 'concepts' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {chapter.concepts.map((concept, idx) => {
              const qcChoice = quickChecks[concept.id];
              const tapeColors = ['orange', 'yellow', 'blue', 'green'] as const;

              return (
                <div key={concept.id} className="relative scrapbook-card rounded-3xl p-5 sm:p-7 bg-[#FFFDF7]">
                  <WashiTape color={tapeColors[idx % 4]} className="absolute -top-2.5 right-8 rotate-2" />

                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-0.5 rounded-full text-xs font-fun font-bold bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24]">
                      {lang === 'id' ? concept.badge.id : concept.badge.en}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-editorial font-extrabold text-[#1F2933]">
                    <Bi lang={lang} text={concept.title} idClassName="text-base text-[#224E7A] italic mt-0.5" />
                  </h2>

                  <p className="mt-3 text-sm sm:text-base font-semibold text-[#334155] leading-relaxed">
                    <Bi lang={lang} text={concept.body} idClassName="text-sm text-[#475569] italic mt-2 pt-2 border-t border-dashed border-[#1F2933]/15" />
                  </p>

                  {/* Real World + Fun Fact */}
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

                  {/* Embedded Mini Quick Check! */}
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
                                if (isCorrect) onBonusXp(10);
                              }}
                              className={`p-3 rounded-xl border-2 text-left text-xs sm:text-sm font-semibold cursor-pointer transition ${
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

          {/* Cambridge Fair Test Investigation Card */}
          <div className="relative rounded-3xl border-[3px] border-[#1F2933] crumpled-green paper-grain p-6 sm:p-8 shadow-[6px_7px_0px_#1F2933]">
            <WashiTape color="cream" className="absolute -top-3 left-10 -rotate-3" />
            <div className="bg-[#FFFDF7] rounded-2xl border-2 border-[#1F2933] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34] font-fun font-bold text-xs">
                  <Scale className="w-3.5 h-3.5" /> Cambridge Fair Test Investigation Guide
                </span>
                <button
                  onClick={() => setTab('lab')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#EE7B24] text-white font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer"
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
                  <div className="font-fun font-bold text-xs uppercase text-[#B84710]">1. Change (Independent)</div>
                  <p className="text-xs sm:text-sm font-semibold mt-1">
                    <Bi lang={lang} text={chapter.fairTest.changeVar} idClassName="text-xs italic opacity-85 mt-1" />
                  </p>
                </div>
                <div className="rounded-xl bg-[#E3F1FA] border-2 border-[#224E7A] p-4">
                  <div className="font-fun font-bold text-xs uppercase text-[#1D476E]">2. Measure (Dependent)</div>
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

      {/* ================================================================ */}
      {/* TAB 2: YOUTUBE VIDEO THEATER (2 Verified Kid Videos per Chapter) */}
      {/* ================================================================ */}
      {tab === 'videos' && (
        <div className="space-y-5">
          {/* Video Picker */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {chapter.videos.map((v, idx) => {
              const watched = progress.watchedVideos.includes(v.id);
              return (
                <button
                  key={v.id}
                  onClick={() => setVideoIdx(idx)}
                  className={`p-4 rounded-2xl border-2 border-[#1F2933] text-left cursor-pointer transition flex items-start justify-between gap-3 ${
                    videoIdx === idx
                      ? 'bg-[#F7CB3D] shadow-[4px_4px_0px_#1F2933]'
                      : 'bg-[#FFFDF7] hover:bg-[#FFF8D6]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-fun font-bold text-[#224E7A]">
                      🎬 Video {idx + 1} • {v.channel} • {v.duration}
                    </div>
                    <div className="font-editorial font-bold text-base mt-1">
                      <Bi lang={lang} text={v.title} idClassName="text-xs italic opacity-85 mt-0.5" />
                    </div>
                  </div>
                  {watched && (
                    <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#3A7D34] text-white font-fun font-bold text-xs">
                      ✓ Watched
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Scrapbook Cinema Frame */}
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
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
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

              {/* Bilingual Video Watching Guide */}
              <div className="lg:col-span-4 rounded-2xl bg-[#FAF5E8] border-2 border-[#1F2933] p-4 space-y-3">
                <div className="font-fun font-bold text-xs uppercase text-[#D95B24]">
                  📝 <Bi inline lang={lang} text={{ en: 'Bilingual Video Study Guide', id: 'Panduan Belajar Video' }} />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#334155]">
                  <Bi lang={lang} text={activeVideo.summary} idClassName="text-xs italic opacity-85 mt-1" />
                </p>
                <div className="pt-2 border-t border-[#1F2933]/15 space-y-2">
                  <div className="font-fun font-bold text-xs text-[#224E7A]">
                    👀 <Bi inline lang={lang} text={{ en: 'Think While Watching:', id: 'Pikirkan Saat Menonton:' }} />
                  </div>
                  {activeVideo.watchQuestions.map((wq, i) => (
                    <div key={i} className="rounded-xl bg-white p-2.5 border border-[#1F2933]/20 text-xs font-semibold">
                      <span className="font-fun font-bold text-[#EE7B24] mr-1">{i + 1}.</span>
                      <Bi inline lang={lang} text={wq} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB 3: INTERACTIVE CHAPTER PHYSICS LAB                           */}
      {/* ================================================================ */}
      {tab === 'lab' && (
        <ChapterLabRenderer
          chapterId={chapter.id}
          lang={lang}
          onInteract={() => onLabTried(chapter.id)}
        />
      )}

      {/* ================================================================ */}
      {/* TAB 4: BILINGUAL FLIP FLASHCARDS                                 */}
      {/* ================================================================ */}
      {tab === 'vocab' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-editorial font-extrabold">
                🃏 <Bi inline lang={lang} text={{ en: 'Bilingual Science Flashcards (Tap to Flip!)', id: 'Kartu Kosakata Sains EN–ID (Ketuk untuk Balik!)' }} />
              </h2>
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
                  className={`scrapbook-card rounded-2xl p-4 cursor-pointer min-h-[210px] flex flex-col justify-between transition ${
                    flipped ? 'bg-[#E3F1FA]' : 'bg-[#FFFDF7] hover:bg-[#FFF8D6]'
                  }`}
                >
                  {!flipped ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-3xl">{v.emoji}</span>
                        {mastered && <span className="text-xs px-2 py-0.5 rounded-full bg-[#3A7D34] text-white font-fun font-bold">✓ Got it</span>}
                      </div>
                      <div className="my-3 text-center">
                        <div className="font-editorial font-extrabold text-xl text-[#1F2933]">{v.termEn}</div>
                        <div className="text-xs font-mono text-[#64748B] mt-0.5">{v.pronunciation}</div>
                        <div className="font-fun font-bold text-base text-[#D95B24] mt-1.5">{v.termId}</div>
                      </div>
                      <div className="text-center text-[11px] font-fun font-bold text-[#224E7A]">
                        👆 Tap for meaning & example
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
                        className={`mt-2 w-full py-1.5 rounded-xl font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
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

      {/* ================================================================ */}
      {/* TAB 5: 3-IN-1 CHAPTER UNDERSTANDING TESTS!                       */}
      {/* ================================================================ */}
      {tab === 'tests' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => setTestMode('mcq')}
              className={`p-4 rounded-2xl border-2 border-[#1F2933] text-left cursor-pointer transition ${
                testMode === 'mcq' ? 'bg-[#EE7B24] text-white shadow-[4px_4px_0px_#1F2933]' : 'bg-[#FFFDF7] hover:bg-[#FFF0DB]'
              }`}
            >
              <div className="font-fun font-bold text-sm">📝 A. Concept & Inquiry Quiz</div>
              <div className="text-xs opacity-90 mt-0.5">{chapter.quiz.length} Questions • Cambridge & Merdeka</div>
            </button>
            <button
              onClick={() => setTestMode('tf')}
              className={`p-4 rounded-2xl border-2 border-[#1F2933] text-left cursor-pointer transition ${
                testMode === 'tf' ? 'bg-[#224E7A] text-white shadow-[4px_4px_0px_#1F2933]' : 'bg-[#FFFDF7] hover:bg-[#E3F1FA]'
              }`}
            >
              <div className="font-fun font-bold text-sm">⚡ B. Rapid True / False</div>
              <div className="text-xs opacity-90 mt-0.5">{chapter.trueFalse.length} Misconception Checks</div>
            </button>
            <button
              onClick={() => setTestMode('match')}
              className={`p-4 rounded-2xl border-2 border-[#1F2933] text-left cursor-pointer transition ${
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
              onComplete={(score, total) => onQuizComplete(chapter.id, score, total)}
            />
          )}

          {testMode === 'tf' && (
            <TrueFalseQuiz
              key={`tf-${chapter.id}`}
              items={chapter.trueFalse}
              lang={lang}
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

      {/* Bottom Prev/Next Chapter Navigator */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-dashed border-[#1F2933]/20">
        {prevChapter ? (
          <button
            onClick={() => switchChapter(prevChapter.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFDF7] hover:bg-[#FFF5D6] font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> {prevChapter.emoji} {lang === 'id' ? prevChapter.title.id : prevChapter.title.en}
          </button>
        ) : <div />}
        {nextChapter && (
          <button
            onClick={() => switchChapter(nextChapter.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F7CB3D] hover:bg-[#F5B82E] font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer"
          >
            {nextChapter.emoji} {lang === 'id' ? nextChapter.title.id : nextChapter.title.en} <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
