import { BOOKS, REGIONS } from './books.js?v=3';

const LANG_KEY = 'thechrisxc-language';
const THEME_KEY = 'thechrisxc-theme';
const CONTACT_EMAIL = 'work@thechrisxc.com';
const KLOOK_CODE = 'THECHRISXC';

const PAGE_TITLES = {
  home:   { en: 'Chris C | Travel & Photography',           'zh-Hant': 'Chris C｜旅遊與攝影' },
  guides: { en: 'The City Diaries · Guides | THECHRISXC',   'zh-Hant': '旅遊指南書庫 · The City Diaries｜THECHRISXC' },
  tools:  { en: 'Tools & Tutorials | THECHRISXC',           'zh-Hant': '工具與教學｜THECHRISXC' },
  play:   { en: 'Mini Games | THECHRISXC',                  'zh-Hant': '療癒小遊戲｜THECHRISXC' }
};

const T = {
  en: {
    tagline: 'always somewhere, capturing something',
    navHome: 'Home', navGuides: 'Guides', navTools: 'Tools', navPlay: 'Play',
    navLabel: 'Site navigation', socials: 'Social links and settings',
    theme: 'Toggle light or dark mode', emailCopy: 'Copy email address',
    collabHint: 'Collabs & licensing:',
    copiedEmail: 'Email copied: work@thechrisxc.com',
    copiedCode: 'Code copied: THECHRISXC',
    manual: 'Copy this: ', emailField: 'Email address', codeField: 'Discount code',
    language: '切換為繁體中文',

    // Home Hero
    kicker: 'The City Diaries · Vol. 01',
    plateMetaLeft: 'Edition 01 · Vienna',
    plateMetaRight: 'EN & 繁中 PDF',
    titleFirst: 'A Few Days', titleSecond: ' in Vienna',
    subtitle: 'A Photography & Walking Guide',
    summary: 'Photo spots, three walkable routes and four real winter days in Vienna — written and photographed on foot.',
    freeGuide: 'Download free guide',
    guide: 'View full guide',
    allGuides: 'All guides →',
    freeGuideNote: 'One day in Vienna · English & Traditional Chinese PDFs',
    nextVolNote: 'Vol. 02 Bratislava currently in final proofing',
    coverLink: 'View A Few Days in Vienna on Gumroad',
    coverAlt: 'Cover of A Few Days in Vienna',

    // CCESTA Darkroom Studio (Home & Tools)
    toolSecTitle: 'CCESTA Studio', toolSecSub: 'Free browser tools for travel videos & flight overlays', allTools: 'All tools →',
    ccestaKicker: 'CCESTA · FREE & PRIVATE',
    ccestaTitle: '3D Globe Travel Video & Flight Stickers',
    ccestaDesc: 'Turn flights, trains, buses and road trips into an animated 9:16 globe video or clean transparent flight sticker — rendered locally on your device, zero sign-up.',
    modeGlobeTitle: '3D Globe Travel Video',
    modeGlobeSub: 'Animated 9:16 flights, trains, buses & road trips',
    modeGlobeCta: 'Launch ↗',
    modeRecapTitle: 'Flight Recap Sticker',
    modeRecapSub: 'Full-year multi-leg transparent PNG overlay',
    modeRecapCta: 'Open ↗',
    modeSingleTitle: 'Single Flight Sticker',
    modeSingleSub: 'Minimal route tag for IG Stories & Reels',
    modeSingleCta: 'Open ↗',

    // Games (Home & Play)
    playSecTitle: 'Desk-Break Games', playSecSub: 'Free browser games · press B anytime for Boss Hide', allGames: 'All games →',
    tidyKicker: '01 · Cozy ASMR · Boss Hide [B]',
    boxboxKicker: '02 · 3-Min Grand Prix · Boss Hide [B]',
    tidyTitle: 'Sunday Tidy · Desk-Break Organizer',
    tidyDesc: 'A calm browser ritual with tactile ASMR clicks, seasonal & race-weekend trays, and instant Boss Hide.',
    boxboxTitle: 'BOX BOX · Sunday Grand Prix',
    boxboxDesc: '3-minute Black & Gold pit-wall strategy, Lights Out starts, 2.0s pit stops and instant Boss Hide.',
    playCta: 'Play free in browser ↗',

    // Medium & Klook
    medium: 'Field Notes on Medium', mediumSub: 'Practical transit breakdowns, real budgets and travel photography',
    mediumAll: 'More on Medium ↗', readMedium: 'Read on Medium ↗',
    transitTitle: 'Vienna Public Transit Tickets Explained: How I Overpaid on My Trip',
    transitDesc: 'What I paid, when a 7-day ticket makes sense, and how two tourist cards compare.',
    passTitle: 'Is the Vienna Pass Worth It? How I Decided for My 4-Day Trip',
    passDesc: 'How I compared the passes with individual tickets, plus a prompt to check your own itinerary.',
    klook: 'Klook Travel Shop', klookSub: 'Attraction tickets, day trips, concerts and stays',
    klookBrowse: 'Browse picks', codeLabel: 'Code', codeCopy: 'Copy Klook code THECHRISXC',
    affiliate: 'I may earn a commission through the Klook link.',

    // Guides Subpage
    guidesKicker: 'The City Diaries',
    guidesH1: 'Photography & Walking Guides',
    guidesLead: 'Real itineraries, golden-hour vantage points and walkable city maps — published city by city.',
    gumroadShop: 'Gumroad shop ↗',
    freeShelfKicker: 'Free Starter Edition',
    freeShelfTitle: 'One Day in Vienna · Free Mini-Guide',
    freeShelfDesc: 'Preview the layout and walking style free — includes both English and Traditional Chinese PDFs.',
    freeShelfBtn: 'Download free PDF ↗',
    shelfHeading: 'Collected Volumes', shelfSub: 'Filter by availability or region',
    companionTitle: 'City Companion Reading', companionSub: 'Deep-dive Vienna transit & pass notes on Medium',

    // Tools Subpage
    toolsKicker: 'Creator Studio',
    toolsH1: 'Tools & Tutorials',
    toolsLead: 'Free browser tools built for my own travel reels — no sign-up, nothing uploaded.',
    tutHeading: 'Short-Form Tutorials', tutSub: 'Step-by-step edits & copyable prompts',
    tutTag: 'Tutorial · Free Prompt',
    gtaTitle: 'GTA Trends Tutorial',
    gtaDesc: 'Recreate the GTA character-select look using your own travel photos and a ready-to-copy prompt.',
    gtaCta: 'Open tutorial ↗',
    travelPicksHeading: 'Travel Planning Picks', travelPicksSub: 'Tickets & day trips I actually use',

    // Play Subpage
    playKicker: 'Mini Games',
    playH1: 'Cozy & Pit-Wall Breaks',
    playLead: 'Lightweight browser games designed for a 3-minute desk break — free, zero downloads, press B anytime for Boss Hide.',
    playCollabLead: 'Brand or custom tray collabs:',
    playCollabDesc: 'Want a bespoke tray or interactive mini-game edition? Reach out at'
  },
  'zh-Hant': {
    tagline: '走到哪，拍到哪',
    navHome: '首頁', navGuides: '旅遊指南', navTools: '工具', navPlay: '小遊戲',
    navLabel: '網站分頁導覽', socials: '社群連結與設定',
    theme: '切換淺色或深色模式', emailCopy: '複製信箱',
    collabHint: '合作與照片授權：',
    copiedEmail: '已複製信箱：work@thechrisxc.com',
    copiedCode: '已複製優惠碼：THECHRISXC',
    manual: '請複製這段文字：', emailField: '信箱', codeField: '優惠碼',
    language: 'Switch to English',

    // Home Hero
    kicker: 'The City Diaries · 第 1 冊',
    plateMetaLeft: '第 01 冊・維也納',
    plateMetaRight: '英文／繁中 PDF',
    titleFirst: '在維也納', titleSecond: '的那幾天',
    subtitle: '攝影與城市漫步指南',
    summary: '四天雙腳實走的維也納：三條散步路線、黃金光線取景位與在地交通筆記。',
    freeGuide: '免費試閱下載',
    guide: '看繁中完整版',
    allGuides: '瀏覽全部指南 →',
    freeGuideNote: '維也納一日散步・內含英文與繁中 PDF',
    nextVolNote: '第 2 冊布拉提斯拉瓦最後校對中',
    coverLink: '在 Gumroad 查看《在維也納的那幾天》繁中版',
    coverAlt: '《在維也納的那幾天》封面',

    // CCESTA Darkroom Studio
    toolSecTitle: 'CCESTA 創作者工具', toolSecSub: '免費旅遊地球影片與透明飛行貼紙製作', allTools: '全部工具 →',
    ccestaKicker: 'CCESTA · 免費免登入',
    ccestaTitle: '3D 地球旅行影片與透明飛行貼紙',
    ccestaDesc: '把飛機、火車、巴士與自駕路線做成 9:16 動態地球影片或透明飛行貼紙，全程在你的裝置本機產出、不上傳任何資料。',
    modeGlobeTitle: '3D 地球旅行影片',
    modeGlobeSub: '9:16 動態飛行、火車、巴士與自駕路線影片',
    modeGlobeCta: '開始製作 ↗',
    modeRecapTitle: '多段航班回顧貼紙',
    modeRecapSub: '年度多段航線透明 PNG，直接疊在限動與短影音',
    modeRecapCta: '開啟 ↗',
    modeSingleTitle: '單段飛行貼紙',
    modeSingleSub: '極簡單段航線標籤，適合登機日限動與照片',
    modeSingleCta: '開啟 ↗',

    // Games
    playSecTitle: '療癒網頁小遊戲', playSecSub: '免下載免費開玩・隨時按 B 秒切老闆鍵', allGames: '全部小遊戲 →',
    tidyKicker: '01 · 療癒 ASMR · 老闆鍵 [B]',
    boxboxKicker: '02 · 3 分鐘大獎賽 · 老闆鍵 [B]',
    tidyTitle: 'Sunday Tidy／桌面收納療癒遊戲',
    tidyDesc: '無計時 ASMR 瀏覽器收納儀式，內含節慶與賽車週末托盤，按 B 瞬間切換筆記本。',
    boxboxTitle: 'BOX BOX／3 分鐘大獎賽策略遊戲',
    boxboxDesc: '黑金質感車隊指揮台：紅燈熄滅起跑、雨戰換胎策略、2 秒手動進站與按 B 老闆鍵。',
    playCta: '免費免下載開玩 ↗',

    // Medium & Klook
    medium: 'Medium 旅遊筆記', mediumSub: '交通實測、花費整理與城市散步觀察',
    mediumAll: '到 Medium 看更多 ↗', readMedium: '在 Medium 閱讀 ↗',
    transitTitle: '維也納市區交通票攻略：買貴親身經驗，告訴你怎麼買最划算',
    transitDesc: '我那次是怎麼買貴的？比較單程票、7 日票和兩種旅客交通卡。',
    passTitle: '維也納通票（Vienna PASS）划算嗎？我的 4 天行程實測分析',
    passDesc: '用我的四天行程比較通票和單買門票，附上可以複製的 AI 提問。',
    klook: 'Klook 旅遊選物店', klookSub: '門票、一日遊、音樂會、住宿',
    klookBrowse: '逛逛選物', codeLabel: '優惠碼', codeCopy: '複製 Klook 優惠碼 THECHRISXC',
    affiliate: '透過 Klook 連結預訂，我可能會收到分潤。',

    // Guides Subpage
    guidesKicker: 'The City Diaries',
    guidesH1: '城市攝影與散步指南書庫',
    guidesLead: '親身實走路線、黃金光線取景位與散步地圖——隨著旅程持續出版更多城市。',
    gumroadShop: '前往 Gumroad 商店 ↗',
    freeShelfKicker: '免費入門試閱',
    freeShelfTitle: '維也納一日散步・免費試閱版',
    freeShelfDesc: '先免費體驗排版與路線風格，一份同時包含英文與繁體中文 PDF。',
    freeShelfBtn: '免費下載 PDF ↗',
    shelfHeading: '全系列書架', shelfSub: '依上架狀態或地區瀏覽',
    companionTitle: '同城市深度攻略', companionSub: 'Medium 實測交通票與景點通票分析',

    // Tools Subpage
    toolsKicker: '創作者工具箱',
    toolsH1: '免費工具與短影音教學',
    toolsLead: '自己拍片做回顧時順手開發的瀏覽器小工具，完全免費、免登入、檔案不上傳。',
    tutHeading: '短影音剪輯教學', tutSub: '可直接套用的步驟與提示詞',
    tutTag: '短影音教學・附提示詞',
    gtaTitle: 'GTA 風格短影音教學',
    gtaDesc: '用自己的旅遊照片和可複製提示詞，快速做出 GTA 角色風格短片。',
    gtaCta: '看完整教學 ↗',
    travelPicksHeading: '旅遊訂票資源', travelPicksSub: '整理常用的門票與一日遊選物',

    // Play Subpage
    playKicker: '網頁小遊戲館',
    playH1: '3 分鐘放空與賽道策略',
    playLead: '打開瀏覽器就能玩的小品遊戲，免費免安裝、無廣告干擾，隨時按 B 啟動老闆鍵。',
    playCollabLead: '品牌客製合作：',
    playCollabDesc: '想為品牌打造專屬收納托盤或互動小遊戲？歡迎來信'
  }
};

