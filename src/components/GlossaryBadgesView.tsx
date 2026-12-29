import React, { useState } from 'react';
import { CHAPTERS, GRADE_META, STRAND_META } from '../data/chapters';
import { ACHIEVEMENT_BADGES } from '../data/assessments';
import {
  EXPLORER_AVATARS,
  getActiveAvatar,
  getLocalDateKey,
  SEQUENCING_CHALLENGES,
  TOTAL_IPA_LAB_QUESTS,
} from '../data/gamification';
import { GradeLevel, IpasStrand, LangMode, UserProgress } from '../types/curriculum';
import { Bi, WashiTape } from './CollageDecor';
import { speakText } from '../utils/speech';
import { Search, Trophy, RotateCcw, Volume2, Printer, Sparkles, Lock, CheckCircle2 } from 'lucide-react';

interface GlossaryBadgesViewProps {
  lang: LangMode;
  progress: UserProgress;
  onSelectAvatar: (avatarId: string) => void;
  onResetProgress: () => void;
}

export const GlossaryBadgesView: React.FC<GlossaryBadgesViewProps> = ({
  lang,
  progress,
  onSelectAvatar,
  onResetProgress,
}) => {
  const [query, setQuery] = useState('');
  const [filterGrade, setFilterGrade] = useState<'all' | GradeLevel>('all');
  const [filterChapter, setFilterChapter] = useState<string>('all');
  const activeAvatar = getActiveAvatar(progress.xp, progress.selectedAvatarId);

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
      case 'lab-quest-star': return progress.completedLabQuests.length >= 6;
      case 'sequence-pro': return progress.sequencingDone.length >= 4;
      case 'match-blitz-ace': return progress.matchBlitzHighScore >= 12;
      case 'daily-streak': return progress.dailyQuestDoneDate === getLocalDateKey() || progress.streakDays >= 2;
      case 'osn-challenger': return (progress.osnAttempts || 0) >= 1 || !!progress.osnBestScore;
      case 'osn-medalist': return !!progress.osnBestScore && progress.osnBestScore.medal !== 'participant';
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

  // Mini Rapor statistics by Grade & Domain
  const getGradeStats = (g: GradeLevel) => {
    const chs = CHAPTERS.filter((c) => c.grade === g);
    const done = chs.filter((c) => {
      const b = progress.chapterQuizBest[c.id];
      return b && b.total > 0 && b.score / b.total >= 0.75;
    }).length;
    return { done, total: chs.length };
  };

  const getDomainStats = (st: IpasStrand) => {
    const chs = CHAPTERS.filter((c) => c.strand === st);
    const scores = chs
      .map((c) => progress.chapterQuizBest[c.id])
      .filter((b): b is { score: number; total: number } => !!b && b.total > 0);
    const avg = scores.length
      ? Math.round((scores.reduce((acc, s) => acc + s.score / s.total, 0) / scores.length) * 100)
      : 0;
    return { attempted: scores.length, total: chs.length, avg };
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* MINI RAPOR BELAJAR IPAS (Printable Report for Teachers & Parents!) */}
      <section className="scrapbook-card rounded-3xl p-6 sm:p-8 bg-[#FFFDF7] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34] font-fun font-bold text-xs">
              📋 <Bi inline lang={lang} text={{ en: 'Student Progress Report (Teacher & Parent View)', id: 'Rapor Mini Kemajuan Belajar IPAS (Guru & Orang Tua)' }} />
            </span>
            <h2 className="text-2xl sm:text-3xl font-editorial font-extrabold mt-2">
              <Bi lang={lang} text={{ en: 'IPAS Mastery Snapshot — Grades 4, 5 & 6', id: 'Ringkasan Penguasaan IPAS — Kelas 4, 5 & 6' }} idClassName="text-base text-[#224E7A] italic mt-0.5" />
            </h2>
          </div>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#224E7A] hover:bg-[#193B5E] text-white font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer print:hidden"
          >
            <Printer className="w-4 h-4" />
            <Bi inline lang={lang} text={{ en: 'Print Report Card', id: 'Cetak Rapor IPAS' }} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {([4, 5, 6] as GradeLevel[]).map((g) => {
            const st = getGradeStats(g);
            const pct = Math.round((st.done / st.total) * 100);
            return (
              <div key={g} className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 space-y-2">
                <div className="flex items-center justify-between font-fun font-bold text-sm">
                  <span>{GRADE_META[g].emoji} {lang === 'id' ? GRADE_META[g].label.id : GRADE_META[g].label.en}</span>
                  <span className="text-[#D95B24]">{st.done}/{st.total} Bab</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#E8DFC8] overflow-hidden border border-[#1F2933]/20">
                  <div className="h-full bg-[#3A7D34]" style={{ width: `${Math.max(5, pct)}%` }} />
                </div>
                <div className="text-[11px] font-semibold opacity-80">{GRADE_META[g].phase.id}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {(['biology', 'matter-earth', 'physics', 'social'] as IpasStrand[]).map((strand) => {
            const d = getDomainStats(strand);
            return (
              <div key={strand} className="rounded-xl border border-[#1F2933]/30 bg-[#FFF8D6]/50 p-3">
                <div className="font-fun font-bold text-xs">
                  {STRAND_META[strand].emoji} {lang === 'id' ? STRAND_META[strand].label.id : STRAND_META[strand].label.en}
                </div>
                <div className="font-fun font-bold text-xl text-[#224E7A] mt-1">
                  {d.attempted > 0 ? `${d.avg}%` : '—'}
                </div>
                <div className="text-[11px] font-semibold opacity-75">
                  {d.attempted}/{d.total} {lang === 'id' ? 'bab diuji' : 'chapters tested'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Gamification & Lab Quest Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-dashed border-[#1F2933]/20 text-center">
          <div className="rounded-xl bg-[#FFF0DB] border border-[#EE7B24]/50 p-2.5">
            <div className="font-fun font-bold text-lg text-[#B84710]">🔥 {progress.streakDays}</div>
            <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Hari Streak' : 'Day Streak'}</div>
          </div>
          <div className="rounded-xl bg-[#E5F6DF] border border-[#3A7D34]/50 p-2.5">
            <div className="font-fun font-bold text-lg text-[#1D5A20]">🎯 {progress.completedLabQuests.length}/{TOTAL_IPA_LAB_QUESTS}</div>
            <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Misi Lab IPA' : 'IPA Lab Quests'}</div>
          </div>
          <div className="rounded-xl bg-[#EDE9FE] border border-[#7C3AED]/50 p-2.5">
            <div className="font-fun font-bold text-lg text-[#5B21B6]">🔢 {progress.sequencingDone.length}/{SEQUENCING_CHALLENGES.length}</div>
            <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Urutkan Proses' : 'Sequences'}</div>
          </div>
          <div className="rounded-xl bg-[#CCFBF1] border border-[#0D9488]/50 p-2.5">
            <div className="font-fun font-bold text-lg text-[#0F766E]">🧩 {progress.matchBlitzHighScore}</div>
            <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Rekor Match Blitz' : 'Match Blitz Best'}</div>
          </div>
        </div>
      </section>

      {/* EXPLORER AVATAR & TITLE WARDROBE (Unlock with XP!) */}
      <section className="scrapbook-card rounded-3xl p-6 sm:p-8 bg-[#FFFDF7] space-y-4 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24] font-fun font-bold text-xs">
              <Sparkles className="w-3.5 h-3.5" />{' '}
              <Bi inline lang={lang} text={{ en: 'Explorer Avatar & Title Studio', id: 'Kustomisasi Avatar & Gelar Penjelajah' }} />
            </span>
            <h2 className="text-2xl font-editorial font-extrabold mt-2">
              {activeAvatar.emoji} {lang === 'id' ? activeAvatar.title.id : activeAvatar.title.en}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#475569]">
              <Bi inline lang={lang} text={activeAvatar.tagline} />
            </p>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-[#F7CB3D] border-2 border-[#1F2933] font-fun font-bold text-sm shadow-[3px_3px_0px_#1F2933]">
            ✨ {EXPLORER_AVATARS.filter((a) => progress.xp >= a.minXp).length} / {EXPLORER_AVATARS.length}{' '}
            {lang === 'id' ? 'Terbuka' : 'Unlocked'}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {EXPLORER_AVATARS.map((av) => {
            const unlocked = progress.xp >= av.minXp;
            const equipped = activeAvatar.id === av.id;
            return (
              <button
                key={av.id}
                type="button"
                disabled={!unlocked}
                onClick={() => onSelectAvatar(av.id)}
                className={`rounded-2xl border-2 p-3.5 text-left transition flex flex-col justify-between gap-2 ${
                  equipped
                    ? 'bg-[#FFF8D6] border-[#EE7B24] ring-2 ring-[#EE7B24] shadow-[3px_3px_0px_#1F2933] cursor-pointer'
                    : unlocked
                      ? `${av.bg} border-[#1F2933] hover:-translate-y-0.5 cursor-pointer`
                      : 'bg-[#F1F5F9] border-dashed border-[#94A3B8] opacity-65 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-3xl ${unlocked ? '' : 'grayscale'}`}>{av.emoji}</span>
                  {equipped ? (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-fun font-bold px-2 py-0.5 rounded-full bg-[#3A7D34] text-white">
                      <CheckCircle2 className="w-3 h-3" /> Active
                    </span>
                  ) : unlocked ? (
                    <span className="text-[10px] font-fun font-bold px-2 py-0.5 rounded-full bg-white border border-[#1F2933]/30">
                      {lang === 'id' ? 'Pakai' : 'Equip'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-fun font-bold px-2 py-0.5 rounded-full bg-[#E2E8F0] text-[#475569]">
                      <Lock className="w-2.5 h-2.5" /> {av.minXp} XP
                    </span>
                  )}
                </div>
                <div>
                  <div className="font-fun font-bold text-xs sm:text-sm text-[#1F2933]">
                    {lang === 'id' ? av.title.id : av.title.en}
                  </div>
                  <div className="text-[10px] font-semibold text-[#475569] mt-0.5 leading-snug">
                    {lang === 'id' ? av.tagline.id : av.tagline.en}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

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
              className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 border border-white/40 cursor-pointer print:hidden"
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

      {/* SEARCHABLE AUDIO BILINGUAL DICTIONARY */}
      <section className="scrapbook-card rounded-3xl p-6 sm:p-8 bg-[#FFFDF7] space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFF0DB] text-[#B84710] border border-[#EE7B24] font-fun font-bold text-xs">
              📖 {allVocab.length} Essential IPAS Terms • Audio Pronunciation EN ↔ ID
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
              className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-xl border-2 border-[#1F2933] bg-[#FAF5E8] font-semibold text-sm"
            />
          </div>
        </div>

        {/* Grade Filter */}
        <div className="flex flex-wrap gap-2">
          {(['all', 4, 5, 6] as const).map((g) => (
            <button
              key={String(g)}
              onClick={() => { setFilterGrade(g); setFilterChapter('all'); }}
              className={`px-3.5 py-2 min-h-[38px] rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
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
            className={`px-3 py-1.5 min-h-[36px] rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
              filterChapter === 'all' ? 'bg-[#EE7B24] text-white' : 'bg-white'
            }`}
          >
            All Chapters
          </button>
          {CHAPTERS.filter((c) => filterGrade === 'all' || c.grade === filterGrade).map((ch) => (
            <button
              key={ch.id}
              onClick={() => setFilterChapter(ch.id)}
              className={`px-3 py-1.5 min-h-[36px] rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                filterChapter === ch.id ? 'bg-[#EE7B24] text-white' : 'bg-white hover:bg-[#FFF5D6]'
              }`}
            >
              {ch.emoji} Ch {ch.number}
            </button>
          ))}
        </div>

        {/* Terms Grid with Audio Buttons */}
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
                <span className="text-[10px] font-fun font-bold px-2 py-0.5 rounded-full bg-white border border-[#1F2933]/30 shrink-0">
                  Kls {v.chapterGrade} • Ch {v.chapterNum}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakText(v.termEn, 'en-US')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E3F1FA] hover:bg-[#CBE2EE] border border-[#224E7A] text-[11px] font-fun font-bold text-[#1D476E] cursor-pointer"
                >
                  <Volume2 className="w-3 h-3" /> EN Audio
                </button>
                <button
                  type="button"
                  onClick={() => speakText(v.termId, 'id-ID')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF0DB] hover:bg-[#FDE2B8] border border-[#EE7B24] text-[11px] font-fun font-bold text-[#B84710] cursor-pointer"
                >
                  <Volume2 className="w-3 h-3" /> ID Audio
                </button>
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
