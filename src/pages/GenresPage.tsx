import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Scale } from 'lucide-react';
import { confusableGenreComparisons, genresData } from '../data';
import { useLearning } from '../context/LearningContext';
import type { GenreFamily } from '../types/museum';

const FAMILIES: { key: 'all' | GenreFamily; label: string }[] = [
  { key: 'all', label: '全部分类' },
  { key: 'action', label: '动作类' },
  { key: 'rpg', label: '角色扮演类' },
  { key: 'shooter', label: '射击类' },
  { key: 'strategy', label: '策略类' },
  { key: 'adventure-narrative', label: '冒险与叙事类' },
  { key: 'simulation', label: '模拟与经营类' },
  { key: 'sandbox-openworld', label: '沙盒与开放世界' },
  { key: 'competitive-sports', label: '竞技与体育类' },
];

export const GenresPage: React.FC = () => {
  const [family, setFamily] = useState<'all' | GenreFamily>('all');
  const { isRead } = useLearning();

  const list = genresData.filter((g) => family === 'all' || g.family === family);

  return (
    <div className="page-container">
      <div className="kicker kicker-blue">WING 04 · TAXONOMY OF PLAY ({genresData.length} SUB-GENRES)</div>
      <h1 className="museum-h1">第四学院：游戏类型图鉴</h1>
      <p className="lead-copy" style={{ maxWidth: 740, marginBottom: 26 }}>
        从零基础出发，按八大类型谱系系统拆解 {genresData.length} 种游戏类型的起源、核心机制、经典范例与当代演变，并专门设立「易混淆概念辨析」展台，彻底厘清开放世界与沙盒、RPG 与 ARPG、ACT 与动作冒险等关键差异。
      </p>

      {/* Confusable Concepts Museum Plaque Section */}
      <section className="section-block" aria-labelledby="sec-confusable">
        <div className="section-header">
          <div>
            <div className="kicker kicker-purple" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Scale size={14} /> ESSENTIAL DISTINCTIONS
            </div>
            <h2 className="museum-h2" id="sec-confusable" style={{ marginBottom: 0 }}>
              易混淆概念辨析展台
            </h2>
          </div>
        </div>
        <div className="comparison-grid">
          {confusableGenreComparisons.map((item) => (
            <div key={item.id} className="comparison-card">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-purple)', marginBottom: 6 }}>
                {item.leftConcept}  VS  {item.rightConcept}
              </div>
              <h3 className="museum-h3" style={{ fontSize: '1.04rem' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.86rem', color: '#d4dcee', lineHeight: 1.65, margin: '8px 0' }}>
                {item.coreDifference}
              </p>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-brass)', marginBottom: 6 }}>
                典型对照：{item.examples}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                常见误区：{item.commonMisconception}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Chips */}
      <div className="chip-row" style={{ marginBottom: 20 }}>
        {FAMILIES.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`filter-chip ${family === f.key ? 'active' : ''}`}
            onClick={() => setFamily(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Archival Row List */}
      <div className="archive-row-list">
        {list.map((genre) => {
          const read = isRead('genre', genre.id);
          return (
            <Link key={genre.id} to={`/genres/${genre.id}`} className="archive-row">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <span className="tag-badge tag-badge-blue">{genre.familyLabel}</span>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', fontWeight: 600 }}>
                    {genre.name}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {genre.englishName}
                  </span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent-blue)', fontSize: '0.82rem' }}>
                  {read && <CheckCircle2 size={14} color="var(--accent-emerald)" />}
                  <span>详情</span>
                  <ArrowRight size={14} />
                </div>
              </div>
              <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                {genre.definition}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
