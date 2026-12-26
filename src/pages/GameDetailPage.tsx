import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { allGames, gameById } from '../data';
import { ReadingChrome } from '../components/ReadingChrome';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { RichText } from '../components/RichText';
import { CrossLinkStrip } from '../components/CrossLinkStrip';

export const GameDetailPage: React.FC = () => {
  const { id } = useParams();
  const game = id ? gameById.get(id) : undefined;

  if (!game) {
    return (
      <div className="page-container">
        <h1 className="museum-h1">未找到该作品档案</h1>
        <Link to="/games" className="btn-primary">
          返回经典游戏博物馆
        </Link>
      </div>
    );
  }

  const idx = allGames.findIndex((g) => g.id === game.id);
  const prev = idx > 0 ? allGames[idx - 1] : undefined;
  const next = idx >= 0 && idx < allGames.length - 1 ? allGames[idx + 1] : undefined;

  const toc = [
    { id: 'sec-birth', label: '诞生背景' },
    { id: 'sec-gameplay', label: '核心玩法' },
    { id: 'sec-world', label: '世界观与剧情' },
    { id: 'sec-art', label: '美术与声音' },
    { id: 'sec-innovations', label: '核心创新' },
    { id: 'sec-impact', label: '行业历史影响' },
    { id: 'sec-today', label: '为何今天仍值得了解' },
  ];

  return (
    <ReadingChrome
      kind="game"
      id={game.id}
      title={`${game.chineseTitle}（${game.title}）`}
      subtitle={`${game.catalogNumber} · ${game.releaseYear} · ${game.developer}`}
      route={`/games/${game.id}`}
      toc={toc}
      references={game.references}
      prev={
        prev
          ? { label: prev.chineseTitle, sublabel: `${prev.catalogNumber} · ${prev.releaseYear}`, to: `/games/${prev.id}` }
          : undefined
      }
      next={
        next
          ? { label: next.chineseTitle, sublabel: `${next.catalogNumber} · ${next.releaseYear}`, to: `/games/${next.id}` }
          : undefined
      }
    >
      <div style={{ marginBottom: 20 }}>
        <MuseumArtwork
          theme={game.theme}
          accentColor={game.accentColor}
          catalogNumber={`EXHIBIT ${game.catalogNumber}`}
          sublabel={String(game.releaseYear)}
          label={game.title}
          height={188}
          variant="banner"
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <span className="kicker">WING 02 · CLASSIC GAME DOSSIER</span>
        {game.isRockstarSpotlight && (
          <span className="tag-badge tag-badge-rockstar">Rockstar Games 重点特展</span>
        )}
      </div>

      <h1 className="museum-h1">
        {game.chineseTitle}
        <span
          style={{
            display: 'block',
            fontSize: '0.5em',
            fontWeight: 400,
            color: 'var(--text-secondary)',
            marginTop: 6,
            fontFamily: 'var(--font-sans)',
          }}
        >
          {game.title}（{game.releaseYear}）
        </span>
      </h1>

      <p className="lead-copy">{game.tagline}</p>

      {/* Archival Metadata Plaque: Strictly separates Developer vs Publisher & Regional Release */}
      <div className="spec-plaque" aria-label="作品核心档案铭牌">
        <div>
          <div className="spec-cell-label">开发商 DEVELOPER</div>
          <div className="spec-cell-value">{game.developer}</div>
        </div>
        <div>
          <div className="spec-cell-label">发行商 PUBLISHER</div>
          <div className="spec-cell-value">{game.publisher}</div>
        </div>
        <div>
          <div className="spec-cell-label">首发与地区发行日期</div>
          <div className="spec-cell-value">{game.releaseDetails}</div>
        </div>
        <div>
          <div className="spec-cell-label">首发平台 INITIAL PLATFORMS</div>
          <div className="spec-cell-value">{game.initialPlatforms.join(' / ')}</div>
        </div>
        <div>
          <div className="spec-cell-label">所属类型 GENRES</div>
          <div className="spec-cell-value">{game.genres.join(' · ')}</div>
        </div>
      </div>

      <section className="dossier-section" id="sec-birth">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">01</span>
          <span>作品诞生背景</span>
        </h2>
        <RichText text={game.birthContext} />
      </section>

      <section className="dossier-section" id="sec-gameplay">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">02</span>
          <span>核心玩法与机制设计</span>
        </h2>
        <RichText text={game.coreGameplay} />
      </section>

      <section className="dossier-section" id="sec-world">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">03</span>
          <span>世界观与剧情导读（无重大剧透）</span>
        </h2>
        <RichText text={game.worldAndStory} />
      </section>

      <section className="dossier-section" id="sec-art">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">04</span>
          <span>美术风格与声音艺术</span>
        </h2>
        <RichText text={game.artAndAudio} />
      </section>

      <section className="dossier-section" id="sec-innovations">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">05</span>
          <span>突破与创新之处</span>
        </h2>
        <RichText text={game.innovations} />
      </section>

      <section className="dossier-section" id="sec-impact">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">06</span>
          <span>对电子游戏行业的历史影响</span>
        </h2>
        <RichText text={game.historicalImpact} />
      </section>

      <section className="dossier-section" id="sec-today">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">07</span>
          <span>为什么今天仍然值得了解</span>
        </h2>
        <div className={game.isRockstarSpotlight ? 'callout-box callout-box-rockstar' : 'callout-box callout-box-brass'}>
          <RichText text={game.whyStillRelevant} />
        </div>
      </section>

      <CrossLinkStrip
        title="双向关联档案：公司、创作者、案例与同类经典"
        companyIds={game.companyIds}
        creatorIds={game.creatorIds}
        caseStudyIds={game.relatedCaseStudyIds}
        gameIds={game.relatedGameIds}
        eraId={game.eraId}
        genreIds={game.genreIds}
      />
    </ReadingChrome>
  );
};
