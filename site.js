import { BOOKS, REGIONS } from './books.js?v=4';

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
    creatorIntro: 'Solo travel photography, city walking guides, free video tools and desk-break browser games.',
    navHome: 'Home', navGuides: 'Guides', navTools: 'Tools', navPlay: 'Play',
    navLabel: 'Site navigation', socials: 'Social links and settings',
    theme: 'Toggle light or dark mode', emailCopy: 'Copy email address work@thechrisxc.com',
    collabHint: 'Collabs & licensing:',
    copiedEmail: 'Email copied: work@thechrisxc.com',
    copiedCode: 'Code copied: THECHRISXC',
    manual: 'Copy this: ', emailField: 'Email address', codeField: 'Discount code',
    closeNotice: 'Close',
    language: '切換為繁體中文',

    // Home Hero
    kicker: 'The City Diaries · Vol. 01',
    plateMetaLeft: 'Vol. 01 · Vienna',
    plateMetaRight: 'EN & ZH-TW PDF',
    titleFirst: 'A Few Days', titleSecond: ' in Vienna',
    subtitle: 'A Photography & Walking Guide',
    summary: 'Golden-hour photo spots, three walks and four real winter days in Vienna, photographed and mapped on foot.',
    freeGuide: 'Get free mini-guide',
    guide: 'View full guide',
    allGuides: 'All guides →',
    freeGuideNote: 'One Day in Vienna · English & Traditional Chinese PDFs',
    nextVolNote: 'Vol. 02 Bratislava · coming soon',
    coverLink: 'View A Few Days in Vienna on Gumroad',
    coverAlt: 'Cover of A Few Days in Vienna',

    // CCESTA Studio (Home & Tools)
    toolSecTitle: 'CCESTA Studio', toolSecSub: 'Free browser tools for 3D globe videos & flight stickers', allTools: 'All tools →',
    ccestaKicker: 'CCESTA · FREE & ON-DEVICE',
    ccestaTitle: '3D Globe Travel Video & Flight Stickers',
    ccestaDesc: 'Turn flights, trains, buses and road trips into an animated 9:16 globe video or a clean transparent flight sticker. Made on your device with no sign-up.',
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
    playSecTitle: 'Desk-Break Games', playSecSub: 'Free browser games · press B any time to switch to boss view', allGames: 'All games →',
    tidyKicker: '01 · Cosy ASMR',
    boxboxKicker: '02 · 3-Min Grand Prix',
    tidyTitle: 'Sunday Tidy · Desk-Break Organiser',
    tidyDesc: 'A calm, untimed browser game with tactile ASMR clicks, seasonal and race-weekend trays, and a quick boss key.',
    boxboxTitle: 'BOX BOX · Sunday Grand Prix',
    boxboxDesc: '3-minute Black & Gold pit-wall strategy with Lights Out starts, wet-weather tyre calls and 2.0s pit stops.',
    playCta: 'Play free in browser ↗',

    // Medium & Klook
    medium: 'Field Notes on Medium', mediumSub: 'Practical transport breakdowns, real budgets and travel photography',
    mediumAll: 'More on Medium ↗', readMedium: 'Read on Medium ↗',
    transitTitle: 'Vienna Public Transit Tickets Explained: How I Overpaid on My Trip',
    transitDesc: 'What I paid, when a 7-day ticket makes sense, and how two tourist cards compare.',
    passTitle: 'Is the Vienna Pass Worth It? How I Decided for My 4-Day Trip',
    passDesc: 'How I compared the passes with individual tickets, plus a prompt to check your own itinerary.',
    klook: 'Klook Travel Shop', klookSub: 'Attraction tickets, day trips, concerts and stays I actually book',
    klookBrowse: 'Browse picks', codeLabel: 'Code', codeCopy: 'Copy Klook code THECHRISXC',
    affiliate: 'I may earn a commission through the Klook link.',

    // Guides Subpage
    guidesKicker: 'The City Diaries',
    guidesH1: 'Photography & Walking Guides',
    guidesLead: 'Real itineraries, golden-hour photo spots and walkable city maps, published city by city.',
    gumroadShop: 'Gumroad shop ↗',
    freeShelfKicker: 'Free Mini-Guide',
    freeShelfTitle: 'One Day in Vienna · Free Mini-Guide',
    freeShelfDesc: 'Try a full day’s route before you buy. Includes both English and Traditional Chinese PDFs.',
    freeShelfBtn: 'Download free PDF ↗',
    freeCoverLink: 'Download One Day in Vienna free mini-guide',
    freeCoverAlt: 'Cover of One Day in Vienna free mini-guide',
    shelfHeading: 'Collected Volumes', shelfSub: 'Filter by availability or region',
    filterLabel: 'Filter guides',
    companionTitle: 'City Companion Reading', companionSub: 'Deep-dive Vienna transport & pass notes on Medium',
    travelPicksHeading: 'Travel Planning Picks', travelPicksSub: 'Tickets & day trips I actually use',

    // Tools Subpage
    toolsKicker: 'Creator Studio',
    toolsH1: 'Tools & Tutorials',
    toolsLead: 'Free browser tools built for my own travel reels. No sign-up, and your photos and routes stay on your device.',
    tutHeading: 'Short-Form Tutorials', tutSub: 'Step-by-step edits & copyable prompts',
    tutTag: 'Tutorial · Free Prompt',
    gtaTitle: 'GTA Trends Tutorial',
    gtaDesc: 'Recreate the GTA character-select look using your own travel photos and a ready-to-copy prompt.',
    gtaCta: 'Open tutorial ↗',

    // Play Subpage
    playKicker: 'Mini Games',
    playH1: 'Cosy & Pit-Wall Breaks',
    playLead: 'Lightweight browser games built for a 3-minute desk break. Free, no downloads, press B any time for boss view.',
    playCollabLead: 'Brand or custom tray collabs:',
    playCollabDesc: 'Want a bespoke tray or interactive mini-game edition? Reach out at'
  },
  'zh-Hant': {
    tagline: '走到哪，拍到哪',
    creatorIntro: '一個人旅行拍照，把走過的路做成城市指南、免費影片工具與網頁小遊戲。',
    navHome: '首頁', navGuides: '旅遊指南', navTools: '工具', navPlay: '小遊戲',
    navLabel: '網站分頁導覽', socials: '社群連結與設定',
    theme: '切換淺色或深色模式', emailCopy: '複製信箱 work@thechrisxc.com',
    collabHint: '合作與照片授權：',
    copiedEmail: '已複製信箱：work@thechrisxc.com',
    copiedCode: '已複製優惠碼：THECHRISXC',
    manual: '請複製這段文字：', emailField: '信箱', codeField: '優惠碼',
    closeNotice: '關閉',
    language: 'Switch to English',

    // Home Hero
    kicker: 'The City Diaries · 第 1 冊',
    plateMetaLeft: '第 1 冊 · 維也納',
    plateMetaRight: '英文／繁中 PDF',
    titleFirst: '在維也納', titleSecond: '的那幾天',
    subtitle: '攝影與城市漫步指南',
    summary: '用雙腳走了四天的維也納：三條散步路線、黃金時刻拍攝點與在地交通筆記。',
    freeGuide: '領取免費試閱版',
    guide: '看繁中完整版',
    allGuides: '瀏覽全部指南 →',
    freeGuideNote: '在維也納的一天 · 一次下載英文與繁中 PDF',
    nextVolNote: '第 2 冊布拉提斯拉瓦 · 即將上架',
    coverLink: '在 Gumroad 查看《在維也納的那幾天》繁中版',
    coverAlt: '《在維也納的那幾天》封面',

    // CCESTA Studio
    toolSecTitle: 'CCESTA 創作者工具', toolSecSub: '免費製作 3D 地球旅行影片與透明飛行貼紙', allTools: '全部工具 →',
    ccestaKicker: 'CCESTA · 免費免登入',
    ccestaTitle: '3D 地球旅行影片與透明飛行貼紙',
    ccestaDesc: '把飛機、火車、巴士與自駕路線做成 9:16 動態地球影片或透明飛行貼紙，全程在你的裝置上完成，照片與路線檔案不上傳。',
    modeGlobeTitle: '3D 地球旅行影片',
    modeGlobeSub: '9:16 動態路線影片（飛機、火車、巴士、自駕）',
    modeGlobeCta: '開始製作 ↗',
    modeRecapTitle: '多段航班回顧貼紙',
    modeRecapSub: '年度多段航線透明 PNG，直接疊在限動與短影音',
    modeRecapCta: '開啟 ↗',
    modeSingleTitle: '單段飛行貼紙',
    modeSingleSub: '極簡單段航線標籤，適合登機日限動與照片',
    modeSingleCta: '開啟 ↗',

    // Games
    playSecTitle: '療癒網頁小遊戲', playSecSub: '免下載免費開玩 · 按 B 秒切老闆畫面', allGames: '全部小遊戲 →',
    tidyKicker: '01 · 療癒 ASMR',
    boxboxKicker: '02 · 3 分鐘大獎賽',
    tidyTitle: 'Sunday Tidy · 桌面收納療癒遊戲',
    tidyDesc: '沒有計時壓力的 ASMR 桌面收納小遊戲，內含節慶與賽事週末主題收納盤，按 B 秒切工作筆記畫面。',
    boxboxTitle: 'BOX BOX · 3 分鐘大獎賽策略遊戲',
    boxboxDesc: '黑金質感車隊指揮台：紅燈熄滅起跑、雨戰換胎策略、2 秒手動進站與一鍵切老闆畫面。',
    playCta: '免費免下載開玩 ↗',

    // Medium & Klook
    medium: 'Medium 旅遊筆記', mediumSub: '交通實測、花費整理與城市散步觀察',
    mediumAll: '到 Medium 看更多 ↗', readMedium: '在 Medium 閱讀 ↗',
    transitTitle: '維也納市區交通票攻略：買貴親身經驗，告訴你怎麼買最划算',
    transitDesc: '我那次是怎麼買貴的？比較單程票、7 日票和兩種旅客交通卡。',
    passTitle: '維也納通票（Vienna PASS）划算嗎？我的 4 天行程實測分析',
    passDesc: '用我的四天行程比較通票和單買門票，附上可複製的 AI 提示詞。',
    klook: 'Klook 旅遊選物店', klookSub: '我自己常訂的門票、一日遊、音樂會與住宿',
    klookBrowse: '逛逛選物', codeLabel: '優惠碼', codeCopy: '複製 Klook 優惠碼 THECHRISXC',
    affiliate: '透過 Klook 連結預訂，我可能會收到分潤。',

    // Guides Subpage
    guidesKicker: 'The City Diaries',
    guidesH1: '城市攝影與散步指南書庫',
    guidesLead: '親自走過的路線、黃金時刻拍攝點與散步地圖，隨著旅程陸續推出更多城市。',
    gumroadShop: '前往 Gumroad 商店 ↗',
    freeShelfKicker: '免費試閱版',
    freeShelfTitle: '在維也納的一天 · 免費試閱版',
    freeShelfDesc: '先免費體驗排版與散步路線風格，一次下載就有英文與繁中兩版 PDF。',
    freeShelfBtn: '免費下載 PDF ↗',
    freeCoverLink: '免費下載《在維也納的一天》試閱版',
    freeCoverAlt: '《在維也納的一天》免費試閱版封面',
    shelfHeading: '全系列書架', shelfSub: '依上架狀態或地區瀏覽',
    filterLabel: '篩選旅遊指南',
    companionTitle: '同城市深度攻略', companionSub: 'Medium 實測交通票與景點通票分析',
    travelPicksHeading: '旅遊訂票資源', travelPicksSub: '我自己常訂的門票與一日遊',

    // Tools Subpage
    toolsKicker: '創作者工具箱',
    toolsH1: '免費工具與短影音教學',
    toolsLead: '自己拍片做回顧時順手開發的瀏覽器小工具，免費免登入，照片與路線檔案只在你的裝置上處理。',
    tutHeading: '短影音剪輯教學', tutSub: '可直接套用的步驟與提示詞',
    tutTag: '短影音教學 · 附提示詞',
    gtaTitle: 'GTA 風格短影音教學',
    gtaDesc: '用自己的旅遊照片和可複製的提示詞，快速做出 GTA 角色風格短片。',
    gtaCta: '看完整教學 ↗',

    // Play Subpage
    playKicker: '網頁小遊戲館',
    playH1: '3 分鐘放空與賽道策略',
    playLead: '打開瀏覽器就能玩的小品遊戲，免費免安裝、無廣告干擾，按 B 隨時秒切老闆畫面。',
    playCollabLead: '品牌客製合作：',
    playCollabDesc: '想為品牌打造專屬收納盤或互動小遊戲？歡迎來信'
  }
};

