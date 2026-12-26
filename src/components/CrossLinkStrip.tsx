import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  gameById,
  companyById,
  creatorById,
  caseStudyById,
  historyById,
  genreById,
} from '../data';

interface CrossLinkStripProps {
  title?: string;
  gameIds?: string[];
  companyIds?: string[];
  creatorIds?: string[];
  caseStudyIds?: string[];
  eraId?: string;
  genreIds?: string[];
}

export const CrossLinkStrip: React.FC<CrossLinkStripProps> = ({
  title = '博物馆关联档案 · 延伸探索',
  gameIds = [],
  companyIds = [],
  creatorIds = [],
  caseStudyIds = [],
  eraId,
  genreIds = [],
}) => {
  const companies = companyIds.map((id) => companyById.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const creators = creatorIds.map((id) => creatorById.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const games = gameIds.map((id) => gameById.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const cases = caseStudyIds.map((id) => caseStudyById.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const era = eraId ? historyById.get(eraId) : undefined;
  const genres = genreIds.map((id) => genreById.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const hasAny =
    companies.length > 0 ||
    creators.length > 0 ||
    games.length > 0 ||
    cases.length > 0 ||
    Boolean(era) ||
    genres.length > 0;

  if (!hasAny) return null;

  return (
    <section className="crosslink-panel" aria-label={title}>
      <div className="kicker kicker-blue">INTERCONNECTED ARCHIVE · {title}</div>

      {companies.length > 0 && (
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>
            关联游戏公司档案
          </div>
          <div className="crosslink-grid">
            {companies.map((c) => (
              <Link key={c.id} to={`/companies/${c.id}`} className="crosslink-pill">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    {c.chineseName}
                  </span>
                  <ArrowUpRight size={14} color="var(--accent-brass)" />
                </div>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {c.name} · {c.country}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {creators.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>
            关联制作人与创作者
          </div>
          <div className="crosslink-grid">
            {creators.map((cr) => (
              <Link key={cr.id} to={`/creators/${cr.id}`} className="crosslink-pill">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{cr.chineseName}</span>
                  <ArrowUpRight size={14} color="var(--accent-purple)" />
                </div>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {cr.roles.slice(0, 2).join(' / ')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {cases.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>
            关联深度案例研究
          </div>
          <div className="crosslink-grid">
            {cases.map((cs) => (
              <Link key={cs.id} to={`/cases/${cs.id}`} className="crosslink-pill">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{cs.title}</span>
                  <ArrowUpRight size={14} color="var(--accent-blue)" />
                </div>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{cs.code} · 专题分析</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {games.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>
            关联经典游戏展品
          </div>
          <div className="crosslink-grid">
            {games.map((g) => (
              <Link key={g.id} to={`/games/${g.id}`} className="crosslink-pill">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{g.chineseTitle}</span>
                  <ArrowUpRight size={14} color="var(--accent-blue)" />
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {g.title} ({g.releaseYear})
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {(era || genres.length > 0) && (
        <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {era && (
            <Link to={`/history/${era.id}`} className="tag-badge tag-badge-brass">
              所属历史时期：{era.code} {era.title}（{era.years}）
            </Link>
          )}
          {genres.map((gn) => (
            <Link key={gn.id} to={`/genres/${gn.id}`} className="tag-badge tag-badge-blue">
              游戏类型：{gn.name}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};
