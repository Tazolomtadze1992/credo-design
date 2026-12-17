import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = join(process.cwd(), 'prototypes');

/** Reads a screen's imports, and those of the parts it uses: what comes from the system and what the system lacks. */
export function usesOf(flow: string, file: string) {
  const system = new Set<string>();
  const parts = new Set<string>();
  const seen = new Set<string>();
  const visit = (path: string) => {
    if (seen.has(path) || !existsSync(path)) return;
    seen.add(path);
    for (const [, names, from] of readFileSync(path, 'utf8').matchAll(/import \{([^}]+)\} from '([^']+)'/g)) {
      if (from.startsWith('@/system') && !from.includes('/lib/')) names.split(',').map(name => name.trim()).filter(name => !name.startsWith('type ')).forEach(name => system.add(name));
      if (!from.startsWith('.')) continue;
      const next = `${join(dirname(path), from)}.tsx`;
      if (next.includes('/parts/')) parts.add(next.split('/').pop()!.replace('.tsx', ''));
      visit(next);
    }
  };
  visit(join(root, flow, `${file}.tsx`));
  return { system: [...system].sort(), parts: [...parts].sort() };
}
