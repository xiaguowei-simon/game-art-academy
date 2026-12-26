import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { caseStudiesData } from '../data';
import { MuseumArtwork } from '../components/MuseumArtwork';
import { useLearning } from '../context/LearningContext';

export const CaseStudiesPage: React.FC = () => {
  const { isRead } = useLearning();

  return (
    <div className="page-container">
      <div className="kicker kicker-purple">SPECIAL RESEARCH · {caseStudiesData.length} DEEP CASE STUDIES</div>
      <h1 className="museum-h1">深度专题案例研究区</h1>
      <p className="lead-copy" style={{ maxWidth: 740, marginBottom: 28 }}>
        精选电子游戏史上最具转折意义的 12 个核心设计命题。每篇专题均按照「背景 → 核心问题 → 设计分析 → 技术分析 → 艺术分析 → 行业影响 → 值得借鉴之处」的学术评论框架展开，并与对应作品、公司及制作人档案深度互联。
      </p>

      <div className="exhibit-grid">
        {caseStudiesData.map((cs) => {
          const read = isRead('case-study', cs.id);
          const isRockstar = cs.relatedCompanyIds.includes('rockstar-games');
          return (
            <Link
              key={cs.id}
              to={`/cases/${cs.id}`}
              className={`exhibit-card ${isRockstar ? 'rockstar-card' : ''}`}
            >
              <MuseumArtwork
                theme={cs.theme}
                accentColor={cs.accentColor}
                catalogNumber={cs.code}
                sublabel={`约 ${cs.readingMinutes} 分钟`}
                height={116}
              />
              <div className="exhibit-card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  {isRockstar ? (
                    <span className="tag-badge tag-badge-rockstar">Rockstar 专题案例</span>
                  ) : (
                    <span className="tag-badge tag-badge-purple">深度案例</span>
                  )}
                  {read && <CheckCircle2 size={15} color="var(--accent-emerald)" />}
                </div>
                <h2 className="museum-h3" style={{ fontSize: '1.14rem', marginTop: 4 }}>
                  {cs.title}
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.58, margin: '2px 0 10px', flex: 1 }}>
                  {cs.subtitle}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={13} /> 7 维深度拆解
                  </span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--accent-blue)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    阅读全文 <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
