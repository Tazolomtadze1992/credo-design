'use client';

import { slugOf } from '@/content';
import { recipeDemos } from '@/demos/recipes';
import { Code, Preview } from './ComponentDoc';
import { ComponentLinks } from './PlanNote';
import { Prose } from './Prose';

export type Recipe = { file: string; title: string; was: string[]; text: string; uses: string[]; source: string };

export function RecipeDoc({ recipes }: { recipes: Recipe[] }) {
  return recipes.map(recipe => (
    <section key={recipe.file} className="recipe" id={slugOf(recipe.file)}>
      <h2>{recipe.title}</h2>
      <p className="lead">
        <Prose text={recipe.text} />
        {recipe.uses.length > 0 && <> Made of <ComponentLinks names={recipe.uses} />.</>}
        {' '}Was {recipe.was.join(' and ')}.
      </p>
      <Preview demo={recipeDemos[recipe.file]} />
      <details className="recipe-code">
        <summary>Code</summary>
        <Code name={`recipes/${recipe.file}`} source={recipe.source} />
      </details>
    </section>
  ));
}
