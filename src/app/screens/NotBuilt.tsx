import { useParams } from 'react-router-dom';
import { Message } from '../../components/Message/Message';
import { AppShell } from '../shell/AppShell';
import { Page, PageHeader } from '../shell/Page';
import { SECTIONS, type NavId } from '../shell/navigation';

/** Menu items with no frame in the Figma flow (Dashboard, Views, Forms, Reports). */
export function NotBuilt() {
  const { section = '' } = useParams();
  const group = SECTIONS.find(s => s.items.some(i => i.id === section)) ?? SECTIONS[0];
  const item = group.items.find(i => i.id === section) ?? group.items[0];
  return (
    <AppShell active={item.id as NavId} breadcrumb={[group.label, item.label]}>
      <Page>
        <PageHeader title={item.label} />
        <Message type="info" title="Not part of this prototype" body="This page isn’t in the Query Builder flow in Figma, so the prototype doesn’t include it." />
      </Page>
    </AppShell>
  );
}
