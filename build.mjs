// Builds the static articles site into docs/:  node build.mjs
//
// Reads the three article folders that sit next to this one on the Desktop (article.md, images,
// share texts, and the existing copy page for alt text and captions), and writes plain HTML, CSS
// and JS for https://articles.edgarasneverdauskas.com, served by GitHub Pages from /docs.
// Links inside the site are relative; canonical, og:url, og:image and the sitemap are absolute.
// No dependencies. The source folders are only read, never written.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ensureThumbs, THUMB_W, THUMB_H } from './thumbs.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const DOCS = path.join(here, 'docs');
const desktop = path.dirname(here);
const SYNC_PROJECTS = process.argv.includes('--sync-projects');

// --- the site ---------------------------------------------------------------------------------
// This site is the articles' home: canonical, og:url and social images all point here.
const SITE_URL = 'https://articles.edgarasneverdauskas.com';
const SITE_HOST = new URL(SITE_URL).host;
const HOME_URL = 'https://edgarasneverdauskas.com';
// The short posts for Ko-fi, Facebook, Instagram and LinkedIn: a sister site in the same design.
const POSTS_URL = 'https://posts.edgarasneverdauskas.com';

// The articles are outreach, so they are counted: a visitor count tells me
// whether writing the next one sends anyone to the project. The copies mirrored
// into the project sites are not counted here — those pages belong to
// selfawarewriting.com and css3dlab, which count their own readers or, in the
// book's case, deliberately count nobody.
const ANALYTICS = 'https://articles.goatcounter.com/count';

// --- the articles (newest first, the order of the home page) ----------------------------------
// medium / linkedin: the story's other copies. project: the thing the story is about.
// what each game is, in one plain line for search engines (the page's own subtitle stays as written)
// "31 December" -> 31 Dec<span class="rest">ember</span>: narrow phones hide the rest (May has none)
const shortMonth = (label) => esc(label).replace(/([A-Z][a-z]{2})([a-z]+)$/, '$1<span class="rest">$2</span>');
// the game stories refined on 1 January 2027
const JAN1 = ['lilac-lantern', 'lucky-foil', 'nightcap'];
const GAME_LINES = {
  'lilac-lantern': 'Lilac Lantern is a free escape game you play in the browser. How it was built with Claude Code in a week, three times over, and what changed in the days after.',
  'chime-rush-40': 'Chime Rush 40 is a free slot game you play in the browser. How it was built with Claude Code, and what changed in the five days after.',
  'jade-lattice': 'Jade Lattice is a free Sudoku game you play in the browser. How it was built with Claude Code, and what changed in the five days after.',
  'lucky-foil': 'Lucky Foil is a free scratch-ticket game you play in the browser. How it was built with Claude Code, and what changed in the five days after.',
  'nightcap': 'Nightcap is a free blackjack game you play in the browser. How it was built with Claude Code, and what changed in the five days after.',
  'pebble-tide': 'Pebble Tide is a free match-three game you play in the browser. How it was built with Claude Code, and what changed in the five days after.',
  'velvet-river': 'Velvet River is a free poker game you play in the browser. How it was built with Claude Code, and what changed in the five days after.',
};
const ALL_ARTICLES = [
  {
    slug: 'arcade-dashboard',
    // the screen that shows the seven games while they're built; written 31 December 2026
    dir: path.join(here, 'articles', 'arcade-dashboard'),
    sourceHtml: 'source.html',
    medium: '',
    linkedin: '',
    project: 'https://arcade.edgarasneverdauskas.com',
    mirrorDir: null,
    kicker: 'Seven games · one screen',
    // two phones side by side; on a narrow screen the same two one under the other, so they stay readable
    narrowPictures: { 'dash-phones.png': 'dash-phones-stacked.png' },
    coverInCopy: true,
    theme: 'index',
    closeNote: false,
    fontsLink: '',
  },
  {
    slug: 'css-3d-lab-export',
    dir: path.join(here, 'articles', 'css-3d-lab-export'),
    sourceHtml: 'source.html',
    medium: '',
    linkedin: '',
    project: 'https://css3dlab.edgarasneverdauskas.com',
    mirrorDir: null,
    kicker: 'Three weeks · 10 free minutes a day',
    coverInCopy: true,
    theme: 'css-3d-lab',
    fontsLink: '',
  },
  {
    slug: 'arcade-week',
    // the arcade story: seven browser games in a week
    dir: path.join(here, 'articles', 'arcade-week'),
    sourceHtml: 'source.html',
    medium: '',
    linkedin: '',
    project: 'https://arcade.edgarasneverdauskas.com',
    mirrorDir: null,
    kicker: '19 to 31 December · 7 games · 815 commits',
    coverInCopy: true,
    theme: 'index',
    closeNote: false,
    fontsLink: '',
    // listed since 26 December 2026; it was a draft while it was written
    labels: { 'agents-1400.png': 'How the work moved' },
    // dated versions: as published on 26 December, and refined since (the newest,
    // this folder). Another date is one more entry, newest first, with its folder in editions/.
    published: '26 December 2026',
    // refined until 1 January 2027: Lilac Lantern's card shows 1.0.20 (the newest keeps its id)
    updated: '1 January 2027',
    editions: [
      { id: '31-december', label: '1 January', sub: 'refined', current: true },
      // set: what differs in that version's settings
      { id: '26-december', label: '26 December', sub: 'built', dir: 'editions/26-december', set: { kicker: 'One week · 7 games · 479 commits' } },
    ],
    // the same week told five ways, as tabs on one page; article.md is the numbers version
    versions: [
      { id: 'story', file: 'versions/story.md', label: 'Story', sub: 'The short version', icon: 'book' },
      { id: 'inside', file: 'versions/inside.md', label: 'Inside', sub: 'How it was built', icon: 'agents' },
      { id: 'questions', file: 'versions/questions.md', label: 'Q&A', sub: 'Common questions', icon: 'question' },
      { id: 'directing', file: 'versions/directing.md', label: 'Directing', sub: 'On the role', icon: 'clapper' },
      { id: 'numbers', main: true, label: 'Numbers', sub: 'Counted', icon: 'chart' },
    ],
    // its diagrams carry their own dark background, so they sit without the frame's padding
    bareFigures: true,
    // the row of seven phones: each phone goes to that game's card in the Story tab
    imageLinks: { 'games-1400.png': [['chime', 'Chime Rush 40'], ['nightcap', 'Nightcap'], ['velvet', 'Velvet River'], ['lucky', 'Lucky Foil'], ['jade', 'Jade Lattice'], ['lilac', 'Lilac Lantern'], ['pebble', 'Pebble Tide']].map(([k, n]) => [`#game-${k}`, n]) },
  },
  // each of the seven games has its own short story: a tour, a timeline and its numbers. Drafts too,
  // written by arcade-article/tools/site-copy.mjs, with covers from tools/game-covers.mjs.
  ...[['chime-rush-40', 'chimerush40', 'Slot · 40 lines'], ['nightcap', 'nightcap', 'Blackjack'], ['velvet-river', 'velvetriver', 'Poker'], ['lucky-foil', 'luckyfoil', 'Scratch tickets'],
    ['jade-lattice', 'jadelattice', 'Sudoku'], ['lilac-lantern', 'lilaclantern', 'Escape game'], ['pebble-tide', 'pebbletide', 'Match-three']].map(([game, host, kind]) => ({
    slug: `arcade-${game}`,
    dir: path.join(here, 'articles', `arcade-${game}`),
    sourceHtml: 'source.html',
    medium: '',
    linkedin: '',
    project: `https://${host}.edgarasneverdauskas.com`,
    mirrorDir: null,
    kicker: `One of seven games · ${kind}`,
    coverInCopy: true,
    theme: 'index',
    closeNote: false,
    fontsLink: '',
    // listed with the main story since 26 December 2026
    published: '26 December 2026',
    // dated versions, as arcade-week: a game whose first version is in editions/26-december has both
    // Lilac Lantern, Lucky Foil and Nightcap got new versions on 1 January, Velvet River on 2 January, and their stories were refined
    // that day (the newest version keeps its id, so links written before still work)
    ...(fs.existsSync(path.join(here, 'articles', `arcade-${game}`, 'editions', '26-december')) ? {
      updated: game === 'velvet-river' ? '2 January 2027' : JAN1.includes(game) ? '1 January 2027' : '31 December 2026',
      editions: [
        { id: '31-december', label: game === 'velvet-river' ? '2 January' : JAN1.includes(game) ? '1 January' : '31 December', sub: 'refined', current: true },
        { id: '26-december', label: '26 December', sub: 'built', dir: 'editions/26-december' },
      ],
      // for search engines: plainly what it is, a free browser game, its kind and its name
      description: GAME_LINES[game],
    } : {}),
  })),
  {
    slug: 'css-3d-lab-shapes',
    dir: path.join(here, 'articles', 'css-3d-lab-shapes'),
    sourceHtml: 'source.html',
    medium: '',
    linkedin: '',
    project: 'https://css3dlab.edgarasneverdauskas.com/groups/shapes/',
    mirrorDir: null,
    kicker: 'Shapes & solids · 30 models',
    coverInCopy: true,
    theme: 'css-3d-lab',
    fontsLink: '',
    // the first of eight stories, one per group of models
  },
  {
    slug: 'css-3d-lab-reddit',
    // Newer stories can live inside this repository instead of depending on a Desktop sibling.
    dir: path.join(here, 'articles', 'css-3d-lab-reddit'),
    sourceHtml: 'source.html',
    medium: '',
    linkedin: '',
    project: 'https://css3dlab.edgarasneverdauskas.com',
    mirrorDir: null,
    kicker: 'One Reddit post · ~20,000 views',
    coverInCopy: true,
    theme: 'css-3d-lab',
    // its last line is the conclusion, not a sign-off, so it is not set as a quiet closing note
    closeNote: false,
    fontsLink: '',
  },
  {
    slug: 'css-3d-lab-ledger',
    dir: path.join(desktop, 'css-3d-lab-ledger-article'),
    sourceHtml: 'css-3d-lab-ledger-article.html',
    medium: '',
    linkedin: '',
    project: 'https://css3dlab.edgarasneverdauskas.com',
    // No project copy: /article/ on the lab is the first CSS 3D Lab story, and one project can
    // only host one /article/. This one lives here only.
    mirrorDir: null,
    // numbers-1400.png here is a contact sheet of one model before and after a fix, not the
    // numbers card that filename holds in the J.A.R.V.I.S. story.
    labels: { 'numbers-1400.png': 'Bookshelf, before and after' },
    kicker: 'Twelve days · 949 commits',
    coverInCopy: true,
    fontsLink: '',
  },
  {
    slug: 'css-3d-lab',
    dir: path.join(desktop, 'css-3d-lab-article'),
    sourceHtml: 'css-3d-lab-article.html',
    medium: 'https://medium.com/@edgarasneverdauskas/one-day-building-css-3d-lab-with-claude-2e6852ba0e65',
    linkedin: 'https://www.linkedin.com/pulse/one-day-building-css-3d-lab-claude-edgaras-neverdauskas-xjlbc/',
    project: 'https://css3dlab.edgarasneverdauskas.com',
    mirrorDir: 'C:\\dev\\css-3d-lab\\public\\article',
    kicker: 'About a day · 135 models',
    coverInCopy: true,
    fontsLink: '',
  },
  {
    slug: 'self-aware-writing',
    dir: path.join(desktop, 'selfawarewriting-article'),
    sourceHtml: 'self-aware-writing-article.html',
    medium: 'https://medium.com/@edgarasneverdauskas/a-book-that-knows-youre-reading-it-ef41561ae846',
    linkedin: 'https://www.linkedin.com/pulse/book-knows-youre-reading-edgaras-neverdauskas-h7mfc/',
    project: 'https://selfawarewriting.com',
    mirrorDir: path.join(desktop, 'selfawarewriting', 'public', 'article'),
    kicker: 'Four weeks · 4 chapters',
    coverInCopy: true,
    // Same as the source build: the numbers card goes after the Codex paragraph, and the last
    // paragraph is set in italics; plain mentions of the book's site become links.
    numbersAfter: /^\*\*Codex\*\*/,
    closeEm: true,
    autolink: [['selfawarewriting.com', 'https://selfawarewriting.com']],
    fontsLink: '',
  },
  {
    slug: 'jarvis',
    dir: path.join(desktop, 'jarvis-article'),
    sourceHtml: 'five-days-jarvis.html',
    medium: 'https://medium.com/@edgarasneverdauskas/five-days-building-j-a-r-v-i-s-with-claude-0533b1953060',
    linkedin: 'https://www.linkedin.com/pulse/five-days-building-jarvis-claude-edgaras-neverdauskas-kqxjc/',
    project: 'https://jarvis.edgarasneverdauskas.com',
    mirrorDir: path.join(desktop, 'jarvis', 'src', 'client', 'public', 'article'),
    kicker: 'Five days · 39 hours',
    // The JARVIS copy page marks only the numbers card inside the copied article.
    coverInCopy: false,
    // The source page's captions here are working labels ("Upload it here…"), not reader captions,
    // so these two are written for the site. Alt texts stay verbatim from the source page.
    captions: {
      'cover-medium-1500x750.png': 'J.A.R.V.I.S. on the web, with example threads on the board. Image and app: Edgaras Neverdauskas.',
      'cover-linkedin-1920x1080.png': 'J.A.R.V.I.S. on the web, with example threads on the board. Image and app: Edgaras Neverdauskas.',
      'numbers-1400.png': 'Five days, counted from the session logs and git history: what I put in, and what the models did with it.',
    },
    fontsLink: 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Serif:ital,wght@0,400;0,600;1,400&display=swap',
  },
  // The six written from the portfolio's remaining cases. Each borrows the index page's colours
  // (`theme`) until it has a token set of its own, and none has a project copy yet.
  ...[
    ['portfolio', 'portfolio-article', 'https://edgarasneverdauskas.com', '11 days · 55 commits'],
    ['timeline', 'timeline-article', 'https://timeline.edgarasneverdauskas.com', '30 commits · 8 organisations'],
    ['agi-watch', 'agi-watch-article', 'https://timeline.edgarasneverdauskas.com/agi-watch/', 'One afternoon · 92 minutes'],
    ['ampuno', 'ampuno-article', 'https://ampuno.com', '56 days · 86 commits'],
    ['bitcoin-analytics', 'bitcoin-analytics-article', 'https://bitcoin.edgarasneverdauskas.com', '12 days · 116 commits'],
    ['social-blockchain-network', 'social-blockchain-network-article', 'https://social.edgarasneverdauskas.com', '42 days · 352 commits'],
    ['atunicorn', 'atunicorn-article', 'https://unicorn.edgarasneverdauskas.com', 'Since 2021 · 369 commits'],
  ].map(([slug, dir, project, kicker = 'Counted from the logs']) => ({
    slug,
    dir: path.join(desktop, dir),
    sourceHtml: `${dir}.html`,
    medium: '',
    linkedin: '',
    project,
    mirrorDir: null,
    kicker,
    coverInCopy: true,
    theme: 'index',
    fontsLink: '',
  })),
];
// An article is built only once its package is complete: the text, the copy page that holds the
// alt text, and both covers. The rest are named below, so a missing one is never silent.
const isReady = (a) => ['article.md', a.sourceHtml, 'cover-medium-1500x750.png', 'cover-linkedin-1920x1080.png']
  .every((f) => fs.existsSync(path.join(a.dir, f)));
