import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { flowBySlug, flows } from '@/prototypes';
import { usesOf } from '@/prototypes/uses';
import { FlowPlayer } from '@/site/flows/FlowPlayer';
import { PageHead } from '@/site/PageHead';

type Props = { params: Promise<{ flow: string }> };

const FILE = 'https://www.figma.com/design/QrKrGufgGQsAf3yakmi93L/Credo-Helper?node-id=';

export const dynamicParams = false;
export const generateStaticParams = () => flows.map(flow => ({ flow: flow.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: flowBySlug((await params).flow)?.title };
}

export default async function FlowPage({ params }: Props) {
  const flow = flowBySlug((await params).flow);
  if (!flow) notFound();
  return (
    <FlowPlayer
      slug={flow.slug}
      head={<PageHead eyebrow="Prototypes" title={flow.title}>{flow.summary} Rebuilt from Figma with our components.</PageHead>}
      uses={Object.fromEntries(flow.screens.map(screen => [screen.file, usesOf(flow.slug, screen.file)]))}
      figma={Object.fromEntries(flow.screens.map(screen => [screen.id, FILE + screen.figma.replace(':', '-')]))}
    />
  );
}
