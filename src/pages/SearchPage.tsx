import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import {
  allGames,
  caseStudiesData,
  companiesData,
  creatorsData,
  designArtChapters,
  genresData,
  hardwarePlatforms,
  historyEras,
  industryModules,
  videoResources,
} from '../data';

interface SearchResultItem {
  id: string;
  category: string;
  categoryKey: string;
  title: string;
  subtitle: string;
  snippet: string;
  route: string;
  externalUrl?: string;
  searchBlob: string;
}

const HOT_KEYWORDS = [
  'Rockstar',
  '荒野大镖客',
  'GTA',
  '宫本茂',
  '宫崎英高',
  '开放世界',
  'PlayStation',
  '塞尔达',
  '巫师3',
  '黑暗之魂',
  '心流',
  '独立游戏',
];

const SCOPE_TABS = [
  { key: 'all', label: '全部档案' },
  { key: 'game', label: '经典游戏' },
  { key: 'company', label: '游戏公司' },
  { key: 'creator', label: '制作人' },
  { key: 'history', label: '历史时期' },
  { key: 'genre', label: '游戏类型' },
  { key: 'design', label: '设计与艺术' },
  { key: 'hardware', label: '主机与硬件' },
  { key: 'case', label: '深度案例' },
  { key: 'industry', label: '产业观察' },
  { key: 'video', label: '视频资源' },
];

