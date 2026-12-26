import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { creatorById, creatorsData } from '../data';
import { ReadingChrome } from '../components/ReadingChrome';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { RichText } from '../components/RichText';
import { CrossLinkStrip } from '../components/CrossLinkStrip';

export const CreatorDetailPage: React.FC = () => {
  const { id } = useParams();
  const creator = id ? creatorById.get(id) : undefined;

  if (!creator) {
    return (
      <div className="page-container">
        <h1 className="museum-h1">未找到该创作者档案</h1>
        <Link to="/creators" className="btn-primary">
          返回传奇制作人列表
        </Link>
      </div>
    );
  }

  const idx = creatorsData.findIndex((c) => c.id === creator.id);
  const prev = idx > 0 ? creatorsData[idx - 1] : undefined;
  const next = idx >= 0 && idx < creatorsData.length - 1 ? creatorsData[idx + 1] : undefined;

  const toc = [
    { id: 'sec-role', label: '角色与职能辨析' },
    { id: 'sec-bio', label: '人物生平' },
    { id: 'sec-entry', label: '入行经历' },
    { id: 'sec-philosophy', label: '创作理念' },
    { id: 'sec-contrib', label: '对游戏行业的贡献' },
  ];

  return (
    <ReadingChrome
      kind="creator"
      id={creator.id}
      title={`${creator.chineseName}（${creator.name}）`}
      subtitle={`传奇创作者档案 · ${creator.roles.join(' / ')}`}
      route={`/creators/${creator.id}`}
      toc={toc}
      references={creator.interviewsAndTalks}
      prev={
        prev
          ? { label: prev.chineseName, sublabel: prev.roles.slice(0, 2).join(' / '), to: `/creators/${prev.id}` }
          : undefined
      }
      next={
        next
          ? { label: next.chineseName, sublabel: next.roles.slice(0, 2).join(' / '), to: `/creators/${next.id}` }
          : undefined
      }
    >
      <div style={{ marginBottom: 20 }}>
        <MuseumArtwork
          theme={creator.theme}
          accentColor={creator.accentColor}
          catalogNumber={creator.nationality}
          sublabel={creator.lifespan}
          label={creator.name}
          height={168}
          variant="banner"
        />
      </div>

      <div className="kicker kicker-purple">WING 03 · CREATOR ARCHIVE</div>
      <h1 className="museum-h1">
        {creator.chineseName}
        <span style={{ display: 'block', fontSize: '0.5em', fontWeight: 400, color: 'var(--text-secondary)', marginTop: 6 }}>
          {creator.name}
        </span>
      </h1>
      <p className="lead-copy">{creator.epithet}</p>

      <div className="spec-plaque">
        <div>
          <div className="spec-cell-label">准确职务与身份 ROLES</div>
          <div className="spec-cell-value">{creator.roles.join(' · ')}</div>
        </div>
        <div>
          <div className="spec-cell-label">核心供职机构 AFFILIATIONS</div>
          <div className="spec-cell-value">{creator.primaryAffiliations}</div>
        </div>
        <div>
          <div className="spec-cell-label">国籍与年代</div>
          <div className="spec-cell-value">
            {creator.nationality}（{creator.lifespan}）
          </div>
        </div>
      </div>

      <section className="dossier-section" id="sec-role">
        <div className="callout-box callout-box-brass">
          <div className="kicker" style={{ marginBottom: 6 }}>
            ROLE CLARIFICATION · 职位与分工辨析
          </div>
          <p className="prose-body" style={{ margin: 0, fontSize: '0.94rem' }}>
            {creator.roleClarification}
          </p>
        </div>
      </section>

      <section className="dossier-section" id="sec-bio">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">01</span>
          <span>人物生平</span>
        </h2>
        <RichText text={creator.biography} />
      </section>

      <section className="dossier-section" id="sec-entry">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">02</span>
          <span>入行经历与关键转折</span>
        </h2>
        <RichText text={creator.industryEntry} />
      </section>

      <section className="dossier-section" id="sec-philosophy">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">03</span>
          <span>创作理念与方法论</span>
        </h2>
        <RichText text={creator.creativePhilosophy} />
      </section>

      <section className="dossier-section" id="sec-contrib">
        <h2 className="dossier-section-title">
          <span className="dossier-section-num">04</span>
          <span>对电子游戏行业的贡献</span>
        </h2>
        <RichText text={creator.contributions} />
      </section>

      <CrossLinkStrip
        title="关联公司与代表作品档案"
        companyIds={creator.companyIds}
        gameIds={creator.notableGameIds}
      />
    </ReadingChrome>
  );
};
