import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { hardwareById, hardwarePlatforms } from '../data';
import { ReadingChrome } from '../components/ReadingChrome';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { RichText } from '../components/RichText';
import { CrossLinkStrip } from '../components/CrossLinkStrip';

export const HardwareDetailPage: React.FC = () => {
  const { id } = useParams();
  const hw = id ? hardwareById.get(id) : undefined;

  if (!hw) {
    return (
      <div className="page-container">
        <h1 className="museum-h1">未找到该硬件档案</h1>
        <Link to="/hardware" className="btn-primary">
          返回主机与技术史
        </Link>
      </div>
    );
  }

  const idx = hardwarePlatforms.findIndex((h) => h.id === hw.id);
  const prev = idx > 0 ? hardwarePlatforms[idx - 1] : undefined;
  const next = idx >= 0 && idx < hardwarePlatforms.length - 1 ? hardwarePlatforms[idx + 1] : undefined;

  const toc = [
    { id: 'sec-bg', label: '发布背景' },
    { id: 'sec-tech', label: '核心技术架构' },
    { id: 'sec-traits', label: '硬件特点与交互创新' },
    { id: 'sec-delta', label: '与上一代的主要区别' },
    { id: 'sec-impact', label: '商业表现与历史影响' },
  ];

  return (
    <ReadingChrome
      kind="hardware"
      id={hw.id}
      title={`${hw.name}（${hw.releaseYear}）`}
      subtitle={`主机与技术史 · ${hw.makerLabel} · ${hw.generation}`}
      route={`/hardware/${hw.id}`}
      toc={toc}
      prev={prev ? { label: prev.name, sublabel: `${prev.makerLabel} · ${prev.releaseYear}`, to: `/hardware/${prev.id}` } : undefined}
      next={next ? { label: next.name, sublabel: `${next.makerLabel} · ${next.releaseYear}`, to: `/hardware/${next.id}` } : undefined}
    >
      <div style={{ marginBottom: 20 }}>
        <MuseumArtwork
          theme="hardware-blueprint"
          catalogNumber={`${hw.makerLabel} · ${hw.releaseYear}`}
          sublabel={hw.generation}
          label={hw.name}
          height={164}
          variant="banner"
        />
      </div>

      <div className="kicker kicker-blue">WING 06 · HARDWARE DOSSIER</div>
      <h1 className="museum-h1">
        {hw.name}
        {hw.chineseName !== hw.name && (
          <span style={{ display: 'block', fontSize: '0.5em', fontWeight: 400, color: 'var(--text-secondary)', marginTop: 6 }}>
            {hw.chineseName}
          </span>
        )}
      </h1>

      <div className="spec-plaque">
        <div>
          <div className="spec-cell-label">厂商 / 阵营</div>
          <div className="spec-cell-value">{hw.makerLabel}</div>
        </div>
        <div>
          <div className="spec-cell-label">世代定位</div>
          <div className="spec-cell-value">{hw.generation}</div>
        </div>
        <div>
          <div className="spec-cell-label">首发与地区发售信息</div>
          <div className="spec-cell-value">{hw.releaseDetails}</div>
        </div>
      </div>

      <section className="dossier-section" id="sec-bg">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">01</span>
          <span>发布背景</span>
        </h2>
        <RichText text={hw.background} />
      </section>

      <section className="dossier-section" id="sec-tech">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">02</span>
          <span>核心技术与架构</span>
        </h2>
        <RichText text={hw.coreTech} />
      </section>

      <section className="dossier-section" id="sec-traits">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">03</span>
          <span>硬件特点与交互设计</span>
        </h2>
        <RichText text={hw.hardwareTraits} />
      </section>

      <section className="dossier-section" id="sec-delta">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">04</span>
          <span>与上一代的主要区别</span>
        </h2>
        <div className="callout-box">
          <RichText text={hw.deltaFromPredecessor} />
        </div>
      </section>

      <section className="dossier-section" id="sec-impact">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">05</span>
          <span>商业表现及历史影响</span>
        </h2>
        <RichText text={hw.commercialAndImpact} />
      </section>

      <CrossLinkStrip
        title="本平台代表作品与关联公司"
        gameIds={hw.flagshipGameIds}
        companyIds={hw.companyId ? [hw.companyId] : []}
      />
    </ReadingChrome>
  );
};
