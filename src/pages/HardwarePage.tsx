import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Cpu } from 'lucide-react';
import { hardwarePlatforms } from '../data';
import { useLearning } from '../context/LearningContext';
import type { HardwareMaker } from '../types/museum';

const MAKER_TABS: { key: 'all' | HardwareMaker; label: string }[] = [
  { key: 'all', label: '全部硬件档案' },
  { key: 'nintendo', label: '任天堂 (9)' },
  { key: 'sony', label: '索尼 PlayStation (7)' },
  { key: 'microsoft', label: '微软 Xbox (4)' },
  { key: 'pc', label: 'PC 游戏硬件演进 (6)' },
];

export const HardwarePage: React.FC = () => {
  const [maker, setMaker] = useState<'all' | HardwareMaker>('all');
  const { isRead } = useLearning();

  const list = hardwarePlatforms.filter((h) => maker === 'all' || h.maker === maker);

  return (
    <div className="page-container">
      <div className="kicker kicker-blue">WING 06 · HARDWARE &amp; TECH ARCHIVE ({hardwarePlatforms.length} PLATFORMS)</div>
      <h1 className="museum-h1">第六学院：游戏主机与技术史</h1>
      <p className="lead-copy" style={{ maxWidth: 740, marginBottom: 22 }}>
        每一代电子游戏艺术表达的飞跃，都离不开硬件算力、存储介质与人机交互接口的突破。这里收录任天堂、索尼、微软历代主机掌机以及 PC 显卡与数字分发演进的完整硬件档案。
      </p>

      <div className="chip-row" style={{ marginBottom: 24 }}>
        {MAKER_TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            className={`filter-chip ${maker === t.key ? 'active' : ''}`}
            onClick={() => setMaker(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="archive-row-list">
        {list.map((hw) => {
          const read = isRead('hardware', hw.id);
          return (
            <Link key={hw.id} to={`/hardware/${hw.id}`} className="archive-row">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <span className="tag-badge tag-badge-brass">{hw.releaseYear}</span>
                  <span className="tag-badge">{hw.makerLabel}</span>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', fontWeight: 600 }}>
                    {hw.name}
                  </span>
                  {hw.chineseName !== hw.name && (
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>（{hw.chineseName}）</span>
                  )}
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent-blue)', fontSize: '0.82rem' }}>
                  {read && <CheckCircle2 size={14} color="var(--accent-emerald)" />}
                  <Cpu size={14} />
                  <ArrowRight size={14} />
                </div>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--accent-brass)' }}>{hw.generation}</div>
              <p style={{ margin: '2px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.56 }}>
                {hw.background}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