// Clean brand shortlinks for Medium per brand spec
const EDITIONS = {
  en: {
    viennaFull: 'https://shop.thechrisxc.com/l/vienna-guide',
    klook: 'https://www.klook.com/kreatorshop/thechrisxc/?aid=146795&utm_medium=affiliate-alwayson&utm_source=non-network&utm_campaign=146795',
    gta: 'https://thechrisxc.github.io/gta-trends-tutorial/',
    stories: {
      transit: 'https://medium.com/p/ad6d41d0f656',
      pass: 'https://medium.com/p/fa18c31fb329'
    }
  },
  'zh-Hant': {
    viennaFull: 'https://shop.thechrisxc.com/l/vienna-guide-zh',
    klook: 'https://www.klook.com/zh-TW/kreatorshop/thechrisxc/?aid=146795&utm_medium=affiliate-alwayson&utm_source=non-network&utm_campaign=146795',
    gta: 'https://thechrisxc.github.io/gta-trends-tutorial/zh.html',
    stories: {
      transit: 'https://medium.com/p/7987de2e5d19',
      pass: 'https://medium.com/p/12facbf03afb'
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
function pickBrowserLang() {
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language || ''];
  for (const l of langs) {
    if (/^en\b/i.test(l)) return 'en';
    if (/^zh\b/i.test(l)) return /hans|cn|sg/i.test(l) ? 'en' : 'zh-Hant';
  }
  return 'en';
}
function detectLocale() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en') { saveLang('en'); return 'en'; }
  if (q === 'zh-Hant' || q === 'zh' || q === 'zh-TW') { saveLang('zh-Hant'); return 'zh-Hant'; }
  const saved = readSavedLang();
  if (saved) return saved;
  return pickBrowserLang();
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
function syncUrlTheme(val) {
  try {
    const u = new URL(location.href);
    if (u.searchParams.has('theme') && u.searchParams.get('theme') !== val) {
      u.searchParams.set('theme', val);
      history.replaceState(null, '', u);
    }
  } catch {}
}

const pageId = document.body.dataset.page || 'home';
let locale = detectLocale();
let activeFilter = 'all';

function renderBookshelf(restoreFocusKey = '') {
  const grid = document.getElementById('books-grid');
  const filterBar = document.getElementById('filter-bar');
  if (!grid || !filterBar) return;

  filterBar.setAttribute('aria-label', T[locale].filterLabel);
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
    btn.onclick = () => { activeFilter = fk; renderBookshelf(fk); };
    filterBar.append(btn);
  }
  if (restoreFocusKey) {
    filterBar.querySelector(`[data-filter="${restoreFocusKey}"]`)?.focus({ preventScroll: true });
  }

  const shown = BOOKS.filter(b => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'live') return b.status === 'live';
    return b.region === activeFilter;
  });

  grid.replaceChildren();
  for (const b of shown) {
    const copy = b[locale];
    const coverSrc = typeof b.cover === 'string' ? b.cover : (b.cover[locale] || b.cover.en);
    const card = document.createElement('article');
    card.className = 'book-card ' + (b.status === 'live' ? 'is-live' : 'is-wip');

    if (b.status === 'live') {
      const a = document.createElement('a');
      a.className = 'book-plate';
      a.href = copy.fullUrl;
      a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', copy.title);
      const im = document.createElement('img');
      im.src = coverSrc; im.alt = copy.title; im.width = 800; im.height = 1000;
      im.decoding = 'async';
      a.append(im);
      card.append(a);
    } else {
      const wrap = document.createElement('div');
      wrap.className = 'book-plate';
      const im = document.createElement('img');
      im.src = coverSrc; im.alt = copy.title; im.width = 800; im.height = 1000;
      im.loading = 'lazy'; im.decoding = 'async';
      wrap.append(im);
      card.append(wrap);
    }

    const body = document.createElement('div');
    body.className = 'book-body';
    const row = document.createElement('div');
    row.className = 'book-meta-row';
    const vt = document.createElement('span');
    vt.className = 'vol-tag';
    vt.textContent = locale === 'zh-Hant' ? `第 ${Number(b.vol)} 冊 · ${copy.city}` : `Vol. ${b.vol} · ${copy.city}`;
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
  document.querySelectorAll('[data-cover-en][data-cover-zh]').forEach(img => {
    const nextSrc = locale === 'zh-Hant' ? img.dataset.coverZh : img.dataset.coverEn;
    if (nextSrc && img.getAttribute('src') !== nextSrc) img.setAttribute('src', nextSrc);
  });

  updateNavLinks();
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
function readSavedTheme() {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return (v === 'light' || v === 'dark') ? v : '';
  } catch { return ''; }
}
function isDark() {
  return document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && darkPref.matches);
}
function updateThemeColorMeta() {
  const dark = isDark();
  const hex = dark ? '#12110e' : '#faf7f1';
  let meta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.append(meta);
  }
  meta.content = hex;
}
function updateNavLinks() {
  const explicitTheme = document.documentElement.dataset.theme;
  const th = isDark() ? 'dark' : 'light';
  document.querySelectorAll('[data-internal-href]').forEach(a => {
    const base = a.dataset.internalHref;
    a.href = base + '?lang=' + locale + (explicitTheme ? '&theme=' + explicitTheme : '');
  });
  document.querySelectorAll('[data-ccesta-path]').forEach(a => {
    a.href = 'https://ccesta.thechrisxc.com/' + a.dataset.ccestaPath + '?lang=' + locale + '&theme=' + th;
  });
}
function applyTheme(val, fromClick = false) {
  if (val === 'light' || val === 'dark') {
    document.documentElement.dataset.theme = val;
    try { localStorage.setItem(THEME_KEY, val); } catch {}
    if (fromClick) syncUrlTheme(val);
  }
  themeBtn?.setAttribute('aria-pressed', String(isDark()));
  updateThemeColorMeta();
  updateNavLinks();
}
function initTheme() {
  const tq = new URLSearchParams(location.search).get('theme');
  if (tq === 'light' || tq === 'dark') applyTheme(tq, false);
  else applyTheme(readSavedTheme(), false);
}
function syncStoredTheme() {
  const saved = readSavedTheme();
  if (saved && saved !== document.documentElement.dataset.theme) applyTheme(saved, false);
  else {
    themeBtn?.setAttribute('aria-pressed', String(isDark()));
    updateThemeColorMeta();
    updateNavLinks();
  }
}
themeBtn?.addEventListener('click', () => {
  applyTheme(isDark() ? 'light' : 'dark', true);
});
darkPref.addEventListener?.('change', syncStoredTheme);
window.addEventListener('pageshow', syncStoredTheme);
window.addEventListener('storage', e => { if (e.key === THEME_KEY) syncStoredTheme(); });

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
  toast.replaceChildren();
  const lbl = document.createElement('span');
  lbl.textContent = t.manual;
  const inp = document.createElement('input');
  inp.value = val; inp.readOnly = true; inp.className = 'manual';
  inp.setAttribute('aria-label', kind === 'email' ? t.emailField : t.codeField);
  const cls = document.createElement('button');
  cls.type = 'button'; cls.className = 'toast-close';
  cls.setAttribute('aria-label', t.closeNotice);
  cls.textContent = '×';
  cls.onclick = () => { toast.replaceChildren(); trigger.focus(); };
  toast.append(lbl, inp, cls);
  inp.focus(); inp.select();
  inp.addEventListener('keydown', e => { if (e.key === 'Escape') { toast.replaceChildren(); trigger.focus(); } });
}
document.querySelectorAll('[data-copy-email]').forEach(b => b.addEventListener('click', e => copyVal(e, CONTACT_EMAIL, 'email')));
document.getElementById('copy-code')?.addEventListener('click', e => copyVal(e, KLOOK_CODE, 'code'));

initTheme();
applyLocale(locale, false);
