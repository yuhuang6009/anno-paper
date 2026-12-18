/*
 * Everything personal lives here. Edit freely; the page redraws itself from this file.
 * The paper edition is a 1-bit second homepage for warm-even-in-winter.
 * Design based on xinrui-z.github.io by Xinrui Zhou (MIT) — see LICENSE.
 */
window.SITE = {
  name: 'Huang Yu',
  github: 'yuhuang6009',
  updated: 'Dec 2026', // shown on the Now box and in the footer

  // The "← back" link beside the wordmark leads to the warm (video) site.
  // The wordmark itself always goes to the paper home (#/).
  homeHref: 'https://yuhuang6009.github.io/warm-even-in-winter/',
  homeTitle: 'Back to Warm Even in Winter',

  // Footer and contact. Leave a value empty to hide it.
  links: {
    email: 'morcomangela4@gmail.com',
    linkedin: '',
    x: 'https://x.com/anno4bri',
  },

  // This edition has no Visitors page; leave the endpoint empty so nothing is sent anywhere.
  visitors: { endpoint: '' },

  // The sky shows the weather in Changsha right now, from Open-Meteo (free, no key).
  // Preview any sky with ?weather=rain (or drizzle, heavy-rain, snow, heavy-snow, storm, fog, cloudy, overcast, clear-night).
  weather: { place: 'Changsha', lat: 28.23, lon: 112.94 },

  // The Now box: [label, text]. Refresh it every month or two.
  now: [
    ['Studying', 'AI in Changsha — RAG, algorithms and a little FastAPI'],
    ['Building', 'This site: a warm homepage, a console, and a paper edition'],
    ['Watching', 'Anime, mostly — half of this site’s look comes from it'],
    ['Thinking', 'What to learn next, and what to build with it'],
  ],

  // Festivals and solar terms. On one of these days the Now box gets a "Today" line,
  // and the little cat on the timeline carries `hold`. Preview any day with ?day=2026-12-22.
  // - `sun`: a solar term, by the sun's longitude in degrees (270 = winter solstice), worked out each year.
  // - `on`: dates, as 'YYYY-MM-DD', or 'MM-DD' for every year. Lunar festivals move each year.
  occasions: {
    timeZone: 'Asia/Shanghai',
    list: [
      { name: 'Winter Solstice', sun: 270, hold: 'dumpling', text: 'the longest night of the year, and dumplings for dinner' },
      { name: 'Laba Festival', on: ['2027-01-15'], hold: 'congee', text: 'a pot of Laba congee, and the countdown to the New Year begins' },
      { name: 'Lunar New Year', on: ['2027-02-06'], hold: 'lantern', text: 'home, family, and far too much food' },
      { name: 'Lantern Festival', on: ['2027-02-20'], hold: 'tangyuan', text: 'the first full moon of the year, and a bowl of tangyuan' },
      { name: 'Dragon Boat Festival', on: ['2027-06-09'], hold: 'zongzi', text: 'zongzi, sticky rice wrapped in bamboo leaves' },
      { name: 'Mid-Autumn Festival', on: ['2027-09-15'], hold: 'mooncake', text: 'mooncakes, and the fullest moon of the year' },
    ],
  },

  // The Watching page (hash route #/reading): anime that stayed with me. `original` is the Japanese title.
  reading: [
    { title: 'Summer Time Rendering', original: 'サマータイムレンダ', author: 'Yasuki Tanaka', note: 'A small island, a summer that loops, and a story about saving the people you love. The console background comes from here.' },
    { title: 'Frieren: Beyond Journey’s End', original: '葬送のフリーレン', author: 'Kanehito Yamada · Madhouse', note: 'Time, memory, and the small things that outlast a long journey.' },
    { title: 'Seitokai Yakuindomo', original: '生徒会役員共', author: 'Tozen Ujiie · GoHands', note: 'A student council that runs on wordplay — loud, silly, and quicker than you can catch.' },
    { title: 'Bocchi the Rock!', original: 'ぼっち・ざ・ろっく！', author: 'Aki Hamaji · CloverWorks', note: 'A shy girl, a guitar, and a band that slowly turns into a place to belong.' },
  ],

  // The Music page (hash route #/music): three boxes of songs I keep coming back to, plus one on repeat.
  music: {
    groups: [
      { title: 'Anime songs', items: ['Hoshi ga Oyogu', 'Yuusha', 'Kaikai Kitan', 'Unravel'] },
      { title: 'J-pop & rock', items: ['Seiza ni Naretara', 'Yoru ni Kakeru', 'KICK BACK', 'Idol'] },
      { title: 'English & others', items: ['Counting Stars', 'Viva La Vida', 'Take Me Home, Country Roads', 'The Nights'] },
    ],
    favorite: { label: 'On repeat', value: 'Hoshi ga Oyogu — macaroni enpitsu' },
  },

  // The portrait card at the top of the front page. 64 × 64, "#" = ink, "." = paper.
  // A 1-bit line portrait made from the anime avatar used across the warm site.
  avatar: {
    title: 'AI learner',
    alt: '1-bit line portrait of an anime-style face with long hair',
    rows: [
      "################################################################",
      "########################.............###########################",
      "####################.....................#######################",
      "#################...........................####################",
      "###############...............................##################",
      "#############...............#...................################",
      "############................#....................###############",
      "##########.................#......#................#############",
      "#########........#.........#......#.........#.......############",
      "########........#.........##......#.........#........###########",
      "#######.........#.........##......#.........#.........##########",
      "######.........#..........#.......#........##..........#########",
      "#####..........#.........##.......#........##...........########",
      "####...........#.........##.......#........##............#######",
      "####..........#..........##.......#........##............#######",
      "###...........#.........##........#........##.............######",
      "##............#.........##.................##..............#####",
      "##............#.........##..#..............##..............#####",
      "#............##......#.#.#..#..............##...............####",
      "#............##........#.#..#......#..#....##...............####",
      "...#.........##.....#.#..#.#.......#......#..#...............###",
      ".............#......#.#....#.......#......#..#...............###",
      "..#.........##.....####..#.#.......#......#..#................##",
      "..#.........##..#..###...#.#.......##...#.#.....#.............##",
      "..#.........##..#.###......#.......##...#.#.....#.............##",
      ".##..#......##.#..##.......#........#...#.#.###.#......#......##",
      ".##..#......#..#.##.......##........#..###....###......#.......#",
      ".##..#.....##.#..##.......##.#......#..###....##.#.....#.......#",
      ".##..#.....###..#........###.#.......#.#.#.....#.#.....#.......#",
      ".##..#.....###..#.........##.#.......#.........#.#.....#.......#",
      ".#..##.....##..#.........##..#.......##................#.......#",
      ".#..##.....##.#...........#.#.....#..###........#.#....#.......#",
      ".#..###....##.#...........#.#.....#..#.#...............#.......#",
      ".#..####...###............#..#.......#..#..............#.......#",
      "##..####..########........#..#.#....#...........#.#....#.......#",
      "###........#############..#..#..#...#....##############........#",
      "..............############.#..#.....##.########.#######........#",
      ".........................#..#..#.##..###..##.##########........#",
      "..................................####....#..##..#######.......#",
      ".............#............................#.......#..###......##",
      ".####........#............................##.....#...####.....##",
      "..###........##..............................####....#........##",
      "....##.......##..#................................###.........##",
      "....#..#......#..#...........................................###",
      "......##......##.#....................................#......###",
      "#.....##..#...##.#...................................#.......###",
      "#....##..##..#..##...................................#......####",
      "#.......#...###.....................................##......####",
      "##.........####....................................##......#####",
      "###........####.................................#.###......#####",
      "###.......#.####.............###..........................######",
      "####....####.###...............#...............#.#.......#######",
      "#####...#..#.####............................##.###.....########",
      "#####......##.####..............................###.....########",
      "######......#..####...........................#####....#########",
      "#######......#...####........................####.....##########",
      "########.......#######.....................#####.....###########",
      "##########.....#########.................#####......############",
      "###########........#######.............#####......##############",
      "############.......########.......#####..##......###############",
      "##############........#######.#######..........#################",
      "################........############.........###################",
      "##################.........................#####################",
      "######################.................#########################",
    ]
  },

  // The little cat that walks along the timeline. Two walk frames; "#" ink, "o" paper.
  // `eye` is the pixel that blinks; `props` are what it carries on festival days.
  walker: {
    eye: [11, 5],
    props: {
      dumpling: { at: [14, 4], rows: ["..###..", ".#ooo#.", "#ooooo#", "#######"] },
      congee: { at: [14, 4], rows: [".#####.", "#ooooo#", "#######", ".#ooo#.", "..###.."] },
      lantern: { at: [14, 2], rows: ["..#.#..", ".#####.", "#o#o#o#", "#o#o#o#", ".#####.", "..#.#.."] },
      tangyuan: { at: [14, 4], rows: ["..###..", ".#ooo#.", "#ooooo#", ".#####."] },
      zongzi: { at: [14, 3], rows: ["...#...", "..#o#..", ".#ooo#.", "#ooooo#", "#######"] },
      mooncake: { at: [14, 4], rows: [".#####.", "#o#o#o#", "#ooooo#", "#o###o#", ".#####."] },
    },
    umbrella: {
      at: [4, -6],
      rows: [
        "....#####....",
        "..#########..",
        ".###########.",
        "#############",
        "......#......",
        "......#......",
      ],
    },
    frames: [
      [
        "................",
        ".........#...#..",
        ".........##.##..",
        "..##....#######.",
        ".##.....#ooooo#.",
        ".#......#oo#oo#.",
        ".#..#####ooooo#.",
        ".#.#oooo#ooo#o#.",
        ".#.#oooo..###...",
        ".########.......",
        "....#....#......",
        "....#....#......",
        "...##....##.....",
      ],
      [
        "................",
        ".........#...#..",
        ".........##.##..",
        "..##....#######.",
        ".##.....#ooooo#.",
        ".#......#oo#oo#.",
        ".#..#####ooooo#.",
        ".#.#oooo#ooo#o#.",
        ".#.#oooo..###...",
        ".########.......",
        ".....#..#.......",
        ".....#..#.......",
        "....##..##......",
      ],
    ]
  },
};

