import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { orderedComponents, slugOf, titleOf } from '@/content';
import { ComponentDoc } from '@/site/ComponentDoc';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => orderedComponents.map(component => ({ slug: slugOf(component.name) }));

const find = (slug: string) => orderedComponents.find(component => slugOf(component.name) === slug);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const component = find((await params).slug);
  return component ? { title: titleOf(component.name) } : {};
}

export default async function ComponentPage({ params }: Params) {
  const component = find((await params).slug);
  if (!component) notFound();
  // The Code tab shows the demo file that renders the preview, so the two can't drift apart.
  const file = await readFile(path.join(process.cwd(), 'demos', `${component.name}.tsx`), 'utf8');
  return <ComponentDoc component={component} source={file.replace(/^'use client';\s*/, '').trim()} />;
}
