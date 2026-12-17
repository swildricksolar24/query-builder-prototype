import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Badge } from '../../components/Badge/Badge';
import { Button } from '../../components/Button/Button';
import { ContextMenu } from '../../components/ContextMenu/ContextMenu';
import { IconButton } from '../../components/IconButton/IconButton';
import { flow } from '../flow';
import { useRegisteredFillIns, useResetPrototype } from './store';
import { showToast } from './toast';
import styles from './PrototypeBar.module.css';

/**
 * Floating prototype helper (not part of the design): previous / next screen, and a Volt ContextMenu to jump to any of
 * the eight flow screens, apply the sample fill-ins the current screen registers (forms start blank) and reset the
 * prototype data.
 */
export function PrototypeBar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const fillIns = useRegisteredFillIns();
  const reset = useResetPrototype();
  const current = flow.find(s => s.path === pathname || (s.code === '08' && /^\/orders\/.+/.test(pathname)));
  const index = current ? flow.indexOf(current) : -1;

  return (
    <div className={styles.bar}>
      {open && (
        <ContextMenu
          className={styles.menu}
          aria-label="Prototype"
          autoFocus
          onClose={() => setOpen(false)}
          items={[
            ...flow.map(s => ({
              label: `${s.code} · ${s.title}`,
              selected: s === current,
              onSelect: () => navigate(s.path),
            })),
            ...fillIns.map(f => ({ label: `Fill in: ${f.label}`, icon: 'edit', onSelect: f.apply })),
            {
              label: 'Reset prototype data',
              icon: 'reset',
              onSelect: () => {
                reset();
                showToast('Prototype data reset');
                navigate(flow[0].path);
              },
            },
          ].map(item => ({
            ...item,
            onSelect: () => {
              setOpen(false);
              item.onSelect();
            },
          }))}
        />
      )}
      <IconButton size="small" icon="chevron-left" label="Previous screen" disabled={index <= 0} onClick={() => navigate(flow[index - 1].path)} />
      <Button size="small" variant="outline" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {current ? `${current.code} · ${current.title}` : 'Prototype'}
      </Button>
      {fillIns.length > 0 && (
        <Badge shape="round" color="blue">
          {fillIns.length}
        </Badge>
      )}
      <IconButton
        size="small"
        icon="chevron-right"
        label="Next screen"
        disabled={index < 0 || index >= flow.length - 1}
        onClick={() => navigate(flow[index + 1].path)}
      />
    </div>
  );
}
