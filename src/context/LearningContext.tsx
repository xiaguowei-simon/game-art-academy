import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import type {
  EntityKind,
  FontScale,
  LearningStoreState,
  StudyBookmark,
  StudyNote,
  RecentVisit,
} from '../types/museum';

const STORAGE_KEY = 'game-art-academy-study-v1';
const IDB_NAME = 'GameArtAcademyDB';
const IDB_STORE = 'study_state';

const DEFAULT_STATE: LearningStoreState = {
  version: 1,
  readItems: {},
  bookmarks: {},
  notes: {},
  recentVisits: [],
  readingPrefs: {
    fontScale: 'md',
    focusMode: false,
  },
};

function openStudyDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function saveToIndexedDb(state: LearningStoreState): Promise<void> {
  const db = await openStudyDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(state, STORAGE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function loadFromIndexedDb(): Promise<LearningStoreState | null> {
  const db = await openStudyDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
      req.onsuccess = () => {
        const res = req.result as LearningStoreState | undefined;
        resolve(res && typeof res === 'object' ? res : null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function loadFromLocalStorage(): LearningStoreState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LearningStoreState>;
    return {
      version: 1,
      readItems: parsed.readItems ?? {},
      bookmarks: parsed.bookmarks ?? {},
      notes: parsed.notes ?? {},
      recentVisits: Array.isArray(parsed.recentVisits) ? parsed.recentVisits : [],
      readingPrefs: {
        fontScale: parsed.readingPrefs?.fontScale ?? 'md',
        focusMode: Boolean(parsed.readingPrefs?.focusMode),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function makeItemKey(kind: EntityKind, id: string): string {
  return `${kind}:${id}`;
}

interface LearningContextValue {
  state: LearningStoreState;
  isRead: (kind: EntityKind, id: string) => boolean;
  toggleRead: (kind: EntityKind, id: string) => void;
  markRead: (kind: EntityKind, id: string) => void;
  isBookmarked: (kind: EntityKind, id: string) => boolean;
  toggleBookmark: (item: Omit<StudyBookmark, 'key' | 'savedAt'>) => void;
  getNote: (kind: EntityKind, id: string) => StudyNote | undefined;
  saveNote: (item: { kind: EntityKind; id: string; title: string; route: string; content: string }) => void;
  deleteNote: (kind: EntityKind, id: string) => void;
  recordVisit: (visit: Omit<RecentVisit, 'key' | 'visitedAt'>) => void;
  setFontScale: (scale: FontScale) => void;
  toggleFocusMode: () => void;
  setFocusMode: (value: boolean) => void;
  exportBackupJson: () => string;
  exportNotesMarkdown: () => string;
  importBackupJson: (raw: string) => { ok: boolean; message: string };
  clearAllData: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LearningStoreState>(() => loadFromLocalStorage());

  // Hydrate from IndexedDB if localStorage was empty (e.g. Safari/iOS storage restoration)
  useEffect(() => {
    let mounted = true;
    loadFromIndexedDb().then((idbState) => {
      if (!mounted || !idbState) return;
      setState((prev) => {
        const prevCount =
          Object.keys(prev.readItems).length +
          Object.keys(prev.bookmarks).length +
          Object.keys(prev.notes).length;
        const idbCount =
          Object.keys(idbState.readItems ?? {}).length +
          Object.keys(idbState.bookmarks ?? {}).length +
          Object.keys(idbState.notes ?? {}).length;
        if (prevCount === 0 && idbCount > 0) {
          return {
            ...DEFAULT_STATE,
            ...idbState,
            readingPrefs: {
              ...DEFAULT_STATE.readingPrefs,
              ...(idbState.readingPrefs ?? {}),
            },
          };
        }
        return prev;
      });
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Dual persist to LocalStorage + IndexedDB
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
    void saveToIndexedDb(state);
  }, [state]);

  const isRead = useCallback(
    (kind: EntityKind, id: string) => Boolean(state.readItems[makeItemKey(kind, id)]),
    [state.readItems]
  );

  const toggleRead = useCallback((kind: EntityKind, id: string) => {
    const key = makeItemKey(kind, id);
    setState((prev) => {
      const next = { ...prev.readItems };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = new Date().toISOString();
      }
      return { ...prev, readItems: next };
    });
  }, []);

  const markRead = useCallback((kind: EntityKind, id: string) => {
    const key = makeItemKey(kind, id);
    setState((prev) => {
      if (prev.readItems[key]) return prev;
      return {
        ...prev,
        readItems: { ...prev.readItems, [key]: new Date().toISOString() },
      };
    });
  }, []);

  const isBookmarked = useCallback(
    (kind: EntityKind, id: string) => Boolean(state.bookmarks[makeItemKey(kind, id)]),
    [state.bookmarks]
  );

  const toggleBookmark = useCallback((item: Omit<StudyBookmark, 'key' | 'savedAt'>) => {
    const key = makeItemKey(item.kind, item.id);
    setState((prev) => {
      const next = { ...prev.bookmarks };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = { ...item, key, savedAt: new Date().toISOString() };
      }
      return { ...prev, bookmarks: next };
    });
  }, []);

  const getNote = useCallback(
    (kind: EntityKind, id: string) => state.notes[makeItemKey(kind, id)],
    [state.notes]
  );

  const saveNote = useCallback(
    (item: { kind: EntityKind; id: string; title: string; route: string; content: string }) => {
      const key = makeItemKey(item.kind, item.id);
      const trimmed = item.content.trim();
      setState((prev) => {
        const next = { ...prev.notes };
        if (!trimmed) {
          delete next[key];
        } else {
          next[key] = {
            key,
            kind: item.kind,
            id: item.id,
            title: item.title,
            route: item.route,
            content: item.content,
            updatedAt: new Date().toISOString(),
          };
        }
        return { ...prev, notes: next };
      });
    },
    []
  );

  const deleteNote = useCallback((kind: EntityKind, id: string) => {
    const key = makeItemKey(kind, id);
    setState((prev) => {
      const next = { ...prev.notes };
      delete next[key];
      return { ...prev, notes: next };
    });
  }, []);

  const recordVisit = useCallback((visit: Omit<RecentVisit, 'key' | 'visitedAt'>) => {
    const key = makeItemKey(visit.kind, visit.id);
    setState((prev) => {
      const filtered = prev.recentVisits.filter((v) => v.key !== key);
      const next: RecentVisit[] = [
        { ...visit, key, visitedAt: new Date().toISOString() },
        ...filtered,
      ].slice(0, 30);
      return { ...prev, recentVisits: next };
    });
  }, []);

  const setFontScale = useCallback((fontScale: FontScale) => {
    setState((prev) => ({
      ...prev,
      readingPrefs: { ...prev.readingPrefs, fontScale },
    }));
  }, []);

  const toggleFocusMode = useCallback(() => {
    setState((prev) => ({
      ...prev,
      readingPrefs: { ...prev.readingPrefs, focusMode: !prev.readingPrefs.focusMode },
    }));
  }, []);

  const setFocusMode = useCallback((focusMode: boolean) => {
    setState((prev) => ({
      ...prev,
      readingPrefs: { ...prev.readingPrefs, focusMode },
    }));
  }, []);

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(
      {
        app: 'Game Art Academy',
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2
    );
  }, [state]);

  const exportNotesMarkdown = useCallback(() => {
    const notesList = Object.values(state.notes).sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt)
    );
    const lines: string[] = [
      '# Game Art Academy｜电子游戏历史与艺术学院 — 个人学习笔记',
      `> 导出时间：${new Date().toLocaleString('zh-CN')}`,
      `> 笔记总数：${notesList.length}`,
      '',
    ];
    for (const note of notesList) {
      lines.push(`## ${note.title}`);
      lines.push(`- 类别：\`${note.kind}\` · 更新时间：${new Date(note.updatedAt).toLocaleString('zh-CN')}`);
      lines.push('');
      lines.push(note.content);
      lines.push('');
      lines.push('---');
      lines.push('');
    }
    return lines.join('\n');
  }, [state.notes]);

  const importBackupJson = useCallback((raw: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(raw);
      const payload = parsed?.data ?? parsed;
      if (!payload || typeof payload !== 'object') {
        return { ok: false, message: '备份文件格式无效：未找到学习数据对象。' };
      }
      const next: LearningStoreState = {
        version: 1,
        readItems:
          payload.readItems && typeof payload.readItems === 'object' ? payload.readItems : {},
        bookmarks:
          payload.bookmarks && typeof payload.bookmarks === 'object' ? payload.bookmarks : {},
        notes: payload.notes && typeof payload.notes === 'object' ? payload.notes : {},
        recentVisits: Array.isArray(payload.recentVisits) ? payload.recentVisits : [],
        readingPrefs: {
          fontScale: ['sm', 'md', 'lg', 'xl'].includes(payload.readingPrefs?.fontScale)
            ? payload.readingPrefs.fontScale
            : 'md',
          focusMode: Boolean(payload.readingPrefs?.focusMode),
        },
      };
      setState(next);
      return {
        ok: true,
        message: `导入成功：${Object.keys(next.readItems).length} 条阅读记录、${Object.keys(next.bookmarks).length} 条收藏、${Object.keys(next.notes).length} 条笔记。`,
      };
    } catch {
      return { ok: false, message: 'JSON 解析失败，请确认导入的是有效的 Game Art Academy 备份文件。' };
    }
  }, []);

  const clearAllData = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const value = useMemo<LearningContextValue>(
    () => ({
      state,
      isRead,
      toggleRead,
      markRead,
      isBookmarked,
      toggleBookmark,
      getNote,
      saveNote,
      deleteNote,
      recordVisit,
      setFontScale,
      toggleFocusMode,
      setFocusMode,
      exportBackupJson,
      exportNotesMarkdown,
      importBackupJson,
      clearAllData,
    }),
    [
      state,
      isRead,
      toggleRead,
      markRead,
      isBookmarked,
      toggleBookmark,
      getNote,
      saveNote,
      deleteNote,
      recordVisit,
      setFontScale,
      toggleFocusMode,
      setFocusMode,
      exportBackupJson,
      exportNotesMarkdown,
      importBackupJson,
      clearAllData,
    ]
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
};

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used inside LearningProvider');
  return ctx;
}
