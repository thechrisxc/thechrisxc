// Scalable catalog for The City Diaries — add new volumes here and guides.html updates automatically!
export const BOOKS = [
  {
    id: 'vienna',
    vol: '01',
    region: 'central-europe',
    status: 'live',
    cover: 'assets/vienna-cover.webp',
    en: {
      title: 'A Few Days in Vienna',
      subtitle: 'A Photography & Walking Guide',
      summary: 'Three walking routes, four real days, photo spots, lighting notes and local transit tips.',
      badge: 'Available · EN & 繁中',
      fullUrl: 'https://shop.thechrisxc.com/l/vienna-guide',
      fullCta: 'Full guide',
      freeUrl: 'https://shop.thechrisxc.com/l/vienna-free-guide',
      freeCta: 'Free sample'
    },
    'zh-Hant': {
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
    wipTheme: 'bratislava',
    en: {
      title: 'A Few Days in Bratislava',
      subtitle: 'Winter Walks & Danube Views',
      summary: 'Currently being written & proofed — snowy castle views, quiet Old Town streets and riverside cafés.',
      badge: 'In Progress',
      wipNote: 'Coming soon · no pre-order yet'
    },
    'zh-Hant': {
      title: '在布拉提斯拉瓦的那幾天',
      subtitle: '冬日散步與多瑙河光影',
      summary: '目前正在編寫與校對中——冬日雪霧城堡、舊城靜謐巷弄與多瑙河畔咖啡散步。',
      badge: '製作中',
      wipNote: '完稿校對後上架，敬請期待'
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
