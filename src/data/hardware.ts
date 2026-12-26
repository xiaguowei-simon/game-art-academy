import type { HardwarePlatform } from '../types/museum';

export const hardwarePlatforms: HardwarePlatform[] = [
  // =========================================================================
  // 任天堂 Nintendo (9)
  // =========================================================================
  {
    id: 'game-and-watch',
    maker: 'nintendo',
    makerLabel: '任天堂 Nintendo',
    name: 'Game & Watch',
    chineseName: 'Game & Watch 液晶掌机系列',
    generation: '早期液晶便携时代（第二世代同期）',
    releaseYear: 1980,
    releaseDetails: '1980年4月28日（日本首发首作《Ball》）；1980–1991年共推出约60款机型',
    background:
      '设计师横井军平在新干线列车上看见一名上班族百无聊赖地按压袖珍计算器按钮消磨时间，由此萌生了利用当时廉价成熟的液晶屏与计算器芯片，打造一款既能看时间又能揣在口袋里玩的小型电子玩具的灵感。',
    coreTech:
      '采用夏普 4 位微处理器与预印刷静态分段式液晶屏（LCD），不可更换卡带（一机一游戏），极低功耗仅需纽扣电池即可运行数月。',
    hardwareTraits:
      '1982 年的《大金刚》双屏折叠版首次发明了划时代的“十字方向键（D-Pad）”与贝壳翻盖双屏形态——这一人体工学创举后来影响了全世界几乎所有游戏手柄，也为二十余年后的 Nintendo DS 埋下伏笔。',
    commercialAndImpact:
      '全球累计销量超过 4340 万台，不仅一举还清任天堂早期多元化投资的巨额债务，为随后研发 FC 红白机积累了关键现金流，更证明了横井军平著名的“枯萎技术的水平思考”哲学。',
    deltaFromPredecessor:
      '作为任天堂首款真正大获成功的便携电子游戏硬件，彻底开创了口袋掌上游戏品类，摆脱了电视机与街机框体的空间束缚。',
    flagshipGameIds: ['donkey-kong'],
    companyId: 'nintendo',
  },
  {
    id: 'famicom-nes',
    maker: 'nintendo',
    makerLabel: '任天堂 Nintendo',
    name: 'Famicom / NES',
    chineseName: '任天堂红白机（FC / NES）',
    generation: '第三世代（8位机时代）',
    releaseYear: 1983,
    releaseDetails: '1983年7月15日（日本 Famicom 首发）；1985年10月18日（北美 NES 首发）',
    background:
      '在 1983 年北美“雅达利大崩溃”令整个家用机市场陷入信任危机之际，山内溥下令上村雅之团队以极低成本打造一台专精流畅卷轴画面的卡带游戏机，目标是在客厅里复现甚至超越当时昂贵的街机体验。',
    coreTech:
      '搭载理光定制 8 位 6502 核心 CPU（约 1.79MHz）与专用图像处理单元（PPU），支持硬件级平滑背景卷轴与多达 64 个同屏精灵（Sprite），辅以 5 通道经典音频芯片；卡带内还能集成额外映射芯片（Mapper）不断延展机能上限。',
    hardwareTraits:
      '将横井军平发明的十字键正式固化为标准家用机手柄形态（十字键 + Select/Start + A/B 键），彻底淘汰易损坏的早期摇杆；北美版 NES 刻意伪装成灰白色“录像机式娱乐系统”并配备任天堂品质封印与防盗版芯片，重塑零售商与消费者信心。',
    commercialAndImpact:
      '全球累计销量达 6191 万台，单枪匹马将崩塌的家用机产业从深渊拉回正轨，确立了“硬件低价普及 + 第三方授权审核 + 权利金分成”沿用至今的现代主机商业模式。',
    deltaFromPredecessor:
      '相较第二世代雅达利 2600 简陋的色块画面与无序软件泛滥，FC/NES 以硬件平滑卷轴、鲜明 8 位像素美术与严格品质管控，让客厅游戏首次拥有宏大冒险与深度设计的可能。',
    flagshipGameIds: ['super-mario-bros', 'the-legend-of-zelda', 'metroid', 'dragon-quest'],
    companyId: 'nintendo',
  },
  {
    id: 'super-famicom-snes',
    maker: 'nintendo',
    makerLabel: '任天堂 Nintendo',
    name: 'Super Famicom / SNES',
    chineseName: '超级任天堂（SFC / SNES）',
    generation: '第四世代（16位机时代）',
    releaseYear: 1990,
    releaseDetails: '1990年11月21日（日本 SFC 首发）；1991年8月23日（北美 SNES 首发）',
    background:
      '面对世嘉 Mega Drive（Genesis）与 NEC PC Engine 等 16 位竞品的猛烈挑战，任天堂推出全面强化的次代主机，以压倒性的色彩表现、音频素质与经典第一方/第三方阵容捍卫客厅霸权。',
    coreTech:
      '采用 16 位 65C816 架构定制 CPU，支持高达 32768 色调色板（同屏可达 256 色）、多层视差卷轴与标志性的“Mode 7”硬件背景旋转缩放特效；更携手久多良木健研发索尼 SPC700 音频芯片，实现惊艳的 8 声道采样合成音质；后期卡带内还可搭载 Super FX 协处理器实现早期多边形 3D。',
    hardwareTraits:
      '极具前瞻性地在手柄右侧排布菱形四键（A/B/X/Y）并在顶部首创左右肩键（L/R），这一布局成为此后三十余年 PlayStation、Xbox 及全行业游戏手柄的通用黄金标准。',
    commercialAndImpact:
      '全球销量 4910 万台，在北美与世嘉展开电子游戏史上最激烈的 16 位主机大战并最终胜出；其平台上诞生了无数被公认为 2D 像素艺术与 JRPG 黄金巅峰的不朽杰作。',
    deltaFromPredecessor:
      '相比 FC 的 8 位简约画音，SFC 实现了色彩丰富度、多层背景透明特效、CD 级采样音色与手柄输入维度的全面跃升，将 2D 电子游戏推至无以复加的成熟顶峰。',
    flagshipGameIds: ['super-mario-bros', 'the-legend-of-zelda', 'metroid'],
    companyId: 'nintendo',
  },
  {
    id: 'nintendo-64',
    maker: 'nintendo',
    makerLabel: '任天堂 Nintendo',
    name: 'Nintendo 64',
    chineseName: '任天堂 64（N64）',
    generation: '第五世代（32/64位 3D 时代）',
    releaseYear: 1996,
    releaseDetails: '1996年6月23日（日本首发）；1996年9月29日（北美首发）',
    background:
      '随着 3D 多边形图形技术席卷行业，任天堂联合硅谷图形巨头 SGI 打造 64 位 3D 主机。出于防盗版与追求零读取时间的考量，任天堂坚持继续使用 ROM 卡带，这一决定在光盘时代引发了深远的产业洗牌。',
    coreTech:
      '搭载 64 位 MIPS R4300i CPU 与 SGI 设计的“现实协处理器（RCP）”，支持抗锯齿、三线性滤波与 Z-Buffer 深度缓冲，消除贴图扭曲；但卡带最大容量仅 64MB（约为索尼 PS1 光盘的十分之一）且制造成本高昂，导致大量重 CG 叙事的第三方厂商（如史克威尔）转投 PlayStation。',
    hardwareTraits:
      '三叉戟造型手柄虽显怪异，却首次将“3D 模拟类比摇杆（Analog Stick）”与扳机式 Z 键、可选装震动包（Rumble Pak）带入主流，并原生提供 4 个手柄接口，奠定客厅四人分屏派对文化。',
    commercialAndImpact:
      '全球销量 3293 万台，市场份额首次被索尼反超；但凭借《超级马力欧 64》与《塞尔达传说：时之笛》两部神作，N64 亲手为全人类发明了 3D 角色移动、动态视角与目标锁定的全部基础语言。',
    deltaFromPredecessor:
      '实现了从 SFC 极致 2D 像素到自由 360 度实时 3D 空间的范式跨越，并凭借类比摇杆与震动反馈彻底重塑了现代人机交互形态。',
    flagshipGameIds: ['super-mario-64', 'ocarina-of-time'],
    companyId: 'nintendo',
  },
  {
    id: 'gamecube',
    maker: 'nintendo',
    makerLabel: '任天堂 Nintendo',
    name: 'Nintendo GameCube',
    chineseName: '任天堂 GameCube（NGC）',
    generation: '第六世代（128位主机时代）',
    releaseYear: 2001,
    releaseDetails: '2001年9月14日（日本首发）；2001年11月18日（北美首发）',
    background:
      '为挽回 N64 时代因卡带而流失的第三方支持并追求极致的纯游戏性价比，任天堂联合 IBM 与 ArtX（后被 ATI 收购）研发了小巧精致的立方体主机，首次告别卡带转投光盘介质。',
    coreTech:
      '采用 IBM PowerPC“Gekko”处理器与 ATI“Flipper”图形芯片，浮点性能与开发友好度优于同期 PS2；然而出于防盗版目的，任天堂采用了容量仅 1.5GB 的 8 厘米迷你光盘，既无法播放当时大热的 DVD 电影，也限制了超大容量跨平台大作的移植。',
    hardwareTraits:
      '立方体机身带有极具辨识度的便携提手；其手柄拥有贴合手掌的人体工学曲线、带二段按压阻尼的模拟肩键及官方无线波鸟手柄（WaveBird），至今仍是无数格斗与核心玩家的挚爱。',
    commercialAndImpact:
      '全球销量约 2174 万台，商业上落后于空前强势的 PS2 与初露锋芒的 Xbox；但这一挫败直接促使任天堂放弃传统“画质军备竞赛”，转向蓝海差异化创新战略，间接孕育了后来的 Wii 与 Switch。',
    deltaFromPredecessor:
      '相比 N64，终于转向光盘媒介并实现大幅跃升的细腻 3D 渲染与流畅帧率，孕育了《任天堂明星大乱斗 DX》《银河战士 Prime》《生化危机 4》等口碑传世名作。',
    flagshipGameIds: ['resident-evil'],
    companyId: 'nintendo',
  },
  {
    id: 'wii',
    maker: 'nintendo',
    makerLabel: '任天堂 Nintendo',
    name: 'Wii',
    chineseName: '任天堂 Wii',
    generation: '第七世代（高清与体感时代）',
    releaseYear: 2006,
    releaseDetails: '2006年11月19日（北美首发）；2006年12月2日（日本首发）',
    background:
      '在社长岩田聪提出“扩大游戏人口”蓝海战略的指引下，任天堂毅然退出与 PS3、Xbox 360 的昂贵高清硬件军备竞赛，转而探索如何让从未摸过复杂双手柄的老人、家庭主妇与孩童都能毫无隔阂地享受游戏快乐。',
    coreTech:
      '硬件架构在 GameCube 基础上小幅升级（仅支持 480p 标清输出、无高清 HDMI 接口），确保了低廉的 249 美元首发售价与首发即盈利的商业奇迹；核心突破全在内置三轴加速度计与红外光学指向感应的 Wii Remote 体感遥控器。',
    hardwareTraits:
      '外观宛如电视遥控器般亲切，配合左手双截棍（Nunchuk），玩家只需自然挥动手臂即可打网球、挥高尔夫球杆或舞剑，将游戏从“拇指按按钮”解放为全身直觉互动。',
    commercialAndImpact:
      '全球疯狂售出 1.0163 亿台，随主机同捆的《Wii Sports》风靡全球客厅、敬老院乃至康复中心，掀起席卷全社会的体感健身狂潮，并倒逼索尼与微软相继推出 PS Move 与 Kinect。',
    deltaFromPredecessor:
      '并未在画面分辨率上大幅超越 GameCube，而是彻底颠覆了人机交互方式与核心受众边界，用直觉体感重新定义了家庭客厅娱乐的含义。',
    flagshipGameIds: ['the-legend-of-zelda'],
    companyId: 'nintendo',
  },
  {
    id: 'nintendo-ds',
    maker: 'nintendo',
    makerLabel: '任天堂 Nintendo',
    name: 'Nintendo DS',
    chineseName: '任天堂 DS（NDS）',
    generation: '第七世代掌机',
    releaseYear: 2004,
    releaseDetails: '2004年11月21日（北美首发）；2004年12月2日（日本首发）',
    background:
      '面对索尼挟 PS2 霸主之威推出画面震撼的掌机 PSP，任天堂没有迎头硬拼纯机能，而是在社长岩田聪与山内溥的构想下，冒险押注“双屏 + 下屏触控 + 麦克风”的异质化交互路线。',
    coreTech:
      '配备双 ARM 处理器与两块液晶屏（下屏支持电阻式触控笔书写操作），内置麦克风与无线局域网 Wi-Fi，支持局域网单卡多连与早期全球联网对战，并向下兼容海量 GBA 卡带。',
    hardwareTraits:
      '致敬 1982 年《大金刚》Game & Watch 的双屏折叠设计，让地图、背包与动作视野自然分离，而触控笔与吹气麦克风催生了《任天狗》《脑锻炼》《节奏天国》等超越传统按键想象力的创意玩法。',
    commercialAndImpact:
      '全球累计销量高达 1.5402 亿台，稳居人类史上最畅销掌机（也是历史第二畅销游戏机）宝座，与 Wii 共同缔造了任天堂在 2000 年代后半叶的蓝海黄金盛世。',
    deltaFromPredecessor:
      '相较纯 2D 传统按键的 Game Boy Advance，NDS 跨入了基础 3D 渲染与无线联机时代，并用双屏触控彻底拓宽了非传统玩家群体与益智叙事交互的边界。',
    flagshipGameIds: ['pokemon-red-green', 'super-mario-64'],
    companyId: 'nintendo',
  },
  {
    id: 'nintendo-3ds',
    maker: 'nintendo',
    makerLabel: '任天堂 Nintendo',
    name: 'Nintendo 3DS',
    chineseName: '任天堂 3DS',
    generation: '第八世代掌机',
    releaseYear: 2011,
    releaseDetails: '2011年2月26日（日本首发）；2011年3月27日（北美首发）',
    background:
      '在智能手机手游（iPhone 与 App Store）迅猛崛起的冲击下，任天堂推出 DS 继任者，试图以无需佩戴眼镜即可观看立体景深的“裸眼 3D”技术打造手机无法复制的专属掌机魅力。',
    coreTech:
      '上屏采用视差光栅裸眼 3D 液晶技术并配备物理 3D 景深滑块；图形性能跨入现代可编程着色器时代，新增类比滑垫（Circle Pad）、陀螺仪与极具巧思的“擦肩通信（StreetPass）”社交功能。',
    hardwareTraits:
      '首发因定价偏高与阵容薄弱一度陷入危机，岩田聪果断宣布降价自砍薪酬并推出《马力欧卡丁车 7》《超级马力欧 3D 大陆》《怪物猎人》《宝可梦 X/Y》等王牌独占阵容，成功上演教科书级绝地翻盘。',
    commercialAndImpact:
      '全球累计销量达 7594 万台，在智能手机全面蚕食传统便携娱乐的逆风中守住了专用掌机阵地，并孕育出《动物森友会》《火焰之纹章 觉醒》等众多奠定当代格局的常青名作。',
    deltaFromPredecessor:
      '相比 NDS，3DS 实现了真正成熟的 3D 图形表现、类比摇杆控制与更完善的数字商店生态，也是任天堂在走向“主机掌机一体化”之前的最后一代纯正双屏专用掌机。',
    flagshipGameIds: ['ocarina-of-time', 'pokemon-red-green'],
    companyId: 'nintendo',
  },
  {
    id: 'nintendo-switch',
    maker: 'nintendo',
    makerLabel: '任天堂 Nintendo',
    name: 'Nintendo Switch',
    chineseName: '任天堂 Switch（NS）',
    generation: '第八/第九世代跨代混合主机',
    releaseYear: 2017,
    releaseDetails: '2017年3月3日（全球同步首发）',
    background:
      '经历 Wii U 惨败后，任天堂痛定思痛，打破持续三十余年的“家用机”与“掌机”两条产品线割裂，把全公司所有研发力量汇聚到一台既可接电视游玩、又能一秒抽出带出门的混合形态主机之上。',
    coreTech:
      '搭载英伟达定制 Tegra X1 移动级 SoC 芯片，配备 6.2 英寸（OLED 版为 7 英寸）720p 电容触控屏，插入底座可输出 1080p 高清画面，采用高速闪存卡带与现代休眠秒唤醒架构。',
    hardwareTraits:
      '可拆卸的左右 Joy-Con 手柄集成高清震动（HD Rumble）、体感陀螺仪与红外摄像头，拆下即可瞬间变身双人同乐手柄，实现“电视模式、桌面分享模式、掌机模式”三种场景无缝切换。',
    commercialAndImpact:
      '全球累计销量突破 1.5 亿台大关，不仅与《旷野之息》《集合啦！动物森友会》《马力欧卡丁车 8 豪华版》共同创造史诗级软硬件盛况，也成为独立游戏开发者最喜爱的便携舞台之一，直接催生了 Steam Deck 等当代 PC 掌机复兴浪潮。',
    deltaFromPredecessor:
      '彻底终结了 Wii U 的定位混乱与 3DS 的机能天花板，以“随时随地游玩完整主机级大作”的一体化哲学，完成了任天堂四十年硬件探索的集大成进化。',
    flagshipGameIds: ['breath-of-the-wild', 'tears-of-the-kingdom', 'celeste', 'hollow-knight', 'hades', 'stardew-valley'],
    companyId: 'nintendo',
  },

  // =========================================================================
  // 索尼 Sony PlayStation (7)
  // =========================================================================
  {
    id: 'playstation-1',
    maker: 'sony',
    makerLabel: '索尼 Sony PlayStation',
    name: 'PlayStation (PS1)',
    chineseName: '索尼 PlayStation（PS1）',
    generation: '第五世代（32位 3D 光盘时代）',
    releaseYear: 1994,
    releaseDetails: '1994年12月3日（日本首发）；1995年9月9日（北美首发）',
    background:
      '原为索尼与任天堂合作开发 SFC 光驱外设的衍生项目；在任天堂临时转投飞利浦后，被誉为“PlayStation 之父”的久多良木健力排众议，说服索尼高层独立进军电子游戏主机市场，彻底改写了全球游戏行业版图。',
    coreTech:
      '采用 32 位 MIPS R3000A 处理器与专精实时多边形几何计算的 GTE 引擎，全面拥抱成本低廉、容量高达 650MB 的 CD-ROM 光盘介质，使全动态 CG 电影过场、CD 级人声配乐与宏大 3D 场景首次成为常规配置。',
    hardwareTraits:
      '以极度友好的 C 语言开发工具链、低廉的光盘压制成本和开放的第三方政策迅速赢得史克威尔、卡普空、科乐美等巨头倒戈；1997 年推出的 DualShock 手柄更确立了“双类比摇杆 + 内置双马达震动”的现代主机操控标准。',
    commercialAndImpact:
      '全球销量达到惊人的 1.0249 亿台，成为人类历史上第一台破亿的家用游戏机。它成功将电子游戏的文化受众从“儿童玩具”拓宽至青少年与年轻成人潮流文化，打破了任天堂长达十年的绝对统治。',
    deltaFromPredecessor:
      '作为索尼进军游戏硬件的开山之作，以 CD-ROM 大容量光盘、廉价高效 3D 渲染与双摇杆手柄，率先定义了成熟、电影化的现代 3D 主机生态。',
    flagshipGameIds: ['final-fantasy-vii', 'resident-evil', 'silent-hill', 'metal-gear-solid'],
    companyId: 'sony-interactive-entertainment',
  },
  {
    id: 'playstation-2',
    maker: 'sony',
    makerLabel: '索尼 Sony PlayStation',
    name: 'PlayStation 2 (PS2)',
    chineseName: '索尼 PlayStation 2（PS2）',
    generation: '第六世代（128位光盘时代）',
    releaseYear: 2000,
    releaseDetails: '2000年3月4日（日本首发）；2000年10月26日（北美首发）',
    background:
      '乘着 PS1 全球破亿的磅礴声势，索尼制定了“占领全球客厅多媒体娱乐中心”的宏大蓝图，将刚刚兴起的 DVD 电影播放功能直接内置进游戏机，使其成为千禧年最具吸引力的家电科技单品。',
    coreTech:
      '搭载索尼与东芝联合研发的 128 位“情感引擎（Emotion Engine）”CPU 与超高填充率的图形合成器（GS），采用容量达 4.7GB–8.5GB 的 DVD-ROM，并完整向下兼容海量 PS1 游戏库。',
    hardwareTraits:
      '首发定价甚至低于当时市面上许多独立 DVD 影碟机，让无数原本不买游戏机的家庭心甘情愿将其搬进客厅；超长生命周期（停产于 2013 年）与极其丰富的多元软件库覆盖从硬核大作到派对休闲的全部需求。',
    commercialAndImpact:
      '全球累计销量超过 1.6 亿台，稳坐电子游戏史上最高销量主机王座二十余年。它在软件端见证了 3D 开放世界（GTA III）、现代电影化动作冒险与日式角色扮演的全面爆发，终结了世嘉的硬件制造史。',
    deltaFromPredecessor:
      '从 CD 跃升至 DVD 载体、渲染多边形数量提升数十倍，并凭借内置 DVD 影碟机功能实现了游戏机向大众家庭数字娱乐中枢的历史性破圈。',
    flagshipGameIds: ['gta-iii', 'gta-vice-city', 'gta-san-andreas', 'final-fantasy-x'],
    companyId: 'sony-interactive-entertainment',
  },
  {
    id: 'playstation-3',
    maker: 'sony',
    makerLabel: '索尼 Sony PlayStation',
    name: 'PlayStation 3 (PS3)',
    chineseName: '索尼 PlayStation 3（PS3）',
    generation: '第七世代（高清时代）',
    releaseYear: 2006,
    releaseDetails: '2006年11月11日（日本首发）；2006年11月17日（北美首发）',
    background:
      '携 PS2 不可一世的声望，索尼在次代主机上倾注了激进的前沿黑科技野心，同时肩负着推广蓝光（Blu-ray）高清影碟格式击败 HD DVD 的集团战略重任，却因此一度付出了沉重代价。',
    coreTech:
      '搭载与 IBM、东芝斥巨资研发的非对称多核“Cell”宽带引擎处理器（1 核 PPE + 7 核 SPE 协处理器）与英伟达 RSX 显卡，全系标配高达 25GB–50GB 容量的蓝光光驱、内置硬盘与 HDMI 高清输出。',
    hardwareTraits:
      '599 美元的昂贵首发定价与极其晦涩的 Cell 异构编程架构，导致早期跨平台表现吃亏、第三方叫苦连天；但索尼在生涯中后期通过精简机身降价与第一方工作室（顽皮狗、圣莫尼卡、thatgamecompany）死磕压榨机能，上演了惊艳的口碑逆袭。',
    commercialAndImpact:
      '全球最终售出约 8740 万台，助力蓝光格式彻底赢得高清光盘大战；更重要的是，PS3 中后期确立了索尼“高规格电影化单机独占第一方”的核心品牌基因，诞生了《神秘海域 2》《最后生还者》《风之旅人》《黑暗之魂》等时代杰作。',
    deltaFromPredecessor:
      '从标清 DVD 迈入 1080p 高清蓝光、内置硬盘与全面在线商店（PlayStation Network）时代，开启了主机联网更新、数字发行与电影级演出大作的新纪元。',
    flagshipGameIds: ['the-last-of-us', 'uncharted-2', 'journey', 'dark-souls', 'gta-iv', 'gta-v', 'red-dead-redemption'],
    companyId: 'sony-interactive-entertainment',
  },
  {
    id: 'playstation-4',
    maker: 'sony',
    makerLabel: '索尼 Sony PlayStation',
    name: 'PlayStation 4 (PS4)',
    chineseName: '索尼 PlayStation 4（PS4）',
    generation: '第八世代',
    releaseYear: 2013,
    releaseDetails: '2013年11月15日（北美首发）；2014年2月22日（日本首发）',
    background:
      '深刻吸取 PS3 架构复杂、定价过高与背离开发者需求的教训后，索尼任命首席架构师马克·塞尔尼（Mark Cerny）深入走访全球工作室，以“一切为了玩家与开发者（For The Players）”为信条回归务实纯粹的游戏本位。',
    coreTech:
      '全面转向类 PC 的 AMD x86-64 八核定制 APU，配备极具魄力的 8GB 高速统一 GDDR5 内存，大幅降低跨平台开发门槛；2016 年更推出强化版 PS4 Pro，率先在主机领域引入 4K 棋盘格渲染与 HDR 高动态范围。',
    hardwareTraits:
      'DualShock 4 手柄新增电容触控板、扬声器与直觉的“SHARE 分享键”，一键截屏录像直播高度贴合社交媒体时代；同时坚持支持实体二手光盘流通与 399 美元亲民定价，首发即赢得压倒性舆论好感。',
    commercialAndImpact:
      '全球累计销量高达 1.172 亿台，让索尼强势夺回全球家用机绝对领导地位。PS4 世代成为单机叙事 3A 大作的黄金殿堂，并推动了主机虚拟现实设备 PlayStation VR 的大众化尝试。',
    deltaFromPredecessor:
      '抛弃封闭奇异的 Cell 架构全面拥抱标准化 x86 与高速大内存，实现了“开发者友好、首发亲民价、社交一键分享”的完美回归。',
    flagshipGameIds: ['bloodborne', 'god-of-war', 'red-dead-redemption-2', 'the-witcher-3', 'sekiro'],
    companyId: 'sony-interactive-entertainment',
  },
  {
    id: 'playstation-5',
    maker: 'sony',
    makerLabel: '索尼 Sony PlayStation',
    name: 'PlayStation 5 (PS5)',
    chineseName: '索尼 PlayStation 5（PS5）',
    generation: '第九世代（超高速固态时代）',
    releaseYear: 2020,
    releaseDetails: '2020年11月12日（北美/日本等地区首发）；2020年11月19日（全球其余地区）',
    background:
      '在常规 GPU 算力增速放缓的新世代门槛上，索尼首席架构师马克·塞尔尼瞄准了困扰主机数十年的最大瓶颈——机械硬盘漫长的读取加载，试图以革命性 I/O 吞吐与触觉感官创新重构沉浸体验。',
    coreTech:
      '搭载 AMD Zen 2 架构 CPU 与 RDNA 2 硬件级光线追踪 GPU，核心亮点是定制超高速 NVMe SSD 与专用硬件解压芯片（原始吞吐 5.5GB/s），将传统长达数十秒的加载画面压缩至一两秒瞬移，并支持 4K/60 帧乃至 120Hz 高刷新率输出与 Tempest 3D 音频引擎。',
    hardwareTraits:
      '革命性的 DualSense 手柄配备音圈马达“触觉反馈（Haptic Feedback）”与“自适应扳机（Adaptive Triggers）”，能让玩家用指尖真实感受到拉弓紧绷的阻力、枪械卡壳的顿挫以及角色踩过冰面、沙地和雨滴的细腻纹理。',
    commercialAndImpact:
      '尽管发售初期遭遇全球疫情供应链芯片短缺，依然以强劲势头迅速突破数千万台销量，凭借高兼容 PS4 游戏库、瞬时无缝场景切换与 DualSense 惊艳手感，奠定了本世代主机体验标杆。',
    deltaFromPredecessor:
      '相较 PS4 的机械硬盘瓶颈，PS5 以超高速定制 SSD 彻底消解“钻缝隙掩盖加载”的旧关卡妥协，同时把触觉反馈与硬件光追带入主流客厅标准。',
    flagshipGameIds: ['elden-ring', 'cyberpunk-2077', 'god-of-war'],
    companyId: 'sony-interactive-entertainment',
  },
  {
    id: 'psp',
    maker: 'sony',
    makerLabel: '索尼 Sony PlayStation',
    name: 'PlayStation Portable (PSP)',
    chineseName: '索尼 PSP 掌机',
    generation: '第七世代掌机',
    releaseYear: 2004,
    releaseDetails: '2004年12月12日（日本首发）；2005年3月24日（北美首发）',
    background:
      '作为“21 世纪的 Walkman”，索尼挟 PS2 霸主之势首次杀入任天堂垄断十五年的掌机市场，意图将接近 PS2 水准的华丽 3D 掌上画面、MP3 音乐与宽屏电影播放装进一部精致时尚的便携终端里。',
    coreTech:
      '搭载 333MHz MIPS 双核架构处理器与宽屏 4.3 英寸高精细液晶屏（480×272），采用索尼独创的微型光盘 UMD（容量 1.8GB）作为游戏与电影载体，并内置 Wi-Fi 支持无线面联与网页浏览。',
    hardwareTraits:
      '在当时绝大多数手机还是小尺寸彩屏的年代，PSP 烤漆宽屏外观具有无与伦比的时尚科技号召力；虽受限于单类比滑钮与 UMD 光驱读取耗电，却在日本凭借《怪物猎人 便携版》引爆了风靡街头的“线下四人面联狩猎”社会级热潮。',
    commercialAndImpact:
      '全球累计销量约 8000 万至 8200 万台，成为有史以来唯一正面挑战任天堂并取得巨大商业成功的非任天堂掌机，也为亚洲整整一代青年留下了在宿舍与旅途中看视频、听歌与联机狩猎的青春记忆。',
    deltaFromPredecessor:
      '作为索尼首款掌机，以碾压同期对手的宽屏高精细 3D 画面与多媒体定位，首次把家用机级视觉体验浓缩进了掌心尺寸。',
    flagshipGameIds: ['metal-gear-solid', 'final-fantasy-vii', 'god-of-war'],
    companyId: 'sony-interactive-entertainment',
  },
  {
    id: 'ps-vita',
    maker: 'sony',
    makerLabel: '索尼 Sony PlayStation',
    name: 'PlayStation Vita (PSV)',
    chineseName: '索尼 PS Vita 掌机',
    generation: '第八世代掌机',
    releaseYear: 2011,
    releaseDetails: '2011年12月17日（日本首发）；2012年2月15日（欧美首发）',
    background:
      '在 PSP 大获成功后，索尼打造了硬件规格堪称“掌上黑科技巅峰”的继任者，试图以双真实类比摇杆与接近 PS3 初期的绚丽画面，在智能手机浪潮夹击下坚守硬核掌机高地。',
    coreTech:
      '采用四核 ARM Cortex-A9 处理器与四核 PowerVR GPU，初代即奢侈地配备 5 英寸艳丽 OLED 电容触控屏、背部触控板、前后双摄像头、六轴陀螺仪以及真正意义上的掌机原生双类比摇杆，告别光盘全面转向高速闪存卡带。',
    hardwareTraits:
      '硬件工业设计广受核心玩家赞誉，却深受“昂贵专有记忆卡”强制捆绑、智能手机免费游戏冲击以及关键第三方（如《怪物猎人》转投 3DS）流失的三重夹击，后期索尼逐步削减了第一方大作投入。',
    commercialAndImpact:
      '全球估计销量约 1000 万至 1500 万台，商业上未达预期并促使索尼此后退出专用掌机市场；但它凭借绝佳的屏幕素质与十字键手感，成为独立游戏、日式 RPG 与视觉小说爱好者心中最受爱戴的“宝藏掌机”。',
    deltaFromPredecessor:
      '相比 PSP，补齐了梦寐以求的原生双类比摇杆、引入 OLED 屏与电容触控，并放弃脆弱耗电的 UMD 光驱转向闪存卡带，在硬件体验上完成了对前代的全面超越。',
    flagshipGameIds: ['final-fantasy-x', 'metal-gear-solid'],
    companyId: 'sony-interactive-entertainment',
  },

  // =========================================================================
  // 微软 Microsoft Xbox (4)
  // =========================================================================
  {
    id: 'xbox',
    maker: 'microsoft',
    makerLabel: '微软 Microsoft Xbox',
    name: 'Xbox',
    chineseName: '微软初代 Xbox',
    generation: '第六世代',
    releaseYear: 2001,
    releaseDetails: '2001年11月15日（北美首发）；2002年2月22日（日本首发）',
    background:
      '眼见索尼 PS2 打出“客厅多媒体中心”口号可能威胁 Windows 个人电脑在家庭数字娱乐领域的地位，微软内部一群 DirectX 工程师力主推出一台基于 PC 架构、以极致性能与宽带联网为武器的新锐游戏主机。',
    coreTech:
      '直接采用英特尔奔腾 III 定制 x86 处理器与英伟达定制 GeForce 图形芯片（NV2A），首次在游戏主机中全系标配内置机械硬盘（8GB）与以太网宽带接口，软件开发深度整合微软 DirectX API（Xbox 即源自 DirectX Box）。',
    hardwareTraits:
      '机身厚重硬朗，首发手柄“Duke”因硕大如汉堡被戏称，随后迅速推出改良版 Controller S 并奠定非对称双摇杆布局；通过 2002 年上线的 Xbox Live 服务，首次为家用机建立了统一账号、好友列表与语音连麦的现代在线联机范式。',
    commercialAndImpact:
      '全球销量约 2400 万台，成功超越任天堂 GameCube 站稳欧美市场脚跟；更重要的是，随着护航神作《光环：战斗进化》引爆全球，Xbox 证明了主机双手柄同样能提供顶级的 FPS 联机射击体验，一举打破日系厂商对主机硬件长达近二十年的垄断。',
    deltaFromPredecessor:
      '作为微软进军主机领域的破冰之作，首次将标准 x86 PC 架构、内置硬盘与付费统一宽带联机（Xbox Live）三大超前基因写入家用机标准。',
    flagshipGameIds: ['gta-san-andreas', 'max-payne'],
  },
  {
    id: 'xbox-360',
    maker: 'microsoft',
    makerLabel: '微软 Microsoft Xbox',
    name: 'Xbox 360',
    chineseName: '微软 Xbox 360',
    generation: '第七世代（高清时代）',
    releaseYear: 2005,
    releaseDetails: '2005年11月22日（北美首发）；2005年12月10日（日本首发）',
    background:
      '为了夺取高清时代的绝对先机，微软果断抢先索尼 PS3 整整一年发售次代主机，以极具竞争力的 299/399 美元定价、开发者极易上手的硬件工具与成熟的在线生态，向索尼霸权发起历史性正面冲击。',
    coreTech:
      '搭载 IBM 定制三核 PowerPC“Xenon”处理器与 ATI 统一着色器架构 GPU（Xenos）及 512MB 统一内存，原生支持 720p/1080p 高清画质；虽早期因散热与无铅焊锡工艺爆发著名的“三红死亡之环（RROD）”故障并耗费超十亿美元保修，仍未动摇其玩家口碑。',
    hardwareTraits:
      '确立了被全行业奉为圭臬的现代非对称扳机手柄人体工学；系统层首创“成就系统（Achievements）”与数字独立游戏商店（Xbox Live Arcade），成为独立游戏首次大规模登陆主机的关键孵化器；2010 年推出免手柄全身骨骼追踪摄像头 Kinect，引发一阵现象级热潮。',
    commercialAndImpact:
      '全球累计销量约 8400 万台，在北美与欧洲市场长期领跑，不仅成为《质量效应》《生化奇兵》《上古卷轴 V》《荒野大镖客》等无数欧美 3A 杰作的首选标杆平台，更奠定了现代主机在线商店、DLC 扩展包与成就社交的全部基础设施。',
    deltaFromPredecessor:
      '从初代标清探索彻底进化为高清在线主机时代的规则制定者，凭借更友好的统一着色器架构、成就系统与 XBLA 独立游戏生态，完成了微软游戏史上最具统治力的一次腾飞。',
    flagshipGameIds: ['mass-effect', 'bioshock', 'skyrim', 'fallout-3', 'red-dead-redemption', 'gta-iv', 'gta-v', 'portal'],
  },
  {
    id: 'xbox-one',
    maker: 'microsoft',
    makerLabel: '微软 Microsoft Xbox',
    name: 'Xbox One',
    chineseName: '微软 Xbox One',
    generation: '第八世代',
    releaseYear: 2013,
    releaseDetails: '2013年11月22日（北美及首批市场首发）',
    background:
      '在 Xbox 360 大获全胜之后，微软早期管理层误判市场趋势，试图把新主机打造成集电视机顶盒、体育直播与语音交互于一体的“客厅全能一体化终端（All-in-One）”，结果在 2013 年发布会上遭遇严重公关反噬。',
    coreTech:
      '采用 AMD 八核 x86-64 定制 APU 与 8GB DDR3 内存，初期强制捆绑升级版 Kinect 2.0 摄像头，导致售价比 PS4 高出 100 美元且原始图形算力偏弱；2017 年推出堪称工程奇迹的强化机 Xbox One X，以极小机身实现强劲的原生 4K 画面实力。',
    hardwareTraits:
      '首发因试图推行“24 小时联网验证”与限制实体二手光盘引发玩家强烈抗议，微软被迫紧急撤回政策并由菲尔·斯宾塞接任掌舵。危机反倒倒逼微软大刀阔斧改革：免费推出深获好评的跨世代“向下兼容”、跨平台联机（Cross-play）以及 2017 年上线颠覆行业的“Xbox Game Pass”游戏订阅服务。',
    commercialAndImpact:
      '估计全球销量约 5800 万台，在硬件竞争中被 PS4 拉开显著差距；但它在中后期培育出的向下兼容遗产保存理念与 Game Pass 订阅制商业探索，深刻重塑了微软此后的长期生态战略。',
    deltaFromPredecessor:
      '硬件回归标准 x86 架构并实现了极佳的静音散热与兼容能力；虽因早期偏离核心玩家战略而丢掉市场份额，却完成了向“订阅服务 + 跨端生态”转型的关键筑基。',
    flagshipGameIds: ['the-witcher-3', 'red-dead-redemption-2', 'gta-v'],
  },
  {
    id: 'xbox-series',
    maker: 'microsoft',
    makerLabel: '微软 Microsoft Xbox',
    name: 'Xbox Series X|S',
    chineseName: '微软 Xbox Series X|S',
    generation: '第九世代（双机并行与订阅生态时代）',
    releaseYear: 2020,
    releaseDetails: '2020年11月10日（全球同步首发）',
    background:
      '在新世代交接之际，微软彻底摒弃单一机型思路，采取“旗舰 4K 性能怪兽（Series X）+ 299 美元轻巧纯数字入门机（Series S）”的双机策略，并与 PC、云游戏和 Game Pass 深度整合，打造跨越设备边界的 Xbox 生态体系。',
    coreTech:
      '均搭载 AMD Zen 2 八核 CPU 与 RDNA 2 硬件光线追踪架构及高速 NVMe SSD（Velocity 架构）：Series X 具备 12 TFLOPS 算力瞄准原生 4K/60–120 帧，Series S 瞄准 1080p/1440p 亲民体验，并支持横跨四代主机的向下兼容与自动帧率翻倍（FPS Boost）。',
    hardwareTraits:
      'Series X 采用极简垂直烟囱式单风扇风道设计，散热静音表现极为出色；系统级“快速恢复（Quick Resume）”功能允许玩家在多个大型游戏间同时挂起并数秒无缝切回，极大提升了当代碎片化游玩的便捷体验。',
    commercialAndImpact:
      '在硬件纯销量上仍落后于 PS5，但凭借对贝塞斯达（Bethesda）与动视暴雪的世纪级收购、Day One 首日入库订阅策略及多平台跨端发行转向，Xbox 正从传统封闭硬件商演变为全球规模最庞大的跨平台内容与服务巨头之一。',
    deltaFromPredecessor:
      '相比 Xbox One，全面迈入高速固态读取、多游戏快速恢复与硬件光追时代，并通过双档硬件定价与强力向下兼容，让玩家历史数字资产得以完整延续。',
    flagshipGameIds: ['elden-ring', 'cyberpunk-2077', 'hades', 'skyrim'],
  },

  // =========================================================================
  // PC 游戏硬件演进 (6)
  // =========================================================================
  {
    id: 'pc-early-home',
    maker: 'pc',
    makerLabel: 'PC 游戏硬件演进',
    name: 'Early Home Computers',
    chineseName: '早期家用电脑时代（Apple II / C64 等）',
    generation: 'PC 演进阶段 01（1977–1984）',
    releaseYear: 1977,
    releaseDetails: '1977年（Apple II / TRS-80 / PET“1977铁三角”面世）；1982年 Commodore 64 发售',
    background:
      '当电子游戏在街机厅和雅达利客厅兴起的同时，另一批极客、学生与独立程序员将目光投向了刚刚走进书房的个人家用电脑。键盘输入、软盘存储与可自由编程的开放环境，催生了与街机截然不同的深邃玩法基因。',
    coreTech:
      '以 MOS 6502 或 Zilog Z80 等 8 位处理器为核心，内存往往仅有 16KB–64KB；使用盒式磁带或 5.25 英寸软盘读写数据（支持随时保存复杂游戏进度），Commodore 64 更凭借出色的 SID 合成器音频芯片与硬件精灵成为欧美卧室程序员的启蒙摇篮。',
    hardwareTraits:
      '拥有全尺寸打字机键盘与极高自由度的 BASIC/汇编开发环境，天然孕育出文字冒险、深度角色扮演（《创世纪》《巫术》）、硬核飞行模拟与早期策略游戏，形成“重思考、重探索、玩家即创作者”的早期电脑文化。',
    commercialAndImpact:
      'Commodore 64 创下单一电脑型号超 1250 万至 1700 万台的销量奇迹；这批早期家用电脑在欧美和英国培养出了理查德·加里奥特、约翰·卡马克、彼得·莫利纽克斯等第一代 PC 游戏殿堂级大师。',
    deltaFromPredecessor:
      '将计算机从高校大型机房与昂贵实验室彻底带入普通家庭书桌，以软盘存档与键盘交互奠定了复杂叙事、模拟与策略游戏的硬件起点。',
    flagshipGameIds: ['tetris'],
  },
  {
    id: 'pc-dos-era',
    maker: 'pc',
    makerLabel: 'PC 游戏硬件演进',
    name: 'IBM PC & MS-DOS Era',
    chineseName: 'IBM PC 兼容机与 DOS 黄金时代',
    generation: 'PC 演进阶段 02（1981–1995）',
    releaseYear: 1981,
    releaseDetails: '1981年8月（IBM PC 5150 发布）；1987年 VGA 显示标准与声霸卡开启黄金期',
    background:
      'IBM 以开放架构推出的个人电脑意外催生了庞大的“PC 兼容机”产业生态。最初本为枯燥的商务办公表格设计、只有刺耳蜂鸣器与四色画面的商用机，在无数硬件外设与软件黑客的魔改下，奇迹般蜕变为全球最具活力的游戏平台。',
    coreTech:
      '从 286、386 一路跃进至 486 与奔腾处理器；1987 年 256 色 VGA 显卡标准终结了简陋的 CGA/EGA 画面，而创新的“声霸卡（Sound Blaster）”与 Roland MT-32 音源模块彻底解放了 PC 音效与配乐；鼠标普及则催生了点击冒险与即时战略操作革命。',
    hardwareTraits:
      'MS-DOS 命令行时代允许程序员绕过系统直接压榨底层硬件，诞生了约翰·卡马克在《毁灭战士》中震惊世人的高速伪 3D 渲染引擎，也要求玩家亲手配置 IRQ 中断与 `AUTOEXEC.BAT` 内存释放，造就了硬核 DIY 极客文化。',
    commercialAndImpact:
      'DOS 黄金十年奠定了第一人称射击（DOOM）、即时战略（沙丘 II / 命令与征服）、4X 策略（文明）与点击冒险等几乎全部现代 PC 核心品类，开启了调制解调器与局域网多人联机时代。',
    deltaFromPredecessor:
      '终结了 Apple II、Amiga、C64 等互不兼容的群雄割据，以开放可升级的 x86 + VGA + 声霸卡 + 鼠标标准，统一了全球个人电脑游戏软硬件生态。',
    flagshipGameIds: ['doom'],
  },
  {
    id: 'pc-windows-directx',
    maker: 'pc',
    makerLabel: 'PC 游戏硬件演进',
    name: 'Windows 95 & DirectX Standardization',
    chineseName: 'Windows 与 DirectX 统一标准时代',
    generation: 'PC 演进阶段 03（1995–1999）',
    releaseYear: 1995,
    releaseDetails: '1995年8月24日（Windows 95 发售）；1995年9月30日（DirectX 1.0 发布）',
    background:
      '进入图形化操作系统时代后，开发者一度担心 Windows 会像厚重屏障一样拖慢游戏性能，且市面上百花齐放的各家声卡显卡驱动互不兼容，令普通玩家安装游戏苦不堪言。',
    coreTech:
      '微软推出跨硬件底层接口套组 DirectX（涵盖 DirectDraw、Direct3D、DirectSound 与 DirectInput），与硅谷主导的开放标准 OpenGL 一道，为所有显卡与外设架起了统一桥梁——游戏开发者不再需要为几十种声卡显卡逐一重写驱动代码。',
    hardwareTraits:
      '“即插即用（Plug and Play）”、光驱普及与 Windows 桌面多任务彻底消除了 DOS 时代令人头疼的内存配置门槛，极大降低了普通家庭在电脑上安装与运行大型 3D 游戏的难度。',
    commercialAndImpact:
      'DirectX 的成功不仅保住了 Windows 作为全球第一 PC 游戏操作系统的统治地位，更让暴雪、Valve 等新兴 PC 巨头得以专注创意与多人联机体验，催生了《暗黑破坏神》《星际争霸》《半衰期》《模拟人生》等世纪末狂潮。',
    deltaFromPredecessor:
      '告别了依赖繁琐手工调参的 MS-DOS 底层裸跑模式，以标准化图形与音频 API 解放了硬件创新速度，为即将到来的独立 3D 显卡爆发铺平道路。',
    flagshipGameIds: ['diablo', 'starcraft', 'half-life', 'counter-strike', 'the-sims'],
  },
  {
    id: 'pc-3d-accelerators',
    maker: 'pc',
    makerLabel: 'PC 游戏硬件演进',
    name: '3D Graphics Accelerators & GPU Birth',
    chineseName: '3D 加速卡与现代 GPU 诞生时代',
    generation: 'PC 演进阶段 04（1996–2004）',
    releaseYear: 1996,
    releaseDetails: '1996年10月（3dfx Voodoo 发售）；1999年10月（NVIDIA GeForce 256 首次定义“GPU”）',
    background:
      '1990 年代中期，仅靠通用 CPU 软件渲染 3D 多边形已触及性能天花板，画面颗粒粗糙、帧率卡顿。图形硬件工程师决定将繁重的三角形变换、纹理过滤与光照计算剥离出来，交由一块专用独立芯片并行处理。',
    coreTech:
      '1996 年 3dfx 推出 Voodoo 3D 加速卡，瞬间带来丝般顺滑的双线性过滤纹理与透明雾效，令玩家惊呼宛如更换了一台未来机器；1999 年英伟达推出 GeForce 256，首次集成硬件几何变换与光照（T&L）并正式提出“GPU（图形处理器）”概念；2001 年后可编程着色器（Shader）全面普及。',
    hardwareTraits:
      'PC 游戏画面从此在分辨率、纹理清晰度、帧率与物理水面光影上彻底甩开同代主机，激发了全球硬件发烧友组装主机、超频跑分与追逐画质极限的 DIY 狂潮。',
    commercialAndImpact:
      '独立 GPU 的爆发不仅让《半衰期 2》《毁灭战士 3》《魔兽世界》展现出划时代视觉奇迹，更让并行图形算力在二十年后意外演变为推动全球人工智能深度学习浪潮的核心底座。',
    deltaFromPredecessor:
      '从粗糙的 CPU 软件光栅化跃升至硬件加速并行渲染与可编程着色器时代，使实时三维图形的质量迈入以年为单位指数级飞跃的高速通道。',
    flagshipGameIds: ['half-life', 'half-life-2', 'world-of-warcraft', 'max-payne'],
  },
  {
    id: 'pc-steam-digital',
    maker: 'pc',
    makerLabel: 'PC 游戏硬件演进',
    name: 'Steam & Digital Distribution Era',
    chineseName: 'Steam 与 PC 数字发行生态革命',
    generation: 'PC 演进阶段 05（2003–2017）',
    releaseYear: 2003,
    releaseDetails: '2003年9月12日（Steam 平台正式上线）；2004年11月随《半衰期 2》引爆普及',
    background:
      '2000 年代初，面对猖獗的盗版、繁琐的光盘补丁更新与主机强势挤压，不少人曾悲观预言“PC 单机游戏即将消亡”。Valve 原本只为解决《反恐精英》反作弊与自动更新难题而开发的客户端软件，最终却彻底拯救并重构了整个 PC 游戏产业。',
    coreTech:
      '以高速宽带为基础设施，整合了自动差分补丁更新、云存档、好友联机框架、创意工坊（Workshop）模组生态与统一数字商店体系；随后更演进出 Proton 兼容层，打破 Windows 垄断推动 Linux 与掌机生态互通。',
    hardwareTraits:
      '彻底淘汰了占据书架的实体安装光盘，通过区域定价、季节大促与便捷退款大幅压低了正版门槛（盖布·纽维尔名言：“盗版不是价格问题，而是服务问题”），同时让全世界的独立小团队首次无需传统零售渠道即可直达亿万全球玩家。',
    commercialAndImpact:
      '不仅让 PC 平台从“濒危”逆袭为全球最具活力、用户体量庞大的核心游戏市场，更直接催生了长达十余年的独立游戏文艺复兴（《我的世界》《空洞骑士》《蔚蓝》《星露谷物语》《哈迪斯》）与全球电子竞技爆发。',
    deltaFromPredecessor:
      '完成了从实体光盘零售向即时数字分发、云服务、玩家社区共创与全球化长尾生态的彻底商业与基础设施转型。',
    flagshipGameIds: ['half-life-2', 'portal', 'counter-strike', 'league-of-legends', 'minecraft', 'skyrim', 'stardew-valley', 'hollow-knight', 'celeste', 'hades'],
  },
  {
    id: 'pc-modern-gpu-raytracing',
    maker: 'pc',
    makerLabel: 'PC 游戏硬件演进',
    name: 'Modern GPU, Ray Tracing & AI Upscaling',
    chineseName: '现代 GPU、实时光追与 AI 渲染时代',
    generation: 'PC 演进阶段 06（2018–至今）',
    releaseYear: 2018,
    releaseDetails: '2018年9月（NVIDIA GeForce RTX 20 系列发售，实时硬件光线追踪与 DLSS 登场）',
    background:
      '历经三十年传统光栅化渲染的极致打磨后，工程师们开始向计算机图形学的终极圣杯——电影级实时光线追踪（模拟真实光线反射、折射与全局间接照明）发起总攻，同时借力神经网络算法突破摩尔定律放缓的算力瓶颈。',
    coreTech:
      '在现代 GPU 中首次集成专用光线追踪计算核心（RT Core）与 AI 矩阵计算张量核心（Tensor Core），催生了实时路径追踪（Path Tracing）以及 DLSS、FSR、XeSS 等 AI 超分辨率与帧生成技术；叠加高速 PCIe 4.0/5.0 NVMe SSD、高刷新率 OLED 显示器与 Steam Deck 等 x86 掌机形态，重塑了全场景 PC 体验。',
    hardwareTraits:
      '过去需要渲染农场耗费数小时才能算出一帧的真实物理光影反射，如今能在玩家书桌上的显卡里以每秒数十上百帧实时互动呈现；与此同时，掌机化 PC 将庞大的 Steam 跨世代游戏库带出书房，实现桌面极致性能与便携自由的双线融合。',
    commercialAndImpact:
      '以《赛博朋克 2077》全景路径追踪等前沿案例为代表，PC 再次成为展示电子游戏视觉艺术最前沿可能性的灯塔；而在硬件价格走高与 AI 算力重塑管线的当下，如何平衡技术奇观与艺术创作本质正成为全行业共同思考的新命题。',
    deltaFromPredecessor:
      '标志着实时图形从“人工欺骗眼睛的传统光栅化近似”，历史性地跨入“物理光线追踪模拟 + 神经网络智能渲染”的双引擎新时代。',
    flagshipGameIds: ['cyberpunk-2077', 'red-dead-redemption-2', 'elden-ring', 'the-witcher-3'],
  },
];
