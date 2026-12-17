import type { Metadata } from 'next';
import Link from 'next/link';
import { componentPlan, hrefOf, oldNames, orderedComponents, planOf, slugOf, takesIn, titleOf, wasOf, whereIs, type PlanStatus } from '@/content';
import { PageHead } from '@/site/PageHead';
import { ComponentLinks, PlanTag } from '@/site/PlanNote';
import { Prose } from '@/site/Prose';

export const metadata: Metadata = { title: 'All components' };

const withStatus = (status: PlanStatus) => oldNames.filter(name => componentPlan[name].status === status);
const recipes = withStatus('recipe');
const gone = [...withStatus('merge'), ...recipes, ...withStatus('retired')];

export default function PlanPage() {
  const left = orderedComponents.filter(component => planOf(component.name).status === 'change').length;
  return (
    <>
      <PageHead eyebrow="Components" title="All components">
        {oldNames.length} components became {orderedComponents.length} on 17 Dec 2026. This page is the record: what each one is called now, what it took in, and what is still to do.
      </PageHead>
      <div className="stats">
        <div><b>{orderedComponents.length}</b><span>Components</span></div>
        <div><b>{orderedComponents.length - left}</b><span>Ready</span></div>
        <div><b>{left}</b><span>With something left</span></div>
        <div><b>{recipes.length}</b><span>Recipes</span></div>
      </div>

      <h2>The components</h2>
      <p className="lead">Ready means nothing is left to do. Looks marked “proposed” wait for a decision.</p>
      <div className="card tbl plans">
        <table>
          <thead><tr><th>Component</th><th>What was done, and what is left</th><th>Took in</th></tr></thead>
          <tbody>
            {orderedComponents.map(({ name }) => {
              const plan = planOf(name);
              const was = wasOf(name);
              return (
                <tr key={name}>
                  <td>
                    <Link href={hrefOf(name)}>{titleOf(name)}</Link>
                    {was !== name && <small>was {was}</small>}
                    <small><PlanTag status={plan.status} /></small>
                  </td>
                  <td>
                    {plan.note ? <Prose text={plan.note} /> : 'Unchanged.'}
                    {plan.left && <> <b>Left:</b> <Prose text={plan.left} /></>}
                  </td>
                  <td>{takesIn(name).length > 0 ? <ComponentLinks names={takesIn(name)} plain /> : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2>Recipes <PlanTag status="recipe" /></h2>
      <p className="lead">Fixed arrangements of other components. They are shown as examples to copy, not kept as components.</p>
      <div className="card tbl plans">
        <table>
          <thead><tr><th>Recipe</th><th>What it is</th><th>Made of</th></tr></thead>
          <tbody>
            {recipes.map(name => (
              <tr key={name}>
                <td><Link href={whereIs(name)}>{titleOf(name)}</Link></td>
                <td><Prose text={componentPlan[name].note ?? ''} /></td>
                <td>{componentPlan[name].uses?.length ? <ComponentLinks names={componentPlan[name].uses} /> : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="gone">Where the other {gone.length} went</h2>
      <p className="lead">Their old pages lead to the place in the last column.</p>
      <div className="card tbl plans">
        <table>
          <thead><tr><th>Was</th><th>What happened</th><th>Now</th></tr></thead>
          <tbody>
            {gone.map(name => {
              const plan = componentPlan[name];
              return (
                <tr key={name} id={slugOf(name)}>
                  <td>
                    {name}
                    <small><PlanTag status={plan.status} /></small>
                  </td>
                  <td><Prose text={plan.note ?? ''} /></td>
                  <td>
                    {plan.status === 'merge' && <ComponentLinks names={[plan.into!]} />}
                    {plan.status === 'recipe' && <Link href={whereIs(name)}>Recipe</Link>}
                    {plan.status === 'retired' && 'Nothing'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
