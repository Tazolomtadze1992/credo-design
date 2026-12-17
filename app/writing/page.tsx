import type { Metadata } from 'next';
import { HIG_URL } from '@/content';
import { PageHead, Rules } from '@/site/PageHead';

export const metadata: Metadata = { title: 'Writing' };

const pairs = [
  { title: 'Buttons start with a verb', good: 'გადარიცხვა', bad: 'კარგი, მოდი!', why: 'Say what happens. Clever labels slow people down, and screen readers read only the label.' },
  { title: 'Errors say how to fix it', good: 'პაროლი უნდა შეიცავდეს მინიმუმ 8 სიმბოლოს', bad: 'არასწორი პაროლი', why: 'Show the message right under the field. No blame, no “oops”.' },
  { title: 'Avoid “we”', good: 'გვერდი ვერ ჩაიტვირთა', bad: 'ჩვენ ვერ ჩავტვირთეთ გვერდი', why: 'It’s unclear who “we” is. Describe what happened.' },
  { title: 'Specific confirm buttons', good: 'ბარათის დაბლოკვა · გაუქმება', bad: 'კი · არა', why: '“Yes/No” and “OK” are ambiguous. Use “Cancel” (გაუქმება) for the safe way out.' },
  { title: 'Empty screens show the next step', good: 'შაბლონები ჯერ არ არის · შაბლონის შექმნა', bad: 'აქ არაფერია', why: 'An empty state is temporary: explain it and offer the action.' },
];

export default function WritingPage() {
  return (
    <>
      <PageHead title="Writing">How MyCredo speaks, following the HIG’s writing guidance: a banking voice that feels trustworthy and stable, with tone that changes with the moment.</PageHead>
      <h2>Voice and tone</h2>
      <Rules items={[
        'Voice stays the same: clear, calm, respectful. Tone changes: direct and serious for a blocked card or failed payment, warm for a completed goal.',
        'Use plain words. Keep one list of terms (ანგარიში, ბარათი, გადარიცხვა) and never swap synonyms on different screens.',
        'Most important information first. One idea per screen in multi-step flows.',
        'Flows start with the same word, move with the same word and end with “დასრულება”.',
        'Say “tap”, never “click”, on the phone.',
      ]} />
      <h2>Do and don’t</h2>
      <div className="dd">
        {pairs.map(pair => (
          <div key={pair.title} className="card">
            <b>{pair.title}</b>
            <div className="pair">
              <div className="do"><span>Do</span>{pair.good}</div>
              <div className="dont"><span>Don’t</span>{pair.bad}</div>
            </div>
            <p>{pair.why}</p>
          </div>
        ))}
      </div>
      <h2>Alerts</h2>
      <Rules items={[
        'Use an alert only for critical, actionable news. Information goes inline or in a banner.',
        'Title says what happened in two lines at most; add a message only if it helps.',
        'Don’t confirm common actions people can undo. Do confirm rare actions that can’t be undone, like closing an account.',
        'The likely action sits on the trailing side or top; “გაუქმება” on the leading side or bottom.',
      ]} />
      <p className="lead" style={{ marginTop: 28 }}>
        <a href={`${HIG_URL}writing`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--acc)' }}>Read the HIG writing guidance ↗</a>
      </p>
    </>
  );
}
