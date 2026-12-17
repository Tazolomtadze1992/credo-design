import type { Metadata } from 'next';
import { ColorSheet } from '@/site/ColorSheet';
import { PageHead } from '@/site/PageHead';

export const metadata: Metadata = { title: 'Colors' };

export default function ColorsPage() {
  return (
    <>
      <PageHead title="Colors">
        From the Figma Theme collection. Hover a step to see its value, click to copy the variable. The note on each ramp says which steps reach 4.5:1 on the surface, the HIG minimum for text up to 17pt.
      </PageHead>
      <ColorSheet />
    </>
  );
}
