let BOOKS = null;
let REGIONS = null;
let booksLoading = null;

const LANG_KEY = 'thechrisxc-language';
const THEME_KEY = 'thechrisxc-theme';
const CONTACT_EMAIL = 'work@thechrisxc.com';
const KLOOK_CODE = 'THECHRISXC';
const PAGE_DESCS = {
  home:   { en: 'City guides, travel stories, photography, free travel video tools and browser games by Chris C.', 'zh-Hant': 'Chris C 的城市攝影散步指南、旅行文章、免費 3D 地球影片工具與桌面網頁小遊戲。' },
  guides: { en: 'The City Diaries photography and walking guides by Chris C. Free mini-guide and full digital editions.', 'zh-Hant': 'The City Diaries 城市攝影與散步指南書庫：免費試閱版與完整數位指南。' },
  tools:  { en: 'Free travel video tools (CCESTA 3D globe map & flight stickers) and short-form editing tutorials by Chris C.', 'zh-Hant': '免費旅行影片工具（CCESTA 3D 地球地圖與飛行貼紙）與短影音剪輯教學。' },
  play:   { en: 'Free browser desk-break games by Chris C: Sunday Tidy ASMR organiser, BOX BOX Sunday Grand Prix and TKG Kyoto Egg Rice.', 'zh-Hant': '免費免下載的桌面網頁小遊戲：Sunday Tidy 療癒收納、BOX BOX 3 分鐘大獎賽與 TKG 黃金雞蛋拌飯食堂。' },
  sites:  { en: 'Companion projects and independent hubs by Chris C — including Anatomith 3D Body Science & Pigment Lab.', 'zh-Hant': 'Chris C 的獨立延伸網站與創作計畫：收錄 Anatomith 零血腥 3D 人體科學互動實驗室等獨立計畫。' }
};
const CANONICAL_BASE = {
  home: 'https://thechrisxc.com/',
  guides: 'https://thechrisxc.com/guides.html',
  tools: 'https://thechrisxc.com/tools.html',
  play: 'https://thechrisxc.com/play.html',
  sites: 'https://thechrisxc.com/sites.html'
};
function isBackForwardNav() {
  try {
    const nav = performance.getEntriesByType?.('navigation')?.[0];
    if (nav) return nav.type === 'back_forward';
    return performance.navigation?.type === 2;
  } catch { return false; }
}
function isStorageWritable() {
  try { const k = '__txc_t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return true; } catch { return false; }
}
const STORAGE_OK = isStorageWritable();

const PAGE_TITLES = {
  home:   { en: 'Chris C | Travel & Photography',           'zh-Hant': 'Chris C｜旅遊與攝影' },
  guides: { en: 'The City Diaries · Guides | THECHRISXC',   'zh-Hant': '旅遊指南書庫 · The City Diaries｜THECHRISXC' },
  tools:  { en: 'Tools & Tutorials | THECHRISXC',           'zh-Hant': '工具與教學｜THECHRISXC' },
  play:   { en: 'Mini Games | THECHRISXC',                  'zh-Hant': '網頁小遊戲｜THECHRISXC' },
  sites:  { en: 'Other Sites | THECHRISXC',                 'zh-Hant': '其他網站｜THECHRISXC' }
};

const T = {
  en: {
    tagline: 'always somewhere, capturing something',
    creatorIntro: 'Solo travel photography, city walking guides, free video tools and desk-break browser games.',
    navHome: 'Home', navGuides: 'Guides', navTools: 'Tools', navPlay: 'Play', navSites: 'Sites',
    navLabel: 'Site navigation', socials: 'Social links and settings', footerSocials: 'Social links',
    theme: 'Toggle light or dark mode', emailCopy: 'Copy email address work@thechrisxc.com',
    collabHint: 'Collabs & licensing:',
    copiedEmail: 'Email copied: work@thechrisxc.com',
    copiedCode: 'Code copied: THECHRISXC',
    manual: 'Copy this: ', emailField: 'Email address', codeField: 'Discount code',
    closeNotice: 'Close',
    language: '繁中，切換為繁體中文',

    // Home Hero
    kicker: 'The City Diaries · Vol. 01',
    plateMetaLeft: 'Vol. 01 · Vienna',
    plateMetaRight: 'EN & ZH-TW PDF',
    titleFirst: 'A Few Days', titleSecond: ' in Vienna',
    subtitle: 'A Photography & Walking Guide',
    summary: 'Golden-hour photo spots, three walks and four real winter days in Vienna, photographed and mapped on foot.',
    freeGuide: 'Get free mini-guide',
    guide: 'Full guide · US$15',
    allGuides: 'All guides →',
    freeGuideNote: 'One Day in Vienna · English & Traditional Chinese PDFs',
    nextVolNote: 'Vol. 02 Bratislava · coming soon',
    coverLink: 'Try the free One Day in Vienna mini-guide',
    coverAlt: 'Cover of A Few Days in Vienna',
    fbV1Tag: 'Vol. 01 · Vienna, Austria', fbV1Badge: 'Available · EN & ZH-TW',
    fbV1Title: 'A Few Days in Vienna', fbV1Desc: 'Three walks, four real winter days, golden-hour photo spots and local transport notes.',
    fbV1Full: 'Full guide · US$15', fbV1Free: 'Free mini-guide',
    fbV2Tag: 'Vol. 02 · Bratislava, Slovakia', fbV2Badge: 'In Progress',
    fbV2Title: 'A Few Days in Bratislava', fbV2Desc: 'Snowy castle viewpoints, quiet Old Town lanes and winter Danube walks.',
    fbV2Wip: 'Coming soon',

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
    ccestaLightAlt: 'CCESTA 3D Globe Travel Video Editorial Linen preview',
    ccestaDarkAlt: 'CCESTA 3D Globe Travel Video Obsidian Gold preview',

    // Games (Home & Play)
    playSecTitle: 'Desk-Break Games', playSecSub: 'Free browser games · press B any time to switch to boss view', allGames: 'All games →',
    tidyKicker: '01 · Cosy ASMR',
    boxboxKicker: '02 · 3-Min Grand Prix',
    tkgKicker: '03 · Kyoto Diner',
    tidyTitle: 'Sunday Tidy · Desk Organiser',
    tidyDesc: 'A calm, untimed browser game with tactile ASMR clicks, seasonal and race-weekend trays, and a quick boss key.',
    boxboxTitle: 'BOX BOX · Sunday Grand Prix',
    boxboxDesc: '3-minute Black & Gold pit-wall strategy with Lights Out starts, wet-weather tyre calls and 2.0s pit stops.',
    tkgTitle: 'TKG · Kyoto Egg Rice',
    tkgDesc: 'Sunlit Kyoto farm-to-bowl diner: harvest rice, raise hens, run dine-in, drive-through and 18 helpers.',
    tidyAlt: 'Sunday Tidy browser game',
    boxboxAlt: 'BOX BOX Sunday Grand Prix browser game',
    tkgAlt: 'TKG Kyoto Egg Rice browser game',
    gtaAlt: 'GTA Trends Tutorial preview',
    playCta: 'Play free in browser ↗',

    // Medium & Klook
    medium: 'Field Notes on Medium', mediumSub: 'Practical transport breakdowns, real budgets and travel photography',
    mediumAll: 'More on Medium ↗', readMedium: 'Read on Medium ↗',
    transitTitle: 'Vienna Public Transit Tickets Explained: How I Overpaid on My Trip',
    transitDesc: 'What I paid, when a 7-day ticket makes sense, and how two tourist cards compare.',
    passTitle: 'Is the Vienna PASS Worth It? How I Decided for My 4-Day Trip',
    passDesc: 'How I compared the passes with individual tickets, plus an AI prompt to check your own itinerary.',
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
    gtaInlineSub: 'Character-select reel edit with your travel photos',
    gtaDesc: 'Recreate the GTA character-select look using your own travel photos and a ready-to-copy prompt.',
    gtaCta: 'Open tutorial ↗',

    // Sites Subpage
    sitesKicker: 'Companion Websites',
    sitesH1: 'Other Sites',
    sitesLead: 'Independent sites and interactive projects by Chris C.',
    anaSecHeading: 'Anatomith · 3D Body Science',
    anaSecSub: 'Zero-gore 3D science channel & interactive Hair × Eye genetics simulator',
    anaKicker: 'ANATOMITH · ZERO-GORE 3D & LAB',
    anaCardTitle: 'Hair & Eye Pigment Lab',
    anaDesc: 'Explore 64 hair and eye colour combinations and see how light scatters in the iris.',
    anaBtnLab: 'Explore Pigment Lab',
    anaBtnShorts: 'Watch Anatomith on YouTube',
    anaBtnHub: 'Visit Anatomith',
    anaLightAlt: 'Pigment Lab Light Paper preview',
    anaDarkAlt: 'Pigment Lab Dark X-Ray preview',

    // Play Subpage
    playKicker: 'Mini Games',
    playH1: 'Cosy, Pit-Wall & Diner Breaks',
    playLead: 'Lightweight browser games built for a quick desk break. Free, no downloads, press B any time for boss view.',
    playCollabLead: 'Brand or custom game collabs:',
    playCollabDesc: 'Want a bespoke tray, diner or interactive mini-game edition?'
  },
  'zh-Hant': {
    tagline: '走到哪，拍到哪',
    creatorIntro: '一個人旅行拍照，把走過的路做成城市指南、免費影片工具與網頁小遊戲。',
    navHome: '首頁', navGuides: '旅遊指南', navTools: '工具', navPlay: '小遊戲', navSites: '其他網站',
    navLabel: '網站分頁導覽', socials: '社群連結與設定', footerSocials: '社群連結',
    theme: '切換淺色或深色模式', emailCopy: '複製信箱 work@thechrisxc.com',
    collabHint: '合作與照片授權：',
    copiedEmail: '已複製信箱：work@thechrisxc.com',
    copiedCode: '已複製優惠碼：THECHRISXC',
    manual: '請複製這段文字：', emailField: '信箱', codeField: '優惠碼',
    closeNotice: '關閉',
    language: 'EN — Switch to English',

    // Home Hero
    kicker: 'The City Diaries · 第 1 冊',
    plateMetaLeft: '第 1 冊 · 維也納',
    plateMetaRight: '英文／繁中 PDF',
    titleFirst: '在維也納', titleSecond: '的那幾天',
    subtitle: '攝影與城市漫步指南',
    summary: '用雙腳走了四天的維也納：三條散步路線、黃金時刻拍攝點與在地交通筆記。',
    freeGuide: '領取免費試閱版',
    guide: '繁中完整版 · US$15',
    allGuides: '瀏覽全部指南 →',
    freeGuideNote: '在維也納的一天 · 一次下載英文與繁中 PDF',
    nextVolNote: '第 2 冊布拉提斯拉瓦 · 即將上架',
    coverLink: '先免費領取《在維也納的一天》試閱指南',
    coverAlt: '《在維也納的那幾天》封面',
    fbV1Tag: '第 1 冊 · 維也納，奧地利', fbV1Badge: '已上架 · 英文／繁中',
    fbV1Title: '在維也納的那幾天', fbV1Desc: '三條散步路線、四天實走行程、黃金時刻拍攝點與在地交通攻略（50+ 頁）。',
    fbV1Full: '繁中完整版 · US$15', fbV1Free: '免費試閱版',
    fbV2Tag: '第 2 冊 · 布拉提斯拉瓦，斯洛伐克', fbV2Badge: '製作中',
    fbV2Title: '在布拉提斯拉瓦的那幾天', fbV2Desc: '冬日雪霧城堡、舊城靜謐巷弄與多瑙河畔散步路線。',
    fbV2Wip: '即將上架，敬請期待',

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
    ccestaLightAlt: 'CCESTA 3D 地球旅行影片暖亞麻白風格預覽',
    ccestaDarkAlt: 'CCESTA 3D 地球旅行影片曜石黑金風格預覽',

    // Games
    playSecTitle: '桌面網頁小遊戲', playSecSub: '免下載免費開玩 · 按 B 秒切工作筆記畫面', allGames: '全部小遊戲 →',
    tidyKicker: '01 · 療癒 ASMR',
    boxboxKicker: '02 · 3 分鐘大獎賽',
    tkgKicker: '03 · 京都食堂',
    tidyTitle: 'Sunday Tidy · 桌面收納',
    tidyDesc: '沒有計時壓力的 ASMR 桌面收納小遊戲，內含節慶與賽事週末主題收納盤，支援靜音放鬆遊玩。',
    boxboxTitle: 'BOX BOX · 大獎賽策略',
    boxboxDesc: '黑金質感車隊指揮台：紅燈熄滅起跑、雨戰換胎策略與 2 秒手動進站，隨時可一鍵靜音切換。',
    tkgTitle: 'TKG · 黃金雞蛋拌飯食堂',
    tkgDesc: '陽光京都稻田食堂：割稻養雞、顧內用、洗碗與得來速車道，聘請 18 位萌寵員工逐步擴建。',
    tidyAlt: 'Sunday Tidy 桌面收納網頁小遊戲預覽',
    boxboxAlt: 'BOX BOX 3 分鐘大獎賽網頁小遊戲預覽',
    tkgAlt: 'TKG 黃金雞蛋拌飯食堂網頁小遊戲預覽',
    gtaAlt: 'GTA 風格短影音教學預覽',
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
    guidesH1: '城市攝影與散步指南',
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
    gtaInlineSub: '用自己的旅遊照片與可複製提示詞，快速做出 GTA 角色風格短片',
    gtaDesc: '用自己的旅遊照片和可複製的提示詞，快速做出 GTA 角色風格短片。',
    gtaCta: '看完整教學 ↗',

    // Sites Subpage
    sitesKicker: '獨立延伸網站',
    sitesH1: '其他網站',
    sitesLead: '我做的獨立網站與互動作品。',
    anaSecHeading: 'Anatomith · 零血腥 3D 科普',
    anaSecSub: '3D 人體透視科學頻道與瀏覽器互動光學調色盤',
    anaKicker: 'ANATOMITH · 免費互動科普',
    anaCardTitle: '髮色與瞳色實驗室',
    anaDesc: '試看 64 種髮色與瞳色組合，觀察光線在虹膜中的散射。',
    anaBtnLab: '開啟實驗室',
    anaBtnShorts: '在 YouTube 觀看 Anatomith',
    anaBtnHub: '前往 Anatomith 主站',
    anaLightAlt: 'Anatomith Pigment Lab 淺色紙感風格預覽',
    anaDarkAlt: 'Anatomith Pigment Lab 深藍 X 光模式預覽',

    // Play Subpage
    playKicker: '網頁小遊戲館',
    playH1: '收納、賽道與京都食堂',
    playLead: '打開瀏覽器就能偷閒玩幾分鐘的小品遊戲，免費免安裝、無廣告干擾，隨時按 B 切換工作筆記畫面。',
    playCollabLead: '品牌客製合作：',
    playCollabDesc: '想為品牌打造專屬遊戲或互動企劃？歡迎來信洽談'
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
let langStored = STORAGE_OK;
let themeStored = STORAGE_OK;
let activeManualToast = null;
function saveLang(v) {
  try { localStorage.setItem(LANG_KEY, v === 'zh-Hant' ? 'zh-Hant' : 'en'); langStored = true; return true; } catch { langStored = false; return false; }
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
  const saved = readSavedLang();
  if (isBackForwardNav() && saved) return saved;
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en') { saveLang('en'); return 'en'; }
  if (q === 'zh-Hant' || q === 'zh' || q === 'zh-TW') { saveLang('zh-Hant'); return 'zh-Hant'; }
  if (saved) return saved;
  return pickBrowserLang();
}
function syncUrlLang(val, force = false) {
  try {
    const u = new URL(location.href);
    if (force || u.searchParams.has('lang')) {
      if (u.searchParams.get('lang') !== val) {
        u.searchParams.set('lang', val);
        history.replaceState(null, '', u);
      }
    }
  } catch {}
}
function syncUrlTheme(val, force = false) {
  try {
    const u = new URL(location.href);
    if (force || u.searchParams.has('theme')) {
      if (!val) {
        u.searchParams.delete('theme');
        history.replaceState(null, '', u);
      } else if (u.searchParams.get('theme') !== val) {
        u.searchParams.set('theme', val);
        history.replaceState(null, '', u);
      }
    }
  } catch {}
}

const pageId = document.body.dataset.page || 'home';
let locale = detectLocale();
let activeFilter = 'all';

function ensureBooks() {
  if (BOOKS && REGIONS) return Promise.resolve(true);
  if (!booksLoading) {
    booksLoading = import('./books.js?v=6').then(m => {
      BOOKS = m.BOOKS; REGIONS = m.REGIONS;
      return true;
    }).catch(() => { booksLoading = null; return false; });
  }
  return booksLoading;
}

function renderBookshelf(restoreFocusKey = '') {
  const grid = document.getElementById('books-grid');
  const filterBar = document.getElementById('filter-bar');
  if (!grid || !filterBar) return;
  if (!BOOKS || !REGIONS) {
    ensureBooks().then(ok => { if (ok) renderBookshelf(); });
    return;
  }

  let prevFocusSel = '';
  if (!restoreFocusKey && document.activeElement) {
    const ae = document.activeElement;
    if (filterBar.contains(ae) && ae.dataset?.filter) prevFocusSel = `[data-filter="${ae.dataset.filter}"]`;
    else if (grid.contains(ae) && ae.dataset?.bookFocus) prevFocusSel = `[data-book-focus="${ae.dataset.bookFocus}"]`;
  }

  filterBar.setAttribute('aria-label', T[locale].filterLabel);
  const shelfSub = document.querySelector('[data-i18n="shelfSub"]');
  if (shelfSub) shelfSub.hidden = false;
  const regionSet = new Set(BOOKS.map(b => b.region));
  const filters = ['all', 'live', ...regionSet];
  filterBar.textContent = '';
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

  grid.textContent = '';
  for (const b of shown) {
    const copy = b[locale];
    const coverSrc = typeof b.cover === 'string' ? b.cover : (b.cover[locale] || b.cover.en);
    const card = document.createElement('article');
    card.className = 'book-card ' + (b.status === 'live' ? 'is-live' : 'is-wip');

    if (b.status === 'live') {
      const a = document.createElement('a');
      a.className = 'book-plate';
      a.href = copy.freeUrl || copy.fullUrl;
      a.target = '_blank'; a.rel = 'noopener';
      a.dataset.bookFocus = b.id + '-cover';
      a.setAttribute('aria-label', copy.coverLink || copy.title);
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
      b1.dataset.bookFocus = b.id + '-full';
      b1.textContent = copy.fullCta;
      acts.append(b1);
      if (copy.freeUrl) {
        const b2 = document.createElement('a');
        b2.className = 'book-btn ghost';
        b2.href = copy.freeUrl; b2.target = '_blank'; b2.rel = 'noopener';
        b2.dataset.bookFocus = b.id + '-free';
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
  if (prevFocusSel) {
    (filterBar.querySelector(prevFocusSel) || grid.querySelector(prevFocusSel))?.focus({ preventScroll: true });
  }
}

function applyLocale(next, fromClick = false) {
  locale = next === 'zh-Hant' ? 'zh-Hant' : 'en';
  const t = T[locale];
  const ed = EDITIONS[locale];
  document.documentElement.lang = locale;
  const titleTxt = (PAGE_TITLES[pageId] || PAGE_TITLES.home)[locale];
  const descTxt = (PAGE_DESCS[pageId] || PAGE_DESCS.home)[locale];
  document.title = titleTxt;
  document.querySelector('meta[name="description"]')?.setAttribute('content', descTxt);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', titleTxt);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', descTxt);
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content', locale === 'zh-Hant' ? 'zh_TW' : 'en_GB');
  document.querySelector('meta[property="og:locale:alternate"]')?.setAttribute('content', locale === 'zh-Hant' ? 'en_GB' : 'zh_TW');
  document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', titleTxt);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', descTxt);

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

  const can = document.querySelector('link[rel="canonical"]');
  if (can && CANONICAL_BASE[pageId]) {
    const canUrl = locale === 'zh-Hant' ? CANONICAL_BASE[pageId] + '?lang=zh-Hant' : CANONICAL_BASE[pageId];
    can.href = canUrl;
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canUrl);
  }

  const grid = document.getElementById('books-grid');
  if (grid && !BOOKS) {
    renderBookshelf();
    ensureBooks().then(() => { document.documentElement.classList.remove('i18n-pending'); });
  } else {
    renderBookshelf();
    document.documentElement.classList.remove('i18n-pending');
  }

  if (activeManualToast) {
    if (activeManualToast.kind === 'code' && locale !== 'zh-Hant') {
      const hadFocus = Boolean(toast?.contains(document.activeElement));
      closeManualToast(hadFocus);
    } else {
      updateManualToastCopy();
    }
  }

  if (fromClick) {
    const ok = saveLang(locale);
    syncUrlLang(locale, !ok);
    updateNavLinks();
  } else if (isBackForwardNav()) {
    syncUrlLang(locale);
  }
}

document.getElementById('language-toggle')?.addEventListener('click', () => {
  applyLocale(locale === 'en' ? 'zh-Hant' : 'en', true);
});
const syncExternalLocale = () => {
  if (!langStored) return;
  const saved = readSavedLang();
  if (saved && saved !== locale) {
    applyLocale(saved, false);
    syncUrlLang(saved);
  }
};
window.addEventListener('pageshow', syncExternalLocale);
window.addEventListener('storage', e => { if (e.key === LANG_KEY || e.key === null) syncExternalLocale(); });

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
  const explicit = document.documentElement.dataset.theme;
  let meta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (!explicit) { meta?.remove(); return; }
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
  }
  if (meta !== document.head.firstElementChild) document.head.prepend(meta);
  meta.content = explicit === 'dark' ? '#12110e' : '#faf7f1';
}
function updateNavLinks() {
  const explicitTheme = document.documentElement.dataset.theme;
  const themeQs = explicitTheme ? '&theme=' + explicitTheme : '';
  const cleanInternal = langStored && themeStored;
  document.querySelectorAll('[data-internal-href]').forEach(a => {
    a.href = cleanInternal ? a.dataset.internalHref : (a.dataset.internalHref + '?lang=' + locale + themeQs);
  });
  document.querySelectorAll('[data-ccesta-path]').forEach(a => {
    a.href = 'https://ccesta.thechrisxc.com/' + a.dataset.ccestaPath + '?lang=' + locale + themeQs;
  });
  const anaTheme = explicitTheme || (isDark() ? 'dark' : 'light');
  document.querySelectorAll('[data-anatomith-path]').forEach(a => {
    a.href = 'https://anatomith.thechrisxc.com/' + a.dataset.anatomithPath + '?lang=' + locale + '&theme=' + anaTheme;
  });
}
function applyTheme(val, fromClick = false) {
  if (val === 'light' || val === 'dark') {
    document.documentElement.dataset.theme = val;
    let stored = false;
    try { localStorage.setItem(THEME_KEY, val); stored = true; } catch {}
    themeStored = stored;
    if (fromClick) syncUrlTheme(val, !stored);
  } else {
    delete document.documentElement.dataset.theme;
    if (fromClick) syncUrlTheme('');
  }
  themeBtn?.setAttribute('aria-pressed', String(isDark()));
  updateThemeColorMeta();
  updateNavLinks();
}
function initTheme() {
  const saved = readSavedTheme();
  if (isBackForwardNav() && saved) {
    applyTheme(saved, false);
    syncUrlTheme(saved);
    return;
  }
  const tq = new URLSearchParams(location.search).get('theme');
  if (tq === 'light' || tq === 'dark') applyTheme(tq, false);
  else applyTheme(saved, false);
}
function syncStoredTheme() {
  if (!themeStored) {
    themeBtn?.setAttribute('aria-pressed', String(isDark()));
    updateThemeColorMeta();
    updateNavLinks();
    return;
  }
  const saved = readSavedTheme();
  if (saved && saved !== document.documentElement.dataset.theme) {
    applyTheme(saved, false);
    syncUrlTheme(saved);
  } else if (!saved && document.documentElement.dataset.theme) {
    applyTheme('', false);
    syncUrlTheme('');
  } else {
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
window.addEventListener('storage', e => { if (e.key === THEME_KEY || e.key === null) syncStoredTheme(); });

const toast = document.getElementById('toast');
let toastTimer, copyOpId = 0;
function showToast(msg) {
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 3000);
}
function legacyCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.readOnly = true;
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.append(ta); ta.select(); ta.setSelectionRange(0, text.length);
  try { return document.execCommand('copy'); } catch { return false; } finally { ta.remove(); }
}
function closeManualToast(restoreFocus = true) {
  const prev = activeManualToast;
  activeManualToast = null;
  if (toast) toast.textContent = '';
  if (restoreFocus && prev?.trigger) {
    const tr = prev.trigger;
    if (tr.isConnected && !tr.closest('[hidden]')) tr.focus();
    else (document.querySelector('[data-klook-shop]') || document.getElementById('language-toggle'))?.focus();
  }
}
function updateManualToastCopy() {
  if (!activeManualToast) return;
  const t = T[locale];
  const { lbl, inp, cls, kind } = activeManualToast;
  if (lbl) lbl.textContent = t.manual;
  if (inp) inp.setAttribute('aria-label', kind === 'email' ? t.emailField : t.codeField);
  if (cls) cls.setAttribute('aria-label', t.closeNotice);
}
function renderManualToast(val, kind, trigger, focusInput = true) {
  if (!toast) return;
  clearTimeout(toastTimer);
  const t = T[locale];
  toast.textContent = '';
  const lbl = document.createElement('span');
  lbl.textContent = t.manual;
  const inp = document.createElement('input');
  inp.value = val; inp.readOnly = true; inp.className = 'manual';
  inp.setAttribute('aria-label', kind === 'email' ? t.emailField : t.codeField);
  const cls = document.createElement('button');
  cls.type = 'button'; cls.className = 'toast-close';
  cls.setAttribute('aria-label', t.closeNotice);
  cls.textContent = '×';
  cls.onclick = () => closeManualToast(true);
  activeManualToast = { val, kind, trigger, lbl, inp, cls };
  toast.append(lbl, inp, cls);
  if (focusInput) { inp.focus(); inp.select(); }
  inp.addEventListener('keydown', e => { if (e.key === 'Escape') closeManualToast(true); });
}
async function copyVal(ev, val, kind) {
  const trigger = ev.currentTarget;
  const op = ++copyOpId;
  let ok = false;
  if (navigator.clipboard?.writeText) { try { await navigator.clipboard.writeText(val); ok = true; } catch {} }
  if (op !== copyOpId) return;
  if (kind === 'code' && (locale !== 'zh-Hant' || trigger.closest('[hidden]'))) return;
  if (!ok) ok = legacyCopy(val);
  const t = T[locale];
  if (ok) {
    activeManualToast = null;
    if (document.activeElement === document.body || document.activeElement === trigger || toast?.contains(document.activeElement)) trigger.focus();
    showToast(kind === 'email' ? t.copiedEmail : t.copiedCode);
    return;
  }
  renderManualToast(val, kind, trigger, true);
}
document.querySelectorAll('[data-copy-email]').forEach(b => b.addEventListener('click', e => copyVal(e, CONTACT_EMAIL, 'email')));
document.getElementById('copy-code')?.addEventListener('click', e => copyVal(e, KLOOK_CODE, 'code'));

initTheme();
applyLocale(locale, false);

// Keep old shared Tools anchors working after the Sites move.
if (location.pathname.endsWith('/tools.html') && location.hash === '#anatomith') {
  const moved = new URL('sites.html', location.href);
  moved.search = location.search;
  moved.hash = 'anatomith';
  location.replace(moved.href);
}
