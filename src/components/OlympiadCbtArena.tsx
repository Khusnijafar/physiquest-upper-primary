import React, { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  BiText,
  LangMode,
  OsnBestRecord,
  OsnCategory,
  OsnMedal,
  OsnQuestion,
  OsnTier,
  OsnTrackMode,
} from '../types/curriculum';
import {
  OSN_CATEGORY_META,
  OSN_OLYMPIAD_QUESTIONS,
  OSN_TIER_META,
} from '../data/osnOlympiadQuestions';
import { Bi, WashiTape } from './CollageDecor';
import { OsnQuestionVisual } from './OsnQuestionVisual';
import { playClickSound, playCorrectSound, playQuestClearSound } from '../utils/soundFx';
import {
  Award,
  CheckCircle2,
  Clock,
  Eraser,
  Flag,
  Lightbulb,
  Medal,
  RotateCcw,
  Send,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';

type CbtPhase = 'lobby' | 'exam' | 'results';
type PackageId = 'full-45' | OsnTier | 'domain-focus';
type DomainFilter = 'all' | OsnCategory;
type ReviewFilter = 'all' | 'wrong' | 'blank' | 'correct';

interface OlympiadCbtArenaProps {
  lang: LangMode;
  bestRecord?: OsnBestRecord | null;
  attempts?: number;
  onExamComplete: (record: OsnBestRecord, xpAwarded: number) => void;
  onExitArena: () => void;
}

const PACKAGES: {
  id: 'full-45' | OsnTier;
  emoji: string;
  minutes: number;
  title: BiText;
  subtitle: BiText;
  mixTag: BiText;
  badge: BiText;
  accent: string;
}[] = [
  {
    id: 'full-45',
    emoji: '🔥',
    minutes: 90,
    title: { en: 'Full Balanced OSN IPA & IMSO Tryout (45 Qs)', id: 'Tryout Penuh OSN IPA Seimbang (45 Soal)' },
    subtitle: {
      en: 'Official Puspresnas-balanced mix across Biology, Chemistry, Physics & Earth/Space with 18 SVG charts, 13 data tables & 14 short answers!',
      id: 'Komposisi seimbang standar Puspresnas (Biologi, Kimia, Fisika & Bumi) lengkap 18 grafik SVG, 13 tabel data & 14 isian singkat!',
    },
    mixTag: {
      en: '🧬 18 Bio • 🧪 8 Chem • ⚡ 14 Phys • 🌍 5 Earth',
      id: '🧬 18 Bio • 🧪 8 Kim • ⚡ 14 Fis • 🌍 5 Bumi',
    },
    badge: { en: '90 Min • Max +180 Pts', id: '90 Menit • Maks +180 Poin' },
    accent: 'bg-[#FFF0DB] border-[#EE7B24]',
  },
  {
    id: 'kabupaten',
    emoji: '🥉',
    minutes: 30,
    title: { en: 'District Level Sprint (OSN-K • 15 Qs)', id: 'Simulasi OSN Kabupaten (OSN-K • 15 Soal)' },
    subtitle: {
      en: 'Plant vs animal cells, stomata, pH antacid, physical vs chemical change, heart walls, antibiotics, lever math, density & Fair Test!',
      id: 'Sel tumbuhan vs hewan, stomata, skala pH, perubahan kimia, otot jantung, antibiotik vs virus, tuas, massa jenis & Uji Adil!',
    },
    mixTag: {
      en: '🧬 6 Bio • 🧪 3 Chem • ⚡ 4 Phys • 🌍 2 Earth',
      id: '🧬 6 Bio • 🧪 3 Kim • ⚡ 4 Fis • 🌍 2 Bumi',
    },
    badge: { en: '30 Min • Max +60 Pts', id: '30 Menit • Maks +60 Poin' },
    accent: 'bg-[#E5F6DF] border-[#3A7D34]',
  },
  {
    id: 'provinsi',
    emoji: '🥈',
    minutes: 35,
    title: { en: 'Provincial Level Challenge (OSN-P • 15 Qs)', id: 'Simulasi OSN Provinsi (OSN-P • 15 Soal)' },
    subtitle: {
      en: 'Food web cascade, nymph metamorphosis, Biuret/Lugol food lab, distillation, homeostasis, mixed circuits, echo, °C→°R & Jovian planets!',
      id: 'Jaring makanan, metamorfosis nimfa, uji zat makanan Biuret/Lugol, distilasi, termoregulasi, rangkaian listrik, gema & planet gas!',
    },
    mixTag: {
      en: '🧬 6 Bio • 🧪 2 Chem • ⚡ 5 Phys • 🌍 2 Earth',
      id: '🧬 6 Bio • 🧪 2 Kim • ⚡ 5 Fis • 🌍 2 Bumi',
    },
    badge: { en: '35 Min • Max +60 Pts', id: '35 Menit • Maks +60 Poin' },
    accent: 'bg-[#E3F1FA] border-[#224E7A]',
  },
  {
    id: 'nasional-imso',
    emoji: '🥇',
    minutes: 35,
    title: { en: 'National & IMSO Elite (15 Qs)', id: 'Simulasi OSN Nasional & IMSO (15 Soal)' },
    subtitle: {
      en: 'Double circulation, 10% energy pyramid, acid–base turmeric, porang calories, plastic CO₂ chemistry, DBD vectors, pulleys, optics & eclipse!',
      id: 'Peredaran darah ganda, piramida energi 10%, indikator kunyit, kalori porang, kimia plastik/CO₂, DBD 3M, katrol, optik & gerhana!',
    },
    mixTag: {
      en: '🧬 6 Bio • 🧪 3 Chem • ⚡ 5 Phys • 🌍 1 Earth',
      id: '🧬 6 Bio • 🧪 3 Kim • ⚡ 5 Fis • 🌍 1 Bumi',
    },
    badge: { en: '35 Min • Max +60 Pts', id: '35 Menit • Maks +60 Poin' },
    accent: 'bg-[#FEF3C7] border-[#D97706]',
  },
];

const DOMAIN_ORDER: OsnCategory[] = ['biology', 'chemistry', 'physics', 'earth-enquiry'];

function normalizeAnswer(raw: string, isText: boolean): string {
  const base = raw.trim().toLowerCase();
  if (isText) {
    return base.replace(/[-_.,]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  return base.replace(',', '.').replace(/\s+/g, '');
}

function isQuestionCorrect(q: OsnQuestion, ans: number | string | undefined): boolean {
  if (ans === undefined || ans === '') return false;
  if (q.format === 'mcq') {
    return typeof ans === 'number' && ans === q.correctIndex;
  }
  const isText = q.shortAnswerType === 'text';
  const norm = normalizeAnswer(String(ans), isText);
  if (!norm) return false;
  const accepted = (q.acceptedAnswers || []).map((a) => normalizeAnswer(a, isText));
  if (accepted.includes(norm)) return true;
  if (!isText) {
    // Also accept numeric equivalence (e.g. "20.00" === "20")
    const numVal = Number(norm);
    if (!Number.isNaN(numVal)) {
      return accepted.some((a) => {
        const aNum = Number(a);
        return !Number.isNaN(aNum) && Math.abs(numVal - aNum) < 1e-6;
      });
    }
  }
  return false;
}

function isQuestionAnswered(ans: number | string | undefined): boolean {
  if (ans === undefined) return false;
  if (typeof ans === 'string') return ans.trim().length > 0;
  return true;
}

function computeMedal(points: number, maxPoints: number): OsnMedal {
  const pct = maxPoints > 0 ? points / maxPoints : 0;
  if (pct >= 0.8) return 'gold';
  if (pct >= 0.65) return 'silver';
  if (pct >= 0.5) return 'bronze';
  return 'participant';
}

const MEDAL_META: Record<
  OsnMedal,
  { emoji: string; label: BiText; bannerBg: string; border: string }
> = {
  gold: {
    emoji: '🥇',
    label: { en: 'GOLD MEDALIST (Medali Emas OSN!)', id: 'PERAIH MEDALI EMAS OSN!' },
    bannerBg: 'bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#FACC15]',
    border: 'border-[#B45309]',
  },
  silver: {
    emoji: '🥈',
    label: { en: 'SILVER MEDALIST (Medali Perak OSN!)', id: 'PERAIH MEDALI PERAK OSN!' },
    bannerBg: 'bg-gradient-to-r from-[#E2E8F0] via-[#F1F5F9] to-[#CBD5E1]',
    border: 'border-[#475569]',
  },
  bronze: {
    emoji: '🥉',
    label: { en: 'BRONZE MEDALIST (Medali Perunggu OSN!)', id: 'PERAIH MEDALI PERUNGGU OSN!' },
    bannerBg: 'bg-gradient-to-r from-[#FED7AA] via-[#FDBA74] to-[#FB923C]',
    border: 'border-[#9A3412]',
  },
  participant: {
    emoji: '⭐',
    label: { en: 'RISING OLYMPIAD FINALIST!', id: 'FINALIS OLIMPIADE TANGGUH!' },
    bannerBg: 'bg-gradient-to-r from-[#E0F2FE] via-[#BAE6FD] to-[#93C5FD]',
    border: 'border-[#1D476E]',
  },
};

export const OlympiadCbtArena: React.FC<OlympiadCbtArenaProps> = ({
  lang,
  bestRecord,
  attempts = 0,
  onExamComplete,
  onExitArena,
}) => {
  const [phase, setPhase] = useState<CbtPhase>('lobby');
  const [track, setTrack] = useState<OsnTrackMode>(
    lang === 'id' ? 'osn-id' : lang === 'en' ? 'imso-en' : 'bilingual'
  );
  const [coachMode, setCoachMode] = useState(false);
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [selectedPkg, setSelectedPkg] = useState<PackageId>('full-45');
  const [activeDomain, setActiveDomain] = useState<DomainFilter>('all');

  // Active exam state
  const [questions, setQuestions] = useState<OsnQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [coachHintLevel, setCoachHintLevel] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(5400);
  const [initialSeconds, setInitialSeconds] = useState(5400);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  // Post-exam review state
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [lastRecord, setLastRecord] = useState<OsnBestRecord | null>(null);
  const [lastXpAwarded, setLastXpAwarded] = useState(0);

  // Effective language used inside the Olympiad CBT screen based on chosen track
  const examLang: LangMode =
    track === 'osn-id' ? 'id' : track === 'imso-en' ? 'en' : 'bilingual';

  const startExam = (pkgId: PackageId, focusDomain: DomainFilter = 'all') => {
    let pool: OsnQuestion[];
    let minutes: number;

    if (pkgId === 'domain-focus' && focusDomain !== 'all') {
      pool = OSN_OLYMPIAD_QUESTIONS.filter((q) => q.category === focusDomain);
      minutes = Math.max(12, pool.length * 2);
    } else if (pkgId === 'full-45') {
      pool = OSN_OLYMPIAD_QUESTIONS;
      minutes = 90;
    } else {
      const pkg = PACKAGES.find((p) => p.id === pkgId) || PACKAGES[0];
      pool = OSN_OLYMPIAD_QUESTIONS.filter((q) => q.tier === pkgId);
      minutes = pkg.minutes;
    }

    playClickSound();
    setSelectedPkg(pkgId);
    setActiveDomain(focusDomain);
    setQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setCoachHintLevel({});
    setShowConfirmSubmit(false);
    setReviewFilter('all');
    setSecondsLeft(minutes * 60);
    setInitialSeconds(minutes * 60);
    setPhase('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finalizeExam = () => {
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    for (const q of questions) {
      const a = answers[q.id];
      if (!isQuestionAnswered(a)) {
        blank += 1;
      } else if (isQuestionCorrect(q, a)) {
        correct += 1;
      } else {
        wrong += 1;
      }
    }
    const maxPoints = questions.length * 4;
    const points = correct * 4 - wrong * 1;
    const medal = computeMedal(points, maxPoints);
    const record: OsnBestRecord = {
      points,
      maxPoints,
      correct,
      wrong,
      blank,
      total: questions.length,
      medal,
      track,
    };
    const xpAwarded = Math.max(25, correct * 4 + (medal === 'gold' ? 40 : medal === 'silver' ? 25 : medal === 'bronze' ? 15 : 0));

    setLastRecord(record);
    setLastXpAwarded(xpAwarded);
    setShowConfirmSubmit(false);
    setPhase('results');
    onExamComplete(record, xpAwarded);

    if (medal !== 'participant') {
      playQuestClearSound();
      confetti({ particleCount: 95, spread: 75, origin: { y: 0.6 } });
    } else {
      playCorrectSound();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Live countdown timer during active exam
  useEffect(() => {
    if (phase !== 'exam') return;
    if (secondsLeft <= 0) {
      finalizeExam();
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const examStats = useMemo(() => {
    let answeredCount = 0;
    let flaggedCount = 0;
    for (const q of questions) {
      if (isQuestionAnswered(answers[q.id])) answeredCount += 1;
      if (flagged[q.id]) flaggedCount += 1;
    }
    return {
      answeredCount,
      flaggedCount,
      blankCount: questions.length - answeredCount,
    };
  }, [questions, answers, flagged]);

  const domainStats = useMemo(() => {
    return DOMAIN_ORDER.map((cat) => {
      const qs = questions.filter((q) => q.category === cat);
      const corr = qs.filter((q) => isQuestionCorrect(q, answers[q.id])).length;
      const pct = qs.length > 0 ? Math.round((corr / qs.length) * 100) : 0;
      return { cat, total: qs.length, correct: corr, pct };
    });
  }, [questions, answers]);

  // =========================================================================
  // PHASE 1: OLYMPIAD CBT LOBBY
  // =========================================================================
  if (phase === 'lobby') {
    return (
      <div className="space-y-6 min-w-0">
        {/* Hero Banner */}
        <div className="relative rounded-3xl border-[3px] border-[#1F2933] bg-gradient-to-br from-[#1D3E63] via-[#224E7A] to-[#132944] text-white p-6 sm:p-8 shadow-[6px_7px_0px_#EE7B24] overflow-hidden">
          <WashiTape color="yellow" className="absolute -top-2.5 right-10 rotate-3" />
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#F7CB3D] text-[#1F2933] font-fun font-bold text-xs border-2 border-[#1F2933]">
                  🏅 Paket OSN-1 • Puspresnas OSN × IMSO / VANDA
                </span>
                <span className="px-3 py-1 rounded-full bg-white/15 text-[#FEF08A] font-fun font-bold text-xs border border-white/25">
                  45 Soal HOTS (Biologi • Kimia • Fisika • Bumi) • 18 Grafik SVG • 14 Isian Singkat
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-editorial font-extrabold leading-tight">
                <Bi
                  lang={lang}
                  text={{
                    en: 'OSN & IMSO Science Olympiad CBT Simulator',
                    id: 'Arena Simulasi CBT Olimpiade Sains (OSN & IMSO)',
                  }}
                  idClassName="text-lg sm:text-xl text-[#FEF08A] italic font-bold mt-1"
                />
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#DBEAFE] leading-relaxed">
                <Bi
                  lang={lang}
                  text={{
                    en: 'Train like a real medalist with timed CBT navigation, "Flag / Unsure" buttons, official +4 / −1 / 0 scoring, graph & data-table HOTS analysis, and 3-step Olympiad Coach solutions!',
                    id: 'Berlatih layaknya peserta OSN resmi dengan timer CBT, tombol Ragu-Ragu, sistem skor +4 / −1 / 0, analisis grafik & tabel HOTS, isian singkat hitung, serta pembahasan 3 langkah ala pelatih olimpiade!',
                  }}
                  idClassName="text-xs italic text-[#E0F2FE] mt-1"
                />
              </p>
            </div>

            {/* Personal Best Olympiad Record */}
            <div className="bg-[#FFFDF7] text-[#1F2933] rounded-2xl border-2 border-[#1F2933] p-4 min-w-[200px] shadow-[4px_4px_0px_#F7CB3D]">
              <div className="font-fun font-bold text-xs uppercase text-[#224E7A]">
                {lang === 'id' ? 'Rekor CBT OSN Terbaik' : 'Best Olympiad CBT'}
              </div>
              {bestRecord ? (
                <div className="mt-1.5 space-y-1">
                  <div className="text-2xl font-editorial font-extrabold text-[#B45309] flex items-center gap-1.5">
                    <span>{MEDAL_META[bestRecord.medal].emoji}</span>
                    <span>
                      {bestRecord.points >= 0 ? `+${bestRecord.points}` : bestRecord.points} / {bestRecord.maxPoints}
                    </span>
                  </div>
                  <div className="text-[11px] font-fun font-bold text-[#334155]">
                    ✅ {bestRecord.correct} • ❌ {bestRecord.wrong} • ⬜ {bestRecord.blank} ({attempts}× tryout)
                  </div>
                </div>
              ) : (
                <div className="mt-1.5 text-xs font-semibold text-[#475569]">
                  {lang === 'id'
                    ? 'Belum ada skor — mulai tryout pertamamu untuk meraih medali!'
                    : 'No score yet — take your first CBT tryout to earn a medal!'}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Official Scoring Rules + Track & Coach Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Track & Mode selector */}
          <div className="lg:col-span-7 scrapbook-card rounded-3xl p-5 bg-[#FFFDF7] space-y-4">
            <div className="space-y-2">
              <div className="font-fun font-bold text-xs uppercase text-[#224E7A]">
                1. <Bi inline lang={lang} text={{ en: 'Choose Competition Track & Language', id: 'Pilih Jalur Lomba & Bahasa Soal' }} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    { id: 'osn-id', emoji: '🇮🇩', title: 'Jalur OSN / KSM', sub: 'Bahasa Indonesia' },
                    { id: 'imso-en', emoji: '🌏', title: 'IMSO / VANDA', sub: 'English Olympiad' },
                    { id: 'bilingual', emoji: '🌐', title: 'Bilingual Coach', sub: 'EN + ID Lengkap' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setTrack(item.id);
                    }}
                    className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition ${
                      track === item.id
                        ? 'bg-[#224E7A] text-white border-[#1F2933] shadow-[3px_3px_0px_#EE7B24] -translate-y-0.5'
                        : 'bg-[#FAF5E8] border-[#1F2933]/60 hover:bg-[#FFF8D6]'
                    }`}
                  >
                    <div className="text-lg">{item.emoji}</div>
                    <div className="font-fun font-bold text-sm mt-0.5">{item.title}</div>
                    <div className={`text-[11px] font-semibold ${track === item.id ? 'text-[#FEF08A]' : 'text-[#475569]'}`}>
                      {item.sub}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-dashed border-[#1F2933]/15">
              <div className="font-fun font-bold text-xs uppercase text-[#224E7A]">
                2. <Bi inline lang={lang} text={{ en: 'Choose Practice Style', id: 'Pilih Mode Latihan' }} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setCoachMode(false);
                  }}
                  className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition ${
                    !coachMode
                      ? 'bg-[#FFF0DB] border-[#EE7B24] shadow-[3px_3px_0px_#1F2933]'
                      : 'bg-white border-[#1F2933]/40 hover:bg-[#FAF5E8]'
                  }`}
                >
                  <div className="font-fun font-bold text-sm text-[#9A3412]">
                    🏆 {lang === 'id' ? 'Mode Ujian CBT Resmi' : 'Official CBT Exam Mode'}
                  </div>
                  <div className="text-xs font-semibold text-[#475569] mt-0.5">
                    {lang === 'id'
                      ? 'Timer ketat, tanpa bocoran petunjuk sampai tombol Kumpulkan ditekan.'
                      : 'Real exam rules: timed countdown, solutions unlock after submission.'}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setCoachMode(true);
                  }}
                  className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition ${
                    coachMode
                      ? 'bg-[#E5F6DF] border-[#3A7D34] shadow-[3px_3px_0px_#1F2933]'
                      : 'bg-white border-[#1F2933]/40 hover:bg-[#FAF5E8]'
                  }`}
                >
                  <div className="font-fun font-bold text-sm text-[#1D5A20]">
                    💡 {lang === 'id' ? 'Mode Latihan Coach (Buka Petunjuk)' : 'Guided Coach Mode (Step Hints)'}
                  </div>
                  <div className="text-xs font-semibold text-[#475569] mt-0.5">
                    {lang === 'id'
                      ? 'Boleh membuka Petunjuk Konsep & Langkah Hitung saat belajar soal sulit!'
                      : 'Unlock Step-by-Step Hints & Olympiad Tricks while solving tough items!'}
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Official OSN +4 / -1 / 0 Scoring Rules */}
          <div className="lg:col-span-5 scrapbook-card rounded-3xl p-5 bg-[#FFF8D6] space-y-3">
            <div className="font-fun font-bold text-xs uppercase text-[#9A6500] flex items-center gap-1.5">
              <Target className="w-4 h-4" />
              <Bi inline lang={lang} text={{ en: 'Official OSN Scoring & Strategy', id: 'Aturan Skor Resmi OSN & Strategi Lomba' }} />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-[#E5F6DF] border-2 border-[#3A7D34] p-2.5">
                <div className="font-editorial font-extrabold text-2xl text-[#1D5A20]">+4</div>
                <div className="font-fun font-bold text-[11px] text-[#1D5A20]">
                  {lang === 'id' ? 'Benar' : 'Correct'}
                </div>
              </div>
              <div className="rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] p-2.5">
                <div className="font-editorial font-extrabold text-2xl text-[#991B1B]">−1</div>
                <div className="font-fun font-bold text-[11px] text-[#991B1B]">
                  {lang === 'id' ? 'Salah' : 'Wrong'}
                </div>
              </div>
              <div className="rounded-2xl bg-white border-2 border-[#1F2933] p-2.5">
                <div className="font-editorial font-extrabold text-2xl text-[#334155]">0</div>
                <div className="font-fun font-bold text-[11px] text-[#334155]">
                  {lang === 'id' ? 'Kosong' : 'Blank'}
                </div>
              </div>
            </div>
            <p className="text-xs font-semibold text-[#334155] leading-relaxed">
              💡{' '}
              <Bi
                inline
                lang={lang}
                text={{
                  en: 'Smart Olympiad Strategy: Never guess blindly! If completely unsure, leave it blank (0 pts) or flag it to revisit later instead of losing −1 pt!',
                  id: 'Strategi Juara OSN: Jangan asal menebak! Jika benar-benar tidak yakin, kosongkan (0 poin) atau tandai Ragu-Ragu daripada kena pengurangan −1 poin!',
                }}
              />
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-fun font-bold">
              <span className="px-2.5 py-1 rounded-full bg-[#FDE047] border border-[#B45309]">🥇 Emas ≥ 80%</span>
              <span className="px-2.5 py-1 rounded-full bg-[#E2E8F0] border border-[#475569]">🥈 Perak ≥ 65%</span>
              <span className="px-2.5 py-1 rounded-full bg-[#FED7AA] border border-[#9A3412]">🥉 Perunggu ≥ 50%</span>
            </div>
          </div>
        </div>

        {/* Domain Filter + Balanced Tryout Packages */}
        <div className="space-y-4">
          <div className="space-y-2.5">
            <div className="font-fun font-bold text-xs uppercase text-[#224E7A]">
              3. <Bi inline lang={lang} text={{ en: 'Choose Subject Mix (Official OSN IPA Mix or Single-Domain Drill!)', id: 'Pilih Komposisi Bidang Ilmu (Campuran Resmi OSN IPA atau Fokus 1 Bidang!)' }} />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setDomainFilter('all');
                }}
                className={`px-3.5 py-2 min-h-[40px] rounded-2xl font-fun font-bold text-xs sm:text-sm border-2 cursor-pointer transition ${
                  domainFilter === 'all'
                    ? 'bg-[#224E7A] text-[#FEF08A] border-[#1F2933] shadow-[3px_3px_0px_#EE7B24]'
                    : 'bg-[#FFFDF7] text-[#1F2933] border-[#1F2933]/50 hover:bg-[#FFF8D6]'
                }`}
              >
                🌐 {examLang === 'en' ? 'Official OSN IPA Mix (45)' : 'Campuran Resmi OSN IPA (45)'}
              </button>
              {DOMAIN_ORDER.map((cat) => {
                const meta = OSN_CATEGORY_META[cat];
                const count = OSN_OLYMPIAD_QUESTIONS.filter((q) => q.category === cat).length;
                const active = domainFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setDomainFilter(cat);
                    }}
                    className={`px-3.5 py-2 min-h-[40px] rounded-2xl font-fun font-bold text-xs sm:text-sm border-2 cursor-pointer transition ${
                      active
                        ? 'bg-[#1F2933] text-[#FEF08A] border-[#1F2933] shadow-[3px_3px_0px_#EE7B24]'
                        : 'bg-[#FFFDF7] text-[#1F2933] border-[#1F2933]/50 hover:bg-[#FFF8D6]'
                    }`}
                  >
                    {meta.emoji} {examLang === 'en' ? meta.shortLabel.en : meta.shortLabel.id} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {domainFilter === 'all' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`scrapbook-card scrapbook-card-hover rounded-3xl p-5 flex flex-col justify-between gap-4 border-2 ${pkg.accent}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-2xl">{pkg.emoji}</span>
                      <span className="px-3 py-1 rounded-full bg-white border border-[#1F2933] font-fun font-bold text-xs text-[#1F2933]">
                        ⏱️ {lang === 'id' ? pkg.badge.id : pkg.badge.en}
                      </span>
                    </div>
                    <h3 className="text-xl font-editorial font-extrabold mt-2 text-[#1F2933]">
                      <Bi lang={lang} text={pkg.title} idClassName="text-sm text-[#224E7A] italic mt-0.5" />
                    </h3>
                    <div className="mt-2 inline-block px-2.5 py-1 rounded-xl bg-white/85 border border-[#1F2933]/25 font-fun font-bold text-[11px] text-[#1F2933]">
                      {examLang === 'en' ? pkg.mixTag.en : pkg.mixTag.id}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#334155] mt-2">
                      <Bi lang={lang} text={pkg.subtitle} idClassName="text-xs italic opacity-85 mt-0.5" />
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startExam(pkg.id, 'all')}
                    className="w-full py-3 min-h-[46px] rounded-2xl bg-[#1F2933] hover:bg-[#224E7A] text-[#FEF08A] font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#EE7B24] cursor-pointer transition flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <Bi inline lang={lang} text={{ en: 'Start CBT Now!', id: 'Mulai Simulasi CBT!' }} />
                  </button>
                </div>
              ))}
            </div>
          ) : (() => {
            const meta = OSN_CATEGORY_META[domainFilter];
            const domainPool = OSN_OLYMPIAD_QUESTIONS.filter((q) => q.category === domainFilter);
            const kCount = domainPool.filter((q) => q.tier === 'kabupaten').length;
            const pCount = domainPool.filter((q) => q.tier === 'provinsi').length;
            const nCount = domainPool.filter((q) => q.tier === 'nasional-imso').length;
            const saCount = domainPool.filter((q) => q.format === 'short-answer').length;
            const mins = Math.max(12, domainPool.length * 2);
            return (
              <div className="scrapbook-card rounded-3xl p-6 bg-[#FFFDF7] border-[3px] border-[#1F2933] shadow-[5px_6px_0px_#224E7A] flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-3 py-1 rounded-full font-fun font-bold text-xs border ${meta.pillClass}`}>
                      {meta.emoji} {lang === 'id' ? meta.label.id : meta.label.en}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#FAF5E8] border border-[#1F2933]/40 font-fun font-bold text-xs text-[#1F2933]">
                      ⏱️ {mins} {lang === 'id' ? 'Menit' : 'Min'} • {lang === 'id' ? 'Maks' : 'Max'} +{domainPool.length * 4} {lang === 'id' ? 'Poin' : 'Pts'}
                    </span>
                  </div>
                  <h3 className="text-2xl font-editorial font-extrabold text-[#1F2933]">
                    <Bi
                      lang={lang}
                      text={{
                        en: `Focused ${meta.label.en} Drill (${domainPool.length} HOTS Questions)`,
                        id: `Latihan Fokus ${meta.label.id} (${domainPool.length} Soal HOTS)`,
                      }}
                      idClassName="text-base text-[#224E7A] italic mt-0.5"
                    />
                  </h3>
                  <div className="flex flex-wrap gap-2 text-xs font-fun font-bold text-[#334155]">
                    <span className="px-2.5 py-1 rounded-lg bg-[#E5F6DF] text-[#1D5A20]">🥉 OSN-K: {kCount}</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#FFF0DB] text-[#9A3412]">🥈 OSN-P: {pCount}</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E]">🥇 Nasional/IMSO: {nCount}</span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#E3F1FA] text-[#1D476E]">✍️ {lang === 'id' ? 'Isian Singkat' : 'Short Answer'}: {saCount}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => startExam('domain-focus', domainFilter)}
                  className="shrink-0 px-6 py-4 min-h-[54px] rounded-2xl bg-[#1F2933] hover:bg-[#224E7A] text-[#FEF08A] font-fun font-bold text-sm sm:text-base border-2 border-[#1F2933] shadow-[4px_4px_0px_#EE7B24] cursor-pointer transition inline-flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  <Bi inline lang={lang} text={{ en: `Start ${meta.shortLabel.en} Drill!`, id: `Mulai Fokus ${meta.shortLabel.id}!` }} />
                </button>
              </div>
            );
          })()}
        </div>
      </div>
    );
  }

  // =========================================================================
  // PHASE 2: ACTIVE CBT EXAM WORKSPACE
  // =========================================================================
  if (phase === 'exam' && questions.length > 0) {
    const q = questions[currentIdx];
    const currentAns = answers[q.id];
    const isFlagged = !!flagged[q.id];
    const hintStepShown = coachHintLevel[q.id] || 0;
    const catMeta = OSN_CATEGORY_META[q.category];
    const tierMeta = OSN_TIER_META[q.tier];
    const timerDanger = secondsLeft <= 60;
    const timerWarn = secondsLeft > 60 && secondsLeft <= 300;

    return (
      <div className="space-y-4 min-w-0">
        {/* Sticky CBT Top Bar */}
        <div className="sticky top-[68px] z-30 rounded-2xl border-[2.5px] border-[#1F2933] bg-[#FFFDF7]/95 backdrop-blur p-3 sm:p-4 shadow-[4px_4px_0px_#1F2933] flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-fun font-bold text-sm border-2 border-[#1F2933] ${
                timerDanger
                  ? 'bg-[#DC2626] text-white'
                  : timerWarn
                    ? 'bg-[#F7CB3D] text-[#1F2933]'
                    : 'bg-[#1F2933] text-[#FEF08A]'
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTimer(secondsLeft)}
            </span>
            <span className="px-2.5 py-1 rounded-xl bg-[#E3F1FA] text-[#1D476E] border border-[#224E7A]/40 font-fun font-bold text-xs">
              {track === 'osn-id' ? '🇮🇩 OSN (ID)' : track === 'imso-en' ? '🌏 IMSO (EN)' : '🌐 Bilingual'}
            </span>
            {coachMode && (
              <span className="px-2.5 py-1 rounded-xl bg-[#E5F6DF] text-[#1D5A20] border border-[#3A7D34]/50 font-fun font-bold text-xs">
                💡 Coach
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-fun font-bold px-2.5 py-1 rounded-lg bg-[#E5F6DF] text-[#1D5A20]">
              ✅ {examStats.answeredCount}/{questions.length}
            </span>
            <span className="text-xs font-fun font-bold px-2.5 py-1 rounded-lg bg-[#FEF08A] text-[#92400E]">
              🚩 {examStats.flaggedCount}
            </span>
            <span className="text-xs font-fun font-bold px-2.5 py-1 rounded-lg bg-[#F1F5F9] text-[#475569]">
              ⬜ {examStats.blankCount}
            </span>
            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="px-3.5 py-1.5 min-h-[38px] rounded-xl bg-[#EE7B24] hover:bg-[#D95B24] text-white font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] shadow-[2px_2px_0px_#1F2933] cursor-pointer inline-flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              {examLang === 'id' ? 'Kumpulkan Ujian' : 'Submit CBT'}
            </button>
          </div>
        </div>

        {/* Clean Inline Submit Confirmation Banner (Never window.confirm!) */}
        {showConfirmSubmit && (
          <div className="rounded-2xl border-[3px] border-[#EE7B24] bg-[#FFF8D6] p-4 sm:p-5 shadow-[4px_4px_0px_#1F2933] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="font-editorial font-extrabold text-lg text-[#1F2933]">
                🏁 {examLang === 'id' ? 'Siap Mengumpulkan Jawaban CBT?' : 'Ready to Submit Your Olympiad CBT?'}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#334155]">
                {examLang === 'id'
                  ? `Terjawab: ${examStats.answeredCount} • Ragu-Ragu: ${examStats.flaggedCount} • Kosong (0 poin): ${examStats.blankCount}. Skor dihitung +4 benar, −1 salah, 0 kosong!`
                  : `Answered: ${examStats.answeredCount} • Flagged: ${examStats.flaggedCount} • Blank (0 pts): ${examStats.blankCount}. Official +4 / −1 / 0 scoring applies!`}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowConfirmSubmit(false)}
                className="px-4 py-2 rounded-xl bg-white hover:bg-[#FAF5E8] font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer"
              >
                {examLang === 'id' ? 'Periksa Lagi' : 'Keep Checking'}
              </button>
              <button
                type="button"
                onClick={finalizeExam}
                className="px-4 py-2 rounded-xl bg-[#3A7D34] hover:bg-[#2B6229] text-white font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] shadow-[2px_2px_0px_#1F2933] cursor-pointer"
              >
                ✅ {examLang === 'id' ? 'Ya, Nilai Sekarang!' : 'Yes, Grade Now!'}
              </button>
            </div>
          </div>
        )}

        {/* Main 2-Column CBT Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Question Workspace */}
          <div className="lg:col-span-8 scrapbook-card rounded-3xl p-5 sm:p-7 bg-[#FFFDF7] space-y-5 min-w-0 max-w-full">
            {/* Badges Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-3 py-1 rounded-full bg-[#1F2933] text-[#FEF08A] font-fun font-bold text-xs">
                  {examLang === 'id' ? `Soal ${currentIdx + 1} / ${questions.length}` : `Q ${currentIdx + 1} / ${questions.length}`} • {q.code}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-fun font-bold border ${tierMeta.badgeClass}`}>
                  {tierMeta.emoji} {examLang === 'id' ? tierMeta.label.id : tierMeta.label.en}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-fun font-bold border ${catMeta.pillClass}`}>
                  {catMeta.emoji} {examLang === 'id' ? catMeta.label.id : catMeta.label.en}
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F1F5F9] border border-[#1F2933]/30 font-fun font-bold text-[11px] text-[#334155]">
                {q.format === 'short-answer'
                  ? examLang === 'id'
                    ? '✍️ Isian Singkat (+4 / −1 / 0)'
                    : '✍️ Short Answer (+4 / −1 / 0)'
                  : examLang === 'id'
                    ? '🔘 Pilihan Ganda (+4 / −1 / 0)'
                    : '🔘 Multiple Choice (+4 / −1 / 0)'}
              </span>
            </div>

            {/* Topic Tag */}
            <div className="text-xs font-fun font-bold text-[#D95B24]">
              📌 <Bi inline lang={examLang} text={q.topicTag} />
            </div>

            {/* Question Stem */}
            <h3 className="text-base sm:text-lg font-bold text-[#1F2933] leading-relaxed">
              <Bi lang={examLang} text={q.stem} idClassName="text-sm sm:text-base italic text-[#224E7A] mt-2 pt-2 border-t border-dashed border-[#1F2933]/15" />
            </h3>

            {/* Optional SVG Chart / Diagram */}
            {q.visualId && (
              <div className="min-w-0 max-w-full">
                <OsnQuestionVisual visualId={q.visualId} lang={examLang} />
              </div>
            )}

            {/* Optional Data Table */}
            {q.dataTable && (
              <div className="rounded-2xl border-2 border-[#1F2933] bg-white overflow-hidden max-w-full">
                <div className="px-4 py-2 bg-[#224E7A] text-white font-fun font-bold text-xs">
                  📊 <Bi inline lang={examLang} text={q.dataTable.caption} />
                </div>
                <div className="overflow-x-auto max-w-full">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#FAF5E8] border-b-2 border-[#1F2933]">
                        {q.dataTable.headers.map((h, i) => (
                          <th key={i} className="p-2.5 font-fun font-bold text-[#1F2933]">
                            <Bi inline lang={examLang} text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {q.dataTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-[#1F2933]/15 last:border-b-0 odd:bg-white even:bg-[#FFFDF7]">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={`p-2.5 ${cIdx === 0 ? 'font-bold text-[#1F2933]' : 'font-semibold text-[#334155]'}`}>
                              <Bi lang={examLang} text={cell} idClassName="text-[11px] italic text-[#475569]" />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Answer Controls: MCQ vs Short Answer */}
            {q.format === 'mcq' && q.options ? (
              <div className="space-y-2.5">
                {q.options.map((opt, oIdx) => {
                  const picked = currentAns === oIdx;
                  const letter = ['A', 'B', 'C', 'D'][oIdx];
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                      }}
                      className={`w-full p-3.5 min-h-[52px] rounded-2xl border-2 text-left cursor-pointer transition flex items-start gap-3 ${
                        picked
                          ? 'bg-[#E3F1FA] border-[#224E7A] ring-2 ring-[#224E7A]/30 shadow-[3px_3px_0px_#1F2933]'
                          : 'bg-white border-[#1F2933]/70 hover:bg-[#FFF8D6]'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg font-fun font-bold text-sm flex items-center justify-center shrink-0 border-2 border-[#1F2933] ${
                          picked ? 'bg-[#224E7A] text-white' : 'bg-[#FAF5E8] text-[#1F2933]'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#1F2933] leading-snug pt-0.5">
                        <Bi lang={examLang} text={opt} idClassName="text-xs italic text-[#475569] mt-0.5" />
                      </span>
                    </button>
                  );
                })}
                {isQuestionAnswered(currentAns) && (
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => {
                        const next = { ...prev };
                        delete next[q.id];
                        return next;
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F1F5F9] hover:bg-[#FEE2E2] text-[#475569] hover:text-[#991B1B] font-fun font-bold text-xs border border-[#1F2933]/30 cursor-pointer"
                  >
                    <Eraser className="w-3.5 h-3.5" />
                    {examLang === 'id' ? 'Kosongkan Jawaban (Hindari −1 poin)' : 'Clear Answer (Leave Blank = 0 pts)'}
                  </button>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-[#224E7A] bg-[#EEF6FA] p-4 space-y-2.5">
                <label className="block font-fun font-bold text-xs uppercase text-[#1D476E]">
                  ✍️{' '}
                  {q.shortAnswerType === 'text'
                    ? examLang === 'id'
                      ? 'Ketik Istilah Sains Singkat (1 Kata / Istilah):'
                      : 'Type Your Scientific Term (1 Word):'
                    : examLang === 'id'
                      ? 'Ketik Jawaban Angka Hasil Hitunganmu:'
                      : 'Type Your Calculated Numerical Answer:'}
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  <input
                    type="text"
                    inputMode={q.shortAnswerType === 'text' ? 'text' : 'decimal'}
                    value={typeof currentAns === 'string' ? currentAns : ''}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder={q.placeholder ? (examLang === 'id' ? q.placeholder.id : q.placeholder.en) : '0'}
                    className="flex-1 min-w-[160px] px-4 py-3 rounded-xl bg-white border-2 border-[#1F2933] font-fun font-bold text-lg text-[#1F2933] focus:outline-none focus:ring-2 focus:ring-[#EE7B24]"
                  />
                  {q.unitLabel && (
                    <span className="px-3.5 py-3 rounded-xl bg-[#224E7A] text-[#FEF08A] font-fun font-bold text-sm border-2 border-[#1F2933]">
                      {examLang === 'id' ? q.unitLabel.id : q.unitLabel.en}
                    </span>
                  )}
                  {isQuestionAnswered(currentAns) && (
                    <button
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => {
                          const next = { ...prev };
                          delete next[q.id];
                          return next;
                        });
                      }}
                      className="px-3 py-3 rounded-xl bg-white hover:bg-[#FEE2E2] border-2 border-[#1F2933] font-fun font-bold text-xs cursor-pointer"
                    >
                      ✖ {examLang === 'id' ? 'Hapus' : 'Clear'}
                    </button>
                  )}
                </div>
                <p className="text-[11px] font-semibold text-[#475569]">
                  {q.shortAnswerType === 'text'
                    ? examLang === 'id'
                      ? 'Tip OSN: Tidak sensitif huruf besar/kecil — istilah Bahasa Indonesia maupun Inggris yang baku sama-sama diterima!'
                      : 'Olympiad Tip: Case-insensitive — standard English or Indonesian scientific spelling is accepted!'
                    : examLang === 'id'
                      ? 'Tip OSN: Cukup ketik angkanya saja tanpa menulis ulang satuan.'
                      : 'Olympiad Tip: Type only the numeric value — the unit is already shown on the right.'}
                </p>
              </div>
            )}

            {/* Optional Coach Mode 3-Step Progressive Hint Drawer */}
            {coachMode && (
              <div className="rounded-2xl border-2 border-[#3A7D34] bg-[#E5F6DF]/70 p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-fun font-bold text-xs uppercase text-[#1D5A20] flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4" />
                    {examLang === 'id' ? 'Pelatih Olimpiade 3 Langkah' : '3-Step Olympiad Coach'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[1, 2, 3].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setCoachHintLevel((prev) => ({ ...prev, [q.id]: lvl }))}
                        className={`px-2.5 py-1 rounded-lg font-fun font-bold text-xs border border-[#1F2933] cursor-pointer ${
                          hintStepShown >= lvl ? 'bg-[#3A7D34] text-white' : 'bg-white hover:bg-[#FFF8D6]'
                        }`}
                      >
                        {lvl === 1
                          ? examLang === 'id' ? '1. Petunjuk' : '1. Hint'
                          : lvl === 2
                            ? examLang === 'id' ? '2. Langkah Hitung' : '2. Solution'
                            : examLang === 'id' ? '3. Trik OSN' : '3. OSN Trick'}
                      </button>
                    ))}
                  </div>
                </div>
                {hintStepShown >= 1 && (
                  <div className="rounded-xl bg-[#FFF8D6] border border-[#E5A910] p-2.5 text-xs font-semibold text-[#1F2933]">
                    <span className="font-fun font-bold text-[#9A6500] mr-1">💡 Step 1:</span>
                    <Bi inline lang={examLang} text={q.hintStep} />
                  </div>
                )}
                {hintStepShown >= 2 && (
                  <div className="rounded-xl bg-[#E3F1FA] border border-[#224E7A]/40 p-2.5 text-xs font-semibold text-[#1F2933]">
                    <span className="font-fun font-bold text-[#1D476E] mr-1">🧮 Step 2:</span>
                    <Bi inline lang={examLang} text={q.solutionStep} />
                  </div>
                )}
                {hintStepShown >= 3 && (
                  <div className="rounded-xl bg-white border border-[#3A7D34]/50 p-2.5 text-xs font-semibold text-[#1D5A20]">
                    <span className="font-fun font-bold mr-1">⚡ Step 3:</span>
                    <Bi inline lang={examLang} text={q.osnTrick} />
                  </div>
                )}
              </div>
            )}

            {/* Bottom Prev / Flag / Next Controls */}
            <div className="pt-3 border-t-2 border-dashed border-[#1F2933]/15 flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => {
                  playClickSound();
                  setCurrentIdx((i) => Math.max(0, i - 1));
                }}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-[#FAF5E8] disabled:opacity-40 font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer"
              >
                ← {examLang === 'id' ? 'Sebelumnya' : 'Previous'}
              </button>

              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
                }}
                className={`px-4 py-2.5 min-h-[44px] rounded-xl font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] cursor-pointer inline-flex items-center gap-1.5 transition ${
                  isFlagged ? 'bg-[#F7CB3D] text-[#1F2933] shadow-[2px_2px_0px_#1F2933]' : 'bg-[#FAF5E8] hover:bg-[#FFF8D6]'
                }`}
              >
                <Flag className="w-4 h-4" />
                {isFlagged
                  ? examLang === 'id' ? 'Ditandai Ragu-Ragu ✓' : 'Flagged for Review ✓'
                  : examLang === 'id' ? 'Tandai Ragu-Ragu' : 'Flag / Unsure'}
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
                  }}
                  className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#224E7A] hover:bg-[#193B5E] text-white font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] shadow-[2px_2px_0px_#1F2933] cursor-pointer"
                >
                  {examLang === 'id' ? 'Selanjutnya' : 'Next'} →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowConfirmSubmit(true)}
                  className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#3A7D34] hover:bg-[#2B6229] text-white font-fun font-bold text-xs sm:text-sm border-2 border-[#1F2933] shadow-[2px_2px_0px_#1F2933] cursor-pointer"
                >
                  🏁 {examLang === 'id' ? 'Selesai & Nilai' : 'Finish & Grade'}
                </button>
              )}
            </div>
          </div>

          {/* Right Sidebar: Puspresnas-Style CBT Number Navigator */}
          <div className="lg:col-span-4 lg:sticky lg:top-[146px] scrapbook-card rounded-3xl p-5 bg-[#FFFDF7] space-y-4 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className="font-editorial font-extrabold text-base text-[#1F2933]">
                🧭 {examLang === 'id' ? 'Navigasi Nomor CBT' : 'CBT Question Map'}
              </h4>
              <button
                type="button"
                onClick={() => setPhase('lobby')}
                className="text-xs font-fun font-bold text-[#991B1B] hover:underline cursor-pointer"
              >
                {examLang === 'id' ? 'Batal' : 'Exit'}
              </button>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
              {questions.map((item, idx) => {
                const isAns = isQuestionAnswered(answers[item.id]);
                const isFlg = !!flagged[item.id];
                const isCurr = idx === currentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setCurrentIdx(idx);
                    }}
                    className={`relative h-10 rounded-xl font-fun font-bold text-xs border-2 cursor-pointer transition ${
                      isFlg
                        ? 'bg-[#F7CB3D] text-[#1F2933] border-[#B45309]'
                        : isAns
                          ? 'bg-[#3A7D34] text-white border-[#14532D]'
                          : 'bg-[#FAF5E8] text-[#334155] border-[#1F2933]/40 hover:bg-[#FFF0DB]'
                    } ${isCurr ? 'ring-3 ring-[#224E7A] scale-105' : ''}`}
                  >
                    {idx + 1}
                    {isFlg && (
                      <span className="absolute -top-1.5 -right-1 text-[10px]" aria-hidden="true">
                        🚩
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Color Legend */}
            <div className="grid grid-cols-3 gap-1.5 text-[11px] font-fun font-bold pt-2 border-t border-dashed border-[#1F2933]/15">
              <div className="flex items-center gap-1">
                <span className="w-3.5 h-3.5 rounded bg-[#3A7D34] inline-block" />
                {examLang === 'id' ? 'Terjawab' : 'Answered'}
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3.5 h-3.5 rounded bg-[#F7CB3D] border border-[#B45309] inline-block" />
                {examLang === 'id' ? 'Ragu' : 'Flagged'}
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3.5 h-3.5 rounded bg-[#FAF5E8] border border-[#1F2933]/40 inline-block" />
                {examLang === 'id' ? 'Kosong (0)' : 'Blank (0)'}
              </div>
            </div>

            <div className="rounded-xl bg-[#EEF6FA] border border-[#224E7A]/30 p-3 text-[11px] font-semibold text-[#1D476E]">
              ⚡ {examLang === 'id'
                ? 'Skor OSN: +4 Benar • −1 Salah • 0 Kosong. Kosongkan soal yang tidak yakin!'
                : 'OSN Scoring: +4 Correct • −1 Wrong • 0 Blank. Strategic skipping saves points!'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PHASE 3: OLYMPIAD MEDAL REPORT & 3-STEP COACH SOLUTION REVIEW
  // =========================================================================
  if (phase === 'results' && lastRecord) {
    const medalInfo = MEDAL_META[lastRecord.medal];
    const pctPoints = Math.max(0, Math.round((lastRecord.points / lastRecord.maxPoints) * 100));
    const elapsedSeconds = Math.max(1, initialSeconds - secondsLeft);
    const weakDomain = [...domainStats]
      .filter((d) => d.total > 0)
      .sort((a, b) => a.pct - b.pct)[0];

    const filteredReview = questions.filter((q) => {
      const a = answers[q.id];
      const answered = isQuestionAnswered(a);
      const ok = isQuestionCorrect(q, a);
      if (reviewFilter === 'correct') return answered && ok;
      if (reviewFilter === 'wrong') return answered && !ok;
      if (reviewFilter === 'blank') return !answered;
      return true;
    });

    return (
      <div className="space-y-6 min-w-0">
        {/* Medal Celebration Banner */}
        <div className={`rounded-3xl border-[3px] ${medalInfo.border} ${medalInfo.bannerBg} p-6 sm:p-8 shadow-[6px_7px_0px_#1F2933] text-center space-y-3`}>
          <div className="text-5xl sm:text-6xl">{medalInfo.emoji}</div>
          <div className="inline-block px-4 py-1 rounded-full bg-[#1F2933] text-[#FEF08A] font-fun font-bold text-xs">
            +{lastXpAwarded} XP • {formatTimer(elapsedSeconds)} {examLang === 'id' ? 'terpakai' : 'used'}
          </div>
          <h2 className="text-2xl sm:text-4xl font-editorial font-extrabold text-[#1F2933]">
            <Bi lang={examLang} text={medalInfo.label} idClassName="text-lg italic mt-1" />
          </h2>

          {/* Score Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-2">
            <div className="rounded-2xl bg-[#FFFDF7] border-2 border-[#1F2933] p-3">
              <div className="font-editorial font-extrabold text-2xl sm:text-3xl text-[#1D476E]">
                {lastRecord.points >= 0 ? `+${lastRecord.points}` : lastRecord.points}
                <span className="text-sm font-fun text-[#64748B]">/{lastRecord.maxPoints}</span>
              </div>
              <div className="text-xs font-fun font-bold text-[#334155]">
                {examLang === 'id' ? `Skor OSN (${pctPoints}%)` : `OSN Points (${pctPoints}%)`}
              </div>
            </div>
            <div className="rounded-2xl bg-[#E5F6DF] border-2 border-[#3A7D34] p-3">
              <div className="font-editorial font-extrabold text-2xl sm:text-3xl text-[#1D5A20]">
                {lastRecord.correct}
                <span className="text-xs font-fun ml-1">(+{lastRecord.correct * 4})</span>
              </div>
              <div className="text-xs font-fun font-bold text-[#1D5A20]">
                ✅ {examLang === 'id' ? 'Benar (+4)' : 'Correct (+4)'}
              </div>
            </div>
            <div className="rounded-2xl bg-[#FEE2E2] border-2 border-[#DC2626] p-3">
              <div className="font-editorial font-extrabold text-2xl sm:text-3xl text-[#991B1B]">
                {lastRecord.wrong}
                <span className="text-xs font-fun ml-1">(−{lastRecord.wrong})</span>
              </div>
              <div className="text-xs font-fun font-bold text-[#991B1B]">
                ❌ {examLang === 'id' ? 'Salah (−1)' : 'Wrong (−1)'}
              </div>
            </div>
            <div className="rounded-2xl bg-white border-2 border-[#475569] p-3">
              <div className="font-editorial font-extrabold text-2xl sm:text-3xl text-[#334155]">
                {lastRecord.blank}
                <span className="text-xs font-fun ml-1">(0)</span>
              </div>
              <div className="text-xs font-fun font-bold text-[#475569]">
                ⬜ {examLang === 'id' ? 'Kosong (0)' : 'Blank (0)'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startExam(selectedPkg, activeDomain)}
              className="px-5 py-2.5 rounded-2xl bg-[#1F2933] hover:bg-[#224E7A] text-white font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#EE7B24] cursor-pointer inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              {examLang === 'id' ? 'Ulangi Paket Ini' : 'Retry This Package'}
            </button>
            <button
              type="button"
              onClick={() => setPhase('lobby')}
              className="px-5 py-2.5 rounded-2xl bg-[#FFFDF7] hover:bg-[#FAF5E8] text-[#1F2933] font-fun font-bold text-sm border-2 border-[#1F2933] shadow-[3px_3px_0px_#1F2933] cursor-pointer inline-flex items-center gap-2"
            >
              <Medal className="w-4 h-4" />
              {examLang === 'id' ? 'Pilih Paket OSN Lain' : 'Choose Another Package'}
            </button>
            <button
              type="button"
              onClick={onExitArena}
              className="px-4 py-2.5 rounded-2xl bg-white/80 hover:bg-white text-[#1F2933] font-fun font-bold text-sm border-2 border-[#1F2933] cursor-pointer"
            >
              ← {examLang === 'id' ? 'Menu Test Arena' : 'Test Arena Menu'}
            </button>
          </div>
        </div>

        {/* 4-Domain Diagnostic Breakdown */}
        <div className="scrapbook-card rounded-3xl p-5 sm:p-6 bg-[#FFFDF7] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-editorial font-extrabold text-[#1F2933] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#EE7B24]" />
              {examLang === 'id' ? 'Diagnostik Kesiapan OSN per Bidang' : 'Olympiad Readiness by Science Domain'}
            </h3>
            {weakDomain && weakDomain.pct < 80 && (
              <span className="px-3 py-1 rounded-full bg-[#FFF0DB] text-[#9A3412] border border-[#EE7B24] font-fun font-bold text-xs">
                🎯 {examLang === 'id' ? 'Fokus Poles:' : 'Priority Focus:'}{' '}
                {examLang === 'id' ? OSN_CATEGORY_META[weakDomain.cat].label.id : OSN_CATEGORY_META[weakDomain.cat].label.en} ({weakDomain.pct}%)
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {domainStats
              .filter((d) => d.total > 0)
              .map((d) => {
                const meta = OSN_CATEGORY_META[d.cat];
                return (
                  <div key={d.cat} className="rounded-2xl border-2 border-[#1F2933]/30 bg-[#FAF5E8] p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-xs font-fun font-bold">
                      <span>
                        {meta.emoji} {examLang === 'id' ? meta.label.id : meta.label.en}
                      </span>
                      <span className="text-[#1D476E]">{d.pct}%</span>
                    </div>
                    <div className="h-3 rounded-full bg-white border border-[#1F2933]/30 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          d.pct >= 80 ? 'bg-[#3A7D34]' : d.pct >= 50 ? 'bg-[#F59E0B]' : 'bg-[#DC2626]'
                        }`}
                        style={{ width: `${d.pct}%` }}
                      />
                    </div>
                    <div className="text-[11px] font-semibold text-[#475569]">
                      {d.correct} / {d.total} {examLang === 'id' ? 'soal benar' : 'correct'}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* 3-Step Olympiad Coach Solution Review */}
        <div className="scrapbook-card rounded-3xl p-5 sm:p-6 bg-[#FFFDF7] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-editorial font-extrabold text-[#1F2933]">
              📚 {examLang === 'id' ? 'Pembahasan 3 Langkah Ala Pelatih OSN' : '3-Step Olympiad Coach Solution Review'}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: examLang === 'id' ? `Semua (${questions.length})` : `All (${questions.length})` },
                  { id: 'wrong', label: `❌ ${examLang === 'id' ? 'Salah' : 'Wrong'} (${lastRecord.wrong})` },
                  { id: 'blank', label: `⬜ ${examLang === 'id' ? 'Kosong' : 'Blank'} (${lastRecord.blank})` },
                  { id: 'correct', label: `✅ ${examLang === 'id' ? 'Benar' : 'Correct'} (${lastRecord.correct})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReviewFilter(f.id)}
                  className={`px-3 py-1.5 rounded-xl font-fun font-bold text-xs border-2 border-[#1F2933] cursor-pointer ${
                    reviewFilter === f.id ? 'bg-[#224E7A] text-white' : 'bg-[#FAF5E8] hover:bg-[#FFF0DB]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredReview.map((q) => {
              const userAns = answers[q.id];
              const answered = isQuestionAnswered(userAns);
              const correct = isQuestionCorrect(q, userAns);
              const delta = !answered ? '0' : correct ? '+4' : '−1';
              const deltaClass = !answered
                ? 'bg-[#F1F5F9] text-[#475569] border-[#64748B]'
                : correct
                  ? 'bg-[#E5F6DF] text-[#1D5A20] border-[#3A7D34]'
                  : 'bg-[#FEE2E2] text-[#991B1B] border-[#DC2626]';

              const officialAnsText =
                q.format === 'mcq' && q.options && q.correctIndex !== undefined
                  ? `${['A', 'B', 'C', 'D'][q.correctIndex]}. ${examLang === 'id' ? q.options[q.correctIndex].id : q.options[q.correctIndex].en}`
                  : `${q.acceptedAnswers?.[0] || ''} ${q.unitLabel ? (examLang === 'id' ? q.unitLabel.id : q.unitLabel.en) : ''}`;

              const studentAnsText = !answered
                ? examLang === 'id' ? 'Tidak dijawab (Kosong)' : 'Left Blank (Strategic Skip)'
                : q.format === 'mcq' && q.options && typeof userAns === 'number'
                  ? `${['A', 'B', 'C', 'D'][userAns]}. ${examLang === 'id' ? q.options[userAns].id : q.options[userAns].en}`
                  : `${userAns} ${q.unitLabel ? (examLang === 'id' ? q.unitLabel.id : q.unitLabel.en) : ''}`;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border-2 border-[#1F2933] bg-[#FAF5E8]/60 p-4 sm:p-5 space-y-3 min-w-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#1F2933] text-[#FEF08A] font-fun font-bold text-xs">
                        {q.code}
                      </span>
                      <span className="text-xs font-fun font-bold text-[#D95B24]">
                        <Bi inline lang={examLang} text={q.topicTag} />
                      </span>
                    </div>
                    <span className={`px-3 py-0.5 rounded-full font-fun font-bold text-xs border-2 ${deltaClass}`}>
                      {correct ? <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" /> : answered ? <XCircle className="w-3.5 h-3.5 inline mr-1" /> : null}
                      {delta} {examLang === 'id' ? 'poin' : 'pts'}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-[#1F2933]">
                    <Bi lang={examLang} text={q.stem} idClassName="text-xs italic text-[#475569] mt-1" />
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold">
                    <div className={`rounded-xl border p-2.5 ${deltaClass}`}>
                      <span className="font-fun font-bold block mb-0.5">
                        {examLang === 'id' ? 'Jawabanmu:' : 'Your Answer:'}
                      </span>
                      {studentAnsText}
                    </div>
                    <div className="rounded-xl border border-[#3A7D34] bg-[#E5F6DF] text-[#1D5A20] p-2.5">
                      <span className="font-fun font-bold block mb-0.5">
                        ✅ {examLang === 'id' ? 'Kunci Resmi OSN:' : 'Official Answer:'}
                      </span>
                      {officialAnsText}
                    </div>
                  </div>

                  {/* 3-Step Coach Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs font-semibold">
                    <div className="rounded-xl bg-[#FFF8D6] border border-[#E5A910] p-3">
                      <div className="font-fun font-bold text-[#9A6500] mb-1">
                        1️⃣ {examLang === 'id' ? 'Petunjuk Konsep' : 'Concept Clue'}
                      </div>
                      <Bi lang={examLang} text={q.hintStep} idClassName="italic text-[#475569] mt-1" />
                    </div>
                    <div className="rounded-xl bg-[#E3F1FA] border border-[#224E7A]/50 p-3">
                      <div className="font-fun font-bold text-[#1D476E] mb-1">
                        2️⃣ {examLang === 'id' ? 'Langkah Penyelesaian' : 'Step-by-Step Solution'}
                      </div>
                      <Bi lang={examLang} text={q.solutionStep} idClassName="italic text-[#475569] mt-1" />
                    </div>
                    <div className="rounded-xl bg-[#E5F6DF] border border-[#3A7D34]/50 p-3">
                      <div className="font-fun font-bold text-[#1D5A20] mb-1">
                        3️⃣ {examLang === 'id' ? 'Trik Cepat OSN' : 'Fast OSN Trick'}
                      </div>
                      <Bi lang={examLang} text={q.osnTrick} idClassName="italic text-[#475569] mt-1" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return null;
};
