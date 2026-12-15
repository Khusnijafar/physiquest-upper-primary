import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { Chapter, QuizQuestion } from '../types/curriculum';

export const CHAPTERS: Chapter[] = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = CHAPTERS.flatMap((c) => c.quiz);

export const getChapterById = (id: string): Chapter | undefined =>
  CHAPTERS.find((c) => c.id === id);
