export interface AppSectionItem {
  href: string;
  label: string;
}

export const APP_PRIMARY_ITEMS: AppSectionItem[] = [
  { href: '/glass/dashboard', label: 'Dashboard' },
  { href: '/glass', label: 'Orders' },
  { href: '/glass/clients', label: 'Customers' },
  { href: '/settings', label: 'Settings' },
];

export const APP_ACCOUNT_SECTION_ITEMS: AppSectionItem[] = [
  { href: '/account', label: 'Appearance' },
  { href: '/settings', label: 'Glass Rates' },
  { href: '/settings/windows', label: 'Window Rates' },
  { href: '/settings/awnings', label: 'Awning Rates' },
  { href: '/settings/drift', label: 'Price Drift' },
  { href: '/account/team', label: 'Team' },
  { href: '/settings/billing', label: 'Billing' },
];

function isAt(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function deepestMatch(pathname: string, items: AppSectionItem[]): string | null {
  const matches = items.filter((item) => isAt(pathname, item.href)).sort((a, b) => b.href.length - a.href.length);
  return matches.length ? matches[0].href : null;
}

export function selectedPrimaryHref(pathname: string): string | null {
  if (isAt(pathname, '/account')) {
    return '/settings';
  }
  return deepestMatch(pathname, APP_PRIMARY_ITEMS);
}

export function selectedSettingsHref(pathname: string): string | null {
  return deepestMatch(pathname, APP_ACCOUNT_SECTION_ITEMS);
}
