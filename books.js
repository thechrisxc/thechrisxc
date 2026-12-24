// Scalable catalog for The City Diaries — add new volumes here and guides.html updates automatically.
export const BOOKS = [
  {
    id: 'vienna',
    vol: '01',
    region: 'central-europe',
    status: 'live',
    cover: 'assets/vienna-cover.webp',
    coverFit: 'contain',
    en: {
      city: 'Vienna, Austria',
      title: 'A Few Days in Vienna',
      subtitle: 'A Photography & Walking Guide',
      summary: 'Three walking routes, four real days, golden-hour photo spots and local transit notes.',
      badge: 'Available · EN & 繁中',
      fullUrl: 'https://shop.thechrisxc.com/l/vienna-guide',
      fullCta: 'Full guide',
      freeUrl: 'https://shop.thechrisxc.com/l/vienna-free-guide',
      freeCta: 'Free sample'
    },
    'zh-Hant': {
      city: '奧地利・維也納',
      title: '在維也納的那幾天',
      subtitle: '攝影與城市漫步指南',
      summary: '3 條散步路線、4 天實走行程、取景光線筆記與維也納交通攻略（54 頁繁中定稿）。',
      badge: '已上架 · 英文／繁中',
      fullUrl: 'https://shop.thechrisxc.com/l/vienna-guide-zh',
      fullCta: '看繁中完整版',
      freeUrl: 'https://shop.thechrisxc.com/l/vienna-free-guide',
      freeCta: '免費試閱'
    }
  },
  {
    id: 'bratislava',
    vol: '02',
    region: 'central-europe',
    status: 'wip',
    cover: 'assets/bratislava-cover.webp',
    coverFit: 'cover',
    en: {
      city: 'Bratislava, Slovakia',
      title: 'A Few Days in Bratislava',
      subtitle: 'A Photography & Walking Guide',
      summary: 'Snowy castle viewpoints, quiet Old Town lanes and winter Danube walks — currently in final proofing.',
      badge: 'In Progress',
      wipNote: 'Final proofing in progress — coming soon'
    },
    'zh-Hant': {
      city: '斯洛伐克・布拉提斯拉瓦',
      title: '在布拉提斯拉瓦的那幾天',
      subtitle: '冬日散步與多瑙河光影',
      summary: '冬日雪霧城堡、舊城靜謐巷弄與多瑙河畔散步路線——目前正在最後完稿與校對中。',
      badge: '製作中',
      wipNote: '完稿校對後上架，敬請期待'
    }
  }
];

export const REGIONS = {
  en: {
    all: 'All editions',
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