/*
 * The timeline on the front page.
 * - Time runs left to right, from `start` to today.
 * - Each chapter (`limbs`) is a bar from `start` to `end` ('now' keeps it open); its leaves
 *   are listed when you point at the bar.
 * - Vines are long-running habits; marks are personal bests pinned to a habit line.
 */
window.LIFE = {
  start: '2025-09-01',

  limbs: [
    {
      key: 'freshman', name: 'Freshman', start: '2025-09-01', end: '2026-07-10', span: '2025–2026', more: '#/work',
      blurb: 'Started an AI major in Changsha — and my first real repos on GitHub.',
      page: {
        label: '2025–2026', title: 'Freshman', when: 'Sep 2025 – Jul 2026',
        text: 'First year of an AI major at Hunan First Normal University: Python, Git, and the first projects pushed to GitHub.',
        list: [
          ['2025', 'Settled into the AI major — Python, algorithms, the first GitHub repos'],
          ['2025–2026', 'Built a RAG project, an AI partner, and a first FastAPI backend'],
        ],
      },
      leaves: [
        { title: 'AI major', year: '2025–2026', text: 'Started studying artificial intelligence at Hunan First Normal University.' },
        { title: 'First repos', year: '2025–2026', text: 'Learned Python and Git, and pushed the first small projects to GitHub.' },
      ],
    },
    {
      key: 'sophomore', name: 'Sophomore', start: '2026-09-01', end: 'now', span: 'Sep 2026 – now', more: '#/work',
      blurb: 'RAG, FastAPI and the frontend — and this site.',
      page: {
        label: '2026–now', title: 'Sophomore', when: 'Sep 2026 – now',
        text: 'Second year: RAG, a FastAPI workbench, and a personal site that keeps growing new rooms.',
        list: [
          ['Oct 2026', 'Built the workbench: a portfolio, a photo wall, a diary, and an AI Lab'],
          ['Dec 2026', 'Gave the site a second, 1-bit homepage — this one'],
        ],
      },
      leaves: [
        { title: 'This site', year: '2026', text: 'Built warm-even-in-winter: a warm homepage, a console, a photo wall, a diary and an AI lab.' },
        { title: 'RAG & backends', year: '2026', text: 'Learning retrieval-augmented generation and building small FastAPI services.' },
      ],
    },
  ],

  vines: [
    { label: 'code', title: 'Code', text: 'Building small things with code, mostly for this site.' },
    { label: 'study', title: 'Study', text: 'Learning AI: RAG, algorithms, and whatever the next chapter needs.' },
    { label: 'diary', title: 'Diary', text: 'Writing a little every day — it helps me remember what I learned.' },
    { label: 'anime', title: 'Anime', text: 'Watching anime since forever; half of this site’s look comes from it.' },
  ],

  // Personal bests. `vine` is the label of the habit line the mark sits on.
  marks: [
    { vine: 'code', date: '2026-11-10', title: 'Photo wall and diary shipped', text: 'The photo wall and the browser diary went live on the site.' },
    { vine: 'code', date: '2026-12-05', title: 'AI Lab (ManimGX) on the site', text: 'A page for Python animation experiments, rendered with ManimGX.' },
    { vine: 'diary', date: '2026-12-18', title: 'Paper edition', text: 'A 1-bit second homepage, one click away from the warm one.' },
  ],

  awards: [],
};

