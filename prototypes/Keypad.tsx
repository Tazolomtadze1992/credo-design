const letters = ['', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ'];

/** The phone's own number keyboard. It belongs to iOS, not to the design system. */
export function Keypad({ suggestion, decimal, onKey, onDelete }: { suggestion?: string; decimal?: boolean; onKey: (text: string) => void; onDelete: () => void }) {
  return (
    // Keeps the field focused while its keys are pressed.
    <div className="pt-keypad" onMouseDown={event => event.preventDefault()}>
      <div className="pt-keypad__bar">{suggestion ? <button type="button" onClick={() => onKey(suggestion)}>{suggestion}</button> : null}</div>
      <div className="pt-keypad__keys">
        {letters.map((text, index) => (
          <button key={index} type="button" onClick={() => onKey(String(index + 1))}>
            {index + 1}
            <small>{text}</small>
          </button>
        ))}
        {decimal ? <button type="button" className="is-plain" onClick={() => onKey('.')}>.</button> : <span />}
        <button type="button" onClick={() => onKey('0')}>0</button>
        <button type="button" className="is-plain" aria-label="წაშლა" onClick={onDelete}>⌫</button>
      </div>
    </div>
  );
}
