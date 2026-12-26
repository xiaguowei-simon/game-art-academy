import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, ExternalLink, Film, Play, X } from 'lucide-react';
import { videoResources } from '../data';
import { useLearning } from '../context/LearningContext';
import type { VideoResource } from '../types/museum';

const VIDEO_CATEGORIES: { key: 'all' | VideoResource['category']; label: string }[] = [
  { key: 'all', label: '全部影像' },
  { key: 'documentary', label: '游戏纪录片' },
  { key: 'gdc-talk', label: 'GDC 开发者演讲' },
  { key: 'design-analysis', label: '游戏设计解析' },
  { key: 'creator-interview', label: '制作人访谈' },
  { key: 'history-essay', label: '历史专题' },
  { key: 'making-of', label: '幕后制作' },
  { key: 'music-and-art', label: '音乐与艺术分析' },
];

export const VideosPage: React.FC = () => {
  const [cat, setCat] = useState<'all' | VideoResource['category']>('all');
  const [activeEmbedId, setActiveEmbedId] = useState<string | null>(null);
  const { isBookmarked, toggleBookmark } = useLearning();

  const list = videoResources.filter((v) => cat === 'all' || v.category === cat);

  return (
    <div className="page-container">
      <div className="kicker kicker-blue">VIDEO LEARNING ARCHIVE · {videoResources.length} CURATED RESOURCES</div>
      <h1 className="museum-h1">视频学习资源库</h1>
      <p className="lead-copy" style={{ maxWidth: 760, marginBottom: 22 }}>
        精选来自 GDC、Noclip、Valve 官方、任天堂 / PlayStation 官方、Game Maker&apos;s Toolkit、樱井政博等真实可信的公开影像资料。所有资源均不重新托管，尊重原作者版权，支持站外直达原始平台；对确认支持官方嵌入的视频提供内嵌预览，并始终保留原始链接入口。
      </p>

      <div className="chip-row" style={{ marginBottom: 24 }}>
        {VIDEO_CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            className={`filter-chip ${cat === c.key ? 'active' : ''}`}
            onClick={() => setCat(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="exhibit-grid">
        {list.map((v) => {
          const saved = isBookmarked('video', v.id);
          const isEmbedded = activeEmbedId === v.id && v.embedAllowed && v.youtubeId;

          return (
            <article key={v.id} className="exhibit-card">
              <div className="exhibit-card-body" style={{ padding: 20, gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    <span className="tag-badge tag-badge-blue">{v.categoryLabel}</span>
                    <span className="tag-badge">{v.platform}</span>
                    <span className="tag-badge">{v.duration}</span>
                  </div>
                  <button
                    type="button"
                    className={`toolbar-btn ${saved ? 'saved' : ''}`}
                    style={{ padding: '5px 9px' }}
                    onClick={() =>
                      toggleBookmark({
                        kind: 'video',
                        id: v.id,
                        title: v.chineseTitle,
                        subtitle: `${v.creatorOrChannel} · ${v.platform}`,
                        route: '/videos',
                      })
                    }
                    aria-label={saved ? '取消收藏视频' : '收藏视频'}
                  >
                    {saved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                  </button>
                </div>

                <div>
                  <h2 className="museum-h3" style={{ fontSize: '1.12rem', marginBottom: 3 }}>
                    {v.chineseTitle}
                  </h2>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {v.title} · 频道 / 作者：{v.creatorOrChannel}（{v.language}）
                  </div>
                </div>

                {isEmbedded && (
                  <div style={{ margin: '6px 0' }}>
                    <div className="video-frame-wrap">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                        title={v.chineseTitle}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <button
                      type="button"
                      className="toolbar-btn"
                      style={{ marginTop: 8 }}
                      onClick={() => setActiveEmbedId(null)}
                    >
                      <X size={13} /> 收起内嵌播放器
                    </button>
                  </div>
                )}

                <p style={{ fontSize: '0.87rem', color: 'var(--text-secondary)', lineHeight: 1.62, margin: 0 }}>
                  {v.summary}
                </p>

                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'rgba(217, 164, 91, 0.07)',
                    border: '1px solid rgba(217, 164, 91, 0.2)',
                    fontSize: '0.82rem',
                    color: '#e6d4b3',
                    lineHeight: 1.55,
                  }}
                >
                  <strong>推荐学习理由：</strong>
                  {v.whyWatch}
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    marginTop: 'auto',
                    paddingTop: 8,
                    borderTop: '1px solid var(--border-hairline)',
                  }}
                >
                  <Link
                    to={v.linkedAcademyPath}
                    style={{ fontSize: '0.78rem', color: 'var(--accent-purple)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  >
                    <Film size={13} /> 对应课程：{v.linkedAcademyLabel}
                  </Link>

                  <div style={{ display: 'flex', gap: 8 }}>
                    {v.embedAllowed && v.youtubeId && !isEmbedded && (
                      <button
                        type="button"
                        className="toolbar-btn active"
                        onClick={() => setActiveEmbedId(v.id)}
                      >
                        <Play size={13} /> 站内预览
                      </button>
                    )}
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    >
                      <span>前往原站观看</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
