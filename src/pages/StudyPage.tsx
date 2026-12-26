import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Clock,
  Download,
  FileText,
  NotebookPen,
  Trash2,
  Upload,
} from 'lucide-react';
import { computeAcademyProgress } from '../data';
import { useLearning } from '../context/LearningContext';

function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const StudyPage: React.FC = () => {
  const {
    state,
    toggleBookmark,
    deleteNote,
    exportBackupJson,
    exportNotesMarkdown,
    importBackupJson,
    clearAllData,
  } = useLearning();

  const [activeTab, setActiveTab] = useState<'progress' | 'bookmarks' | 'notes' | 'recent'>('progress');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const progress = computeAcademyProgress(state.readItems);
  const bookmarks = Object.values(state.bookmarks).sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  const notes = Object.values(state.notes).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importBackupJson(String(reader.result ?? ''));
      setStatusMessage(res.message);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  return (
    <div className="page-container">
      <div className="kicker kicker-purple">PERSONAL LEARNING ARCHIVE · LOCAL-FIRST STORAGE</div>
      <h1 className="museum-h1">我的学习书桌</h1>
      <p className="lead-copy" style={{ maxWidth: 740, marginBottom: 22 }}>
        无需注册与登录。你的学习进度、收藏展品、个人笔记与阅读偏好均通过 LocalStorage + IndexedDB 双重持久化在本地设备，支持随时导出 Markdown 笔记与 JSON 备份。
      </p>

      {/* Overall Progress Card */}
      <div
        style={{
          padding: 20,
          borderRadius: 14,
          background: 'var(--bg-gallery)',
          border: '1px solid var(--border-hairline)',
          marginBottom: 22,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <span style={{ fontWeight: 600 }}>
            全馆研读总进度：{progress.totalRead} / {progress.totalItems} 项
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-blue)', fontWeight: 600 }}>
            {progress.percent}%
          </span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${progress.percent}%` }} />
        </div>

        {/* Data Export & Import Controls */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              downloadTextFile(
                `game-art-academy-notes-${new Date().toISOString().slice(0, 10)}.md`,
                exportNotesMarkdown(),
                'text/markdown;charset=utf-8'
              );
              setStatusMessage('已导出 Markdown 格式个人学习笔记。');
            }}
          >
            <FileText size={15} />
            <span>导出笔记 (Markdown)</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              downloadTextFile(
                `game-art-academy-backup-${new Date().toISOString().slice(0, 10)}.json`,
                exportBackupJson(),
                'application/json;charset=utf-8'
              );
              setStatusMessage('已导出完整学习记录、收藏与笔记备份 (JSON)。');
            }}
          >
            <Download size={15} />
            <span>导出全量备份 (JSON)</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={15} />
            <span>导入备份</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            style={{ display: 'none' }}
            onChange={handleImportFile}
          />

          <button
            type="button"
            className="toolbar-btn"
            style={{ marginLeft: 'auto', color: '#ff9e92' }}
            onClick={() => {
              if (window.confirm('确认清空本地所有学习进度、收藏与笔记？建议先导出 JSON 备份。')) {
                clearAllData();
                setStatusMessage('已重置全部本地学习数据。');
              }
            }}
          >
            <Trash2 size={14} />
            <span>重置数据</span>
          </button>
        </div>

        {statusMessage && (
          <div
            style={{
              marginTop: 12,
              padding: '10px 14px',
              borderRadius: 10,
              background: 'rgba(56, 185, 137, 0.12)',
              border: '1px solid rgba(56, 185, 137, 0.3)',
              fontSize: '0.84rem',
              color: '#9cf3d1',
            }}
          >
            {statusMessage}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="chip-row" style={{ marginBottom: 22 }}>
        <button
          type="button"
          className={`filter-chip ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          各学院进度 ({progress.totalRead})
        </button>
        <button
          type="button"
          className={`filter-chip ${activeTab === 'bookmarks' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookmarks')}
        >
          我的收藏 ({bookmarks.length})
        </button>
        <button
          type="button"
          className={`filter-chip ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          个人笔记 ({notes.length})
        </button>
        <button
          type="button"
          className={`filter-chip ${activeTab === 'recent' ? 'active' : ''}`}
          onClick={() => setActiveTab('recent')}
        >
          最近浏览 ({state.recentVisits.length})
        </button>
      </div>

      {/* Tab 1: Per-Academy Progress */}
      {activeTab === 'progress' && (
        <div className="archive-row-list">
          {progress.wings.map((w) => {
            const pct = w.total > 0 ? Math.round((w.readCount / w.total) * 100) : 0;
            return (
              <Link key={w.id} to={w.route} className="archive-row">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="tag-badge tag-badge-brass">WING {w.wing}</span>
                    <span style={{ fontWeight: 600 }}>{w.title}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--accent-blue)' }}>
                    {w.readCount} / {w.total} ({pct}%)
                  </span>
                </div>
                <div className="progress-bar-bg" style={{ marginTop: 6 }}>
                  <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Tab 2: Bookmarks */}
      {activeTab === 'bookmarks' && (
        <div>
          {bookmarks.length === 0 ? (
            <div className="callout-box" style={{ textAlign: 'center', padding: 32 }}>
              <Bookmark size={24} color="var(--text-muted)" style={{ marginBottom: 8 }} />
              <p className="lead-copy">还没有收藏任何展品。在任意作品、公司、人物、文章或视频页点击「收藏」即可收录于此。</p>
            </div>
          ) : (
            <div className="archive-row-list">
              {bookmarks.map((b) => (
                <div key={b.key} className="archive-row">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <Link to={b.route} style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="tag-badge tag-badge-brass">{b.kind}</span>
                        <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>{b.title}</span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>{b.subtitle}</div>
                    </Link>
                    <button
                      type="button"
                      className="toolbar-btn"
                      onClick={() =>
                        toggleBookmark({
                          kind: b.kind,
                          id: b.id,
                          title: b.title,
                          subtitle: b.subtitle,
                          route: b.route,
                        })
                      }
                    >
                      移除
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Notes */}
      {activeTab === 'notes' && (
        <div>
          {notes.length === 0 ? (
            <div className="callout-box" style={{ textAlign: 'center', padding: 32 }}>
              <NotebookPen size={24} color="var(--text-muted)" style={{ marginBottom: 8 }} />
              <p className="lead-copy">还没有写下学习笔记。在任意档案或文章页点击顶部「记笔记」即可随手记录思考。</p>
            </div>
          ) : (
            <div className="archive-row-list">
              {notes.map((n) => (
                <div key={n.key} className="archive-row" style={{ gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <Link to={n.route} style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '1.05rem', color: 'var(--accent-blue)' }}>
                      {n.title}
                    </Link>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        {new Date(n.updatedAt).toLocaleDateString('zh-CN')}
                      </span>
                      <button type="button" className="toolbar-btn" onClick={() => deleteNote(n.kind, n.id)}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                  <p style={{ margin: 0, whiteSpace: 'pre-wrap', fontSize: '0.9rem', lineHeight: 1.68, color: '#dce3f2' }}>
                    {n.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Recent Visits */}
      {activeTab === 'recent' && (
        <div>
          {state.recentVisits.length === 0 ? (
            <div className="callout-box" style={{ textAlign: 'center', padding: 32 }}>
              <Clock size={24} color="var(--text-muted)" style={{ marginBottom: 8 }} />
              <p className="lead-copy">暂无最近浏览记录，开始探索任意展厅后会自动记录。</p>
            </div>
          ) : (
            <div className="archive-row-list">
              {state.recentVisits.map((v) => (
                <Link key={v.key} to={v.route} className="archive-row">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <div>
                      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>{v.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 3 }}>
                        {v.subtitle} · {new Date(v.visitedAt).toLocaleString('zh-CN')}
                      </div>
                    </div>
                    <ArrowRight size={15} color="var(--accent-blue)" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
