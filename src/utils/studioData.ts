// ============================================================================
// VELMORA INTERACTIVE — Studio Configuration & Asset Paths
// Replace asset paths below if swapping in custom local files:
//   - logo:    replace with "logo.png" (e.g. "/logo.png")
//   - heroBg:  replace with "hero-bg.jpg" (e.g. "/hero-bg.jpg")
//   - founder: replace with "founder.jpg" (e.g. "/founder.jpg")
// ============================================================================

export const STUDIO_ASSETS = {
  logo: '/assets/aistudio/logo_0beea109.png',
  heroBg: '/assets/aistudio/Underground%20Carrom_theme.jpeg',
  founderPhoto: '/assets/aistudio/founder_604273fe.jpg',
} as const;

export const STUDIO_INFO = {
  name: 'VELMORA INTERACTIVE',
  tagline: 'We Make Dreams, People Call It Game.',
  statusLabel: 'In Development · Underground Carrom',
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
  iconKey: 'engine' | 'combat' | 'carrom';
}

export const CRAFT_PILLARS: readonly CraftPillar[] = [
  {
    id: 'vantyx-engine',
    indexLabel: '01',
    title: 'VANTYX ENGINE',
    description:
      'Built from the ground up and now ready for full game production—Vantyx Engine delivers photorealistic lighting, tactile physics, and zero-compromise performance.',
    iconKey: 'engine',
  },
  {
    id: 'visceral-combat',
    indexLabel: '02',
    title: 'VISCERAL COMBAT & WORLD-BUILDING',
    description:
      "Deep, atmospheric worlds paired with brutal, responsive mechanics engineered to rival the industry's biggest blockbusters.",
    iconKey: 'combat',
  },
  {
    id: 'underground-carrom',
    indexLabel: '03',
    title: 'UNDERGROUND CARROM',
    description:
      'Our debut title built on Vantyx Engine—bringing gritty, atmospheric precision, authentic board physics, and raw underground tension to the classic table game.',
    iconKey: 'carrom',
  },
];

export const FOUNDER_CREDIT = {
  name: 'Jyoti Mondal',
  role: 'CEO & Founder, VELMORA INTERACTIVE',
  quote:
    'We founded Velmora Interactive to redefine the standard of interactive entertainment. Powered by Vantyx Engine, we are building uncompromising, deeply atmospheric worlds designed to rival the greatest blockbusters in gaming history.',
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
