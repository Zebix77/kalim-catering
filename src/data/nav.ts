// Site pages, shared by the mobile menu and the footer.

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: readonly NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Functions', href: '/#functions' },
  { label: 'About us', href: '/about' },
];
