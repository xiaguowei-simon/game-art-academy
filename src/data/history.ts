import type { HistoryEra } from '../types/museum';

export const historyEras: HistoryEra[] = [
  {
    id: 'birth-of-games',
    order: 1,
    code: 'ERA 01',
    title: '电子游戏的诞生',
    englishTitle: 'The Birth of Video Games',
    years: '1958–1977',
    subtitle: '从国家实验室的示波器微光，到投币街机与客厅电视的商业起点',
    theme: 'oscilloscope',
    accentColor: '#38bdf8',
    readingMinutes: 9,
    summary:
      '电子游戏并非诞生于商业娱乐巨头，而是冷战时期科研实验室、大学机房与电视工程部门的意外结晶。在近二十年的萌芽期中，少数物理学家、程序员与硬件工程师逐步验证了一个颠覆性命题：计算设备不仅能用于弹道演算与数据处理，还能作为实时互动的视觉游乐场。',
    historicalBackground:
      '20世纪50至60年代，计算机是造价高昂、占据整间机房的庞然大物，主要用于国防科研、航空航天与大学研究。公众普遍将计算机视为冰冷而神秘的科学机器。为了打破这种疏离感，或在漫长的硬件调试之余自娱自乐，早期科研人员开始编写实验性互动程序。与此同时，美国家庭电视机普及率在1960年代迅速攀升，工程界开始思考能否让电视屏幕从“单向接收广播”变为“双向交互介质”。这一时期尚不存在“游戏产业”的概念，技术突破与商业试错交织进行，直到1972年《Pong》在酒吧投币爆红与米罗华奥德赛（Magnavox Odyssey）上市，电子游戏才真正跨过从实验室奇观到大众消费娱乐的门槛。',
    techChanges:
      '早期互动演示依赖模拟计算机与阴极射线管（CRT）示波器，图形由离散的电子束矢量轨迹构成，尚无帧缓冲与像素概念。随着DEC PDP-1等小型晶体管计算机在高校普及，程序员得以使用汇编语言编写实时物理模拟。进入1970年代初，中规模集成电路（TTL离散逻辑芯片）的降价使厂商无需昂贵的通用CPU即可用纯硬件电路实现单一游戏逻辑——这正是《Computer Space》与《Pong》得以商业化的关键。1976年Fairchild Channel F首次引入可更换ROM卡带与微处理器架构，彻底结束了“一台主机只能玩内置电路游戏”的局限，为1977年雅达利VCS（后称Atari 2600）及现代主机软硬件分离模式奠定根基。',
    culturalShift:
      '电子游戏最初的社交属性并非孤独面对屏幕，而是高度公共化与面对面的。《双人网球》在实验室开放日排起长队，《太空大战》成为MIT黑客文化与早期计算机极客社群的精神图腾。当街机进入酒吧、保龄球馆和校园大厅后，原本属于弹珠台（Pinball）的硬币娱乐文化被迅速重构：玩家第一次通过操纵杆与旋钮直接操控屏幕上的光点进行即时对抗，游戏从实体机械碰撞转向了虚拟电子规则。',
    keyTopics: [
      {
        heading: '示波器与主机房：实验室里的双星（1958–1962）',
        body: '1958年10月，曾参与曼哈顿计划的物理学家威廉·希金博瑟姆（William Higinbotham）在美国布鲁克海文国家实验室年度开放日上，用一台Donner Model 30模拟计算机和5英寸示波器搭建了《双人网球》（Tennis for Two）。它呈现球场侧面剖面视角，模拟重力与球网碰撞，让数以百计的参观者惊叹不已。1962年，麻省理工学院的史蒂夫·拉塞尔（Steve Russell）与马丁·格雷茨、韦恩·威塔宁等人在DEC PDP-1小型机上完成了《太空大战！》（Spacewar!）。它引入了牛顿引力井、双舰缠斗与有限燃料机制，并随PDP-1软件库在全美高校流传，被公认为最早跨越单一地点传播的数字电子游戏。',
      },
      {
        heading: '拉尔夫·贝尔的“棕盒子”与客厅革命（1966–1972）',
        body: '1966年，军工电子公司Sanders Associates工程师拉尔夫·贝尔（Ralph Baer）提出了一个大胆构想：利用全美数千万台家用电视机玩电子游戏。他与团队在1968年完成了代号“棕盒子”（Brown Box）的多游戏原型机，支持乒乓、手球和光枪射击。1972年，经米罗华（Magnavox）授权量产的Magnavox Odyssey正式发售，成为史上第一台商用家用电子游戏机。尽管受限于早期硬件，画面仅由几个发光方块组成、甚至需要把彩色透明塑料片贴在电视屏幕上充当赛道与球场，但它以法律专利和工程实践确立了“家庭电视游戏机”的完整产品形态。',
      },
      {
        heading: '诺兰·布什内尔、雅达利与《Pong》的商业奇迹（1971–1975）',
        body: '曾在犹他大学沉迷《太空大战！》的工程师诺兰·布什内尔（Nolan Bushnell）看到了投币街机的商业潜力。1971年，他与泰德·达布尼（Ted Dabney）合作推出史上首款商用投币电子游戏《Computer Space》，但因操作过于复杂，在普通酒吧顾客中反响平平。1972年两人创立雅达利（Atari），布什内尔向新入职的工程师艾伦·奥尔康（Allan Alcorn）布置了一项“练手任务”——制作一款规则极简的乒乓球游戏。奥尔康不仅以精巧的硬件电路造出《Pong》，还加入了击球部位改变反弹角度、球速递增以及清脆的蜂鸣音效。在加州桑尼维尔Andy Capp酒吧试运营仅数日，机器就因投币箱被25美分硬币塞满而卡机。1975年，雅达利通过西尔斯（Sears）推出家用版《Home Pong》，进一步证明了大众家庭市场的爆发力。',
      },
      {
        heading: '从专用电路到可编程卡带：硬件范式的临界点（1976–1977）',
        body: '1970年代中期，市场一度充斥着数十家厂商仿制的“Pong克隆机”，同质化竞争让价格战迅速白热化。真正的转折来自微处理器与可编程ROM卡带的结合：1976年仙童半导体推出Channel F（由非裔工程师杰里·劳森主导卡带架构设计），首次允许玩家像换唱片一样更换游戏软件；1977年雅达利发布Atari VCS（后改名Atari 2600），凭借丰富的街机移植与彩色画面逐步打开局面。自此，电子游戏不再等同于一次性硬件玩具，而演化为拥有独立生命周期的内容载体。',
      },
    ],
    representativeGameIds: ['pong'],
    keyCompanyIds: [],
    keyCreatorIds: [],
    lastingImpact:
      '这一时期确立了电子游戏最核心的交互公理：极低的上手门槛（如《Pong》机台仅印有一句“避免漏球即可拿高分”）、即时的声画反馈循环、硬件平台与软件内容分离的商业架构，以及公共街机与家庭客厅并行的双轨发行格局。没有1958至1977年的底层探索，后续所有艺术与商业爆发都将无从谈起。',
    reflectionQuestions: [
      '为什么规则复杂的《Computer Space》在商业上折戟，而仅靠两根竖条和一个方块的《Pong》却点燃了整个行业？这揭示了大众交互设计的什么原则？',
      '可更换ROM卡带的发明如何从根本上改变了“游戏硬件商”与“游戏内容创作者”的关系？',
      '回望《双人网球》和《太空大战！》，科研自由度与早期商业化压力各自赋予了电子游戏怎样的基因？',
    ],
    references: [
      {
        title: 'The First Video Game? Tennis for Two (1958)',
        source: 'Brookhaven National Laboratory',
        url: 'https://www.bnl.gov/about/history/firstvideo.php',
        note: '布鲁克海文国家实验室官方档案，记录希金博瑟姆与《双人网球》的原始资料',
      },
      {
        title: 'Spacewar! — PDP-1 Restoration & History',
        source: 'Computer History Museum',
        url: 'https://www.computerhistory.org/pdp-1/spacewar/',
        note: '计算机历史博物馆关于DEC PDP-1与1962年《太空大战！》的馆藏研究',
      },
      {
        title: 'Ralph Baer Papers & Brown Box Collection',
        source: 'Smithsonian National Museum of American History',
        url: 'https://americanhistory.si.edu/collections/object/nmah_1301997',
        note: '史密森尼美国国家历史博物馆珍藏的“棕盒子”原型机及贝尔手稿档案',
      },
      {
        title: 'World Video Game Hall of Fame: Pong',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/pong/',
        note: '斯特朗国家玩具博物馆世界电子游戏名人堂对《Pong》的历史评述',
      },
    ],
  },
  {
    id: 'arcade-golden-age',
    order: 2,
    code: 'ERA 02',
    title: '街机黄金时代',
    englishTitle: 'The Golden Age of Arcade Games',
    years: '1978–1983',
    subtitle: '霓虹闪烁的投币厅堂、角色偶像的诞生与1983年北美大崩溃',
    theme: 'arcade-neon',
    accentColor: '#f43f5e',
    readingMinutes: 10,
    summary:
      '从1978年《太空侵略者》席卷日本街头，到1983年北美市场因失控的粗制滥造陷入冰点，街机黄金时代是电子游戏历史上最具爆发力的文化成人礼。短短六年里，射击、迷宫追逐、平台跳跃等核心类型迅速成型，游戏厅成为全球青少年的“第三空间”，而1983年的剧烈崩盘也为整个产业敲响了品质管控的警钟。',
    historicalBackground:
      '1970年代末，日本电子工业与微处理器应用迅速崛起，太东（Taito）、南梦宫（Namco）、任天堂与科乐美（Konami）等厂商纷纷跨入街机研发，与美国本土的雅达利、威廉姆斯（Williams）和米德韦（Midway）形成跨太平洋的创意竞赛。在美日欧各大城市，专门摆放数十台彩色机台的“游乐场（Arcade）”如雨后春笋般涌现，成为电影院与唱片店之外最炙手可热的青年社交地标。然而，家用机市场在Atari 2600大获成功后陷入了毫无门槛的淘金热，最终导致1983年北美家用游戏市场断崖式萎缩，街机热潮也随之降温。',
    techChanges:
      '微处理器（如Intel 8080、Zilog Z80与MOS 6502）全面取代离散逻辑电路，使开发者能够用软件编写复杂的敌人行为状态机、关卡循环与动画帧。彩色光栅显示器与专用精灵图（Sprite）硬件让游戏摆脱了单色线条与贴膜滤镜，呈现出鲜明生动的角色轮廓与背景滚动。同时，专用音频芯片开始支持多声道旋律与拟声效果，背景音乐与节奏变化正式成为调控玩家紧张感的工具。',
    culturalShift:
      '街机厅构筑了独特的公共流行文化。青少年在放学后聚集在轰鸣的电子音效和CRT荧光前，将硬币排在屏幕边框上预约“下一局”，围观高手刷新最高分（High Score）并留下三个字母的荣誉缩写。电子游戏首次催生出跨越国界的流行符号：《吃豆人》衍生出热销单曲《Pac-Man Fever》、电视动画与海量周边，登上《时代》周刊封面；游戏不再只是极客消遣，而是与摇滚乐、漫画、科幻电影并肩的青年亚文化支柱。',
    keyTopics: [
      {
        heading: '《太空侵略者》：高分榜与意外诞生的动态难度（1978）',
        body: '太东设计师西角友宏（Tomohiro Nishikado）在受限于芯片性能的条件下打造了《太空侵略者》（Space Invaders）。由于屏幕上外星舰队数量越少、CPU渲染循环越快，敌人的移动与低沉心跳音效会随玩家击毁目标而自然加速——这一硬件限制意外造就了游戏史上最经典的动态难度曲线与心理压迫感。它也是最早引入持久化“最高分榜”的作品之一，将玩家动机从“撑过几分钟”转变为对荣誉与极限技巧的无限追逐。',
      },
      {
        heading: '《吃豆人》：打破暴力射击的迷宫美学与性格设计（1980）',
        body: '面对充斥外星战舰与激光射击、几乎由男性主导的街机厅，南梦宫的岩谷彻（Toru Iwatani）以“吃”这一全人类共享的愉悦体验为灵感，设计了《吃豆人》（Pac-Man）。它没有血腥暴力，而是用明快色彩、幽默的幕间过场动画和精巧的幽灵AI征服了女性与情侣玩家：四只幽灵（Blinky、Pinky、Inky、Clyde）各自遵循截然不同的追踪算法，使看似简单的迷宫演化出极具策略性的走位空间。吃豆人也由此成为游戏史上第一位真正意义上的大众流行偶像。',
      },
      {
        heading: '《大金刚》与多类型爆发：平台跳跃与叙事萌芽（1981–1982）',
        body: '1981年，任天堂年轻的工业设计师宫本茂在横井军平监制下推出《大金刚》（Donkey Kong）。它在街机上开创了包含多个独立关卡、开场动画与完整故事脉络的平台跳跃玩法，首次引入“跳跃躲避障碍”的核心交互，并让主角Jumpman（日后的马力欧）登上历史舞台。同期，《小蜜蜂》（Galaga）精炼了编队弹幕射击，《防卫者》（Defender）引入了高速横向卷轴与雷达小地图，《大蜈蚣》（Centipede）则由女性程序员多娜·贝利（Dona Bailey）与埃德·洛格联合打造。短短数年间，街机几乎搭建起动作游戏的基础语法。',
      },
      {
        heading: '投币曲线与1983年“雅达利冲击”（Atari Shock）',
        body: '街机商业模式依赖极高的单次投币周转率：一台优秀街机必须让新手30秒内爽快上手，又在2至3分钟内凭借陡峭难度迫使其“再投一枚硬币”。这种设计深刻影响了早期游戏的硬核基因。但在家用机端，由于Atari 2600缺乏任何第三方审核机制，从食品公司到唱片商一窝蜂涌入，市场充斥着粗制滥造的垃圾卡带。1982年底，雅达利为赶圣诞档期仅给霍华德·斯科特·沃肖五周半时间开发电影改编作《E.T.》，加上粗劣的Atari 2600版《吃豆人》，彻底透支了消费者信任。1983至1985年，北美家用电子游戏销售额暴跌逾90%，零售商将游戏归为“过气玩具”。这场危机几乎摧毁了北美本土主机业，却也为即将跨海而来的任天堂清空了舞台。',
      },
    ],
    representativeGameIds: ['space-invaders', 'pac-man', 'donkey-kong', 'pong'],
    keyCompanyIds: ['nintendo'],
    keyCreatorIds: ['shigeru-miyamoto'],
    lastingImpact:
      '街机黄金时代奠定了“易学难精（Easy to learn, hard to master）”的核心设计信条，塑造了高分竞争、角色IP与幕间叙事等延续至今的创作范式。同时，1983年的北美崩盘深刻教育了整个行业：没有平台品质门槛与健康生态治理的野蛮扩张，随时可能反噬整个市场。',
    reflectionQuestions: [
      '街机“投币换命”的商业模式如何塑造了早期动作游戏的关卡节奏与难度哲学？这种设计在买断制或订阅制时代留下了哪些遗产？',
      '为什么《吃豆人》刻意避开科幻战争题材，却创造了当时最大的商业与文化影响力？',
      '对比1983年北美家用机崩溃与今日数字商店的“内容过载”，平台方的审核治理扮演着怎样的角色？',
    ],
    references: [
      {
        title: 'The Ultimate History of Video Games (Vol. 1)',
        source: 'Steven L. Kent (Three Rivers Press)',
        url: 'https://www.penguinrandomhouse.com/books/91573/the-ultimate-history-of-video-games-by-steven-l-kent/',
        note: '系统梳理街机黄金时代、雅达利兴衰与1983年崩盘的经典口述史著作',
      },
      {
        title: 'World Video Game Hall of Fame: Space Invaders',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/space-invaders/',
        note: '关于西角友宏与《太空侵略者》技术限制转化为玩法设计的权威馆藏条目',
      },
      {
        title: 'Pac-Man: Museum of Modern Art Applied Design Collection',
        source: 'MoMA (The Museum of Modern Art)',
        url: 'https://www.moma.org/collection/works/164917',
        note: '纽约现代艺术博物馆永久收藏《吃豆人》的策展与交互设计档案',
      },
    ],
  },
  {
    id: 'home-console-era',
    order: 3,
    code: 'ERA 03',
    title: '家用游戏机时代',
    englishTitle: 'The Rise of Home Consoles (8-Bit Era)',
    years: '1983–1989',
    subtitle: '红白机重塑全球秩序：品质金印、长程冒险与客厅文化',
    theme: 'pixel-famicom',
    accentColor: '#ef4444',
    readingMinutes: 10,
    summary:
      '当北美市场在1983年崩盘的废墟上普遍断言“电子游戏只是昙花一现的潮流”时，日本任天堂用一台红白相间的8位主机彻底逆转了历史。Famicom（FC）与海外版NES不仅用严苛的品质管控重建了产业信任，更通过《超级马力欧兄弟》《塞尔达传说》《勇者斗恶龙》等巨作，将游戏从街机厅的三分钟快消体验升级为数十小时的客厅史诗。',
    historicalBackground:
      '1983年7月15日，就在北美雅达利危机愈演愈烈之际，任天堂在日本推出了Family Computer（俗称红白机/FC）。社长山内溥明确指示硬件负责人上村雅之：必须以极具竞争力的价格（14,800日元）提供超越当时家用机的街机级卷轴性能，并把盈利核心从硬件本身转向高质量软件与第三方授权。1985年，任天堂顶着美国零售商的强烈抵触，将主机重新包装为带有机器人配件（R.O.B.）与光枪的“Nintendo Entertainment System（NES）”试水纽约市场，凭借《超级马力欧兄弟》的口碑在1986年引爆全美，确立了此后数十年日本游戏业在全球主机市场的领军地位。',
    techChanges:
      '8位时代以定制化的2A03（基于MOS 6502）处理器和专用图像处理器（PPU）为核心，实现了流畅的硬件背景卷轴与多精灵同屏渲染。另一项看似微小却改变历史的突破发生在控制器与存储介质上：任天堂将横井军平在Game & Watch上发明的十字方向键（D-Pad）移植到主机手柄，取代了笨重的摇杆，成为延续至今的人机交互标准；同时，卡带内建电池供电的SRAM存档芯片（以及日本FC磁碟机）首次让游戏突破“关机即清零”的宿命，支持跨日甚至跨周的宏大冒险。',
    culturalShift:
      '随着红白机与NES进入全球超过六千万个家庭，电子游戏正式成为家庭客厅与童年记忆的核心载体。与街机厅的公开喧嚣不同，家用机文化孕育了兄弟姐妹轮流接力、朋友围坐沙发共享秘籍、校园课间热烈讨论隐藏关与迷宫路线的独特社交图景。伴随《Nintendo Power》《Fami通》等专业游戏杂志兴起，“攻略文化”与“核心玩家社群”正式成型。1989年Game Boy携《俄罗斯方块》问世，更将这种个人化娱乐延伸至旅途与通勤之中。',
    keyTopics: [
      {
        heading: '“官方品质认证”与现代平台治理体系的建立',
        body: '为防止1983年北美崩盘重演，任天堂在NES卡带与主机中植入了名为10NES的硬件加密锁死芯片，并推出醒目的“Official Nintendo Seal of Quality（任天堂官方品质金印）”。第三方厂商必须经任天堂审核内容、接受每年发行数量上限（早期严格限制以抑制垃圾换皮），并由任天堂统一代工生产卡带。尽管这套高度集权的模式后来因垄断争议受到美国国会与反垄断机构审查，但它在行业废墟之上重新确立了“平台方对内容生态负有策展与品控责任”的现代主机商业铁律。',
      },
      {
        heading: '《超级马力欧兄弟》：无声教学与横向卷轴的教科书（1985）',
        body: '宫本茂与手冢卓志团队打造的《超级马力欧兄弟》彻底终结了固定单屏街机的时代。游戏开篇著名的“1-1关”无需一行文字说明，仅凭问号砖块、第一只栗宝宝与超级蘑菇的精妙排布，就在15秒内教会玩家移动、跳跃、顶砖、成长与躲避的全部规则。马力欧细腻的加速度、惯性刹车与按压时长决定跳跃高度的手感调校，让“操控本身成为一种快乐”，为动作平台游戏确立了跨越四十年的黄金标尺。',
      },
      {
        heading: '《塞尔达传说》与《银河战士》：存档、非线性探索与世界感（1986）',
        body: '1986年诞生的《塞尔达传说》源自宫本茂童年探索京都乡村洞穴与森林的记忆。借助电池记忆存档功能，玩家不必在一口气内通关，而是在广袤的海拉鲁大陆自由漫游、绘制手绘地图、发现隐藏通道并逐步强化能力。同年推出的《银河战士》（Metroid）则将平台跳跃与错综复杂的地下迷宫结合，开创了以能力解锁路径的探索范式（后与《恶魔城》合称“银河恶魔城”）。这两部作品证明：家庭主机完全能够承载具有深邃空间感与探索自由的虚拟世界。',
      },
      {
        heading: '《勇者斗恶龙》与JRPG的社会现象（1986）',
        body: '受西方PC电脑RPG《巫术》与《创世纪》启发，编剧堀井雄二联合中村光一、漫画家鸟山明与作曲家椙山浩一，于1986年推出《勇者斗恶龙》（Dragon Quest）。它大幅简化了西方CRPG繁琐的键盘指令，用直观菜单与成长数值将角色扮演带给普通青少年。1988年《勇者斗恶龙III》发售时引发日本全国学生翘课排队热潮，甚至催生了“周末发售”的行业惯例。紧随其后的《最终幻想》（1987）与之共同奠定了日式RPG（JRPG）注重剧情情感、角色群像与回合策略的艺术传统。',
      },
    ],
    representativeGameIds: [
      'super-mario-bros',
      'the-legend-of-zelda',
      'metroid',
      'dragon-quest',
      'tetris',
    ],
    keyCompanyIds: ['nintendo'],
    keyCreatorIds: ['shigeru-miyamoto', 'hironobu-sakaguchi', 'hideo-kojima'],
    lastingImpact:
      '8位家用机时代完成了电子游戏从“投币消遣”向“长篇互动作品”的质变。平台授权与权利金（Royalty）商业模式、十字键手柄人体工学、即时存档系统、无字关卡引导以及动作/探索/RPG三大支柱体系，全部在这一时期定型并沿用至今。',
    reflectionQuestions: [
      '任天堂10NES锁区芯片与年度发行数量限制在1980年代拯救了行业信任，它在“保护品质”与“抑制竞争”之间带来了哪些双刃剑效应？',
      '电池存档芯片的出现，仅仅是技术便利，还是从根本上改变了游戏叙事长度与关卡结构？',
      '对比《超级马力欧兄弟》的线性推进与《塞尔达传说》的开放探索，二者分别代表了游戏设计中哪两种截然不同的空间哲学？',
    ],
    references: [
      {
        title: 'Iwata Asks: Super Mario Bros. 25th Anniversary',
        source: 'Nintendo Official Archive',
        url: 'https://iwataasks.nintendo.com/interviews/wii/mario25th/0/0/',
        note: '岩田聪与宫本茂、手冢卓志、近藤浩治对谈FC时代研发细节的第一手访谈',
      },
      {
        title: 'Game Over: How Nintendo Conquered the World',
        source: 'David Sheff (Random House / Vintage)',
        url: 'https://archive.org/details/gameoverhowninte00shef',
        note: '详实记录山内溥战略、FC/NES诞生与任天堂重塑北美主机市场的纪实名著',
      },
      {
        title: 'World Video Game Hall of Fame: The Legend of Zelda',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/the-legend-of-zelda/',
        note: '关于《塞尔达传说》非线探索与存档机制历史地位的馆藏评述',
      },
    ],
  },
  {
    id: '16bit-era',
    order: 4,
    code: 'ERA 04',
    title: '16位机时代',
    englishTitle: 'The 16-Bit Era & Console Wars',
    years: '1988–1995',
    subtitle: '红蓝主机商战、2D像素美术的巅峰绝唱与现代类型的全面成熟',
    theme: 'sixteen-bit',
    accentColor: '#8b5cf6',
    readingMinutes: 10,
    summary:
      '16位机时代是2D像素艺术在技术约束与艺术表达之间达到完美平衡的黄金盛世，也是电子游戏史上第一场真正意义上的全球商战。世嘉Mega Drive/Genesis与任天堂超级任天堂（SFC/SNES）展开了针锋相对的品牌对决，激烈竞争不仅迫使双方压榨出令人惊叹的声画表现，更催生了高速动作、格斗对战与电影化JRPG的全面成熟。',
    historicalBackground:
      '在任天堂NES以压倒性市占率统治家庭客厅后，街机霸主世嘉（Sega）决定率先跨入16位世代，于1988年在日本推出Mega Drive（1989年以Sega Genesis之名登陆北美），NEC亦推出PC Engine加入角逐。面对步步紧逼的挑战，任天堂于1990年发布Super Famicom（1991年欧美发售SNES）。世嘉北美总裁汤姆·卡林斯克（Tom Kalinske）采取极具攻击性的差异化营销，将任天堂塑造成“低龄儿童玩具”，把世嘉打造成“叛逆、疾速、酷炫的青少年潮流符号”，使主机竞争首次演变为席卷广告、零售与流行文化的全面品牌战争。',
    techChanges:
      '16位硬件带来了色彩发色数、多层视差卷轴（Parallax Scrolling）与音质表现的飞跃。世嘉MD搭载主频更高的摩托罗拉68000处理器，擅长处理高速物体移动与密集弹幕；任天堂SFC虽CPU主频较低，却拥有更丰富的同屏发色数、由索尼久多良木健设计的SPC700八声道采样音频芯片，以及支持背景旋转与缩放的“Mode 7”硬件特效（成就了《F-Zero》与《超级马力欧卡丁车》的伪3D赛道）。此外，SFC卡带还通过内嵌Super FX等协处理器芯片（如《星际火狐》），提前叩响了家用机多边形3D的大门。',
    culturalShift:
      '“世嘉能做到任天堂做不到的事（Genesis does what Nintendon\'t）”等挑衅式广告语，第一次让玩家群体分化出鲜明的“阵营认同”。更重要的是，伴随第一代红白机玩家步入青春期，市场对成人向题材的需求急剧增长。1992至1993年，《真人快打》（Mortal Kombat）的写实血腥终结技与《午夜陷阱》（Night Trap）引发美国参议院听证会风波，直接促成了1994年娱乐软件分级委员会（ESRB）的成立——电子游戏终于像电影一样拥有了行业自律分级制度，获得了向成熟艺术题材拓展的合法性。',
    keyTopics: [
      {
        heading: '红蓝对决与《刺猬索尼克》的品牌突围（1991）',
        body: '为了对抗国民偶像马力欧，世嘉迫切需要一位能够体现16位主机“疾速感”的全新吉祥物。程序员中裕司与美术大岛直人于1991年联手打造了《刺猬索尼克》（Sonic the Hedgehog）。它以炫目的蓝色刺猬形象、360度环形过山车轨道、动量物理加速与鲜明节奏感，将平台动作的速度阈值推向前所未有的高度。配合买主机赠送《索尼克》卡带的捆绑策略，世嘉在北美一度反超任天堂，打破了单一霸权格局，证明了良性双雄竞争对行业创新的巨大催化作用。',
      },
      {
        heading: '《街头霸王II》与格斗游戏及竞技语法的确立（1991）',
        body: '卡普空（Capcom）于1991年在街机推出、翌年移植SFC的《街头霸王II》（Street Fighter II）在全社会掀起格斗狂潮。由西谷亮、安田朗团队确立的“六键轻中重拳脚、搓招必杀技、格挡取消与连段（Combo）”机制（连段最初竟源于帧取消测试的意外发现），定义了此后三十余年所有格斗游戏的底层语法。它不仅让一度衰退的街机厅重焕生机，更在玩家自发组织的线下对抗中埋下了现代格斗电竞（如EVO赛事）的火种。',
      },
      {
        heading: 'JRPG的戏剧化巅峰：《最终幻想IV/VI》与《时空之轮》（1991–1995）',
        body: '借助大容量ROM与近似交响乐的SPC700音源，日式RPG在16位时代实现了惊人的叙事飞跃。1991年《最终幻想IV》引入“动态时间战斗（ATB）”与浓烈的角色悲欢；1994年《最终幻想VI》凭借无单一主角的群像结构、震撼的歌剧院桥段与“世界毁灭后半程”的大胆转折，将像素时代的剧场感推向顶点。1995年，集结坂口博信、堀井雄二、鸟山明与配乐大师光田康典、植松伸夫的梦幻团队推出《时空之轮》（Chrono Trigger），以取消暗雷遇敌、无缝地图战斗、角色组合技与多结局时间穿越叙事，成为无数玩家心中2D RPG的永恒丰碑。',
      },
      {
        heading: '2D像素美术与平台动作的终极打磨',
        body: '由于3D尚未全面普及，16位时代成为手绘像素艺术最精雕细琢的黄金时期。从《超级马力欧世界》丰富的隐藏路线与耀西骑乘，《塞尔达传说：众神的三角力量》确立的“表里双世界”解谜结构，到《超级银河战士》（Super Metroid）凭借阴郁氛围、无台词开场与精妙地图回环登顶2D探索动作巅峰，再到《大金刚国度》利用SGI工作站预渲染3D模型转制精灵图，开发者在有限的像素网格内展现出了媲美经典插画与动画的艺术感染力。',
      },
    ],
    representativeGameIds: ['sonic-the-hedgehog'],
    keyCompanyIds: ['nintendo'],
    keyCreatorIds: ['shigeru-miyamoto', 'hironobu-sakaguchi', 'sid-meier'],
    lastingImpact:
      '16位时代是2D游戏设计语法的“大成期”。许多现代独立游戏（如《蔚蓝》《空洞骑士》《星露谷物语》）之所以仍钟情于16位像素美学与手感结构，正是因为这一时期在色彩构图、逐帧动画、芯片配乐与严谨关卡设计上树立了难以逾越的古典标准。同时，ESRB分级制度的诞生为游戏成长为全年龄段与成人艺术铺平了道路。',
    reflectionQuestions: [
      '任天堂与世嘉的16位主机商战，是如何推动双方在游戏类型多元化、营销策略和目标受众上发生演变的？',
      '为什么在4K写实画面高度普及的今天，16位时代的像素美术与芯片音乐依然具有极强的独立审美价值，而非单纯的“技术落后”？',
      'ESRB年龄分级制度的建立，对电子游戏摆脱“儿童玩具”标签产生了怎样深远的影响？',
    ],
    references: [
      {
        title: 'Console Wars: Sega, Nintendo, and the Battle that Defined a Generation',
        source: 'Blake J. Harris (It Books / HarperCollins)',
        url: 'https://www.harpercollins.com/products/console-wars-blake-j-harris',
        note: '详尽还原1990年代初世嘉北美与任天堂商战及ESRB听证会背景的纪实作品',
      },
      {
        title: 'The History of ESRB (Founded 1994)',
        source: 'Entertainment Software Rating Board',
        url: 'https://www.esrb.org/history/',
        note: 'ESRB官方历史档案，记录1993年听证会与游戏内容分级体系诞生经过',
      },
      {
        title: 'World Video Game Hall of Fame: Sonic the Hedgehog',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/sonic-the-hedgehog/',
        note: '关于《刺猬索尼克》在16位时代文化与速度设计突破的博物馆研究',
      },
    ],
  },
  {
    id: '3d-revolution',
    order: 5,
    code: 'ERA 05',
    title: '3D游戏革命',
    englishTitle: 'The 3D Revolution',
    years: '1994–2000',
    subtitle: '实时多边形空间的开拓、光盘叙事的崛起与电子游戏的电影化成人礼',
    theme: 'lowpoly-3d',
    accentColor: '#06b6d4',
    readingMinutes: 11,
    summary:
      '1990年代中后期，电子游戏经历了诞生以来最剧烈的一次媒介范式转移：世界从平面的XY轴彻底跃入带有纵深、透视与自由镜头的XYZ三维空间。随着索尼PlayStation凭借CD-ROM改写行业版图、任天堂64用模拟摇杆重塑3D操控语法，电子游戏在短短六年间完成了空间语言、立体镜头与电影化叙事的奠基工程。',
    historicalBackground:
      '1993年世嘉在街机上推出《VR战士》（Virtua Fighter），让业界直观感受到实时多边形3D的震撼潜力。然而，真正颠覆家用机格局的却是一位跨界新玩家——原本与任天堂合作开发SFC光盘扩展机却在1991年CES前夕惨遭“毁约”的索尼。在工程师久多良木健力主下，索尼于1994年12月推出PlayStation，以低廉的光盘制造成本、友好的C语言开发工具包与宽松的授权条款，迅速瓦解了任天堂延续十年的第三方垄断，将史克威尔（Square）、卡普空、科乐美与南梦宫尽数收入麾下。任天堂则于1996年推出坚持使用卡带但3D机能强劲的Nintendo 64，与世嘉土星（Sega Saturn）展开了激烈的第五世代混战。',
    techChanges:
      '3D革命的核心在于实时多边形渲染管线与大容量存储介质的双重跃迁。PlayStation与世嘉土星全面转向650MB容量的CD-ROM，存储空间较16位卡带暴增数百倍，使全动态影像（FMV）、全程真人语音配音与CD级交响原声成为现实；代价则是不可避免的读盘等待时间。N64选择继续使用高速无读取延迟的卡带，并首次配备了原生透视校正纹理、抗锯齿硬件，以及划时代的360度中心模拟摇杆与震动包（Rumble Pak）。尽管这一代主机的多边形数量仍然捉襟见肘（被称为“低多边形/Low-Poly”美学），但整个行业已经迈过了最艰难的空间构建门槛。',
    culturalShift:
      '索尼PlayStation精准瞄准了伴随红白机长大、如今已步入大学与职场的年轻成人群体。它在欧美夜店投放试玩机，将电子游戏与电子音乐、滑板、独立电影和先锋设计并置，彻底撕掉了“客厅儿童玩具”的刻板印象。与此同时，1996年在黑白掌机Game Boy上逆势诞生的《宝可梦 红/绿》借助联机通信线引爆了全球交换与对战热潮，证明创意与社交连接并不完全取决于尖端多边形算力。',
    keyTopics: [
      {
        heading: '《超级马力欧64》与《时之笛》：确立3D空间的操控与镜头公理（1996–1998）',
        body: '进入3D世界后，开发者面临的最大难题并非画面，而是“玩家在三维空间里不知如何移动与观察”。1996年宫本茂与小泉欢晃团队打造的《超级马力欧64》给出了天才解答：利用N64模拟摇杆实现360度细腻变速跑动，并将虚拟摄影机具象化为跟拍云朵角色“球盖姆（Lakitu）”，首次建立起可由玩家主动调整的动态第三人称镜头。1998年，《塞尔达传说：时之笛》更进一步，发明了改变所有3D动作游戏的“Z键锁定（Z-Targeting）”与情境自适应按键，让玩家在复杂三维混战中既能锁定敌人环绕周旋，又不失空间方向感。这两部作品几乎单枪匹马写就了3D动作游戏的语法辞典。',
      },
      {
        heading: '《最终幻想VII》与光盘时代的电影化叙事爆发（1997）',
        body: '史克威尔将王牌系列《最终幻想VII》从任天堂平台转向索尼PlayStation，成为主机史最具决定性的阵营倒戈。借助3张CD-ROM的庞大容量，北濑佳范、野村哲也与坂口博信团队将预渲染精美背景、多边形角色建模与好莱坞级的CG过场动画无缝融合。它不仅以震撼全球玩家的关键角色之死和反企业环保主题证明了电子游戏的情感重量，更直接助推PlayStation成为史上首台销量突破1亿台的家用游戏机。',
      },
      {
        heading: '《合金装备》与《生化危机》《寂静岭》：交互导演与心理恐怖（1996–1999）',
        body: '1996年三上真司在《生化危机》中用固定电影机位、有限弹药与门扉读取过场发明了“生存恐怖”类型；同年英国Core Design的《古墓丽影》让劳拉·克劳馥成为全球3D动作冒险符号。1998年，小岛秀夫执导的《合金装备》（Metal Gear Solid）彻底放弃了CG插片，全部使用即时演算3D镜头、专业电影级英语配音与打破第四面墙的交互机关（如拔插手柄躲避心灵螳螂读心），宣告“游戏导演”时代的来临。1999年《寂静岭》则化硬件短板为艺术奇迹——利用浓雾掩盖机能有限的视距渲染，却由此缔造出电子游戏史上最令人窒息的心理恐怖美学。',
      },
      {
        heading: '硬件路线分歧：索尼登顶、世嘉受挫与任天堂的坚守',
        body: '世嘉土星因仓促应对索尼而采用了极为复杂的双CPU架构，在2D像素表现上冠绝一时，却让3D开发门槛极高，叠加欧美提前突袭发售激怒零售商，最终痛失江山。任天堂N64虽贡献了最顶尖的第一方3D教科书作品，但坚持昂贵卡带导致大量第三方厂商外流。索尼凭借精准的供应链把控、低门槛开发环境与开放第三方生态完成了权杖交接，由此开启了延续至今的“索任（及随后加入的微软）”三强格局。',
      },
    ],
    representativeGameIds: [
      'super-mario-64',
      'ocarina-of-time',
      'final-fantasy-vii',
      'metal-gear-solid',
      'resident-evil',
      'silent-hill',
      'pokemon-red-green',
    ],
    keyCompanyIds: ['sony-interactive-entertainment', 'nintendo', 'naughty-dog', 'fromsoftware'],
    keyCreatorIds: [
      'shigeru-miyamoto',
      'eiji-aonuma',
      'hironobu-sakaguchi',
      'hideo-kojima',
      'shinji-mikami',
      'hideki-kamiya',
    ],
    lastingImpact:
      '现代几乎每一款3D动作、冒险与角色扮演游戏都运行在1994至2000年铺设的底层轨道之上：左摇杆移动、右摇杆或视角键控镜、锁定目标战斗、实时演算过场与CD/数字大容量叙事。尽管当年粗糙的多边形如今看来充满复古质感，但那个时代在空间交互与电影语言上的原始开拓力至今令人高山仰止。',
    reflectionQuestions: [
      '为什么说从2D到3D的跨越，最核心的难点不在图形像素本身，而在“摄影机控制”与“三维空间交互反馈”？',
      '《寂静岭》用浓雾掩盖硬件渲染视距的限制并转化为经典美学，这给当下算力过剩时代的创作者带来什么启示？',
      '索尼PlayStation在缺乏既有第一方IP的情况下，凭什么在短短数年内动摇了任天堂长达十年的绝对统治？',
    ],
    references: [
      {
        title: 'Iwata Asks: The Legend of Zelda: Ocarina of Time 3D',
        source: 'Nintendo Official Archive',
        url: 'https://iwataasks.nintendo.com/interviews/3ds/zelda-ocarina-of-time/0/0/',
        note: '宫本茂、小泉欢晃、大泽彻等原班主创回顾Z锁定系统与3D空间设计的珍贵记录',
      },
      {
        title: 'Classic Game Postmortem: Metal Gear Solid',
        source: 'GDC Vault (Game Developers Conference)',
        url: 'https://www.gdcvault.com/',
        note: 'GDC官方演讲档案馆，收录大量1990年代末3D转型期经典作品的复盘演讲',
      },
      {
        title: 'World Video Game Hall of Fame: Super Mario 64',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/super-mario-64/',
        note: '关于《超级马力欧64》奠定3D空间操控与自由镜头基石的馆藏评估',
      },
    ],
  },
  {
    id: 'pc-and-online-era',
    order: 6,
    code: 'ERA 06',
    title: 'PC游戏与网络游戏时代',
    englishTitle: 'PC Gaming, Modding & Online Worlds',
    years: '1993–2007',
    subtitle: '开放硬件、第一人称射击、即时战略电竞与万众共居的虚拟社会',
    theme: 'scifi-citadel',
    accentColor: '#10b981',
    readingMinutes: 11,
    summary:
      '当家用机在客厅里推进3D化进程时，书房里的个人电脑（PC）凭借开放架构、鼠标键盘的高精度操控、独立3D显卡与互联网接入，开辟了另一条截然不同的演进主线。从《毁灭战士》点燃FPS与玩家自制Mod狂潮，到《星际争霸》缔造职业电竞，再到《魔兽世界》构建出上千万玩家共同栖居的在线社会，PC与网络彻底重写了游戏的社交边界。',
    historicalBackground:
      '1990年代初，IBM PC兼容机与Windows操作系统迅速普及，鼠标与全尺寸键盘的组合天然适合复杂界面、精准瞄准与宏观战局调度。与封闭受控的主机平台不同，PC没有单一守门人，任何独立小团队甚至车库程序员都可以凭借共享软件（Shareware）模式或互联网直接触达全球玩家。进入1990年代末至2000年代中期，随着宽带网络逐步取代拨号上网、网吧（以及韩国PC房）在东亚遍地开花，电子游戏从“人机对抗”彻底迈向“人人互联”的全球实时社交时代。',
    techChanges:
      '这一时期的PC技术迭代堪称狂飙突进。1996年3dfx Voodoo等专用3D图形加速卡诞生，随后NVIDIA推出首款被命名为GPU的GeForce 256（1999），Direct3D与OpenGL图形接口推动PC画质远超同代主机。在软件工程层面，游戏引擎与内容数据分离的模块化架构日益成熟（如id Tech与Valve的Source引擎），使玩家得以直接修改关卡与规则；而在网络层面，客户端预测、延迟补偿算法与大型分布式服务器集群，最终支撑起数百人同屏激战、千万人同服运行的MMORPG虚拟世界。',
    culturalShift:
      'PC网络游戏催生了三种深远影响当代数字生活的新文化形态：第一是“玩家即创作者”的Mod社区文化，无数爱好者用业余时间改写游戏代码，甚至孵化出比原作更具影响力的全新类型（如《反恐精英》与《Dota》）；第二是职业电子竞技（Esports），在韩国政府基建与电视转播助推下，《星际争霸》职业选手成为全民偶像；第三是虚拟社会与公会归属感，玩家在《魔兽世界》等在线世界中建立真实友谊、协作制度、虚拟经济甚至跨国婚姻，电子游戏首次具备了“数字栖居地”的社会学意义。',
    keyTopics: [
      {
        heading: '《毁灭战士》与《雷神之锤》：FPS、3D引擎与Mod文化的源头（1993–1996）',
        body: '德州小团队id Software在1993年以共享软件形式发布了《毁灭战士》（Doom）。约翰·卡马克凭借精巧的BSP空间分割算法实现了流畅的高速第一人称体验，约翰·罗梅罗则以极具张力的关卡节奏与“死亡竞赛（Deathmatch）”联机模式引爆全美高校局域网。更具革命性的是，卡马克刻意将地图与素材独立打包为WAD文件，鼓励玩家自行制作和分享新关卡——现代游戏的Mod社区生态就此诞生。1996年的《雷神之锤》（Quake）更迈入全3D多边形时代，并通过QuakeWorld网络代码普及了互联网跨地域联机对战与“WASD+鼠标”操控标准。',
      },
      {
        heading: '《半衰期》到《反恐精英》：无缝叙事与社区孵化的奇迹（1998–2004）',
        body: '1998年，前微软员工加布·纽维尔（Gabe Newell）创立的Valve推出处女作《半衰期》（Half-Life）。它拒绝任何传统过场动画，从开场长达数分钟的黑山基地有轨电车通勤开始，始终把镜头锁在主角戈登·弗里曼的双眼中，让整个灾难在玩家亲历的实时空间里自然展开。随后，两名年轻玩家（Minh Le与Jess Cliffe）基于《半衰期》开发的战术射击Mod《反恐精英》（Counter-Strike）风靡全球网吧，最终被Valve正式收编发行。2004年，《半衰期2》以震撼业界的物理引擎（重力枪）树立新标杆，而随之强制绑定的数字平台Steam，则在争议声中悄然开启了PC游戏数字发行的帝国时代。',
      },
      {
        heading: '《星际争霸》《暗黑破坏神》与即时战略的黄金岁月（1996–2000）',
        body: '1990年代中期，《沙丘2》《命令与征服》与《魔兽争霸》先后奠定了即时战略（RTS）的资源采集、基地建造与微操框架。1998年暴雪娱乐推出的《星际争霸》（StarCraft）通过人族、虫族、神族三个机制迥异却高度平衡的阵营，将RTS推向竞技艺术巅峰，并在韩国催生了完善的职业战队、联赛转播与电竞产业链。几乎同期，暴雪北方的《暗黑破坏神》（Diablo，1996）融合随机地下城、即时动作点击与装备掉落驱动，借助免费战网（Battle.net）定义了现代刷宝动作RPG（ARPG）的核心成瘾循环。与此同时，威尔·莱特打造的《模拟人生》（The Sims，2000）则在PC上开辟了跨越性别与年龄门槛的日常生活模拟蓝海。',
      },
      {
        heading: '从《网络创世纪》到《魔兽世界》：虚拟社会的诞生（1997–2007）',
        body: '大型多人在线角色扮演游戏（MMORPG）发端于早期文字MUD，在1997年《网络创世纪》（Ultima Online）和1999年《无尽的任务》（EverQuest）中完成了图形化沙盒与团队副本的先驱探索。2004年11月，暴雪推出《魔兽世界》（World of Warcraft）。它巧妙化解了早期MMO过于硬核劝退的痛点，以清晰的任务引导、无缝衔接的宏大艾泽拉斯大陆、富有归属感的阵营文化以及需要40人精密配合的史诗团队副本，将这一小众类型推向了超过1,200万付费订阅用户的历史高峰，深刻影响了此后十余年全球网游的商业设计与社交逻辑。',
      },
    ],
    representativeGameIds: [
      'doom',
      'half-life',
      'half-life-2',
      'counter-strike',
      'starcraft',
      'diablo',
      'world-of-warcraft',
      'the-sims',
      'portal',
      'max-payne',
    ],
    keyCompanyIds: ['bethesda', 'bioware', 'rockstar-games'],
    keyCreatorIds: ['john-carmack', 'john-romero', 'sid-meier', 'todd-howard'],
    lastingImpact:
      '这一时代塑造了当代游戏产业的三大基础设施：可授权与可改写的模块化引擎生态、以Steam为代表的数字商店发行体系，以及围绕在线对战、社交公会与职业电竞运转的长期服务型经济。电子游戏不再只是一张买回家独自消费的光盘，而成为持续演化、万人共创的活态数字世界。',
    reflectionQuestions: [
      'id Software开放《毁灭战士》WAD架构与Valve收编《反恐精英》Mod团队，说明“玩家共创”如何重构游戏行业的创新源泉？',
      '《半衰期》坚持全程不切出第一人称镜头讲故事，这种沉浸式叙事与《合金装备》的电影剪辑叙事各自有什么优势与边界？',
      '《魔兽世界》等MMORPG在巅峰期构成了一个完整的虚拟社会，你认为游戏中的公会组织、契约信任与现实社群有何异同？',
    ],
    references: [
      {
        title: 'Masters of Doom: How Two Guys Created an Empire and Transformed Pop Culture',
        source: 'David Kushner (Random House)',
        url: 'https://www.penguinrandomhouse.com/books/96373/masters-of-doom-by-david-kushner/',
        note: '记录约翰·卡马克、约翰·罗梅罗与id Software开创FPS及PC 3D时代的经典纪实传记',
      },
      {
        title: 'Half-Life: 25th Anniversary Documentary',
        source: 'Valve Official / YouTube',
        url: 'https://www.half-life.com/en/halflife25/',
        note: 'Valve官方发布的《半衰期》25周年纪念纪录片与研发档案',
      },
      {
        title: 'World Video Game Hall of Fame: World of Warcraft',
        source: 'The Strong National Museum of Play',
        url: 'https://www.museumofplay.org/games/world-of-warcraft/',
        note: '探讨《魔兽世界》在MMORPG普及与在线社会文化史上地位的馆藏评述',
      },
    ],
  },
  {
    id: 'hd-open-world-era',
    order: 7,
    code: 'ERA 07',
    title: '高清与开放世界时代',
    englishTitle: 'The HD & Open-World Era',
    years: '2005–2013',
    subtitle: '高清AAA工业化、无缝沙盒城市、电影叙事巅峰与体感蓝海',
    theme: 'metropolis-noir',
    accentColor: '#f59e0b',
    readingMinutes: 11,
    summary:
      '随着平板高清电视走进家庭，第七世代主机（Xbox 360、PS3与另辟蹊径的Wii）将游戏产业推入了耗资数千万至上亿美元的“高清AAA工业化”阶段。一边是开放世界沙盒与电影化动作叙事在技术与艺术上双双登顶，另一边则是任天堂体感浪潮打破了核心玩家壁垒，数字商店则悄然为独立游戏撕开了破土而出的缝隙。',
    historicalBackground:
      '2001年《侠盗猎车手III》（GTA III）在PS2上以全3D犯罪沙盒震撼业界，随后的《罪恶都市》与《圣安地列斯》进一步点燃了玩家对“无边界自由世界”的渴望。2005至2006年，微软Xbox 360、索尼PS3与任天堂Wii相继登场，形成了游戏史上最具戏剧性的路线分化：微软与索尼倾力押注高清图形、多核处理器、在线联机服务（Xbox Live）与蓝光光盘，导致开发成本呈指数级飙升，大量中等规模工作室被淘汰或并购；任天堂则在社长岩田聪领导下拒绝陷入算力军备竞赛，以体感手柄Wii开辟“蓝海市场”，让从未碰过游戏机的父母、祖辈与客厅聚会人群第一次拿起手柄。',
    techChanges:
      '进入720p/1080p高清时代，可编程着色器（Programmable Shaders）、法线贴图、动态全局光照与实时物理布娃娃系统成为标配，Unreal Engine 3（虚幻3引擎）作为通用第三方引擎重塑了全行业生产流程，而Rockstar的RAGE引擎则将高清开放世界的载具、物理与人群仿真推向极致。动作捕捉与面部表情扫描技术（如《黑色洛城》的MotionScan与顽皮狗的全身表演捕捉）使虚拟角色首次能够呈现微妙的眼神与微表情。此外，主机内置硬盘与在线商城（Xbox Live Arcade、PSN）使补丁更新、DLC扩展包与小型数字游戏成为常态。',
    culturalShift:
      '高清时代的电子游戏在预算规模与社会影响力上正式比肩好莱坞暑期档大片。2013年《GTA V》发售三天全球销售额即突破10亿美元，创下当时所有娱乐媒介的最快纪录。与此同时，严肃批评界开始系统讨论电子游戏的文学性与伦理深度：《生化奇兵》借海底乌托邦反思极端个人主义，《最后生还者》以克制而撕裂的末世父女情感征服无数非玩家观众。另一方面，2009年发行的《英雄联盟》与《我的世界》则以免费竞技和极简方块创造，在AAA军备竞赛之外开辟了全新的青少年全球文化潮流。',
    keyTopics: [
      {
        heading: '从《GTA III》到《GTA V》与《天际》：开放世界的工业化成熟',
        body: '在PS2时代奠定3D城市沙盒原型后，高清世代真正实现了开放世界在生态密度与系统深度上的全面跃升。Rockstar Games借《GTA IV》（2008）的冷峻移民悲剧、《荒野大镖客：救赎》（2010）的西部黄昏挽歌与《GTA V》（2013）的三主角动态切换和高度讽刺的洛圣都生态，将电影工业调度融入了无缝城市；Bethesda则在《辐射3》（2008）与《上古卷轴V：天际》（2011）中打磨出“所见即所达”的自由探索与环境叙事哲学；育碧（Ubisoft）借《刺客信条》系列确立了高塔开图、历史都市跑酷与多工作室全球协同流水线。开放世界自此成为AAA大作最具号召力的核心形态。',
      },
      {
        heading: '互动电影叙事的高峰：《生化奇兵》《神秘海域2》与《最后生还者》',
        body: '与开放世界并行的是线性叙事大作的极致打磨。2007年《生化奇兵》（BioShock）用“Would you kindly”一句台词解构了玩家对游戏指令的盲从，成为叙事学经典；同年BioWare的《质量效应》（Mass Effect）以对话轮盘与跨三部曲的道德抉择树立了科幻RPG新标杆。2009年顽皮狗的《神秘海域2》将好莱坞动作大片的动态场景调度（如崩塌大楼与疾驰火车）无缝织入实时操作；2013年《最后生还者》（The Last of Us）则以极高水准的表演捕捉、压抑的资源匮乏感与直击人性的结局抉择，把线性动作冒险的情感张力推向世代顶峰。',
      },
      {
        heading: '逆流与破局：Wii的蓝海哲学与《黑暗之魂》的硬核复兴',
        body: '在行业普遍追逐“更贵、更写实、更手把手引导”的浪潮中，两股截然相反的力量改写了格局。一端是任天堂Wii与《Wii Sports》，通过直观的挥拍体感卖出逾亿台主机，证明了硬件创新与大众亲和力足以打破传统市场天花板；另一端则是2011年FromSoftware与宫崎英高推出的《黑暗之魂》（Dark Souls）。它反其道而行之，取消任务指引与难度选择，用相互连通的立体箱庭地图、碎片化叙事、高惩罚战斗与若即若离的异步联机留言，在AAA趋于同质化的年代点燃了一场席卷全球的“魂系”设计革命。',
      },
      {
        heading: '数字发行觉醒与独立游戏元年：《我的世界》与《风之旅人》',
        body: '高清AAA动辄数百人团队和高昂试错成本，让中型创意项目愈发艰难，但Xbox Live Arcade（XBLA）、Steam第三方开放与PSN却意外打开了独立创作者的通道。2008年《时空幻境》（Braid）展示了个人作者的哲思表达；2009年马库斯·佩尔松（Notch）在卧室写出的《我的世界》（Minecraft）以像素方块与无限创造力成长为史上最畅销电子游戏；2012年陈星汉执导的《风之旅人》（Journey）则摒弃文字与语音，让两位素昧平生的旅人在沙漠中仅凭微光吟唱相伴同行，成为首款获得格莱美最佳原声提名的游戏，向世界宣告小团队亦能抵达最高艺术殿堂。',
      },
    ],
    representativeGameIds: [
      'gta-iii',
      'gta-san-andreas',
      'gta-iv',
      'gta-v',
      'red-dead-redemption',
      'skyrim',
      'fallout-3',
      'bioshock',
      'mass-effect',
      'uncharted-2',
      'the-last-of-us',
      'dark-souls',
      'minecraft',
      'journey',
      'league-of-legends',
    ],
    keyCompanyIds: [
      'rockstar-games',
      'bethesda',
      'naughty-dog',
      'bioware',
      'ubisoft',
      'sony-interactive-entertainment',
      'nintendo',
      'fromsoftware',
    ],
    keyCreatorIds: [
      'sam-houser',
      'dan-houser',
      'todd-howard',
      'neil-druckmann',
      'hidetaka-miyazaki',
      'jenova-chen',
    ],
    lastingImpact:
      '2005至2013年塑造了今天玩家最熟悉的现代电子游戏样貌：高规格开放世界、电影级表演捕捉、全球同步数字商店、联机成就系统，以及“超级AAA大作”与“精品独立作者游戏”两极共生的产业结构。这一时期的预算飙升与工具普及，也直接埋下了当代行业格局的伏笔。',
    reflectionQuestions: [
      '高清化使AAA游戏的开发成本与人员规模呈几何级增长，这种工业化转型在提升视听奇迹的同时，给创意冒险带来了哪些隐性束缚？',
      '《黑暗之魂》为何能在“新手引导越来越细致、容错越来越高”的2011年逆势走红？它满足了玩家怎样的深层心理需求？',
      '对比Rockstar的“高密度拟真沙盒”、Bethesda的“高自由度系统探索”与顽皮狗的“强导演线性叙事”，三种路径分别如何处理玩家自由与作者表达的张力？',
    ],
    references: [
      {
        title: 'Iwata Asks: Wii Hardware & Blue Ocean Philosophy',
        source: 'Nintendo Official Archive',
        url: 'https://iwataasks.nintendo.com/interviews/wii/wii_hardware/0/0/',
        note: '岩田聪与竹田玄洋等人回顾Wii体感理念与逆向硬件战略的一手访谈',
      },
      {
        title: 'Journey: GDC 2013 Design Postmortem by Jenova Chen',
        source: 'GDC Vault',
        url: 'https://www.gdcvault.com/play/1017700/Designing',
        note: '陈星汉在GDC剖析《风之旅人》情绪弧线与匿名协作设计的经典演讲',
      },
      {
        title: 'BioShock & The Illusion of Agency in Interactive Narrative',
        source: 'GDC Vault / Ken Levine Lectures',
        url: 'https://www.gdcvault.com/',
        note: '关于《生化奇兵》元叙事设计与玩家主体性的行业设计文献',
      },
    ],
  },
  {
    id: 'contemporary-era',
    order: 8,
    code: 'ERA 08',
    title: '当代电子游戏时代',
    englishTitle: 'The Contemporary Era',
    years: '2013–至今',
    subtitle: '混合形态主机、独立游戏文艺复兴、实时服务与AI浪潮下的十字路口',
    theme: 'indie-poetic',
    accentColor: '#ec4899',
    readingMinutes: 12,
    summary:
      '自2013年第八世代主机登场至今，电子游戏已彻底成长为全球营收规模超越电影与音乐总和的第一大文化娱乐媒介。这是一个极度多元也充满张力的时代：主机与PC架构趋同、Nintendo Switch重新定义掌机边界、开放世界迎来去公式化的深度进化、独立游戏以惊人生命力百花齐放；与此同时，实时服务（GaaS）、直播电竞、虚拟现实与生成式AI正将整个行业推向新的历史分水岭。',
    historicalBackground:
      '经历第七世代动辄数年的异构硬件适配阵痛后，索尼PS4（2013）与微软Xbox One（2013）不约而同转向与PC同源的x86架构，大幅降低了跨平台研发成本；2020年PS5与Xbox Series X/S进一步以超高速定制SSD消解了困扰游戏三十年的“读取进度条”。任天堂在经历Wii U失利后，于2017年推出主机掌机一体化设备Nintendo Switch，凭借随时随地的无缝切换狂销逾1.4亿台，并间接催生了Valve Steam Deck（2022）引领的PC掌机新浪潮。与此同时，移动智能手机游戏在全球特别是亚洲与新兴市场迅速扩张，彻底改写了全球游戏玩家的规模与地域分布。',
    techChanges:
      '硬件层面，实时光线追踪、基于物理的渲染（PBR）、DLSS/FSR人工智能超分辨率与高速SSD流式资产加载，使实时画面无限逼近电影级CG。开发生态层面，Unity、Unreal Engine 4/5与开源引擎Godot极大降低了技术门槛，使1至10人的微小团队也能打造出打磨精良的跨平台杰作。此外，高带宽低延迟网络推动跨平台联机（Cross-play）与跨进度互通走向普及；VR/MR头显（如《半衰期：爱莉克斯》所展示的沉浸交互）与云游戏持续探索算力与空间的边界；而2022年以来快速演进的生成式AI工具，则在程序化辅助、NPC对话与资产管线中引发了前所未有的效率革命与伦理争议。',
    culturalShift:
      '在当代，玩游戏已不再只是“独自操作”，更演变为“观看、共创与社交”。Twitch、YouTube与Bilibili等视频与直播平台让速通（Speedrun）、实况解说、深度剧情考据与玩家二创成为庞大文化生态，许多独立游戏甚至依靠主播传播实现现象级逆袭。电子竞技跻身亚运会正式项目，游戏原声音乐登上世界各地交响音乐厅。同时，游戏改编影视（如HBO剧集《最后生还者》、动画《双城之战》《赛博朋克：边缘行者》与《超级马力欧兄弟大电影》）终于打破“游改影必烂”的魔咒，标志着电子游戏IP正式居于全球流行文化叙事矩阵的中心位置。',
    keyTopics: [
      {
        heading: '单机史诗与开放世界的再发明（2015–2023）',
        body: '面对传统“清单问号式”开放世界的审美疲劳，当代标杆作品完成了多维度的艺术跃迁。2015年波兰CD Projekt RED的《巫师3：狂猎》以堪比文学名著的支线叙事和道德灰度惊艳世界；2017年任天堂《塞尔达传说：旷野之息》（及2023年《王国之泪》）引入统一的物理与化学引擎，彻底摒弃满屏图标引导，用“引力三角地形”激发玩家纯粹的好奇心；2018年Rockstar的《荒野大镖客：救赎2》将生态细节、缓节奏写实演出与角色悲剧推向工业工艺极限，同年圣莫尼卡工作室的《战神》以一镜到底重塑经典神话；2022年FromSoftware的《艾尔登法环》更将魂系立体箱庭与宏大无缝开放世界融为一炉，横扫全球年度大奖，证明了高质量买断制单机作品依然拥有震撼时代的力量。',
      },
      {
        heading: '独立游戏文艺复兴：小团队的美学与情感奇迹',
        body: '得益于商用引擎平权、Steam数字分发、Switch便携生态与订阅制曝光，当代独立游戏迎来了史无前例的黄金期。埃里克·巴龙（ConcernedApe）单枪匹马耗时四年完成的《星露谷物语》（2016）以温暖田园生活治愈了数千万玩家；澳洲三人团队Team Cherry打造的《空洞骑士》（2017）以手绘美术与严密银河恶魔城地图成为当代经典；2018年《蔚蓝》（Celeste）将高难度精准跳跃转化为直面焦虑与自我接纳的动人隐喻；2020年Supergiant Games的《哈迪斯》（Hades）更打破Roguelike“重机制轻叙事”的窠臼，让每一次死亡都成为推动希腊神话群像演进的契机。独立游戏已成为全行业最重要的创意实验室。',
      },
      {
        heading: '商业模式博弈：买断制精品、实时服务（GaaS）与订阅制',
        body: '当代游戏业正处于剧烈的商业模式重构期。一方面，《堡垒之夜》《英雄联盟》《原神》等实时服务型游戏（Games as a Service）依托免费游玩、赛季通行证与持续内容更新，占据了全球玩家极高比例的在线时长；另一方面，由于顶级AAA单机开发周期拉长至5至7年、预算屡屡突破2亿美元，行业陷入“大作风险极高、跟风服务型游戏频频折戟”的结构性焦虑，2023至2025年甚至出现大规模裁员与工作室重组潮。与此同时，Xbox Game Pass与PlayStation Plus等订阅制服务正在悄然重塑玩家对“拥有游戏”与“租用内容库”的消费认知。',
      },
      {
        heading: '前沿疆界与深层拷问：VR、云游戏与生成式AI争议',
        body: '技术前沿仍在不断拓宽游戏的媒介形态：虚拟现实通过《半衰期：爱莉克斯》与便携一体机探索第一人称具身沉浸；云游戏试图打破本地硬件限制。而最具冲击力的变量无疑是生成式人工智能——支持者期待AI解放重复管线、降低中小团队成本并创造真正动态演化的NPC世界；反对者与配音演员、概念美术师等创作者则对版权归属、劳动权益以及“缺乏人类生命体验的算法拼贴”发出严正警示。如何在技术狂飙中守护电子游戏作为“人类情感与巧思结晶”的艺术本真，将是下一个十年的核心命题。',
      },
    ],
    representativeGameIds: [
      'the-witcher-3',
      'bloodborne',
      'breath-of-the-wild',
      'tears-of-the-kingdom',
      'red-dead-redemption-2',
      'god-of-war',
      'sekiro',
      'elden-ring',
      'cyberpunk-2077',
      'stardew-valley',
      'hollow-knight',
      'celeste',
      'hades',
    ],
    keyCompanyIds: [
      'nintendo',
      'sony-interactive-entertainment',
      'rockstar-games',
      'fromsoftware',
      'cd-projekt-red',
      'naughty-dog',
      'bethesda',
      'ubisoft',
    ],
    keyCreatorIds: [
      'hidetaka-miyazaki',
      'eiji-aonuma',
      'hideo-kojima',
      'neil-druckmann',
      'sam-houser',
      'dan-houser',
      'todd-howard',
      'andrzej-sapkowski',
      'jenova-chen',
    ],
    lastingImpact:
      '当代电子游戏已彻底完成从边缘亚文化向全球主流综合艺术的跃升。它既能容纳耗资数亿美元、凝聚数千名工匠心血的宏大数字世界，也能托举一位独立开发者在卧室里写就的私人诗篇。在跨媒介融合与AI浪潮席卷的今天，电子游戏正站在决定其未来五十年艺术灵魂与工业伦理的关键节点。',
    reflectionQuestions: [
      '《旷野之息》与《艾尔登法环》双双打破了传统开放世界“问号清单”的束缚，它们各自用什么设计手段重新唤醒了玩家的自主探索欲？',
      '当AAA大作预算动辄突破两亿美元、开发周期长达五年以上时，独立游戏与中等体量（AA）作品在行业生态中承担着怎样不可替代的角色？',
      '面对生成式AI介入美术、配音与关卡生产，你认为电子游戏中哪些价值是算法可以辅助的，哪些必须源于人类创作者的真实审美与生命意图？',
    ],
    references: [
      {
        title: 'Breaking Conventions with The Legend of Zelda: Breath of the Wild',
        source: 'GDC 2017 Official Talk (Hidemaro Fujibayashi, Satoru Takizawa, Takuhiro Dohta)',
        url: 'https://www.gdcvault.com/play/1024562/Breaking-Conventions-with-The-Legend',
        note: '《旷野之息》核心主创在GDC深度解析“化学引擎”与开放世界去公式化设计的演讲',
      },
      {
        title: 'GDC State of the Game Industry Annual Reports',
        source: 'Game Developers Conference (Informa Tech)',
        url: 'https://gdconf.com/state-of-the-game-industry',
        note: '全球游戏开发者年度行业调研报告，记录引擎份额、平台趋势、裁员与AI态度变迁',
      },
      {
        title: 'Global Games Market Report (Public Key Highlights)',
        source: 'Newzoo',
        url: 'https://newzoo.com/resources?type=reports',
        note: '追踪当代全球主机、PC与移动端游戏市场规模与玩家结构演变的主流研究报告',
      },
    ],
  },
];