const EDITIONS = {
  en: {
    viennaFull: 'https://shop.thechrisxc.com/l/vienna-guide',
    klook: 'https://www.klook.com/kreatorshop/thechrisxc/?aid=146795&utm_medium=affiliate-alwayson&utm_source=non-network&utm_campaign=146795',
    gta: 'https://thechrisxc.github.io/gta-trends-tutorial/',
    stories: {
      transit: 'https://medium.com/travel-tips-real-experience/vienna-public-transit-tickets-explained-how-i-overpaid-on-my-trip-and-which-ticket-actually-saves-ad6d41d0f656',
      pass: 'https://medium.com/travel-tips-real-experience/is-the-vienna-pass-worth-it-how-i-decided-for-my-4-day-trip-and-a-prompt-to-check-yours-fa18c31fb329'
    }
  },
  'zh-Hant': {
    viennaFull: 'https://shop.thechrisxc.com/l/vienna-guide-zh',
    klook: 'https://www.klook.com/zh-TW/kreatorshop/thechrisxc/?aid=146795&utm_medium=affiliate-alwayson&utm_source=non-network&utm_campaign=146795',
    gta: 'https://thechrisxc.github.io/gta-trends-tutorial/zh.html',
    stories: {
      transit: 'https://medium.com/travel-tips-real-experience/%E7%B6%AD%E4%B9%9F%E7%B4%8D%E5%B8%82%E5%8D%80%E4%BA%A4%E9%80%9A%E7%A5%A8%E6%94%BB%E7%95%A5-%E8%B2%B7%E8%B2%B4%E8%A6%AA%E8%BA%AB%E7%B6%93%E9%A9%97-%E5%91%8A%E8%A8%B4%E4%BD%A0%E6%80%8E%E9%BA%BC%E8%B2%B7%E6%9C%80%E5%88%92%E7%AE%97-7987de2e5d19',
      pass: 'https://medium.com/travel-tips-real-experience/%E7%B6%AD%E4%B9%9F%E7%B4%8D%E5%B8%82%E5%8D%80%E4%BA%A4%E9%80%9A%E7%A5%A8-vienna-pass-%E5%88%92%E7%AE%97%E5%97%8E-%E6%88%91%E7%9A%84-4-%E5%A4%A9%E8%A1%8C%E7%A8%8B%E5%AF%A6%E6%B8%AC%E5%88%86%E6%9E%90-%E9%99%84%E5%8F%AF%E8%A4%87%E8%A3%BD-ai-%E7%AE%97%E7%A5%A8-prompt-12facbf03afb'
    }
  }
};

