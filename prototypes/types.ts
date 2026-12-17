import type { ComponentType } from 'react';

export type ScreenProps<State> = {
  state: State;
  set: (patch: Partial<State>) => void;
  go: (id: string) => void;
  back: () => void;
  /** False on the board of still screens, where nothing should move. */
  live: boolean;
};

export type FlowScreen<State> = {
  id: string;
  title: string;
  /** Its file, without `.tsx`. The page reads the file to list the components it uses. */
  file: string;
  /** The Figma frame it copies. */
  figma: string;
  screen: ComponentType<ScreenProps<State>>;
  /** Light status bar over a dark picture. */
  dark?: boolean;
  /** For whoever is tapping through. */
  hint?: string;
  /** For a sheet: the screen underneath. */
  over?: string;
  /** What is already filled in when the screen is opened directly. */
  state?: Partial<State>;
};

export type Flow<State = Record<string, unknown>> = {
  slug: string;
  title: string;
  summary: string;
  initial: State;
  screens: FlowScreen<State>[];
};
