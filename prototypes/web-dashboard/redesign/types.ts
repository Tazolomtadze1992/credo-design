import type { ComponentType } from 'react';
import type { DialConfig, ResolvedValues } from 'dialkit';
import type { Customer } from './data';

export type VariantProps<Dials extends DialConfig = DialConfig> = {
  customer: Customer;
  /** Balances are hidden. One switch for the whole page; the viewer holds it, so every design agrees. */
  hidden: boolean;
  onHide: (hidden: boolean) => void;
  theme: 'light' | 'dark';
  onTheme: (theme: 'light' | 'dark') => void;
  /** This variant's own DialKit values. */
  dials: ResolvedValues<Dials>;
};

export type Variant<Dials extends DialConfig = DialConfig> = {
  id: string;
  /** One or two words: the title of its panel. */
  name: string;
  /** What this page is for, in one short sentence. */
  idea: string;
  dials: Dials;
  /** The ones on the panel now. */
  show: (keyof Dials & string)[];
  /** The config's defaults as plain values, for when the panel isn't open. */
  Page: ComponentType<VariantProps<Dials>>;
};

/** Keeps the dial types of one variant while the list treats them all alike. */
export const defineVariant = <const Dials extends DialConfig>(variant: Variant<Dials>) => variant as unknown as Variant;
