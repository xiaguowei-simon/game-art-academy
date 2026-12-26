export type EntityKind =
  | 'history'
  | 'game'
  | 'creator'
  | 'genre'
  | 'design'
  | 'hardware'
  | 'company'
  | 'industry'
  | 'case-study'
  | 'video';

export type ArtworkTheme =
  | 'oscilloscope'
  | 'arcade-neon'
  | 'pixel-famicom'
  | 'sixteen-bit'
  | 'lowpoly-3d'
  | 'western-frontier'
  | 'metropolis-noir'
  | 'vice-sunset'
  | 'gothic-souls'
  | 'cyber-dystopia'
  | 'scifi-citadel'
  | 'fantasy-realm'
  | 'indie-poetic'
  | 'hardware-blueprint'
  | 'museum-classic';

export interface ReferenceLink {
  title: string;
  source: string;
  url: string;
  note?: string;
}

export interface HistoryEra {
  id: string;
  order: number;
  code: string;
  title: string;
  englishTitle: string;
  years: string;
  subtitle: string;
  theme: ArtworkTheme;
  accentColor: string;
  readingMinutes: number;
  summary: string;
  historicalBackground: string;
  techChanges: string;
  culturalShift: string;
  keyTopics: {
    heading: string;
    body: string;
  }[];
  representativeGameIds: string[];
  keyCompanyIds: string[];
  keyCreatorIds: string[];
  lastingImpact: string;
  reflectionQuestions: string[];
  references: ReferenceLink[];
}

export type GameCategory =
  | 'early-arcade'
  | 'nintendo'
  | 'japanese-action-rpg'
  | 'western-classic'
  | 'rockstar'
  | 'modern-and-indie';

export interface GameDossier {
  id: string;
  catalogNumber: string;
  title: string;
  chineseTitle: string;
  releaseYear: number;
  releaseDetails: string; // e.g., "1985年9月13日（日本 FC 首发）；1985年10月（北美 NES）"
  developer: string;
  publisher: string;
  category: GameCategory;
  isRockstarSpotlight?: boolean;
  genres: string[];
  genreIds: string[];
  initialPlatforms: string[];
  eraId: string;
  theme: ArtworkTheme;
  accentColor: string;
  tagline: string;
  birthContext: string;
  coreGameplay: string;
  worldAndStory: string; // spoiler-free
  artAndAudio: string;
  innovations: string;
  historicalImpact: string;
  whyStillRelevant: string;
  companyIds: string[];
  creatorIds: string[];
  relatedGameIds: string[];
  relatedCaseStudyIds?: string[];
  references: ReferenceLink[];
}

export type CreatorRegion = 'japan' | 'western-global';

export interface CreatorDossier {
  id: string;
  name: string;
  chineseName: string;
  lifespan: string;
  nationality: string;
  region: CreatorRegion;
  roles: string[]; // Explicitly distinct: 导演 / 制作人 / 编剧 / 程序员 / 创始人 / 原著作家
  primaryAffiliations: string;
  theme: ArtworkTheme;
  accentColor: string;
  epithet: string;
  biography: string;
  industryEntry: string;
  creativePhilosophy: string;
  contributions: string;
  roleClarification: string; // Clarifies exact role without conflating producer/director/writer/founder
  notableGameIds: string[];
  companyIds: string[];
  interviewsAndTalks: ReferenceLink[];
}

export type GenreFamily =
  | 'action'
  | 'rpg'
  | 'shooter'
  | 'strategy'
  | 'adventure-narrative'
  | 'simulation'
  | 'sandbox-openworld'
  | 'competitive-sports';

export interface GenreEntry {
  id: string;
  family: GenreFamily;
  familyLabel: string;
  name: string;
  englishName: string;
  shortTag: string;
  definition: string;
  origin: string;
  history: string;
  coreMechanics: string[];
  differencesFromSimilar: string;
  classicCaseAnalysis: string;
  modernTrends: string;
  representativeGameIds: string[];
}

export interface ConfusableComparison {
  id: string;
  title: string;
  leftConcept: string;
  rightConcept: string;
  coreDifference: string;
  examples: string;
  commonMisconception: string;
}

