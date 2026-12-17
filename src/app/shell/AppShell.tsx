import { useEffect, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Avatar } from '../../components/Avatar/Avatar';
import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb';
import { Header } from '../../components/Header/Header';
import { IconButton } from '../../components/IconButton/IconButton';
import { Logo } from '../../components/Logo/Logo';
import { NavTier1 } from '../../components/NavTier1/NavTier1';
import { NavTier2 } from '../../components/NavTier2/NavTier2';
import { Overlay } from '../../components/Overlay/Overlay';
import { Status } from '../../components/Status/Status';
import { showToast } from '../prototype/toast';
import { SECTIONS, pageOf, sectionOf, type NavId } from './navigation';
import { useMediaQuery } from './useMediaQuery';
import styles from './AppShell.module.css';

export type AppShellProps = {
  /** The current page's menu item (Figma v2/Sidebar `Active`). */
  active: NavId;
  /** Breadcrumb labels, Figma text (e.g. Data & Analytics / Query Builder / Orders Report). The last is the page. */
  breadcrumb: string[];
  /** Where each crumb goes; leave a crumb's entry out to show it as plain text. */
  crumbPaths?: (string | undefined)[];
  /** Drawn over the page: the 06 publish panel and the 08 order drawer (SidePanel). */
  overlay?: ReactNode;
  children: ReactNode;
};

/** Below this width the prototype's phone view takes over (the design is web only). */
export const PHONE_QUERY = '(max-width: 899px)';

/**
 * The Hub 360 shell of the Figma DB frames (v2/Sidebar + v2/TopBar), built from Volt: the Header (logo, search, bell,
 * help, avatar), the Tier 1 rail for the menu's three sections and the Tier 2 menu for the open section's pages, then a
 * breadcrumb bar over the page. On a phone the rails move into a drawer opened from the breadcrumb bar.
 */
export function AppShell({ active, breadcrumb, crumbPaths = [], overlay, children }: AppShellProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const phone = useMediaQuery(PHONE_QUERY);
  const [section, setSection] = useState(() => sectionOf(active).id);
  const [drawer, setDrawer] = useState(false);

  // A new page opens its own section and closes the phone drawer
  useEffect(() => {
    setSection(sectionOf(active).id);
    setDrawer(false);
  }, [active, pathname]);

  const open = SECTIONS.find(s => s.id === section)!;
  const rails = (
    <>
      <NavTier1
        className={styles.tier1}
        aria-label="Sections"
        items={SECTIONS.map(({ id, label, icon }) => ({ id, label, icon }))}
        value={section}
        onChange={setSection}
      />
      <NavTier2
        className={styles.tier2}
        aria-label={open.label}
        items={open.items}
        value={open.items.some(i => i.id === active) ? active : undefined}
        onChange={id => navigate(pageOf(id as NavId).path)}
      />
    </>
  );

  return (
    <div className={styles.shell}>
      <Header
        className={styles.header}
        logo={<Logo name="logo-side" iconOnly={phone} />}
        search={
          phone
            ? false
            : {
                placeholder: 'Search',
                onKeyDown: e => {
                  if (e.key === 'Enter') showToast('Search isn’t part of this prototype', { type: 'info' });
                },
              }
        }
        actions={[
          { id: 'notifications', icon: 'notification', label: 'Notifications', count: 3, onClick: () => showToast('You’re all caught up', { type: 'info' }) },
          ...(phone ? [] : [{ id: 'help', icon: 'question-mark-help', label: 'Guided tours · Help for this screen', onClick: () => showToast('Guided tours aren’t part of this prototype', { type: 'info' }) }]),
        ]}
        avatar={<Avatar size={phone ? 'small' : 'medium'} initials="RU" label="Robby Uppal, Admin" />}
      />
      <div className={styles.body}>
        {!phone && rails}
        <main className={styles.main}>
          <div className={styles.crumbs}>
            {phone && <IconButton size="small" icon="menu" label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)} />}
            <Breadcrumb
              className={styles.breadcrumb}
              homeHref="/"
              homeLabel="Solarsoft workspace"
              items={breadcrumb.map((label, i) => {
                const to = i < breadcrumb.length - 1 ? crumbPaths[i] : undefined;
                return {
                  label,
                  href: to,
                  onClick: to
                    ? e => {
                        e.preventDefault();
                        navigate(to);
                      }
                    : undefined,
                };
              })}
            />
            <Status active className={styles.env}>
              Production
            </Status>
          </div>
          <div className={styles.page}>{children}</div>
        </main>
      </div>
      {phone && drawer && (
        <>
          <Overlay className={styles.drawerScrim} onClick={() => setDrawer(false)} />
          <div className={styles.drawer} role="dialog" aria-modal="true" aria-label="Menu" onKeyDown={e => e.key === 'Escape' && setDrawer(false)}>
            {rails}
          </div>
        </>
      )}
      {overlay}
    </div>
  );
}
