import React, { useState } from 'react';
import { CHAPTERS, GRADE_META } from '../data/chapters';
import { ACHIEVEMENT_BADGES } from '../data/assessments';
import { GradeLevel, LangMode, UserProgress } from '../types/curriculum';
import { Bi, WashiTape } from './CollageDecor';
import { Search, Trophy, RotateCcw } from 'lucide-react';

interface GlossaryBadgesViewProps {
  lang: LangMode;
  progress: UserProgress;
  onResetProgress: () => void;
}

export const GlossaryBadgesView: React.FC<GlossaryBadgesViewProps> = ({
  lang,
  progress,
  onResetProgress,
}) => {
  const [query, setQuery] = useState('');
  const [filterGrade, setFilterGrade] = useState<'all' | GradeLevel>('all');
  const [filterChapter, setFilterChapter] = useState<string>('all');

  const isBadgeUnlocked = (id: string): boolean => {
    const passed = (chId: string) => {
      const b = progress.chapterQuizBest[chId];
      return !!b && b.total > 0 && b.score / b.total >= 0.75;
    };
    const gradeAllPassed = (g: GradeLevel) =>
      CHAPTERS.filter((c) => c.grade === g).every((c) => passed(c.id));
    const physicsPassedCount = CHAPTERS.filter((c) => c.strand === 'physics' && passed(c.id)).length;

    switch (id) {
      case 'first-spark': return progress.xp >= 50;
      case 'cinema-buff': return progress.watchedVideos.length >= 4;
      case 'lab-explorer': return progress.labsTried.length >= 4;
      case 'lab-master': return progress.labsTried.length >= 9;
      case 'bio-hero': return passed('plants-photosynthesis') || passed('ecosystems-earth') || passed('human-body-systems');
      case 'matter-wizard': return passed('states-of-matter') || passed('energy-heat-space');
      case 'physics-pro': return physicsPassedCount >= 3;
      case 'nusantara-hero': return passed('culture-economy') || passed('indonesia-history-world');
      case 'grade4-champ': return gradeAllPassed(4);
      case 'grade5-champ': return gradeAllPassed(5);
      case 'grade6-champ': return gradeAllPassed(6);
      case 'fair-test-pro': return !!progress.fairTestBest && progress.fairTestBest.score >= 8;
      case 'myth-crusher': return progress.mythsSolved.length >= 8;
      case 'lightning-star': return progress.lightningHighScore >= 8;
      case 'vocab-master': return progress.masteredVocab.length >= 12;
      case 'grand-ipas': return !!progress.megaExamBest && progress.megaExamBest.score / progress.megaExamBest.total >= 0.8;
      default: return false;
    }
  };

  const unlockedCount = ACHIEVEMENT_BADGES.filter((b) => isBadgeUnlocked(b.id)).length;

  const allVocab = CHAPTERS.flatMap((ch) =>
    ch.vocab.map((v) => ({
      ...v,
      chapterId: ch.id,
      chapterNum: ch.number,
      chapterGrade: ch.grade,
      chapterEmoji: ch.emoji,
    }))
  );

  const filteredVocab = allVocab.filter((v) => {
    const matchGrade = filterGrade === 'all' || v.chapterGrade === filterGrade;
    const matchChapter = filterChapter === 'all' || v.chapterId === filterChapter;
    const q = query.trim().toLowerCase();
    const matchText =
      !q ||
      v.termEn.toLowerCase().includes(q) ||
      v.termId.toLowerCase().includes(q) ||
      v.definition.en.toLowerCase().includes(q) ||
      v.definition.id.toLowerCase().includes(q);
    return matchGrade && matchChapter && matchText;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* TROPHY & STICKER COLLECTOR BOARD */}
      <section className="relative rounded-3xl border-[3px] border-[#1F2933] crumpled-blue paper-grain p-6 sm:p-8 text-white shadow-[6px_7px_0px_#1F2933]">
        <WashiTape color="yellow" className="absolute -top-3 left-10 -rotate-2" />
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7CB3D] text-[#1F2933] font-fun font-bold text-xs border border-[#1F2933]">
              <Trophy className="w-3.5 h-3.5" /> IPAS Explorer Trophy Board
            </span>
            <h1 className="text-3xl font-editorial font-extrabold mt-2">
              <Bi lang={lang} text={{ en: 'Your IPAS Badges & Progress (Grades 4–6)', id: 'Lencana Prestasi IPAS Kelas 4, 5 & 6' }} idClassName="text-base text-[#CBE2EE] italic mt-0.5" />
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-[#FFFDF7] text-[#1F2933] rounded-2xl border-2 border-[#1F2933] px-4 py-2.5 text-center">
              <div className="font-fun font-bold text-xl text-[#D95B24]">{progress.xp} XP</div>
              <div className="text-[11px] font-bold">{unlockedCount}/{ACHIEVEMENT_BADGES.length} Badges</div>
            </div>
            <button
              onClick={onResetProgress}
              title="Reset saved progress"
              className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/40 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const unlocked = isBadgeUnlocked(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border-2 p-4 transition ${
                  unlocked
                    ? 'bg-[#FFFDF7] text-[#1F2933] border-[#1F2933] shadow-[4px_4px_0px_rgba(0,0,0,0.35)]'
                    : 'bg-[#163657]/80 text-white/60 border-white/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-3xl ${unlocked ? '' : 'grayscale opacity-50'}`}>{badge.emoji}</span>
                  <span className={`text-[10px] font-fun font-bold px-2 py-0.5 rounded-full ${
                    unlocked ? 'bg-[#E5F6DF] text-[#1D5A20]' : 'bg-white/15 text-white/75'
                  }`}>
                    {unlocked ? 'UNLOCKED ✓' : 'LOCKED'}
                  </span>
                </div>
                <div className="font-fun font-bold text-sm mt-2">
                  <Bi lang={lang} text={badge.title} idClassName="text-xs italic opacity-80" />
                </div>
                <p className="text-[11px] font-semibold opacity-80 mt-1">
                  {lang === 'id' ? badge.desc.id : badge.desc.en}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SEARCHABLE BILINGUAL DICTIONARY */}
      <section className="scrapbook-card rounded-3xl p-6 sm:p-8 bg-[#FFFDF7] space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24] font-fun font-bold text-xs">
              📖 {allVocab.length} Essential IPAS Terms • English ↔ Bahasa Indonesia
            </span>
            <h2 className="text-2xl sm:text-3xl font-editorial font-extrabold mt-2">
              <Bi lang={lang} text={{ en: 'Bilingual Upper Primary IPAS Dictionary', id: 'Kamus IPAS SD Kelas 4, 5 & 6 (EN–ID)' }} idClassName="text-base text-[#224E7A] italic mt-0.5" />
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari istilah IPAS (EN / ID)...' : 'Search IPAS term (EN / ID)...'}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-[#1F2933] bg-[#FAF5E8] font-semibold text-sm"
            />
          </div>
        </div>

        {/* Grade Filter */}
        <div className="flex flex-wrap gap-2">
          {(['all', 4, 5, 6] as const).map((g) => (
            <button
              key={String(g)}
              onClick={() => { setFilterGrade(g); setFilterChapter('all'); }}
              className={`px-3.5 py-1.5 rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                filterGrade === g ? 'bg-[#224E7A] text-white' : 'bg-[#FAF5E8]'
              }`}
            >
              {g === 'all' ? `All Grades (${allVocab.length})` : `${GRADE_META[g].emoji} ${lang === 'id' ? GRADE_META[g].label.id : GRADE_META[g].label.en}`}
            </button>
          ))}
        </div>

        {/* Chapter Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setFilterChapter('all')}
            className={`px-3 py-1 rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
              filterChapter === 'all' ? 'bg-[#EE7B24] text-white' : 'bg-white'
            }`}
          >
            All Chapters
          </button>
          {CHAPTERS.filter((c) => filterGrade === 'all' || c.grade === filterGrade).map((ch) => (
            <button
              key={ch.id}
              onClick={() => setFilterChapter(ch.id)}
              className={`px-3 py-1 rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                filterChapter === ch.id ? 'bg-[#EE7B24] text-white' : 'bg-white hover:bg-[#FFF5D6]'
              }`}
            >
              {ch.emoji} Ch {ch.number}
            </button>
          ))}
        </div>

        {/* Terms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVocab.map((v) => (
            <div key={`${v.chapterId}-${v.termEn}`} className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-editorial font-extrabold text-lg text-[#1F2933]">
                    {v.emoji} {v.termEn}
                  </div>
                  <div className="font-fun font-bold text-sm text-[#D95B24]">{v.termId}</div>
                </div>
                <span className="text-[11px] font-fun font-bold px-2 py-0.5 rounded-full bg-white border border-[#1F2933]/30 shrink-0">
                  Kls {v.chapterGrade} • Ch {v.chapterNum}
                </span>
              </div>
              <p className="text-xs font-semibold text-[#334155]">
                <Bi lang={lang} text={v.definition} idClassName="text-[11px] italic opacity-80 mt-0.5" />
              </p>
              <div className="text-[11px] bg-white rounded-lg p-2 border border-[#1F2933]/15">
                <strong>💡 Example:</strong> <Bi inline lang={lang} text={v.example} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
