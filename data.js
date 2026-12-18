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
