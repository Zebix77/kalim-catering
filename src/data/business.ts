// Single source of truth for contact details. Change a number here and it updates everywhere.

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export const business = {
  name: 'Kalim Catering',
  tagline: 'There for Every Occasion',
  whatsapp: {
    display: '07476 871781',
    href: 'https://wa.me/447476871781',
  },
  phone: {
    display: '0121 327 1763',
    href: 'tel:+441213271763',
  },
  address: {
    street: '113 Electric Ave',
    city: 'Birmingham',
    postcode: 'B6 7EF',
  },
  hours: 'Takeaway open 7 days, 10am - 7pm',
  // TODO: Instagram and Facebook URLs once the client shares them.
  socials: [
    { label: 'TikTok', href: 'https://www.tiktok.com/@kalimscatering', icon: 'ph:tiktok-logo' },
    { label: 'Instagram', href: '#', icon: 'ph:instagram-logo' },
    { label: 'Facebook', href: '#', icon: 'ph:facebook-logo' },
  ] satisfies SocialLink[],
} as const;

export const functionTypes = [
  'Weddings',
  'Mehndi',
  'Walima',
  'Aqiqah',
  'Birthdays',
  'Khatam',
  'Community events',
] as const;
