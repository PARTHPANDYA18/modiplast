export interface NavItem {
  label: string;
  path: string;
  hasDropdown?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', path: '/' },
  { label: 'ABOUT US', path: '/about-us' },
  { label: 'PRODUCTS', path: '/products', hasDropdown: true },
  { label: 'QUALITY STANDARDS', path: '/quality-standerds' },
  { label: 'CONTACT', path: '/contact' },
];
