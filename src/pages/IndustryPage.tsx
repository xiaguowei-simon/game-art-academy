import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { industryModules } from '../data';
import { useLearning } from '../context/LearningContext';

export const IndustryPage: React.FC = () => {
  const { isRead } = useLearning();

  return (
    <div className="page-container">
      <div className="kicker">WING 08 · GAME INDUSTRY OBSERVATORY ({industryModules.length} MODULES)</div>
      <h1 className="museum-h1">第八学院：游戏产业观察</h1>
      <p className="lead-copy" style={{ maxWidth: 740, marginBottom: 28 }}>
        电子游戏既是艺术表达，也是全球规模最大的数字文化产业之一。本学院系统拆解游戏商业模式、工业开发管线、11 类核心行业职业、3A 与独立游戏的商业逻辑以及 AI、云游戏与订阅制等当代趋势。所有涉及市场与财务的数据均标注年份与公开来源。
      </p>

      <div className="archive-row-list">
        {industryModules.map((mod) => {
          const read = isRead('industry', mod.id);
          return (
            <Link key={mod.id} to={`/industry/${mod.id}`} className="archive-row" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="tag-badge tag-badge-brass">{mod.code}</span>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.18rem', fontWeight: 600 }}>
                    {mod.title}
                  </span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: 'var(--accent-blue)' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={13} /> {mod.readingMinutes} 分钟
                  </span>
                  {read && <CheckCircle2 size={15} color="var(--accent-emerald)" />}
                  <ArrowRight size={15} />
                </div>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{mod.englishTitle}</div>
              <p style={{ margin: '4px 0 6px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.62 }}>
                {mod.overview}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {mod.sections.map((s) => (
                  <span key={s.id} className="tag-badge">
                    {s.title}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
