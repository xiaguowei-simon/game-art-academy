import { arcadeAndNintendoGames } from './games/arcadeAndNintendo';
import { japaneseActionRpgGames } from './games/japaneseActionRpg';
import { westernAndRockstarGames } from './games/westernAndRockstar';
import { modernAndIndieGames } from './games/modernAndIndie';
import { historyEras } from './history';
import { companiesData } from './companies';
import { creatorsData } from './creators';
import { genresData, confusableGenreComparisons } from './genres';
import { designArtChapters } from './designArt';
import { hardwarePlatforms } from './hardware';
import { industryModules } from './industry';
import { caseStudiesData } from './caseStudies';
import { videoResources } from './videos';
import type {
  GameDossier,
  HistoryEra,
  CompanyDossier,
  CreatorDossier,
  GenreEntry,
  DesignArtChapter,
  HardwarePlatform,
  IndustryModule,
  CaseStudy,
  VideoResource,
} from '../types/museum';

export const allGames: GameDossier[] = [
  ...arcadeAndNintendoGames,
  ...japaneseActionRpgGames,
  ...westernAndRockstarGames,
  ...modernAndIndieGames,
];

export {
  historyEras,
  companiesData,
  creatorsData,
  genresData,
  confusableGenreComparisons,
  designArtChapters,
  hardwarePlatforms,
  industryModules,
  caseStudiesData,
  videoResources,
};

// Fast lookup maps for O(1) cross-linking across the entire museum
export const gameById = new Map<string, GameDossier>(allGames.map((g) => [g.id, g]));
export const historyById = new Map<string, HistoryEra>(historyEras.map((h) => [h.id, h]));
export const companyById = new Map<string, CompanyDossier>(companiesData.map((c) => [c.id, c]));
export const creatorById = new Map<string, CreatorDossier>(creatorsData.map((c) => [c.id, c]));
export const genreById = new Map<string, GenreEntry>(genresData.map((g) => [g.id, g]));
export const designArtById = new Map<string, DesignArtChapter>(designArtChapters.map((d) => [d.id, d]));
export const hardwareById = new Map<string, HardwarePlatform>(hardwarePlatforms.map((h) => [h.id, h]));
export const industryById = new Map<string, IndustryModule>(industryModules.map((i) => [i.id, i]));
export const caseStudyById = new Map<string, CaseStudy>(caseStudiesData.map((c) => [c.id, c]));
export const videoById = new Map<string, VideoResource>(videoResources.map((v) => [v.id, v]));

// Deterministic Daily Curated Trio (rotates daily without external API)
export function getDailyCuratedTrio(date = new Date()) {
  const daySeed =
    date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();

  const game = allGames[daySeed % allGames.length];
  const creator = creatorsData[(daySeed + 3) % creatorsData.length];

  const allDesignConcepts = designArtChapters.flatMap((ch) =>
    ch.sections.map((sec) => ({
      chapterId: ch.id,
      chapterTitle: ch.title,
      chapterCode: ch.code,
      sectionId: sec.id,
      title: sec.title,
      takeaway: sec.keyTakeaway,
    }))
  );
  const concept = allDesignConcepts[(daySeed + 7) % allDesignConcepts.length];

  return { game, creator, concept };
}

export interface AcademyProgressStat {
  id: string;
  wing: string;
  title: string;
  route: string;
  total: number;
  readCount: number;
}

export function computeAcademyProgress(readItems: Record<string, string>): {
  totalItems: number;
  totalRead: number;
  percent: number;
  wings: AcademyProgressStat[];
} {
  const countRead = (kind: string, ids: string[]) =>
    ids.filter((id) => Boolean(readItems[`${kind}:${id}`])).length;

  const wings: AcademyProgressStat[] = [
    {
      id: 'history',
      wing: '01',
      title: '电子游戏发展史',
      route: '/history',
      total: historyEras.length,
      readCount: countRead('history', historyEras.map((x) => x.id)),
    },
    {
      id: 'games',
      wing: '02',
      title: '经典游戏博物馆',
      route: '/games',
      total: allGames.length,
      readCount: countRead('game', allGames.map((x) => x.id)),
    },
    {
      id: 'creators',
      wing: '03',
      title: '传奇制作人与创作者',
      route: '/creators',
      total: creatorsData.length,
      readCount: countRead('creator', creatorsData.map((x) => x.id)),
    },
    {
      id: 'genres',
      wing: '04',
      title: '游戏类型图鉴',
      route: '/genres',
      total: genresData.length,
      readCount: countRead('genre', genresData.map((x) => x.id)),
    },
    {
      id: 'design-art',
      wing: '05',
      title: '游戏设计与艺术',
      route: '/design-art',
      total: designArtChapters.length,
      readCount: countRead('design', designArtChapters.map((x) => x.id)),
    },
    {
      id: 'hardware',
      wing: '06',
      title: '主机与技术史',
      route: '/hardware',
      total: hardwarePlatforms.length,
      readCount: countRead('hardware', hardwarePlatforms.map((x) => x.id)),
    },
    {
      id: 'companies',
      wing: '07',
      title: '世界级游戏公司档案',
      route: '/companies',
      total: companiesData.length,
      readCount: countRead('company', companiesData.map((x) => x.id)),
    },
    {
      id: 'industry',
      wing: '08',
      title: '游戏产业观察',
      route: '/industry',
      total: industryModules.length,
      readCount: countRead('industry', industryModules.map((x) => x.id)),
    },
    {
      id: 'cases',
      wing: 'SP',
      title: '深度专题案例研究',
      route: '/cases',
      total: caseStudiesData.length,
      readCount: countRead('case-study', caseStudiesData.map((x) => x.id)),
    },
  ];

  const totalItems = wings.reduce((acc, w) => acc + w.total, 0);
  const totalRead = wings.reduce((acc, w) => acc + w.readCount, 0);
  const percent = totalItems > 0 ? Math.round((totalRead / totalItems) * 100) : 0;

  return { totalItems, totalRead, percent, wings };
}