export interface DesignArtChapter {
  id: string;
  order: number;
  code: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  theme: ArtworkTheme;
  accentColor: string;
  readingMinutes: number;
  introduction: string;
  sections: {
    id: string;
    title: string;
    body: string;
    keyTakeaway: string;
  }[];
  featuredArtworkAnalyses: {
    gameId: string;
    gameName: string;
    lens: string;
    analysis: string;
  }[];
  reflectionPrompt: string;
  references: ReferenceLink[];
}

export type HardwareMaker = 'nintendo' | 'sony' | 'microsoft' | 'pc';

export interface HardwarePlatform {
  id: string;
  maker: HardwareMaker;
  makerLabel: string;
  name: string;
  chineseName: string;
  generation: string;
  releaseYear: number;
  releaseDetails: string;
  background: string;
  coreTech: string;
  hardwareTraits: string;
  commercialAndImpact: string;
  deltaFromPredecessor: string;
  flagshipGameIds: string[];
  companyId?: string;
}

export interface CompanyDossier {
  id: string;
  order: number;
  name: string;
  chineseName: string;
  country: string;
  foundedYear: number;
  isFlagshipSpotlight?: boolean;
  entityType: string; // e.g., "第一方硬件商、发行商与开发商" / "发行商与多工作室研发集团（母公司：Take-Two Interactive）"
  parentCompany: string;
  theme: ArtworkTheme;
  accentColor: string;
  tagline: string;
  foundingBackground: string;
  foundersAndKeyFigures: string;
  timeline: {
    year: string;
    event: string;
  }[];
  turningPoints: string;
  studiosAndStructure: string; // Explicitly separates parent/publisher/subsidiary/dev studios
  signatureStyle: string;
  industryContributions: string;
  businessModelAndPosition: string;
  controversiesAndChallenges: string;
  futureDirection: string;
  specialDeepDive?: {
    title: string;
    sections: {
      heading: string;
      content: string;
    }[];
  };
  notableGameIds: string[];
  creatorIds: string[];
  caseStudyIds: string[];
  references: ReferenceLink[];
}

export interface IndustryModule {
  id: string;
  order: number;
  code: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  readingMinutes: number;
  overview: string;
  sections: {
    id: string;
    title: string;
    body: string;
    dataCitation?: string; // Explicit year + public source for any figures
  }[];
  keyTakeaways: string[];
  references: ReferenceLink[];
}

export interface CaseStudy {
  id: string;
  order: number;
  code: string;
  title: string;
  subtitle: string;
  theme: ArtworkTheme;
  accentColor: string;
  readingMinutes: number;
  background: string;
  coreQuestion: string;
  designAnalysis: string;
  techAnalysis: string;
  artAnalysis: string;
  industryImpact: string;
  keyLessons: string[];
  relatedGameIds: string[];
  relatedCompanyIds: string[];
  relatedCreatorIds: string[];
  references: ReferenceLink[];
}

export interface VideoResource {
  id: string;
  title: string;
  chineseTitle: string;
  creatorOrChannel: string;
  platform: 'YouTube' | 'GDC Vault' | 'Official';
  category:
    | 'documentary'
    | 'creator-interview'
    | 'gdc-talk'
    | 'history-essay'
    | 'design-analysis'
    | 'making-of'
    | 'music-and-art';
  categoryLabel: string;
  duration: string;
  language: string;
  summary: string;
  whyWatch: string;
  linkedAcademyPath: string;
  linkedAcademyLabel: string;
  url: string;
  youtubeId?: string;
  embedAllowed?: boolean;
  relatedGameIds?: string[];
  relatedCompanyIds?: string[];
}

export interface StudyBookmark {
  key: string; // `${kind}:${id}`
  kind: EntityKind;
  id: string;
  title: string;
  subtitle: string;
  route: string;
  savedAt: string;
}

export interface StudyNote {
  key: string; // `${kind}:${id}`
  kind: EntityKind;
  id: string;
  title: string;
  route: string;
  content: string;
  updatedAt: string;
}

export interface RecentVisit {
  key: string;
  kind: EntityKind;
  id: string;
  title: string;
  subtitle: string;
  route: string;
  visitedAt: string;
  scrollPercent?: number;
}

export type FontScale = 'sm' | 'md' | 'lg' | 'xl';

export interface LearningStoreState {
  version: number;
  readItems: Record<string, string>; // key -> ISO timestamp
  bookmarks: Record<string, StudyBookmark>;
  notes: Record<string, StudyNote>;
  recentVisits: RecentVisit[];
  readingPrefs: {
    fontScale: FontScale;
    focusMode: boolean;
  };
}
