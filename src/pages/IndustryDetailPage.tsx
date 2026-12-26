import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { industryById, industryModules } from '../data';
import { ReadingChrome } from '../components/ReadingChrome';
import { RichText } from '../components/RichText';

export const IndustryDetailPage: React.FC = () => {
  const { id } = useParams();
  const mod = id ? industryById.get(id) : undefined;

  if (!mod) {
    return (
      <div className="page-container">
        <h1 className="museum-h1">未找到该产业课程</h1>
        <Link to="/industry" className="btn-primary">
          返回游戏产业观察
        </Link>
      </div>
    );
  }

  const idx = industryModules.findIndex((m) => m.id === mod.id);
  const prev = idx > 0 ? industryModules[idx - 1] : undefined;
  const next = idx >= 0 && idx < industryModules.length - 1 ? industryModules[idx + 1] : undefined;

  const toc = mod.sections.map((s) => ({ id: `sec-${s.id}`, label: s.title }));

  return (
    <ReadingChrome
      kind="industry"
      id={mod.id}
      title={`${mod.code}｜${mod.title}`}
      subtitle={`游戏产业观察 · ${mod.englishTitle}`}
      route={`/industry/${mod.id}`}
      toc={toc}
      references={mod.references}
      prev={prev ? { label: prev.title, sublabel: prev.code, to: `/industry/${prev.id}` } : undefined}
      next={next ? { label: next.title, sublabel: next.code, to: `/industry/${next.id}` } : undefined}
    >
      <div className="kicker">WING 08 · GAME INDUSTRY OBSERVATORY · {mod.code}</div>
      <h1 className="museum-h1">{mod.title}</h1>
      <p className="lead-copy" style={{ marginBottom: 24 }}>
        {mod.overview}
      </p>

      {mod.sections.map((sec, i) => (
        <section className="dossier-section" id={`sec-${sec.id}`} key={sec.id}>
          <h2 className="dossier-section-title">
            <span className="dossier-section-num">{String(i + 1).padStart(2, '0')}</span>
            <span>{sec.title}</span>
          </h2>
          <RichText text={sec.body} />
          {sec.dataCitation && (
            <div
              style={{
                marginTop: 12,
                padding: '10px 14px',
                borderRadius: 10,
                background: 'rgba(79, 139, 255, 0.06)',
                border: '1px solid rgba(79, 139, 255, 0.2)',
                fontSize: '0.8rem',
                color: '#a8c6ff',
                fontFamily: 'var(--font-mono)',
              }}
            >
              公开数据溯源：{sec.dataCitation}
            </div>
          )}
        </section>
      ))}

      <div className="callout-box callout-box-brass">
        <div className="kicker" style={{ marginBottom: 8 }}>
          SUMMARY · 本章产业洞察要点
        </div>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {mod.keyTakeaways.map((k, i) => (
            <li key={i} className="prose-body" style={{ fontSize: '0.94rem' }}>
              {k}
            </li>
          ))}
        </ul>
      </div>
    </ReadingChrome>
  );
};