const ARTICLES = ALL_ARTICLES.filter(isReady);
/*
 * An article whose source folder is not on this machine keeps the page the last full build wrote.
 *
 * The Desktop siblings exist on one computer only, and docs/ is wiped on every build, so building
 * anywhere else used to delete every story it could not read. Its committed docs/<slug>/ is copied
 * across untouched instead, and the home page and the lists read its title, cover and read time
 * back from that page. With every source present, nothing is carried and the build is as before.
 */
const CARRIED = ALL_ARTICLES.filter((a) => !isReady(a) && fs.existsSync(path.join(DOCS, a.slug, 'index.html')));
const NOT_READY = ALL_ARTICLES.filter((a) => !isReady(a) && !CARRIED.includes(a));
// Every story with a page on the site, in home-page order, and the ones that are listed there.
const ON_SITE = ALL_ARTICLES.filter((a) => isReady(a) || CARRIED.includes(a));
const LISTED = ON_SITE.filter((a) => !a.draft);
const AUTHOR = 'Edgaras Neverdauskas';
const IMAGE_LABELS = {
  'cover-medium-1500x750.png': 'Medium cover',
  // the shapes story (draft): one picture per model it explains
  'edgeon-1400.png': 'The coin edge-on, with and without its rim',
  // the export story: how an export travels, and the glow test
  'flow-1400.png': 'How an export travels',
  'glow-1400.png': 'A large glow, here and on the service',
  'fonts-1400.png': 'The card in the system font, here and on the service',
  'star-1400.png': 'The typed star, here and on the service',
  'coin-1400.png': 'The coin',
  'rubik-1400.png': 'The puzzle cube',
  'torus-1400.png': 'The torus',
  'gear-1400.png': 'The gears',
  'cover-linkedin-1920x1080.png': 'LinkedIn cover',
  // the arcade story
  'games-1400.png': 'The seven games',
  'stages-1400.png': 'The week in five stages',
  'tests-1400.png': 'What the test runs caught',
  'pergame-1400.png': 'Hours and cost per game',
  'numbers-1400.png': 'Numbers card',
  'arrows-1400.png': 'Ledger strip',
  'cost-1400.png': 'Cost chart',
  'threedays-1400.png': 'Three days chart',
  'fortnight-1400.png': 'Fortnight of tokens chart',
  'eight-1400.png': 'Eight models',
  'lab-1400.png': 'The gallery',
  'still-1400.png': 'Two shots of one still',
  'checklist-1400.png': 'The release checklist',
  'fiftyone-1400.png': '51 of 51, each time',
  'runpanel-1400.png': 'The Run dialog',
  'guards-1400.png': 'Three guards',
  'weight-1400.png': 'Page weight chart',
  'after-1400.png': 'After the push, twice',
  'pipeline-1400.png': 'Approval diagram',
  'week-1400.png': 'The week, day by day',
  'agents-1400.png': 'Agents per day',
  'machine-1400.png': 'What it cost the machine',
  // the dashboard story: screenshots of the dashboard itself
  'dash-phones.png': 'On a phone',
  'fonts-1400.png': 'What the export embedded',
};
const SHARE_FILES = [
  ['linkedin-post.txt', 'LinkedIn post'],
  ['facebook-post.txt', 'Facebook post'],
  ['x-post.txt', 'X post'],
];

// --- colours: one token set per page and mode, checked for contrast at build time --------------
const TOKENS = {
  index: {
    light: { bg: '#f5f4f0', surface: '#ffffff', surface2: '#ecebe5', text: '#2b2b31', strong: '#111114', muted: '#5c5c66', line: '#dddcd4', link: '#3b37b0', accent: '#3b37b0', accent2: '#5c5c66', btnBg: '#1c1c22', btnText: '#ffffff', focus: '#3b37b0', frame: '#0c0d11',
      accJarvis: '#00687a', accSaw: '#85601f', accCss: '#5b36e8', accLedger: '#0a6076' },
    dark: { bg: '#0e0f13', surface: '#16171d', surface2: '#1f2129', text: '#c9cad3', strong: '#f1f1f5', muted: '#9a9ca9', line: '#2a2c35', link: '#aeabff', accent: '#aeabff', accent2: '#9a9ca9', btnBg: '#ecebf5', btnText: '#111114', focus: '#aeabff', frame: '#000000',
      accJarvis: '#6ff0ff', accSaw: '#d6a24a', accCss: '#a58eff', accLedger: '#2ee6d6' },
  },
  jarvis: {
    light: { bg: '#eaf1f4', surface: '#ffffff', surface2: '#e0ebf0', text: '#22343d', strong: '#0b1a21', muted: '#4a6270', line: '#c5d8e0', link: '#00687a', accent: '#00687a', accent2: '#8f4f00', btnBg: '#00687a', btnText: '#ffffff', focus: '#00687a', frame: '#04080d', grid: 'rgb(0 104 122 / 7%)' },
    dark: { bg: '#04080d', surface: '#0a141d', surface2: '#0f1f2b', text: '#a9c3ce', strong: '#e2f6fb', muted: '#7299a8', line: '#17394b', link: '#6ff0ff', accent: '#6ff0ff', accent2: '#ffb648', btnBg: '#6ff0ff', btnText: '#04080d', focus: '#6ff0ff', frame: '#04080d', grid: 'rgb(111 240 255 / 4.5%)' },
  },
  'self-aware-writing': {
    light: { bg: '#f7f2e7', surface: '#fffdf7', surface2: '#efe7d4', text: '#2b2924', strong: '#1a1a17', muted: '#67625a', line: '#e0d7c3', link: '#7f5b1c', accent: '#8a6220', accent2: '#7f5b1c', btnBg: '#c8922e', btnText: '#1a1a17', focus: '#8a6220', frame: '#0c0c0d' },
    dark: { bg: '#0c0c0d', surface: '#151517', surface2: '#1d1d20', text: '#d9d3c7', strong: '#f3ede1', muted: '#9a958b', line: '#2c2b28', link: '#dcaa52', accent: '#c8922e', accent2: '#d6a24a', btnBg: '#c8922e', btnText: '#0c0c0d', focus: '#d6a24a', frame: '#0c0c0d' },
  },
  // The ledger article: the same lab, seen from the checks. Teal takes the lead, violet answers it.
  'css-3d-lab-ledger': {
    light: { bg: '#f1f6f8', surface: '#ffffff', surface2: '#e4eef1', text: '#23313b', strong: '#0f1c25', muted: '#4d6270', line: '#d4e2e7', link: '#0a6076', accent: '#0a6076', accent2: '#5632e6', btnBg: '#0a6076', btnBg2: '#5632e6', btnText: '#ffffff', focus: '#0a6076', frame: '#0b0d18', dot: 'rgb(15 28 37 / 13%)', glowA: 'rgb(46 230 214 / 16%)', glowB: 'rgb(139 108 255 / 10%)' },
    dark: { bg: '#0b0d18', surface: '#121528', surface2: '#1a1e38', text: '#c9cce6', strong: '#eceefb', muted: '#9296bb', line: '#272b48', link: '#5ee3d6', accent: '#2ee6d6', accent2: '#ab97ff', btnBg: '#0f7a8f', btnBg2: '#6a45f5', btnText: '#ffffff', focus: '#2ee6d6', frame: '#0b0d18', dot: 'rgb(255 255 255 / 9%)', glowA: 'rgb(46 230 214 / 16%)', glowB: 'rgb(139 108 255 / 16%)' },
  },
  'css-3d-lab': {
    light: { bg: '#f3f4fc', surface: '#ffffff', surface2: '#e9ebfa', text: '#2a2e48', strong: '#14172b', muted: '#575c7d', line: '#dcdff2', link: '#5632e6', accent: '#6a45f5', accent2: '#0a7a71', btnBg: '#6a45f5', btnBg2: '#c42a76', btnText: '#ffffff', focus: '#5632e6', frame: '#0b0d18', dot: 'rgb(20 23 43 / 13%)', glowA: 'rgb(139 108 255 / 14%)', glowB: 'rgb(255 77 157 / 9%)' },
    dark: { bg: '#0b0d18', surface: '#121528', surface2: '#1a1e38', text: '#c9cce6', strong: '#eceefb', muted: '#9296bb', line: '#272b48', link: '#ab97ff', accent: '#8b6cff', accent2: '#2ee6d6', btnBg: '#6a45f5', btnBg2: '#c42a76', btnText: '#ffffff', focus: '#2ee6d6', frame: '#0b0d18', dot: 'rgb(255 255 255 / 9%)', glowA: 'rgb(139 108 255 / 20%)', glowB: 'rgb(255 77 157 / 13%)' },
  },
};
// Text pairs that must reach 4.5:1 (WCAG AA for body text).
const PAIRS = [
  ['text', 'bg'], ['text', 'surface'], ['text', 'surface2'], ['strong', 'bg'], ['strong', 'surface'], ['strong', 'surface2'],
  ['muted', 'bg'], ['muted', 'surface'], ['muted', 'surface2'], ['link', 'bg'], ['link', 'surface'], ['link', 'surface2'],
  ['accent2', 'bg'], ['accent2', 'surface'], ['btnText', 'btnBg'], ['btnText', 'btnBg2'], ['bg', 'strong'],
  ['accJarvis', 'surface'], ['accSaw', 'surface'], ['accCss', 'surface'], ['accLedger', 'surface'],
];
const lum = (hex) => {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const contrastReport = [];
for (const [page, modes] of Object.entries(TOKENS)) {
  for (const [mode, t] of Object.entries(modes)) {
    for (const [fg, bg] of PAIRS) {
      if (!t[fg] || !t[bg]) continue;
      const r = ratio(t[fg], t[bg]);
      contrastReport.push({ page, mode, pair: `${fg}/${bg}`, ratio: +r.toFixed(2) });
      if (r < 4.5) throw new Error(`Contrast ${page} ${mode} ${fg} ${t[fg]} on ${bg} ${t[bg]} is ${r.toFixed(2)}:1, below 4.5:1`);
    }
  }
}
const minRatio = contrastReport.reduce((m, r) => (r.ratio < m.ratio ? r : m));

const cssVars = (t) => Object.entries(t).map(([k, v]) => `--${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}: ${v};`).join(' ');
const tokenCss = Object.entries(TOKENS).map(([page, { light, dark }]) => {
  const sel = `:root[data-page="${page}"]`;
  return `${sel} { color-scheme: light; ${cssVars(light)} }
@media (prefers-color-scheme: dark) { ${sel}:not([data-theme="light"]) { color-scheme: dark; ${cssVars(dark)} } }
${sel}[data-theme="dark"] { color-scheme: dark; ${cssVars(dark)} }`;
}).join('\n');

// --- helpers ----------------------------------------------------------------------------------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// A fenced code block on the page: its language over it and a Copy button that copies exactly the
// code (site.js copies the element a data-copy names, and says how many characters it copied).
// CSS is coloured by a small tokenizer: comments, selectors and property names, the values as
// written. Colours are tokens checked for contrast on surface2, the block's background.
function codeBlock(b) {
  const lang = (/^```([A-Za-z]*)/.exec(b)?.[1] ?? '').toLowerCase();
  const src = b.replace(/^```[^\n]*\n?/, '').replace(/\n?```$/, '');
  const id = `code-${createHash('sha1').update(src).digest('hex').slice(0, 8)}`;
  const label = lang ? lang.toUpperCase() : 'Code';
  return `<div class="code"><div class="code__bar"><span class="code__lang">${label}</span>`
    + `<button type="button" class="chip code__copy" data-copy="${id}" aria-label="Copy ${lang ? label : 'code'}">Copy</button></div>`
    + `<pre><code id="${id}">${lang === 'css' ? highlightCss(src) : esc(src)}</code></pre></div>`;
}

/** CSS as spans: comments, selectors (outside braces), property names (a word before a colon at the start of a declaration). */
function highlightCss(src) {
  const parts = src.match(/\/\*[\s\S]*?\*\/|"[^"]*"|'[^']*'|[{};:]|[^{};:'"/]+|\//g) ?? [];
  let depth = 0, declStart = false, out = '';
  const span = (cls, t) => `<span class="tk-${cls}">${esc(t)}</span>`;
  parts.forEach((t, i) => {
    if (t.startsWith('/*')) { out += span('c', t); return; }
    if (t === '{') { depth++; declStart = true; out += esc(t); return; }
    if (t === '}') { depth = Math.max(0, depth - 1); declStart = depth > 0; out += esc(t); return; }
    if (t === ';') { declStart = depth > 0; out += esc(t); return; }
    if (depth === 0) { out += /\S/.test(t) ? span('s', t) : esc(t); return; }
    if (declStart && t !== ':' && /\S/.test(t) && parts[i + 1] === ':') {
      const [, lead, name] = /^(\s*)([\s\S]*)$/.exec(t);
      out += esc(lead) + span('p', name);
      declStart = false;
      return;
    }
    if (/\S/.test(t)) declStart = false;
    out += esc(t);
  });
  return out;
}
const attr = (s) => esc(s).replace(/"/g, '&quot;');
const decode = (s) => String(s ?? '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const stripTags = (s) => decode(String(s).replace(/<[^>]+>/g, '')).replace(/[ \t\r\n]+/g, ' ').trim();
const pngSize = (file) => { const b = fs.readFileSync(file); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };
const num = (n) => n.toLocaleString('en-US');
const pageUrl = (slug) => `${SITE_URL}/${slug}/`;

// Links to a sibling article's Medium or LinkedIn copy point at its page on this site instead:
// relative on the page itself, absolute in anything copied for use elsewhere.
const ARTICLE_URLS = new Map(ON_SITE.flatMap((x) => [x.medium, x.linkedin].filter(Boolean).map((u) => [u.replace(/\/+$/, ''), x.slug])));
const siblingSlug = (url) => ARTICLE_URLS.get(url.replace(/[?#].*$/, '').replace(/\/+$/, ''));
const linkFor = (url, mode) => {
  const slug = siblingSlug(url);
  if (!slug) return url;
  return mode === 'copy' || mode === 'mirror' ? pageUrl(slug) : `../${slug}/`;
};

// The markdown in these articles is simple: headings, paragraphs, "- " lists, one image line,
// **bold**, *italic*, `code` and [links](url). Same converter as the source build scripts.
const inline = (s, a = {}, mode = 'page') => {
  let h = esc(s)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, text, url) => `<a href="${attr(linkFor(decode(url), mode))}">${text}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
  for (const [text, url] of a.autolink ?? []) {
    const re = new RegExp(`\\b${text.replace(/\./g, '\\.')}\\b(?![^<]*<\\/a>)`, 'g');
    h = h.replace(re, `<a href="${url}">${text}</a>`);
  }
  return h;
};
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/`([^`]+)`/g, '$1');

// Alt text and captions come from the existing copy page, so they stay verbatim.
function readSourcePage(a) {
  const html = fs.readFileSync(path.join(a.dir, a.sourceHtml), 'utf8');
  const byWidth = { 1920: 'cover-linkedin-1920x1080.png', 1500: 'cover-medium-1500x750.png', 1400: 'numbers-1400.png' };
  const figures = {};
  for (const m of html.matchAll(/<figure\b([^>]*)>\s*<img\b([^>]*)>([\s\S]*?)<\/figure>/g)) {
    const [, figAttrs, imgAttrs, rest] = m;
    const file = /data-image="([^"]+)"/.exec(figAttrs)?.[1] ?? byWidth[/\bwidth="(\d+)"/.exec(imgAttrs)?.[1]];
    const alt = /\balt="([^"]*)"/.exec(imgAttrs)?.[1];
    const cap = /<figcaption>([\s\S]*?)<\/figcaption>/.exec(rest)?.[1];
    if (!file || alt === undefined) throw new Error(`${a.sourceHtml}: a figure without a known image or alt text`);
    figures[file] = { alt: decode(alt), caption: cap ? stripTags(cap) : '' };
  }
  return { figures };
}

// A carried article's page, read back for the home page and the lists.
function readBuiltPage(a) {
  const html = fs.readFileSync(path.join(DOCS, a.slug, 'index.html'), 'utf8');
  const pick = (re, what) => {
    const m = re.exec(html);
    if (!m) throw new Error(`${a.slug}: cannot read the ${what} back from docs/${a.slug}/index.html`);
    return m[1];
  };
  const coverUrl = pick(/<meta property="og:image" content="([^"]+)">/, 'cover');
  return {
    ...a,
    title: stripTags(pick(/<h1 id="story-title">([\s\S]*?)<\/h1>/, 'title')),
    subtitle: stripTags(pick(/<p class="dek" id="story-dek">([\s\S]*?)<\/p>/, 'subtitle')),
    minutes: Number(pick(/<span>(\d+) min read<\/span>/, 'read time')),
    words: Number(pick(/<span>([\d,]+) words<\/span>/, 'word count').replace(/,/g, '')),
    cover: {
      file: decode(coverUrl).split('/').pop(),
      alt: decode(pick(/<meta property="og:image:alt" content="([^"]*)">/, 'cover alt text')),
      w: Number(pick(/<meta property="og:image:width" content="(\d+)">/, 'cover width')),
      h: Number(pick(/<meta property="og:image:height" content="(\d+)">/, 'cover height')),
    },
  };
}
const carried = Object.fromEntries(CARRIED.map((a) => [a.slug, readBuiltPage(a)]));

// --- per-article build ------------------------------------------------------------------------
// What has to survive the wipe -- carried pages and, without the fonts' source folder, the fonts --
// is copied aside first.
const fontSrc = path.join(desktop, 'selfawarewriting-article', 'src');
const keep = [...CARRIED.map((a) => a.slug), ...(fs.existsSync(fontSrc) ? [] : [path.join('assets', 'fonts')])];
const aside = keep.length ? fs.mkdtempSync(path.join(os.tmpdir(), 'articles-docs-')) : null;
for (const p of keep) fs.cpSync(path.join(DOCS, p), path.join(aside, p), { recursive: true });
fs.rmSync(DOCS, { recursive: true, force: true });
fs.mkdirSync(path.join(DOCS, 'assets', 'fonts'), { recursive: true });
fs.writeFileSync(path.join(DOCS, '.nojekyll'), '');
fs.writeFileSync(path.join(DOCS, 'CNAME'), `${SITE_HOST}\n`);

/*
 * A tab icon per page, in that page's own colours.
 *
 * Lines of writing: three full and one short, which is what the end of a paragraph looks like from
 * far enough away to be a shape rather than words. Every article already has a token set, so the
 * icon is drawn from the same two colours the page itself uses in the dark -- its accent on its
 * background -- and an article nobody has themed yet gets the site's indigo.
 *
 * One icon for the whole site was the first try, and it made every tab identical, which is the one
 * job a favicon has. It is written beside each page instead of into assets/, so the link is a bare
 * "icon.svg" that is right at the root and one folder down without knowing which it is.
 */
function iconSvg(key) {
  const t = (TOKENS[key] ?? TOKENS.index).dark;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" role="img" aria-label="Articles">
  <rect width="16" height="16" rx="3.5" fill="${t.bg}"/>
  <g fill="${t.accent}">
    <rect x="3" y="4.1" width="10" height="1.9" rx="0.95"/>
    <rect x="3" y="7.05" width="10" height="1.9" rx="0.95"/>
    <rect x="3" y="10" width="10" height="1.9" rx="0.95"/>
  </g>
  <rect x="3" y="12.95" width="5.6" height="1.9" rx="0.95" fill="${t.accent}" opacity="0.55"/>
</svg>
`;
}
/*
 * An article's own logo when it has one, the tinted lines when it does not.
 *
 * Colour alone was not enough: the point of a tab icon is that a glance tells you WHICH article,
 * and four indigo paragraphs in four tabs do not. The projects have marks already -- the lab's
 * cube, the ledger's board -- but they live in those projects, and the covers here only have them
 * painted into a PNG. src/icons/<slug>.svg is where one is dropped for this site to use; anything
 * without one keeps the lines in its own accent, which still beats every tab looking the same.
 */
