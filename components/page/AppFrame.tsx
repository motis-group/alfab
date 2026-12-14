import styles from '@components/page/AppFrame.module.scss';

import * as React from 'react';

import ActionBar from '@components/ActionBar';
import DefaultActionBar from '@components/page/DefaultActionBar';
import DefaultLayout from '@components/page/DefaultLayout';
import Grid from '@components/Grid';
import ModalStack from '@components/ModalStack';
import AppSectionNav from '@components/page/AppSectionNav';

interface FrameActionItem {
  hotkey?: string;
  onClick?: () => void;
  openHotkey?: string;
  selected?: boolean;
  body: React.ReactNode;
  items?: any;
}

interface AppFrameProps {
  previewPixelSRC: string;
  heading?: React.ReactNode;
  badge?: React.ReactNode;
  actionItems?: FrameActionItem[];
  showThemeControls?: boolean;
  sidebar?: React.ReactNode;
  sidebarAriaLabel?: string;
  sidebarPosition?: 'left' | 'right';
  sidebarWidthCh?: number;
  sidebarMobileOrder?: 'top' | 'bottom';
  children?: React.ReactNode;
}

const AppFrame: React.FC<AppFrameProps> = ({
  previewPixelSRC,
  heading,
  badge,
  actionItems = [],
  showThemeControls = false,
  sidebar,
  sidebarAriaLabel = 'Page sidebar',
  sidebarPosition = 'left',
  sidebarWidthCh = 42,
  sidebarMobileOrder = 'top',
  children,
}) => {
  const contentStyle = sidebar ? ({ ['--app-sidebar-width' as any]: `${sidebarWidthCh}ch` } as React.CSSProperties) : undefined;

  return (
    <DefaultLayout previewPixelSRC={previewPixelSRC} variant="wide">
      <Grid className={styles.root}>
        <AppSectionNav />

        {showThemeControls && <DefaultActionBar floating />}

        {heading ? (
          <div className={styles.heading}>
            <h1 className={styles.title}>{heading}</h1>
            {badge ? <span className={`status-pill ${styles.badge}`}>{badge}</span> : null}
          </div>
        ) : null}

        {actionItems.length ? <ActionBar items={actionItems} /> : null}

        {sidebar ? (
          <section className={styles.columns} data-sidebar-position={sidebarPosition} data-sidebar-mobile-order={sidebarMobileOrder} style={contentStyle}>
            <aside className={styles.sidebar} aria-label={sidebarAriaLabel}>
              {sidebar}
            </aside>
            <main className={styles.main} aria-label="Main content">
              {children}
            </main>
          </section>
        ) : (
          <main className={styles.singleColumn} aria-label="Main content">
            {children}
          </main>
        )}
      </Grid>
      {/* Where a page's modals appear: the provider is in the root layout, the stack is drawn here. */}
      <ModalStack />
    </DefaultLayout>
  );
};

export default AppFrame;
