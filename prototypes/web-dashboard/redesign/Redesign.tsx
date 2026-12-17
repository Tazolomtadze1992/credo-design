'use client';

import { desk } from './variants/desk';
import { Viewer } from './Viewer';

/** Desk holds components, so it is put in on the client side. */
export const Redesign = () => <Viewer variant={desk} />;