/*
 * The article's own project logo when there is one, the tinted lines when there is not.
 *
 * The logos are the portfolio's set (its public/logos/), which is where a project's mark already
 * lives -- so these are the real ones rather than anything drawn here. Two of them are PNG, so the
 * file name is not always icon.svg and the <link> has to say which; both sides read it from here,
 * which is why this returns the name instead of hard-coding it in two places.
 */
function iconFor(slug) {
  for (const [ext, type] of [['svg', 'image/svg+xml'], ['png', 'image/png']]) {
    const src = path.join(here, 'src', 'icons', `${slug}.${ext}`);
    if (fs.existsSync(src)) return { src, file: `icon.${ext}`, type };
  }
  return null;
}
const iconLinkFor = (slug) => {
  const own = iconFor(slug);
  return own ? { file: own.file, type: own.type } : { file: 'icon.svg', type: 'image/svg+xml' };
};
const writeIcon = (dir, key, slug = key) => {
  const own = iconFor(slug);
  if (own) { fs.copyFileSync(own.src, path.join(dir, own.file)); return; }
  fs.writeFileSync(path.join(dir, 'icon.svg'), iconSvg(key));
};

/** The same lines, inline and in currentColor, for the page itself rather than the tab. */
/*
 * The portfolio's own mark, not a second one invented here.
 *
 * This site is one of Edgaras's, linked from that one and linking back, so the name in the header
 * should carry the mark that is already his: EN with the accent square, from
 * edgarasneverdauskas.com's LogoMark. Drawn rather than imported because it is a text mark, and
 * the letters have to be set in whatever font THIS site loads -- an SVG copied across would ask
 * for a font that is not here. The square keeps the accent colour, so it follows the theme.
 */
const markSvg = (cls = 'mark') => `<svg class="${cls}" viewBox="0 0 38 24" aria-hidden="true" focusable="false"><text x="0" y="19.3" font-family="var(--f-ui), ui-sans-serif, system-ui, sans-serif" font-weight="700" font-size="21" fill="currentColor">EN</text><rect x="30.1" y="12.8" width="6.5" height="6.5" rx="1.2" fill="var(--accent)"/></svg>`;
writeIcon(DOCS, 'index');

for (const f of ['dm-sans-latin.woff2', 'eb-garamond-latin.woff2', 'eb-garamond-latin-italic.woff2']) {
  fs.copyFileSync(path.join(fs.existsSync(fontSrc) ? fontSrc : path.join(aside, 'assets', 'fonts'), f), path.join(DOCS, 'assets', 'fonts', f));
}
for (const a of CARRIED) fs.cpSync(path.join(aside, a.slug), path.join(DOCS, a.slug), { recursive: true });
if (aside) fs.rmSync(aside, { recursive: true, force: true });
const fontFaces = `@font-face { font-family: 'DM Sans'; font-style: normal; font-weight: 100 1000; font-display: swap; src: url(fonts/dm-sans-latin.woff2) format('woff2'); }
@font-face { font-family: 'EB Garamond'; font-style: normal; font-weight: 400 800; font-display: swap; src: url(fonts/eb-garamond-latin.woff2) format('woff2'); }
@font-face { font-family: 'EB Garamond'; font-style: italic; font-weight: 400 800; font-display: swap; src: url(fonts/eb-garamond-latin-italic.woff2) format('woff2'); }`;
fs.writeFileSync(path.join(DOCS, 'assets', 'site.css'),
  `/* Generated by build.mjs from src/site.css. Edit the source, then run: node build.mjs */\n${fontFaces}\n${tokenCss}\n${fs.readFileSync(path.join(here, 'src', 'site.css'), 'utf8')}`);
fs.copyFileSync(path.join(here, 'src', 'site.js'), path.join(DOCS, 'assets', 'site.js'));

// Titles first, so each page can link to the others by name.

const TITLES = Object.fromEntries(ARTICLES.map((a) => {
  const firstLine = fs.readFileSync(path.join(a.dir, 'article.md'), 'utf8').replace(/\r/g, '').split('\n', 1)[0];
  if (!firstLine.startsWith('# ')) throw new Error(`${a.slug}: article.md must start with "# Title"`);
  return [a.slug, plain(firstLine.slice(2))];
}).concat(CARRIED.map((a) => [a.slug, carried[a.slug].title])));
const built = [];

