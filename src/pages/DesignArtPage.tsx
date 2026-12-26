import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { designArtChapters } from '../data';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { useLearning } from '../context/LearningContext';

export const DesignArtPage: React.FC = () => {
  const { isRead } = useLearning();

  return (
    <div className="page-container">
      <div className="kicker kicker-purple">WING 05 · AESTHETICS &amp; GAME DESIGN ({designArtChapters.length} COURSES)</div>
      <h1 className="museum-h1">第五学院：游戏设计与艺术</h1>
      <p className="lead-copy" style={{ maxWidth: 740, marginBottom: 28 }}>
        电子游戏为什么不仅是「消遣」，更能够成为一种触动人心的现代艺术？本学院从零基础讲起，涵盖核心机制、互动叙事、视觉与声音美学、心流心理学，以及游戏与电影、文学、建筑、哲学的跨艺术对话。
      </p>

      <div className="exhibit-grid">
        {designArtChapters.map((ch) => {
          const read = isRead('design', ch.id);
          return (
            <Link key={ch.id} to={`/design-art/${ch.id}`} className="exhibit-card">
              <MuseumArtwork
                theme={ch.theme}
                accentColor={ch.accentColor}
                catalogNumber={ch.code}
                sublabel={`约 ${ch.readingMinutes} 分钟`}
                label={ch.englishTitle}
                height={140}
              />
              <div className="exhibit-card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 className="museum-h3" style={{ marginBottom: 0 }}>
                    {ch.title}
                  </h2>
                  {read && <CheckCircle2 size={15} color="var(--accent-emerald)" />}
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '4px 0 10px', flex: 1 }}>
                  {ch.subtitle}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Clock size={13} /> 包含 {ch.sections.length} 个核心讲题 · {ch.featuredArtworkAnalyses.length} 部作品精读
                  </span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--accent-blue)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    进入课程 <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
