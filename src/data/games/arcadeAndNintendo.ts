import type { GameDossier } from '../../types/museum';

export const arcadeAndNintendoGames: GameDossier[] = [
  {
    id: 'pong',
    catalogNumber: 'EXH-001',
    title: 'Pong',
    chineseTitle: '乒乓',
    releaseYear: 1972,
    releaseDetails: '1972年11月29日（北美街机首发）；1975年圣诞季（北美 Home Pong 家用机版，由西尔斯百货 Sears 联合发售）',
    developer: 'Atari（工程师艾伦·奥尔康 Allan Alcorn 主导硬件电路与机制实现）',
    publisher: 'Atari（诺兰·布什内尔 Nolan Bushnell 与泰德·达布尼 Ted Dabney 创立）',
    category: 'early-arcade',
    genres: ['体育竞技', '早期街机'],
    genreIds: ['sports', 'act'],
    initialPlatforms: ['街机（Atari 定制晶体管逻辑主板）', 'Home Pong 专用家用机'],
    eraId: 'birth-of-games',
    theme: 'oscilloscope',
    accentColor: '#38bdf8',
    tagline: '两根白色竖线与一个像素光点，点燃了整个商业电子游戏产业的第一束火光。',
    birthContext:
      '1972年，刚刚创立雅达利的诺兰·布什内尔在看过米罗华奥德赛（Magnavox Odyssey）的桌面乒乓演示后，将制作一款双人电子乒乓街机作为入职练手任务交给了新晋工程师艾伦·奥尔康。与此前依赖昂贵大型机或晦涩规则的实验室原型《太空大战！》不同，布什内尔希望在酒吧与保龄球馆中放进一台无需说明书、任何人投币即可立刻理解的娱乐机器。据传，第一台原型机在加州桑尼维尔的安迪·卡普酒馆试运营不到两周便因硬币塞满投币箱而“故障”，这一幕成为商业电子游戏破土而出的传奇起点。',
    coreGameplay:
      '《乒乓》将人类最直观的球拍击球运动提炼为极致纯粹的交互闭环：两名玩家各自转动旋钮控制器（Paddle），操纵屏幕两侧的白色竖条上下移动，将飞向己方边界的方形光点击回。奥尔康在硬件逻辑中埋下了极为精妙的手感细节——球拍被暗中划分为八个击球分段，击中中心时球以平直轨迹返还，触及边缘则以陡峭角度高速斜射，且每次连续对拉都会逐步加快球速。这种无需任何文字提示的物理反馈，让新手十秒钟即可上手，却为熟练者留出了博弈与心理预判的空间。',
    worldAndStory:
      '《乒乓》诞生于微处理器与图形显存尚未普及的纯逻辑电路时代，它不具备传统意义上的角色、剧情或世界观文本。然而，它在抽象层面成功构筑了一座极简的数字竞技场：居中的虚线将黑底屏幕一分为二，上方跳动的两位数字实时映射着双方的荣誉与紧张感。玩家无需扮演某个虚构英雄，因为屏幕本身就是社交关系的延伸——两人在昏暗的酒吧里肩并肩拧动旋钮，现实中的欢呼、懊恼与挑衅共同构成了这部作品最真实、最鲜活的“剧场叙事”。',
    artAndAudio:
      '受限于全分立元件与黑白电视显像管，本作的视觉呈现彻底回归包豪斯式的几何抽象：没有任何多余装饰，仅以高对比度的纯白矩形与虚线界定空间秩序，至今仍是极简主义界面设计的经典范本。音效同样堪称以简驭繁的奇迹——奥尔康并未设计专门的音频合成芯片，而是直接从电视扫描同步电路中截取不同频率的方波脉冲，为击球、触壁与失分赋予了音高各异的清脆“哔—啵”声。这种极具辨识度的电子脉冲声，奠定了大众对早期电子游戏听觉符号的集体记忆。',
    innovations:
      '尽管拉尔夫·贝尔（Ralph Baer）主导的米罗华奥德赛更早展示了电子乒乓概念并引发了著名的专利诉讼，但《乒乓》在工程与体验层面完成了决定性的跃升：它首次在无需外部贴纸遮罩的屏幕上实现了自动计分、碰撞角度分段控制、动态加速以及同步脉冲音效。更重要的是，它将“电子游戏”从大学计算机实验室的极客玩具转化为具备稳定盈利能力的投币式大众娱乐产品，证明了纯数字交互可以直接面向普通消费者产生庞大的商业价值。',
    historicalImpact:
      '《乒乓》的商业成功迅速催生了第一波街机创业与克隆浪潮，使雅达利一跃成为硅谷最具颠覆性的新兴娱乐公司，也迫使传统弹珠机巨头（如 Bally Midway）全面转向电子化转型。1975年推出的 Home Pong 家用版借助西尔斯百货渠道在圣诞季热销，第一次将交互式屏幕娱乐大规模送入美国家庭客厅。它不仅证明了互动媒介的商业可行性，更为随后四十余年的游戏主机硬件演进、街机厅社会文化以及电子竞技对抗基因奠定了最初的产业地基。',
    whyStillRelevant:
      '在追求光线追踪与百小时开放世界的当代，重温《乒乓》依然能给每一位游戏设计师带来震撼。它雄辩地证明了“核心循环”与“反馈精度”的绝对优先级：仅仅通过改变球拍边缘的反射角度和击球瞬间的音调差异，就能创造出令人屏息的对局张力。现代游戏设计课程常将其作为“最小可行玩法原型（MVP）”与“零门槛教学”的起点案例——在删去一切美术包装之后，真正让游戏成立的，永远是规则之下精确而诚实的交互回应。',
    companyIds: [],
    creatorIds: [],
    relatedGameIds: ['space-invaders', 'pac-man', 'tetris'],
    references: [
      {
        title: 'Pong — World Video Game Hall of Fame',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/pong/',
        note: '2015年首批入选世界电子游戏名人堂的馆藏档案，记录了街机原型与市场影响。',
      },
      {
        title: 'Pong (Video Game) Historical Overview',
        source: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/topic/Pong',
        note: '梳理雅达利开发背景、艾伦·奥尔康设计及与米罗华奥德赛的历史渊源。',
      },
    ],
  },
  {
    id: 'space-invaders',
    catalogNumber: 'EXH-002',
    title: 'Space Invaders',
    chineseTitle: '太空侵略者',
    releaseYear: 1978,
    releaseDetails: '1978年6月（日本街机首发）；1978年11月（北美街机由 Midway 发行）',
    developer: 'Taito（太东，工程师西角友宏 Tomohiro Nishikado 独立主导软硬件设计）',
    publisher: 'Taito（日本）；Midway Manufacturing（北美）',
    category: 'early-arcade',
    genres: ['清版射击', '街机黄金时代'],
    genreIds: ['bullet-hell', 'act'],
    initialPlatforms: ['街机（Intel 8080 定制主板）', 'Atari 2600（1980年家用移植）'],
    eraId: 'arcade-golden-age',
    theme: 'arcade-neon',
    accentColor: '#22c55e',
    tagline: '当外星方阵伴随心跳般的低音步步逼近，电子游戏第一次学会了制造紧迫感与宿命感。',
    birthContext:
      '1970年代后期，日本太东公司的工程师西角友宏在看到雅达利《打砖块》的成功后，萌生了将静止砖块转化为会反击的敌军目标的想法。由于当时日本本土缺乏现成的游戏微处理器开发套件，西角友宏不仅独自构思玩法、手绘像素外星人，甚至亲自焊制基于 Intel 8080 的街机主板与开发工具。受到《世界大战》与1977年《星球大战》科幻热潮的启发，原本设想中的坦克与战机被替换为形态怪诞的海洋生物状外星侵略者，最终在1978年掀起了席卷日本咖啡馆与街机厅的狂潮。',
    coreGameplay:
      '玩家操纵屏幕底部的激光炮台横向移动，借助四座可被双方炮火逐渐侵蚀的掩体，迎击从天而降的55只外星阵列。与早期固定时限的街机不同，本作引入了多条生命值（残机）与可无限延续的波次进攻，胜负不再由倒计时终结，而是由玩家的生存技巧决定。最著名的设计源于硬件算力瓶颈的“美丽意外”：当屏幕上的敌机越打越少时，处理器渲染负担减轻，敌方移动速度自然加快。西角友宏敏锐地保留了这一现象，使其演化为游戏史上首个由玩家行动直接驱动的动态难度曲线。',
    worldAndStory:
      '尽管受限于时代并未配备剧情动画，《太空侵略者》却以极高的形式效率建立了人类对抗宇宙异族的集体寓言。机台外框上的科幻彩绘、从高空压境的像素阵型、偶尔掠过天际的红色神秘飞碟，以及终究无法被彻底消灭的无尽侵略潮，共同营造出一种悲壮而孤绝的末日防守意象。玩家扮演的炮台注定无法迎来彻底的胜利，每一次清屏之后只有更加低垂、更具压迫感的下一波攻势——这种注定落败却仍要坚守阵地的循环，赋予了早期街机意想不到的戏剧张力。',
    artAndAudio:
      '西角友宏以螃蟹、乌贼与章鱼为灵感，在寥寥数个像素点阵中赋予了外星人两帧交替摆动的鲜活生命力，成为全球流行文化中最具辨识度的像素图腾之一。受限于黑白显像管，早期机台采用在屏幕表面贴覆彩色透明玻璃纸（Cellophane Overlay）的巧妙工艺，使顶部飞碟呈红、底部炮台与掩体呈绿。听觉方面，本作开创了持续互动配乐的先河：四个低沉浑厚的下行音符随敌军步伐循环响起，并伴随敌军加速而骤然急促，宛如玩家自己不断飙升的心跳，将视听节奏与心理压迫完美锁合。',
    innovations:
      '《太空侵略者》在短短数千字节的代码中确立了多项现代电子游戏基石：它首次在商业街机中引入可保存的最高分榜单（High Score），将单人挑战转化为公开的荣誉竞赛；它创造了可破坏地形掩体、敌方反击弹幕与动态加速的压迫节奏；它也第一次让游戏音乐不再只是开场或得分时的零星提示音，而是全程伴随局势演变的交互式音景。1980年官方授权移植至 Atari 2600 后，更成为史上首款真正意义上的“主机杀手级应用（Killer App）”。',
    historicalImpact:
      '《太空侵略者》上市后迅速演变为现象级社会事件，日本各地一度涌现大批专营此作的“侵略者咖啡馆”，民间甚至流传出“100日元硬币短缺”的著名都市传说（虽经考证更多与通胀及铸币周期相关，但足以见证其狂热程度）。它直接标志着“街机黄金时代”的揭幕，激励了宫本茂、小岛秀夫与约翰·卡马克等整整一代后来改写游戏史的创作者踏入行业，也促使任天堂、南梦宫与世嘉等日本厂商全面转向电子街机研发，开启了日本游戏产业主导全球二十余年的辉煌序幕。',
    whyStillRelevant:
      '今天审视《太空侵略者》，它依然是“在技术极限中榨取艺术表现力”的最高典范。硬件算力不足没有成为西角友宏的借口，反而被转化为动态加速的节奏引擎；缺乏色彩显示芯片，却用彩色贴膜与暗光反射镜创造出令人难忘的视觉层次。对于当代独立开发者而言，本作最珍贵的启示在于：宏大的世界观和昂贵的资产并非紧迫感的来源，只要敌人行为、掩体损耗与低频节拍三者严丝合缝，哪怕黑白像素也能让玩家掌心出汗。',
    companyIds: [],
    creatorIds: [],
    relatedGameIds: ['pong', 'pac-man', 'donkey-kong'],
    references: [
      {
        title: 'Space Invaders — World Video Game Hall of Fame',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/space-invaders/',
        note: '系统收录了西角友宏的设计突破、动态加速机制与 Atari 2600 杀手级移植史实。',
      },
      {
        title: 'Space Invaders (1978)',
        source: 'Wikipedia / Archival Citations',
        url: 'https://en.wikipedia.org/wiki/Space_Invaders',
        note: '汇总太东与 Midway 发行时间线、硬件规格及历史销量考据。',
      },
    ],
  },
  {
    id: 'pac-man',
    catalogNumber: 'EXH-003',
    title: 'Pac-Man',
    chineseTitle: '吃豆人',
    releaseYear: 1980,
    releaseDetails: '1980年5月22日（日本东京涉谷首测，原名 Puck Man）；1980年7月（日本全面街机发行）；1980年10月（北美由 Midway 以 Pac-Man 发行）',
    developer: 'Namco（南梦宫，设计师岩谷彻 Toru Iwatani 主导）',
    publisher: 'Namco（日本）；Midway Manufacturing（北美）',
    category: 'early-arcade',
    genres: ['迷宫追逐', '街机黄金时代'],
    genreIds: ['act', 'puzzle'],
    initialPlatforms: ['街机（Namco Pac-Man 主板）'],
    eraId: 'arcade-golden-age',
    theme: 'arcade-neon',
    accentColor: '#facc15',
    tagline: '一块缺了一角的披萨，用“吃”的快乐取代了枪炮轰鸣，让电子游戏第一次真正走向所有人。',
    birthContext:
      '1979年的日本街机厅充斥着《太空侵略者》式的外星射击与暴力对抗，环境昏暗烟雾缭绕，几乎完全被年轻男性占据。南梦宫24岁的年轻设计师岩谷彻敏锐地意识到，如果电子游戏想要成为真正的大众文化，就必须设计出一款能让女性和情侣也愿意并肩游玩的明亮作品。他从女性日常交谈中高频出现的“吃（食べる）”出发，将餐桌上拿走一块后的圆形披萨化为角色雏形，带领九人团队历时约一年半，打造出这款色彩明快、毫无血腥暴力的迷宫追逐经典。',
    coreGameplay:
      '玩家操控黄色的吃豆人在对称的蓝色霓虹迷宫中穿行，目标是在避开四只幽灵围堵的前提下吃光所有豆子，从而进入下一关卡。迷宫四角藏有四颗闪烁的大力丸（Power Pellet），吞下后幽灵会转为惊恐的深蓝色并掉头逃窜，玩家可在短暂时间内反客为主将其吞噬以赢取倍增高分。这一“猎物—猎人”瞬时反转的节奏机制，配合通道边缘的左右传送门与随机出现的加分水果，在封闭的一屏空间中编织出了兼具路线规划、风险贪婪与临场反应的精妙循环。',
    worldAndStory:
      '《吃豆人》摒弃了冷硬的战争主题，用极具亲和力的卡通角色开启了电子游戏的“人格化时代”。主角本身无需一句对白，仅靠大口吞咽的动作便洋溢出乐观贪吃的鲜明性格；四只色彩各异的幽灵也并非同质化障碍，而是拥有各自昵称与脾性的“对手剧团”。在特定关卡间隙播放的三段无声过场动画（Intermission）——如幽灵追逐吃豆人反被巨型吃豆人吓退、幽灵衣角被钉子勾破的滑稽桥段——以默片喜剧般的轻快节奏，为动作游戏注入了前所未有的温暖幽默感。',
    artAndAudio:
      '与早期街机单调的黑绿配色不同，《吃豆人》大胆采用鲜亮的明黄、电光蓝、粉红与橙色，搭配清晰的像素轮廓，彻底刷新了街机厅的视觉气质。音效设计师甲斐敏夫创作的开场旋律轻快跳跃，极具洗脑魔力；而吃豆人咀嚼豆子时连续发出的“waka-waka”声、吞下大力丸时的警报滑音以及失误阵亡时标志性的螺旋下行音效，每一段都精准对应玩家的情绪起伏。无需看屏幕，仅听声音即可辨别场上局势，堪称互动音频设计的早期教科书。',
    innovations:
      '本作最令人惊叹的技术遗产隐藏在四只幽灵的差异化人工智能（AI）之中：红鬼（Blinky）直追玩家当前位置，粉鬼（Pinky）专攻玩家前进方向前方四格进行截胡，青鬼（Inky）结合红鬼与玩家位置进行包抄，橙鬼（Clyde）则在接近时突然游离。岩谷彻并非想制造无解的追杀机器，而是通过性格各异的算法避免幽灵挤作一团，并在“散开”与“追击”波次间留出喘息节奏。此外，大力丸（Power-up）强化机制、过场动画与跨媒体角色授权，皆由本作推向成熟。',
    historicalImpact:
      '1980年秋登陆北美（因防恶搞将 Puck Man 更名为 Pac-Man）后，游戏掀起席卷全球的“吃豆人狂热（Pac-Man Fever）”，衍生出热门流行金曲、电视动画剧集与铺天盖地的周边商品，成为史上第一个跨越游戏圈层、跻身主流流行文化符号的虚拟偶像。它证明了非暴力题材同样可以登顶商业巅峰，彻底拓宽了电子游戏的用户性别与年龄边界，也催生了《吃豆人小姐》等经典衍生作以及无数迷宫动作追随者。',
    whyStillRelevant:
      '在当代游戏设计理论中，《吃豆人》的幽灵 AI 依然被奉为“以可读性格代替纯粹聪明”的最高范例——优秀的敌人设计不是用最优路径算法把玩家逼入绝境，而是通过可观察、可预测的行为模式让玩家产生掌控感与博弈乐趣。同时，它在攻守转换上的张力设计（风险越大、连吃幽灵收益越高）至今仍在无数动作、MOBA 与竞技游戏的 Buff 机制中反复回响。',
    companyIds: [],
    creatorIds: [],
    relatedGameIds: ['space-invaders', 'donkey-kong', 'super-mario-bros'],
    references: [
      {
        title: 'Pac-Man — World Video Game Hall of Fame',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/pac-man/',
        note: '详述岩谷彻的设计初衷、四只幽灵的个性算法与全球流行文化影响。',
      },
      {
        title: 'The Pac-Man Dossier (AI & Mechanics Reference)',
        source: 'Wikipedia / Pac-Man Technical Archive',
        url: 'https://en.wikipedia.org/wiki/Pac-Man',
        note: '汇总发行时间线、命名变更缘由与街机机制考据。',
      },
    ],
  },
  {
    id: 'donkey-kong',
    catalogNumber: 'EXH-004',
    title: 'Donkey Kong',
    chineseTitle: '大金刚',
    releaseYear: 1981,
    releaseDetails: '1981年7月9日（日本街机首发）；1981年7月（北美街机发行）；1983年7月15日（日本 Famicom 首发护航作）',
    developer: 'Nintendo（任天堂，宫本茂首次担纲策划与美术设计，岩崎技研 Ikegami Tsushinki 协助程序开发）',
    publisher: 'Nintendo',
    category: 'early-arcade',
    genres: ['平台跳跃', '早期街机'],
    genreIds: ['platformer', 'act'],
    initialPlatforms: ['街机', 'Famicom / NES', 'ColecoVision'],
    eraId: 'arcade-golden-age',
    theme: 'arcade-neon',
    accentColor: '#ef4444',
    tagline: '一次挽救滞销街机基板的背水一战，意外让“跳跃”成为游戏史最伟大的动词，也催生了马力欧。',
    birthContext:
      '1980年末，任天堂北美分公司陷入严重危机：寄予厚望的街机《雷达范围》（Radar Scope）在北美无人问津，仓库中积压了两千余台昂贵机台。社长山内溥急令日本总部开发一款可直接沿用旧主板的新游戏以消化库存，并将机会交给了此前只负责工业美术设计的年轻员工宫本茂，由资深硬件大师横井军平从旁督导。原本计划改编漫画《大力水手》，却因版权谈判破裂而搁浅；宫本茂顺势将“布鲁托—波派—奥莉薇”的三角关系重构为逃跑的大猩猩、无名木匠 Jumpman 与恋人 Pauline，开启了任天堂的黄金纪元。',
    coreGameplay:
      '玩家控制身穿背带裤的 Jumpman，在危机四伏的建筑工地上攀爬梯子、跃过滚落的木桶与游荡的火球，一路向上营救高台上的恋人。在当时的街机普遍围绕射击或迷宫移动展开之际，宫本茂为游戏专门设置了一个独立的“跳跃键”，让玩家必须精确估算起跳时机、落地位置与木桶弹跳轨迹。更难得的是，游戏并未像同期作品那样只重复单一画面，而是设计了钢铁工地、传送带工厂、升降机井与铆钉拆解四张机制截然不同的关卡，构筑出层层递进的闯关节奏。',
    worldAndStory:
      '受限于当时微弱的硬件机能，大多数街机只能靠机台贴纸交代背景，《大金刚》却大胆将“故事”直接搬上了游戏屏幕：开场动画中，大金刚扛着少女爬上钢梁并跺脚震弯脚手架，明确交代了冲突起因；每一关末尾大金刚再度抓人逃走，直至第四关玩家拔除所有铆钉令高台坍塌，反派轰然坠地，恋人重逢升起爱心。这套带有清晰起承转合的默片式叙事，不仅确立了“英雄救美”的经典原型，更赋予了街机角色鲜活的表情与戏剧动机。',
    artAndAudio:
      '受限于极低的像素分辨率，宫本茂在角色设计上展现出惊人的实用美学智慧：因为难以画出随风飘动的头发，他为 Jumpman 戴上了醒目的红帽子；因为无法清晰勾勒嘴巴表情，他加上了一撇醒目的大胡子；为了在运动中区分手臂与躯干，他配上了鲜明的红蓝背带裤。这一源于技术限制的造型方案，竟造就了电子游戏史上最家喻户晓的形象——马力欧。兼冈行男创作的轻快合成器旋律与跳跃、踩踏、挥舞铁锤时的节奏音效，同样与卡通诙谐的基调高度契合。',
    innovations:
      '《大金刚》虽然并非史上第一款包含攀爬与跳跃的作品，却是真正将“平台跳跃（Platformer）”确立为独立核心类型的奠基之作。它在同一款街机中整合了多关卡结构变化、限时强化道具（无敌铁锤）、实时过场叙事动画以及与重力物理强绑定的精准跳跃判定。这套将“空间攀登 + 躲避障碍 + 剧情推进”熔为一炉的框架，为整个1980年代的动作游戏指明了进化方向。',
    historicalImpact:
      '这款背水一战的改造作在北美大获全胜，不仅彻底救活了任天堂北美分公司、为其赢下对抗环球影业“金刚版权诉讼”的底气，更在1983年成为 Famicom 日本首发护航大作。它直接宣告了设计师宫本茂登上历史舞台，并一次性孕育出“马力欧”与“大金刚”两大跨越四十余年的超级娱乐 IP，为任天堂从花札玩具商蜕变为全球游戏帝国铺平了道路。',
    whyStillRelevant:
      '今天重新审视《大金刚》，最令创作者动容的依然是“限制催生创意”的黄金定律：从因版权告吹而自创角色，到因像素稀缺而诞生马力欧的经典装扮，再到四关迥异的机关设计，处处闪耀着以巧破力的设计光辉。它证明了游戏叙事不需要冗长过场，短短数秒的开场动作与关卡机关本身，就足以让玩家在投币瞬间明白自己为何而战。',
    companyIds: ['nintendo'],
    creatorIds: ['shigeru-miyamoto'],
    relatedGameIds: ['super-mario-bros', 'pac-man', 'super-mario-64'],
    references: [
      {
        title: 'Donkey Kong — World Video Game Hall of Fame',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/donkey-kong/',
        note: '记载了从《Radar Scope》滞销机台改造到马力欧诞生的完整历史脉络。',
      },
      {
        title: 'Iwata Asks: New Super Mario Bros. Wii / Mario Origins Archive',
        source: 'Nintendo Official (Iwata Asks)',
        url: 'https://iwataasks.nintendo.com/',
        note: '任天堂官方访谈档案，宫本茂多次回顾《大金刚》角色造型与平台跳跃构想。',
      },
    ],
  },
  {
    id: 'tetris',
    catalogNumber: 'EXH-005',
    title: 'Tetris',
    chineseTitle: '俄罗斯方块',
    releaseYear: 1984,
    releaseDetails: '1984年6月6日（苏联科学院 Electronika 60 原始字符终端原型，1985年移植至 IBM PC）；1989年6月14日（日本 Game Boy 首发）、1989年7月31日（北美 Game Boy 首发同捆引爆全球）',
    developer: '阿列克谢·帕基特诺夫 Alexey Pajitnov（苏联科学院多罗德尼岑计算中心）',
    publisher: '原始原型无商业发行商；1989年由 Nintendo 发行 Game Boy / NES 版并铸就全球文化现象（后期版权归属 The Tetris Company）',
    category: 'early-arcade',
    genres: ['益智解谜', '抽象经典'],
    genreIds: ['puzzle'],
    initialPlatforms: ['Electronika 60（1984原型）', 'IBM PC（1985）', 'Game Boy（1989现象级版本）'],
    eraId: 'home-console-era',
    theme: 'museum-classic',
    accentColor: '#a855f7',
    tagline: '诞生于冷战铁幕后的数学诗篇，用七种四格骨牌连接了全人类的空间直觉与秩序渴望。',
    birthContext:
      '1984年6月，供职于苏联科学院多罗德尼岑计算中心的人工智能研究员阿列克谢·帕基特诺夫，在测试新硬件 Electronika 60 计算机性能的间隙，受自己喜爱的五格拼板玩具（Pentominoes）启发，写下了一款简化为四格几何块的落块游戏，并由希腊语词根“四（tetra-）”与他钟爱的网球（tennis）合成了“Tetris”之名。1985年，16岁的少年程序员瓦季姆·格拉西莫夫将其移植至 IBM PC 后，软盘迅速跨越冷战铁幕流向匈牙利与西方市场，并引发了一场跌宕起伏的国际版权争夺战，最终由任天堂在1989年签下掌机版权并将其同捆于 Game Boy 推向全世界。',
    coreGameplay:
      '规则简洁到几乎无需任何语言翻译：七种由四个正方形拼接而成的几何骨牌（I、O、T、S、Z、J、L）从矩形井口依次下落，玩家可对其进行左右平移、90度旋转与加速落底。一旦某一行被方块完全填满，该行即刻消除并令上方方块整体下沉；若堆积触及顶部边界则宣告结束。随着消除行数增加，下落速度阶梯式递增，玩家必须在“稳妥消单行保命”与“留出一列缝隙等待长条完成四行连消（Tetris）”之间持续权衡风险。',
    worldAndStory:
      '《俄罗斯方块》是纯形式主义电子游戏的终极坐标：它没有任何角色、对白或虚构剧情，却在隐喻层面触及了人类最深层的心理体验——熵增与秩序的永恒抗衡。错误会如实堆积在眼前成为挥之不去的沉重负担，而成功的消除则会瞬间归零、不留痕迹。冷战末期，西方商业版本为它披上了圣瓦西里大教堂、宇航员与俄式民俗建筑的视觉外衣，使这部纯数学造物意外承载了东西方文化破冰时代的浪漫想象。',
    artAndAudio:
      '1984年的 Electronika 60 原始版本甚至没有图形显示能力，帕基特诺夫仅用成对方括号“[]”拼出单色字符方块；而真正镌刻进全人类集体记忆的，则是1989年任天堂 Game Boy 版的极简灰绿点阵与田中宏和改编的经典配乐《A-Type》——其旋律源自19世纪俄罗斯民谣《货郎》（Korobeiniki）。这首节奏明快、渐次提速的8-bit 电子舞曲与方块落地的清脆音效完美融为一体，使无数人只要听见前奏，脑海中便会自动浮现旋转下落的几何图形。',
    innovations:
      '帕基特诺夫的天才在于用数学优雅完成了“无限可重玩性”的提纯：由四格组成的七种骨牌恰好处于人类短时工作记忆与空间旋转能力的黄金甜蜜点——三格过于简单，五格则过于繁复。1989年任天堂 Game Boy 版更创新性地加入通信线双人对战，将消除行转化为向对手施加的垃圾行，开创了下落式益智竞技子类型；此后几十年间衍生的“暂存格（Hold）”、“幽灵投影”与“T-Spin 旋转判定”规则，更将其打磨成一项深不见底的现代电竞项目。',
    historicalImpact:
      '如果没有《俄罗斯方块》作为北美首发同捆游戏，单色屏幕的 Game Boy 未必能如此迅速地征服从孩童到通勤上班族的全年龄段人群——这款掌机与软件彼此成就，售出逾三千五百万份 Game Boy 版卡带，并将掌上游戏机确立为主流消费电子品类。在文化与科学界，本作甚至催生了心理学专有名词“俄罗斯方块效应（Tetris Effect）”，用以描述人脑在长时间专注某种模式后，在现实视觉与梦境中持续重构几何秩序的认知现象，并于2012年成为首批入选纽约现代艺术博物馆（MoMA）永久馆藏的电子游戏之一。',
    whyStillRelevant:
      '历经四十余载硬件更迭，从黑白终端到现代高刷主机与移动触屏，《俄罗斯方块》的原始核心规则几乎一字未改却依旧常玩常新。它提醒所有数字创作者：伟大游戏并不依赖拟真画质或宏大脚本，而是根植于人类大脑对模式识别、秩序重建与“未完成情结（蔡加尼克效应）”的本能渴望。在一切瞬息万变的流行浪潮之上，它是电子游戏领域真正接近围棋与国际象棋的永恒抽象经典。',
    companyIds: ['nintendo'],
    creatorIds: [],
    relatedGameIds: ['pong', 'pac-man', 'super-mario-bros'],
    references: [
      {
        title: 'Tetris — World Video Game Hall of Fame',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/tetris/',
        note: '厘清1984年苏联科学院诞生背景与1989年任天堂 Game Boy 同捆推广的历史节点。',
      },
      {
        title: 'Tetris — Collection (MoMA)',
        source: 'The Museum of Modern Art',
        url: 'https://www.moma.org/collection/works/164920',
        note: '纽约现代艺术博物馆将《俄罗斯方块》纳入互动设计永久馆藏的策展档案。',
      },
    ],
  },
  {
    id: 'super-mario-bros',
    catalogNumber: 'EXH-006',
    title: 'Super Mario Bros.',
    chineseTitle: '超级马力欧兄弟',
    releaseYear: 1985,
    releaseDetails: '1985年9月13日（日本 Famicom 首发）；1985年10月（北美 NES 首批护航作）；1987年5月15日（欧洲 NES）',
    developer: 'Nintendo R&D4（宫本茂导演，手冢卓志副导演，中乡俊彦主程序，近藤浩治作曲）',
    publisher: 'Nintendo',
    category: 'nintendo',
    genres: ['横向卷轴动作', '平台跳跃'],
    genreIds: ['side-scrolling-action', 'platformer', 'act'],
    initialPlatforms: ['Famicom / NES'],
    eraId: 'home-console-era',
    theme: 'pixel-famicom',
    accentColor: '#e11d48',
    tagline: '仅用 40KB 容量，它教会了全世界什么叫“手感”、无字教学与奔跑在蓝天白云下的自由。',
    birthContext:
      '1983年北美电子游戏市场因粗制滥造软件泛滥而惨遭“雅达利大崩溃”，零售商一度视家用游戏机为滞销毒药。与此同时，任天堂在日本凭借 Famicom 迅速崛起，宫本茂带领第四开发部决心在仅 40KB（32KB 程序 + 8KB 图像）的卡带容量内，集大成地融合此前在《大金刚》《马力欧兄弟》与《越野机车》中积累的技巧，告别沉闷的黑色单屏背景，创造一款可以在阳光灿烂的广阔天地间流畅奔跑、冲刺与跳跃的横向卷轴史诗。',
    coreGameplay:
      '游戏由八大世界、共计三十二个风格渐变的关卡组成，涵盖地面、地下、水下与城堡等多元环境。玩家通过方向键与仅有的两个功能键（B 键加速冲刺/发射火球，A 键跳跃）即可体验到层次惊人的操控深度：按住跳跃键的长短实时决定起跳高度，助跑惯性与空中微调赋予角色极具生命力的重量感。超级蘑菇使马力欧体格变大并获得一次容错与碎砖能力，火焰花赋予远程攻击，无敌星则短暂引爆狂飙快感——每一次状态变化都与关卡节奏严密咬合。',
    worldAndStory:
      '剧情结构简明如童话绘本：蘑菇王国遭到库巴军团入侵，居民被黑魔法化作砖块与草木，能够解除诅咒的碧琪公主被囚禁于遥远城堡，马力欧与路易吉踏上穿越八重疆域的营救征途。尽管设定朴素，它却通过丰富的场景视觉暗示建立了极具辨识度的幻想地理——从晴朗草原、阴暗管道、云端秘境到熔岩吊桥，再配合“感谢你马力欧，但我们的公主在另一座城堡”这一幽默的阶段性留白，牢牢牵引着玩家一路向东探索未知地平线。',
    artAndAudio:
      '面对仅有 8KB 的图形存储空间，开发团队将像素复用艺术发挥到极致：天空中的白云与地面的灌木丛共用完全相同的轮廓图案，仅通过更换调色板便化作截然不同的生态景观；角色奔跑帧数虽少，却凭借帽子与手脚的大幅度动态摆动展现出鲜活弹性。作曲家近藤浩治则以拉丁爵士与卡里普索节拍谱写了《地上主题曲》，在三声道音源限制下写就了人类现代音乐史上传唱度最高的旋律之一；金币叮当、变大升调与踩踏音效共同编织出一套令人愉悦的听觉奖赏系统。',
    innovations:
      '《超级马力欧兄弟》最具传奇色彩的遗产，是堪称关卡设计“圣经”的 World 1-1 无文字隐性教学（Invisible Tutorial）：无需一句弹出说明，画面初始将马力欧置于左侧留白处，自然诱导玩家向右奔跑；随后迎面走来的第一只栗宝宝与上方闪烁的问号砖块构成安全试错区——即便玩家意外顶出蘑菇、在管道间受阻折返，也会“被迫”撞上蘑菇完成变大教学，瞬间读懂道具与敌人之别。此外，流畅横向卷轴、隐藏藤蔓、跳关暗道（Warp Zone）与精准的加速物理手感，共同确立了现代动作游戏工业标准。',
    historicalImpact:
      '本作随 NES 登陆北美后彻底扭转了整个西方零售渠道对家用游戏机的偏见，全球累计销量突破4000万份（原版 FC/NES 平台），成为重振北美家用机市场与确立任天堂霸权的绝对基石。此后十年间，从世嘉《刺猬索尼克》到卡普空《洛克人》，几乎所有2D动作平台作品都不得不在《超级马力欧兄弟》确立的物理手感与关卡节奏坐标系中寻找自己的位置。',
    whyStillRelevant:
      '四十余年过去，World 1-1 依然是全球游戏设计学院第一堂课的必读教案。当现代大作动辄用长达半小时的弹窗教程手把手教玩家按键时，《超级马力欧兄弟》依然以优雅的沉默示范着最高级的设计伦理：相信玩家的观察力与好奇心，把规则藏进空间布局与第一时间的正向反馈里，让学习本身成为最纯粹的游玩乐趣。',
    companyIds: ['nintendo'],
    creatorIds: ['shigeru-miyamoto'],
    relatedGameIds: ['donkey-kong', 'super-mario-64', 'sonic-the-hedgehog', 'celeste'],
    relatedCaseStudyIds: ['case-super-mario-bros'],
    references: [
      {
        title: 'Iwata Asks: Super Mario Bros. 25th Anniversary',
        source: 'Nintendo Official (Iwata Asks)',
        url: 'https://iwataasks.nintendo.com/interviews/wii/mario25th/0/0/',
        note: '岩田聪与宫本茂、手冢卓志、中乡俊彦、近藤浩治深度回顾 1-1 设计与 40KB 容量工程奇迹。',
      },
      {
        title: 'Super Mario Bros. — World Video Game Hall of Fame',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/super-mario-bros/',
        note: '馆藏历史评估，记录其重振北美家用机市场与确立平台游戏标准的意义。',
      },
    ],
  },
  {
    id: 'super-mario-64',
    catalogNumber: 'EXH-007',
    title: 'Super Mario 64',
    chineseTitle: '超级马力欧64',
    releaseYear: 1996,
    releaseDetails: '1996年6月23日（日本 Nintendo 64 首发）；1996年9月29日（北美 N64 首发）；1997年3月1日（欧洲 N64 首发）',
    developer: 'Nintendo EAD（宫本茂导演，小泉欢晃与手冢卓志副导演）',
    publisher: 'Nintendo',
    category: 'nintendo',
    genres: ['3D平台跳跃', '动作冒险'],
    genreIds: ['platformer', 'act', 'action-adventure'],
    initialPlatforms: ['Nintendo 64'],
    eraId: '3d-revolution',
    theme: 'lowpoly-3d',
    accentColor: '#2563eb',
    tagline: '当行业仍在迷失于三维空间的晕眩与失控时，它用一根模拟摇杆和一朵云，重写了整个3D游戏的语法。',
    birthContext:
      '1990年代中期，索尼 PlayStation 与世嘉土星凭借光盘与多边形技术引爆3D浪潮，但绝大多数早期3D动作游戏仍困在僵硬的十字键转向与固定视角之中，角色移动笨拙且极易迷失深度感。为了给自研64位主机 Nintendo 64 打造足以定义世代的护航巨作，宫本茂在开发硬件的同时同步设计了《超级马力欧64》——在游戏甚至尚未拥有完整关卡前，团队花费数月只为在一间空旷房间里反复打磨马力欧奔跑、起跳、翻滚与视角跟随的“绝对舒适感”。',
    coreGameplay:
      '本作彻底告别了“从左跑到右、触碰旗杆过关”的传统线性模板，转而以碧琪公主城堡作为三维枢纽（Hub World），玩家跳入悬挂在各房间的魔法油画，进入15个结构各异的立体箱庭世界，围绕不同任务目标收集多达120颗力量之星。借助 N64 手柄中央的360度模拟摇杆，马力欧的移动速度能够随推杆幅度连续变化，从蹑手蹑脚的潜行无缝过渡至全速疾驰，并衍生出三段跳、后空翻、远跳、蹬墙跳与臀部撞地等令人眼花缭乱的体操级动作组合。',
    worldAndStory:
      '故事依然延续童话般的轻快基调：马力欧应邀前往碧琪公主城堡品尝蛋糕，却发现库巴窃取了守护城堡的力量之星并将公主与蘑菇奇诺比奥困于墙体与画框之中。真正迷人的并非情节转折，而是“跃入画中世界”这一充满超现实诗意的空间隐喻——同一座炸弹兵战场或冰霜雪山，会随着玩家选择不同星辰任务展现出截然不同的探索切片，使每个箱庭都宛如一座可供反复摩挲的立体微缩生态箱。',
    artAndAudio:
      '在1996年有限的多边形与显存预算下，《超级马力欧64》避开了强行追求拟真纹理的陷阱，转而以高饱和度色块、清晰投影（马力欧脚下始终垂落的深色圆形阴影极大辅助了3D落点判断）和夸张肢体动画营造出经久不衰的玩具美学。配音演员查尔斯·马丁内特为马力欧注入了活力四射的标志性欢呼，近藤浩治创作的《炸弹兵战场》铜管乐与《水上迷宫》空灵电钢琴旋律，成为无数玩家关于3D初体验的听觉乡愁。',
    innovations:
      '《超级马力欧64》完成了3D互动媒介史上最具决定性的两项发明：第一，是“软硬件协同的360度模拟摇杆操控体系”，确立了角色移动以当前摄影机视角为基准的现代操控逻辑；第二，是可自由旋转、缩放并在“远景/近景”间切换的动态第三人称摄影机。为了让尚不熟悉三维空间的玩家直观理解镜头概念，宫本茂巧妙地将抽象摄像机具象化为扛着摄影机的云端角色“朱盖木（Lakitu）”，并用清脆的快门音效反馈每一次视角调整。',
    historicalImpact:
      '它的问世如同一次震动全球游戏业的技术奇点：几乎所有同时代与后世的3D动作游戏、平台跳跃乃至开放世界作品（从《古惑狼》《班卓熊》到《侠盗猎车手III》与《塞尔达传说：时之笛》），无一不直接或间接地站在本作开辟的3D操控与镜头地基之上。它同时促使索尼与世嘉迅速跟进推出模拟摇杆手柄，永久改变了现代游戏控制器的物理形态。',
    whyStillRelevant:
      '即便以近三十年后的眼光审视，虽然其早期镜头在狭窄角落偶有磕绊，但马力欧本体的动作自由度与操控响应速度依然令众多现代大作汗颜。在全球速通（Speedrun）社区中，《超级马力欧64》至今是最具生命力与技术深度的常青项目之一。它永恒地昭示着一条铁律：在三维游戏里，如果仅仅让主角在空地上跑跳翻腾就足以让人乐此不疲，那么这部作品就已经成功了一半。',
    companyIds: ['nintendo'],
    creatorIds: ['shigeru-miyamoto'],
    relatedGameIds: ['super-mario-bros', 'ocarina-of-time', 'donkey-kong'],
    references: [
      {
        title: 'Super Mario 64 — World Video Game Hall of Fame',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/super-mario-64/',
        note: '阐释其确立3D动作平台操控标准、模拟摇杆与动态摄影机系统的历史地位。',
      },
      {
        title: 'Super Mario 64 (1996) — Design & Development History',
        source: 'Wikipedia / Nintendo Archival Interviews',
        url: 'https://en.wikipedia.org/wiki/Super_Mario_64',
        note: '记录 Nintendo EAD 开发历程、朱盖木摄像机隐喻及行业评价。',
      },
    ],
  },
  {
    id: 'the-legend-of-zelda',
    catalogNumber: 'EXH-008',
    title: 'The Legend of Zelda',
    chineseTitle: '塞尔达传说',
    releaseYear: 1986,
    releaseDetails: '1986年2月21日（日本 Famicom Disk System 首发护航作）；1987年8月22日（北美 NES 金色电池记忆卡带）；1987年11月15日（欧洲 NES）',
    developer: 'Nintendo R&D4（宫本茂与手冢卓志共同导演，近藤浩治作曲）',
    publisher: 'Nintendo',
    category: 'nintendo',
    genres: ['动作冒险', '非线性探索'],
    genreIds: ['action-adventure', 'act', 'open-world'],
    initialPlatforms: ['Famicom Disk System', 'NES'],
    eraId: 'home-console-era',
    theme: 'fantasy-realm',
    accentColor: '#eab308',
    tagline: '“独自前行太危险了，带上这把剑吧。”——它将童年探索未知山林的悸动，装进了电子游戏的疆土。',
    birthContext:
      '完成《超级马力欧兄弟》后，宫本茂几乎同步投入了一款气质截然不同的项目构思。他回想起童年时在京都郊外乡间独自漫步、没有地图却意外发现隐秘湖泊与漆黑山洞的震撼体验，希望在家用机上打造一座让玩家能够自由迷路、亲手绘制地图并分享秘密的“微缩花园”。借助1986年任天堂推出的 FC 磁碟机（以及次年北美 NES 卡带内置的纽扣电池记忆芯片），游戏终于摆脱了一次通关或冗长密码的束缚，得以支撑起一场跨越数日的宏大冒险。',
    coreGameplay:
      '采用俯视视角网格切换地图，玩家扮演绿衣少年林克，在由128个画面拼接而成的广阔海拉鲁大地与九座地下迷宫间自由探索。本作最惊人的特质是近乎彻底的非线性自由：游戏开局既不设指引箭头，也不限制攻略顺序，玩家只需走入第一处洞穴领过老人赠予的木剑，便可向东西南北任意方向出发。探索中获得的回旋镖、炸弹、蜡烛、木筏与梯子不仅是克敌武器，更是解锁隐藏洞穴与推进迷宫的立体钥匙，奠定了“道具驱动解谜 + 实时动作战斗”的经典范式。',
    worldAndStory:
      '在传说中的海拉鲁王国，魔王加农率军夺走了力量三角，塞尔达公主在被俘前将智慧三角碎裂为八片藏匿于王国深处，并派遣乳母寻找勇者。游戏正文中的对白屈指可数，真正的世界厚度隐藏在每一面可被炸开的岩壁、每一棵可被点燃的灌木丛，以及藏在瀑布后低声吐露线索的隐士之中。这种克制的留白让海拉鲁成为一片充满神秘传言的土地，甚至将“冒险”延伸到了屏幕之外——1980年代的玩家们在课间互相传抄手绘地图与隐藏秘密，形成了最早的实体玩家社群文化。',
    artAndAudio:
      '相较于同期街机色彩浓烈却空间狭小的画面，《塞尔达传说》以简洁明快的像素地貌清晰区分出森林、沙漠、墓地、湖泊与死亡山脉，使俯视世界具备惊人的方向辨识度。北美发售的亮金色金属漆卡带本身便成为一代玩家的童年圣物。近藤浩治谱写的《海拉鲁地上主题曲》原本因拉威尔《波莱罗舞曲》版权考量而在发售后临近截稿前一夜赶工重写，却成就了电子游戏史上最具英雄气概与冒险号召力的永恒乐章。',
    innovations:
      '作为家用机史上首个大规模普及可擦写存档（磁碟写入与电池 RAM 存档）的标志性作品，《塞尔达传说》彻底改变了电子游戏的“时间尺度”——游戏不再是三十分钟一局的街机消遣，而是可以陪伴玩家数周的私人奇幻长旅。同时，它首创了可自由探索的开放表世界与结构缜密的迷宫里世界双层架构、心之容器成长体系，以及一周目通关后地形与谜题全面重排的“里模式（Second Quest）”，极大拓展了电子游戏的体量想象。',
    historicalImpact:
      '《塞尔达传说》不仅以逾650万份的销量成为 NES 时代最成功的非同捆原创大作之一，更直接确立了现代“动作冒险（Action-Adventure）”类型的核心基因。它证明了家用主机可以承载不同于街机的高沉浸长程体验，直接启发了《银河战士》《暗黑破坏神》《上古卷轴》乃至三十年后的《旷野之息》——事实上，任天堂在开发《旷野之息》时，正是先用初代《塞尔达传说》风格的2D像素原型来验证自由探索理念。',
    whyStillRelevant:
      '在信息过载、导航线铺满屏幕的当代游戏生态里，初代《塞尔达传说》那种近乎桀骜的神秘感反而显得弥足珍贵。它或许在部分隐藏入口的提示上显得严苛，却无比真诚地守护了人类探索未知时最原初的战栗：当你独自用蜡烛照亮漆黑地下室、用炸弹轰开一面貌似寻常的石墙时，你所收获的不是系统派发的任务经验，而是真正属于自己的发现奇迹。',
    companyIds: ['nintendo'],
    creatorIds: ['shigeru-miyamoto'],
    relatedGameIds: ['ocarina-of-time', 'breath-of-the-wild', 'metroid', 'dragon-quest'],
    references: [
      {
        title: 'The Legend of Zelda — World Video Game Hall of Fame',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/the-legend-of-zelda/',
        note: '记载了磁碟机与电池存档革命、非线性探索设计及文化影响力。',
      },
      {
        title: 'The Legend of Zelda (1986) — Development & Legacy',
        source: 'Wikipedia / Nintendo Archival Sources',
        url: 'https://en.wikipedia.org/wiki/The_Legend_of_Zelda_(video_game)',
        note: '详细梳理宫本茂童年山林灵感、近藤浩治主题曲创作与日美发售差异。',
      },
    ],
  },
  {
    id: 'ocarina-of-time',
    catalogNumber: 'EXH-009',
    title: 'The Legend of Zelda: Ocarina of Time',
    chineseTitle: '塞尔达传说：时之笛',
    releaseYear: 1998,
    releaseDetails: '1998年11月21日（日本 Nintendo 64 首发）；1998年11月23日（北美 N64）；1998年12月11日（欧洲 N64）',
    developer: 'Nintendo EAD（宫本茂制作人，大泽彻、山田洋一、小泉欢晃、青沼英二等核心导演团队联合执导）',
    publisher: 'Nintendo',
    category: 'nintendo',
    genres: ['3D动作冒险', '奇幻解谜'],
    genreIds: ['action-adventure', 'act', 'puzzle'],
    initialPlatforms: ['Nintendo 64'],
    eraId: '3d-revolution',
    theme: 'fantasy-realm',
    accentColor: '#0ea5e9',
    tagline: '一曲跨越七年光阴的陶笛挽歌，用 Z 锁定为全人类奠定了3D近战动作冒险的黄金法典。',
    birthContext:
      '随着《超级马力欧64》成功破解了3D平台跳跃难题，任天堂情报开发本部面临一项更加艰巨的挑战：如何将拥有复杂剑盾格斗、弓箭瞄准、多层立体迷宫与宏大叙事的《塞尔达传说》完整带入三维空间？团队一度尝试过第一人称方案，但宫本茂坚持要让玩家亲眼见证林克成长的姿态。经过逾三年艰苦打磨与多次延期，集结了小泉欢晃、青沼英二等新一代中坚力量的团队，在1998年末交出了一部在当时被公认为难以逾越的3D冒险丰碑。',
    coreGameplay:
      '玩家在广阔的海拉鲁平原、森林、火山与湖泊之间骑马驰骋，深入设计精妙绝伦的多层立体神殿（如至今仍被反复探讨的“水之神殿”），通过挥剑、举盾、射击弹弓与钩索完成战斗与空间解谜。游戏最核心的结构妙笔在于“少年与青年双时间轴”：七年前后同一片土地的地貌变迁、人物命运与道具限制彼此交织，玩家需要借由时之神殿往返于过去与未来，以因果联动解开跨越时光的宏大谜题。',
    worldAndStory:
      '故事始于科奇里森林中唯一没有妖精陪伴的少年林克。随着伟大德库树在临终前托付使命，林克走出宁静林间，步入风雨欲来的海拉鲁王国，见证野心勃勃的盖侬多夫如何觊觎圣地三角力量。本作虽延续了王道奇幻框架，却前所未有地注入了关于成长、失落与时光流逝的淡淡哀愁——当玩家策马掠过日落时分的海拉鲁原野，或以不同身份重逢昔日故人，那种既壮丽又温柔的宿命感让电子游戏叙事展现出堪比古典史诗的抒情力量。',
    artAndAudio:
      '《时之笛》赋予了3D奇幻世界以真实的呼吸与时间律动：海拉鲁平原拥有完整的昼夜循环，白昼阳光明媚、城堡吊桥敞开，暮色降临后吊桥升起、骷髅破土而出，玩家甚至能听见远处传来的鸡鸣与狼嚎。更为独特的是，音乐不再仅是背景装饰，而是直接化作核心交互系统——玩家通过手柄按键亲自吹奏陶笛旋律，以《太阳之歌》切换昼夜、以《伊波娜之歌》召唤爱马、以《岚之歌》呼风唤雨。近藤浩治将五音阶短句编织进叙事肌理，使每段旋律都成了情感记忆的开关。',
    innovations:
      '本作贡献了两项彻底改写3D游戏史的交互专利级设计：其一是“Z 锁定（Z-Targeting）”，灵感源于东映太秦映画村的剑戟武打观察——按下 Z 键后，镜头自动将林克与目标敌人框定在最佳对决视角中，使玩家得以流畅环绕步法、举盾防反与精准刺击，彻底终结了早期3D近战“挥空剑”的噩梦；其二是“上下文敏感按键（Context-Sensitive A Button）”，让单一按键根据环境智能切换为开门、攀爬、翻滚或对话，极大降低了3D复杂交互的认知负担。此外，自动跳跃机制也显著提升了立体探索流畅度。',
    historicalImpact:
      '发售后，《时之笛》成为日本《Fami通》杂志创刊史上首款满分（40/40）作品，并在 Metacritic 长期高居历史综合评分榜首。此后几乎所有3D近战动作游戏——从《鬼泣》《战神》到《黑暗之魂》与《巫师3》——其锁定视角与对峙逻辑无不流淌着“Z 锁定”的血脉。本作也是现任系列总制作人青沼英二崭露头角的关键一役，直接奠定了随后二十年3D塞尔达的殿堂级水准。',
    whyStillRelevant:
      '即便与现代4K大作相比，N64 时代的多边形早已显露沧桑，但《时之笛》在节奏铺排、迷宫空间折叠以及情感共鸣上的功力仍未褪色。它精准把握了“宏大叙事”与“细腻机制”之间的平衡点：每一次吹响陶笛、每一次拔剑锁敌，都在提醒后世开发者，真正让玩家铭记一生的不是地图面积有多大，而是时间与记忆在空间中留下的回响。',
    companyIds: ['nintendo'],
    creatorIds: ['shigeru-miyamoto', 'eiji-aonuma'],
    relatedGameIds: ['the-legend-of-zelda', 'super-mario-64', 'breath-of-the-wild', 'dark-souls'],
    references: [
      {
        title: 'Iwata Asks: The Legend of Zelda: Ocarina of Time 3D',
        source: 'Nintendo Official (Iwata Asks)',
        url: 'https://iwataasks.nintendo.com/interviews/3ds/zelda-ocarina-of-time/0/0/',
        note: '详述 Z 锁定灵感来源（剑戟表演）、双时间轴构想与原班人马开发回忆。',
      },
      {
        title: 'The Legend of Zelda: Ocarina of Time — World Video Game Hall of Fame',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/the-legend-of-zelda-ocarina-of-time/',
        note: '2022年入选世界电子游戏名人堂的策展评语与行业影响考证。',
      },
    ],
  },
  {
    id: 'breath-of-the-wild',
    catalogNumber: 'EXH-010',
    title: 'The Legend of Zelda: Breath of the Wild',
    chineseTitle: '塞尔达传说：旷野之息',
    releaseYear: 2017,
    releaseDetails: '2017年3月3日（全球同步首发，Nintendo Switch 首发护航与 Wii U 同步上市）',
    developer: 'Nintendo EPD（藤林秀麿导演，青沼英二制作人）',
    publisher: 'Nintendo',
    category: 'nintendo',
    genres: ['开放世界', '动作冒险'],
    genreIds: ['open-world', 'action-adventure', 'sandbox'],
    initialPlatforms: ['Nintendo Switch', 'Wii U'],
    eraId: 'contemporary-era',
    theme: 'fantasy-realm',
    accentColor: '#14b8a6',
    tagline: '它撕碎了满屏问号的清单式开放世界手册，把风、火、重力与整座海拉鲁的自由交还给玩家的好奇心。',
    birthContext:
      '经历《天空之剑》的高度线性化之后，青沼英二与导演藤林秀麿痛感3D塞尔达已陷入“按顺序走迷宫—拿特定道具—打 Boss”的固定套路，于是提出“打破塞尔达常规（Breaking Conventions）”的激进改革。开发团队重返1986年初代作品的探索原点，甚至先打造了一款 FC 风格2D像素原型，用来测试“用火点燃草地制造上升气流”“砍倒树木搭桥渡河”等规则交互，最终历时五年，将其铸成任天堂 Switch 时代最具颠覆性的开篇之作。',
    coreGameplay:
      '在完成设计堪称奇迹的新手沙盒“初始台地”后，整片广袤无垠的海拉鲁大陆彻底向玩家敞开——凡是映入眼帘的山峰皆可攀爬，凡是高耸的崖壁皆可滑翔，玩家甚至可以直奔最终城堡挑战灾厄盖侬。战斗与解谜不再依赖单一标准答案，而是依托希卡之石的磁力、静止、制冰与炸弹四大基础能力，与遍布世界的一百二十座神庙及动态生态发生千变万化的交互；武器耐久与烹饪抗寒系统则持续驱动着轻度生存规划与临场应变。',
    worldAndStory:
      '林克在沉睡百年后于复苏神庙醒来，面对的是一座繁华不再、却被自然温柔接管的荒芜王国。与传统强戏剧驱动的 RPG 不同，本作采用高度自由的“碎片化回溯叙事”：玩家在探索海拉鲁遗迹的过程中，借由散落各处的风景照片碎片与四英杰后裔的讲述，自主拼凑百年前灾厄降临的记忆。这片世界并不催促你拯救苍生，它允许你在雨夜躲在树下烤苹果、追逐发光的山神，在静谧与孤寂中切身感受一片值得守护的土地。',
    artAndAudio:
      '面对 Switch 与 Wii U 相对克制的硬件算力，美术团队没有盲目堆砌写实贴图，而是汲取吉卜力动画与日本水彩画意境，打造出空气透视极佳、色彩通透的“清新写意卡通渲染”美学——阳光穿透林隙、草浪随风伏倒、雷雨交加时金属武器闪烁电火花，每一帧都充满生机。音乐理念同样大胆革新：漫游旷野时没有激昂循环的管弦乐，而是以稀落清澈的钢琴单音与风声虫鸣点缀其间，只有在遭遇守护者或登临城堡时才骤然响起宏大变奏，赋予探索无与伦比的呼吸感。',
    innovations:
      '本作的灵魂在于任天堂在 GDC 2017 演讲中揭示的“化学引擎（Chemistry Engine）”与“物理引擎”的深度耦合：火、风、水、电、冰等元素遵循统一而直观的现实常识（木头可燃、金属导电、火焰生热风），由此催生出开发者自己也未曾预料的“乘法级涌现玩法（Multiplicative Gameplay）”。空间设计上则以“三角形法则（Triangle Rule）”替代满屏清单式 UI 图标——利用山峰、高塔与废墟构成的视觉遮挡与地标层次，让玩家凭借纯粹的好奇心自然而然地规划出独一无二的探索路线。',
    historicalImpact:
      '《旷野之息》不仅以逾三千万份销量成为系列历史上最畅销的作品、一举助推 Nintendo Switch 走向现象级普及，更在整个游戏工业界掀起了一场深刻的“开放世界范式反思”。从《艾尔登法环》到《原神》再到无数后续开放世界大作，越来越多团队开始摒弃机械化的“清单清点与爬塔开图”，转而学习如何用地形叙事、自然地标与系统涌现力尊重玩家的自主探索欲。',
    whyStillRelevant:
      '《旷野之息》重新定义了电子游戏中“自由”的含义：自由并非在一张空荡的大地图上塞满一万个待办图标，而是建立一套足够诚实、一致且可信赖的世界物理与化学法则，让玩家脑海中闪过的每一个“如果我这样试试呢？”都能得到世界温柔而有趣的回应。它是一座属于互动媒介的现代建筑杰作，证明了克制的留白与系统的深度远比感官轰炸更历久弥新。',
    companyIds: ['nintendo'],
    creatorIds: ['eiji-aonuma'],
    relatedGameIds: ['the-legend-of-zelda', 'ocarina-of-time', 'tears-of-the-kingdom', 'elden-ring'],
    relatedCaseStudyIds: ['case-breath-of-the-wild'],
    references: [
      {
        title: 'Breaking Conventions with The Legend of Zelda: Breath of the Wild (GDC 2017)',
        source: 'GDC Vault (Hidemaro Fujibayashi, Satoru Takizawa, Takuhiro Dohta)',
        url: 'https://www.gdcvault.com/free',
        note: '2017年 GDC 经典演讲，系统阐释“化学引擎”、乘法玩法、2D 原型测试与三角形地形法则。',
      },
      {
        title: 'The Legend of Zelda: Breath of the Wild',
        source: 'Wikipedia / Critical & Sales Archive',
        url: 'https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_Breath_of_the_Wild',
        note: '收录全球首发信息、任天堂 EPD 主创名单与行业奖项记录。',
      },
    ],
  },
  {
    id: 'tears-of-the-kingdom',
    catalogNumber: 'EXH-011',
    title: 'The Legend of Zelda: Tears of the Kingdom',
    chineseTitle: '塞尔达传说：王国之泪',
    releaseYear: 2023,
    releaseDetails: '2023年5月12日（全球同步发售，Nintendo Switch 独占）',
    developer: 'Nintendo EPD（藤林秀麿导演，青沼英二制作人，堂田卓宏技术总监）',
    publisher: 'Nintendo',
    category: 'nintendo',
    genres: ['开放世界', '物理沙盒', '动作冒险'],
    genreIds: ['open-world', 'sandbox', 'action-adventure'],
    initialPlatforms: ['Nintendo Switch'],
    eraId: 'contemporary-era',
    theme: 'fantasy-realm',
    accentColor: '#10b981',
    tagline: '在既有的海拉鲁之上掘地通天，把开放世界从“探索的自然”推向了“亲手造物的机械奇迹”。',
    birthContext:
      '《王国之泪》最初源于《旷野之息》DLC 构思阶段不断涌现的庞大点子，任天堂最终决定将其独立为一部完整正统续作。面对“如何在同一片已经令全球玩家烂熟于心的海拉鲁地图上再次创造惊奇”这道近乎苛刻的命题，藤林秀麿、青沼英二与技术总监堂田卓宏选择了一条极高难度的路径：不推翻前作根基，而是向垂直维度拓展出“空岛—地表—地底”三重世界，并用一套突破性的物理拼装与空间穿越能力彻底重塑玩家与环境的交互关系。',
    coreGameplay:
      '林克获得的四项右臂核心能力彻底改写了游戏语法：“究极手（Ultrahand）”允许玩家自由抓取并粘合木板、轮子、风扇、火箭与左纳乌科技部件，随手拼装出越野车、飞行器乃至武装机甲；“余料建造（Fuse）”可将任意素材与武器盾牌融合，赋予其元素属性或滑稽功能；“通天术（Ascend）”让林克直接穿透头顶天花板跃升至高处；“倒转乾坤（Recall）”则令任意物体的运动轨迹沿时间倒流。这四套工具相互叠加，使解谜、赶路与战斗全部化作开放式创意工程实验。',
    worldAndStory:
      '在灾厄消散后的海拉鲁，地表突现神秘瘴气，城堡拔地而起，古老的左纳乌文明遗迹如繁星般坠落天际，大地之下更裂开深不见底的漆黑地底深渊。林克与塞尔达在调查异变时失散，玩家再次踏上追寻线索、唤醒贤者力量并守护王国的征途。相较于前作偏重孤寂漫游的基调，本作更强调“携手重建与羁绊”——海拉鲁各地的居民不再只是待拯救的孤岛，而是积极投身调查与讨伐的鲜活共同体，为宏大的末世奇幻注入了昂扬的史诗温度。',
    artAndAudio:
      '美术设计在延续前作清新写意画风的基础上，以金绿交织的左纳乌石刻美学勾勒空岛的神圣高远，以诡谲幽暗的荧光孢子与巨大根系塑造地底世界的窒息压迫感，实现了从云海俯冲直穿深穴、全程无读盘切换的壮观视觉纵深。音效与配乐系统更是精细入微：无论是不同材质木石碰撞的清脆声响、机械风扇轰鸣的物理共振，还是由二胡与萨克斯风等罕见编配点缀的宏阔主题变奏，都让高空自由落体的瞬间充满令人战栗的仪式感。',
    innovations:
      '在硬件规格已步入生命周期尾声的 Nintendo Switch 上实现如此精密的实时刚体物理拼装、声音物理传播模拟以及三层无缝大地图流式加载，被业界公认为当代软件工程的奇迹。任天堂团队将一切物体行为彻底“物理驱动化（Physics-driven）”而非靠预设脚本蒙混过关——甚至连最初作为开发调试捷径诞生的“通天术”，也被大胆保留并打磨成颠覆三维立体关卡探索规则的正式机制，极大地拓宽了开放世界的想象边界。',
    historicalImpact:
      '《王国之泪》发售三天全球销量即突破1000万份，创下系列乃至主机单平台最快销售纪录。更令人惊叹的是它引发的全球“海拉鲁工程学”社交奇观：数以百万计的玩家在社交媒体分享自己用究极手造出的双足高达、轨道轰炸机、自动捕鱼船与永动滑翔机，使一款单机动作冒险游戏展现出堪比《我的世界》的集体造物生命力，也让全球同行对“系统驱动型开放世界”的上限刮目相看。',
    whyStillRelevant:
      '在许多3A续作习惯于靠堆砌更高分辨率贴图与更长过场电影来证明“升级”的时代，《王国之泪》给出了截然不同的答案：真正的续作革命发生在“动词的扩容”与“系统的涌现”之中。它证明了当开发者敢于把底层物理规则的钥匙放心地交到玩家手里，哪怕同一片山河，也能在玩家的创造力中焕发出截然不同的崭新宇宙。',
    companyIds: ['nintendo'],
    creatorIds: ['eiji-aonuma'],
    relatedGameIds: ['breath-of-the-wild', 'ocarina-of-time', 'minecraft'],
    relatedCaseStudyIds: ['case-breath-of-the-wild'],
    references: [
      {
        title: 'Ask the Developer Vol. 9: The Legend of Zelda: Tears of the Kingdom',
        source: 'Nintendo Official',
        url: 'https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-9-the-legend-of-zelda-tears-of-the-kingdom-part-1/',
        note: '任天堂官方开发者访谈，详述三层世界构想、究极手开发幕后与“手牵手”主题。',
      },
      {
        title: 'Tunes of the Kingdom: Evolving Physics and Sounds for Tears of the Kingdom (GDC 2024)',
        source: 'GDC Vault (Takuhiro Dohta, Junya Osada, Takahiro Takayama)',
        url: 'https://www.gdcvault.com/free',
        note: '2024年 GDC 技术演讲，揭秘全物理驱动体系与无缝三层空间的工程实现。',
      },
    ],
  },
  {
    id: 'metroid',
    catalogNumber: 'EXH-012',
    title: 'Metroid',
    chineseTitle: '银河战士',
    releaseYear: 1986,
    releaseDetails: '1986年8月6日（日本 Famicom Disk System 首发）；1987年8月（北美 NES 卡带版）；1988年1月15日（欧洲 NES）',
    developer: 'Nintendo R&D1 & Intelligent Systems（横井军平制作人，清武博二美术设计，坂本贺勇等核心主创）',
    publisher: 'Nintendo',
    category: 'nintendo',
    genres: ['类银河恶魔城', '动作冒险'],
    genreIds: ['action-adventure', 'side-scrolling-action', 'platformer'],
    initialPlatforms: ['Famicom Disk System', 'NES'],
    eraId: 'home-console-era',
    theme: 'scifi-citadel',
    accentColor: '#f97316',
    tagline: '在《超级马力欧》向左奔跑的世界之外，它独自走进了深邃、孤寂而循环往复的异星迷宫。',
    birthContext:
      '1986年，当任天堂第四开发部借由《超级马力欧兄弟》与《塞尔达传说》确立明亮童话风格之际，由横井军平统领的任天堂第一开发部（R&D1）联手 Intelligent Systems，决定开辟一条截然不同的冷峻科幻路线。团队希望将《马力欧》的横向平台跳跃与《塞尔达》的自由探索收集融为一体，并从雷德利·斯科特执导的电影《异形》（Alien）中汲取灵感，在 FC 磁碟机上构建出一座充满幽闭恐惧与未知危险的外星地下生态迷宫。',
    coreGameplay:
      '游戏彻底打破了同期动作游戏“单向从左至右、分关推进”的常规，甚至在开场第一秒便故意诱导玩家向左行进以拾取标志性的“变形球（Morph Ball）”。整颗泽贝斯（Zebes）行星是一张无缝互联的庞大非线性洞穴网络，没有固定关卡边界，取而代之的是精妙的“能力锁（Ability Gating）”机制：冰冻光束可将敌人化作立足平台，炸弹可炸开隐蔽墙壁，高跳靴与旋转攻击解锁垂直纵深。每一次获得新装备，都会促使玩家重返旧区域并惊叹于此前擦肩而过的隐藏捷径。',
    worldAndStory:
      '宇宙海盗袭击了银河联邦科研船，夺走拥有恐怖吞噬潜能的神秘浮游生物“密特罗德（Metroid）”，并将其带回要塞星球泽贝斯深处。银河联邦别无选择，只得雇佣神秘莫测的独行赏金猎人萨姆斯·阿兰（Samus Aran）单枪匹马潜入地底。全篇几乎没有任何对话文本，所有叙事张力都凝结在幽暗洞穴、机械遗迹、异形生物巢穴以及无处不在的孤立无援感之中。它还依据玩家通关耗时设计了多重结局彩蛋，在当年一举打破了动作游戏主角默认男性的文化惯性。',
    artAndAudio:
      '《银河战士》在8-bit 时代营造出了极其罕见的异星氛围美学：漆黑虚空背景衬托着色彩诡异的珊瑚岩洞、工业管道与生物脉络，角色装甲线条凌厉而富有机械质感。作曲家田中宏和刻意避开了当时流行的欢快流行曲调，反其道而行之，用不协和音程、空旷低沉的合成器嗡鸣与突兀寂静交织出压抑而神秘的太空音景——唯有在布林斯塔（Brinstar）区域响起雄浑激昂的主题旋律，恰如孤胆猎人在黑暗深渊中燃起的一束微光。',
    innovations:
      '本作与后来《恶魔城：月下夜想曲》共同奠定并命名了电子游戏史上极具生命力的核心子类型——“类银河恶魔城（Metroidvania）”。它首创的“互联大地图 + 能力获取解锁探索路径 + 回溯重访”循环，将关卡结构本身变成了巨型锁钥谜题；而根据通关时间解锁不同结局的机制，更是直接点燃了全球电子游戏速通（Speedrunning）文化的早期火种。此外，极具标志性的“变形球”设计，本身也是团队为规避制作匍匐动画的机能局限而诞生的神来之笔。',
    historicalImpact:
      '作为任天堂阵营中气质最冷峻成熟的科幻支柱，《银河战士》开辟了强调氛围营造、孤寂探索与环境心理压迫的独特美学谱系。从后续巅峰《超级银河战士》《银河战士 Prime》到当代独立游戏黄金时代的《空洞骑士》《奥日与黑暗森林》与《公理边缘》，整条持续繁荣四十年的“探索型平台动作”血脉，皆源出于1986年这颗静谧而危险的泽贝斯星球。',
    whyStillRelevant:
      '尽管初代作品尚未配备小地图功能，在今日看来颇具迷路门槛，但它所确立的“探索即成长、能力即钥匙”空间设计哲学至今仍是关卡设计的皇冠明珠。它向当代创作者证明：孤寂与未知本身就是最强大的沉浸引擎，无需喧闹的同伴语音和满屏任务指示，仅凭一座布局精巧的立体迷宫与冷冽克制的声音设计，就能让玩家深深沉溺其中。',
    companyIds: ['nintendo'],
    creatorIds: [],
    relatedGameIds: ['the-legend-of-zelda', 'super-mario-bros', 'hollow-knight'],
    references: [
      {
        title: 'Metroid (1986) — Development & Metroidvania Legacy',
        source: 'Wikipedia / Nintendo R&D1 Historical Archive',
        url: 'https://en.wikipedia.org/wiki/Metroid_(video_game)',
        note: '记载了横井军平团队与 Intelligent Systems 协作背景、变形球起源与速通结局设计。',
      },
      {
        title: 'The Making of Metroid — Classic Postmortem & Interviews',
        source: 'GDC Vault / Game Developer Archive',
        url: 'https://www.gdcvault.com/free',
        note: '任天堂主创坂本贺勇等多次在 GDC 与访谈中阐释《银河战士》探索哲学与《异形》美学影响。',
      },
    ],
  },
  {
    id: 'pokemon-red-green',
    catalogNumber: 'EXH-013',
    title: 'Pokémon Red & Green',
    chineseTitle: '宝可梦 红·绿',
    releaseYear: 1996,
    releaseDetails: '1996年2月27日（日本 Game Boy 首发《ポケットモンスター 赤・緑》）；1998年9月28日（北美 Game Boy 发售改良版《Pokémon Red & Blue》）；1999年10月5日（欧洲）',
    developer: 'Game Freak（田尻智原案兼导演，杉森建美术总监，增田顺一作曲与程序）',
    publisher: 'Nintendo（任天堂发行；后期协同 The Pokémon Company 运营全球品牌）',
    category: 'nintendo',
    genres: ['日式角色扮演', '生物收集与社交对战'],
    genreIds: ['jrpg', 'rpg'],
    initialPlatforms: ['Game Boy'],
    eraId: '3d-revolution',
    theme: 'pixel-famicom',
    accentColor: '#dc2626',
    tagline: '一条小小的 Game Boy 通信连接线，将童年林间捕虫的悸动编织成席卷全球的社交奇观。',
    birthContext:
      '1990年代初，曾创办同人志《Game Freak》的游戏狂热爱好者田尻智，在目睹两台 Game Boy 通过通信连接线传输数据时，脑海中忽然浮现出一只昆虫沿着电线从这台掌机爬向另一台掌机的奇幻画面。面对东京郊外童年捕虫山林日益都市化的失落感，他与挚友杉森建向任天堂提案了一款名为《胶囊怪兽》的企划。历经长达六年近乎令公司濒临破产的漫长开发与宫本茂、石原恒和、岩田聪等人的关键支援，作品终于在1996年2月于本已步入暮年的 Game Boy 上问世。',
    coreGameplay:
      '游戏将经典日式 RPG 的城镇旅行与回合制战斗，与前所未有的“收集、培育、交换、对战”四位一体循环完美嫁接。玩家在关都地区收服多达151种形态与属性各异的宝可梦，围绕火、水、草、电、超能力等十余种属性相克矩阵组建六人小队，挑战八座道馆并迈向石英高原联盟。最富革命性的构想在于“双版本差异化发行”（日本首发《红·绿》，北美及海外基于日本后续《蓝》版底层优化推出《红·蓝》）：单一卡带无法集齐全部图鉴，必须通过通信线与现实好友交换宝可梦，部分物种甚至只有在交换瞬间才会触发进化。',
    worldAndStory:
      '故事以极其明朗而充满少年朝气的公路冒险展开：真新镇的十岁少年从大木博士手中领走人生第一只搭档，带着空白图鉴踏上环游关都的旅程，沿途与劲敌互相砥砺、挫败窃取宝可梦的火箭队阴谋。与同期主流 JRPG 动辄宏大沉重的救世悲剧不同，《宝可梦》刻意淡化血腥与死亡概念——战败只是“失去战斗能力”并可随时在宝可梦中心恢复，战斗更像是一场遍布全球的阳光体育竞技，令全年龄段玩家都能毫无心理负担地投身其中。',
    artAndAudio:
      '面对初代 Game Boy 单色四阶灰度的屏幕与极为拮据的卡带容量，杉森建以寥寥数十像素为151只生物赋予了令人惊叹的轮廓辨识度与性格魅力——从憨态可掬的妙蛙种子、皮卡丘到威严的喷火龙，每一只都兼具真实动物习性与现代吉祥物的亲和力。增田顺一在四声道芯片上创作的音乐同样成为一代人的青春印记：真新镇的恬静吉他分解、野外遇敌时的骤然鼓点、紫苑镇令人脊背发凉的诡谲高音，精准勾勒出旅途的喜怒哀乐。',
    innovations:
      '《宝可梦 红·绿》彻底重构了掌上游戏机的社会属性：此前掌机被普遍视为孤独的单人消遣工具，田尻智却通过“版本限定 + 通信交换 + 面对面对战”的机制设计，将硬件连接线变成了校园与街头最炙手可热的社交货币。同时，游戏实现了极高维度的受众兼容性——表层是简单直观的剪刀石头布属性克制，底层却暗藏个体值、努力值、招式配招与联防博弈的深厚策略体系，真正做到了“七岁孩童乐在其中，成年竞技者钻研不倦”。',
    historicalImpact:
      '1996年发售初期本作在日本首周仅平淡售出约23万份，却凭借课间口耳相传的交换热潮与“幻之宝可梦梦幻（Mew）”的神秘传闻一路逆势长卖，不仅将行将退市的初代 Game Boy 奇迹般延寿数年，更在1998年登陆北美后引发了席卷全球的“Pokémania”文化海啸。集电子游戏、电视动画、集换式卡牌（TCG）与衍生周边于一体的跨媒体生态，使其最终成长为人类历史上商业总价值最高的娱乐品牌之一。',
    whyStillRelevant:
      '在联网匹配随时随地皆可发生、玩家却反而常常感到疏离的当代，《宝可梦 红·绿》所代表的“以机制促成真实人际联结”的设计智慧依然熠熠生辉。它深刻揭示了电子游戏超越屏幕的魔力：最动人的不只是代码里跳动的数值，而是两个人在放学后的树荫下插上连接线、郑重其事地把心爱伙伴托付给彼此的那份悸动与信任。',
    companyIds: ['nintendo'],
    creatorIds: [],
    relatedGameIds: ['dragon-quest', 'the-legend-of-zelda', 'tetris'],
    references: [
      {
        title: 'Pokémon Red and Green — World Video Game Hall of Fame',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/pokemon-red-and-green/',
        note: '2017年入选世界电子游戏名人堂档案，厘清日本《红·绿》与海外《红·蓝》发行史及社交机制创新。',
      },
      {
        title: 'Iwata Asks: Pokémon HeartGold & SoulSilver (Series Origins)',
        source: 'Nintendo Official (Iwata Asks)',
        url: 'https://iwataasks.nintendo.com/',
        note: '任天堂官方访谈记录了 Game Freak 与任天堂合作历程及田尻智、石原恒和的设计理念。',
      },
    ],
  },
];