// Thumbnails for the "More build stories" cards: one per listed story, from its Medium cover.
const coverOf = (a) => path.join(isReady(a) ? a.dir : path.join(DOCS, a.slug), 'cover-medium-1500x750.png');
const thumbs = await ensureThumbs(LISTED.map((a) => ({ slug: a.slug, file: coverOf(a) })), path.join(here, 'src', 'thumbs'));
fs.mkdirSync(path.join(DOCS, 'assets', 'thumbs'), { recursive: true });
for (const name of Object.values(thumbs.names)) fs.copyFileSync(path.join(here, 'src', 'thumbs', name), path.join(DOCS, 'assets', 'thumbs', name));
// Dated versions of one story (editions): the newest is the article's own folder; each older one
// lives in editions/<id>/ with its own text and pictures, is built first into docs/<slug>/<id>/
// the same way, and then set into the newest page under a date choice (see editionsMerge).
const withEditions = (a) => [
  ...(a.editions ?? []).filter((e) => !e.current).map((e) => ({ ...a, ...(e.set ?? {}), dir: path.join(a.dir, e.dir), editions: null, editionOf: a, edition: e, out: path.join(DOCS, a.slug, e.id) })),
  a,
];
for (const a of ARTICLES.flatMap(withEditions)) {
  const out = a.out ?? path.join(DOCS, a.slug);
  fs.mkdirSync(out, { recursive: true });
  const src = readSourcePage(a);

  // images: every PNG the folder has for this story, with verbatim alt text and captions
  // in the order a reader meets them: the covers, then each picture where the article places it
  // (it was the order of IMAGE_LABELS, so the kit's list did not follow the story)
  const storyText = fs.readFileSync(path.join(a.dir, 'article.md'), 'utf8');
  const placeOf = (f) => (f.startsWith('cover-') ? -1 : (storyText.indexOf('](' + f + ')') + 1 || Infinity));
  const inStoryOrder = Object.keys(IMAGE_LABELS).filter((f) => fs.existsSync(path.join(a.dir, f))).sort((x, y) => placeOf(x) - placeOf(y));
  // screens/: phone screenshots the [game] cards step through; copied as they are
  const screensDir = path.join(a.dir, 'screens');
  if (fs.existsSync(screensDir)) {
    fs.mkdirSync(path.join(out, 'screens'), { recursive: true });
    for (const f of fs.readdirSync(screensDir)) fs.copyFileSync(path.join(screensDir, f), path.join(out, 'screens', f));
  }
  // dash/: the pictures a [dash] piece switches between; copied as they are
  const dashDir = path.join(a.dir, 'dash');
  if (fs.existsSync(dashDir)) {
    fs.rmSync(path.join(out, 'dash'), { recursive: true, force: true });
    fs.mkdirSync(path.join(out, 'dash'), { recursive: true });
    for (const f of fs.readdirSync(dashDir)) fs.copyFileSync(path.join(dashDir, f), path.join(out, 'dash', f));
  }
  const images = inStoryOrder.map((file) => {
    fs.copyFileSync(path.join(a.dir, file), path.join(out, file));
    let from = src.figures[file];
    // SAW and CSS 3D Lab: the LinkedIn cover is the same design as the Medium cover, and the
    // source page gives it no text of its own, so it carries the Medium cover's alt and caption.
    if (!from && file === 'cover-linkedin-1920x1080.png' && src.figures['cover-medium-1500x750.png']) {
      from = src.figures['cover-medium-1500x750.png'];
    }
    if (!from) throw new Error(`${a.slug}: no alt text for ${file} in ${a.sourceHtml}`);
    const caption = a.captions?.[file] ?? from.caption;
    if (!caption) throw new Error(`${a.slug}: no caption for ${file}`);
    if (from.alt.length > 500) throw new Error(`${a.slug}: ${file} alt text is over Medium's 500 characters`);
    const { w, h } = pngSize(path.join(a.dir, file));
    // the key is what the copy buttons and the kit address an image by, so it is the file's own
    // name; `numbers` keeps its old key, which older pages and their anchors already use
    const key = file.split('-')[0] === 'cover' ? file.replace(/-\d.*$/, '')
      : file === 'numbers-1400.png' ? 'numbers' : file.replace(/-\d+\.png$/, '');
    // IMAGE_LABELS is shared by every article, and one filename can mean different pictures in
    // two of them: numbers-1400.png is a numbers card in the J.A.R.V.I.S. story and a contact
    // sheet of a bookshelf in the ledger one. An article may name its own, the same way it may
    // give its own caption.
    const label = a.labels?.[file] ?? IMAGE_LABELS[file];
    // imageLinks: a picture of several things in a row, each part a link to where the story tells it
    const narrow = a.narrowPictures?.[file];
    if (narrow) fs.copyFileSync(path.join(a.dir, narrow), path.join(out, narrow));
    return { file, key, label, alt: from.alt, caption, w, h, bare: !!a.bareFigures, links: a.imageLinks?.[file], maxW: a.figureWidths?.[file], narrow: narrow && { file: narrow, ...pngSize(path.join(a.dir, narrow)) } };
  });
  const img = Object.fromEntries(images.map((i) => [i.file, i]));
  const cover = img['cover-medium-1500x750.png'];
  const numbers = img['numbers-1400.png'];

  // the article
  const md = fs.readFileSync(path.join(a.dir, 'article.md'), 'utf8').replace(/\r/g, '');
  const blocks = md.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  if (!blocks[0].startsWith('# ') || !/^\*.*\*$/.test(blocks[1])) throw new Error(`${a.slug}: article.md must start with "# Title" and an *italic subtitle*`);
  const title = plain(blocks[0].slice(2));
  const subtitle = plain(blocks[1].slice(1, -1));
  const words = md.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/^(>\s?|\[(numbers|time[^\]]*)\]\s*$)/gm, ' ')
    .replace(/[#*`\[\]|]|\(http[^)]*\)/g, ' ').split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 230));

  // The page gets figures; the copy for other editors gets a bold line with the image's address,
  // caption and alt text, since pasted images don't travel.
  const marker = (i) => `<p><strong>[Image: ${esc(pageUrl(a.slug) + i.file)} Caption: ${esc(i.caption)} Alt text: ${esc(i.alt)}]</strong></p>`;
  let page = [];
  let mirror = [];
  let copy = [`<h1>${inline(blocks[0].slice(2), a, 'copy')}</h1>`, `<p><em>${inline(blocks[1].slice(1, -1), a, 'copy')}</em></p>`];
  if (a.coverInCopy && cover) copy.push(marker(cover));
  let numbersPlaced = false;
  let placed = new Set(); // every picture that is not a cover has to be placed somewhere
  const both = (render) => { page.push(render('page')); mirror.push(render('mirror')); copy.push(render('copy')); };
  const pushNumbers = () => { if (!numbers || numbersPlaced) return; page.push(figure(numbers)); mirror.push(figure(numbers)); copy.push(marker(numbers)); numbersPlaced = true; };
  let keyPrefix = ''; // a version tab places the same picture again, under its own ids
  const renderBlock = (b, j, rest) => {
    // Two heading levels, because one stopped being enough once a story went past about
    // eight thousand words: ## is a part, ### is a section inside it. Order matters -- ###
    // has to be tested first, since '### x'.startsWith('## ') is also true.
    if (b.startsWith('### ')) both((m) => `<h3>${inline(b.slice(4), a, m)}</h3>`);
    // An act opens a part: 'Act one: the title' becomes a label and a title on the page, so the
    // three acts read as a different kind of heading from the sections. A paste (copy) keeps the
    // plain line, since Medium and the rest cannot style it.
    else if (b.startsWith('## ')) both((m) => {
      const act = m !== 'copy' && /^Act ([a-z]+):\s*(.+)$/i.exec(b.slice(3));
      // the title stands on its own under the label, so it starts with a capital
      const title = act ? act[2].charAt(0).toUpperCase() + act[2].slice(1) : '';
      return act ? `<h2 class="act"><span class="act__n">Act ${act[1]}</span><span class="act__t">${inline(title, a, m)}</span></h2>` : `<h2>${inline(b.slice(3), a, m)}</h2>`;
    });
    else if (b.startsWith('![')) {
      // ![alt](file.png): any picture the folder has for this story, placed where the line is
      const file = /\(([^)]+)\)/.exec(b)?.[1];
      const base = file && img[file];
      if (!base) throw new Error(`${a.slug}: unknown image line ${b}`);
      if (base === numbers) { pushNumbers(); return; }
      const im = keyPrefix ? { ...base, key: keyPrefix + base.key } : base;
      if (placed.has(im.file)) throw new Error(`${a.slug}: ${im.file} is placed twice`);
      placed.add(im.file);
      page.push(figure(im)); mirror.push(figure(im)); copy.push(marker(im));
    } else if (b.startsWith('[game ')) both((m) => gameCard(b, a, m));
    else if (b.startsWith('[bars ')) both((m) => barChart(b, a, m));
    else if (b.startsWith('[stages ')) both((m) => stagesChart(b, a, m));
    else if (b.startsWith('[split ')) both((m) => splitChart(b, a, m));
    else if (b.startsWith('[flow ')) both((m) => flowChart(b, a, m));
    else if (b.startsWith('[dash')) both((m) => dashPiece(b, a, m));
    else if (b.startsWith('[numbers]')) both((m) => {
      // A row of figures to land on: "614 | commits, none pushed" per line. The page draws cards;
      // the paste copy is a plain list, since a grid does not survive being pasted anywhere.
      const rows = b.split('\n').slice(1).map((l) => l.split('|').map((s) => s.trim()));
      if (m === 'copy') return `<ul>\n${rows.map(([n, w]) => `<li><strong>${inline(n, a, m)}</strong> — ${inline(w, a, m)}</li>`).join('\n')}\n</ul>`;
      return `<ul class="figs">\n${rows.map(([n, w]) => `<li><b>${inline(n, a, m)}</b><span>${inline(w, a, m)}</span></li>`).join('\n')}\n</ul>`;
    });
    else if (b.startsWith('[time')) both((m) => {
      // A run of times that would otherwise be a paragraph nobody reads: "10:23 | what happened".
      // The first line may name the day, as [time Monday morning].
      const [head, ...rows] = b.split('\n');
      const when = /^\[time\s+([^\]]+)\]/.exec(head)?.[1] ?? null;
      const items = rows.map((l) => l.split('|').map((s) => s.trim()));
      if (m === 'copy') return `${when ? `<p><strong>${esc(when)}</strong></p>\n` : ''}<ul>\n${items.map(([t, w]) => `<li><strong>${inline(t, a, m)}</strong> — ${inline(w, a, m)}</li>`).join('\n')}\n</ul>`;
      return `<ul class="tl">\n${when ? `<li class="tl-day">${esc(when)}</li>\n` : ''}${items.map(([t, w]) => `<li><time>${inline(t, a, m)}</time><span>${inline(w, a, m)}</span></li>`).join('\n')}\n</ul>`;
    });
    else if (b.startsWith('> ')) both((m) => {
      // A quoted message: every line starts with >, and a final line opening with an em dash says
      // who said it and when. Medium, LinkedIn and Substack all turn a pasted blockquote into
      // their own quote block, so the copy carries the same element the page does.
      const lines = b.split('\n').map((l) => l.replace(/^>\s?/, ''));
      const who = lines.at(-1).startsWith('— ') ? lines.pop().slice(2) : null;
      const said = `<p>${inline(lines.join(' '), a, m)}</p>`;
      return `<blockquote class="say">\n${said}${who ? `\n<p class="who">${inline(who, a, m)}</p>` : ''}\n</blockquote>`;
    });
    // a Markdown table: header row, alignment row (---: is right-aligned), then rows
    else if (b.startsWith('|')) both((m) => {
      const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const [head, align, ...rows] = b.split('\n');
      const al = cells(align).map((c) => (/:$/.test(c) ? ' class="num"' : ''));
      const th = cells(head).map((c, k) => `<th${al[k]}>${inline(c, a, m)}</th>`).join('');
      // a short cell after the first (a date, a number) stays on one line, so "Sun 20, 20:55" never splits
      const td = (c, k) => (k > 0 && !al[k] && c.length <= 16 ? ' class="nw"' : al[k]);
      // each cell carries its column's name, so on a narrow screen a row can be drawn as a card
      const names = cells(head).map((c) => esc(plain(c)));
      const tr = rows.map((r) => '<tr>' + cells(r).map((c, k) => `<td${td(c, k)}${m === 'copy' ? '' : ` data-label="${names[k]}"`}>${inline(c, a, m)}</td>`).join('') + '</tr>').join('\n');
      return `<div class="table-wrap"><table>\n<thead><tr>${th}</tr></thead>\n<tbody>\n${tr}\n</tbody>\n</table></div>`;
    });
    else if (b.startsWith('- ')) both((m) => `<ul>\n${b.split('\n').map((l) => `<li>${inline(l.replace(/^- /, ''), a, m)}</li>`).join('\n')}\n</ul>`);
    else if (j === rest.length - 1 && a.closeNote !== false) both((m) => `<p class="close">${a.closeEm ? `<em>${inline(b, a, m)}</em>` : inline(b, a, m)}</p>`);
    // a fenced code block: kept as written, never run through inline(), so its backticks do not
    // leak into the page (the d00ed98 block in the ledger article rendered as ``<code>…</code>``)
    // On the page it gets a bar with its language and a Copy button; the paste copy stays plain.
    else if (b.startsWith('```')) both((m) => (m === 'copy' ? `<pre><code>${esc(b.replace(/^```[^\n]*\n?/, '').replace(/\n?```$/, ''))}</code></pre>` : codeBlock(b)));
    else both((m) => `<p>${inline(b, a, m)}</p>`);
    if (a.numbersAfter?.test(b)) pushNumbers();
  };
  blocks.slice(2).forEach(renderBlock);
  if (numbers && !numbersPlaced) throw new Error(`${a.slug}: the numbers card has no place in the article`);
  const placedAnywhere = new Set(placed); // a picture may live in one version tab only

  // Other versions of the same story, each a tab on this page: the same renderer, its own ids.
  // The share kit and the copy buttons stay with the main version (article.md).
  const main = { page, mirror, copy };
  const versions = (a.versions ?? []).map((v) => {
    if (v.main) return { ...v, main: true, title, subtitle, words, minutes };
    const vmd = fs.readFileSync(path.join(a.dir, v.file), 'utf8').replace(/\r/g, '');
    const vb = vmd.split(/\n{2,}/).map((x) => x.trim()).filter(Boolean);
    if (!vb[0].startsWith('# ') || !/^\*.*\*$/.test(vb[1])) throw new Error(`${a.slug}: ${v.file} must start with "# Title" and an *italic subtitle*`);
    page = []; mirror = []; placed = new Set(); keyPrefix = v.id + '-';
    copy = [`<h1>${inline(vb[0].slice(2), a, 'copy')}</h1>`, `<p><em>${inline(vb[1].slice(1, -1), a, 'copy')}</em></p>`];
    vb.slice(2).forEach(renderBlock);
    placed.forEach((f) => placedAnywhere.add(f));
    const vw = vmd.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/[#*`\[\]|]|\((#|http)[^)]*\)/g, ' ').split(/\s+/).filter(Boolean).length;
    return { ...v, title: plain(vb[0].slice(2)), subtitle: plain(vb[1].slice(1, -1)), words: vw, minutes: Math.max(1, Math.round(vw / 230)), body: page.join('\n'),
      // for the share kit: what the copy buttons give while this tab is open; a #tab link becomes absolute
      richHtml: copy.join('\n').replace(/href="#([a-z-]+)"/g, `href="${pageUrl(a.slug)}#$1"`),
      md: vmd.replace(/\]\(#([a-z-]+)\)/g, `](${pageUrl(a.slug)}#$1)`).replace(/\]\(([a-z0-9-]+\.png)\)/g, `](${pageUrl(a.slug)}$1)`).trim() };
  });
  ({ page, mirror, copy } = main); keyPrefix = '';
  const unplaced = images.filter((i) => !i.file.startsWith('cover-') && i !== numbers && !placedAnywhere.has(i.file));
  if (unplaced.length) throw new Error(`${a.slug}: no place in the article for ${unplaced.map((i) => i.file).join(', ')}`);

  // The Markdown copy: sibling-article links and the image point at this site, absolutely.
  const mdCopy = md
    .replace(/\]\(#([a-z-]+)\)/g, `](${pageUrl(a.slug)}#$1)`)
    .replace(/\]\((https?:[^)\s]+)\)/g, (m, url) => `](${linkFor(url, 'copy')})`)
    .replace(/\]\(([a-z0-9-]+\.png)\)/g, `](${pageUrl(a.slug)}$1)`);

  // share texts: only the files that exist; a file may hold a short and a longer version
  const shares = [];
  for (const [file, label] of SHARE_FILES) {
    const p = path.join(a.dir, file);
    if (!fs.existsSync(p)) continue;
    const text = fs.readFileSync(p, 'utf8').replace(/\r/g, '').trim().replaceAll('[article link]', pageUrl(a.slug));
    const two = /^SHORT VERSION\s*\n([\s\S]*?)\n\s*LONGER VERSION\s*\n([\s\S]*)$/.exec(text);
    const id = file.replace(/-post\.txt$/, '');
    if (two) {
      shares.push({ id: `${id}-short`, label: `${label}, short`, file, text: two[1].trim() });
      shares.push({ id: `${id}-long`, label: `${label}, longer`, file, text: two[2].trim() });
    } else shares.push({ id, label, file, text });
  }

  const info = { ...a, title, subtitle, words, minutes, cover, images, shares, versionList: versions };
  if (!a.editionOf) built.push(info);

  const kitData = JSON.stringify({ richHtml: copy.join('\n').replace(/href="#([a-z-]+)"/g, `href="${pageUrl(a.slug)}#$1"`), versions: Object.fromEntries(versions.filter((v) => !v.main).map((v) => [v.id, { title: v.title, richHtml: v.richHtml, md: v.md }])) }).replace(/</g, '\\u003c');
  if (a.editionOf) { fs.writeFileSync(path.join(out, 'edition.html'), articlePage(info, page.join('\n'), mdCopy, kitData)); continue; }
  fs.writeFileSync(path.join(out, 'index.html'), a.editions ? editionsMerge(info, articlePage(info, page.join('\n'), mdCopy, kitData), out) : articlePage(info, page.join('\n'), mdCopy, kitData));
  writeIcon(out, info.theme ?? info.slug, info.slug);
  if (SYNC_PROJECTS && a.mirrorDir) syncProjectArticle(info, mirror.join('\n'), mdCopy, kitData);
}

