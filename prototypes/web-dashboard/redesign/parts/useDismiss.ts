import { useEffect, useRef, type RefObject } from 'react';

/** Closes a floating card on a press outside or on Escape. The card sits beside its button, inside one parent; Escape gives the focus back to the button. */
export function useDismiss(button: RefObject<HTMLButtonElement | null>, open: boolean, onClose: () => void) {
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      const target = event.target as Element;
      if (!button.current?.parentElement?.contains(target) && !target.closest('.dialkit-root')) close.current();
    };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { close.current(); button.current?.focus(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open, button]);
}
