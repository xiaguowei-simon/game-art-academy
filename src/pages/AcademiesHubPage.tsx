import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { computeAcademyProgress, videoResources } from '../data';
import { useLearning } from '../context/LearningContext';

export const AcademiesHubPage: React.FC = () => {
  const { state } = useLearning();
  const progress = computeAcademyProgress(state.readItems);

  return (
    <div className="page-container">
      <div className="kicker">MUSEUM DIRECTORY · ALL WINGS</div>
      <h1 className="museum-h1">八大主题学院与专题展区</h1>
      <p className="lead-copy" style={{ marginBottom: 28, maxWidth: 680 }}>
        建议零基础学习者从「第一学院：电子游戏发展史」入手建立整体时间坐标，再按兴趣深入经典作品博物馆、公司档案、类型图鉴与设计艺术课程。
      </p>

      <div className="archive-row-list">
        {progress.wings.map((w) => {
          const pct = w.total > 0 ? Math.round((w.readCount / w.total) * 100) : 0;
          return (
            <Link key={w.id} to={w.route} className="archive-row">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent-brass)' }}>
                    WING {w.wing}
                  </span>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.12rem', fontWeight: 600 }}>
                    {w.title}
                  </span>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--accent-blue)' }}>
                  {w.readCount}/{w.total} <ArrowRight size={14} />
                </span>
              </div>
              <div className="progress-bar-bg" style={{ marginTop: 6 }}>
                <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
              </div>
            </Link>
          );
        })}

        <Link to="/videos" className="archive-row">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent-blue)' }}>
                MEDIA
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.12rem', fontWeight: 600 }}>
                视频学习资源库
              </span>
            </div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--accent-blue)' }}>
              {videoResources.length} 部影像 <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};
