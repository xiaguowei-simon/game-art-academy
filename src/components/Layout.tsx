import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Building2,
  Compass,
  Cpu,
  Download,
  Film,
  Gamepad2,
  Home,
  Layers,
  Library,
  Palette,
  Search,
  Sparkles,
  TrendingUp,
  User,
  Users,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const SIDEBAR_ACADEMIES = [
  { to: '/history', label: '电子游戏发展史', wing: '01', icon: Compass },
  { to: '/games', label: '经典游戏博物馆', wing: '02', icon: Gamepad2 },
  { to: '/creators', label: '传奇制作人与创作者', wing: '03', icon: Users },
  { to: '/genres', label: '游戏类型图鉴', wing: '04', icon: Layers },
  { to: '/design-art', label: '游戏设计与艺术', wing: '05', icon: Palette },
  { to: '/hardware', label: '主机与技术史', wing: '06', icon: Cpu },
  { to: '/companies', label: '世界级游戏公司档案', wing: '07', icon: Building2 },
  { to: '/industry', label: '游戏产业观察', wing: '08', icon: TrendingUp },
];

const SIDEBAR_SPECIALS = [
  { to: '/cases', label: '深度专题案例研究', icon: Sparkles },
  { to: '/videos', label: '视频学习资源库', icon: Film },
  { to: '/search', label: '全站档案检索', icon: Search },
  { to: '/study', label: '我的学习书桌', icon: BookOpen },
];

const ROOT_ROUTES = new Set([
  '/',
  '/academies',
  '/history',
  '/games',
  '/creators',
  '/genres',
  '/design-art',
  '/hardware',
  '/companies',
  '/industry',
  '/cases',
  '/videos',
  '/search',
  '/study',
]);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { state, setFocusMode } = useLearning();
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const isDetailPage = !ROOT_ROUTES.has(location.pathname);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (ROOT_ROUTES.has(location.pathname) && state.readingPrefs.focusMode) {
      setFocusMode(false);
    }
  }, [location.pathname, setFocusMode, state.readingPrefs.focusMode]);

  // Listen for PWA install prompt
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Keyboard shortcut `/` to open search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        e.key === '/' &&
        target &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      ) {
        e.preventDefault();
        navigate('/search');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <div
      className="museum-shell"
      data-font-scale={state.readingPrefs.fontScale}
      data-focus-mode={state.readingPrefs.focusMode ? 'true' : 'false'}
    >
      {/* Desktop Museum Sidebar */}
      <aside className="museum-sidebar" aria-label="博物馆展厅导航">
        <Link to="/" className="sidebar-header">
          <span className="sidebar-logo-kicker">DIGITAL MUSEUM</span>
          <div className="sidebar-logo-title">Game Art Academy</div>
          <div className="sidebar-logo-sub">电子游戏历史与艺术学院</div>
        </Link>

        <div className="sidebar-section-label">总览 · HALL</div>
        <nav className="sidebar-nav">
          <NavLink to="/" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Home size={16} />
            <span>博物馆首页</span>
          </NavLink>
        </nav>

        <div className="sidebar-section-label">八大主题学院 · WINGS</div>
        <nav className="sidebar-nav">
          {SIDEBAR_ACADEMIES.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
                <span className="sidebar-wing-num">{item.wing}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-section-label">专题与学习 · STUDY</div>
        <nav className="sidebar-nav" style={{ paddingBottom: 24 }}>
          {SIDEBAR_SPECIALS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="museum-main-wrap">
        <header className="museum-topbar">
          <div className="topbar-left">
            {isDetailPage ? (
              <button
                type="button"
                className="icon-btn"
                aria-label="返回上一页"
                onClick={() => navigate(-1)}
              >
                <ArrowLeft size={20} />
              </button>
            ) : null}
            <Link to="/" className="topbar-brand">
              <span className="topbar-brand-en">GAME ART ACADEMY</span>
              <span className="topbar-brand-zh">电子游戏历史与艺术学院</span>
            </Link>
          </div>

          <div className="topbar-actions">
            {installPrompt && (
              <button
                type="button"
                className="toolbar-btn saved"
                onClick={handleInstall}
                title="安装到主屏幕"
              >
                <Download size={14} />
                <span>安装</span>
              </button>
            )}
            <Link
              to="/cases"
              className={`icon-btn ${location.pathname.startsWith('/cases') ? 'active' : ''}`}
              title="深度专题案例"
              aria-label="深度专题案例"
            >
              <Sparkles size={19} />
            </Link>
            <Link
              to="/search"
              className={`icon-btn ${location.pathname === '/search' ? 'active' : ''}`}
              title="全站搜索 (按 /)"
              aria-label="全站搜索"
            >
              <Search size={19} />
            </Link>
          </div>
        </header>

        <main style={{ flex: 1 }}>{children}</main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-tabbar" aria-label="移动端主导航">
        <NavLink to="/" end className={({ isActive }) => `mobile-tab-item ${isActive ? 'active' : ''}`}>
          <Home size={20} />
          <span>博物馆</span>
        </NavLink>
        <NavLink
          to="/academies"
          className={({ isActive }) =>
            `mobile-tab-item ${
              isActive ||
              ['/history', '/games', '/creators', '/genres', '/design-art', '/hardware', '/companies', '/industry', '/cases'].some(
                (p) => location.pathname.startsWith(p)
              )
                ? 'active'
                : ''
            }`
          }
        >
          <Library size={20} />
          <span>学院</span>
        </NavLink>
        <NavLink to="/search" className={({ isActive }) => `mobile-tab-item ${isActive ? 'active' : ''}`}>
          <Search size={20} />
          <span>检索</span>
        </NavLink>
        <NavLink to="/videos" className={({ isActive }) => `mobile-tab-item ${isActive ? 'active' : ''}`}>
          <Film size={20} />
          <span>视频</span>
        </NavLink>
        <NavLink to="/study" className={({ isActive }) => `mobile-tab-item ${isActive ? 'active' : ''}`}>
          <User size={20} />
          <span>我的</span>
        </NavLink>
      </nav>
    </div>
  );
};
