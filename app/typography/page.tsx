import type { Metadata } from 'next';
import { TypeSpecimen } from '@/site/TypeSpecimen';
import { PageHead } from '@/site/PageHead';
import { typography } from '@/content';

export const metadata: Metadata = { title: 'Typography' };

export default function TypographyPage() {
  return (
    <>
      <PageHead title="Typography">Inter. It has no Georgian letters, so the device’s own font draws Mkhedruli. Click a style to copy its token.</PageHead>
      <h2>Type scale <span className="n">{typography.length} styles</span></h2>
      <p className="lead">
        Filled buttons are in capitals, Georgian ones too. Apple’s minimum on iOS is 11pt and the default body is 17pt; MyCredo’s body is 14px, so keep long reading text at Body 1 or larger and support larger text sizes.
      </p>
      <TypeSpecimen />
    </>
  );
}
