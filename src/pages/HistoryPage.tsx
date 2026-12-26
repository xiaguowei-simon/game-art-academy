import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { historyEras, gameById } from '../data';
import { useLearning } from '../context/LearningContext';

export const HistoryPage: React.FC = () => {
  const { isRead } = useLearning();

  return (
    <div className="page-container">
      <div className="kicker">WING 01 · FOUNDATION COURSE</div>
      <h1 className="museum-h1">第一学院：电子游戏发展史</h1>
      <p className="lead-copy" style={{ maxWidth: 720, marginBottom: 24 }}>
        电子游戏并非凭空诞生。它从冷战时期的实验室示波器与大型计算机起步，历经街机厅的喧嚣、家用机进入客厅、16 位像素艺术的巅峰、3D 多边形空间革命、互联网与 PC 社区的崛起，最终演化为融合电影、文学、建筑与交互哲学的当代艺术形态。
      </p>

      {/* Panoramic Visual Banner */}
      <div
        style={{
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid var(--border-hairline)',
          marginBottom: 32,
          position: 'relative',
          maxHeight: 220,
        }}
      >
        <img
          src="./artwork/history-panorama.jpg"
          alt="电子游戏视觉演进时间轴长卷"
          style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block', opacity: 0.85 }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(0deg, rgba(8,10,16,0.9) 0%, rgba(8,10,16,0.15) 65%)',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '16px 20px',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--accent-brass)' }}>
            CHRONOLOGY 1958 — PRESENT · 8 COMPLETE EXHIBITION CHAPTERS
          </span>
        </div>
      </div>

      {/* Interactive Vertical Museum Timeline Spine */}
      <div className="timeline-spine">
        {historyEras.map((era) => {
          const read = isRead('history', era.id);
          const repGames = era.representativeGameIds
            .map((id) => gameById.get(id))
            .filter((g): g is NonNullable<typeof g> => Boolean(g))
            .slice(0, 4);

          return (
            <Link key={era.id} to={`/history/${era.id}`} className="timeline-era-item">
              <span className={`timeline-era-node ${read ? 'read' : ''}`} aria-hidden="true" />
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="tag-badge tag-badge-brass">{era.code}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--accent-blue)' }}>
                    {era.years}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={13} /> 约 {era.readingMinutes} 分钟
                  </span>
                  {read && (
                    <span style={{ color: 'var(--accent-emerald)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <CheckCircle2 size={13} /> 已研读
                    </span>
                  )}
                </div>
              </div>

              <h2 className="museum-h3" style={{ fontSize: '1.25rem', marginBottom: 4 }}>
                {era.title}
                <span style={{ fontSize: '0.82rem', fontWeight: 400, color: 'var(--text-muted)', marginLeft: 10 }}>
                  {era.englishTitle}
                </span>
              </h2>
              <p className="lead-copy" style={{ fontSize: '0.9rem', marginBottom: 14 }}>
                {era.summary}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {repGames.map((g) => (
                    <span key={g.id} className="tag-badge">
                      {g.chineseTitle}
                    </span>
                  ))}
                </div>
                <span style={{ fontSize: '0.82rem', color: 'var(--accent-blue)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  进入专题章节 <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
