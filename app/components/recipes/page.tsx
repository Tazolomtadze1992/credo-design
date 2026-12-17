import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import { componentPlan, oldNames } from '@/content';
import { PageHead } from '@/site/PageHead';
import { RecipeDoc, type Recipe } from '@/site/RecipeDoc';

export const metadata: Metadata = { title: 'Recipes' };

const titles: Record<string, string> = { Contact: 'Contact row', DueRow: 'Due row', Schedule: 'Schedule', LoanCard: 'Loan card', SummaryTiles: 'Summary tiles', Home: 'Home pieces' };
const homeText = 'The story card and the greeting header are used only on Home, so they live with it. Import `News` and `HomeHeader` from `@/system/recipes`.';

export default async function RecipesPage() {
  const files = [...new Set(oldNames.filter(name => componentPlan[name].status === 'recipe').map(name => componentPlan[name].recipe!))];
  const recipes: Recipe[] = await Promise.all(files.map(async file => {
    const was = oldNames.filter(name => componentPlan[name].recipe === file);
    const source = await readFile(path.join(process.cwd(), 'demos', 'recipes', `${file}.tsx`), 'utf8');
    return {
      file,
      title: titles[file] ?? file,
      was,
      text: file === 'Home' ? homeText : componentPlan[was[0]].note ?? '',
      uses: [...new Set(was.flatMap(name => componentPlan[name].uses ?? []))],
      source: source.replace(/^'use client';\s*/, '').trim(),
    };
  }));
  return (
    <>
      <PageHead eyebrow="Components" title="Recipes">
        A recipe is a fixed arrangement of components. These six were components once. Now each is an example to copy: the code under it is the whole recipe.
      </PageHead>
      <RecipeDoc recipes={recipes} />
    </>
  );
}
