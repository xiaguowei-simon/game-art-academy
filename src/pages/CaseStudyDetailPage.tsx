import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { caseStudyById, caseStudiesData } from '../data';
import { ReadingChrome } from '../components/ReadingChrome';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { RichText } from '../components/RichText';
import { CrossLinkStrip } from '../components/CrossLinkStrip';

export const CaseStudyDetailPage: React.FC = () => {
  const { id } = useParams();
  const cs = id ? caseStudyById.get(id) : undefined;

  if (!cs) {
    return (
      <div className="page-container">
        <h1 className="museum-h1">未找到该专题案例</h1>
        <Link to="/cases" className="btn-primary">
          返回专题案例研究区
        </Link>
      </div>
    );
  }

  const idx = caseStudiesData.findIndex((c) => c.id === cs.id);
  const prev = idx > 0 ? caseStudiesData[idx - 1] : undefined;
  const next = idx >= 0 && idx < caseStudiesData.length - 1 ? caseStudiesData[idx + 1] : undefined;

  const toc = [
    { id: 'sec-bg', label: '历史与行业背景' },
    { id: 'sec-question', label: '核心研究问题' },
    { id: 'sec-design', label: '游戏设计分析' },
    { id: 'sec-tech', label: '技术实现分析' },
    { id: 'sec-art', label: '艺术与叙事分析' },
    { id: 'sec-impact', label: '行业深远影响' },
    { id: 'sec-lessons', label: '值得借鉴之处' },
  ];

  return (
    <ReadingChrome
      kind="case-study"
      id={cs.id}
      title={cs.title}
      subtitle={`${cs.code} · 深度专题案例研究`}
      route={`/cases/${cs.id}`}
      toc={toc}
      references={cs.references}
      prev={prev ? { label: prev.title, sublabel: prev.code, to: `/cases/${prev.id}` } : undefined}
      next={next ? { label: next.title, sublabel: next.code, to: `/cases/${next.id}` } : undefined}
    >
      <div style={{ marginBottom: 20 }}>
        <MuseumArtwork
          theme={cs.theme}
          accentColor={cs.accentColor}
          catalogNumber={cs.code}
          sublabel={`约 ${cs.readingMinutes} 分钟`}
          height={164}
          variant="banner"
        />
      </div>

      <div className="kicker kicker-purple">SPECIAL RESEARCH · DEEP CASE STUDY</div>
      <h1 className="museum-h1">{cs.title}</h1>
      <p className="lead-copy" style={{ marginBottom: 24 }}>
        {cs.subtitle}
      </p>

      <section className="dossier-section" id="sec-bg">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">01</span>
          <span>历史与行业背景</span>
        </h2>
        <RichText text={cs.background} />
      </section>

      <section className="dossier-section" id="sec-question">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">02</span>
          <span>核心命题与设计难题</span>
        </h2>
        <div className="callout-box callout-box-brass">
          <RichText text={cs.coreQuestion} />
        </div>
      </section>

      <section className="dossier-section" id="sec-design">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">03</span>
          <span>设计分析</span>
        </h2>
        <RichText text={cs.designAnalysis} />
      </section>

      <section className="dossier-section" id="sec-tech">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">04</span>
          <span>技术分析</span>
        </h2>
        <RichText text={cs.techAnalysis} />
      </section>

      <section className="dossier-section" id="sec-art">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">05</span>
          <span>艺术与表达分析</span>
        </h2>
        <RichText text={cs.artAnalysis} />
      </section>

      <section className="dossier-section" id="sec-impact">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">06</span>
          <span>行业影响</span>
        </h2>
        <RichText text={cs.industryImpact} />
      </section>

      <section className="dossier-section" id="sec-lessons">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">07</span>
          <span>值得借鉴的设计启示</span>
        </h2>
        <div className="callout-box">
          <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {cs.keyLessons.map((lesson, i) => (
              <li key={i} className="prose-body" style={{ fontSize: '0.95rem' }}>
                {lesson}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CrossLinkStrip
        title="本案例关联作品、公司与创作者"
        gameIds={cs.relatedGameIds}
        companyIds={cs.relatedCompanyIds}
        creatorIds={cs.relatedCreatorIds}
      />
    </ReadingChrome>
  );
};
