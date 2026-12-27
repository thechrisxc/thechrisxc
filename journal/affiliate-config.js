// Single source of truth for THECHRISXC travel & Klook affiliate links.
// Klook Kreator Shop (`aid=146795`) is pre-wired and verified live (HTTP 200).
// Official public-transit links (`wienerlinien.at`, `oebb.at`) intentionally stay
// non-sponsored unless you paste a personal affiliate URL into `affiliateUrl`.
const KLOOK_KREATOR_SHOP_URL =
  'https://www.klook.com/kreatorshop/thechrisxc/?aid=146795&utm_medium=affiliate-alwayson&utm_source=non-network&utm_campaign=146795';

export const AFFILIATE_CONFIG = {
  disclosureEn:
    'Transparency note: I may earn a commission if you book through the Klook links below, at no extra cost to you — thank you for supporting independent guides.',
  disclosureZh:
    '透明揭露：透過下方 Klook 連結預訂，我可能會收到分潤，但完全不會增加你的費用，謝謝你支持獨立城市漫步指南。',
  links: {
    viennaGuideFullEn: {
      ownBrand: true,
      url: 'https://shop.thechrisxc.com/l/vienna-guide'
    },
    viennaGuideFullZh: {
      ownBrand: true,
      url: 'https://shop.thechrisxc.com/l/vienna-guide-zh'
    },
    viennaGuideFree: {
      ownBrand: true,
      url: 'https://shop.thechrisxc.com/l/vienna-free-guide'
    },
    guidesHub: {
      ownBrand: true,
      url: 'https://thechrisxc.com/guides.html'
    },
    ccestaGlobe: {
      ownBrand: true,
      url: 'https://ccesta.thechrisxc.com/globe.html'
    },
    // Verified THECHRISXC Klook Kreator Shop affiliate link (aid=146795)
    klookShop: {
      affiliateUrl: KLOOK_KREATOR_SHOP_URL,
      fallbackUrl: 'https://www.wien.info/en'
    },
    schonbrunnTickets: {
      affiliateUrl: KLOOK_KREATOR_SHOP_URL,
      fallbackUrl: 'https://www.imperialtickets.com/en/schoenbrunn-palace'
    },
    viennaStays: {
      affiliateUrl: KLOOK_KREATOR_SHOP_URL,
      fallbackUrl: 'https://www.wien.info/en'
    },
    // Official local public transit (non-sponsored utility links; add affiliateUrl anytime if desired)
    viennaTransitTickets: {
      affiliateUrl: '',
      fallbackUrl: 'https://www.wienerlinien.at/web/wl-en'
    },
    viennaBratislavaTrain: {
      affiliateUrl: '',
      fallbackUrl: 'https://www.oebb.at/en/'
    }
  }
};

export function resolveLinkEntry(entry) {
  if (!entry) return { url: 'https://thechrisxc.com/guides.html', isSponsored: false };
  if (entry.ownBrand && entry.url) {
    return { url: entry.url, isSponsored: false };
  }
  const aff = (entry.affiliateUrl || '').trim();
  if (aff.startsWith('https://')) {
    return { url: aff, isSponsored: true };
  }
  return { url: entry.fallbackUrl || 'https://thechrisxc.com/guides.html', isSponsored: false };
}