function readSavedLang() {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return (v === 'en' || v === 'zh-Hant') ? v : '';
  } catch { return ''; }
}
function saveLang(v) {
  try { localStorage.setItem(LANG_KEY, v === 'zh-Hant' ? 'zh-Hant' : 'en'); } catch {}
}
function detectLocale() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en') { saveLang('en'); return 'en'; }
  if (q === 'zh-Hant' || q === 'zh' || q === 'zh-TW') { saveLang('zh-Hant'); return 'zh-Hant'; }
  const saved = readSavedLang();
  if (saved) return saved;
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language || ''];
  return langs.some(l => /^zh\b/i.test(l) && !/hans|cn|sg/i.test(l)) ? 'zh-Hant' : 'en';
}
function syncUrlLang(val) {
  try {
    const u = new URL(location.href);
    if (u.searchParams.get('lang') !== val) {
      u.searchParams.set('lang', val);
      history.replaceState(null, '', u);
    }
  } catch {}
}

const pageId = document.body.dataset.page || 'home';
let locale = detectLocale();
let activeFilter = 'all';

function renderBookshelf() {
  const grid = document.getElementById('books-grid');
  const filterBar = document.getElementById('filter-bar');
  if (!grid || !filterBar) return;

  const regionSet = new Set(BOOKS.map(b => b.region));
  const filters = ['all', 'live', ...regionSet];
  filterBar.replaceChildren();
  for (const fk of filters) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-pill';
    btn.dataset.filter = fk;
    btn.setAttribute('aria-pressed', String(fk === activeFilter));
    btn.textContent = REGIONS[locale][fk] || fk;
    btn.onclick = () => { activeFilter = fk; renderBookshelf(); };
    filterBar.append(btn);
  }

  const shown = BOOKS.filter(b => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'live') return b.status === 'live';
    return b.region === activeFilter;
  });

  grid.replaceChildren();
  for (const b of shown) {
    const copy = b[locale];
    const card = document.createElement('article');
    card.className = 'book-card ' + (b.status === 'live' ? 'is-live' : 'is-wip');

    const fitClass = b.coverFit === 'contain' ? ' fit-contain' : '';
    if (b.status === 'live') {
      const a = document.createElement('a');
      a.className = 'book-plate' + fitClass;
      a.href = copy.fullUrl;
      a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', copy.title);
      const im = document.createElement('img');
      im.src = b.cover; im.alt = copy.title; im.width = 600; im.height = 750;
      im.decoding = 'async';
      a.append(im);
      card.append(a);
    } else {
      // Show the real printed cover completely unobstructed; status sits cleanly in the meta row below
      const wrap = document.createElement('div');
      wrap.className = 'book-plate' + fitClass;
      const im = document.createElement('img');
      im.src = b.cover; im.alt = copy.title; im.width = 800; im.height = 1000;
      wrap.append(im);
      card.append(wrap);
    }

    const body = document.createElement('div');
    body.className = 'book-body';
    const row = document.createElement('div');
    row.className = 'book-meta-row';
    const vt = document.createElement('span');
    vt.className = 'vol-tag';
    vt.textContent = locale === 'zh-Hant' ? `第 ${Number(b.vol)} 冊・${copy.city}` : `Vol. ${b.vol} · ${copy.city}`;
    const st = document.createElement('span');
    st.className = 'status-label' + (b.status === 'live' ? ' live' : '');
    st.textContent = copy.badge;
    row.append(vt, st);

    const h3 = document.createElement('h3');
    h3.className = 'book-title';
    h3.textContent = copy.title;
    const p = document.createElement('p');
    p.textContent = copy.summary;
    body.append(row, h3, p);

    if (b.status === 'live') {
      const acts = document.createElement('div');
      acts.className = 'book-actions';
      const b1 = document.createElement('a');
      b1.className = 'book-btn solid';
      b1.href = copy.fullUrl; b1.target = '_blank'; b1.rel = 'noopener';
      b1.textContent = copy.fullCta;
      acts.append(b1);
      if (copy.freeUrl) {
        const b2 = document.createElement('a');
        b2.className = 'book-btn ghost';
        b2.href = copy.freeUrl; b2.target = '_blank'; b2.rel = 'noopener';
        b2.textContent = copy.freeCta;
        acts.append(b2);
      }
      body.append(acts);
    } else if (copy.wipNote) {
      const note = document.createElement('p');
      note.className = 'book-wip-note';
      note.textContent = copy.wipNote;
      body.append(note);
    }

    card.append(body);
    grid.append(card);
  }
}

