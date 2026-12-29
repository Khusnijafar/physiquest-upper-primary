import React, { useState } from 'react';
import { CHAPTERS, GRADE_META, STRAND_META } from '../data/chapters';
import { GradeLevel, IpasStrand, LangMode, UserProgress } from '../types/curriculum';
import {
  Bi,
  HandDrawnSun,
  MountainHorizonBackdrop,
  SwirlingWaveCorner,
  TornDivider,
  WashiTape,
} from './CollageDecor';
import { Play, FlaskConical, Trophy, Sparkles, CheckCircle2, Star, ArrowRight, Video } from 'lucide-react';
import { NavTab } from './Header';
import { DailyQuestWidget } from './InteractiveChallengeModes';
import { TOTAL_IPA_LAB_QUESTS } from '../data/gamification';

interface HomeViewProps {
  lang: LangMode;
  progress: UserProgress;
  onSelectChapter: (chapterId: string) => void;
  onNavigate: (tab: NavTab) => void;
  onLaunchOsn?: () => void;
  onCompleteDailyQuest: (score: number) => void;
  onInstantXp: (amount: number) => void;
}

const ENQUIRY_STEPS = [
  { num: '1', emoji: '👀', color: '#EE7B24', title: { en: 'Observe & Ask', id: 'Amati & Bertanya' }, desc: { en: 'Notice nature, science & society around you.', id: 'Amati alam, sains & masyarakat sekitarmu.' } },
  { num: '2', emoji: '💭', color: '#E5A910', title: { en: 'Predict', id: 'Prediksi' }, desc: { en: 'Use IPAS clues to forecast what happens next.', id: 'Gunakan konsep IPAS untuk memprediksi hasil.' } },
  { num: '3', emoji: '⚖️', color: '#3A7D34', title: { en: 'Fair Test', id: 'Uji Adil' }, desc: { en: 'Change ONLY ONE variable; keep all else equal!', id: 'Ubah SATU variabel saja; jaga lainnya sama!' } },
  { num: '4', emoji: '📏', color: '#224E7A', title: { en: 'Measure & Map', id: 'Ukur & Petakan' }, desc: { en: 'Collect careful data, tables & global maps.', id: 'Catat data teliti, tabel & peta wilayah.' } },
  { num: '5', emoji: '💡', color: '#9333EA', title: { en: 'Conclude & Act', id: 'Simpulkan & Aksi' }, desc: { en: 'Explain WHY and care for Earth & community!', id: 'Jelaskan MENGAPA & jaga Bumi serta sesama!' } },
];

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  progress,
  onSelectChapter,
  onNavigate,
  onLaunchOsn,
  onCompleteDailyQuest,
  onInstantXp,
}) => {
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeLevel>('all');
  const [strandFilter, setStrandFilter] = useState<'all' | IpasStrand>('all');

  const totalQuizzesPassed = Object.values(progress.chapterQuizBest).filter(
    (r) => r.total > 0 && r.score / r.total >= 0.75
  ).length;

  const filteredChapters = CHAPTERS.filter((ch) => {
    const matchGrade = gradeFilter === 'all' || ch.grade === gradeFilter;
    const matchStrand = strandFilter === 'all' || ch.strand === strandFilter;
    return matchGrade && matchStrand;
  });

  return (
    <div className="space-y-0">
      {/* ================================================================ */}
      {/* PANEL 1: SUN, MOUNTAINS & GREEN HILLS COLLAGE HERO (Above-Fold!) */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EDE6D3] via-[#F7EFE0] to-[#F3E4C6] pt-4 pb-16 sm:pt-6 sm:pb-22">
        <div className="pointer-events-none absolute top-0 inset-x-0 h-24 bg-[radial-gradient(ellipse_at_top,_rgba(158,200,219,0.45),_transparent_70%)]" />
        <MountainHorizonBackdrop />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-center mb-2.5 sm:mb-3">
            <div className="relative flex items-center gap-2.5">
              <HandDrawnSun className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-md" />
              <div className="hidden sm:block px-4 py-1.5 rounded-full bg-[#FFFDF7] border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] font-fun font-bold text-xs text-[#1F2933]">
                🇮🇩 Kurikulum Merdeka IPAS (Kelas 4, 5 & 6) × 🇬🇧 Cambridge Primary Science & Global Perspectives
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Torn-Paper Collage Note */}
            <div className="lg:col-span-6 relative">
              <WashiTape color="orange" className="absolute -top-3 left-10 -rotate-4 z-20" />
              <WashiTape color="blue" className="absolute -top-2 right-12 rotate-6 z-20" />

              <div className="torn-note paper-grain px-5 py-6 sm:px-8 sm:py-7 border border-[#D8CBB0]">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9EC8DB]/45 border border-[#224E7A]/40 font-fun font-bold text-xs text-[#1D3E63] mb-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#EE7B24]" />
                  <Bi inline lang={lang} text={{ en: 'Bilingual IPAS • Grades 4, 5 & 6', id: 'IPAS SD Kelas 4, 5 & 6 Bilingual' }} />
                </div>

                <h1 className="text-2xl sm:text-4xl font-editorial font-extrabold leading-tight text-[#1F2933]">
                  <Bi
                    lang={lang}
                    text={{
                      en: 'Explore Science, Nature & Indonesia the Fun Way!',
                      id: 'Jelajahi IPA, Alam & Budaya Indonesia dengan Seru!',
                    }}
                    idClassName="text-lg sm:text-xl font-bold text-[#D95B24] italic mt-1.5 leading-snug"
                  />
                </h1>

                <p className="mt-3 text-sm font-semibold text-[#334155] leading-relaxed">
                  <Bi
                    lang={lang}
                    text={{
                      en: 'Biology, Matter, Physics, Space, Culture, Geography & History — with 36 Bilingual YouTube lessons, 25 3D Cutaways, 12 Labs & 430+ Tests + OSN CBT!',
                      id: 'Biologi, Wujud Zat, Fisika, Tata Surya, Budaya, Geografi & Sejarah — lengkap 36 Video YouTube, 25 Ilustrasi 3D Cutaway, 12 Lab & 430+ Soal + CBT OSN!',
                    }}
                    idClassName="text-xs sm:text-sm text-[#475569] italic mt-1"
                  />
                </p>

                {/* Quick Grade Jump Buttons */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {([4, 5, 6] as GradeLevel[]).map((g) => (
                    <button
                      key={g}
                      onClick={() => {
                        setGradeFilter(g);
                        setStrandFilter('all');
                        document.getElementById('chapter-explorer')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`px-3.5 py-2 min-h-[40px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] shadow-[2px_3px_0px_#1F2933] hover:-translate-y-0.5 transition cursor-pointer ${GRADE_META[g].bg}`}
                    >
                      {GRADE_META[g].emoji} {lang === 'id' ? GRADE_META[g].label.id : GRADE_META[g].label.en}
                    </button>
                  ))}
                </div>

                {/* Primary CTA Buttons */}
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    onClick={() => onSelectChapter(CHAPTERS[0].id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-[#EE7B24] hover:bg-[#D95B24] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] hover:-translate-y-0.5 transition cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <Bi inline lang={lang} text={{ en: 'Start Learning', id: 'Mulai Belajar' }} />
                  </button>
                  <button
                    onClick={() => onNavigate('tests')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-[#F7CB3D] hover:bg-[#F5B82E] text-[#1F2933] font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] hover:-translate-y-0.5 transition cursor-pointer"
                  >
                    <Trophy className="w-4 h-4" />
                    <Bi inline lang={lang} text={{ en: 'Test Arena', id: 'Arena Tes' }} />
                  </button>
                  <button
                    onClick={() => onNavigate('labs')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-[#3A7D34] hover:bg-[#2B6229] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] hover:-translate-y-0.5 transition cursor-pointer"
                  >
                    <FlaskConical className="w-4 h-4" />
                    <Bi inline lang={lang} text={{ en: '12 Labs', id: '12 Lab' }} />
                  </button>
                  <button
                    onClick={() => (onLaunchOsn ? onLaunchOsn() : onNavigate('tests'))}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-[#224E7A] hover:bg-[#163656] text-[#FEF08A] font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] hover:-translate-y-0.5 transition cursor-pointer"
                  >
                    🏅 <Bi inline lang={lang} text={{ en: 'OSN & IMSO CBT', id: 'CBT OSN & IMSO' }} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Framed IPAS Hero Collage Illustration (WebP!) */}
            <div className="lg:col-span-6 relative">
              <WashiTape color="yellow" className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-2 z-20 w-32" />
              <div className="relative rounded-3xl overflow-hidden sticker-frame rotate-1 hover:rotate-0 transition duration-300 bg-[#FFFDF7]">
                <img
                  src="/images/hero-ipas.webp"
                  alt="Upper Primary kids exploring leaves, Indonesian archipelago globe, circuits, magnets and rainbows in a colorful paper-cut collage"
                  className="w-full h-auto object-cover block"
                />
                <div className="bg-[#FFFDF7] border-t-2 border-[#1F2933] px-4 py-2.5 grid grid-cols-4 gap-2 text-center">
                  <div>
                    <div className="font-fun font-bold text-base sm:text-lg text-[#D95B24]">12</div>
                    <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Bab IPAS' : 'Chapters'}</div>
                  </div>
                  <div>
                    <div className="font-fun font-bold text-base sm:text-lg text-[#224E7A]">36</div>
                    <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Video ID+EN' : 'YT (ID+EN)'}</div>
                  </div>
                  <div>
                    <div className="font-fun font-bold text-base sm:text-lg text-[#3A7D34]">12</div>
                    <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Lab Seru' : 'Live Labs'}</div>
                  </div>
                  <div>
                    <div className="font-fun font-bold text-base sm:text-lg text-[#B87D00]">400+</div>
                    <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Soal & Misi' : 'Tests & Quests'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TornDivider topColor="#347032" bottomColor="#3B7C36" />

      {/* ================================================================ */}
      {/* PANEL 2: LUSH GREEN SCRAPBOOK — CAMBRIDGE ENQUIRY CYCLE          */}
      {/* ================================================================ */}
      <section className="relative crumpled-green paper-grain py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="relative bg-[#FFFDF7] rounded-3xl border-[3px] border-[#1F2933] shadow-[7px_8px_0px_rgba(0,0,0,0.28)] p-6 sm:p-8">
            <WashiTape color="cream" className="absolute -top-3.5 left-8 -rotate-6 w-28" />
            <WashiTape color="orange" className="absolute -top-3 right-10 rotate-3 w-24" />

            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#E5F6DF] text-[#225824] border border-[#3A7D34] font-fun font-bold text-xs">
                  🔬 Cambridge Scientific & Social Enquiry × Profil Pelajar Pancasila
                </span>
                <h2 className="text-2xl sm:text-3xl font-editorial font-extrabold mt-2 text-[#1F2933]">
                  <Bi lang={lang} text={{ en: 'Think Like an Upper Primary IPAS Explorer!', id: 'Berpikir Seperti Penjelajah IPAS Cilik!' }} idClassName="text-base sm:text-lg text-[#3A7D34] italic font-bold mt-0.5" />
                </h2>
              </div>
              <button
                onClick={() => onNavigate('tests')}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl bg-[#E5F6DF] hover:bg-[#D2F0C9] text-[#1D5A20] font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
              >
                📋 <Bi inline lang={lang} text={{ en: 'Try 12 Enquiry Detective Cases', id: 'Coba 12 Kasus Detektif Ilmiah' }} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {ENQUIRY_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] p-4 relative hover:-translate-y-1 transition shadow-[3px_4px_0px_rgba(31,41,51,0.14)]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="w-7 h-7 rounded-full text-white font-fun font-bold text-sm flex items-center justify-center border-2 border-[#1F2933]"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.num}
                    </span>
                    <span className="text-2xl">{step.emoji}</span>
                  </div>
                  <h3 className="font-fun font-bold text-base text-[#1F2933]">
                    <Bi lang={lang} text={step.title} idClassName="text-xs text-[#D95B24] italic" />
                  </h3>
                  <p className="text-xs font-semibold text-[#475569] mt-1.5 leading-relaxed">
                    <Bi lang={lang} text={step.desc} idClassName="text-[11px] opacity-80 italic mt-0.5" />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TornDivider topColor="#3B7C36" bottomColor="#FAF5E8" />

      {/* ================================================================ */}
      {/* DAILY IPAS QUEST + CHAPTER EXPLORER (GRADES 4, 5, 6 & STRAND)    */}
      {/* ================================================================ */}
      <section id="chapter-explorer" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        <DailyQuestWidget
          lang={lang}
          streakDays={progress.streakDays}
          dailyQuestDoneDate={progress.dailyQuestDoneDate}
          onCompleteDaily={onCompleteDailyQuest}
          onInstantXp={onInstantXp}
        />

        <div>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFF0DB] text-[#B84710] border-2 border-[#EE7B24] font-fun font-bold text-xs">
              📚 <Bi inline lang={lang} text={{ en: '12 Complete Bilingual IPAS Chapters • Grades 4, 5 & 6', id: '12 Bab Lengkap IPAS Bilingual • Kelas 4, 5 & 6 SD' }} />
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-extrabold mt-2 text-[#1F2933]">
              <Bi lang={lang} text={{ en: 'Pick Your Grade & Start Exploring!', id: 'Pilih Kelasmu & Mulai Menjelajah!' }} idClassName="text-lg sm:text-xl text-[#224E7A] italic mt-1" />
            </h2>
          </div>

          <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#FFFDF7] border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933]">
            <div className="text-2xl">🎯</div>
            <div className="text-xs sm:text-sm font-fun font-bold">
              <div>{progress.xp} XP • {totalQuizzesPassed}/12 {lang === 'id' ? 'Bab' : 'Ch.'} • {progress.completedLabQuests.length}/{TOTAL_IPA_LAB_QUESTS} {lang === 'id' ? 'Misi Lab' : 'Lab Quests'}</div>
              <div className="w-44 h-2 rounded-full bg-[#EAE2CE] mt-1 overflow-hidden border border-[#1F2933]/30">
                <div
                  className="h-full bg-[#3A7D34] transition-all"
                  style={{ width: `${Math.max(6, (totalQuizzesPassed / 12) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* GRADE & STRAND FILTERS (>= 40px comfortable tap targets!) */}
        <div className="scrapbook-card rounded-3xl p-4 sm:p-5 bg-[#FFFDF7] mb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-fun font-bold uppercase text-[#475569] mr-1">
              🎒 {lang === 'id' ? 'Pilih Kelas:' : 'Grade Level:'}
            </span>
            {(['all', 4, 5, 6] as const).map((g) => (
              <button
                key={String(g)}
                onClick={() => setGradeFilter(g)}
                className={`px-4 py-2 min-h-[42px] rounded-2xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer transition ${
                  gradeFilter === g
                    ? 'bg-[#EE7B24] text-white shadow-[3px_3px_0px_#1F2933]'
                    : 'bg-[#FAF5E8] hover:bg-[#FFF5D6]'
                }`}
              >
                {g === 'all'
                  ? lang === 'id' ? '🌟 Semua Kelas (12 Bab)' : '🌟 All Grades (12 Chapters)'
                  : `${GRADE_META[g].emoji} ${lang === 'id' ? GRADE_META[g].label.id : GRADE_META[g].label.en} (4 Bab)`}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-dashed border-[#1F2933]/20">
            <span className="text-xs font-fun font-bold uppercase text-[#475569] mr-1">
              🧭 {lang === 'id' ? 'Bidang IPAS:' : 'IPAS Domain:'}
            </span>
            <button
              onClick={() => setStrandFilter('all')}
              className={`px-3.5 py-2 min-h-[38px] rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                strandFilter === 'all' ? 'bg-[#224E7A] text-white' : 'bg-white hover:bg-[#E3F1FA]'
              }`}
            >
              {lang === 'id' ? 'Semua Bidang' : 'All Domains'}
            </button>
            {(['biology', 'matter-earth', 'physics', 'social'] as IpasStrand[]).map((st) => (
              <button
                key={st}
                onClick={() => setStrandFilter(st)}
                className={`px-3.5 py-2 min-h-[38px] rounded-full font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer transition ${
                  strandFilter === st ? 'bg-[#224E7A] text-white' : 'bg-white hover:bg-[#FFF8D6]'
                }`}
              >
                {STRAND_META[st].emoji} {lang === 'id' ? STRAND_META[st].label.id : STRAND_META[st].label.en}
              </button>
            ))}
          </div>
        </div>

        {/* Chapters Grid */}
        {filteredChapters.length === 0 ? (
          <div className="scrapbook-card rounded-3xl p-10 text-center bg-[#FFFDF7]">
            <div className="text-4xl mb-2">🔍</div>
            <p className="font-fun font-bold text-base">
              <Bi inline lang={lang} text={{ en: 'No chapters match both filters — try selecting "All Domains"!', id: 'Belum ada bab pada kombinasi filter ini — coba pilih "Semua Bidang"!' }} />
            </p>
            <button
              onClick={() => { setGradeFilter('all'); setStrandFilter('all'); }}
              className="mt-3 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#EE7B24] text-white font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredChapters.map((ch, idx) => {
              const best = progress.chapterQuizBest[ch.id];
              const pct = best ? Math.round((best.score / best.total) * 100) : 0;
              const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
              const tapeColors = ['orange', 'yellow', 'blue', 'green', 'cream', 'orange'] as const;
              const strand = STRAND_META[ch.strand];
              const grade = GRADE_META[ch.grade];

              return (
                <article
                  key={ch.id}
                  onClick={() => onSelectChapter(ch.id)}
                  className="relative scrapbook-card scrapbook-card-hover rounded-3xl overflow-hidden cursor-pointer flex flex-col group"
                >
                  <WashiTape
                    color={tapeColors[idx % tapeColors.length]}
                    className={`absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 ${idx % 2 === 0 ? '-rotate-2' : 'rotate-2'}`}
                  />

                  <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[#1F2933] bg-[#F3EAD6]">
                    <img
                      src={ch.image}
                      alt={ch.title.en}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-[#FFFDF7]/95 border-2 border-[#1F2933] font-fun font-bold text-xs shadow-sm">
                        {ch.emoji} {lang === 'id' ? `Bab ${ch.number}` : `Ch. ${ch.number}`}
                      </span>
                      <span className={`px-2.5 py-1 rounded-full border-2 border-[#1F2933] font-fun font-bold text-[11px] shadow-sm ${grade.bg}`}>
                        {lang === 'id' ? `Kelas ${ch.grade}` : `Grade ${ch.grade}`}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#1F2933]/85 text-[#F7CB3D] font-fun font-bold text-xs flex items-center gap-1">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${s <= stars ? 'fill-[#F7CB3D] text-[#F7CB3D]' : 'text-white/30'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-fun font-bold border ${strand.pillClass}`}>
                          {strand.emoji} {lang === 'id' ? strand.label.id : strand.label.en}
                        </span>
                      </div>
                      <h3 className="text-xl font-editorial font-extrabold text-[#1F2933] group-hover:text-[#D95B24] transition">
                        <Bi lang={lang} text={ch.title} idClassName="text-sm font-bold text-[#224E7A] italic mt-0.5" />
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#475569] mt-2 leading-relaxed">
                        <Bi lang={lang} text={ch.subtitle} idClassName="text-xs opacity-80 italic mt-1" />
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1.5 text-[11px] font-fun font-bold">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FEE2E2] text-[#991B1B]">
                          <Video className="w-3 h-3" /> {ch.videos.length} YT (ID+EN)
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#E5F6DF] text-[#1D5A20]">
                          <FlaskConical className="w-3 h-3" /> 1 Live Lab
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FFF3CC] text-[#8E5300]">
                          <CheckCircle2 className="w-3 h-3" /> {ch.quiz.length + ch.trueFalse.length + ch.matchPairs.length} Tests
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#EDE9FE] text-[#5B21B6]">
                          📘 {ch.concepts.length} {lang === 'id' ? 'Topik' : 'Lessons'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#1F2933]/15">
                        <span className="text-xs font-fun font-bold text-[#475569]">
                          {best
                            ? `${lang === 'id' ? 'Nilai Terbaik' : 'Best Quiz'}: ${best.score}/${best.total} (${pct}%)`
                            : lang === 'id' ? 'Siap dipelajari!' : 'Ready to explore!'}
                        </span>
                        <span className="inline-flex items-center gap-1 font-fun font-bold text-sm text-[#D95B24] group-hover:translate-x-1 transition">
                          {lang === 'id' ? 'Buka Bab' : 'Open'} <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
        </div>
      </section>

      <TornDivider topColor="#FAF5E8" bottomColor="#F8CE46" />

      {/* ================================================================ */}
      {/* PANEL 3: CRUMPLED SUNNY YELLOW + SWIRLING BLUE WAVE TEST ARENA!  */}
      {/* ================================================================ */}
      <section className="relative crumpled-yellow paper-grain py-14 sm:py-20 overflow-hidden">
        <SwirlingWaveCorner className="pointer-events-none absolute left-0 bottom-0 h-full w-32 sm:w-52 opacity-90" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-[#FFFDF7]/95 rounded-3xl border-[3px] border-[#1F2933] shadow-[8px_9px_0px_#224E7A] p-6 sm:p-10 md:ml-14 relative">
            <WashiTape color="blue" className="absolute -top-3.5 right-12 rotate-3 w-28" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#224E7A] text-white font-fun font-bold text-xs">
                  🏆 <Bi inline lang={lang} text={{ en: '265+ Interactive IPAS Understanding Tests!', id: '265+ Soal Uji Pemahaman IPAS Kelas 4, 5 & 6!' }} />
                </span>
                <h2 className="text-3xl sm:text-4xl font-editorial font-extrabold mt-3 text-[#1F2933]">
                  <Bi lang={lang} text={{ en: 'Ready to Prove Your IPAS Superpowers?', id: 'Siap Buktikan Penguasaan IPAS-mu?' }} idClassName="text-lg sm:text-xl text-[#224E7A] italic mt-1" />
                </h2>
                <p className="mt-3 text-sm sm:text-base font-semibold text-[#334155]">
                  <Bi lang={lang} text={{
                    en: 'Take Grade 4, Grade 5, or Grade 6 IPAS exams with instant Answer Review & Domain Analysis, solve 12 Enquiry Detective cases, smash 16 myths, and print your Official Certificate!',
                    id: 'Ikuti Ujian IPAS khusus Kelas 4, Kelas 5, atau Kelas 6 lengkap dengan Review Jawaban & Analisis Bidang, 12 Kasus Detektif, 16 Mitos IPAS, dan Sertifikat Resmi!',
                  }} idClassName="text-sm text-[#475569] italic mt-1" />
                </p>

                <button
                  onClick={() => onNavigate('tests')}
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-2xl bg-[#224E7A] hover:bg-[#193B5E] text-white font-fun font-bold text-base border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] cursor-pointer"
                >
                  <Trophy className="w-5 h-5 text-[#F7CB3D]" />
                  <Bi inline lang={lang} text={{ en: 'Enter the IPAS Test Arena!', id: 'Masuk ke Arena Uji IPAS!' }} />
                </button>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { emoji: '🏅', title: { en: 'Grade 4/5/6 Exams', id: 'Ujian Kelas 4, 5, 6' }, sub: 'Review, 50:50 Hint & Cert!' },
                  { emoji: '🔢', title: { en: 'Process Sequencing', id: 'Urutkan Proses IPAS' }, sub: '10 Interactive Order Puzzles' },
                  { emoji: '🧩', title: { en: 'Tap-to-Match Blitz', id: 'Cocokkan Kilat' }, sub: '30 Bilingual Pairs • Combos!' },
                  { emoji: '🕵️', title: { en: 'Detective, 60s & Myths', id: 'Detektif, Kilat & Mitos' }, sub: '12 Cases + 16 IPAS Myths!' },
                ].map((box, i) => (
                  <div
                    key={i}
                    onClick={() => onNavigate('tests')}
                    className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8] hover:bg-[#FFF8D6] p-3.5 cursor-pointer transition hover:-translate-y-0.5 shadow-[3px_3px_0px_#1F2933]"
                  >
                    <div className="text-2xl">{box.emoji}</div>
                    <div className="font-fun font-bold text-sm mt-1">
                      <Bi lang={lang} text={box.title} idClassName="text-xs text-[#D95B24] italic" />
                    </div>
                    <div className="text-[11px] font-bold text-[#475569] mt-1">{box.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
