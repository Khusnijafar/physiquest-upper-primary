import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { CHAPTERS_IPAS_NEW_1 } from './chaptersIpasNew1';
import { CHAPTERS_IPAS_NEW_2 } from './chaptersIpasNew2';
import { ENGLISH_VIDEO_ANSWERS, INDONESIAN_CHAPTER_VIDEOS } from './indonesianVideos';
import { Chapter, GradeLevel, IpasStrand, QuizQuestion } from '../types/curriculum';

const rawChapters: Chapter[] = [
  ...CHAPTERS_IPAS_NEW_1,
  ...CHAPTERS_PART_1,
  ...CHAPTERS_IPAS_NEW_2,
  ...CHAPTERS_PART_2,
].sort((a, b) => a.number - b.number);

// Automatically upgrade every chapter image path to optimized .webp AND attach each chapter's
// verified Bahasa Indonesia YouTube video + self-check model answers for all 36 videos!
export const CHAPTERS: Chapter[] = rawChapters.map((ch) => {
  const webpImage = ch.image.replace(/\.(jpg|jpeg|png|svg)$/i, '.webp');
  const idVideo = INDONESIAN_CHAPTER_VIDEOS[ch.id];
  const enrichedEnVideos = ch.videos.map((v) => ({
    ...v,
    videoLang: 'en' as const,
    watchAnswers: v.watchAnswers || ENGLISH_VIDEO_ANSWERS[v.id],
  }));
  return {
    ...ch,
    image: webpImage,
    videos: idVideo ? [idVideo, ...enrichedEnVideos] : enrichedEnVideos,
  };
});

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = CHAPTERS.flatMap((c) => c.quiz);

export const getChapterById = (id: string): Chapter | undefined =>
  CHAPTERS.find((c) => c.id === id);

export const GRADE_META: Record<
  GradeLevel,
  { label: { en: string; id: string }; phase: { en: string; id: string }; emoji: string; color: string; bg: string }
> = {
  4: {
    label: { en: 'Grade 4', id: 'Kelas 4 SD' },
    phase: { en: 'Fase B • Cambridge Stage 4', id: 'Fase B • Cambridge Stage 4' },
    emoji: '🌱',
    color: '#3A7D34',
    bg: 'bg-[#E5F6DF] text-[#1D5A20] border-[#3A7D34]',
  },
  5: {
    label: { en: 'Grade 5', id: 'Kelas 5 SD' },
    phase: { en: 'Fase C • Cambridge Stage 5', id: 'Fase C • Cambridge Stage 5' },
    emoji: '🧭',
    color: '#EE7B24',
    bg: 'bg-[#FFF0DB] text-[#B84710] border-[#EE7B24]',
  },
  6: {
    label: { en: 'Grade 6', id: 'Kelas 6 SD' },
    phase: { en: 'Fase C • Cambridge Stage 6', id: 'Fase C • Cambridge Stage 6' },
    emoji: '🚀',
    color: '#224E7A',
    bg: 'bg-[#E3F1FA] text-[#1D476E] border-[#224E7A]',
  },
};

export const STRAND_META: Record<
  IpasStrand,
  { label: { en: string; id: string }; emoji: string; pillClass: string }
> = {
  biology: {
    label: { en: 'Biology (IPA Hayati)', id: 'Biologi (IPA Hayati)' },
    emoji: '🌿',
    pillClass: 'bg-[#E5F6DF] text-[#1D5A20] border-[#3A7D34]',
  },
  'matter-earth': {
    label: { en: 'Matter & Space (Zat & Bumi)', id: 'Materi, Bumi & Antariksa' },
    emoji: '🧪',
    pillClass: 'bg-[#E3F1FA] text-[#1D476E] border-[#2B6CB0]',
  },
  physics: {
    label: { en: 'Physics (IPA Fisika)', id: 'Fisika (IPA)' },
    emoji: '⚡',
    pillClass: 'bg-[#FFF3CC] text-[#8E5300] border-[#E5A910]',
  },
  social: {
    label: { en: 'Social & Culture (IPS)', id: 'IPS (Sosial, Budaya & Sejarah)' },
    emoji: '🌏',
    pillClass: 'bg-[#FFF0DB] text-[#B84710] border-[#D95B24]',
  },
};