function applyLocale(next, fromClick = false) {
  locale = next === 'zh-Hant' ? 'zh-Hant' : 'en';
  const t = T[locale];
  const ed = EDITIONS[locale];
  document.documentElement.lang = locale;
  document.title = (PAGE_TITLES[pageId] || PAGE_TITLES.home)[locale];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (t[k] !== undefined) el.textContent = t[k];
  });
  document.querySelectorAll('[data-i18n-label]').forEach(el => {
    const k = el.dataset.i18nLabel;
    if (t[k] !== undefined) {
      el.setAttribute('aria-label', t[k]);
      if (el.tagName === 'BUTTON') el.title = t[k];
    }
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const k = el.dataset.i18nAlt;
    if (t[k] !== undefined) el.alt = t[k];
  });

  document.querySelectorAll('[data-internal-href]').forEach(a => {
    const base = a.dataset.internalHref;
    a.href = base + '?lang=' + locale;
  });

  updateCcestaLinks();
  document.querySelectorAll('[data-vienna-full]').forEach(a => { a.href = ed.viennaFull; });
  document.querySelectorAll('[data-gta-link]').forEach(a => { a.href = ed.gta; });
  document.querySelectorAll('[data-klook-shop]').forEach(a => { a.href = ed.klook; });
  const kCode = document.getElementById('klook-code');
  if (kCode) kCode.hidden = locale !== 'zh-Hant';
  document.querySelectorAll('[data-story]').forEach(a => {
    if (ed.stories[a.dataset.story]) a.href = ed.stories[a.dataset.story];
  });

  const langBtn = document.getElementById('language-toggle');
  if (langBtn) {
    langBtn.textContent = locale === 'en' ? '繁中' : 'EN';
    langBtn.lang = locale === 'en' ? 'zh-Hant' : 'en';
    langBtn.setAttribute('aria-label', t.language);
    langBtn.title = t.language;
  }

  renderBookshelf();

  if (fromClick) {
    saveLang(locale);
    syncUrlLang(locale);
  }
  document.documentElement.classList.remove('i18n-pending');
}

