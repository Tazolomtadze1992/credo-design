import type { Flow } from './types';
import { autoLoan } from './auto-loan/flow';
import { swift } from './swift/flow';

// Each flow keeps its own state type; the player only passes it around.
export const flows = [autoLoan, swift] as unknown as Flow[];
export const flowBySlug = (slug: string) => flows.find(flow => flow.slug === slug);
