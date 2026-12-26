import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { designArtById, designArtChapters } from '../data';
import { ReadingChrome } from '../components/ReadingChrome';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { RichText } from '../components/RichText';

export const DesignArtDetailPage: React.FC = () => {
  const { id } = useParams();
  const chapter = id ? designArtById.get(id) : undefined;

  if (!chapter) {
    return (
      <div className="page-container">
        <h1 className="museum-h1">未找到该课程章节</h1>
        <Link to="/design-art" className="btn-primary">
          返回游戏设计与艺术
        </Link>
      </div>
    );
  }

  const idx = designArtChapters.findIndex((c) => c.id === chapter.id);
  const prev = idx > 0 ? designArtChapters[idx - 1] : undefined;
  const next = idx >= 0 && idx < designArtChapters.length - 1 ? designArtChapters[idx + 1] : undefined;

  const toc = [
    ...chapter.sections.map((s) => ({ id: `sec-${s.id}`, label: s.title })),
    { id: 'sec-artworks', label: '经典作品艺术精读' },
  ];

  return (
    <ReadingChrome
      kind="design"
      id={chapter.id}
      title={`${chapter.code}｜${chapter.title}`}
      subtitle={`游戏设计与艺术 · ${chapter.englishTitle}`}
      route={`/design-art/${chapter.id}`}
      toc={toc}
      references={chapter.references}
      prev={prev ? { label: prev.title, sublabel: prev.code, to: `/design-art/${prev.id}` } : undefined}
      next={next ? { label: next.title, sublabel: next.code, to: `/design-art/${next.id}` } : undefined}
    >
      <div style={{ marginBottom: 20 }}>
        <MuseumArtwork
          theme={chapter.theme}
          accentColor={chapter.accentColor}
          catalogNumber={chapter.code}
          sublabel={`约 ${chapter.readingMinutes} 分钟`}
          label={chapter.englishTitle}
          height={176}
          variant="banner"
        />
      </div>

      <div className="kicker kicker-purple">WING 05 · GAME DESIGN &amp; ART</div>
      <h1 className="museum-h1">{chapter.title}</h1>
      <p className="lead-copy" style={{ marginBottom: 26 }}>
        {chapter.introduction}
      </p>

      {chapter.sections.map((sec, i) => (
        <section className="dossier-section" id={`sec-${sec.id}`} key={sec.id}>
          <h2 className="dossier-section-title">
            <span className="dossier-section-num">{String(i + 1).padStart(2, '0')}</span>
            <span>{sec.title}</span>
          </h2>
          <RichText text={sec.body} />
          <div className="callout-box callout-box-brass" style={{ marginTop: 14 }}>
            <div className="kicker" style={{ marginBottom: 4 }}>
              KEY TAKEAWAY · 核心要点
            </div>
            <div style={{ fontSize: '0.92rem', color: '#f1e4cc', lineHeight: 1.65 }}>
              {sec.keyTakeaway}
            </div>
          </div>
        </section>
      ))}

      <section className="dossier-section" id="sec-artworks">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">WORKS</span>
          <span>代表作品艺术精读</span>
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {chapter.featuredArtworkAnalyses.map((art, i) => (
            <div
              key={i}
              style={{
                padding: 18,
                borderRadius: 14,
                background: 'var(--bg-gallery)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div>
                  <span className="tag-badge tag-badge-purple" style={{ marginBottom: 6 }}>
                    剖析视角：{art.lens}
                  </span>
                  <h3 className="museum-h3" style={{ marginBottom: 0 }}>
                    {art.gameName}
                  </h3>
                </div>
                <Link to={`/games/${art.gameId}`} className="toolbar-btn">
                  <span>作品档案</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
              <RichText text={art.analysis} />
            </div>
          ))}
        </div>
      </section>

      <div className="callout-box">
        <div className="kicker kicker-blue" style={{ marginBottom: 6 }}>
          REFLECTION · 延伸思考
        </div>
        <p className="prose-body" style={{ margin: 0, fontSize: '0.94rem' }}>
          {chapter.reflectionPrompt}
        </p>
      </div>
    </ReadingChrome>
  );
};
