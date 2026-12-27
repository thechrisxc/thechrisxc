// Scalable catalog for The City Diaries — add new volumes here and guides.html updates automatically.
export const BOOKS = [
  {
    id: 'vienna',
    vol: '01',
    region: 'central-europe',
    status: 'live',
    cover: {
      en: 'assets/vienna-cover.webp?v=2',
      'zh-Hant': 'assets/vienna-cover-zh.webp?v=2'
    },
    en: {
      city: 'Vienna, Austria',
      title: 'A Few Days in Vienna',
      subtitle: 'A Photography & Walking Guide',
      summary: 'Three walks, four real winter days, golden-hour photo spots and local transport notes.',
      badge: 'Available · EN & ZH-TW',
      fullUrl: 'https://shop.thechrisxc.com/l/vienna-guide',
      fullCta: 'Full guide · US$15',
      freeUrl: 'https://shop.thechrisxc.com/l/vienna-free-guide?price=0',
      freeCta: 'Free mini-guide',
      coverLink: 'Try the free One Day in Vienna mini-guide'
    },
    'zh-Hant': {
      city: '維也納，奧地利',
      title: '在維也納的那幾天',
      subtitle: '攝影與城市漫步指南',
      summary: '三條散步路線、四天實走行程、黃金時刻拍攝點與在地交通攻略（50+ 頁）。',
      badge: '已上架 · 英文／繁中',
      fullUrl: 'https://shop.thechrisxc.com/l/vienna-guide-zh',
      fullCta: '繁中完整版 · US$15',
      freeUrl: 'https://shop.thechrisxc.com/l/vienna-free-guide?price=0',
      freeCta: '免費試閱版',
      coverLink: '先免費領取《在維也納的一天》試閱指南'
    }
  },
  {
    id: 'bratislava',
    vol: '02',
    region: 'central-europe',
    status: 'wip',
    cover: {
      en: 'assets/bratislava-cover.webp',
      'zh-Hant': 'assets/bratislava-cover.webp'
    },
    en: {
      city: 'Bratislava, Slovakia',
      title: 'A Few Days in Bratislava',
      subtitle: 'A Photography & Walking Guide',
      summary: 'Snowy castle viewpoints, quiet Old Town lanes and winter Danube walks.',
      badge: 'In Progress',
      wipNote: 'Coming soon'
    },
    'zh-Hant': {
      city: '布拉提斯拉瓦，斯洛伐克',
      title: '在布拉提斯拉瓦的那幾天',
      subtitle: '冬日散步與多瑙河光影',
      summary: '冬日雪霧城堡、舊城靜謐巷弄與多瑙河畔散步路線。',
      badge: '製作中',
      wipNote: '即將上架，敬請期待'
    }
  }
];

export const REGIONS = {
  en: {
    all: 'All volumes',
    live: 'Available now',
    'central-europe': 'Central Europe',
    'western-europe': 'Western Europe',
    asia: 'Asia'
  },
  'zh-Hant': {
    all: '全部書目',
    live: '已上架',
    'central-europe': '中歐',
    'western-europe': '西歐',
    asia: '亞洲'
  }
};
