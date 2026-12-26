import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { creatorsData } from '../data';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { useLearning } from '../context/LearningContext';

export const CreatorsPage: React.FC = () => {
  const [region, setRegion] = useState<'all' | 'japan' | 'western-global'>('all');
  const { isRead } = useLearning();

  const list = creatorsData.filter((c) => region === 'all' || c.region === region);

  return (
    <div className="page-container">
      <div className="kicker kicker-purple">WING 03 · AUTEURS &amp; PIONEERS ({creatorsData.length} PROFILES)</div>
      <h1 className="museum-h1">第三学院：传奇制作人与创作者</h1>
      <p className="lead-copy" style={{ maxWidth: 740, marginBottom: 22 }}>
        电子游戏是高度协作的综合艺术，但关键创作者的审美、技术突破与管理哲学往往决定了一代作品的气质。本学院严格区分导演、制作人、编剧、引擎程序员、公司创始人与原著作家，避免将不同职能混为一谈。
      </p>

      <div className="chip-row" style={{ marginBottom: 24 }}>
        <button
          type="button"
          className={`filter-chip ${region === 'all' ? 'active' : ''}`}
          onClick={() => setRegion('all')}
        >
          全部创作者 ({creatorsData.length})
        </button>
        <button
          type="button"
          className={`filter-chip ${region === 'japan' ? 'active' : ''}`}
          onClick={() => setRegion('japan')}
        >
          日本创作者 ({creatorsData.filter((c) => c.region === 'japan').length})
        </button>
        <button
          type="button"
          className={`filter-chip ${region === 'western-global' ? 'active' : ''}`}
          onClick={() => setRegion('western-global')}
        >
          欧美及其他地区 ({creatorsData.filter((c) => c.region === 'western-global').length})
        </button>
      </div>

      <div className="exhibit-grid exhibit-grid-3">
        {list.map((creator) => {
          const read = isRead('creator', creator.id);
          return (
            <Link key={creator.id} to={`/creators/${creator.id}`} className="exhibit-card">
              <MuseumArtwork
                theme={creator.theme}
                accentColor={creator.accentColor}
                catalogNumber={creator.nationality}
                sublabel={creator.lifespan}
                label={creator.name}
                height={120}
              />
              <div className="exhibit-card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 className="museum-h3" style={{ marginBottom: 0 }}>
                    {creator.chineseName}
                  </h2>
                  {read && <CheckCircle2 size={15} color="var(--accent-emerald)" />}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--accent-brass)' }}>
                  {creator.primaryAffiliations}
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.56, margin: '4px 0 8px', flex: 1 }}>
                  {creator.epithet}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {creator.roles.map((r) => (
                    <span key={r} className="tag-badge tag-badge-purple">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
