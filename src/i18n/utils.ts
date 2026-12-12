import { ui, type UIKey } from './ui';

/** Text for a key in ui.ts, with {placeholders} filled in: t('unit.name', { name: 'Leopoldina' }). */
export function t(key: UIKey, vars: Record<string, string | number> = {}): string {
  return ui[key].replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`));
}
