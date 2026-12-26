import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  List,
  NotebookPen,
  Save,
  Trash2,
  Type,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import type { EntityKind, FontScale, ReferenceLink } from '../types/museum';

export interface TocItem {
  id: string;
  label: string;
}

export interface NavNeighbor {
  label: string;
  sublabel?: string;
  to: string;
}

interface ReadingChromeProps {
  kind: EntityKind;
  id: string;
  title: string;
  subtitle: string;
  route: string;
  toc?: TocItem[];
  prev?: NavNeighbor;
  next?: NavNeighbor;
  references?: ReferenceLink[];
  children: React.ReactNode;
}

const FONT_LABELS: { value: FontScale; label: string }[] = [
  { value: 'sm', label: '小' },
  { value: 'md', label: '标准' },
  { value: 'lg', label: '大' },
  { value: 'xl', label: '特大' },
];

export const ReadingChrome: React.FC<ReadingChromeProps> = ({
  kind,
  id,
  title,
  subtitle,
  route,
  toc = [],
  prev,
  next,
  references = [],
  children,
}) => {
  const {
    state,
    isRead,
    toggleRead,
    isBookmarked,
    toggleBookmark,
    getNote,
    saveNote,
    deleteNote,
    recordVisit,
    setFontScale,
    toggleFocusMode,
  } = useLearning();

  const [scrollPct, setScrollPct] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [showToc, setShowToc] = useState(false);
  const [showNoteEditor, setShowNoteEditor] = useState(false);

  const existingNote = getNote(kind, id);
  const [noteDraft, setNoteDraft] = useState(existingNote?.content ?? '');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  useEffect(() => {
    setNoteDraft(existingNote?.content ?? '');
  }, [existingNote?.content, id, kind]);

  useEffect(() => {
    recordVisit({ kind, id, title, subtitle, route });
  }, [kind, id, title, subtitle, route, recordVisit]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      setScrollPct(pct);
      setShowBackTop(window.scrollY > 380);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const read = isRead(kind, id);
  const bookmarked = isBookmarked(kind, id);

  const handleSaveNote = () => {
    saveNote({ kind, id, title, route, content: noteDraft });
    setNoteSavedToast(true);
    window.setTimeout(() => setNoteSavedToast(false), 1800);
  };

  const jumpTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setShowToc(false);
  };

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="reading-progress-track" aria-hidden="true">
        <div className="reading-progress-bar" style={{ width: `${scrollPct}%` }} />
      </div>

      <article className="reading-container">
        {/* Reading Controls Toolbar */}
        <div className="dossier-toolbar" role="region" aria-label="阅读与学习工具栏">
          <div className="toolbar-group">
            <button
              type="button"
              className={`toolbar-btn ${read ? 'done' : ''}`}
              onClick={() => toggleRead(kind, id)}
            >
              {read ? <CheckCircle2 size={15} /> : <Circle size={15} />}
              <span>{read ? '已读完' : '标记已读'}</span>
            </button>

            <button
              type="button"
              className={`toolbar-btn ${bookmarked ? 'saved' : ''}`}
              onClick={() => toggleBookmark({ kind, id, title, subtitle, route })}
            >
              {bookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
              <span>{bookmarked ? '已收藏' : '收藏'}</span>
            </button>

            <button
              type="button"
              className={`toolbar-btn ${existingNote ? 'active' : ''}`}
              onClick={() => setShowNoteEditor((v) => !v)}
            >
              <NotebookPen size={15} />
              <span>{existingNote ? '查看笔记' : '记笔记'}</span>
            </button>

            {toc.length > 0 && (
              <button
                type="button"
                className={`toolbar-btn ${showToc ? 'active' : ''}`}
                onClick={() => setShowToc((v) => !v)}
              >
                <List size={15} />
                <span>目录</span>
              </button>
            )}
          </div>

          <div className="toolbar-group">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                marginRight: 2,
              }}
            >
              <Type size={13} />
            </span>
            {FONT_LABELS.map((f) => (
              <button
                key={f.value}
                type="button"
                className={`toolbar-btn ${state.readingPrefs.fontScale === f.value ? 'active' : ''}`}
                style={{ padding: '5px 8px' }}
                onClick={() => setFontScale(f.value)}
              >
                {f.label}
              </button>
            ))}

            <button
              type="button"
              className={`toolbar-btn ${state.readingPrefs.focusMode ? 'active' : ''}`}
              onClick={toggleFocusMode}
              title="切换沉浸阅读模式"
            >
              {state.readingPrefs.focusMode ? <EyeOff size={15} /> : <Eye size={15} />}
              <span>{state.readingPrefs.focusMode ? '退出专注' : '专注阅读'}</span>
            </button>
          </div>
        </div>

        {/* Interactive TOC */}
        {showToc && toc.length > 0 && (
          <nav className="toc-panel" aria-label="本页目录">
            <div className="kicker">CURATORIAL TABLE OF CONTENTS · 本页目录跳转</div>
            <div className="toc-list">
              {toc.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="toc-jump-btn"
                  onClick={() => jumpTo(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}

        {/* Inline Personal Note Drawer */}
        {showNoteEditor && (
          <section className="note-drawer" aria-label="个人学习笔记">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <span className="kicker kicker-purple">PERSONAL STUDY NOTE · 个人笔记（本地持久化）</span>
              {noteSavedToast && (
                <span style={{ fontSize: '0.76rem', color: 'var(--accent-emerald)' }}>已保存到本地</span>
              )}
            </div>
            <textarea
              className="note-textarea"
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder={`写下你对「${title}」的思考、灵感或疑问……笔记将自动保存在你的设备中，可在「我的学习」页面导出。`}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <button type="button" className="btn-primary" onClick={handleSaveNote}>
                <Save size={15} />
                <span>保存笔记</span>
              </button>
              {existingNote && (
                <button
                  type="button"
                  className="toolbar-btn"
                  onClick={() => {
                    deleteNote(kind, id);
                    setNoteDraft('');
                  }}
                >
                  <Trash2 size={14} />
                  <span>删除</span>
                </button>
              )}
            </div>
          </section>
        )}

        {/* Main Dossier / Essay Content */}
        {children}

        {/* Reliable Further Reading References */}
        {references.length > 0 && (
          <section className="dossier-section" id="sec-references" style={{ marginTop: 34 }}>
            <h2 className="dossier-section-title">
              <span className="dossier-section-num">REF</span>
              <span>延伸阅读与参考档案</span>
            </h2>
            <ul className="reference-list">
              {references.map((ref, idx) => (
                <li key={idx} className="reference-item">
                  <div>
                    <a href={ref.url} target="_blank" rel="noopener noreferrer">
                      {ref.title}
                    </a>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      来源：{ref.source}
                      {ref.note ? ` · ${ref.note}` : ''}
                    </div>
                  </div>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`打开外部资料 ${ref.title}`}
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <ExternalLink size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Bottom Completion Prompt */}
        <div
          style={{
            marginTop: 32,
            padding: '16px 18px',
            borderRadius: 12,
            background: 'var(--bg-gallery)',
            border: '1px solid var(--border-hairline)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 600 }}>完成本篇展品研读了吗？</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
              标记为已读可同步更新你的学院学习进度条，并随时记录个人读书笔记。
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className={`toolbar-btn ${read ? 'done' : ''}`}
              onClick={() => toggleRead(kind, id)}
            >
              {read ? <CheckCircle2 size={15} /> : <Circle size={15} />}
              <span>{read ? '已完成研读' : '标记为已读'}</span>
            </button>
            <button
              type="button"
              className="toolbar-btn"
              onClick={() => setShowNoteEditor(true)}
            >
              <NotebookPen size={15} />
              <span>写学习笔记</span>
            </button>
          </div>
        </div>

        {/* Previous / Next Navigation */}
        {(prev || next) && (
          <nav className="prev-next-nav" aria-label="上一篇与下一篇">
            {prev ? (
              <Link to={prev.to} className="prev-next-card">
                <span
                  style={{
                    fontSize: '0.74rem',
                    color: 'var(--text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <ChevronLeft size={14} /> 上一篇
                </span>
                <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>{prev.label}</span>
                {prev.sublabel && (
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{prev.sublabel}</span>
                )}
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link to={next.to} className="prev-next-card" style={{ textAlign: 'right', alignItems: 'flex-end' }}>
                <span
                  style={{
                    fontSize: '0.74rem',
                    color: 'var(--text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  下一篇 <ChevronRight size={14} />
                </span>
                <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>{next.label}</span>
                {next.sublabel && (
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{next.sublabel}</span>
                )}
              </Link>
            )}
          </nav>
        )}
      </article>

      {showBackTop && (
        <button
          type="button"
          className="back-to-top-btn"
          aria-label="返回顶部"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
};
