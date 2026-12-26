import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { historyById, historyEras } from '../data';
import { ReadingChrome } from '../components/ReadingChrome';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { RichText } from '../components/RichText';
import { CrossLinkStrip } from '../components/CrossLinkStrip';

export const HistoryDetailPage: React.FC = () => {
  const { id } = useParams();
  const era = id ? historyById.get(id) : undefined;

  if (!era) {
    return (
      <div className="page-container">
        <h1 className="museum-h1">未找到对应历史章节</h1>
        <Link to="/history" className="btn-primary">
          返回电子游戏发展史
        </Link>
      </div>
    );
  }

  const idx = historyEras.findIndex((e) => e.id === era.id);
  const prevEra = idx > 0 ? historyEras[idx - 1] : undefined;
  const nextEra = idx >= 0 && idx < historyEras.length - 1 ? historyEras[idx + 1] : undefined;

  const toc = [
    { id: 'sec-bg', label: '历史背景' },
    { id: 'sec-tech', label: '技术变化' },
    { id: 'sec-culture', label: '文化与社会演变' },
    ...era.keyTopics.map((t, i) => ({ id: `sec-topic-${i}`, label: t.heading })),
    { id: 'sec-impact', label: '历史影响' },
    { id: 'sec-questions', label: '值得思考的问题' },
  ];

  return (
    <ReadingChrome
      kind="history"
      id={era.id}
      title={`${era.code}｜${era.title}`}
      subtitle={`电子游戏发展史 · ${era.years}`}
      route={`/history/${era.id}`}
      toc={toc}
      references={era.references}
      prev={
        prevEra
          ? { label: prevEra.title, sublabel: `${prevEra.code} · ${prevEra.years}`, to: `/history/${prevEra.id}` }
          : undefined
      }
      next={
        nextEra
          ? { label: nextEra.title, sublabel: `${nextEra.code} · ${nextEra.years}`, to: `/history/${nextEra.id}` }
          : undefined
      }
    >
      <div style={{ marginBottom: 20 }}>
        <MuseumArtwork
          theme={era.theme}
          accentColor={era.accentColor}
          catalogNumber={`${era.code} · ${era.years}`}
          sublabel={`预计阅读 ${era.readingMinutes} 分钟`}
          label={era.englishTitle}
          height={176}
          variant="banner"
        />
      </div>

      <div className="kicker">WING 01 · HISTORY OF VIDEO GAMES</div>
      <h1 className="museum-h1">{era.title}</h1>
      <p className="lead-copy" style={{ marginBottom: 24 }}>
        {era.subtitle}
      </p>

      <div className="callout-box callout-box-brass" style={{ marginBottom: 28 }}>
        <div className="kicker" style={{ marginBottom: 6 }}>
          CURATORIAL ABSTRACT · 章节导览
        </div>
        <p className="prose-body" style={{ margin: 0 }}>
          {era.summary}
        </p>
      </div>

      <section className="dossier-section" id="sec-bg">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">01</span>
          <span>历史背景</span>
        </h2>
        <RichText text={era.historicalBackground} />
      </section>

      <section className="dossier-section" id="sec-tech">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">02</span>
          <span>核心技术变化</span>
        </h2>
        <RichText text={era.techChanges} />
      </section>

      <section className="dossier-section" id="sec-culture">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">03</span>
          <span>文化与产业转折</span>
        </h2>
        <RichText text={era.culturalShift} />
      </section>

      {era.keyTopics.map((topic, i) => (
        <section className="dossier-section" id={`sec-topic-${i}`} key={i}>
          <h2 className="dossier-section-title">
            <span className="dossier-section-num">{String(i + 4).padStart(2, '0')}</span>
            <span>{topic.heading}</span>
          </h2>
          <RichText text={topic.body} />
        </section>
      ))}

      <section className="dossier-section" id="sec-impact">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">IMPACT</span>
          <span>对后续游戏发展的深远影响</span>
        </h2>
        <RichText text={era.lastingImpact} />
      </section>

      <section className="dossier-section" id="sec-questions">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">THINK</span>
          <span>值得思考的问题</span>
        </h2>
        <div className="callout-box">
          <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {era.reflectionQuestions.map((q, i) => (
              <li key={i} className="prose-body" style={{ fontSize: '0.96rem' }}>
                {q}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CrossLinkStrip
        title="本纪元关联展品、公司与创作者"
        gameIds={era.representativeGameIds}
        companyIds={era.keyCompanyIds}
        creatorIds={era.keyCreatorIds}
      />
    </ReadingChrome>
  );
};
