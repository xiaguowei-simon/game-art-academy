import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { companyById, companiesData } from '../data';
import { ReadingChrome } from '../components/ReadingChrome';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { RichText } from '../components/RichText';
import { CrossLinkStrip } from '../components/CrossLinkStrip';

export const CompanyDetailPage: React.FC = () => {
  const { id } = useParams();
  const company = id ? companyById.get(id) : undefined;

  if (!company) {
    return (
      <div className="page-container">
        <h1 className="museum-h1">未找到该公司档案</h1>
        <Link to="/companies" className="btn-primary">
          返回世界级游戏公司档案
        </Link>
      </div>
    );
  }

  const idx = companiesData.findIndex((c) => c.id === company.id);
  const prev = idx > 0 ? companiesData[idx - 1] : undefined;
  const next = idx >= 0 && idx < companiesData.length - 1 ? companiesData[idx + 1] : undefined;

  const toc = [
    { id: 'sec-founding', label: '成立背景' },
    { id: 'sec-founders', label: '创始人与关键人物' },
    { id: 'sec-timeline', label: '公司发展时间轴' },
    { id: 'sec-turning', label: '重要历史转折' },
    { id: 'sec-structure', label: '组织结构与旗下工作室' },
    { id: 'sec-style', label: '独特游戏设计风格' },
    { id: 'sec-contrib', label: '行业贡献' },
    { id: 'sec-business', label: '商业模式与产业地位' },
    { id: 'sec-challenges', label: '争议、挫折与发展挑战' },
    { id: 'sec-future', label: '未来发展方向' },
    ...(company.specialDeepDive ? [{ id: 'sec-deepdive', label: '★ 特别专题深度剖析' }] : []),
  ];

  return (
    <ReadingChrome
      kind="company"
      id={company.id}
      title={`${company.name}｜${company.chineseName}`}
      subtitle={`世界级游戏公司档案 · ${company.country} · 创立于 ${company.foundedYear}`}
      route={`/companies/${company.id}`}
      toc={toc}
      references={company.references}
      prev={
        prev
          ? { label: `${prev.chineseName} (${prev.name})`, sublabel: prev.country, to: `/companies/${prev.id}` }
          : undefined
      }
      next={
        next
          ? { label: `${next.chineseName} (${next.name})`, sublabel: next.country, to: `/companies/${next.id}` }
          : undefined
      }
    >
      {company.id === 'rockstar-games' ? (
        <div
          style={{
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid var(--border-rockstar)',
            marginBottom: 22,
            position: 'relative',
            height: 200,
          }}
        >
          <img
            src="./artwork/rockstar-exhibition.jpg"
            alt="Rockstar Games 特别策展"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.72 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(0deg, rgba(16,10,12,0.92) 0%, rgba(16,10,12,0.18) 65%)',
              display: 'flex',
              alignItems: 'flex-end',
              padding: '18px 22px',
            }}
          >
            <div>
              <span className="tag-badge tag-badge-rockstar">FLAGSHIP EXHIBITION · CO-03</span>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', fontWeight: 700, marginTop: 6 }}>
                Rockstar Games｜开放世界工业与电影化叙事特展
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: 20 }}>
          <MuseumArtwork
            theme={company.theme}
            accentColor={company.accentColor}
            catalogNumber={`CO-0${company.order} · ${company.country}`}
            sublabel={`EST. ${company.foundedYear}`}
            label={company.name}
            height={176}
            variant="banner"
          />
        </div>
      )}

      <div className="kicker">WING 07 · COMPANY DOSSIER</div>
      <h1 className="museum-h1">
        {company.chineseName}
        <span style={{ display: 'block', fontSize: '0.5em', fontWeight: 400, color: 'var(--text-secondary)', marginTop: 6 }}>
          {company.name}
        </span>
      </h1>
      <p className="lead-copy">{company.tagline}</p>

      {/* Corporate Architecture Clarification Plaque */}
      <div className="spec-plaque">
        <div>
          <div className="spec-cell-label">国家 / 创立年份</div>
          <div className="spec-cell-value">
            {company.country} · {company.foundedYear} 年
          </div>
        </div>
        <div>
          <div className="spec-cell-label">企业性质与角色定位</div>
          <div className="spec-cell-value">{company.entityType}</div>
        </div>
        <div>
          <div className="spec-cell-label">母公司与隶属关系</div>
          <div className="spec-cell-value">{company.parentCompany}</div>
        </div>
      </div>

      <section className="dossier-section" id="sec-founding">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">01</span>
          <span>公司成立背景</span>
        </h2>
        <RichText text={company.foundingBackground} />
      </section>

      <section className="dossier-section" id="sec-founders">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">02</span>
          <span>创始人及关键人物</span>
        </h2>
        <RichText text={company.foundersAndKeyFigures} />
      </section>

      <section className="dossier-section" id="sec-timeline">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">03</span>
          <span>公司发展时间轴</span>
        </h2>
        <div className="company-timeline">
          {company.timeline.map((item, i) => (
            <div key={i} className="company-timeline-row">
              <span className="company-timeline-year">{item.year}</span>
              <span className="prose-body" style={{ fontSize: '0.94rem' }}>
                {item.event}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="dossier-section" id="sec-turning">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">04</span>
          <span>重要历史转折</span>
        </h2>
        <RichText text={company.turningPoints} />
      </section>

      <section className="dossier-section" id="sec-structure">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">05</span>
          <span>旗下工作室、开发商与母子公司结构</span>
        </h2>
        <RichText text={company.studiosAndStructure} />
      </section>

      <section className="dossier-section" id="sec-style">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">06</span>
          <span>独特的游戏设计风格</span>
        </h2>
        <RichText text={company.signatureStyle} />
      </section>

      <section className="dossier-section" id="sec-contrib">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">07</span>
          <span>对电子游戏行业的贡献</span>
        </h2>
        <RichText text={company.industryContributions} />
      </section>

      <section className="dossier-section" id="sec-business">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">08</span>
          <span>商业模式与产业地位</span>
        </h2>
        <RichText text={company.businessModelAndPosition} />
      </section>

      <section className="dossier-section" id="sec-challenges">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">09</span>
          <span>争议、挫折及发展挑战</span>
        </h2>
        <RichText text={company.controversiesAndChallenges} />
      </section>

      <section className="dossier-section" id="sec-future">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">10</span>
          <span>未来发展方向</span>
        </h2>
        <RichText text={company.futureDirection} />
      </section>

      {/* Flagship Special Deep Dive (e.g. Rockstar Games 4-part curatorial study) */}
      {company.specialDeepDive && (
        <section className="dossier-section" id="sec-deepdive">
          <div className="callout-box callout-box-rockstar" style={{ padding: 22 }}>
            <div className="kicker kicker-rockstar" style={{ marginBottom: 8 }}>
              CURATORIAL SPECIAL DEEP DIVE · 特展专题研究
            </div>
            <h2 className="museum-h2" style={{ marginBottom: 18 }}>
              {company.specialDeepDive.title}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {company.specialDeepDive.sections.map((sec, i) => (
                <div key={i}>
                  <h3 className="museum-h3" style={{ color: '#ffd5cd', marginBottom: 8 }}>
                    {sec.heading}
                  </h3>
                  <RichText text={sec.content} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CrossLinkStrip
        title="关联作品、传奇创作者与深度案例"
        gameIds={company.notableGameIds}
        creatorIds={company.creatorIds}
        caseStudyIds={company.caseStudyIds}
      />
    </ReadingChrome>
  );
};
