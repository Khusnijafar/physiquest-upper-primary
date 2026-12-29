export type LangMode = 'bilingual' | 'id' | 'en';
export type GradeLevel = 4 | 5 | 6;
export type IpasStrand = 'physics' | 'biology' | 'matter-earth' | 'social';

export interface BiText {
  en: string;
  id: string;
}

export interface VideoLesson {
  id: string;
  youtubeId: string;
  videoLang?: 'en' | 'id';
  title: BiText;
  channel: string;
  duration: string;
  summary: BiText;
  watchQuestions: BiText[];
  watchAnswers?: BiText[];
}

export interface QuickCheck {
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}

export interface ConceptKeyPoint {
  emoji: string;
  label: BiText;
  detail: BiText;
}

export interface ConceptComparisonTable {
  title?: BiText;
  headers: BiText[];
  rows: BiText[][];
}

export interface ConceptMisconception {
  myth: BiText;
  truth: BiText;
}

export interface ConceptMiniActivity {
  title: BiText;
  materials?: BiText;
  steps: BiText[];
}

export interface ConceptCard {
  id: string;
  title: BiText;
  badge: BiText;
  standardTag?: BiText;
  diagramId?: string;
  body: BiText;
  keyPoints?: ConceptKeyPoint[];
  comparisonTable?: ConceptComparisonTable;
  misconceptionAlert?: ConceptMisconception;
  miniActivity?: ConceptMiniActivity;
  realWorldExample: BiText;
  funFact: BiText;
  quickCheck?: QuickCheck;
}

export interface FairTestGuide {
  investigationTitle: BiText;
  question: BiText;
  changeVar: BiText;      // Independent variable
  measureVar: BiText;     // Dependent variable
  keepSameVars: BiText[]; // Controlled variables
  predictionPrompt: BiText;
  conclusion: BiText;
}

export interface VocabTerm {
  termEn: string;
  termId: string;
  pronunciation: string;
  definition: BiText;
  example: BiText;
  emoji: string;
}

export interface QuizQuestion {
  id: string;
  chapterId: string;
  type: 'concept' | 'cambridge-enquiry' | 'application';
  difficulty: 'Explorer' | 'Scientist' | 'Master';
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}

export interface TrueFalseItem {
  id: string;
  statement: BiText;
  isTrue: boolean;
  explanation: BiText;
}

export interface MatchPair {
  id: string;
  left: BiText;
  right: BiText;
}

export interface Chapter {
  id: string;
  number: number;
  grade: GradeLevel;
  strand: IpasStrand;
  slug: string;
  title: BiText;
  subtitle: BiText;
  gradeTag: BiText;
  merdekaRef: BiText;
  cambridgeRef: BiText;
  image: string;
  themeColor: string;
  accentBg: string;
  badgeBg: string;
  emoji: string;
  learningGoals: BiText[];
  concepts: ConceptCard[];
  videos: VideoLesson[];
  fairTest: FairTestGuide;
  vocab: VocabTerm[];
  quiz: QuizQuestion[];
  trueFalse: TrueFalseItem[];
  matchPairs: MatchPair[];
}

export interface FairTestChallenge {
  id: string;
  chapterId: string;
  title: BiText;
  scenario: BiText;
  question: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
  enquirySkill: BiText;
}

export interface MythBusterItem {
  id: string;
  chapterId: string;
  claim: BiText;
  isFact: boolean;
  reveal: BiText;
}

export interface BadgeDef {
  id: string;
  title: BiText;
  desc: BiText;
  emoji: string;
  color: string;
}

export interface ExplorerAvatar {
  id: string;
  emoji: string;
  minXp: number;
  title: BiText;
  tagline: BiText;
  bg: string;
}

export interface SequencingStep {
  id: string;
  emoji: string;
  text: BiText;
}

export interface SequencingChallenge {
  id: string;
  grade: GradeLevel;
  strand: IpasStrand;
  title: BiText;
  prompt: BiText;
  steps: SequencingStep[]; // Stored in the exact CORRECT order
  explanation: BiText;
}

export interface MatchBlitzRound {
  id: string;
  gradeTag: BiText;
  title: BiText;
  emoji: string;
  pairs: MatchPair[];
}

export type OsnCategory = 'biology' | 'chemistry' | 'physics' | 'earth-enquiry';
export type OsnTier = 'kabupaten' | 'provinsi' | 'nasional-imso';
export type OsnQuestionFormat = 'mcq' | 'short-answer';
export type OsnShortAnswerType = 'number' | 'text';
export type OsnTrackMode = 'osn-id' | 'imso-en' | 'bilingual';
export type OsnMedal = 'gold' | 'silver' | 'bronze' | 'participant';

export interface OsnDataTable {
  caption: BiText;
  headers: BiText[];
  rows: BiText[][];
}

export interface OsnQuestion {
  id: string;
  code: string;
  category: OsnCategory;
  tier: OsnTier;
  format: OsnQuestionFormat;
  shortAnswerType?: OsnShortAnswerType;
  topicTag: BiText;
  stem: BiText;
  visualId?: string;
  dataTable?: OsnDataTable;
  options?: BiText[];
  correctIndex?: number;
  acceptedAnswers?: string[];
  unitLabel?: BiText;
  placeholder?: BiText;
  hintStep: BiText;
  solutionStep: BiText;
  osnTrick: BiText;
}

export interface OsnBestRecord {
  points: number;
  maxPoints: number;
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  medal: OsnMedal;
  track: OsnTrackMode;
}

export interface UserProgress {
  xp: number;
  completedChapters: string[];
  watchedVideos: string[];
  labsTried: string[];
  chapterQuizBest: Record<string, { score: number; total: number }>;
  chapterTFBest: Record<string, { score: number; total: number }>;
  chapterMatchDone: string[];
  megaExamBest: { score: number; total: number } | null;
  fairTestBest: { score: number; total: number } | null;
  lightningHighScore: number;
  mythsSolved: string[];
  masteredVocab: string[];
  // Paket B + E Gamification & Guided Lab Quest tracking
  streakDays: number;
  lastActiveDate: string | null;
  dailyQuestDoneDate: string | null;
  selectedAvatarId: string;
  completedLabQuests: string[];
  sequencingDone: string[];
  matchBlitzHighScore: number;
  // Paket OSN-1 Olympiad CBT tracking
  osnBestScore?: OsnBestRecord | null;
  osnAttempts?: number;
}
