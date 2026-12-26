import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Clock,
  Compass,
  Film,
  NotebookPen,
  Sparkles,
} from 'lucide-react';
import {
  allGames,
  caseStudiesData,
  companiesData,
  computeAcademyProgress,
  creatorsData,
  designArtChapters,
  genresData,
  getDailyCuratedTrio,
  hardwarePlatforms,
  historyEras,
  industryModules,
  videoResources,
} from '../data';
import { useLearning } from '../context/LearningContext';

const EIGHT_WINGS = [
  {
    wing: 'WING 01',
    title: '电子游戏发展史',
    route: '/history',
    count: `${historyEras.length} 大历史纪元`,
    desc: '从示波器实验室的《Spacewar!》到街机黄金时代、家用机革命、3D跃迁与当代开放世界，按真实时间轴读懂游戏史。',
  },
  {
    wing: 'WING 02',
    title: '经典游戏博物馆',
    route: '/games',
    count: `${allGames.length} 份作品档案`,
    desc: '拒绝百科参数罗列。每一款经典作品均含诞生背景、核心机制、美声艺术、历史影响与关联人物公司档案。',
  },
  {
    wing: 'WING 03',
    title: '传奇制作人与创作者',
    route: '/creators',
    count: `${creatorsData.length} 位关键人物`,
    desc: '准确区分制作人、导演、编剧、程序员、创始人与原著作家，透视宫本茂、小岛秀夫、宫崎英高与豪瑟兄弟的创作哲学。',
  },
  {
    wing: 'WING 04',
    title: '游戏类型图鉴',
    route: '/genres',
    count: `${genresData.length} 种细分类型`,
    desc: '零基础系统掌握八大类型家族的起源与机制，附「开放世界 vs 沙盒」「RPG vs ARPG」等易混淆概念辨析。',
  },
  {
    wing: 'WING 05',
    title: '游戏设计与艺术',
    route: '/design-art',
    count: `${designArtChapters.length} 大理论课程`,
    desc: '深入核心循环、环境叙事、视觉与声音艺术、心流心理学，解析电子游戏何以与电影、文学、建筑并列为现代艺术。',
  },
  {
    wing: 'WING 06',
    title: '游戏主机与技术史',
    route: '/hardware',
    count: `${hardwarePlatforms.length} 代硬件档案`,
    desc: '纵览任天堂、索尼、微软历代主机掌机与 PC 显卡/DirectX/Steam 演进，看见算力如何拓展艺术表达的边界。',
  },
  {
    wing: 'WING 07',
    title: '世界级游戏公司档案',
    route: '/companies',
    count: `${companiesData.length} 家殿堂级公司`,
    desc: '深度拆解任天堂、索尼互动娱乐、Rockstar Games、贝塞斯达、育碧、顽皮狗、生软、CDPR 与 FromSoftware 的兴衰与制作体系。',
  },
  {
    wing: 'WING 08',
    title: '游戏产业观察',
    route: '/industry',
    count: `${industryModules.length} 门产业课程`,
    desc: '系统解读商业模式、3A 与独立游戏开发流程、11 大行业职业分工，以及有据可查的全球产业格局与未来趋势。',
  },
];