document.getElementById('language-toggle')?.addEventListener('click', () => {
  applyLocale(locale === 'en' ? 'zh-Hant' : 'en', true);
});
const syncExternalLocale = () => {
  const saved = readSavedLang();
  if (saved && saved !== locale) {
    applyLocale(saved, false);
    syncUrlLang(saved);
  }
};
window.addEventListener('pageshow', syncExternalLocale);
window.addEventListener('storage', e => { if (e.key === LANG_KEY) syncExternalLocale(); });

const darkPref = window.matchMedia('(prefers-color-scheme: dark)');
const themeBtn = document.getElementById('theme-toggle');
function isDark() {
  return document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && darkPref.matches);
}
function updateCcestaLinks() {
  const th = isDark() ? 'dark' : 'light';
  document.querySelectorAll('[data-ccesta-path]').forEach(a => {
    a.href = 'https://ccesta.thechrisxc.com/' + a.dataset.ccestaPath + '?lang=' + locale + '&theme=' + th;
  });
}
function syncTheme() {
  try {
    const tq = new URLSearchParams(location.search).get('theme');
    if (tq === 'light' || tq === 'dark') {
      document.documentElement.dataset.theme = tq;
      localStorage.setItem(THEME_KEY, tq);
    } else {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
    }
  } catch {}
  themeBtn?.setAttribute('aria-pressed', String(isDark()));
  updateCcestaLinks();
}
themeBtn?.addEventListener('click', () => {
  const val = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = val;
  try { localStorage.setItem(THEME_KEY, val); } catch {}
  syncTheme();
});
darkPref.addEventListener?.('change', syncTheme);
window.addEventListener('pageshow', syncTheme);
window.addEventListener('storage', e => { if (e.key === THEME_KEY) syncTheme(); });

