// ============================================================================
// VELMORA INTERACTIVE — Studio Configuration & Asset Paths
// Replace asset paths below if swapping in custom local files:
//   - logo:    replace with "logo.png" (e.g. "/logo.png")
//   - heroBg:  replace with "hero-bg.jpg" (e.g. "/hero-bg.jpg")
//   - founder: replace with "founder.jpg" (e.g. "/founder.jpg")
// ============================================================================

export const STUDIO_ASSETS = {
  logo: '/assets/aistudio/logo_0beea109.png',
  heroBg: '/assets/aistudio/hero-bg_b0bdefe8.jpg',
  founderPhoto: '/assets/aistudio/founder_604273fe.jpg',
} as const;

export const STUDIO_INFO = {
  name: 'VELMORA INTERACTIVE',
  tagline: 'We Make Dreams, People Call It Game.',
  statusLabel: 'In Pre-Production · Curse of the Fifth',
  // Replace email address below with your active studio inbox
  contactEmail: 'velmora.interactive@gmail.com',
  pressNote: 'For publishing, press inquiries, and creative partnerships.',
  location: 'Pirojpur, Bangladesh · Worldwide',
  copyright: '© 2026 VELMORA INTERACTIVE. All Rights Reserved.',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Vision', href: '#vision' },
  { label: 'Studio', href: '#studio' },
  { label: 'Credits', href: '#credits' },
  { label: 'Contact', href: '#contact' },
];

export interface CraftPillar {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  iconKey: 'engine' | 'combat' | 'curse';
}

export const CRAFT_PILLARS: readonly CraftPillar[] = [
  {
    id: 'proprietary-engine',
    indexLabel: '01',
    title: 'PROPRIETARY ENGINE TECH',
    description:
      'Built from the ground up on our custom high-performance engine—delivering photorealistic lighting, massive AI hordes, and zero-compromise scale.',
    iconKey: 'engine',
  },
  {
    id: 'visceral-combat',
    indexLabel: '02',
    title: 'VISCERAL COMBAT & WORLD-BUILDING',
    description:
      "Deep, atmospheric dark fantasy paired with brutal, responsive mechanics engineered to rival the industry's biggest blockbusters.",
    iconKey: 'combat',
  },
  {
    id: 'curse-of-the-fifth',
    indexLabel: '03',
    title: 'CURSE OF THE FIFTH',
    description:
      'Our flagship dark-fantasy survival action IP—currently in active pre-production. Five gods, a cursed valley, and one key to break the tether.',
    iconKey: 'curse',
  },
];

export const FOUNDER_CREDIT = {
  name: 'Jyoti Mondal',
  role: 'CEO & Founder, VELMORA INTERACTIVE',
  quote:
    'We founded Velmora Interactive to redefine the standard of interactive entertainment. Powered by our proprietary engine, we are building uncompromising, deeply atmospheric worlds designed to rival the greatest blockbusters in gaming history.',
  // Replace URLs below with Jyoti Mondal's personal Instagram and Facebook profiles
  socials: [
    { id: 'instagram' as const, label: 'Instagram', href: 'https://www.instagram.com/jvstn_heree/' },
    { id: 'facebook' as const, label: 'Facebook', href: 'https://www.facebook.com/jvstn.here' },
  ],
} as const;

export interface SocialLink {
  id: 'x' | 'facebook' | 'instagram';
  label: string;
  // Replace URLs below with your official studio social profiles
  href: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { id: 'x', label: 'X', href: 'https://x.com/velmoragames' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/velmora.officials' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/velmora.interactive/' },
];
