import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { companiesData } from '../data';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { useLearning } from '../context/LearningContext';

export const CompaniesPage: React.FC = () => {
  const { isRead } = useLearning();
  const rockstar = companiesData.find((c) => c.id === 'rockstar-games');

  return (
    <div className="page-container">
      <div className="kicker">WING 07 · WORLD-CLASS GAME COMPANIES ({companiesData.length} ARCHIVES)</div>
      <h1 className="museum-h1">第七学院：世界级游戏公司档案</h1>
      <p className="lead-copy" style={{ maxWidth: 740, marginBottom: 26 }}>
        精选塑造现代电子游戏工业格局的 9 家殿堂级国外游戏公司与工作室。每份档案均严格厘清「开发商、发行商、母公司、子公司与独立工作室」的关系，并完整呈现 12 维深度剖析。
      </p>

      {/* Flagship Rockstar Exhibition Callout */}
      {rockstar && (
        <Link
          to={`/companies/${rockstar.id}`}
          className="rockstar-spotlight"
          style={{ display: 'block', marginBottom: 28 }}
        >
          <img
            src="./artwork/rockstar-exhibition.jpg"
            alt="Rockstar Games 馆藏特展"
            className="rockstar-spotlight-bg"
          />
          <div className="rockstar-spotlight-scrim" />
          <div className="rockstar-spotlight-inner">
            <div className="kicker kicker-rockstar">FLAGSHIP COMPANY EXHIBITION · 馆藏核心特展</div>
            <h2 className="museum-h2" style={{ marginTop: 8 }}>
              {rockstar.name}｜{rockstar.chineseName}
            </h2>
            <p className="lead-copy" style={{ maxWidth: 640, fontSize: '0.92rem', marginBottom: 14 }}>
              {rockstar.tagline}
            </p>
            <span style={{ color: '#ffb8ac', fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              进入 R 星超长深度特展（含 DMA 起源、GTA/荒野大镖客体系与 4 篇专题解析） <ArrowRight size={15} />
            </span>
          </div>
        </Link>
      )}

      <div className="exhibit-grid exhibit-grid-3">
        {companiesData.map((company) => {
          const read = isRead('company', company.id);
          return (
            <Link
              key={company.id}
              to={`/companies/${company.id}`}
              className={`exhibit-card ${company.isFlagshipSpotlight ? 'rockstar-card' : ''}`}
            >
              <MuseumArtwork
                theme={company.theme}
                accentColor={company.accentColor}
                catalogNumber={`CO-0${company.order} · ${company.country}`}
                sublabel={`EST. ${company.foundedYear}`}
                label={company.name}
                height={132}
              />
              <div className="exhibit-card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 className="museum-h3" style={{ marginBottom: 0 }}>
                    {company.chineseName}
                  </h2>
                  {read && <CheckCircle2 size={15} color="var(--accent-emerald)" />}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {company.entityType}
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.56, margin: '4px 0 8px', flex: 1 }}>
                  {company.tagline}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {company.isFlagshipSpotlight && (
                    <span className="tag-badge tag-badge-rockstar">
                      <Star size={11} /> 重点特展
                    </span>
                  )}
                  <span className="tag-badge">{company.notableGameIds.length} 款馆藏关联作品</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
