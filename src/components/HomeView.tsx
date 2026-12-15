import React from 'react';
import { CHAPTERS } from '../data/chapters';
import { LangMode, UserProgress } from '../types/curriculum';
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

interface HomeViewProps {
  lang: LangMode;
  progress: UserProgress;
  onSelectChapter: (chapterId: string) => void;
  onNavigate: (tab: NavTab) => void;
}

const ENQUIRY_STEPS = [
  { num: '1', emoji: '👀', color: '#EE7B24', title: { en: 'Observe & Ask', id: 'Amati & Bertanya' }, desc: { en: 'Notice patterns and ask scientific questions.', id: 'Amati gejala alam & ajukan pertanyaan ilmiah.' } },
  { num: '2', emoji: '💭', color: '#E5A910', title: { en: 'Predict', id: 'Prediksi' }, desc: { en: 'Use science ideas to guess what happens next.', id: 'Gunakan konsep sains untuk menebak hasilnya.' } },
  { num: '3', emoji: '⚖️', color: '#3A7D34', title: { en: 'Fair Test', id: 'Uji Adil' }, desc: { en: 'Change ONLY ONE variable; keep all else equal!', id: 'Ubah SATU variabel saja; jaga lainnya sama!' } },
  { num: '4', emoji: '📏', color: '#224E7A', title: { en: 'Measure', id: 'Ukur & Catat' }, desc: { en: 'Collect careful data in N, cm, °C, or dB.', id: 'Catat data teliti dalam N, cm, °C, atau dB.' } },
  { num: '5', emoji: '💡', color: '#9333EA', title: { en: 'Conclude', id: 'Simpulkan' }, desc: { en: 'Explain WHY using real scientific evidence!', id: 'Jelaskan MENGAPA berdasarkan bukti percobaan!' } },
];

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  progress,
  onSelectChapter,
  onNavigate,
}) => {
  const totalQuizzesPassed = Object.values(progress.chapterQuizBest).filter(
    (r) => r.total > 0 && r.score / r.total >= 0.75
  ).length;

  return (
    <div className="space-y-0">
      {/* ================================================================ */}
      {/* PANEL 1: SUN, MOUNTAINS & GREEN HILLS COLLAGE HERO (Reference!)  */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EDE6D3] via-[#F7EFE0] to-[#F3E4C6] pt-6 pb-20 sm:pt-10 sm:pb-28">
        {/* Painterly Cloud Accents Top */}
        <div className="pointer-events-none absolute top-0 inset-x-0 h-28 bg-[radial-gradient(ellipse_at_top,_rgba(158,200,219,0.45),_transparent_70%)]" />
        <MountainHorizonBackdrop />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          {/* Top Floating Sun Centerpiece */}
          <div className="flex justify-center mb-3 sm:mb-4">
            <div className="relative flex items-center gap-3">
              <HandDrawnSun className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-md" />
              <div className="hidden sm:block px-4 py-1.5 rounded-full bg-[#FFFDF7] border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] font-fun font-bold text-xs text-[#1F2933]">
                🇮🇩 Kurikulum Merdeka IPAS (Fase B & C) × 🇬🇧 Cambridge Primary Science (Stage 4–6)
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            {/* Left Torn-Paper Collage Note (Echoes central torn parchment in reference!) */}
            <div className="lg:col-span-6 relative">
              <WashiTape color="orange" className="absolute -top-3 left-10 -rotate-4 z-20" />
              <WashiTape color="blue" className="absolute -top-2 right-12 rotate-6 z-20" />

              <div className="torn-note paper-grain px-6 py-8 sm:px-9 sm:py-10 border border-[#D8CBB0]">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9EC8DB]/45 border border-[#224E7A]/40 font-fun font-bold text-xs text-[#1D3E63] mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#EE7B24]" />
                  <Bi inline lang={lang} text={{ en: 'Bilingual Upper Primary Physics (Grades 4–6)', id: 'Fisika SD Kelas Atas Bilingual (Kelas 4–6)' }} />
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-editorial font-extrabold leading-tight text-[#1F2933]">
                  <Bi
                    lang={lang}
                    text={{
                      en: 'Explore Physics the Fun, Hands-On Way!',
                      id: 'Jelajahi Fisika dengan Cara Seru & Penuh Eksperimen!',
                    }}
                    idClassName="text-xl sm:text-2xl font-bold text-[#D95B24] italic mt-2 leading-snug"
                  />
                </h1>

                <p className="mt-4 text-sm sm:text-base font-semibold text-[#334155] leading-relaxed">
                  <Bi
                    lang={lang}
                    text={{
                      en: 'Watch kid-friendly YouTube lessons, run virtual Cambridge Fair Test labs, flip bilingual EN–ID flashcards, and conquer 140+ interactive science quizzes!',
                      id: 'Tonton video YouTube ramah anak SD, coba lab virtual Fair Test Cambridge, balik kartu kosakata EN–ID, dan taklukkan 140+ soal uji pemahaman!',
                    }}
                    idClassName="text-sm text-[#475569] italic mt-1.5"
                  />
                </p>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => onSelectChapter(CHAPTERS[0].id)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#EE7B24] hover:bg-[#D95B24] text-white font-fun font-bold text-sm sm:text-base border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] hover:-translate-y-0.5 transition cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <Bi inline lang={lang} text={{ en: 'Start Chapter 1', id: 'Mulai Bab 1' }} />
                  </button>
                  <button
                    onClick={() => onNavigate('tests')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#F7CB3D] hover:bg-[#F5B82E] text-[#1F2933] font-fun font-bold text-sm sm:text-base border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] hover:-translate-y-0.5 transition cursor-pointer"
                  >
                    <Trophy className="w-4 h-4" />
                    <Bi inline lang={lang} text={{ en: 'Test Arena (140+ Qs)', id: 'Arena Uji Pemahaman' }} />
                  </button>
                  <button
                    onClick={() => onNavigate('labs')}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#3A7D34] hover:bg-[#2B6229] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] hover:-translate-y-0.5 transition cursor-pointer"
                  >
                    <FlaskConical className="w-4 h-4" />
                    <Bi inline lang={lang} text={{ en: '6 Virtual Labs', id: '6 Lab Virtual' }} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Framed Hero Mixed-Media Collage Illustration */}
            <div className="lg:col-span-6 relative">
              <WashiTape color="yellow" className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-2 z-20 w-32" />
              <div className="relative rounded-3xl overflow-hidden sticker-frame rotate-1 hover:rotate-0 transition duration-300 bg-[#FFFDF7]">
                <img
                  src="/images/hero-collage.jpg"
                  alt="Upper Primary kids exploring rainbows, magnets, circuits and paper airplanes in a colorful paper-cut collage"
                  className="w-full h-auto object-cover block"
                />
                {/* Bottom Floating Stats Strip */}
                <div className="bg-[#FFFDF7] border-t-2 border-[#1F2933] px-4 py-3 grid grid-cols-4 gap-2 text-center">
                  <div>
                    <div className="font-fun font-bold text-base sm:text-lg text-[#D95B24]">6</div>
                    <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Bab Fisika' : 'Chapters'}</div>
                  </div>
                  <div>
                    <div className="font-fun font-bold text-base sm:text-lg text-[#224E7A]">12</div>
                    <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Video YT' : 'YT Videos'}</div>
                  </div>
                  <div>
                    <div className="font-fun font-bold text-base sm:text-lg text-[#3A7D34]">6</div>
                    <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Lab Seru' : 'Live Labs'}</div>
                  </div>
                  <div>
                    <div className="font-fun font-bold text-base sm:text-lg text-[#B87D00]">140+</div>
                    <div className="text-[11px] font-bold opacity-80">{lang === 'id' ? 'Soal Uji' : 'Test Qs'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TornDivider topColor="#347032" bottomColor="#3B7C36" />

      {/* ================================================================ */}
      {/* PANEL 2: LUSH GREEN SCRAPBOOK — CAMBRIDGE SCIENTIFIC ENQUIRY     */}
      {/* ================================================================ */}
      <section className="relative crumpled-green paper-grain py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="relative bg-[#FFFDF7] rounded-3xl border-[3px] border-[#1F2933] shadow-[7px_8px_0px_rgba(0,0,0,0.28)] p-6 sm:p-8">
            <WashiTape color="cream" className="absolute -top-3.5 left-8 -rotate-6 w-28" />
            <WashiTape color="orange" className="absolute -top-3 right-10 rotate-3 w-24" />

            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#E5F6DF] text-[#225824] border border-[#3A7D34] font-fun font-bold text-xs">
                  🔬 Cambridge Thinking & Working Scientifically × Profil Pelajar Pancasila
                </span>
                <h2 className="text-2xl sm:text-3xl font-editorial font-extrabold mt-2 text-[#1F2933]">
                  <Bi lang={lang} text={{ en: 'Think Like an Upper Primary Scientist!', id: 'Berpikir Seperti Ilmuwan Cilik!' }} idClassName="text-base sm:text-lg text-[#3A7D34] italic font-bold mt-0.5" />
                </h2>
              </div>
              <button
                onClick={() => onNavigate('tests')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E5F6DF] hover:bg-[#D2F0C9] text-[#1D5A20] font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
              >
                📋 <Bi inline lang={lang} text={{ en: 'Try Fair Test Detective', id: 'Coba Detektif Fair Test' }} />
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
      {/* CHAPTER MAP: 6 ILLUSTRATED SCRAPBOOK PHYSICS CHAPTERS            */}
      {/* ================================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFF0DB] text-[#B84710] border-2 border-[#EE7B24] font-fun font-bold text-xs">
              📚 <Bi inline lang={lang} text={{ en: '6 Complete Bilingual Physics Chapters', id: '6 Bab Lengkap Fisika SD Bilingual' }} />
            </span>
            <h2 className="text-3xl sm:text-4xl font-editorial font-extrabold mt-2 text-[#1F2933]">
              <Bi lang={lang} text={{ en: 'Choose Your Physics Adventure!', id: 'Pilih Petualangan Fisikamu!' }} idClassName="text-lg sm:text-xl text-[#224E7A] italic mt-1" />
            </h2>
          </div>

          {/* Mini Progress Summary */}
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#FFFDF7] border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933]">
            <div className="text-2xl">🌟</div>
            <div className="text-xs sm:text-sm font-fun font-bold">
              <div>{progress.xp} XP • {totalQuizzesPassed}/6 {lang === 'id' ? 'Bab Dikuasai' : 'Chapters Mastered'}</div>
              <div className="w-40 h-2 rounded-full bg-[#EAE2CE] mt-1 overflow-hidden border border-[#1F2933]/30">
                <div
                  className="h-full bg-[#3A7D34] transition-all"
                  style={{ width: `${Math.max(6, (totalQuizzesPassed / 6) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {CHAPTERS.map((ch, idx) => {
            const best = progress.chapterQuizBest[ch.id];
            const pct = best ? Math.round((best.score / best.total) * 100) : 0;
            const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
            const tapeColors = ['orange', 'yellow', 'blue', 'green', 'cream', 'orange'] as const;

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

                {/* Custom Mixed-Media Collage Illustration */}
                <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[#1F2933] bg-[#F3EAD6]">
                  <img
                    src={ch.image}
                    alt={ch.title.en}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FFFDF7]/95 border-2 border-[#1F2933] font-fun font-bold text-xs shadow-sm">
                    {ch.emoji} {lang === 'id' ? `Bab ${ch.number}` : `Ch. ${ch.number}`}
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

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-fun font-bold border ${ch.badgeBg} mb-2`}>
                      {lang === 'id' ? ch.gradeTag.id : ch.gradeTag.en}
                    </div>
                    <h3 className="text-xl font-editorial font-extrabold text-[#1F2933] group-hover:text-[#D95B24] transition">
                      <Bi lang={lang} text={ch.title} idClassName="text-sm font-bold text-[#224E7A] italic mt-0.5" />
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#475569] mt-2 leading-relaxed">
                      <Bi lang={lang} text={ch.subtitle} idClassName="text-xs opacity-80 italic mt-1" />
                    </p>
                  </div>

                  {/* Feature Pills & CTA */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5 text-[11px] font-fun font-bold">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FEE2E2] text-[#991B1B]">
                        <Video className="w-3 h-3" /> 2 YT Videos
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#E5F6DF] text-[#1D5A20]">
                        <FlaskConical className="w-3 h-3" /> 1 Live Lab
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FFF3CC] text-[#8E5300]">
                        <CheckCircle2 className="w-3 h-3" /> 20 Tests
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#1F2933]/15">
                      <span className="text-xs font-fun font-bold text-[#475569]">
                        {best
                          ? `${lang === 'id' ? 'Nilai Terbaik' : 'Best Quiz'}: ${best.score}/${best.total} (${pct}%)`
                          : lang === 'id' ? 'Belum dikerjakan' : 'Ready to explore!'}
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
      </section>

      <TornDivider topColor="#FAF5E8" bottomColor="#F8CE46" />

      {/* ================================================================ */}
      {/* PANEL 3: CRUMPLED SUNNY YELLOW + SWIRLING BLUE WAVE TEST ARENA!  */}
      {/* (Directly echoes the gorgeous 3rd panel in user's reference!)    */}
      {/* ================================================================ */}
      <section className="relative crumpled-yellow paper-grain py-14 sm:py-20 overflow-hidden">
        <SwirlingWaveCorner className="pointer-events-none absolute left-0 bottom-0 h-full w-32 sm:w-52 opacity-90" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-[#FFFDF7]/95 rounded-3xl border-[3px] border-[#1F2933] shadow-[8px_9px_0px_#224E7A] p-6 sm:p-10 md:ml-14 relative">
            <WashiTape color="blue" className="absolute -top-3.5 right-12 rotate-3 w-28" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#224E7A] text-white font-fun font-bold text-xs">
                  🏆 <Bi inline lang={lang} text={{ en: 'Packed With Understanding Tests!', id: 'Penuh Test Uji Pemahaman Seru!' }} />
                </span>
                <h2 className="text-3xl sm:text-4xl font-editorial font-extrabold mt-3 text-[#1F2933]">
                  <Bi lang={lang} text={{ en: 'Ready to Prove Your Physics Superpowers?', id: 'Siap Buktikan Kekuatan Fisikamu?' }} idClassName="text-lg sm:text-xl text-[#224E7A] italic mt-1" />
                </h2>
                <p className="mt-3 text-sm sm:text-base font-semibold text-[#334155]">
                  <Bi lang={lang} text={{
                    en: 'Practice makes brilliant scientists! Challenge yourself across 5 fun bilingual test modes — with instant explanations, stars, XP, and a printable Physics Explorer Certificate!',
                    id: 'Berlatih membuatmu jadi ilmuwan hebat! Tantang dirimu di 5 mode tes seru — lengkap dengan pembahasan langsung, bintang, XP, dan Sertifikat Penjelajah Fisika!',
                  }} idClassName="text-sm text-[#475569] italic mt-1" />
                </p>

                <button
                  onClick={() => onNavigate('tests')}
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#224E7A] hover:bg-[#193B5E] text-white font-fun font-bold text-base border-2 border-[#1F2933] shadow-[4px_4px_0px_#1F2933] cursor-pointer"
                >
                  <Trophy className="w-5 h-5 text-[#F7CB3D]" />
                  <Bi inline lang={lang} text={{ en: 'Enter the Test Arena Now!', id: 'Masuk ke Arena Uji Pemahaman!' }} />
                </button>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { emoji: '📝', title: { en: '6 Chapter Quizzes', id: '6 Kuis Per Bab' }, sub: '48 MCQs + 36 T/F + 36 Match' },
                  { emoji: '🏅', title: { en: '20-Q Mega Exam', id: 'Ujian Akhir 20 Soal' }, sub: 'With Mastery Certificate!' },
                  { emoji: '🕵️', title: { en: 'Fair Test Detective', id: 'Detektif Fair Test' }, sub: '8 Cambridge Enquiry Cases' },
                  { emoji: '⚡', title: { en: '60s Lightning & Myths', id: 'Kuis Kilat & Mitos' }, sub: 'Fast Arcade + 12 Myths!' },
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
