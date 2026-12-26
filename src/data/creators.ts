import type { CreatorDossier } from '../types/museum';

export const creatorsData: CreatorDossier[] = [
  // =========================================================================
  // JAPAN (7)
  // =========================================================================
  {
    id: 'shigeru-miyamoto',
    name: 'Shigeru Miyamoto',
    chineseName: '宫本茂',
    lifespan: '1952–',
    nationality: '日本',
    region: 'japan',
    roles: ['游戏设计师', '导演', '制作人', '企业高管（任天堂代表董事/创意院士）'],
    primaryAffiliations: '任天堂（Nintendo，1977–至今）',
    theme: 'pixel-famicom',
    accentColor: '#ef4444',
    epithet: '现代电子游戏交互语法的奠基者',
    biography:
      '宫本茂1952年生于日本京都府园部町（现南丹市），童年远离城市喧嚣，热衷在乡间山林、稻田与无名洞穴中独自探险，也沉迷于漫画、木偶戏与手工制作。这段充满好奇心与空间发现的童年记忆，后来化作了《塞尔达传说》与《皮克敏》等作品取之不尽的灵感源泉。从金泽美术工艺大学工业设计系毕业后，他本想成为漫画家或玩具设计师，却阴差阳错地重塑了整个20世纪末的交互娱乐艺术。近半个世纪以来，他先后缔造了马力欧、大金刚、塞尔达、星际火狐、皮克敏等跨越代际的文化符号，并于2015年起担任任天堂代表董事、创意院士（Fellow），将任天堂的快乐哲学进一步延伸至主题乐园与电影银幕。',
    industryEntry:
      '1977年，经父亲与任天堂社长山内溥的旧交引荐，怀揣一袋自制玩具与挂衣架草图的宫本茂进入任天堂，成为公司首位正式招录的工业美工设计师。他最初负责设计街机机台贴纸与外壳彩绘。1980年底，任天堂进军北美的街机《雷达范围》滞销积压，山内溥破格命毫无编程背景的宫本茂负责改造滞销基板，在资深硬件大师横井军平的指导协助下，他于1981年交出了轰动全球的《大金刚》（Donkey Kong），一举改写个人与任天堂的命运。',
    creativePhilosophy:
      '宫本茂的核心设计哲学被称为“功能先行、直觉至上”：他从不先写宏大剧本再去硬套玩法，而是先打磨“跳跃”“攀爬”“挥剑”“抛掷”等基础动词的手感，让玩家无需阅读说明书就能在交互瞬间获得纯粹的喜悦。他著名的“掀桌（Upending the Tea Table）”作风，本质上是在项目开发后期依然敢于推翻平庸方案、逼迫团队追问“这究竟好不好玩”的极致自我审视。他深信好创意往往是“用一个精巧点子同时解决多个问题”。',
    contributions:
      '宫本茂几乎为电子游戏的两次空间跃迁写就了全部基础语法：在2D时代，他借《大金刚》确立平台跳跃，借《超级马力欧兄弟》建立横版卷轴惯性手感与无字关卡教学，借《塞尔达传说》开启非线性探索与存档长篇冒险；在3D时代，他主导《超级马力欧64》并监制《塞尔达传说：时之笛》，一举确立了模拟摇杆360度操控、动态第三人称镜头与Z键锁定战斗机制，惠及此后几乎所有3D游戏创作者。',
    roleClarification:
      '需严格区分宫本茂职业生涯的前后分工：1981至1996年（《大金刚》至《超级马力欧64》），他是亲力亲为的**核心游戏设计师与导演**（负责规则构想、像素草图与关卡审校，但不直接编写底层程序，技术实现由中乡俊彦、池上通信机及任天堂EAD工程师完成）；1990年代末之后，他逐步转为**制作人、总制作人与高管创意导师**（例如在《时之笛》中任制作人、《旷野之息》中任总制作人），主要把控品质方向与培养青沼英二、小泉欢晃等新一代导演，切忌将其后期挂名监制的作品误读为他亲自执导。',
    notableGameIds: [
      'donkey-kong',
      'super-mario-bros',
      'the-legend-of-zelda',
      'super-mario-64',
      'ocarina-of-time',
    ],
    companyIds: ['nintendo'],
    interviewsAndTalks: [
      {
        title: 'GDC 2007 Keynote: A Creative Vision (Shigeru Miyamoto)',
        source: 'GDC Vault / Nintendo',
        url: 'https://www.gdcvault.com/',
        note: '宫本茂在GDC 2007系统阐述创意哲学、“以妻子指标衡量大众亲和力”与Wii理念的著名主题演讲',
      },
      {
        title: 'Iwata Asks: Super Mario Bros. 25th Anniversary',
        source: 'Nintendo Official Archive',
        url: 'https://iwataasks.nintendo.com/interviews/wii/mario25th/0/0/',
        note: '与岩田聪深度回顾《超级马力欧兄弟》关卡构想与设计分工的第一手访谈',
      },
      {
        title: 'Shigeru Miyamoto — The New Yorker Profile: Master of Play',
        source: 'The New Yorker (Nick Paumgarten, 2010)',
        url: 'https://www.newyorker.com/magazine/2010/12/20/master-of-play',
        note: '深度人物特稿，详述宫本茂的童年经历、任天堂工作方式与创作习惯',
      },
    ],
  },
  {
    id: 'hideo-kojima',
    name: 'Hideo Kojima',
    chineseName: '小岛秀夫',
    lifespan: '1963–',
    nationality: '日本',
    region: 'japan',
    roles: ['游戏设计师', '导演', '编剧', '制作人', '工作室创始人'],
    primaryAffiliations: '科乐美（Konami，1986–2015）/ 小岛工作室（Kojima Productions，独立创始人，2015–至今）',
    theme: 'cyber-dystopia',
    accentColor: '#38bdf8',
    epithet: '跨界电影语汇与先锋元叙事的全球游戏作者',
    biography:
      '小岛秀夫1963年生于东京世田谷区，自言“身体的70%由电影构成”。少年时他痴迷于科幻小说、特工片与欧洲艺术电影，原立志成为电影导演，但在1980年代日本电影工业低迷之际选择了正值朝阳的电子游戏业。作为极少数跨越东方研发体系与西方主流大众文化界限的“作者型导演（Auteur）”，他凭借《合金装备》系列确立了潜行动作类型与电影化叙事的行业标杆；2015年离开效力近三十年的科乐美并重组独立的小岛工作室后，他更与吉尔莫·德尔·托罗、诺曼·瑞杜斯、麦斯·米科尔森等国际影人合作推出《死亡搁浅》，在“连接与孤立”的哲学命题上展现出独特的国际作者影响力。',
    industryEntry:
      '1986年大学经济学毕业后，小岛秀夫加入科乐美（Konami）家用机MSX部门担任企划。入职初期他因没有编程技能、提出的创意又常超出硬件限制而屡遭冷遇。1987年，他接手一款陷入困境的军事动作项目，因MSX2机能难以流畅渲染枪林弹雨的正面交火，他逆向思维，把核心玩法改为“躲避敌人视线、尽量避免交战”，由此催生了潜行动作游戏开山之作《合金装备》（Metal Gear）。',
    creativePhilosophy:
      '小岛秀夫痴迷于将“游戏机制、媒介硬件与哲学议题”熔于一炉。他极其擅长打破“第四面墙”，把说明书背面、手柄接口插槽、主机系统时钟甚至联网玩家的足迹都转化为叙事器官。在主题上，他持续探讨核威慑、基因决定论（GENE）、模因与信息操控（MEME）、后真相时代与人类在碎片化社会中的情感连接。他常以长镜头调度、冷战地缘政治考据与怪诞冷幽默的混搭，营造出高度可辨识的个人作者印记。',
    contributions:
      '1987年《合金装备》奠定潜行玩法基石；1998年PlayStation版《合金装备》（Metal Gear Solid）彻底放弃CG插片，用实时引擎运镜、全语音表演和电影级编排，推动电子游戏正式步入成人叙事殿堂；2001年《合金装备2》更以惊人的前瞻性预言了信息茧房与算法舆论操控。独立后的《死亡搁浅》（2019）则以非暴力“跋涉送货”和异步基建互助，大胆拓宽了3A级作品的玩法边界。',
    roleClarification:
      '小岛秀夫是业内罕见同时兼任**游戏设计师、总导演、主笔编剧、制作人与独立工作室创始人**的强作者型人物，但仍须避免“单人造神”误区：他并非底层引擎程序员或3D美术建模师，《合金装备》标志性的冷峻水墨机械美学离不开长期搭档**新川洋司**（美术总监），复杂剧本亦有福岛智和、村田周阳等联合编剧共同打磨，而《死亡搁浅》的技术基底则得益于与游骑兵工作室（Guerrilla Games）共享的Decima引擎及全体小岛工作室工程师的协同开发。',
    notableGameIds: ['metal-gear-solid'],
    companyIds: [],
    interviewsAndTalks: [
      {
        title: 'GDC 2009 Keynote: Solidarity Through Play (Hideo Kojima)',
        source: 'GDC Vault',
        url: 'https://www.gdcvault.com/',
        note: '小岛秀夫在GDC回顾《合金装备》如何把“不可能的硬件约束”转化为创意突破的演讲',
      },
      {
        title: 'BAFTA Fellowship Speech: Hideo Kojima (2020)',
        source: 'BAFTA Games Awards',
        url: 'https://www.bafta.org/awards/games/hideo-kojima-fellowship',
        note: '英国电影电视艺术学院授予小岛秀夫最高荣誉“终身成就院士”的官方评语与演讲档案',
      },
      {
        title: 'Hideo Kojima: Connecting Worlds (Documentary)',
        source: 'Kojima Productions / Disney+',
        url: 'https://www.kojimaproductions.jp/en/hideo-kojima-connecting-worlds',
        note: '记录小岛秀夫建立独立工作室、跨界影游创作与《死亡搁浅》幕后的官方纪录片',
      },
    ],
  },
  {
    id: 'hidetaka-miyazaki',
    name: 'Hidetaka Miyazaki',
    chineseName: '宫崎英高',
    lifespan: '1974–',
    nationality: '日本',
    region: 'japan',
    roles: ['游戏导演', '世界观与叙事总监', '制作人', '社长（FromSoftware 代表董事社长）'],
    primaryAffiliations: 'FromSoftware（2004–至今，2014年起任社长）',
    theme: 'gothic-souls',
    accentColor: '#d97706',
    epithet: '暗黑奇幻箱庭美学与“魂系”范式的缔造者',
    biography:
      '宫崎英高1974年生于日本静冈县，出身清贫，童年常泡在图书馆借阅超出自己阅读能力的英文奇幻与科幻小说——由于看不懂大量生词，他不得不靠残存的词句与插画在脑中自行脑补完整故事。这种“残缺文本激发主动想象”的阅读体验，日后成为他标志性碎片化叙事的灵魂所在。他在29岁才以高龄转行进入游戏业，却在短短十余年间凭借《恶魔之魂》《黑暗之魂》《血源诅咒》《只狼》与《艾尔登法环》掀起一场席卷全球的设计革命，不仅拯救并重塑了FromSoftware，更凭一己之志让“魂系（Soulslike）”成为当代最具生命力的动作RPG流派。',
    industryEntry:
      '宫崎英高毕业于庆应义塾大学社会科学系，原本在甲骨文（Oracle）日本分公司担任稳定的商业客户经理，与游戏开发毫无交集。2001年前后，他在朋友推荐下玩到上田文人的《ICO》，被其静谧而震撼的艺术表达深深击中，决心彻底转行。2004年，29岁的他承受降薪与多家大厂拒信，以新人程序员/企划身份加入中小型开发商FromSoftware。他先在《装甲核心》系列中崭露头角，随后主动请缨接手公司内部濒临失败的冷门项目《恶魔之魂》（2009），将其打造成口碑逆袭的传奇之作。',
    creativePhilosophy:
      '宫崎英高坚信“跨越逆境所获得的纯粹成就感”是电子游戏最不可替代的情感价值。他刻意避免廉价的炫技虐待，而是追求“残酷但公平”的博弈节奏：玩家在观察敌人动作、管理精力条、探索捷径与总结失败中不断成长。在叙事上，他奉行极简克制的“环境叙事+物品说明”手法，把世界观藏在断壁残垣、雕塑姿态和装备描述里；在社交上，他在暴雪天路人互相推车的真实经历中获得灵感，创造出“留痕、血迹、短暂召唤又无言告别”的异步互助联机体验。',
    contributions:
      '宫崎英高在2010年代初3A大作普遍趋向“强引导、低门槛、电影化过场”的潮流中，以《黑暗之魂》（2011）树立了截然相反的艺术坐标：高度互联的垂直立体箱庭地图（如传火祭祀场）、篝火与魂掉落的风险回报机制，以及哀婉崇高的衰败美学。此后他又在《血源诅咒》（2015）中融合哥特与洛夫克拉夫特式宇宙恐怖并提速攻防节奏，在《只狼》（2019）中提炼出极致精准的打铁架势系统，最终在《艾尔登法环》（2022）中成功将魂系精髓拓展至广袤无垠的开放世界。',
    roleClarification:
      '宫崎英高的核心身份是**游戏导演、世界观及文本叙事核心构想者**，并于2014年5月升任**FromSoftware代表董事社长**。但必须明确几点边界：（1）他并非FromSoftware创始人（公司由神直利早在1986年创立）；（2）他并非底层图形或网络引擎程序员；（3）他也并非每部魂系作品的唯一导演——例如《黑暗之魂2》由涩谷知广与谷村唯执导、宫崎仅任总监（Supervisor），《艾尔登法环》由宫崎与谷村唯联合执导，且神话背景由美国作家乔治·R·R·马丁撰写初始设定，公司内部亦拥有极高水准的美术、关卡与战斗团队共同撑起最终成品。',
    notableGameIds: ['dark-souls', 'bloodborne', 'sekiro', 'elden-ring'],
    companyIds: ['fromsoftware'],
    interviewsAndTalks: [
      {
        title: 'Hidetaka Miyazaki: The New Yorker Profile (2022)',
        source: 'The New Yorker (Simon Parkin)',
        url: 'https://www.newyorker.com/culture/persons-of-interest/hidetaka-miyazaki-sees-death-as-a-feature-not-a-bug',
        note: '深度专访，揭示宫崎英高关于死亡机制、童年阅读与《艾尔登法环》创作的真实想法',
      },
      {
        title: 'Eurogamer Interview: Hidetaka Miyazaki on Demon\'s Souls & Dark Souls',
        source: 'Eurogamer',
        url: 'https://www.eurogamer.net/souls-survivor',
        note: '详述宫崎英高从甲骨文跨界入行、接手《恶魔之魂》及雪夜推车灵感的经典访谈',
      },
      {
        title: 'TIME100 Most Influential People 2023: Hidetaka Miyazaki',
        source: 'TIME Magazine (by Neil Druckmann)',
        url: 'https://time.com/collection/100-most-influential-people-2023/6269926/hidetaka-miyazaki/',
        note: '《时代》周刊2023年全球百大最具影响力人物榜单，由尼尔·德拉克曼执笔致敬宫崎英高',
      },
    ],
  },
  {
    id: 'eiji-aonuma',
    name: 'Eiji Aonuma',
    chineseName: '青沼英二',
    lifespan: '1963–',
    nationality: '日本',
    region: 'japan',
    roles: ['游戏设计师', '导演', '系列制作人'],
    primaryAffiliations: '任天堂（Nintendo，1988–至今）',
    theme: 'fantasy-realm',
    accentColor: '#22c55e',
    epithet: '《塞尔达传说》三十载演进的掌舵者与破壁人',
    biography:
      '青沼英二1963年生于日本长野县，大学就读于东京艺术大学美术学部设计科，专攻机械机关人偶（からくり人形）与动态结构设计。这种对“精密机关、空间连锁反应与物理巧思”的艺术训练，仿佛天生就为《塞尔达传说》的迷宫谜题所准备。自1998年参与《时之笛》迷宫设计起，青沼英二在过去近三十年里接过宫本茂的衣钵，守护并不断重塑着任天堂最负盛名的冒险系列——从《梅祖拉的假面》的宿命轮回、《风之杖》的卡通渲染汪洋，到最终打破自身延续二十年的线性传统、推动《旷野之息》与《王国之泪》重登开放世界之巅。',
    industryEntry:
      '1988年东京艺大毕业后，青沼英二带着自己制作的机械木偶作品面试任天堂，给面试官宫本茂留下深刻印象。早期他在任天堂负责FC与SFC游戏的像素图形绘制（如《马力欧高尔夫公开赛》），直到1996年首次独立执导SFC动作冒险游戏《奇妙之旅：另一个宝岛》（Marvelous: Another Treasure Island）。该作展现出的解谜天赋引起宫本茂高度赏识，随即将他调入《塞尔达传说：时之笛》开发团队，由此开启他与海拉鲁大陆长达数十年的不解之缘。',
    creativePhilosophy:
      '青沼英二最具代表性的创作自觉是“重新审视理所当然（Rethinking the Conventions）”。在《天空之剑》之后，他敏锐意识到自己与团队亲手打磨成熟的“时之笛式线性迷宫公式”已逐渐变成束缚玩家的条条框框。作为制作人，他没有固步自封，而是主动号召年轻团队拆解一切固有规则——允许玩家从一开始就直奔最终Boss、用自由攀爬与物理化学交互替代单一标准解，让系列重新找回了1986年初代作品那种“没有任何地图标点、全凭好奇心探索未知世界”的原始魔力。',
    contributions:
      '青沼英二在《时之笛》中设计了水之神殿等影响深远的立体机关迷宫；随后作为导演执掌《梅祖拉的假面》（2000，开创三天时间循环叙事）、《风之杖》（2002，勇于采用高度风格化的卡通渲染）与《黄昏公主》（2006）；转任系列制作人后，他统筹并赋能藤林秀麿等新一代导演，交出了《旷野之息》（2017）与《王国之泪》（2023）两座改写现代开放世界标准的里程碑。',
    roleClarification:
      '必须精准区分青沼英二从**迷宫设计师/导演**向**系列制作人**的身份演进：他在《时之笛》中担任共同导演/迷宫设计，在《梅祖拉的假面》《风之杖》《黄昏公主》中是一线**游戏导演**；但在《天空之剑》《众神的三角力量2》《旷野之息》与《王国之泪》中，他的正式职务是**系列制作人（Producer）**，负责宏观立项方向、跨部门协调与品质把关，而具体执掌日常开发与关卡落地的游戏导演是**藤林秀麿（Hidemaro Fujibayashi）**。',
    notableGameIds: ['ocarina-of-time', 'breath-of-the-wild', 'tears-of-the-kingdom'],
    companyIds: ['nintendo'],
    interviewsAndTalks: [
      {
        title: 'GDC 2004 Talk: The Evolution of the Zelda Franchise (Eiji Aonuma)',
        source: 'GDC Vault / Nintendo',
        url: 'https://www.gdcvault.com/',
        note: '青沼英二亲自回顾《时之笛》至《风之杖》期间迷宫设计与艺术风格抉择的演讲',
      },
      {
        title: 'Ask the Developer Vol. 9: The Legend of Zelda: Tears of the Kingdom',
        source: 'Nintendo Official',
        url: 'https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-9-the-legend-of-zelda-tears-of-the-kingdom-part-1/',
        note: '任天堂官方开发者访谈，清晰展现制作人青沼英二与导演藤林秀麿等核心团队的协作分工',
      },
      {
        title: 'Iwata Asks: The Legend of Zelda: Ocarina of Time 3D',
        source: 'Nintendo Official Archive',
        url: 'https://iwataasks.nintendo.com/interviews/3ds/zelda-ocarina-of-time/0/0/',
        note: '青沼英二畅谈当年被宫本茂引入塞尔达团队及设计立体迷宫幕后细节的一手记录',
      },
    ],
  },
  {
    id: 'hironobu-sakaguchi',
    name: 'Hironobu Sakaguchi',
    chineseName: '坂口博信',
    lifespan: '1962–',
    nationality: '日本',
    region: 'japan',
    roles: ['游戏设计师', '导演', '制作人', '工作室创始人（Mistwalker）'],
    primaryAffiliations: '史克威尔（Square，1983–2003）/ Mistwalker（创始人，2004–至今）',
    theme: 'sixteen-bit',
    accentColor: '#6366f1',
    epithet: '《最终幻想》之父与日式戏剧化RPG的筑梦人',
    biography:
      '坂口博信1962年生于日本茨城县日立市，大学就读于横滨国立大学电气信息工学科。作为日式角色扮演游戏黄金时代最具代表性的旗手，他不仅亲手缔造了享誉全球的《最终幻想》（Final Fantasy）系列，更以惊人的识才与整合能力，在史克威尔内部汇聚起植松伸夫、天野喜孝、北濑佳范、伊藤裕之、野村哲也等星光熠熠的黄金一代创作者。从8位像素时代的背水一战，到PS1光盘时代的电影化飞跃，再到离开史克威尔后创立Mistwalker持续探索手工微缩模型RPG《Fantasian》，坂口博信将近四十年的职业生涯全部献给了“用互动故事打动人心”的艺术追求。',
    industryEntry:
      '1983年，尚在大学就读的坂口博信与田中弘道以兼职身份加入宫本雅史在横滨创立的电友社软件部门——即后来的史克威尔（Square），并最终休学全职投身开发。最初几年，公司推出的几款冒险与射击游戏市场反响平平。1987年，在个人事业濒临瓶颈、打算做完最后一款RPG便重返校园之际，坂口带领一支小团队全力打造出《最终幻想》（后来他澄清命名亦与想要简洁的“FF”缩写有关）。作品意外大卖，不仅救活了史克威尔，更开启了横跨数十年的幻想史诗。',
    creativePhilosophy:
      '坂口博信坚持“每一代《最终幻想》都必须拥有独立的世界观、全新的系统与从零开始的勇气”，绝不躺在既有人设和套路上吃老本。在创作核心上，他深信RPG的灵魂不是冰冷的数值堆砌，而是角色面对离别、牺牲、命运与希望时的真挚情感；同时，他格外看重“音乐、视觉艺术与剧情节奏”三位一体的歌剧式共鸣，常在项目早期就邀请配乐与美术深度介入情绪构建。',
    contributions:
      '作为初代至第五代《最终幻想》的导演与核心设计者，他确立了职业转职系统、水晶神话意象与剧场化演出传统；随后转任执行制作人，他构思并促成了《最终幻想VI》、与堀井雄二及鸟山明跨社联手的《时空之轮》，以及将JRPG推向全球主流视野的《最终幻想VII》和《最终幻想X》。此外，他在2001年大胆跨界执导全CG电影《最终幻想：灵魂深处》，尽管遭遇惨痛票房失利并促使其离开史克威尔，但其对写实数字表演的激进探索亦为行业留下了深刻教训与技术遗产。',
    roleClarification:
      '须清晰区分坂口博信的职务边界：（1）他并非史克威尔（Square）的资本创始人（公司由**宫本雅史**创立，坂口是早期核心游戏开发负责人及后来的副社长）；（2）他是《最终幻想》1至5代的**导演**，但在《最终幻想VI》《VII》《IX》《X》及《时空之轮》中，他主要担任**制作人/执行制作人及故事原案统筹**，具体执导与系统设计由**北濑佳范、伊藤裕之、松野泰己**等导演负责，美术由天野喜孝/野村哲也主导，配乐由植松伸夫创作；（3）2004年起他才是独立工作室**Mistwalker的创始人兼制作人**。',
    notableGameIds: ['final-fantasy-vii', 'final-fantasy-x'],
    companyIds: [],
    interviewsAndTalks: [
      {
        title: 'AIAS Hall of Fame Inductee (2000): Hironobu Sakaguchi',
        source: 'Academy of Interactive Arts & Sciences (D.I.C.E.)',
        url: 'https://www.interactive.org/special_awards/details.asp?idSpecialAwards=3',
        note: '互动艺术与科学学会名人堂对坂口博信历史地位的官方入选档案',
      },
      {
        title: 'GDC 2015 Lifetime Achievement Award: Hironobu Sakaguchi',
        source: 'Game Developers Choice Awards',
        url: 'https://gamechoiceawards.com/archive/lifetime/',
        note: 'GDC游戏开发者选择奖授予坂口博信终身成就奖的官方记录',
      },
      {
        title: 'Hironobu Sakaguchi on Final Fantasy\'s Origins & Fantasian',
        source: 'Bloomberg / Apple Arcade Feature Interviews',
        url: 'https://www.mistwalkercorp.com/',
        note: 'Mistwalker官方网站与坂口博信回顾创作初心与手工微缩场景RPG研发的访谈索引',
      },
    ],
  },
  {
    id: 'shinji-mikami',
    name: 'Shinji Mikami',
    chineseName: '三上真司',
    lifespan: '1965–',
    nationality: '日本',
    region: 'japan',
    roles: ['游戏导演', '制作人', '工作室创始人（Tango Gameworks / KAMUY）'],
    primaryAffiliations: '卡普空（Capcom，1990–2006）/ 白金工作室（PlatinumGames）/ Tango Gameworks（创始人，2010–2023，隶属ZeniMax/Bethesda）',
    theme: 'gothic-souls',
    accentColor: '#dc2626',
    epithet: '“生存恐怖”之父与现代第三人称射击镜头的革新者',
    biography:
      '三上真司1965年生于日本山口县岩国市，毕业于同志社大学商品学专业。他是电子游戏史上罕见能够在“极致压抑的恐怖美学”与“极致爽快的动作设计”两极之间游刃有余的硬派鬼才。1996年，他用《生化危机》定义了“生存恐怖（Survival Horror）”这一全新类型；2005年，他又以《生化危机4》彻底推翻了自己亲手建立的固定视角传统，用越肩镜头重塑了整个现代第三人称动作射击工业。除了个人执导的诸多传世经典，三上真司更是一位杰出的伯乐，亲手提拔了神谷英树、巧舟（《逆转裁判》）、约翰·约翰纳斯（《完美音浪》）等风格各异的新锐导演。',
    industryEntry:
      '1990年，原本并不算重度硬核玩家的商业系毕业生三上真司通过校园招聘进入卡普空，最初负责《高飞家族》《阿拉丁》（SFC）等迪士尼授权动作游戏策划，凭借严谨的动作手感迅速赢得高层信任。1993年，公司高管藤原得郎交给他一个大胆任务：以FC经典恐怖RPG《甜蜜之家》为精神原点，在次世代PlayStation上打造一款全新3D恐怖冒险游戏。尽管三上本人私下坦言其实非常怕看恐怖片，但他将这种真实恐惧精准转化为空间调度，于1996年推出了引爆全球的《生化危机》（Resident Evil）。',
    creativePhilosophy:
      '三上真司认为，恐怖的核心不在于廉价的突然惊吓（Jump Scare），而在于“资源匮乏下的理性焦虑与对未知空间的失控感”——少一发子弹、多一扇缓慢推开的门、一处看不见死角的镜头转折，都会在玩家大脑中自行放大恐惧。同时，他又具备极强的“自我革命”魄力：当一种玩法趋于舒适区时，他宁愿冒着背离老粉丝的风险彻底重做底层交互。晚年在Tango Gameworks期间，他愈发注重把导演座椅让给年轻人，致力于打造孵化多元原创作品的创作温室。',
    contributions:
      '三上真司至少两次改写了动作游戏的历史流向：第一次是1996年《生化危机》确立固定机位、有限格子背包、打字机色带存档与门扉读取氛围的生存恐怖范式；第二次是2005年《生化危机4》发明“激光瞄准+越肩第三人称视角”和动态难度平衡，直接启迪了《战争机器》《死亡空间》《最后生还者》等整整一代西方与日本3A大作。此外，他执导的《神之手》（2006）、《绝对征服》（Vanquish，2010）与《恶灵附身》（2014）均在动作与恐怖领域留下了鲜明印记。',
    roleClarification:
      '三上真司的职业履历横跨**一线游戏导演**、**监制型制作人**与**工作室创始人**三种不同角色，切不可混为一谈：他亲自**执导**的作品包括《生化危机》（1996）、《生化危机 重制版》（2002）、《生化危机4》（2005）、《神之手》、《绝对征服》与《恶灵附身》；而在《生化危机2》（导演神谷英树）、《恐龙危机2》、《鬼泣》（导演神谷英树）、《逆转裁判》（导演巧舟）、《幽灵线：东京》与《完美音浪》（导演约翰·约翰纳斯）中，他担任的是**制作人或执行制作人**，负责为年轻导演保驾护航而非包办创作。',
    notableGameIds: ['resident-evil'],
    companyIds: ['bethesda'],
    interviewsAndTalks: [
      {
        title: 'Shinji Mikami Archival Interviews on Resident Evil & Tango Gameworks',
        source: 'IGN / Archipel Documentary (YouTube)',
        url: 'https://www.youtube.com/c/ArchipelJapan',
        note: '日本深度创作者纪录片频道Archipel与IGN对三上真司创作心路与培养新人的专访记录',
      },
      {
        title: 'The Making of Resident Evil 4 — Polygon / Eurogamer Retrospectives',
        source: 'Eurogamer',
        url: 'https://www.eurogamer.net/resident-evil-4-retrospective',
        note: '追溯三上真司如何推翻多个早期版本、确立越肩TPS范式的权威行业深度回顾',
      },
    ],
  },
  {
    id: 'hideki-kamiya',
    name: 'Hideki Kamiya',
    chineseName: '神谷英树',
    lifespan: '1970–',
    nationality: '日本',
    region: 'japan',
    roles: ['游戏导演', '游戏设计师', '编剧（部分作品）', '联合创始人（白金工作室 / CLOVERS）'],
    primaryAffiliations: '卡普空（Capcom，1994–2006）/ 四叶草工作室 / 白金工作室（联合创始人，2006–2023）/ CLOVERS（2024–至今）',
    theme: 'arcade-neon',
    accentColor: '#e11d48',
    epithet: '高速华丽动作（Stylish Action）的开山导演',
    biography:
      '神谷英树1970年生于日本长野县松本市，自幼沉迷FC与街机动作游戏，性格直率锋利、极具街机黄金时代的热血浪漫气派。作为三上真司亲手发掘的得意门生，神谷英树是过去三十年里风格最炽烈、创意跨度最惊人的日本游戏导演之一：他执导处女作《生化危机2》便一鸣惊人，随后无心插柳创造了华丽动作类型鼻祖《鬼泣》，又以水墨童话《大神》证明自己同样能驾驭诗意温柔的视觉叙事，更在联合创立白金工作室后推出《猎天使魔女》，把3D冷兵器高速连击推向艺术极致。2023年底离开白金工作室后，他于2024年携原班核心创立新工作室CLOVERS并宣布重启《大神》续作，继续以导演身份活跃于一线。',
    industryEntry:
      '1994年从杏林大学毕业后，原本接连遭遇世嘉与南梦宫拒信的神谷英树成功入职卡普空，最初以普通企划（Planner）身份加入三上真司的《生化危机》（1996）开发组。虽然初代《生化危机》并非他主导，但他在团队中展现出的犀利创意与强烈表达欲深得三上赏识。1996年，三上真司大胆把万众瞩目的续作《生化危机2》导演重任托付给年仅26岁的神谷英树；经历推倒重来（即著名的“生化危机1.5”废案）后，1998年问世的《生化危机2》凭借表里双线叙事与震撼演出成为系列殿堂级经典。',
    creativePhilosophy:
      '神谷英树将自己的动作哲学概括为“酷、快、爽与严密的攻防韵律”。在他的作品里，躲避从来不是被动逃跑，而是转化为反击的高光舞台（例如《猎天使魔女》精准闪避触发的“魔女时间”）。他崇尚街机式的干脆利落与重复可玩性，鼓励玩家在追求华丽评分（从D到SSS）的过程中把操作打磨成视觉表演艺术；同时，他又极度珍视角色个性魅力与童真幽默，哪怕在紧张战斗中也不忘藏入出其不意的趣味彩蛋。',
    contributions:
      '2001年，原本作为《生化危机4》原型开发的项目因动作过于华丽超现实，被三上与神谷果断独立成全新IP——《鬼泣》（Devil May Cry）。它融合剑技、枪械浮空连击与华丽度评价系统，正式开创了现代3D“风格化动作游戏（Character Action / Hack-and-Slash）”流派。此后他陆续执导了创意十足的《红侠乔伊》（2003）、以日本浮世绘水墨笔触惊艳世界的《大神》（2006）、《猎天使魔女》（2009）与《神奇101》（2013），持续拓宽动作游戏的表现上限。',
    roleClarification:
      '神谷英树本质上是一位纯粹的**一线作者型游戏导演与核心战斗设计师**（同时也常亲自撰写世界观与角色台词，如《猎天使魔女》与《大神》），而非偏向商务运作的行政制作人。需要澄清两点常见误解：（1）他在初代《生化危机》中是策划成员而非导演，真正执导的是《生化危机2》；（2）他在白金工作室虽挂名联合创始人及后期副总裁，但日常核心仍是导演或系列创意总监（如《猎天使魔女2/3》中任总监，导演分别为桥本祐介与宫田祐辅），绝不能将白金工作室所有作品（如《尼尔：机械纪元》，导演为横尾太郎与田浦贵久）笼统归功于神谷一人。',
    notableGameIds: ['resident-evil'],
    companyIds: [],
    interviewsAndTalks: [
      {
        title: 'Hideki Kamiya: Archipel Documentary Profile (Toco Toco / Archipel)',
        source: 'Archipel (YouTube)',
        url: 'https://www.youtube.com/c/ArchipelJapan',
        note: '深入白金工作室与神谷英树生活现场的纪录片，探讨其街机情怀、动作美学与导演坚持',
      },
      {
        title: 'PlatinumGames Official Blog: Hideki Kamiya Director Columns',
        source: 'PlatinumGames Official Archive',
        url: 'https://www.platinumgames.com/official-blog/',
        note: '神谷英树亲笔撰写的《猎天使魔女》《神奇101》等作品设计理念与开发复盘专栏',
      },
    ],
  },

  // =========================================================================
  // WESTERN & GLOBAL (9)
  // =========================================================================
  {
    id: 'john-carmack',
    name: 'John Carmack',
    chineseName: '约翰·卡马克',
    lifespan: '1970–',
    nationality: '美国',
    region: 'western-global',
    roles: ['图形与引擎程序员', '首席技术官（CTO）', '联合创始人（id Software）'],
    primaryAffiliations: 'id Software（联合创始人/首席程序员，1991–2013）/ Oculus VR（CTO，2013–2022）/ Keen Technologies（创始人，2022–至今）',
    theme: 'hardware-blueprint',
    accentColor: '#0ea5e9',
    epithet: '实时3D图形引擎架构的传奇工程师',
    biography:
      '约翰·卡马克1970年生于美国堪萨斯州，少年时便展现出近乎传奇的计算机数学直觉与极端专注力。作为1990年代PC游戏技术革命当之无愧的“技术引擎”，他与约翰·罗梅罗等人联合创立id Software，几乎每隔两三年就以一项颠覆性图形算法重写整个电子游戏工业的硬件边界。从在普通PC上实现媲美主机的流畅卷轴，到用实时伪3D与真3D多边形引爆第一人称射击浪潮，再到毅然将id Tech经典引擎源码免费开源惠及全球后辈，卡马克证明了顶尖底层工程本身就是一种照亮时代的艺术创造。离开id Software后，他又先后投身VR技术（任Oculus CTO）与通用人工智能研究。',
    industryEntry:
      '从密苏里大学堪萨斯城分校辍学后，卡马克以自由程序员身份于1990年加入路易斯安那州的Softdisk软件公司，结识了约翰·罗梅罗、汤姆·霍尔与阿德里安·卡马克。同年，卡马克攻克了当时IBM PC几乎被认为不可能实现的平滑横版卷轴技术（Adaptive Tile Refresh），并用一夜时间在PC上复刻出《超级马力欧兄弟3》第一关演示。尽管任天堂婉拒了他们的PC移植提案，这支四人小团队借该技术推出《指挥官基恩》大获成功，遂于1991年正式创立id Software。',
    creativePhilosophy:
      '卡马克崇尚极致务实的“第一性原理工程学”与开放共享的黑客精神。在面对当时极其有限的CPU算力与内存带宽时，他总能通过精妙的数据结构、数学近似和底层汇编优化榨干每一滴性能。他坚定支持技术知识开源——通过将《德军总部3D》《毁灭战士》《雷神之锤》乃至id Tech 4引擎源代码以GPL协议公开，他不仅为全球数以万计的年轻程序员提供了最宝贵的3D教材，还确立了“游戏引擎与游戏内容解耦授权”的现代商业范式。',
    contributions:
      '卡马克在实时渲染史上留下了一连串教科书级里程碑：《德军总部3D》（1992）普及光线投射（Raycasting）伪3D；《毁灭战士》（1993）将二叉空间分割（BSP）引入消费级实时游戏并开放WAD模组结构；《雷神之锤》（1996）迈入真3D多边形光照时代并开创现代客户端-服务器低延迟网游架构（QuakeWorld）；《毁灭战士3》普及实时统一模板阴影（Carmack\'s Reverse）；同时他对外授权id Tech引擎，直接催生了《半衰期》《使命召唤》等众多商业帝国的底层基石。',
    roleClarification:
      '必须给出最高级别的职业边界澄清：约翰·卡马克是**纯正的底层图形/系统程序员与技术架构师（及联合创始人）**，**绝非叙事编剧、美术总监或关卡设计师**。他早年曾发表过“游戏里的故事就像成人片里的故事，可以有但不重要”的著名工程视角言论（后来他也承认优秀叙事在当代游戏中有重要价值）。在id Software黄金期，技术引擎归卡马克，而《毁灭战士》标志性的空间节奏、恐怖光影与关卡设计则出自**约翰·罗梅罗、桑迪·彼得森、阿德里安·卡马克**等人之手，切不可把《毁灭战士》的设计艺术全部归于卡马克一人。',
    notableGameIds: ['doom'],
    companyIds: [],
    interviewsAndTalks: [
      {
        title: 'QuakeCon Annual Keynotes by John Carmack (Archive)',
        source: 'QuakeCon / YouTube Archive',
        url: 'https://www.youtube.com/results?search_query=John+Carmack+QuakeCon+keynote',
        note: '卡马克历年在QuakeCon上长达数小时、毫无讲稿却逻辑严密的硬核技术演讲，堪称实时图形学活化石',
      },
      {
        title: 'Lex Fridman Podcast #309: John Carmack on Doom, Quake, VR & AI',
        source: 'Lex Fridman Podcast (2022)',
        url: 'https://lexfridman.com/john-carmack/',
        note: '长达五小时的深度长访谈，完整回顾id Software创业史、引擎工程哲学与和罗梅罗的合作分歧',
      },
      {
        title: 'id Software Open-Source Code Repositories (DOOM / Quake)',
        source: 'GitHub (id-Software)',
        url: 'https://github.com/id-Software/DOOM',
        note: '卡马克力主公开的《毁灭战士》原始C语言源码仓库，供全球开发者与研究者学习',
      },
    ],
  },
  {
    id: 'john-romero',
    name: 'John Romero',
    chineseName: '约翰·罗梅罗',
    lifespan: '1967–',
    nationality: '美国',
    region: 'western-global',
    roles: ['关卡设计师', '游戏设计师', '工具与玩法程序员', '联合创始人（id Software / Romero Games）'],
    primaryAffiliations: 'id Software（联合创始人，1991–1996）/ Ion Storm（联合创始人，1996–2001）/ Romero Games（联合创始人，2015–至今）',
    theme: 'arcade-neon',
    accentColor: '#f97316',
    epithet: 'FPS关卡节奏、死亡竞赛与摇滚设计精神的先驱',
    biography:
      '约翰·罗梅罗1967年生于美国科罗拉多斯普林斯，兼具程序员的利落手艺与摇滚乐手般的奔放激情。如果说卡马克为《毁灭战士》锻造了所向披靡的3D引擎心脏，那么罗梅罗就是赋予它狂野灵魂、迷宫节奏与多人搏杀魅力的设计鬼才。他在1990年代中期成为电子游戏史上第一位真正意义上的“摇滚巨星级设计师”，此后也在Ion Storm时期经历了《大刀》（Daikatana）因过度膨胀与灾难性广告酿成的行业级滑铁卢。走过巅峰与低谷后，他与妻子、知名设计师布伦达·罗梅罗（Brenda Romero）移居爱尔兰戈尔韦创立Romero Games，并于2019与2023年宝刀不老地推出《毁灭战士》官方精神续章《SIGIL》系列，持续以一线关卡设计师身份回馈社区。',
    industryEntry:
      '少年罗梅罗在Apple II电脑上自学BASIC与6502汇编，1984年便在计算机杂志《inCider》上发表了自己的首款游戏《Scout Search》。1980年代末他加入Softdisk开发每月订阅小游戏，并在那里遇到了技术天才约翰·卡马克。两人一个外放狂热、痴迷街机爽感与视觉节奏，一个沉静克制、专注数学算法，组成了1990年代最具化学反应的黄金搭档，于1991年共同创办id Software。',
    creativePhilosophy:
      '罗梅罗提出过广为流传的《毁灭战士》关卡设计法则：绝不使用单调重复的直角走廊，而要善用高低落差、强烈明暗光影对比、非对称空间与“透过窗户提前看见远方户外风景或隐藏物资”的视觉诱导，让玩家即使没有小地图箭头也能自然辨识方向并产生探索冲动。他同时强调工具效率——唯有打造出响应迅速、所见即所得的编辑器，设计师才能在无数次试玩迭代中打磨出完美手感。',
    contributions:
      '罗梅罗设计了《毁灭战士》最脍炙人口的第一章《深陷死境》（Knee-Deep in the Dead）几乎全部经典关卡，并亲自编写了核心关卡编辑器DoomEd；他将局域网多人自由混战命名为“死亡竞赛（Deathmatch）”，直接点燃了全球第一人称射击竞技与LAN Party文化。在《雷神之锤》早期他也奠定了中世纪哥特废墟基调。值得一提的是，即便Ion Storm达拉斯本部因《大刀》受挫，由其联合创办的Ion Storm奥斯汀分部（沃伦·斯佩克特领导）也孕育出了沉浸式模拟神作《杀出重围》（Deus Ex）。',
    roleClarification:
      '须明确区分约翰·罗梅罗与约翰·卡马克的分工：罗梅罗虽具备扎实的早期编程与编辑器开发功底（如DoomEd、游戏菜单与工具链），但他留名游戏史的核心身份是**关卡设计师、游戏设计师与创意联合创始人**，而非3D图形渲染引擎科学家。此外，他并非《毁灭战士》全部章节的唯一关卡作者（第二、三章与《毁灭战士2》大量关卡由桑迪·彼得森、美利坚·麦基等人共同完成），且他在1996年《雷神之锤》发售后便离开id Software，未参与《雷神之锤II/III》或现代重启版《毁灭战士》开发。',
    notableGameIds: ['doom'],
    companyIds: [],
    interviewsAndTalks: [
      {
        title: 'GDC 2016 Classic Game Postmortem: DOOM (John Romero)',
        source: 'GDC Vault',
        url: 'https://www.gdcvault.com/play/1023442/Classic-Game-Postmortem',
        note: '罗梅罗在GDC详尽复盘《毁灭战士》设计原则、DoomEd开发与死亡竞赛诞生的经典演讲',
      },
      {
        title: 'DOOM Guy: Life in First Person (Autobiography)',
        source: 'John Romero (Abrams Press, 2023)',
        url: 'https://romero.com/doomguy',
        note: '罗梅罗亲笔自传，坦诚回顾Apple II童年、id Software黄金岁月与Ion Storm的反思',
      },
    ],
  },
  {
    id: 'sid-meier',
    name: 'Sid Meier',
    chineseName: '席德·梅尔',
    lifespan: '1954–',
    nationality: '加拿大 / 美国',
    region: 'western-global',
    roles: ['游戏设计师', '程序员', '创意总监', '联合创始人（MicroProse / Firaxis Games）'],
    primaryAffiliations: 'MicroProse（联合创始人，1982–1996）/ Firaxis Games（联合创始人/创意发展总监，1996–至今）',
    theme: 'museum-classic',
    accentColor: '#eab308',
    epithet: '“再来一回合”魔力与现代4X策略之父',
    biography:
      '席德·梅尔1954年生于加拿大安大略省萨尼亚，成长于美国密歇根州。在长达四十余年的职业生涯中，他是最早将个人名字化作全球顶级品质担保的游戏设计师之一（“Sid Meier\'s”冠名传统始于1987年的《海盗！》）。从早期空战模拟、航海冒险、铁路经营，到1991年横空出世、凝聚人类六千年文明演进的《文明》（Civilization），席德·梅尔用简洁优雅的系统规则与令人欲罢不能的节奏把控，教会了无数玩家何为策略游戏的“心流”。时至今日，年逾古稀的他仍活跃在Firaxis Games一线，亲手编写原型代码并指导新一代设计师。',
    industryEntry:
      '从密歇根大学计算机科学系毕业后，席德·梅尔在马里兰州一家商业系统公司担任收银机与数据系统程序员，业余时间用Atari 800电脑编写游戏。1982年，他在拉斯维加斯一次商务差旅中与前空军飞行员比尔·斯蒂利（Bill Stealey）玩街机空战游戏《红男爵》，席德自信地宣称“我一周内就能在家庭电脑上写出比这更好的空战游戏”。斯蒂利当即拍板合作，两人于同年创立MicroProse，凭借《F-15攻击鹰》《潜艇模拟》与1987年极具自由度的《席德·梅尔的海盗！》迅速崛起。',
    creativePhilosophy:
      '席德·梅尔留下了游戏设计学最常被引用的公理——“游戏是一系列有趣选择的集合（A game is a series of interesting decisions）”。他极为反感“纸上谈兵的厚重设计文档”，主张“先做可玩原型，迅速找到乐趣所在（Find the Fun）”；主张“把乐趣留给玩家，而不是留给设计师或电脑AI”（宁可简化违背直觉的繁琐拟真，也要保证玩家操作有清晰反馈）；著名的“成倍或减半法则（Double it or cut it in half）”更是无数数值设计师的座右铭——调平衡时不要小修小补，大幅改动才能迅速看清系统反应。',
    contributions:
      '1990年《铁路大亨》奠定现代交通经济经营模拟范式；1991年与桌游老将布鲁斯·雪莱（Bruce Shelley）合著的《文明》将人类科技树、外交、城市建设、奇观竞速与战争探索浓缩进回合制棋盘，直接奠定了4X策略（探索、扩张、开发、征服）的黄金标准，并创造了令无数熬夜玩家会心一笑的“再来一回合（One More Turn）”文化现象。1996年他联合创立Firaxis Games，继续孵化出《半人马座阿尔法星》《文明》后续各代与重启版《幽浮》（XCOM）等策略常青树。',
    roleClarification:
      '席德·梅尔是古典意义上的**设计师兼核心程序员（Designer-Programmer）**，而非电影化叙事导演或行政型CEO。必须特别澄清一个广泛误解：尽管后续《文明》全系列封面均冠以“Sid Meier\'s Civilization”，但**并非每一代都是席德·梅尔亲自担任主设计师**——他亲自设计并编写核心代码的是初代《文明》（1991，与布鲁斯·雪莱合作），而《文明II》由布莱恩·雷诺兹主设计，《文明IV》由索伦·约翰逊主设计，《文明V》由乔恩·谢弗主设计，《文明VI/VII》则由埃德·比奇主设计；席德在后期主要承担工作室创意导师、原型评审与品牌把关角色。',
    notableGameIds: [],
    companyIds: [],
    interviewsAndTalks: [
      {
        title: 'GDC 2010 Keynote: The Psychology of Game Design (Everything You Know Is Wrong)',
        source: 'GDC Vault',
        url: 'https://www.gdcvault.com/play/1012259/The-Psychology-of-Game-Design',
        note: '席德·梅尔在GDC剖析玩家心理预期、概率错觉与“有趣的抉择”的殿堂级设计讲座',
      },
      {
        title: 'Sid Meier\'s Memoir!: A Life in Computer Games',
        source: 'W. W. Norton & Company (2020)',
        url: 'https://wwnorton.com/books/9781324005872',
        note: '席德·梅尔亲笔回忆录，系统梳理MicroProse、Firaxis创业史与四十年游戏设计心法',
      },
    ],
  },
  {
    id: 'todd-howard',
    name: 'Todd Howard',
    chineseName: '托德·霍华德',
    lifespan: '1970–',
    nationality: '美国',
    region: 'western-global',
    roles: ['游戏导演', '执行制作人（Bethesda Game Studios）'],
    primaryAffiliations: 'Bethesda Softworks / Bethesda Game Studios（1994–至今）',
    theme: 'fantasy-realm',
    accentColor: '#64748b',
    epithet: '“另一个人生”系统开放世界的总设计师与代言人',
    biography:
      '托德·霍华德1970年生于美国宾夕法尼亚州，少年时沉迷《创世纪》《巫术》等早期电脑RPG，梦想有朝一日能在电脑里构建出可自由呼吸的完整幻想世界。自1994年加入Bethesda以来，他在同一家工作室坚守逾三十年，从初出茅庐的制作人一路成长为Bethesda Game Studios（BGS）的灵魂导演与执行制作人。他先后掌舵了《上古卷轴III：晨风》《湮没》《天际》与《辐射3》《辐射4》《星空》，将原本晦涩硬核的西方桌面RPG转化为风靡全球、老少咸宜的现代第一人称沉浸式开放世界，成为西方RPG史上最具辨识度的公众面孔之一。',
    industryEntry:
      '托德·霍华德毕业于威廉与玛丽学院（主修金融与工程，他在采访中笑称选金融是因为毕业最轻松、方便尽快进游戏业）。大学期间他曾专程跑到马里兰州的Bethesda总部毛遂自荐却因尚未毕业被拒；1994年毕业后他再度叩门，终于如愿以制作人身份入职，首份工作是负责《终结者：未来冲击》的CD-ROM版本管理。1998年，他首次以项目负责人兼设计师身份主导外传《上古卷轴冒险：红卫》，随后临危受命出任《上古卷轴III：晨风》（2002）总监，凭一作挽救了濒临破产的Bethesda。',
    creativePhilosophy:
      '托德·霍华德的开放世界哲学围绕一句核心愿景展开：“在另一个世界里活出另一段人生（Live another life, in another world）”。他极度痴迷于标志性的“走出瞬间（Step-out Moment）”——无论从帝国下水道走出望见赛瑞迪尔阳光、推开101号避难所厚重齿轮大门直面废土，还是从海尔根洞窟仰望天际省雪山，游戏都在开篇瞬间把整片地平线交给玩家。他提倡“对玩家说‘可以’（Say Yes to the Player）”的沙盒自由度，以及每一件桌面杂物都带有独立物理与归属权的高度模拟世界，即便这种雄心常常伴随着标志性的技术Bug争议。',
    contributions:
      '在托德·霍华德主导下，Bethesda Game Studios成功实现了西方RPG的主流化跃迁：《晨风》构建了极富异域想象力的立体沙盒，《辐射3》（2008）将经典2D回合制后启示录名作无缝转化为第一人称3D开放世界并大获成功；2011年《上古卷轴V：天际》更以超过6,000万份的惊人销量与绵延十余年的Mod社区生命力，成为现代奇幻开放世界的文化图腾。',
    roleClarification:
      '关于托德·霍华德存在诸多媒体刻板印象，必须严格廓清其职权边界：（1）他是开发团队**Bethesda Game Studios（BGS）的游戏导演兼执行制作人**，**并非Bethesda Softworks的创始人**（公司由克里斯托弗·韦弗于1986年创立），也不是母公司ZeniMax或发行部门CEO；（2）他并非《上古卷轴》系列的原始发明者（前两代《竞技场》《匕首雨》由朱利安·勒费、维杰·拉克什曼与泰德·彼得森主导）；（3）他也不是独自包揽剧本与编程的个人作者——BGS庞大的世界观、任务线与Creation引擎由埃米尔·帕利亚鲁洛、迈克尔·柯克布莱德、布鲁斯·内史密斯、库尔特·库尔曼及数百名开发者共同完成，托德的核心职责是宏观创意掌舵、系统取舍与对外发布沟通。',
    notableGameIds: ['skyrim', 'fallout-3'],
    companyIds: ['bethesda'],
    interviewsAndTalks: [
      {
        title: 'D.I.C.E. 2012 Keynote: Why We Create, Why We Play (Todd Howard)',
        source: 'Academy of Interactive Arts & Sciences (D.I.C.E.)',
        url: 'https://www.interactive.org/special_awards/details.asp?idSpecialAwards=36',
        note: '托德·霍华德入选AIAS名人堂并在D.I.C.E.峰会分享《天际》开放世界“对玩家说Yes”哲学的演讲档案',
      },
      {
        title: 'Lex Fridman Podcast #342: Todd Howard on Skyrim, Fallout & Starfield',
        source: 'Lex Fridman Podcast (2022)',
        url: 'https://lexfridman.com/todd-howard/',
        note: '深入探讨BGS“走出瞬间”设计、Creation引擎取舍、Mod社区生态与游戏导演职责的长篇专访',
      },
    ],
  },
  {
    id: 'neil-druckmann',
    name: 'Neil Druckmann',
    chineseName: '尼尔·德拉克曼',
    lifespan: '1978–',
    nationality: '以色列 / 美国',
    region: 'western-global',
    roles: ['编剧', '创意总监', '导演', '工作室联席总裁（Naughty Dog）'],
    primaryAffiliations: '顽皮狗（Naughty Dog，2004–至今；2020年起任联席总裁/创意负责人）',
    theme: 'metropolis-noir',
    accentColor: '#14b8a6',
    epithet: '现代电影化叙事与道德灰度探索的领军编导',
    biography:
      '尼尔·德拉克曼1978年生于以色列特拉维夫，11岁随家人移居美国佛罗里达州。自幼通过漫画、文字冒险游戏与好莱坞电影学习英语，让他对“交互故事与角色心理”产生了浓厚执念。在顽皮狗的二十年里，他完成了从底层程序员实习生，到核心编剧、创意总监，再到工作室掌门人及HBO剧集主创的跨越。他执笔并执导的《最后生还者》系列以极其克制、直击人性裂痕的情感力量，将动作冒险游戏的叙事水准推入主流大众文化视野；同时，他在《最后生还者 第二部》中刻意挑战玩家情感舒适区的激进叙事结构，也引发了当代游戏批评史上最持久、最激烈的艺术伦理讨论。',
    industryEntry:
      '德拉克曼在佛罗里达州立大学获得计算机科学学士学位后，赴卡内基梅隆大学娱乐技术中心（ETC）攻读硕士。2004年，他在GDC游戏开发者大会上结识顽皮狗联合创始人杰森·鲁宾，获聘为编程实习生参与《杰克3》开发。由于在工作之余不断主动向创意总监艾米·亨尼格（Amy Hennig）请教并提交设计构想，他逐步转型为游戏设计师与联合编剧，在《神秘海域：德雷克船长的宝藏》（2007）与《神秘海域2》（2009）中成长为团队中坚。',
    creativePhilosophy:
      '德拉克曼推崇“简单故事、复杂人物（Simple Story, Complex Characters）”的剧作信条：比起宏大却空洞的拯救世界阴谋，他更愿将镜头聚焦于末世下两个普通人之间脆弱、自私又无比真实的爱与仇恨。在表现手法上，他主张将剧本台词与即时玩法融为一体——通过资源匮乏的肉搏窒息感、行进中的自然闲聊以及演员全身动作捕捉的细微停顿，让“操作本身”成为共情催化剂，甚至不惜利用叙事视角切换迫使玩家直面暴力的另一面。',
    contributions:
      '他作为编剧与创意总监打造的《最后生还者》（2013）横扫全球逾两百项年度大奖，确立了当代叙事型动作冒险的演出标杆；2016年《神秘海域4》为内森·德雷克画下成熟感人的句点；2020年《最后生还者 第二部》以极具野心的双主角镜面结构与顶尖视听工业水准引发全球现象级思辨；2023年，他与克雷格·麦辛联合主创的HBO真人剧集《最后生还者》口碑爆棚，成功打破了“游戏改编剧集难以兼顾原作灵魂与影视质感”的行业魔咒。',
    roleClarification:
      '必须精准廓清尼尔·德拉克曼在顽皮狗的团队协作边界，避免“一人独揽”或职务混淆：（1）他**并非顽皮狗创始人**（工作室由安迪·加文与杰森·鲁宾于1984年创立）；（2）他最初以**程序员**入行，后转型为**编剧与创意总监**，2020年起才升任**联席总裁/高管**；（3）在《神秘海域1–3》中，总创意总监与主笔编剧是**艾米·亨尼格**，德拉克曼任设计师及联合编剧；（4）在《最后生还者》（2013）与《神秘海域4》中，德拉克曼担任**创意总监兼编剧**，而主导核心玩法、战斗手感与关卡节奏的**游戏导演（Game Director）是布鲁斯·斯特雷利（Bruce Straley）**；（5）在《最后生还者 第二部》中，剧本由德拉克曼与**哈莉·格罗斯（Halley Gross）**合著，玩法则由安东尼·纽曼与库尔特·马格瑙联合执导。',
    notableGameIds: ['uncharted-2', 'the-last-of-us'],
    companyIds: ['naughty-dog', 'sony-interactive-entertainment'],
    interviewsAndTalks: [
      {
        title: 'IGDA Toronto 2013 Keynote: Writing & Directing The Last of Us',
        source: 'IGDA Toronto (YouTube Archive)',
        url: 'https://www.youtube.com/results?search_query=Neil+Druckmann+IGDA+Toronto+2013+The+Last+of+Us',
        note: '德拉克曼系统分享《最后生还者》剧本构思演变、早期废案与角色弧线打磨的公开讲座',
      },
      {
        title: 'Grounded: Making The Last of Us (Official Documentary)',
        source: 'Naughty Dog / PlayStation',
        url: 'https://www.naughtydog.com/',
        note: '顽皮狗官方幕后纪录片，真实呈现德拉克曼与布鲁斯·斯特雷利及全团队的协同创作过程',
      },
    ],
  },
  {
    id: 'sam-houser',
    name: 'Sam Houser',
    chineseName: '山姆·豪瑟',
    lifespan: '1971–',
    nationality: '英国',
    region: 'western-global',
    roles: ['联合创始人', '总裁（Rockstar Games）', '执行制作人'],
    primaryAffiliations: 'BMG Interactive（1994–1998）/ Rockstar Games（联合创始人、总裁、执行制作人，1998–至今）',
    theme: 'vice-sunset',
    accentColor: '#f59e0b',
    epithet: 'Rockstar Games品牌灵魂与3A开放世界帝国的掌舵者',
    biography:
      '山姆·豪瑟1971年生于英国伦敦，父亲沃尔特·豪瑟是律师兼爵士俱乐部老板，母亲杰拉尔丁·莫法特是英国电影演员。成长在伦敦摇滚音乐、独立电影与夜店文化交织的环境中，山姆从小便对流行文化的锋芒、街头美学与视听调性拥有极度敏锐的直觉。1998年，他与弟弟丹·豪瑟及特里·多诺万、杰米·金、加里·福尔曼共同在纽约创立Rockstar Games，并出任总裁至今。超过四分之一个世纪里，低调到极少公开露面的山姆·豪瑟以严苛的品控标准、独到的音乐与电影审美以及强硬的商业统筹能力，把Rockstar打造成全球最具文化震慑力的互动娱乐品牌。',
    industryEntry:
      '1990年，年仅19岁的山姆进入唱片巨头贝塔斯曼音乐集团（BMG）从邮件室和音乐录影带制作部门起步，逐渐晋升为互动娱乐部门BMG Interactive副总裁。1997年，BMG Interactive发行了苏格兰工作室DMA Design研发的俯视角犯罪沙盒《侠盗猎车手》（Grand Theft Auto），引发争议与畅销双狂潮。1998年Take-Two Interactive收购BMG Interactive后，山姆力主将新厂牌命名为“Rockstar Games”——立志把电子游戏打造得像摇滚乐与好莱坞经典犯罪片一样酷炫、叛逆且无视陈规。',
    creativePhilosophy:
      '山姆·豪瑟奉行“慢工出细活、品质高于财报周期”的极致主义，深信游戏不应被当作流水线快消品，而应像顶级电影与经典摇滚专辑一样成为定义时代的文化事件。他高度重视城市氛围、原声电台选曲、镜头质感与世界生态的真实触感，敢于在母公司Take-Two的资本压力下争取长达五至八年的超长研发周期与全球多工作室协同资源（但这种高压完美主义也曾在《荒野大镖客：救赎2》等项目期间引发关于加班文化的行业批评与后续改革）。',
    contributions:
      '作为Rockstar Games的总裁与执行制作人，山姆·豪瑟主导了公司最核心的战略布局：2001年全力押注并促成DMA Design（后改名Rockstar North）推出划时代的3D沙盒《GTA III》，彻底改写开放世界规则；此后统筹纽约总部与苏格兰、圣迭戈、伦敦、印度等全球工作室网络，陆续交付《罪恶都市》《圣安地列斯》《恶霸鲁尼》《GTA IV》《荒野大镖客：救赎》《GTA V》与《荒野大镖客：救赎2》等一系列商业与艺术双丰收的现代奇迹，同时推动了跨工作室统一引擎RAGE的长期投资。',
    roleClarification:
      '在游戏史研究中，必须清晰拆解豪瑟兄弟与Rockstar核心团队的真实分工，绝不可将二人混为一谈：山姆·豪瑟是**联合创始人、公司总裁与执行制作人（Executive Producer）**——他的核心职责是公司战略、品牌美学把控、跨工作室制片统筹、音乐与外部版权合作以及对母公司Take-Two争取创作自主权；他**并非一线编剧**（主要剧本与对话架构由弟弟**丹·豪瑟**、鲁珀特·汉弗莱斯与迈克尔·昂斯沃思领衔），也**并非程序工程师或单一工作室技术导演**（例如《GTA III》至《GTA V》期间Rockstar North的一线制作与开发统筹由前社长**莱斯利·本齐斯**与艺术总监**亚伦·加伯特**等核心领导共同推进）。',
    notableGameIds: [
      'gta-iii',
      'gta-vice-city',
      'gta-san-andreas',
      'bully',
      'gta-iv',
      'red-dead-redemption',
      'la-noire',
      'gta-v',
      'red-dead-redemption-2',
      'max-payne',
    ],
    companyIds: ['rockstar-games'],
    interviewsAndTalks: [
      {
        title: 'Jacked: The Outlaw Story of Grand Theft Auto',
        source: 'David Kushner (Wiley, 2012)',
        url: 'https://www.wiley.com/en-us/Jacked%3A+The+Outlaw+Story+of+Grand+Theft+Auto-p-9780470936375',
        note: '详实记录山姆与丹·豪瑟兄弟如何从BMG走向Rockstar并推动《GTA》席卷全球的纪实调查著作',
      },
      {
        title: 'Sam Houser Interview on GTA IV & Interactive Cinema',
        source: 'The Guardian / GameSpot Archival Interviews (2008)',
        url: 'https://www.theguardian.com/technology/gamesblog',
        note: '极为罕见的山姆·豪瑟公开访谈资料，阐述他对城市生态、电影影响与Rockstar品控哲学的思考',
      },
    ],
  },
  {
    id: 'dan-houser',
    name: 'Dan Houser',
    chineseName: '丹·豪瑟',
    lifespan: '1973–',
    nationality: '英国',
    region: 'western-global',
    roles: ['联合创始人', '创意副总裁（前 Rockstar Games）', '首席编剧', '制作人'],
    primaryAffiliations: 'Rockstar Games（联合创始人/创意副总裁/首席编剧，1998–2020）/ Absurd Ventures（创始人，2023–至今）',
    theme: 'western-frontier',
    accentColor: '#b45309',
    epithet: '以冷峻英式讽刺解剖美国梦的叙事大师',
    biography:
      '丹·豪瑟1973年生于英国伦敦，毕业于牛津大学地理系，是山姆·豪瑟的弟弟。作为Rockstar Games长达二十余年的首席编剧与创意副总裁，丹·豪瑟用独特的“局外英国人视角”，为全球玩家写出了一部横跨百年美国社会变迁的宏大交互文学编年史：从1980年代纸醉金迷的罪恶都市、1990年代街头帮派汹涌的圣安地列斯、金融危机前夜的自由城移民幻灭，到1899年美国西部文明碾碎亡命徒浪漫的《荒野大镖客：救赎2》。2020年3月，他在完成职业生涯巅峰作《荒野大镖客：救赎2》后告别Rockstar，随后创立跨媒体创意公司Absurd Ventures，继续探索游戏、音频剧与漫画等多元叙事。',
    industryEntry:
      '1995年从牛津毕业后，丹·豪瑟追随兄长山姆进入BMG Interactive，最初从测试光盘与撰写游戏配套文案做起，很快展现出惊人的幽默感、讽刺笔锋与世界观搭建能力。1998年参与联合创立Rockstar Games后，他于1999年担任《GTA：伦敦1969》制作人与编剧，并从2001年《GTA III》起正式确立了自己在Rockstar所有旗舰作品中的核心叙事掌舵地位。',
    creativePhilosophy:
      '丹·豪瑟的剧作兼具维多利亚时代通俗小说的宏大人物群像与当代黑色电影的辛辣讽刺。在《GTA》系列中，他通过车载广播电台、虚构广告、街头路人碎语与神经质配角，对消费主义、媒体操纵、科技寡头与“美国梦”泡沫进行毫不留情的荒诞解构；而在《荒野大镖客》系列中，他收起夸张戏谑，转而用极其深沉的悲剧笔触刻画约翰·马斯顿与亚瑟·摩根在历史洪流中的挣扎与救赎，赋予开放世界角色堪比经典文学的灵魂厚度。',
    contributions:
      '二十年间，丹·豪瑟作为首席编剧兼制作人主导撰写了《GTA：罪恶都市》《圣安地列斯》《恶霸鲁尼》《GTA IV》《荒野大镖客：救赎》《马克思·佩恩3》《GTA V》与《荒野大镖客：救赎2》的庞大剧本架构（《荒野大镖客2》主线与支线总剧本体量高达数千页、配音对白逾50万行）。他证明了“极高自由度的沙盒犯罪游戏”同样可以承载极其严肃、复杂且令人心碎的人文主题。',
    roleClarification:
      '需精确区分丹·豪瑟的职责边界：他在Rockstar的核心职务是**联合创始人、创意副总裁（VP of Creative）、首席编剧与制作人**。他**并非Rockstar总裁**（由兄长山姆·豪瑟出任），也**不是引擎程序员或3D美术技术主管**；同时，即便在庞大的叙事工程中，丹·豪瑟也并非独自敲下每一行台词的孤胆写手——他长期与首席编剧搭档**鲁珀特·汉弗莱斯（Rupert Humphries）**、**迈克尔·昂斯沃思（Michael Unsworth）**以及负责电台讽刺文化的**拉兹洛·琼斯（Lazlow Jones）**并肩写作。此外，他已于**2020年3月正式离职**，因此**不参与**《GTA VI》的后期开发，目前全权主导自己创办的**Absurd Ventures**。',
    notableGameIds: [
      'gta-iii',
      'gta-vice-city',
      'gta-san-andreas',
      'bully',
      'gta-iv',
      'red-dead-redemption',
      'gta-v',
      'red-dead-redemption-2',
      'max-payne',
    ],
    companyIds: ['rockstar-games'],
    interviewsAndTalks: [
      {
        title: 'How the West Was Digitized: The Making of Rockstar Games\' Red Dead Redemption 2',
        source: 'Vulture (Harold Goldberg, 2018)',
        url: 'https://www.vulture.com/2018/10/the-making-of-rockstar-games-red-dead-redemption-2.html',
        note: '极具影响力的丹·豪瑟深度专访，揭秘《荒野大镖客2》数千页剧本创作过程、人物塑造及工作室加班争议',
      },
      {
        title: 'Dan Houser Interview on GTA V & Writing Satire',
        source: 'The Guardian (Keith Stuart, 2013)',
        url: 'https://www.theguardian.com/technology/2013/sep/07/grand-theft-auto-dan-houser',
        note: '丹·豪瑟剖析《GTA V》三主角叙事结构与以英式幽默审视当代美国文化的经典访谈',
      },
      {
        title: 'Absurd Ventures Official Portal',
        source: 'Absurd Ventures',
        url: 'https://www.absurdventures.com/',
        note: '丹·豪瑟离开Rockstar后创立的跨媒体工作室官方平台，展示其2023年后的全新叙事宇宙',
      },
    ],
  },
  {
    id: 'andrzej-sapkowski',
    name: 'Andrzej Sapkowski',
    chineseName: '安杰伊·萨普科夫斯基',
    lifespan: '1948–',
    nationality: '波兰',
    region: 'western-global',
    roles: ['原著作家（波兰奇幻小说家）'],
    primaryAffiliations: '波兰独立小说家（《猎魔人 / The Witcher》原著文学创作者；非游戏公司雇员）',
    theme: 'fantasy-realm',
    accentColor: '#94a3b8',
    epithet: '《猎魔人》斯拉夫暗黑奇幻宇宙的文学缔造者',
    biography:
      '安杰伊·萨普科夫斯基1948年生于波兰罗兹，毕业于罗兹大学经济系，早年长期在国营外贸公司担任高级销售代表，直到年近四十才因一次杂志征文彻底改写命运。他笔下的《猎魔人》（波兰语：Wiedźmin，英文：The Witcher）系列小说将斯拉夫民间传说、东欧历史沧桑与经典童话的残酷解构熔于一炉，塑造了冷峻却心怀仁义的变异怪物猎人“利维亚的杰洛特”。尽管他本人从未参与过任何一款电子游戏的实际制作，但他所创造的道德灰度世界与生动角色群像，通过波兰开发商CD Projekt RED的杰出改编（尤其是《巫师3：狂猎》）跨越国界，成为21世纪最具影响力的全球奇幻文化IP之一。',
    industryEntry:
      '萨普科夫斯基进入的是文学界而非游戏业：1986年，为参加波兰科幻奇幻杂志《Fantastyka》的短篇征文大赛，38岁的他写出了短篇小说《猎魔人》（Wiedźmin），颠覆“骑士屠龙救公主”的传统套路，将斩妖除魔写成一个充满偏见、佣金交易与人性丑恶的底层职业。作品获三等奖后在波兰读者中引爆狂热，随后他陆续出版短篇集《最后的愿望》《命运之剑》以及五卷本《猎魔人》正传长篇小说（1994–1999），并在2013年推出前传《风暴季节》、2024年推出聚焦青年杰洛特的新长篇《渡鸦十字路口》（Rozdroże kruków）。',
    creativePhilosophy:
      '萨普科夫斯基的文学灵魂在于“拒绝廉价的善恶二分”。在他的奇幻世界里，真正可怕的往往不是沼泽里的食尸鬼，而是披着道德外衣的种族清洗、宫廷权谋与集体愚昧；他借杰洛特之口说出名言“邪恶就是邪恶，不论大小，若要在两害之间择其轻，我宁愿不选”——而现实却总是残酷地逼迫主人公被迫作出选择。这种极具东欧历史质感、充满辛辣对话与命运讽刺的文学基调，正是后来游戏改编得以脱颖而出的核心精神养分。',
    contributions:
      '萨普科夫斯基对电子游戏史的贡献，本质上是**“顶级原著文学世界观对互动媒介的跨界赋能”**：他完整构建了北方诸国与尼弗迦德帝国的地缘政治、猎魔人青草试炼设定，以及杰洛特、叶奈法、希里、丹德里恩等极具文学厚度的核心人物，使CD Projekt RED得以站在成熟奇幻经典肩膀上创作出《巫师》三部曲游戏；而游戏在全球狂销数千万份后，又反向推动他的原著小说登上《纽约时报》畅销榜并促成Netflix改编剧集，形成了当代最具代表性的“文学—游戏双向反哺”文化现象。',
    roleClarification:
      '【极其关键的史实界定】安杰伊·萨普科夫斯基**纯粹是波兰奇幻原著小说家，绝对不是游戏开发者、游戏编剧或CD Projekt RED员工！** 他曾多次公开表示自己从不玩电子游戏，也未参与《巫师》系列游戏的剧本编写或玩法设计——CDPR的三部游戏属于获得版权授权后、在原著结局之后独立创作的“非官方文学续作”。\n\n关于广为人知的版权纠纷亦须准确还原：2002年前后，彼时对游戏商业前景持怀疑态度的萨普科夫斯基在向CD Projekt出售游戏改编权时，拒绝了利润分成提议，选择了一次性买断费（据公开报道约35,000波兰兹罗提）。随着《巫师3》在全球斩获巨额商业成功，2018年10月萨普科夫斯基律师团队援引波兰《著作权法》第44条（报酬与收益显失公平条款），向CD Projekt提出约6,000万兹罗提的追加版税诉求。最终在2019年12月，双方未闹上法庭便达成友好和解并签署全新版权协议，既保障了原著作者的合理权益，也巩固了CDPR继续开发《巫师》新作的合法授权。',
    notableGameIds: ['the-witcher-3'],
    companyIds: [],
    interviewsAndTalks: [
      {
        title: 'Eurogamer Exclusive: Meeting Andrzej Sapkowski, The Writer Who Created The Witcher',
        source: 'Eurogamer (Robert Purchese, 2017)',
        url: 'https://www.eurogamer.net/meeting-andrzej-sapkowski-the-writer-who-created-the-witcher',
        note: '极具史料价值的当面专访，萨普科夫斯基直率回应自己对游戏媒介的态度与早年一次性买断版权的决定',
      },
      {
        title: 'CD PROJEKT S.A. Official Announcement: New Agreement with Andrzej Sapkowski (Dec 2019)',
        source: 'CD PROJEKT Official Press Release',
        url: 'https://www.cdprojekt.com/en/media/news/cd-projekt-s-a-solidifies-relationship-with-witcher-books-author-andrzej-sapkowski/',
        note: 'CD Projekt官方公告，正式确认2019年12月与原著作家达成版权和解与全新合作协议',
      },
    ],
  },
  {
    id: 'jenova-chen',
    name: 'Jenova Chen',
    chineseName: '陈星汉',
    lifespan: '1981–',
    nationality: '中国 / 美国',
    region: 'western-global',
    roles: ['游戏设计师', '创意总监', '联合创始人（thatgamecompany）'],
    primaryAffiliations: 'thatgamecompany（联合创始人、创意总监兼CEO，2006–至今）',
    theme: 'indie-poetic',
    accentColor: '#fb7185',
    epithet: '心流理论实践者与诗意情感交互的拓荒者',
    biography:
      '陈星汉1981年生于中国上海，是一位横跨东西方美学语境、在世界游戏艺术史上留下鲜明印记的华人设计师与创意总监。面对充斥着枪火、胜负与数值刺激的主流商业市场，他始终怀抱一个清澈而执着的艺术理想：让电子游戏像电影、诗歌和交响乐一样，能够触碰人类内心最柔软、最崇高的情感维度——敬畏、孤独、善意、悲伤与宽恕。从研究生论文作品《浮游世界》，到与索尼合作的三部曲《花》与传世名作《风之旅人》（Journey），再到近年面向全球亿万移动玩家的温暖社交世界《光·遇》，陈星汉一次次证明“非暴力、去台词的纯粹情感交互”同样能赢得世界最高艺术荣誉与广泛共鸣。',
    industryEntry:
      '陈星汉本科就读于上海交通大学计算机系（辅修数字艺术），2003年赴美国南加州大学电影艺术学院（USC）交互媒体专业攻读艺术硕士（MFA）。在校期间，他与同学合作开发了学生作品《云》（Cloud，2005），以男孩在梦中操控白云飞翔的治愈体验引爆网络下载；2006年，他完成了以心理学家米哈里·契克森米哈赖“心流理论（Flow）”为指导的硕士毕业作品《浮游世界》（flOw）。两部作品的惊人反响引起索尼圣莫尼卡工作室高度关注，促使他与同学凯莉·圣地亚哥（Kellee Santiago）于2006年联合创立thatgamecompany，并签下三款PlayStation独占实验作品的发行合约。',
    creativePhilosophy:
      '陈星汉的创作根植于两大支柱：第一是“心流（Flow）与动态情绪曲线”——他将《浮游世界》的动态难度适应延伸至情感节奏设计，在《风之旅人》中严格按照古典神话学家约瑟夫·坎贝尔的“英雄之旅”三幕剧，精密调控色彩、光影、坡度与音乐，引导玩家经历惊叹、结伴、坠落绝望与破茧重生的完整心灵洗礼；第二是“设计向善的社交机制”——通过刻意剥离文字聊天、语音、ID显示与资源争夺，消除网络社交中常见的功利与恶意，让陌生人之间只能通过微光、吟唱与彼此充能来传递最纯粹的善意。',
    contributions:
      '2009年《花》（Flower）让玩家化身微风拂过草原与都市，被史密森尼美国艺术博物馆纳入永久收藏；2012年《风之旅人》（Journey）横扫GDC、D.I.C.E.与BAFTA三项年度最佳游戏大奖，其由奥斯汀·温特里谱写的动态交响配乐成为史上首张获格莱美提名的电子游戏原声专辑，极大推动了“独立艺术游戏”进入全球主流博物馆与艺术评论视野；2019年推出的《光·遇》（Sky: Children of the Light）则将这一套温暖互助的美学哲学拓展至跨平台长线多人社交领域。',
    roleClarification:
      '陈星汉的核心角色是**游戏设计师、创意总监及thatgamecompany联合创始人（兼CEO）**。在肯定他作为核心愿景提出者与情绪弧线总设计师的同时，也须避免将其简化为“孤身一人包办全作的艺术家”：工作室早期制片与商务拓荒由联合创始人**凯莉·圣地亚哥**扛起；《花》与《风之旅人》令人屏息的视觉与沙丘美学由艺术总监**马特·纳瓦（Matt Nava）**塑造；无缝匿名联机系统归功于首席工程师**约翰·爱德华兹（John Edwards）**；动人心魄的交互配乐则由作曲家**奥斯汀·温特里（Austin Wintory）**倾情谱写。',
    notableGameIds: ['journey'],
    companyIds: [],
    interviewsAndTalks: [
      {
        title: 'GDC 2013 Talk: Designing Journey (Jenova Chen)',
        source: 'GDC Vault',
        url: 'https://www.gdcvault.com/play/1017700/Designing',
        note: '陈星汉亲自复盘《风之旅人》三年研发起伏、情绪三幕曲线与“去文字化陌生人社交”实验的经典演讲',
      },
      {
        title: 'Flow in Games — MFA Thesis by Jenova Chen (USC, 2006)',
        source: 'Jenova Chen Official Archive',
        url: 'https://www.jenovachen.com/flowingames/thesis.htm',
        note: '陈星汉著名的南加州大学硕士论文原文，系统论述心流理论与动态难度调节在游戏设计中的应用',
      },
      {
        title: 'The Art of Video Games: Flower & Journey',
        source: 'Smithsonian American Art Museum',
        url: 'https://americanart.si.edu/artwork/flower-86874',
        note: '史密森尼美国艺术博物馆永久馆藏thatgamecompany作品的策展档案',
      },
    ],
  },
];