const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toastTimer = setTimeout(() => toast.replaceChildren(), 3000);
}
function legacyCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.readOnly = true;
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.append(ta); ta.select(); ta.setSelectionRange(0, text.length);
  try { return document.execCommand('copy'); } catch { return false; } finally { ta.remove(); }
}
async function copyVal(ev, val, kind) {
  const trigger = ev.currentTarget;
  let ok = false;
  if (navigator.clipboard?.writeText) { try { await navigator.clipboard.writeText(val); ok = true; } catch {} }
  if (!ok) ok = legacyCopy(val);
  const t = T[locale];
  if (ok) { trigger.focus(); showToast(kind === 'email' ? t.copiedEmail : t.copiedCode); return; }
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = t.manual;
  const inp = document.createElement('input');
  inp.value = val; inp.readOnly = true; inp.className = 'manual';
  inp.setAttribute('aria-label', kind === 'email' ? t.emailField : t.codeField);
  toast.append(inp); inp.focus(); inp.select();
  inp.addEventListener('keydown', e => { if (e.key === 'Escape') { toast.replaceChildren(); trigger.focus(); } });
}
document.querySelectorAll('[data-copy-email]').forEach(b => b.addEventListener('click', e => copyVal(e, CONTACT_EMAIL, 'email')));
document.getElementById('copy-code')?.addEventListener('click', e => copyVal(e, KLOOK_CODE, 'code'));

syncTheme();
applyLocale(locale, false);
