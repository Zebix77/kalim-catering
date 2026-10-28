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
  // Companies House record, shown in the footer (a legal requirement for a limited company's
  // website) and in the business details search engines read. Must match the register exactly.
  company: {
    legalName: "Kalim's Catering Ltd",
    number: '12691808',
    jurisdiction: 'England and Wales',
    registeredOffice: '113 Electric Avenue, Birmingham B6 7EF',
  },
  hours: 'Takeout open 7 days, 10am - 7pm',
  // The same hours (every day) in 24-hour time, for the business details search engines read.
  openingHours: { opens: '10:00', closes: '19:00' },
  socials: [
    { label: 'TikTok', href: 'https://www.tiktok.com/@kalimscatering', icon: 'ph:tiktok-logo' },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/kalimscatering/',
      icon: 'ph:instagram-logo',
    },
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
