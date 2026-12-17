import type { ReactNode } from 'react';

/** Label and description beside a checkbox or radio. */
export function ChoiceText({ label, description }: { label?: ReactNode; description?: ReactNode }) {
  if (!label && !description) return null;
  return (
    <span className="mc-choice__text">
      {label ? <span className="mc-choice__label">{label}</span> : null}
      {description ? <span className="mc-choice__desc">{description}</span> : null}
    </span>
  );
}
