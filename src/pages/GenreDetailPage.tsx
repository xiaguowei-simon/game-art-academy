import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { genreById, genresData } from '../data';
import { ReadingChrome } from '../components/ReadingChrome';
import { RichText } from '../components/RichText';
import { CrossLinkStrip } from '../components/CrossLinkStrip';

export const GenreDetailPage: React.FC = () => {
  const { id } = useParams();
  const genre = id ? genreById.get(id) : undefined;

  if (!genre) {
    return (
      <div className="page-container">
        <h1 className="museum-h1">未找到该游戏类型</h1>
        <Link to="/genres" className="btn-primary">
          返回游戏类型图鉴
        </Link>
      </div>
    );
  }

  const idx = genresData.findIndex((g) => g.id === genre.id);
  const prev = idx > 0 ? genresData[idx - 1] : undefined;
  const next = idx >= 0 && idx < genresData.length - 1 ? genresData[idx + 1] : undefined;

  const toc = [
    { id: 'sec-def', label: '它是什么' },
    { id: 'sec-origin', label: '起源与发展史' },
    { id: 'sec-mechanics', label: '核心机制' },
    { id: 'sec-diff', label: '与相近类型的区别' },
    { id: 'sec-case', label: '经典案例分析' },
    { id: 'sec-trend', label: '现代发展趋势' },
  ];

  return (
    <ReadingChrome
      kind="genre"
      id={genre.id}
      title={`${genre.name}（${genre.englishName}）`}
      subtitle={`游戏类型图鉴 · ${genre.familyLabel}`}
      route={`/genres/${genre.id}`}
      toc={toc}
      prev={prev ? { label: prev.name, sublabel: prev.familyLabel, to: `/genres/${prev.id}` } : undefined}
      next={next ? { label: next.name, sublabel: next.familyLabel, to: `/genres/${next.id}` } : undefined}
    >
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
        <span className="tag-badge tag-badge-blue">{genre.familyLabel}</span>
        <span className="tag-badge">{genre.shortTag}</span>
      </div>
      <h1 className="museum-h1">
        {genre.name}
        <span style={{ display: 'block', fontSize: '0.5em', fontWeight: 400, color: 'var(--text-secondary)', marginTop: 6 }}>
          {genre.englishName}
        </span>
      </h1>

      <section className="dossier-section" id="sec-def">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">01</span>
          <span>零基础定义：它是什么？</span>
        </h2>
        <div className="callout-box">
          <RichText text={genre.definition} />
        </div>
      </section>

      <section className="dossier-section" id="sec-origin">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">02</span>
          <span>最早起源与发展脉络</span>
        </h2>
        <RichText text={`${genre.origin}\n\n${genre.history}`} />
      </section>

      <section className="dossier-section" id="sec-mechanics">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">03</span>
          <span>核心玩法机制</span>
        </h2>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {genre.coreMechanics.map((m, i) => (
            <li key={i} className="prose-body">
              {m}
            </li>
          ))}
        </ul>
      </section>

      <section className="dossier-section" id="sec-diff">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">04</span>
          <span>与相近类型的关键区别</span>
        </h2>
        <div className="callout-box callout-box-brass">
          <RichText text={genre.differencesFromSimilar} />
        </div>
      </section>

      <section className="dossier-section" id="sec-case">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">05</span>
          <span>经典代表作品案例剖析</span>
        </h2>
        <RichText text={genre.classicCaseAnalysis} />
      </section>

      <section className="dossier-section" id="sec-trend">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">06</span>
          <span>现代发展趋势</span>
        </h2>
        <RichText text={genre.modernTrends} />
      </section>

      <CrossLinkStrip title="本类型馆藏代表作品" gameIds={genre.representativeGameIds} />
    </ReadingChrome>
  );
};