export const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState('all');

  const index = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];

    for (const g of allGames) {
      items.push({
        id: `game:${g.id}`,
        category: '经典游戏',
        categoryKey: 'game',
        title: `${g.chineseTitle}（${g.title}）`,
        subtitle: `${g.releaseYear} · ${g.developer} / ${g.publisher}`,
        snippet: g.tagline,
        route: `/games/${g.id}`,
        searchBlob: `${g.title} ${g.chineseTitle} ${g.developer} ${g.publisher} ${g.releaseYear} ${g.genres.join(' ')} ${g.tagline} ${g.birthContext} ${g.innovations}`.toLowerCase(),
      });
    }

    for (const c of companiesData) {
      items.push({
        id: `company:${c.id}`,
        category: '游戏公司',
        categoryKey: 'company',
        title: `${c.chineseName}｜${c.name}`,
        subtitle: `${c.country} · ${c.entityType}`,
        snippet: c.tagline,
        route: `/companies/${c.id}`,
        searchBlob: `${c.name} ${c.chineseName} ${c.country} ${c.tagline} ${c.foundersAndKeyFigures} ${c.signatureStyle}`.toLowerCase(),
      });
    }

    for (const cr of creatorsData) {
      items.push({
        id: `creator:${cr.id}`,
        category: '传奇创作者',
        categoryKey: 'creator',
        title: `${cr.chineseName}（${cr.name}）`,
        subtitle: `${cr.roles.join(' / ')} · ${cr.primaryAffiliations}`,
        snippet: cr.epithet,
        route: `/creators/${cr.id}`,
        searchBlob: `${cr.name} ${cr.chineseName} ${cr.roles.join(' ')} ${cr.primaryAffiliations} ${cr.epithet} ${cr.creativePhilosophy}`.toLowerCase(),
      });
    }

    for (const h of historyEras) {
      items.push({
        id: `history:${h.id}`,
        category: '游戏发展史',
        categoryKey: 'history',
        title: `${h.code}｜${h.title}`,
        subtitle: `${h.years} · ${h.englishTitle}`,
        snippet: h.summary,
        route: `/history/${h.id}`,
        searchBlob: `${h.title} ${h.englishTitle} ${h.years} ${h.summary} ${h.historicalBackground} ${h.techChanges}`.toLowerCase(),
      });
    }

    for (const gn of genresData) {
      items.push({
        id: `genre:${gn.id}`,
        category: '游戏类型',
        categoryKey: 'genre',
        title: `${gn.name}（${gn.englishName}）`,
        subtitle: gn.familyLabel,
        snippet: gn.definition,
        route: `/genres/${gn.id}`,
        searchBlob: `${gn.name} ${gn.englishName} ${gn.familyLabel} ${gn.shortTag} ${gn.definition} ${gn.differencesFromSimilar}`.toLowerCase(),
      });
    }

    for (const d of designArtChapters) {
      items.push({
        id: `design:${d.id}`,
        category: '设计与艺术',
        categoryKey: 'design',
        title: `${d.code}｜${d.title}`,
        subtitle: d.englishTitle,
        snippet: d.subtitle,
        route: `/design-art/${d.id}`,
        searchBlob: `${d.title} ${d.englishTitle} ${d.subtitle} ${d.sections.map((s) => s.title).join(' ')}`.toLowerCase(),
      });
    }

    for (const hw of hardwarePlatforms) {
      items.push({
        id: `hardware:${hw.id}`,
        category: '主机与技术史',
        categoryKey: 'hardware',
        title: `${hw.name}${hw.chineseName !== hw.name ? `（${hw.chineseName}）` : ''}`,
        subtitle: `${hw.makerLabel} · ${hw.releaseYear} · ${hw.generation}`,
        snippet: hw.background,
        route: `/hardware/${hw.id}`,
        searchBlob: `${hw.name} ${hw.chineseName} ${hw.makerLabel} ${hw.generation} ${hw.releaseYear} ${hw.coreTech}`.toLowerCase(),
      });
    }

    for (const cs of caseStudiesData) {
      items.push({
        id: `case:${cs.id}`,
        category: '深度案例',
        categoryKey: 'case',
        title: cs.title,
        subtitle: `${cs.code} · 专题分析`,
        snippet: cs.subtitle,
        route: `/cases/${cs.id}`,
        searchBlob: `${cs.title} ${cs.subtitle} ${cs.coreQuestion} ${cs.designAnalysis}`.toLowerCase(),
      });
    }

    for (const ind of industryModules) {
      items.push({
        id: `industry:${ind.id}`,
        category: '产业观察',
        categoryKey: 'industry',
        title: `${ind.code}｜${ind.title}`,
        subtitle: ind.englishTitle,
        snippet: ind.overview,
        route: `/industry/${ind.id}`,
        searchBlob: `${ind.title} ${ind.englishTitle} ${ind.overview} ${ind.sections.map((s) => s.title).join(' ')}`.toLowerCase(),
      });
    }

    for (const v of videoResources) {
      items.push({
        id: `video:${v.id}`,
        category: '视频资源',
        categoryKey: 'video',
        title: v.chineseTitle,
        subtitle: `${v.creatorOrChannel} · ${v.platform} · ${v.categoryLabel}`,
        snippet: v.summary,
        route: '/videos',
        externalUrl: v.url,
        searchBlob: `${v.title} ${v.chineseTitle} ${v.creatorOrChannel} ${v.summary} ${v.whyWatch}`.toLowerCase(),
      });
    }

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return index
      .filter((item) => {
        if (scope !== 'all' && item.categoryKey !== scope) return false;
        if (!q) return true;
        return item.searchBlob.includes(q);
      })
      .slice(0, 60);
  }, [index, query, scope]);

  return (
    <div className="page-container">
      <div className="kicker kicker-blue">GLOBAL ARCHIVE SEARCH · 全站检索</div>
      <h1 className="museum-h1">全馆档案检索系统</h1>
      <p className="lead-copy" style={{ marginBottom: 20 }}>
        跨全部八大学院、{allGames.length} 款经典游戏、9 家游戏公司、{creatorsData.length} 位制作人、{genresData.length} 种类型、12 篇案例与 {videoResources.length} 部影像资料即时检索。
      </p>

      <div className="search-input-wrap">
        <Search size={18} className="search-icon" />
        <input
          type="search"
          className="search-input"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="输入游戏名、公司、制作人、游戏类型、历史时期或设计概念……"
        />
      </div>

      {/* Hot Keyword Chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16, alignItems: 'center' }}>
        <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginRight: 4 }}>推荐检索词：</span>
        {HOT_KEYWORDS.map((kw) => (
          <button
            key={kw}
            type="button"
            className="tag-badge"
            style={{ cursor: 'pointer' }}
            onClick={() => setQuery(kw)}
          >
            {kw}
          </button>
        ))}
      </div>

      {/* Scope Filters */}
      <div className="chip-row" style={{ marginBottom: 22 }}>
        {SCOPE_TABS.map((s) => (
          <button
            key={s.key}
            type="button"
            className={`filter-chip ${scope === s.key ? 'active' : ''}`}
            onClick={() => setScope(s.key)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 12 }}>
        {query.trim()
          ? `共找到 ${results.length} 条相关档案（最多展示前 60 条）`
          : `全馆索引共 ${index.length} 条档案，输入关键词即可精准定位`}
      </div>

      {results.length === 0 ? (
        <div className="callout-box" style={{ textAlign: 'center', padding: 30 }}>
          <p className="lead-copy">未找到包含「{query}」的馆藏档案，请尝试切换关键词或范围。</p>
        </div>
      ) : (
        <div className="archive-row-list">
          {results.map((r) => (
            <Link key={r.id} to={r.route} className="archive-row">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <span className="tag-badge tag-badge-blue">{r.category}</span>
                  <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '1.02rem' }}>
                    {r.title}
                  </span>
                </div>
                <ArrowRight size={15} color="var(--accent-blue)" />
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--accent-brass)' }}>{r.subtitle}</div>
              <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {r.snippet}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
