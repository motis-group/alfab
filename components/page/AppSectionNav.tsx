'use client';

import styles from '@components/page/AppSectionNav.module.scss';

import ActionButton from '@components/ActionButton';
import AppSessionIndicator from '@components/page/AppSessionIndicator';
import { APP_ACCOUNT_SECTION_ITEMS, APP_PRIMARY_ITEMS, AppSectionItem, selectedPrimaryHref, selectedSettingsHref } from '@utils/app-navigation';
import { usePathname, useRouter } from 'next/navigation';

export default function AppSectionNav() {
  const router = useRouter();
  const pathname = usePathname();
  const primary = selectedPrimaryHref(pathname);
  const settings = selectedSettingsHref(pathname);

  const buttons = (items: AppSectionItem[], selected: string | null) =>
    items.map((item) => (
      <ActionButton key={item.href} isSelected={item.href === selected} onClick={() => router.push(item.href)}>
        {item.label}
      </ActionButton>
    ));

  return (
    <>
      <div className={styles.root}>
        <nav className={styles.items} aria-label="Main navigation">
          {buttons(APP_PRIMARY_ITEMS, primary)}
        </nav>
        <AppSessionIndicator />
      </div>
      {primary === '/settings' ? (
        <nav className={`${styles.root} ${styles.items}`} aria-label="Settings navigation">
          {buttons(APP_ACCOUNT_SECTION_ITEMS, settings)}
        </nav>
      ) : null}
    </>
  );
}