/*
 * 中文文案（EN / CN 切换用）：键是上面的英文原文，值是对应的中文。
 * 专有名词（番名、歌名、人名、厂牌、GitHub、X 等）保留原文；不在此表里的字符串会原样显示。
 * 想改中文措辞，直接改这里，刷新即可。
 */
window.I18N = {
  zh: {
    // ── 首页 ──
    'A personal index': '个人索引',
    'Hi, I’m Huang Yu.': '你好，我是黄宇。',
    'I study AI in Changsha, build small things on the web, and write things down. This is where I keep track of it all.': '我在长沙学人工智能，在网上做点小东西，也随手写点东西。这里是我把它们整理在一起的地方。',
    'Now': '现在',
    'Timeline': '时间线',
    '2025 → now': '2025 → 现在',
    'chapter': '章节',
    'habit': '习惯',
    'personal best': '个人最佳',
    'Hover over': '悬停',
    'Tap': '点按',
    'anything for details.': '任意条目查看详情。',
    'Up close': '详情',
    'Hover over or tap the timeline.': '悬停或点按时间线查看。',
    'Close': '关闭',
    'a little about me': '一点自我介绍',
    'anime that stayed with me': '留在心里的番',
    'songs I keep coming back to': '反复循环的歌',
    'where I’ve been': '走过的路',

    // ── 导航 ──
    'About': '关于',
    'Watching': '追番',
    'Music': '音乐',
    'Chapters': '章节',

    // ── About ──
    'A little about me': '关于我',
    'I’m Huang Yu, a sophomore studying artificial intelligence at Hunan First Normal University in Changsha.': '我是黄宇，在长沙的湖南第一师范学院读人工智能，大二。',
    'I grew up loving anime and computers, and I started building small things on the web. This site is the biggest one so far — a warm homepage with a train window, and a 1-bit paper edition one click away.': '我从小就喜欢动漫和电脑，后来开始在网页上做点小东西。这个站是目前最大的一件——一扇暖色车窗的首页，和一个一键之隔的 1-bit 纸面版。',
    'Most of what I know about AI I learned by making things: a RAG project, a FastAPI workbench, a ManimGX lab, and this site.': '我对 AI 的了解，大多是动手做出来的：一个 RAG 项目、一个 FastAPI 工作台、一个 ManimGX 实验室，还有这个站。',
    'Off the clock': '课余时间',
    'I watch anime, keep a diary, and take long walks around Changsha. I like quiet evenings and a warm bowl of noodles.': '我看番、写日记，喜欢在长沙城里散步。安静的晚上和一碗热面就很好。',
    'Say hi': '打个招呼',
    'I’m always happy to talk anime, AI, or small web things:': '随时欢迎来聊动漫、AI，或者各种网页小玩意：',
    ', or': '，或者',
    'on X.': '（在 X 上）。',

    // ── Watching ──
    'Shelf': '片单',
    'Anime that stayed with me, and what I took from each.': '留在心里的番，以及我从每部里带走的东西。',
    'A small island, a summer that loops, and a story about saving the people you love. The console background comes from here.': '一座小岛、一个循环的夏天，一个关于拯救所爱之人的故事。控制台的背景就来自这里。',
    'Time, memory, and the small things that outlast a long journey.': '时间、记忆，以及比漫长旅途更长久的小事。',
    'A student council that runs on wordplay — loud, silly, and quicker than you can catch.': '靠谐音梗运转的学生会——吵闹、无厘头，快得接不住。',
    'A shy girl, a guitar, and a band that slowly turns into a place to belong.': '一个社恐女孩、一把吉他，和一个慢慢变成归属地的乐队。',

    // ── Music ──
    'Music index': '音乐索引',
    'Songs I keep coming back to.': '反复循环的歌。',
    'Anime songs': '动漫歌曲',
    'J-pop & rock': 'J-pop 与摇滚',
    'English & others': '英文与其他',
    'On repeat': '单曲循环',

    // ── Chapters ──
    'The big stretches so far, newest first.': '到目前为止的几段大时光，新的在前。',

    // ── NOW ──
    'Studying': '在学',
    'Building': '在做',
    'Thinking': '在想',
    'AI in Changsha — RAG, algorithms and a little FastAPI': '在长沙学 AI——RAG、算法，还有一点点 FastAPI',
    'This site: a warm homepage, a console, and a paper edition': '做这个站：暖色首页、控制台，还有纸面版',
    'Anime, mostly — half of this site’s look comes from it': '主要在看番——这个站一半的样子来自它',
    'What to learn next, and what to build with it': '接下来学什么，以及用它做点什么',

    // ── 头像 / 天气 ──
    'AI learner': 'AI 学习者',
    '1-bit line portrait of an anime-style face with long hair': '1-bit 线稿头像：长发二次元风格的脸',
    'Changsha': '长沙',
    'Weather': '天气',
    'looking outside…': '正在看窗外…',
    'hide': '收起',
    'show': '展开',
    'Hide the weather drawn behind this page': '隐藏这一页背后的天气',
    'Show the weather behind this page': '显示这一页背后的天气',
    'clear': '晴',
    'mostly clear': '晴间少云',
    'partly cloudy': '多云',
    'overcast': '阴',
    'fog': '雾',
    'freezing fog': '冻雾',
    'light drizzle': '小毛毛雨',
    'drizzle': '毛毛雨',
    'heavy drizzle': '密毛毛雨',
    'freezing drizzle': '冻毛毛雨',
    'heavy freezing drizzle': '强冻毛毛雨',
    'light rain': '小雨',
    'rain': '中雨',
    'heavy rain': '大雨',
    'freezing rain': '冻雨',
    'heavy freezing rain': '强冻雨',
    'light snow': '小雪',
    'snow': '中雪',
    'heavy snow': '大雪',
    'snow grains': '米雪',
    'light showers': '小阵雨',
    'showers': '阵雨',
    'heavy showers': '强阵雨',
    'snow showers': '阵雪',
    'heavy snow showers': '强阵雪',
    'thunderstorm': '雷阵雨',
    'thunderstorm with hail': '雷阵雨夹冰雹',
    'thunderstorm with heavy hail': '雷阵雨夹强冰雹',

    // ── 时间线面板 / 页脚 ──
    'Chapter': '章节',
    'Habit': '习惯',
    'Personal best': '个人最佳',
    'More on': '更多见',
    'this': '这里',
    'More': '更多',
    'Today': '今天',
    'Updated': '更新于',
    'Dec 2026': '2026 年 12 月',
    'Email': '邮箱',
    'Site': '站内导航',
    'Language': '语言',
    'Contact and profiles': '联系方式',
    'Switch to light mode': '切换到浅色模式',
    'Switch to dark mode': '切换到深色模式',
    'Skip to content': '跳到正文',
    'My timeline, from 2025 to now. Use Tab to move through chapters, habits, and personal bests.': '我的时间线，从 2025 年到现在。按 Tab 可依次浏览章节、习惯和个人最佳。',

    // ── 节气节日 ──
    'Winter Solstice': '冬至',
    'the longest night of the year, and dumplings for dinner': '一年里最长的夜，晚饭吃饺子',
    'Laba Festival': '腊八节',
    'a pot of Laba congee, and the countdown to the New Year begins': '一锅腊八粥，过年的倒计时开始了',
    'Lunar New Year': '春节',
    'home, family, and far too much food': '回家、团圆，以及吃不完的饭',
    'Lantern Festival': '元宵节',
    'the first full moon of the year, and a bowl of tangyuan': '一年里第一轮满月，和一碗汤圆',
    'Dragon Boat Festival': '端午节',
    'zongzi, sticky rice wrapped in bamboo leaves': '粽子，竹叶裹着的糯米',
    'Mid-Autumn Festival': '中秋节',
    'mooncakes, and the fullest moon of the year': '月饼，和一年里最圆的月亮',

    // ── 时间线章节 ──
    'Freshman': '大一',
    'Started an AI major in Changsha — and my first real repos on GitHub.': '在长沙开始读人工智能专业——也往 GitHub 推了第一批真正算数的仓库。',
    'AI major': '人工智能专业',
    'Started studying artificial intelligence at Hunan First Normal University.': '进入湖南第一师范学院，开始学人工智能。',
    'First repos': '第一批仓库',
    'Learned Python and Git, and pushed the first small projects to GitHub.': '学了 Python 和 Git，把最初的小项目推上了 GitHub。',
    'Sep 2025 – Jul 2026': '2025 年 9 月 – 2026 年 7 月',
    'First year of an AI major at Hunan First Normal University: Python, Git, and the first projects pushed to GitHub.': '湖南第一师范学院人工智能专业第一年：Python、Git，以及最初推到 GitHub 的项目。',
    'Settled into the AI major — Python, algorithms, the first GitHub repos': '适应了人工智能专业——Python、算法，还有最早的 GitHub 仓库',
    'Built a RAG project, an AI partner, and a first FastAPI backend': '做了一个 RAG 项目、一个 AI 伙伴，还有第一个 FastAPI 后端',
    'Sophomore': '大二',
    'Sep 2026 – now': '2026 年 9 月 – 现在',
    'RAG, FastAPI and the frontend — and this site.': 'RAG、FastAPI 和前端——还有这个站。',
    'This site': '这个站',
    'Built warm-even-in-winter: a warm homepage, a console, a photo wall, a diary and an AI lab.': '做了 warm-even-in-winter：一个暖色首页、一个控制台、一面照片墙、一本日记和一个 AI 实验室。',
    'RAG & backends': 'RAG 与后端',
    'Learning retrieval-augmented generation and building small FastAPI services.': '在学检索增强生成（RAG），也在写一些小的 FastAPI 服务。',
    '2026–now': '2026–现在',
    'Second year: RAG, a FastAPI workbench, and a personal site that keeps growing new rooms.': '第二年：RAG、一个 FastAPI 工作台，和一个不断长出房间的个人站。',
    'Oct 2026': '2026 年 10 月',
    'Built the workbench: a portfolio, a photo wall, a diary, and an AI Lab': '搭了工作台：作品集、照片墙、日记，还有 AI 实验室',
    'Gave the site a second, 1-bit homepage — this one': '给站点做了第二个 1-bit 首页——就是现在这个',

    // ── 习惯 ──
    'code': '代码',
    'Code': '写代码',
    'Building small things with code, mostly for this site.': '用代码做点小东西，大多是为这个站。',
    'study': '学习',
    'Study': '学习',
    'Learning AI: RAG, algorithms, and whatever the next chapter needs.': '学 AI：RAG、算法，以及下一章需要的一切。',
    'diary': '日记',
    'Diary': '日记',
    'Writing a little every day — it helps me remember what I learned.': '每天写一点——能帮我把学到的东西记住。',
    'anime': '看番',
    'Anime': '看番',
    'Watching anime since forever; half of this site’s look comes from it.': '从小看到大；这个站一半的样子都来自它。',

    // ── 个人最佳 ──
    'Photo wall and diary shipped': '照片墙与日记上线',
    'The photo wall and the browser diary went live on the site.': '照片墙和浏览器日记在站点上线了。',
    'AI Lab (ManimGX) on the site': 'AI 实验室（ManimGX）上线',
    'A page for Python animation experiments, rendered with ManimGX.': '一页 Python 动画实验台，用 ManimGX 渲染。',
    'Paper edition': '纸面版',
    'A 1-bit second homepage, one click away from the warm one.': '1-bit 的第二首页，离暖色首页只有一键之遥。',
  },
};
