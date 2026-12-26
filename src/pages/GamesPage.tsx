import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Search, Star } from 'lucide-react';
import { allGames } from '../data';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { useLearning } from '../context/LearningContext';
import type { GameCategory } from '../types/museum';

const CATEGORY_TABS: { key: 'all' | GameCategory; label: string }[] = [
  { key: 'all', label: '全部馆藏' },
  { key: 'rockstar', label: '★ Rockstar 特展 (10)' },
  { key: 'early-arcade', label: '早期与街机经典' },
  { key: 'nintendo', label: '任天堂经典' },
  { key: 'japanese-action-rpg', label: '日系 RPG 与动作' },
  { key: 'western-classic', label: '欧美经典' },
  { key: 'modern-and-indie', label: '当代里程碑与独立游戏' },
];

export const GamesPage: React.FC = () => {
  const [category, setCategory] = useState<'all' | GameCategory>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'catalog' | 'year-asc' | 'year-desc'>('catalog');
  const { isRead } = useLearning();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = allGames.filter((g) => {
      if (category !== 'all' && g.category !== category) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.chineseTitle.toLowerCase().includes(q) ||
        g.developer.toLowerCase().includes(q) ||
        g.publisher.toLowerCase().includes(q) ||
        g.genres.some((gn) => gn.toLowerCase().includes(q)) ||
        String(g.releaseYear).includes(q)
      );
    });
    if (sortBy === 'year-asc') return [...list].sort((a, b) => a.releaseYear - b.releaseYear);
    if (sortBy === 'year-desc') return [...list].sort((a, b) => b.releaseYear - a.releaseYear);
    return list;
  }, [category, query, sortBy]);

  return (
    <div className="page-container">
      <div className="kicker">WING 02 · PERMANENT COLLECTION ({allGames.length} EXHIBITS)</div>
      <h1 className="museum-h1">第二学院：经典游戏博物馆</h1>
      <p className="lead-copy" style={{ maxWidth: 740, marginBottom: 22 }}>
        收录跨越半个世纪的 {allGames.length} 款里程碑作品。每一份档案均明确区分开发商与发行商、地区首发差异，并以深度杂志评论的写法解析其诞生背景、核心玩法、艺术表达与行业遗产，且与公司、制作人及专题案例双向互联。
      </p>

      {/* Search & Sort Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        <div className="search-input-wrap" style={{ flex: '1 1 260px', marginBottom: 0 }}>
          <Search size={17} className="search-icon" />
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索作品中英文名、开发商、发行商、年份或类型（如：荒野大镖客 / Rockstar / 1998）"
          />
        </div>
        <select
          aria-label="排序方式"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'catalog' | 'year-asc' | 'year-desc')}
          style={{
            padding: '10px 14px',
            borderRadius: 12,
            background: 'var(--bg-gallery)',
            border: '1px solid var(--border-hairline)',
            fontSize: '0.86rem',
          }}
        >
          <option value="catalog">按馆藏编目排序</option>
          <option value="year-asc">按发行年份：从早到晚</option>
          <option value="year-desc">按发行年份：从晚到早</option>
        </select>
      </div>

      {/* Category Filter Chips */}
      <div className="chip-row" style={{ marginBottom: 24 }}>
        {CATEGORY_TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            className={`filter-chip ${t.key === 'rockstar' ? 'rockstar' : ''} ${category === t.key ? 'active' : ''}`}
            onClick={() => setCategory(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 14 }}>
        当前展示 {filtered.length} / {allGames.length} 份作品档案
      </div>

      {filtered.length === 0 ? (
        <div className="callout-box" style={{ textAlign: 'center', padding: 32 }}>
          <p className="lead-copy" style={{ marginBottom: 12 }}>
            未找到匹配「{query}」的作品档案。
          </p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
          >
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="exhibit-grid exhibit-grid-3">
          {filtered.map((game) => {
            const read = isRead('game', game.id);
            return (
              <Link
                key={game.id}
                to={`/games/${game.id}`}
                className={`exhibit-card ${game.isRockstarSpotlight ? 'rockstar-card' : ''}`}
              >
                <MuseumArtwork
                  theme={game.theme}
                  accentColor={game.accentColor}
                  catalogNumber={game.catalogNumber}
                  sublabel={String(game.releaseYear)}
                  label={game.title}
                  height={132}
                />
                <div className="exhibit-card-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                    <h2 className="museum-h3" style={{ marginBottom: 0, fontSize: '1.08rem' }}>
                      {game.chineseTitle}
                    </h2>
                    {read && <CheckCircle2 size={15} color="var(--accent-emerald)" aria-label="已读" />}
                  </div>

                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    开发：{game.developer}
                  </div>

                  <p
                    style={{
                      fontSize: '0.84rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.58,
                      margin: '2px 0 8px',
                      flex: 1,
                    }}
                  >
                    {game.tagline}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {game.isRockstarSpotlight && (
                      <span className="tag-badge tag-badge-rockstar">
                        <Star size={11} /> Rockstar 特展
                      </span>
                    )}
                    {game.genres.slice(0, 2).map((gn) => (
                      <span key={gn} className="tag-badge">
                        {gn}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