export const HomePage: React.FC = () => {
  const { state } = useLearning();
  const daily = getDailyCuratedTrio();
  const progress = computeAcademyProgress(state.readItems);
  const bookmarkCount = Object.keys(state.bookmarks).length;
  const noteCount = Object.keys(state.notes).length;
  const recent = state.recentVisits.slice(0, 4);

  return (
    <div className="page-container">
      {/* 1. Museum Hero Exhibition */}
      <section className="hero-exhibition" aria-label="电子游戏历史与艺术学院主视觉">
        <img
          src="./artwork/hero-museum.jpg"
          alt="电子游戏历史与艺术学院数字博物馆展厅"
          className="hero-exhibition-bg"
        />
        <div className="hero-exhibition-scrim" />
        <div className="hero-exhibition-content">
          <div className="kicker">DIGITAL MUSEUM · PERMANENT EXHIBITION</div>
          <h1 className="museum-h1">
            Game Art Academy
            <span
              style={{
                display: 'block',
                fontSize: '0.52em',
                fontWeight: 500,
                color: '#c8d4eb',
                marginTop: 6,
                letterSpacing: '0.04em',
              }}
            >
              电子游戏历史与艺术学院
            </span>
          </h1>
          <p className="hero-motto">从像素时代到开放世界，重新认识电子游戏。</p>
          <p className="lead-copy" style={{ marginBottom: 20, fontSize: '0.92rem' }}>
            面向零基础爱好者的电子游戏历史、经典作品、制作人、设计与产业数字博物馆。无需编程或开发背景，按历史脉络系统读懂「第九艺术」如何诞生与演变。
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link to="/history" className="btn-primary">
              <Compass size={16} />
              <span>从第一学院·游戏发展史启程</span>
            </Link>
            <Link to="/games" className="btn-secondary">
              <span>浏览 {allGames.length} 份经典作品档案</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="hero-stats-row">
            <div className="hero-stat">
              <span className="hero-stat-num">{historyEras.length}</span>
              <span className="hero-stat-label">完整历史纪元</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">{allGames.length}</span>
              <span className="hero-stat-label">经典作品档案</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">{companiesData.length}</span>
              <span className="hero-stat-label">殿堂公司专题</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">{caseStudiesData.length}</span>
              <span className="hero-stat-label">深度案例研究</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">{videoResources.length}</span>
              <span className="hero-stat-label">精选纪录片与演讲</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Today's Curated Exhibition Trio */}
      <section className="section-block" aria-labelledby="sec-daily">
        <div className="section-header">
          <div>
            <div className="kicker">CURATOR&apos;S DAILY SELECTION</div>
            <h2 className="museum-h2" id="sec-daily" style={{ marginBottom: 0 }}>
              今日馆长推荐
            </h2>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            每日轮换 · 3 项精选导览
          </span>
        </div>

        <div className="daily-trio">
          {/* Featured Game */}
          <Link to={`/games/${daily.game.id}`} className="curated-plaque curated-plaque-lead">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span className="tag-badge tag-badge-brass">今日经典作品 · {daily.game.catalogNumber}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {daily.game.releaseYear}
                </span>
              </div>
              <h3 className="museum-h3" style={{ fontSize: '1.25rem' }}>
                {daily.game.chineseTitle}
              </h3>
              <div style={{ fontSize: '0.82rem', color: 'var(--accent-brass)', marginBottom: 10 }}>
                {daily.game.title} · {daily.game.developer}
              </div>
              <p className="lead-copy" style={{ fontSize: '0.88rem' }}>
                {daily.game.tagline}
              </p>
            </div>
            <div style={{ marginTop: 16, fontSize: '0.82rem', color: 'var(--accent-blue)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              阅读完整作品档案 <ArrowRight size={14} />
            </div>
          </Link>

          {/* Featured Creator */}
          <Link to={`/creators/${daily.creator.id}`} className="curated-plaque">
            <div>
              <span className="tag-badge tag-badge-purple" style={{ marginBottom: 10 }}>
                今日传奇创作者
              </span>
              <h3 className="museum-h3">{daily.creator.chineseName}</h3>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 10 }}>
                {daily.creator.name} · {daily.creator.roles.slice(0, 2).join(' / ')}
              </div>
              <p className="lead-copy" style={{ fontSize: '0.86rem' }}>
                {daily.creator.epithet}
              </p>
            </div>
            <div style={{ marginTop: 16, fontSize: '0.82rem', color: 'var(--accent-blue)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              进入人物档案 <ArrowRight size={14} />
            </div>
          </Link>

          {/* Featured Design Concept */}
          <Link to={`/design-art/${daily.concept.chapterId}`} className="curated-plaque">
            <div>
              <span className="tag-badge tag-badge-blue" style={{ marginBottom: 10 }}>
                今日游戏设计知识点
              </span>
              <h3 className="museum-h3">{daily.concept.title}</h3>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: 10 }}>
                {daily.concept.chapterCode} · {daily.concept.chapterTitle}
              </div>
              <p className="lead-copy" style={{ fontSize: '0.86rem' }}>
                {daily.concept.takeaway}
              </p>
            </div>
            <div style={{ marginTop: 16, fontSize: '0.82rem', color: 'var(--accent-blue)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              研读本节设计课 <ArrowRight size={14} />
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Rockstar Special Exhibition Spotlight */}
      <section className="rockstar-spotlight" aria-labelledby="sec-rockstar">
        <img
          src="./artwork/rockstar-exhibition.jpg"
          alt="Rockstar Games 特别策展"
          className="rockstar-spotlight-bg"
        />
        <div className="rockstar-spotlight-scrim" />
        <div className="rockstar-spotlight-inner">
          <div className="kicker kicker-rockstar">SPECIAL FEATURED EXHIBITION · 馆藏重点特展</div>
          <h2 className="museum-h2" id="sec-rockstar" style={{ marginTop: 8, maxWidth: 640 }}>
            Rockstar Games：从《GTA III》到《荒野大镖客2》的开放世界叙事与工业体系
          </h2>
          <p className="lead-copy" style={{ maxWidth: 620, fontSize: '0.92rem', marginBottom: 18 }}>
            完整收录 R 星 10 部里程碑作品档案、Sam Houser 与 Dan Houser 创作双核剖析、以及两篇深度专题案例研究，系统拆解其如何定义现代 3D 开放世界的城市生态、NPC 行为与电影化反英雄叙事。
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link to="/companies/rockstar-games" className="btn-brass">
              <span>进入 Rockstar 深度公司档案</span>
              <ArrowRight size={15} />
            </Link>
            <Link to="/games/red-dead-redemption-2" className="btn-secondary">
              <span>研读《荒野大镖客2》档案</span>
            </Link>
            <Link to="/cases/case-red-dead-redemption-2" className="btn-secondary">
              <span>开放世界生命力专题研究</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Eight Academies Architectural Directory */}
      <section className="section-block" aria-labelledby="sec-wings">
        <div className="section-header">
          <div>
            <div className="kicker kicker-blue">EIGHT ACADEMIC WINGS</div>
            <h2 className="museum-h2" id="sec-wings" style={{ marginBottom: 0 }}>
              八大主题学院入口
            </h2>
          </div>
          <Link to="/academies" className="section-link">
            全部展厅导览 <ArrowRight size={14} />
          </Link>
        </div>

        <div className="wings-directory">
          {EIGHT_WINGS.map((w) => (
            <Link key={w.wing} to={w.route} className="wing-row">
              <div className="wing-number">{w.wing}</div>
              <div className="wing-body">
                <div className="wing-title-line">
                  <span className="wing-title">{w.title}</span>
                  <span className="wing-count">{w.count}</span>
                </div>
                <p className="wing-desc">{w.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Special Zones Strip: Case Studies + Video Library */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
            gap: 14,
            marginTop: 18,
          }}
        >
          <Link
            to="/cases"
            className="curated-plaque"
            style={{ borderColor: 'rgba(139, 108, 255, 0.28)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Sparkles size={16} color="var(--accent-purple)" />
              <span className="kicker kicker-purple">SPECIAL RESEARCH · 12 篇深度长文</span>
            </div>
            <h3 className="museum-h3">深度专题案例研究区</h3>
            <p className="lead-copy" style={{ fontSize: '0.85rem' }}>
              围绕《超级马力欧》《旷野之息》《GTA III》《荒野大镖客2》《黑暗之魂》《巫师3》等 12 个核心命题，从设计、技术、艺术三维拆解经典。
            </p>
          </Link>

          <Link
            to="/videos"
            className="curated-plaque"
            style={{ borderColor: 'rgba(79, 139, 255, 0.28)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Film size={16} color="var(--accent-blue)" />
              <span className="kicker kicker-blue">VIDEO LIBRARY · {videoResources.length} 部精选影像</span>
            </div>
            <h3 className="museum-h3">视频学习资源库</h3>
            <p className="lead-copy" style={{ fontSize: '0.85rem' }}>
              严选 GDC 开发者演讲、Noclip / Valve 官方纪录片、樱井政博课程与 GMTK 设计剖析，每一部均附学习理由与课程对应章节。
            </p>
          </Link>
        </div>
      </section>

      {/* 5. My Study Overview Desk */}
      <section className="section-block" aria-labelledby="sec-study">
        <div className="section-header">
          <div>
            <div className="kicker kicker-purple">PERSONAL STUDY DESK</div>
            <h2 className="museum-h2" id="sec-study" style={{ marginBottom: 0 }}>
              我的学习进度
            </h2>
          </div>
          <Link to="/study" className="section-link">
            管理笔记、收藏与数据备份 <ArrowRight size={14} />
          </Link>
        </div>

        <div
          style={{
            padding: 20,
            borderRadius: 14,
            background: 'var(--bg-gallery)',
            border: '1px solid var(--border-hairline)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
            <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>
              总体博物馆研读进度：{progress.totalRead} / {progress.totalItems} 项
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--accent-blue)' }}>
              {progress.percent}%
            </span>
          </div>
          <div className="progress-bar-bg" style={{ marginBottom: 18 }}>
            <div className="progress-bar-fill" style={{ width: `${progress.percent}%` }} />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(130px, 100%), 1fr))',
              gap: 10,
              marginBottom: recent.length > 0 ? 18 : 0,
            }}
          >
            <Link to="/study" className="archive-row" style={{ padding: '12px 14px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <BookOpen size={14} /> 已读档案
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 600 }}>
                {progress.totalRead}
              </span>
            </Link>
            <Link to="/study" className="archive-row" style={{ padding: '12px 14px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <Bookmark size={14} /> 收藏作品
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 600 }}>
                {bookmarkCount}
              </span>
            </Link>
            <Link to="/study" className="archive-row" style={{ padding: '12px 14px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <NotebookPen size={14} /> 学习笔记
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 600 }}>
                {noteCount}
              </span>
            </Link>
          </div>

          {recent.length > 0 && (
            <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: 14 }}>
              <div
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 10,
                }}
              >
                <Clock size={13} /> 最近浏览（点击继续研读）
              </div>
              <div className="crosslink-grid" style={{ marginTop: 0 }}>
                {recent.map((v) => (
                  <Link key={v.key} to={v.route} className="crosslink-pill">
                    <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>{v.title}</span>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{v.subtitle}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
