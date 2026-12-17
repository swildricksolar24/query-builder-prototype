/**
 * The app menu of the Figma DB sidebar (v2/Sidebar 10:768), as Volt navigation: its three sections (WORKSPACE, BUILD,
 * DATA & ANALYTICS) are the Tier 1 rail and their items the Tier 2 menu. Icons are Volt Icon names.
 */
export type NavId =
  | 'dashboard'
  | 'orders'
  | 'navigation'
  | 'views'
  | 'forms'
  | 'data-sources'
  | 'data-models'
  | 'query-builder'
  | 'reports';

export type NavPage = { id: NavId; label: string; icon: string; path: string };
export type NavSection = { id: string; label: string; icon: string; items: NavPage[] };

export const SECTIONS: NavSection[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    icon: 'home',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', path: '/not-built/dashboard' },
      { id: 'orders', label: 'Orders', icon: 'orders', path: '/orders' },
    ],
  },
  {
    id: 'build',
    label: 'Build',
    icon: 'edit',
    items: [
      { id: 'navigation', label: 'Navigation', icon: 'menu', path: '/navigation' },
      { id: 'views', label: 'Views', icon: 'view-column', path: '/not-built/views' },
      { id: 'forms', label: 'Forms', icon: 'document', path: '/not-built/forms' },
    ],
  },
  {
    id: 'data',
    label: 'Data & Analytics',
    icon: 'data',
    items: [
      { id: 'data-sources', label: 'Data Sources', icon: 'folder', path: '/data-sources/new' },
      { id: 'data-models', label: 'Data Models', icon: 'table', path: '/data-models/order-list' },
      { id: 'query-builder', label: 'Query Builder', icon: 'filter', path: '/query-builder' },
      { id: 'reports', label: 'Reports', icon: 'reports', path: '/not-built/reports' },
    ],
  },
];

export const sectionOf = (id: NavId) => SECTIONS.find(s => s.items.some(i => i.id === id))!;
export const pageOf = (id: NavId) => SECTIONS.flatMap(s => s.items).find(i => i.id === id)!;
