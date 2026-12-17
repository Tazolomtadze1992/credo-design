import type { ComponentType } from 'react';
import Contact from './Contact';
import DueRow from './DueRow';
import Schedule from './Schedule';
import LoanCard from './LoanCard';
import SummaryTiles from './SummaryTiles';
import Home from './Home';

/** One live example per recipe, keyed by its file name. */
export const recipeDemos: Record<string, ComponentType> = {
  Contact,
  DueRow,
  Schedule,
  LoanCard,
  SummaryTiles,
  Home,
};
