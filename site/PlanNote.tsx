import Link from 'next/link';
import { Fragment } from 'react';
import { hrefOf, planOf, takesIn, titleOf, wasOf, type PlanStatus } from '@/content';
import { Prose } from './Prose';

/** Short labels for the plan page and the notes. */
export const planWord: Record<PlanStatus, string> = { ready: 'Ready', change: 'To do', merge: 'Merged', recipe: 'Recipe', retired: 'Retired' };

const tone: Record<PlanStatus, string> = { ready: 'pass', change: 'warn', merge: 'go', recipe: 'go', retired: 'go' };

export function PlanTag({ status }: { status: PlanStatus }) {
  return <i className={`vd ${tone[status]}`}>{planWord[status]}</i>;
}

/** Names in a sentence. Components of today are links; old names are plain text. */
export function ComponentLinks({ names, plain }: { names: string[]; plain?: boolean }) {
  return names.map((name, index) => (
    <Fragment key={name}>
      {index === 0 ? '' : index === names.length - 1 ? ' and ' : ', '}
      {plain ? titleOf(name) : <Link href={hrefOf(name)}>{titleOf(name)}</Link>}
    </Fragment>
  ));
}

/** Where this component stands in the plan, above its tabs. A <section> with no nested ones: parity strips it whole. */
export function PlanNote({ name }: { name: string }) {
  const plan = planOf(name);
  const was = wasOf(name);
  const absorbed = takesIn(name);
  return (
    <section className="plan card" aria-label="Plan for this component" data-plan="">
      <PlanTag status={plan.status} />
      <p>
        <b>{plan.status === 'ready' ? 'Nothing left to do.' : 'Something is left.'}</b>{' '}
        {was !== name && <>It was called {was}. </>}
        {absorbed.length > 0 && <>It took in <ComponentLinks names={absorbed} plain />. </>}
        {plan.note && <Prose text={plan.note} />}
        {plan.left && <> <b>Left:</b> <Prose text={plan.left} /></>}
      </p>
    </section>
  );
}