/*
 * A carried page's own "More build stories" is redrawn as well.
 *
 * Its list was written when it was last built from source, so a story added since -- on this
 * machine or any other -- never showed up under it. The block is the build's own markup, so it is
 * found by its marker and replaced with the same list every built page gets; the rest of the page
 * stays as it was committed.
 */
for (const a of CARRIED) {
  const file = path.join(DOCS, a.slug, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const re = new RegExp(`<nav class="more" aria-labelledby="more-${a.slug}">[\\s\\S]*?</nav>`);
  if (!re.test(html)) throw new Error(`${a.slug}: no "More build stories" block to update in docs/${a.slug}/index.html`);
  let out = html.replace(re, () => moreNav(a, LISTED));
  // The header's right side, for the same reason: a page carried from before Posts existed still
  // gets the link to it, and the theme switch beside it is the build's current markup.
  const headEnd = /(<header class="site-head">[\s\S]*?)(?:<div class="head-end">[\s\S]*?<\/button><\/div>|<button type="button" class="theme-switch"[\s\S]*?<\/button>)(\s*<\/header>)/;
  if (!headEnd.test(out)) throw new Error(`${a.slug}: no header theme switch to update in docs/${a.slug}/index.html`);
  out = out.replace(headEnd, (_, start, end) => `${start}<div class="head-end"><a class="head-link" href="${POSTS_URL}/">Posts</a>${themeSwitchHtml()}</div>${end}`);
  fs.writeFileSync(file, out);
}

// the home page and the sitemap: every listed story, built here or carried, in home-page order
const listed = LISTED.map((a) => built.find((b) => b.slug === a.slug) ?? carried[a.slug]);
fs.writeFileSync(path.join(DOCS, 'index.html'), indexPage(listed));
fs.writeFileSync(path.join(DOCS, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[{ u: `${SITE_URL}/` }, ...listed.map((a) => ({ u: pageUrl(a.slug), mod: a.updated ? isoDay(a.updated) : null }))].map(({ u, mod }) => `  <url><loc>${u}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(DOCS, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
for (const f of [path.join(DOCS, 'index.html'), ...fs.readdirSync(DOCS, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => path.join(DOCS, d.name, 'index.html'))]) {
  if (!fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, 'utf8'); const k = keepLastPair(h).replace(/(<header class="index-head">[\s\S]*?<p class="kicker">[^<]*)<span class="nw">([^<]*)<\/span>/, '$1$2'); if (k !== h) fs.writeFileSync(f, k);
}

// No word alone on the last line of a paragraph or list item: the last two words are held together
// (also across a hyphen, which text-wrap: pretty does not prevent). Web addresses and long pairs are left free.
// Text in scripts, pre and textarea is not touched; running it twice changes nothing.
// (The list header's kicker lays out as inline-flex, so the pass takes its span back out there.)
function keepLastPair(html) {
  return html.split(/(<script[\s\S]*?<\/script>|<pre[\s\S]*?<\/pre>|<textarea[\s\S]*?<\/textarea>)/).map((part, i) => i % 2 ? part
    : part.replace(/(\s)([^\s<>]+) ([^\s<>]+)((?:<\/(?:em|strong|b|i|a)>)*<\/(?:p|li)>)/g, (m, sp, a, b, end) => (a + b).length > 28 || /[/@]|\.com|https?:/.test(a + b) ? m : `${sp}<span class="nw">${a} ${b}</span>${end}`)).join('');
}


// --- templates --------------------------------------------------------------------------------
function head({ pageKey, slug = pageKey, title, description, image, imageAlt, imageW, imageH, url, canonical = url, type, fontsLink, base, counted = false, noindex = false, ld = null }) {
  return `<!doctype html>
<html lang="en" data-page="${pageKey}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${attr(description)}">
<meta name="author" content="${AUTHOR}">${noindex ? `
<meta name="robots" content="noindex">` : ''}
<meta name="color-scheme" content="light dark">
<script>try{var t=localStorage.getItem('articles-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="canonical" href="${attr(canonical)}">${ld ? `
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
<meta property="og:type" content="${type}">
<meta property="og:url" content="${attr(url)}">
<meta property="og:site_name" content="Articles — ${AUTHOR}">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:image" content="${attr(image)}">
<meta property="og:image:alt" content="${attr(imageAlt)}">${imageW && imageH ? `
<meta property="og:image:width" content="${imageW}">
<meta property="og:image:height" content="${imageH}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(description)}">
<meta name="twitter:image" content="${attr(image)}">
<meta name="twitter:image:alt" content="${attr(imageAlt)}">
<link rel="icon" href="${iconLinkFor(slug).file}" type="${iconLinkFor(slug).type}">
${fontsLink ? `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="${attr(fontsLink)}">\n` : ''}<link rel="stylesheet" href="${base}assets/site.css">
<script src="${base}assets/site.js" defer></script>
${counted ? `<script data-goatcounter="${ANALYTICS}" async src="https://gc.zgo.at/count.js"></script>
` : ''}</head>`;
}

/*
 * One button, not three.
 *
 * Auto / Light / Dark took a pill the width of the name beside it and spent it saying two things
 * you are not choosing. This cycles Auto -> Light -> Dark and shows only where you are; the words
 * stay in the accessible name and the tooltip, where a screen reader still reads them and a
 * pointer still finds them. JavaScript unhides it, as before: with none, the page follows the
 * system and there is no control promising otherwise.
 */
function themeSwitchHtml() { return `<button type="button" class="theme-switch" data-theme-cycle hidden aria-label="Colour theme: following the system. Click for light." title="Colour theme: following the system. Click for light.">
      <svg class="ti ti-system" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
      <svg class="ti ti-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      <svg class="ti ti-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
    </button>`; }

/*
 * A game card: the game on a phone, a short guide that steps through its screens, and a real link
 * to play it. In the article:
 *   [game chime]
 *   name | Chime Rush 40
 *   kind | Slot · 40 lines
 *   url | https://chimerush40.edgarasneverdauskas.com/
 *   color | #e0a526
 *   screen | chime-1.jpg | Set your bet and press Start.
 * Each step is a button that shows its screen; the screens also swipe. A paste (copy) gets the
 * name, the kind and the link, since a guide like this doesn't survive being pasted anywhere.
 */
/* A bar chart you can switch between measures:
 *   [bars Title]
 *   metrics | Claude, hours (estimate) | My messages | ...
 *   Lilac Lantern | #9b7bff | 35.9 | 43 | ...      (a value is shown as typed; its number sets the bar)
 *   note | Where the numbers come from.
 * The bars re-sort for each measure. A paste gets nothing: the same numbers follow as a table. */
function barChart(b, a, mode) {
  if (mode === 'copy') return '';
  const [head, ...lines] = b.split('\n');
  const title = head.slice(6, -1).trim();
  const cells = (l) => l.split('|').map((s) => s.trim());
  const metrics = cells(lines.find((l) => l.startsWith('metrics |'))).slice(1);
  const note = lines.find((l) => l.startsWith('note |'))?.slice(6).trim();
  const rows = lines.filter((l) => !/^(metrics|note) \|/.test(l)).map(cells);
  for (const r of rows) if (r.length !== metrics.length + 2) throw new Error(`${a.slug}: bar row "${r[0]}" needs a colour and ${metrics.length} values`);
  const n = (s) => parseFloat(s.replace(/[^0-9.]/g, '')) || 0;
  const uid = 'bars-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const tabs = metrics.map((m, k) => `<button type="button" data-metric="${k}" aria-pressed="${k === 0}">${esc(m)}</button>`).join('');
  const bars = rows.map(([name, color, ...v]) => `<li style="--c:${attr(color)}" data-v="${attr(v.map(n).join(','))}" data-t="${attr(v.join('|'))}"><span class="bar-name">${esc(name)}</span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-val">${esc(v[0])}</span></li>`).join('');
  return `<figure class="bars" id="${uid}">
  <figcaption class="bars-title">${esc(title)}</figcaption>
  <div class="bars-tabs" role="group" aria-label="Measure to show">${tabs}</div>
  <ol class="bars-list">${bars}</ol>
  ${note ? `<p class="bars-note">${inline(note, a, mode)}</p>` : ''}
</figure>`;
}

// lines of a block as arrays of cells, by their first word: "row | a | b" → rows.row = [[a, b], ...]
function blockLines(b) {
  const [head, ...lines] = b.split('\n');
  const by = {};
  for (const l of lines) { const [k, ...v] = l.split('|').map((s) => s.trim()); (by[k] ??= []).push(v); }
  return { title: head.replace(/^\[[a-z]+ /, '').replace(/\]$/, '').trim(), by };
}
function blockId(kind, title) { return kind + '-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40); }

/* [stages Title] — bars on a week's axis; tap one to read it. A paste gets the table.
 *   axis | 0 | 178 | Sat 19, Sun 20, ...          (hours from the first day's midnight, and day labels)
 *   stage | Web games | #b0a8ff | 17.85 | Sat 17:51 | What it was | By Saturday
 *   note | ... */
function stagesChart(b, a, mode) {
  const { title, by } = blockLines(b);
  const [from, to, days] = by.axis[0]; const span = +to - +from;
  const stages = by.stage;
  if (mode === 'copy') return `<table><thead><tr><th>Stage</th><th>Started</th><th>What it was</th><th>By Saturday</th></tr></thead><tbody>${stages.map(([n, , , when, what, end]) => `<tr><td>${esc(n)}</td><td>${esc(when)}</td><td>${inline(what, a, mode)}</td><td>${inline(end, a, mode)}</td></tr>`).join('')}</tbody></table>`;
  const dl = days.split(',').map((s) => s.trim());
  const rows = stages.map(([n, c, at, when, what, end], k) => `<li style="--c:${attr(c)};--at:${((+at - +from) / span * 100).toFixed(2)}%"><button type="button" class="st-row" aria-expanded="${k === 0}" aria-controls="${blockId('st', title)}-${k}"><span class="st-head"><span class="st-name">${esc(n)}</span><span class="st-when">${esc(when)}</span></span><span class="st-track"><span class="st-bar"></span></span></button><div class="st-more" id="${blockId('st', title)}-${k}"${k === 0 ? '' : ' hidden'}><p><b>What it was.</b> ${inline(what, a, mode)}</p><p><b>By Saturday.</b> ${inline(end, a, mode)}</p></div></li>`).join('');
  return `<figure class="chart stages" id="${blockId('stages', title)}">
  <figcaption class="chart-title">${esc(title)}</figcaption>
  <p class="chart-hint">Tap a stage to read it.</p>
  <ol class="st-list">${rows}</ol>
  <div class="st-axis" aria-hidden="true">${dl.map((d, k) => `<span style="--at:${(k * 24 / span * 100).toFixed(2)}%">${esc(d)}</span>`).join('')}</div>
  ${by.note ? `<p class="chart-note">${inline(by.note[0].join('|'), a, mode)}</p>` : ''}
</figure>`;
}

/* [split Title] — one bar split into parts, and a list below it; tap a part to read it.
 *   part | 264 | passed | #7ee0b8 | detail      (the first part is the whole's main share)
 *   note | ... */
function splitChart(b, a, mode) {
  const { title, by } = blockLines(b);
  const parts = by.part; const total = parts.reduce((s, p) => s + +p[0], 0);
  if (mode === 'copy') return `<ul>${parts.map(([n, l, , d]) => `<li><strong>${esc(n)} ${inline(l, a, mode)}</strong>${d ? `: ${inline(d, a, mode)}` : ''}</li>`).join('')}</ul>`;
  const id = blockId('split', title);
  const seg = parts.map(([n, l, c], k) => `<button type="button" class="sp-seg" data-part="${k}" style="--c:${attr(c)};flex:${n} 0 0" aria-label="${attr(n + ' ' + l)}"><span>${+n / total > 0.12 ? `${esc(n)} ${esc(l)}` : esc(n)}</span></button>`).join('');
  const list = parts.map(([n, l, c, d], k) => `<li style="--c:${attr(c)}"><button type="button" class="sp-item" data-part="${k}" aria-pressed="false"><span class="sp-n">${esc(n)}</span><span class="sp-l">${inline(l, a, mode)}</span></button>${d ? `<p class="sp-d" hidden>${inline(d, a, mode)}</p>` : ''}</li>`).join('');
  return `<figure class="chart split" id="${id}">
  <figcaption class="chart-title">${esc(title)}</figcaption>
  <div class="sp-bar">${seg}</div>
  <ul class="sp-list">${list}</ul>
  ${by.note ? `<p class="chart-note">${inline(by.note[0].join('|'), a, mode)}</p>` : ''}
</figure>`;
}

/* [flow Title] — how the work moved, top to bottom. Tap a step to read it; the helpers' dots
 * light up by group.
 *   me | Me | 487 messages, to whichever chat | what it means
 *   chats | 9 long-running chats; up to 9 busy at once | Chime Rush 40, Nightcap, ...
 *   between | 637 | messages between chats
 *   group | 24 | #ffd166 | Christmas night | review passes over the escape game
 *   tools | 8,725 | shell commands
 *   note | ... */
function flowChart(b, a, mode) {
  const { title, by } = blockLines(b);
  const groups = by.group; const helpers = groups.reduce((s, g) => s + +g[0], 0);
  if (mode === 'copy') return '';
  const [me] = by.me; const [chatsLine, chatList] = by.chats[0];
  const dots = groups.flatMap(([n, c], k) => Array.from({ length: +n }, () => `<i style="--c:${attr(c)}" data-g="${k}"></i>`)).join('');
  const legend = groups.map(([n, c, when, what], k) => `<li style="--c:${attr(c)}"><button type="button" data-g="${k}" aria-pressed="false"><span class="fl-n">${esc(n)}</span><span><b>${esc(when)}</b> ${inline(what, a, mode)}</span></button></li>`).join('');
  return `<figure class="chart flow" id="${blockId('flow', title)}">
  <figcaption class="chart-title">${esc(title)}</figcaption>
  <div class="fl-step fl-me"><b>${esc(me[0])}</b><span>${inline(me[1], a, mode)}</span></div>
  <div class="fl-step"><ul class="fl-chats">${chatList.split(',').map((c) => `<li>${esc(c.trim())}</li>`).join('')}</ul><span class="fl-sub">${inline(chatsLine, a, mode)}</span></div>
  <div class="fl-step fl-pair">${by.between.map(([n, l]) => `<div><b>${esc(n)}</b><span>${inline(l, a, mode)}</span></div>`).join('')}</div>
  <div class="fl-step fl-helpers"><p><b>${helpers}</b> helper launches. Tap a group to light it up.</p><div class="fl-dots" aria-hidden="true">${dots}</div><ul class="fl-legend">${legend}</ul></div>
  <div class="fl-step fl-tools">${by.tools.map(([n, l]) => `<div><b>${esc(n)}</b><span>${inline(l, a, mode)}</span></div>`).join('')}</div>
  ${by.note ? `<p class="chart-note">${inline(by.note[0].join('|'), a, mode)}</p>` : ''}
</figure>`;
}

// [dash The arcade dashboard]: one screen of a program in several states, the way the game cards
// show a game's screens. A picture per game and stage, in dash/<game>-<stage>.webp; the games are
// buttons lying over the picture's own list, and the stages are the numbered steps below it.
//   size | 1920 | 1200                      start | jade-lattice | 1
//   step | To do | what you see             game | lilac-lantern | Lilac Lantern | left top width height (in %)
//   shot | lilac-lantern | 0 | alt text (one per game and step)
function dashPiece(b, a, mode) {
  const [head, ...lines] = b.split('\n');
  const title = /^\[dash\s+([^\]]+)\]/.exec(head)?.[1] ?? 'Pictures';
  const f = {}; const steps = []; const games = []; const shots = {};
  for (const l of lines) {
    const [k, ...v] = l.split('|').map((s) => s.trim());
    if (k === 'step') steps.push(v); else if (k === 'game') games.push(v); else if (k === 'shot') shots[`${v[0]}-${v[1]}`] = v.slice(2).join('|'); else f[k] = v;
  }
  const [W, H] = (f.size ?? []).map(Number);
  const [g0, s0] = f.start ?? [games[0]?.[0], '0'];
  if (!W || !H || !steps.length || !games.length) throw new Error(`${a.slug}: [dash] needs a size, steps and games`);
  for (const [g] of games) for (let s = 0; s < steps.length; s++) {
    if (!shots[`${g}-${s}`]) throw new Error(`${a.slug}: [dash] has no shot line for ${g} ${s}`);
    if (!fs.existsSync(path.join(a.dir, 'dash', `${g}-${s}.webp`))) throw new Error(`${a.slug}: dash/${g}-${s}.webp is missing`);
  }
  const key0 = `${g0}-${s0}`;
  if (mode === 'copy') return `<p><strong>${esc(title)}</strong>: ${steps.map(([n, w]) => `${esc(n)}: ${esc(w)}`).join(' · ')}</p>`;
  const data = { names: Object.fromEntries(games.map(([g, n]) => [g, n])), steps: steps.map(([n]) => n), alts: shots };
  return `<section class="game dash" id="dash" style="--c:${attr(f.color?.[0] ?? 'var(--accent)')}" aria-label="${attr(title)}" data-dash="${attr(JSON.stringify(data))}" data-game="${attr(g0)}" data-stage="${attr(s0)}">
  <div class="dash-pic">
    <img class="dash-img" src="dash/${attr(key0)}.webp" alt="${attr(shots[key0])}" width="${W}" height="${H}" loading="lazy" decoding="async" tabindex="0" role="button" aria-label="Open larger: ${attr(shots[key0])}">
    <div class="dash-over" role="group" aria-label="Game">${games.map(([g, n, box]) => { const [l, tp, w, h] = box.split(/\s+/).map(Number); return `<button type="button" data-game="${attr(g)}" aria-pressed="${g === g0}" style="left:${l}%;top:${tp}%;width:${w}%;height:${h}%"><span class="sr">${esc(n)}</span></button>`; }).join('')}</div>
  </div>
  <div class="dash-chips" role="group" aria-label="Game">${games.map(([g, n]) => `<button type="button" class="chip" data-game="${attr(g)}" aria-pressed="${g === g0}">${esc(n)}</button>`).join('')}</div>
  <ol class="game-steps dash-steps">${steps.map(([n, w], k) => `<li><button type="button" data-stage="${k}"${String(k) === String(s0) ? ' aria-current="step"' : ''}><span class="n">${k + 1}</span><span class="dash-step"><b>${esc(n)}</b><span>${inline(w, a, mode)}</span></span></button></li>`).join('')}</ol>
  <p class="sr" aria-live="polite" data-dash-said></p>
</section>`;
}

function gameCard(b, a, mode) {
  const [head, ...lines] = b.split('\n');
  const id = /^\[game ([a-z0-9-]+)\]/.exec(head)?.[1];
  const f = {}; const screens = [];
  for (const l of lines) { const [k, ...v] = l.split('|').map((s) => s.trim()); if (k === 'screen') screens.push(v); else f[k] = v.join('|'); }
  if (!id || !f.name || !f.url || !screens.length) throw new Error(`${a.slug}: a [game] block needs an id, a name, a url and screens`);
  for (const [file] of screens) if (!fs.existsSync(path.join(a.dir, 'screens', file))) throw new Error(`${a.slug}: screens/${file} is missing`);
  const host = new URL(f.url).host;
  if (mode === 'copy') return `<p><strong>${esc(f.name)}</strong>, ${esc(f.kind ?? '')}: <a href="${attr(f.url)}">${esc(host)}</a></p>`;
  const shots = screens.map(([file, cap], k) => `<li><img src="screens/${attr(file)}" alt="${attr(f.name)}, screen ${k + 1} of ${screens.length}: ${attr(cap)}" width="750" height="1624" loading="lazy" decoding="async"></li>`).join('');
  const steps = screens.map(([, cap], k) => `<li><button type="button" data-step="${k}"${k === 0 ? ' aria-current="step"' : ''}><span class="n">${k + 1}</span><span>${esc(cap).replace(/ (\S{1,14})$/, '&nbsp;$1')}</span></button></li>`).join('');
  return `<section class="game" id="game-${id}" style="--c:${attr(f.color ?? 'var(--accent)')}" aria-label="${attr(f.name)}">
  <div class="game-phone">
    <ul class="game-shots" tabindex="0" aria-label="${attr(f.name)} screens, swipe or use the steps">${shots}</ul>
    <button type="button" class="game-nav prev" data-dir="-1" aria-label="Previous screen">‹</button><button type="button" class="game-nav next" data-dir="1" aria-label="Next screen">›</button>
  </div>
  <div class="game-side">
    <p class="game-kind">${esc(f.kind ?? '')}</p>
    <h3 class="game-name">${esc(f.name)}</h3>
    ${f.about ? `<p class="game-about">${inline(f.about, a, mode)}</p>` : ''}
    ${f.pictures ? `<p class="game-when">${esc(f.pictures)}</p>` : ''}
    <ol class="game-steps">${steps}</ol>
    <a class="game-play" href="${attr(f.url)}" rel="noopener">Play ${esc(f.name)}<span aria-hidden="true">&nbsp;↗</span></a>
    <p class="game-links">${f.story ? `<a href="${attr(f.story)}">Read its story</a>` : ''}${f.code ? `<a href="${attr(f.code)}">Code on GitHub&nbsp;↗</a>` : ''}</p>
  </div>
</section>`;
}

function figure(i, { hero = false } = {}) {
  return `<figure class="fig${hero ? ' fig-cover' : ''}${i.bare && !hero ? ' fig-bare' : ''}${i.maxW && !hero ? ' fig-narrow' : ''}" id="fig-${i.key}"${i.maxW && !hero ? ` style="--fig-w:${+i.maxW}px"` : ''}>
  <div class="frame${i.links ? ' has-spots' : ''}">${i.narrow ? `<picture><source media="(max-width: 640px)" srcset="${i.narrow.file}" width="${i.narrow.w}" height="${i.narrow.h}">` : ''}<img src="${i.file}" alt="${attr(i.alt)}" width="${i.w}" height="${i.h}" decoding="async" tabindex="0" role="button" aria-label="Open this picture"${hero ? ' fetchpriority="high"' : ' loading="lazy"'}>${i.narrow ? '</picture>' : ''}${i.links ? `<div class="spots">${i.links.map(([href, name]) => `<a href="${href}" aria-label="Go to ${attr(name)}" title="${attr(name)}"></a>`).join('')}</div>` : ''}</div>
  <figcaption>
    <p class="cap" id="cap-${i.key}">${esc(i.caption)}</p>
    <div class="fig-tools">
      <button type="button" class="chip" data-copy="cap-${i.key}" aria-label="Copy caption, ${i.label.toLowerCase()}">Copy caption</button>
      <button type="button" class="chip" data-copy="alt-${i.key}" aria-label="Copy alt text, ${i.label.toLowerCase()}">Copy alt</button>
      <a class="chip" href="${i.file}" download aria-label="Download image, ${i.label.toLowerCase()} (${i.file})">Download</a>
    </div>
    <details class="alt"><summary>Alt text <span>· ${i.alt.length} characters</span></summary><p id="alt-${i.key}">${esc(i.alt)}</p></details>
  </figcaption>
</figure>`;
}

function hostOf(url) { return new URL(url).host; }
function ext(url, text) { return `<a href="${attr(url)}" rel="noopener">${text}<span aria-hidden="true">&nbsp;↗</span></a>`; }

// "Also on": the story's Medium and LinkedIn copies, and the project it is about.
function alsoTop(a) {
  const links = [a.medium && ext(a.medium, 'Medium'), a.linkedin && ext(a.linkedin, 'LinkedIn')].filter(Boolean);
  return `<nav class="also" aria-label="This story elsewhere">
        ${links.length ? `<p><span class="also-label">Also on</span>${links.join('')}</p>` : ''}
        ${a.project ? `<p><span class="also-label">Project</span>${ext(a.project, esc(hostOf(a.project)))}</p>` : ''}
      </nav>`;
}
function alsoEnd(a, list, mirror = false) {
  const copies = [a.medium && ext(a.medium, 'Medium'), a.linkedin && ext(a.linkedin, 'LinkedIn')].filter(Boolean);
  const others = list.filter((x) => x.slug !== a.slug);
  return `<footer class="story-foot">
      <p class="also-end">${copies.length ? `<span>Read it on ${copies.join(' / ')}</span>` : ''}${a.project ? `<span>${ext(a.project, 'Visit the project')}</span>` : ''}</p>
      ${moreNav(a, list, mirror)}
    </footer>`;
}
/*
 * The other stories as cards -- cover, kicker, title -- in a row that scrolls sideways.
 *
 * A list of eleven titles was easy to skip past; a picture is what makes someone open another one.
 * Eleven cards stacked would be longer than some of the stories, so they sit in one row: on a phone
 * you swipe and the next card peeks in from the edge, and site.js adds back and forward buttons for
 * a mouse. The images are the small thumbnails, not the covers.
 */
function moreNav(a, list, mirror = false) {
  const others = list.filter((x) => x.slug !== a.slug);
  const base = mirror ? `${SITE_URL}/` : '../';
  const card = (x) => {
    const t = thumbs.names[x.slug];
    const src = t ? `${base}assets/thumbs/${t}` : `${base}${x.slug}/cover-medium-1500x750.png`;
    return `<li><a class="mini" data-accent="${x.slug}" href="${mirror ? pageUrl(x.slug) : `../${x.slug}/`}"><img src="${attr(src)}" alt="" width="${THUMB_W}" height="${THUMB_H}" loading="lazy" decoding="async"><span class="mini-k">${esc(x.kicker)}</span><span class="mini-t">${esc(TITLES[x.slug])}</span></a></li>`;
  };
  return `<nav class="more" aria-labelledby="more-${a.slug}">
        <div class="more-head"><h2 id="more-${a.slug}">More build stories</h2><span class="more-btns" hidden><button type="button" class="chip" data-more="-1" aria-label="Previous stories">←</button><button type="button" class="chip" data-more="1" aria-label="Next stories">→</button></span></div>
        <ul class="more-row">${others.map(card).join('')}</ul>
      </nav>`;
}

function kit(a, md) {
  const imageRows = a.images.map((i) => `<li class="img-row">
          <img src="${i.file}" alt="" width="${i.w}" height="${i.h}" loading="lazy" decoding="async" tabindex="0" role="button" aria-label="Open ${attr(i.label.toLowerCase())} full size">
          <p class="img-name">${esc(i.label)}<span>${esc(i.file)} · ${i.w}&nbsp;×&nbsp;${i.h}</span></p>
          <div class="img-more">
            <div class="fig-tools">
              <button type="button" class="chip" data-copy="k-cap-${i.key}" aria-label="Copy caption, ${i.label.toLowerCase()}">Copy caption</button>
              <button type="button" class="chip" data-copy="k-alt-${i.key}" aria-label="Copy alt text, ${i.label.toLowerCase()}">Copy alt</button>
              <a class="chip" href="${i.file}" download aria-label="Download image, ${i.label.toLowerCase()} (${i.file})">Download</a>
            </div>
            <details class="alt"><summary>Caption and alt text</summary>
              <p class="lbl">Caption</p><p id="k-cap-${i.key}">${esc(i.caption)}</p>
              <p class="lbl">Alt text · ${i.alt.length} characters</p><p id="k-alt-${i.key}">${esc(i.alt)}</p>
            </details>
          </div>
        </li>`).join('\n');
  const shareCards = a.shares.map((s) => `<div class="share">
          <div class="share-head">
            <h3>${esc(s.label)}</h3>
            <button type="button" class="chip" data-copy="share-${s.id}" aria-label="Copy ${s.label}">Copy</button>
          </div>
          <p class="share-meta">${num([...s.text].length)} characters</p>
          <pre id="share-${s.id}" tabindex="0">${esc(s.text)}</pre>
        </div>`).join('\n');
  // closed on every visit: the article is the main thing; the header button opens it (site.js)
  return `<aside class="kit" id="kit-aside" aria-label="Share kit" data-built>
    <details class="kit-box" id="kit">
      <summary><span class="kit-sum"><span class="kit-title">Share kit</span><span class="kit-hint">Copy the story, images and posts</span></span></summary>
      <div class="kit-body">
        <section aria-labelledby="kit-story">
          <h2 id="kit-story"><span data-kit-version>Story</span></h2>
          <div class="btn-grid">
            <button type="button" class="btn primary" data-copy-rich>Copy article as rich text</button>
            <button type="button" class="btn" data-copy="story-title" data-kit="title">Copy title</button>
            <button type="button" class="btn" data-copy="story-dek" data-kit="dek">Copy subtitle</button>
            <button type="button" class="btn wide" data-copy="md-source">Copy article as Markdown</button>
          </div>
          <p class="kit-note">Rich text keeps the headings, bold, lists and links when pasted into an editor such as Medium or LinkedIn. Images aren’t included: the copy has a bold line where each one goes, with its address, caption and alt text.</p>
          <details class="alt"><summary>Show the Markdown</summary><textarea id="md-source" rows="8" readonly aria-label="The article as Markdown">${esc(md.trim())}</textarea></details>
        </section>
        <section aria-labelledby="kit-images">
          <h2 id="kit-images">Images (${a.images.length})</h2>
          <ul class="img-list">
        ${imageRows}
          </ul>
        </section>
        ${a.shares.length ? `<section aria-labelledby="kit-share">
          <h2 id="kit-share">Posts (${a.shares.length})</h2>
        ${shareCards}
        </section>` : ''}
      </div>
    </details>
  </aside>`;
}

function siteFoot(back, mirror = false) {
  return `<footer class="site-foot">
  ${back ? `<a href="${mirror ? `${SITE_URL}/` : '../'}"><span aria-hidden="true">←</span> All articles</a>` : `<span>Articles by ${AUTHOR}</span>`}
  <a href="${HOME_URL}">${esc(hostOf(HOME_URL))}</a>
</footer>`;
}

// Version tabs: one story told several ways on one page. Each tab has an address (#id), so a link
// can open a given version; without JavaScript every version shows, one after another.

function mainVersionAttrs(a) {
  const v = a.versionList?.find((x) => x.main);
  return v ? ` class="version" id="v-${v.id}" data-version="${v.id}"` : '';
}
function versionTabs(a) {
  const VERSION_ICONS = {
    book: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z"/><path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
    agents: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-2.5a2.5 2.5 0 0 1 2.5-2.5h9a2.5 2.5 0 0 1 2.5 2.5V17"/>',
    question: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    clapper: '<path d="M4 11h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="m4 11-.9-3.4a1 1 0 0 1 .7-1.2l13.5-3.6a1 1 0 0 1 1.2.7L19.4 7"/><path d="m8.5 5.3 2.4 4M14 3.9l2.4 4"/>',
    chart: '<path d="M3 3v18h18"/><path d="M8 17v-5M13 17V8M18 17v-9"/>',
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${VERSION_ICONS[k]}</svg>`;
  // a hidden version (a game's own story) has no tab: it opens from a link, under its parent's tab
  // a story with dated versions but no tabs (a game's own story) gets the script without the tab bar
  const list = a.versionList ?? [];
  const tabs = list.filter((v) => !v.hidden).map((v) => `<li><a href="#${v.id}" data-version-tab="${v.id}">${icon(v.icon)}<span>${esc(v.label)}<small>${esc(v.sub)}</small></span></a></li>`).join('');
  return `${list.length ? `<nav class="vtabs" aria-label="Ways to read this story"><ul>${tabs}</ul></nav>` : ''}
    <script>
    (() => {
      const ids = ${JSON.stringify(list.map((v) => v.id))};
      const parent = ${JSON.stringify(Object.fromEntries(list.filter((v) => v.parent).map((v) => [v.id, v.parent])))};
      // Dated versions (editions): each has its own tabs. The address names both, as #<date>/<tab>;
      // the newest needs no date, so #story and every link written before still work.
      const editions = () => [...document.querySelectorAll('.edition[data-edition]')];
      const where = () => {
        const h = decodeURIComponent(location.hash.slice(1));
        const all = editions();
        let ed = all[0]?.dataset.edition ?? null, tab = null, target = null;
        const m = /^([a-z0-9-]+)[/]([a-z0-9-]+)$/.exec(h);
        if (m && all.some((x) => x.dataset.edition === m[1])) { ed = m[1]; tab = m[2]; }
        else if (ids.includes(h)) tab = h;
        else if (h) {
          const el = document.getElementById(h);
          if (el) {
            ed = el.closest('.edition[data-edition]')?.dataset.edition ?? ed;
            const v = el.closest('.version[data-version]');
            if (v) tab = v.dataset.version;
            if (el !== v && !el.matches('.edition')) target = el;
          }
        }
        return { ed, tab, target };
      };
      let lastTab = null;
      const show = (scroll) => {
        const { ed, tab: asked, target } = where();
        const all = editions();
        delete document.documentElement.dataset.earlyEdition;
        if (all.length) document.documentElement.dataset.editions = '';
        const scope = ed ? all.find((x) => x.dataset.edition === ed) : document;
        const newest = !ed || ed === all[0].dataset.edition;
        all.forEach((x) => { x.hidden = x !== scope; });
        document.querySelectorAll('[data-edition-link]').forEach((l) => (l.dataset.editionLink === ed ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
        const here = [...scope.querySelectorAll('.version[data-version]')].map((p) => p.dataset.version);
        const id = here.includes(asked) ? asked : here.includes(lastTab) && !asked ? lastTab : (ids.find((x) => here.includes(x)) ?? here[0]);
        lastTab = id;
        scope.querySelectorAll('.version[data-version]').forEach((p) => { p.hidden = p.dataset.version !== id; });
        scope.querySelectorAll('[data-version-tab]').forEach((t) => (t.dataset.versionTab === (parent[id] ?? id) ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current')));
        // the share kit follows the open tab of the newest version; an older version is for reading
        const main = !newest || !document.getElementById(id + '-title');
        document.documentElement.dataset.openVersion = main ? '' : id;
        const kd = JSON.parse(document.getElementById('kit-data')?.textContent || '{}');
        const md = document.getElementById('md-source');
        if (md) { md.dataset.main ??= md.value; md.value = main ? md.dataset.main : kd.versions[id].md; }
        const t = document.querySelector('[data-kit="title"]'); if (t) t.dataset.copy = main ? 'story-title' : id + '-title';
        const d = document.querySelector('[data-kit="dek"]'); if (d) d.dataset.copy = main ? 'story-dek' : id + '-dek';
        const tabName = scope.querySelector('[data-version-tab="' + (parent[id] ?? id) + '"] span')?.firstChild.textContent ?? '';
        const label = document.querySelector('[data-kit-version]'); if (label) label.textContent = newest ? 'This tab: ' + tabName : 'The kit copies the newest version';
        const h1 = scope.querySelector('.version:not([hidden]) :is(h1, h2.h1)'); if (h1) document.title = h1.textContent;
        // back to the top of the story: a stuck bar is always "in view", so scrollIntoView would not move
        const bar = (scope.querySelector('.vtabs')?.offsetHeight ?? 0) + (document.querySelector('.site-head')?.offsetHeight ?? 0);
        if (target) requestAnimationFrame(() => scrollTo({ top: target.getBoundingClientRect().top + scrollY - bar - 16, behavior: scroll ? 'smooth' : 'auto' }));
        else if (scroll) scrollTo(0, Math.max(0, document.getElementById('story').getBoundingClientRect().top + scrollY - (document.querySelector('.site-head')?.offsetHeight ?? 0) - 8));
      };
      // a date keeps the tab you are on
      document.addEventListener('click', (e) => {
        const l = e.target.closest('[data-edition-link]');
        if (!l) return;
        e.preventDefault();
        const to = l.dataset.editionLink, first = editions()[0]?.dataset.edition;
        const sec = editions().find((x) => x.dataset.edition === to);
        const tab = sec?.querySelector('.version[data-version="' + lastTab + '"]') ? lastTab : ids.find((x) => sec?.querySelector('.version[data-version="' + x + '"]'));
        location.hash = tab ? (to === first ? tab : to + '/' + tab) : (to === first ? '' : 'edition-' + to);
      });
      // the bar: the chosen date brought into view inside it (never the page), faded only where more follows
      const bar = () => {
        const ol = document.querySelector('.dates ol'); if (!ol) return;
        const cur = ol.querySelector('[aria-current]');
        if (cur) { const a = cur.offsetLeft - ol.offsetLeft, b = a + cur.offsetWidth; if (a < ol.scrollLeft) ol.scrollLeft = a - 4; else if (b > ol.scrollLeft + ol.clientWidth) ol.scrollLeft = b - ol.clientWidth + 4; }
        const l = ol.scrollLeft > 2, r = ol.scrollLeft + ol.clientWidth < ol.scrollWidth - 2;
        if (l || r) ol.dataset.more = l && r ? 'both' : l ? 'left' : 'right'; else delete ol.dataset.more;
      };
      document.querySelector('.dates ol')?.addEventListener('scroll', () => { const ol = document.querySelector('.dates ol'); const l = ol.scrollLeft > 2, r = ol.scrollLeft + ol.clientWidth < ol.scrollWidth - 2; if (l || r) ol.dataset.more = l && r ? 'both' : l ? 'left' : 'right'; else delete ol.dataset.more; }, { passive: true });
      addEventListener('resize', bar);
      addEventListener('hashchange', () => { show(true); bar(); });
      document.addEventListener('DOMContentLoaded', bar);
      document.addEventListener('DOMContentLoaded', () => show(false));
    })();
    </script>`;
}
// the story's date, and for the newest of several dated versions the day it was last updated
function dateSpans(a) {
  if (!a?.published) return '';
  return `<span>${esc(a.published)}</span>${!a.editionOf && a.updated ? `<span>Updated ${esc(a.updated)}</span>` : ''}`;
}
function versionPanel(v, a) {
  return `    <div class="version${v.hidden ? ' version-game' : ''}" id="v-${v.id}" data-version="${v.id}">
    <header class="story-head">
      <p class="kicker">${esc(v.sub)}</p>
      <h2 class="h1" id="${v.id}-title">${esc(v.title)}</h2>
      <p class="dek" id="${v.id}-dek">${esc(v.subtitle)}</p>
      <p class="byline"><span>${AUTHOR}</span><span>${v.minutes} min read</span><span>${num(v.words)} words</span>${dateSpans(a)}</p>
    </header>
    <div class="prose">
${v.body}
    </div>
    </div>`;
}

/* What a search engine reads about a story: the same title, line, cover and dates a reader sees.
   Published is the date shown (a story's own date line, else the day it was added to this site, as
   its card on the home page says); modified only where an update is shown. */
function isoDay(text) {
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const m = /^(\d{1,2}) (\w+) (\d{4})$/.exec(text ?? '');
  if (!m || !MONTHS.includes(m[2])) throw new Error('not a date: ' + text);
  return `${m[3]}-${String(MONTHS.indexOf(m[2]) + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
}
function articleLd(a, url) {
  articleLd.added ??= addedDates(); // functions are ready before the build's loop runs; a let would not be
  const published = a.published ? isoDay(a.published) : articleLd.added[a.slug] || today();
  return {
    '@context': 'https://schema.org', '@type': 'Article', mainEntityOfPage: pageUrl(a.slug),
    headline: a.title, description: a.description ?? a.subtitle, image: [url + a.cover.file],
    author: { '@type': 'Person', name: AUTHOR }, datePublished: published,
    ...(a.updated ? { dateModified: isoDay(a.updated) } : {}),
  };
}

function articlePage(a, body, md, kitData, { mirror = false } = {}) {
  const url = mirror ? `${a.project}/article/` : pageUrl(a.slug);
  return `${head({ pageKey: a.theme ?? a.slug, slug: a.slug, title: a.title, description: a.description ?? a.subtitle, image: url + a.cover.file, imageAlt: a.cover.alt, imageW: a.cover.w, imageH: a.cover.h, url, canonical: pageUrl(a.slug), type: 'article', fontsLink: a.fontsLink, base: mirror ? './' : '../', counted: !mirror && !a.draft, noindex: !!a.draft, ld: articleLd(a, pageUrl(a.slug)) })}
<body>
<script>document.documentElement.dataset.kit='closed';try{localStorage.removeItem('kit')}catch(e){}</script>
<a class="skip" href="#story">Skip to the article</a>
<header class="site-head">
  <nav aria-label="Site"><a class="home" href="${mirror ? `${SITE_URL}/` : '../'}"><span aria-hidden="true">←</span> All articles</a></nav>
  <div class="head-end"><button type="button" class="kit-switch" aria-controls="kit-aside" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/></svg><span>Share kit</span></button><a class="head-link" href="${POSTS_URL}/">Posts</a>${themeSwitchHtml()}</div>
</header>
<main class="layout" id="main">
  ${kit(a, md)}
  <article class="story" id="story" aria-labelledby="story-title" tabindex="-1">
    ${a.versionList?.length || a.editions?.length ? versionTabs(a) : ''}
    <div${mainVersionAttrs(a)}>
    <header class="story-head">
      <p class="kicker">${esc(a.kicker)}</p>
      <h1 id="story-title">${esc(a.title)}</h1>
      <p class="dek" id="story-dek">${esc(a.subtitle)}</p>
      <p class="byline"><span>${AUTHOR}</span><span>${a.minutes} min read</span><span>${num(a.words)} words</span>${dateSpans(a)}</p>
      ${alsoTop(a)}
    </header>
    ${figure(a.cover, { hero: true })}
    <div class="prose" id="article-body">
${body}
    </div>
    </div>
${(a.versionList ?? []).filter((v) => !v.main).map((v) => versionPanel(v, a)).join('\n')}
    ${alsoEnd(a, LISTED, mirror)}
  </article>
</main>
${siteFoot(true, mirror)}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script type="application/json" id="kit-data">${kitData}</script>
</body>
</html>
`;
}

// Editions on one page. The newest is the page as built; each older one is taken from the page it
// was built into (docs/<slug>/<id>/edition.html): its story, with every id and in-page link given
// the edition's prefix, its tab links as #<id>/<tab>, its pictures from its own folder, all of them
// lazy, so a version that isn't shown loads nothing. A date choice above the tabs switches between
// them (site.js); without scripts they stand one under the other.
function editionsMerge(a, html, out) {
  const eds = a.editions;
  const newest = eds.find((e) => e.current);
  const tabIds = (a.versionList ?? []).map((v) => v.id);
  const parts = eds.filter((e) => !e.current).map((e) => {
    const file = path.join(out, e.id, 'edition.html');
    const page = fs.readFileSync(file, 'utf8');
    fs.rmSync(file);
    let story = /<article class="story"[^>]*>([\s\S]*)<\/article>/.exec(page)[1];
    // one h1 per page: an older version's title is an h2 that looks the same
    story = story.replace(/<h1( [^>]*)?>([\s\S]*?)<\/h1>/g, (m, at = '', x) => `<h2 class="h1"${at}>${x}</h2>`);
    story = story.replace(/<script>[\s\S]*?<\/script>/g, '').replace(/<nav class="also"[\s\S]*?<\/nav>/g, '');
    const P = e.id + '--';
    story = story
      .replace(/\b(id|aria-labelledby|aria-controls|aria-describedby|for|data-copy)="([^"#]+)"/g, (m, k, v) => `${k}="${v.split(' ').map((x) => P + x).join(' ')}"`)
      .replace(/href="#([^"]+)"/g, (m, h) => (tabIds.includes(h) ? `href="#${e.id}/${h}"` : `href="#${P}${h}"`))
      .replace(/\b(src|href)="(?!https?:|\/|\.\.\/|#|data:|mailto:)([^"]+)"/g, (m, k, v) => `${k}="${e.id}/${v}"`)
      .replace(/ fetchpriority="high"/g, ' loading="lazy"');
    return `  <section class="edition" id="edition-${e.id}" data-edition="${e.id}" aria-label="The ${esc(e.label)} version">\n${story}\n  </section>`;
  });
  // newest first, as in the page's code; one more date is one more part of the switch
  const choice = `<nav class="dates" aria-labelledby="dates-tag"><p class="sr" id="dates-tag">Version</p><ol>${eds.map((e) => `<li><a href="#edition-${e.id}" data-edition-link="${e.id}"${e.current ? ' aria-current="true"' : ''} aria-label="${attr(e.label + ', ' + e.sub)}"><b>${shortMonth(e.label)}</b><small data-word="${attr(e.sub)}">${esc(e.sub)}</small></a></li>`).join('')}</ol></nav>`;
  // the newest edition ends where the story's closing links begin, or with the story
  const end = html.lastIndexOf('</article>');
  const lastAlso = html.lastIndexOf('<nav class="also"', end);
  const cut = lastAlso > 0 && /^<\/nav>\s*$/.test(html.slice(html.indexOf('</nav>', lastAlso), end)) ? lastAlso : end;
  // Only the version shown loads its pictures. An address that opens an older version marks the page
  // before the newest is read, so the newest stays out of layout; its pictures wait to be needed.
  const start = html.indexOf('<article class="story"');
  const lazy = html.slice(start, cut).replace(/<img (?![^>]*\bloading=)/g, '<img loading="lazy" ');
  html = html.slice(0, start) + lazy + `</section>\n${parts.join('\n')}\n    ` + html.slice(cut);
  const olds = JSON.stringify(eds.filter((e) => !e.current).map((e) => e.id));
  const early = `<script>(()=>{const h=decodeURIComponent(location.hash.slice(1));const m=${olds}.find((id)=>h===id||h==='edition-'+id||h.startsWith(id+'/')||h.startsWith(id+'--'));if(m)document.documentElement.dataset.earlyEdition=m})()</script>`;
  return html.replace(/(<article class="story"[^>]*>)/, `$1\n    ${choice}${early}\n  <section class="edition" id="edition-${newest.id}" data-edition="${newest.id}" data-newest aria-label="The ${esc(newest.label)} version">`);
}

function syncProjectArticle(a, body, md, kitData) {
  const out = path.resolve(a.mirrorDir);
  if (path.basename(out).toLowerCase() !== 'article') throw new Error(`${a.slug}: mirror target must end in /article`);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(path.join(out, 'assets', 'fonts'), { recursive: true });
  for (const file of ['site.css', 'site.js']) fs.copyFileSync(path.join(DOCS, 'assets', file), path.join(out, 'assets', file));
  for (const file of ['dm-sans-latin.woff2', 'eb-garamond-latin.woff2', 'eb-garamond-latin-italic.woff2']) {
    fs.copyFileSync(path.join(DOCS, 'assets', 'fonts', file), path.join(out, 'assets', 'fonts', file));
  }
  for (const image of a.images) fs.copyFileSync(path.join(a.dir, image.file), path.join(out, image.file));
  fs.writeFileSync(path.join(out, 'index.html'), articlePage(a, body, md, kitData, { mirror: true }));
  writeIcon(out, a.theme ?? a.slug, a.slug);
  console.log(`synced ${a.project}/article/ -> ${out}`);
}

/* When each story was added to this site: the commit that first added its page, from git. A story
   not committed yet is dated today, since this build is what adds it. The home page sorts by this
   date, newest first, and each card says it, so the order is never a mystery. */
function addedDates() {
  const out = {}; let day = '';
  try {
    const log = execFileSync('git', ['log', '--diff-filter=A', '--format=%cs', '--name-only', '--', 'docs/*/index.html'], { encoding: 'utf8' });
    for (const line of log.split('\n')) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(line)) day = line;
      else { const m = /^docs\/([^/]+)\/index\.html$/.exec(line); if (m) out[m[1]] = day; } // later lines are older: the last wins
    }
  } catch { /* no git here: every story is dated today */ }
  return out;
}
function today() { return new Date().toISOString().slice(0, 10); }
function dayLabel(d) { return new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); }

/* The search and sort that sit in the middle of a home page's header, and only there: a story's
   own page has none. site.js does the work; without it the cards stay as built, newest first. */
function finderHtml(what) {
  return `<div class="finder" role="search" hidden>
    <svg class="find-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input type="search" id="find" placeholder="Search ${what}" aria-label="Search ${what}" autocomplete="off" spellcheck="false">
    <button type="button" id="sort" class="sort-switch" data-sort="new" aria-label="Order: newest first. Click for oldest first." title="Newest first"><svg class="si si-new" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M11 4h10"/><path d="M11 8h7"/><path d="M11 12h4"/></svg><svg class="si si-old" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/><path d="M11 12h4"/><path d="M11 16h7"/><path d="M11 20h10"/></svg></button>
  </div>`;
}

function indexPage(list) {
  const added = addedDates();
  // a story with dated versions is listed by its newest one, with that version's word beside the date, as on Posts;
  // the first version's date stays inside the article
  const newestOf = (a) => a.editions?.find((e) => e.current);
  list = list.map((a, i) => ({ ...a, added: newestOf(a) && a.updated ? isoDay(a.updated) : added[a.slug] || today(), word: newestOf(a)?.sub, i })).sort((x, y) => (y.added > x.added) - (y.added < x.added) || x.i - y.i);
  /* Eleven covers at about 420 KB each is four and a half megabytes, and every one of them was
     asked for at once: the page showed eleven black rectangles for several seconds and looked
     broken. Only the first is wanted before you scroll, so the rest wait until they are near. */
  const cards = list.map((a, i) => `<article class="card" data-accent="${a.slug}" data-added="${a.added}" data-order="${a.i}">
      <div class="frame"><img src="${a.slug}/${a.cover.file}" alt="${attr(a.cover.alt)}" width="${a.cover.w}" height="${a.cover.h}" decoding="async"${i === 0 ? " fetchpriority=\"high\"" : " loading=\"lazy\""}></div>
      <div class="card-body">
        <p class="kicker">${esc(a.kicker)}</p>
        <h2><a class="card-link" href="${a.slug}/">${esc(a.title)}</a></h2>
        <p class="sub">${esc(a.subtitle)}</p>
        <p class="meta">${a.minutes} min read · <time datetime="${a.added}" title="${a.word ? `When it was ${esc(a.word)}` : 'When it was added to this site'}">${dayLabel(a.added)}</time>${a.word ? ` <small class="word" data-word="${attr(a.word)}">${esc(a.word)}</small>` : ''}</p>
        <p class="links"><a href="${a.slug}/">Read the article<span aria-hidden="true"> →</span></a></p>
        <p class="elsewhere">${a.medium || a.linkedin ? `<span class="grp"><span class="also-label">Also on</span>${a.medium ? ext(a.medium, 'Medium') : ''}${a.linkedin ? ext(a.linkedin, 'LinkedIn') : ''}</span>` : ''}${a.project ? `<span class="grp"><span class="also-label">Project</span>${ext(a.project, esc(hostOf(a.project)))}</span>` : ''}</p>
      </div>
    </article>`).join('\n    ');
  const first = list[0];
  return `${head({ pageKey: 'index', title: `Articles — ${AUTHOR}`, description: 'Build stories, counted from the logs.', image: pageUrl(first.slug) + first.cover.file, imageAlt: first.cover.alt, imageW: first.cover.w, imageH: first.cover.h, url: `${SITE_URL}/`, type: 'website', fontsLink: '', base: '', counted: true })}
<body>
<a class="skip" href="#main">Skip to the articles</a>
<header class="site-head">
  <!-- The name goes to the portfolio, not to this page: you are already on this page, and the
       name was printed twice -- once here and once as the heading's eyebrow, which now counts the
       articles instead. One name, and it leads somewhere. -->
  <!-- The mark alone. The name is the first thing under it in letters four times the size, so
       printing it again beside a logo that already says it was the third time on one screen. The
       accessible name carries it, because a logo is a picture to anything that cannot see it. -->
  <nav aria-label="Site"><a class="home" href="${HOME_URL}" aria-label="${attr(AUTHOR)} — the portfolio">${markSvg()}</a></nav>
  ${finderHtml('articles')}
  <div class="head-end"><a class="head-link" href="${POSTS_URL}/">Posts</a>${themeSwitchHtml()}</div>
</header>
<main class="index" id="main" tabindex="-1">
  <header class="index-head">
    <p class="kicker">${list.length} build stories</p>
    <h1>Articles</h1>
    <p class="dek">Build stories, counted from the logs.</p>
  </header>
  <p class="find-status" id="find-status" role="status" aria-live="polite" hidden></p>
  <div class="cards">
    ${cards}
  </div>
</main>
${siteFoot(false)}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
</body>
</html>
`;
}

// --- report -----------------------------------------------------------------------------------
for (const a of built) {
  console.log(`${a.slug}${a.draft ? ' (draft: noindex, not listed)' : ''}: ${num(a.words)} words, ${a.minutes} min, ${a.images.length} images, ${a.shares.length} posts`);
}
console.log(`contrast: ${contrastReport.length} text pairs checked, lowest ${minRatio.ratio}:1 (${minRatio.page} ${minRatio.mode} ${minRatio.pair})`);
if (thumbs.made) console.log(`thumbnails: made ${thumbs.made} in src/thumbs/`);
if (thumbs.failed.length) console.log(`thumbnails: none for ${thumbs.failed.join(', ')} (no Edge or Chrome found, or it failed), so their cards load the full cover`);
if (CARRIED.length) console.log(`carried over from docs/ (source folder not on this machine): ${CARRIED.map((a) => a.slug).join(', ')}`);
if (NOT_READY.length) console.log(`not built yet (package incomplete): ${NOT_READY.map((a) => a.slug).join(", ")}`);
console.log(`wrote ${path.relative(here, DOCS)}${path.sep}`);

// --- fresh assets: every page asks for site.css and site.js by a hash of their contents, so a
// browser holding an older copy (GitHub Pages lets it keep one for 10 minutes) fetches the new one
// the moment it changes, instead of showing a new page with the old script.
{
  const ROOT = DOCS;
  const hashOf = (f) => createHash('sha1').update(fs.readFileSync(path.join(ROOT, 'assets', f))).digest('hex').slice(0, 10);
  const v = { 'site.css': hashOf('site.css'), 'site.js': hashOf('site.js') };
  const pages = [path.join(ROOT, 'index.html'), ...fs.readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => path.join(ROOT, d.name, 'index.html'))].filter((p) => fs.existsSync(p));
  for (const p of pages) {
    const html = fs.readFileSync(p, 'utf8');
    const out = html.replace(/(assets\/(site\.(?:css|js)))(\?v=[a-f0-9]+)?"/g, (_, url, f) => `${url}?v=${v[f]}"`);
    if (out !== html) fs.writeFileSync(p, out);
  }
}
