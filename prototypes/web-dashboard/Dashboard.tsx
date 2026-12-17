'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button, Divider } from '@/system';
import { capitals, spoken } from '@/system/lib/capitals';
import { cx } from '@/system/lib/cx';
import './dashboard.css';
import { actions, balances, customer, days, languages, menu, news, rates, total, type Transaction } from './data';
import { webIcons, type WebIconDrawing, type WebIconName } from './icons';

const images = '/prototypes/dashboard';
const hiddenAmount = '********';

function WebIcon({ name, size = 24 }: { name: WebIconName; size?: number }) {
  const { box = '0 0 24 24', paths }: WebIconDrawing = webIcons[name];
  return (
    <svg width={size} height={size} viewBox={box} fill="currentColor" aria-hidden="true">
      {paths.map(path => <path key={path.d} d={path.d} fillRule={path.evenOdd ? 'evenodd' : undefined} clipRule={path.evenOdd ? 'evenodd' : undefined} />)}
    </svg>
  );
}

function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="wd-card">
      <div className="wd-card__head">
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

const All = ({ of }: { of: string }) => <button type="button" className="wd-all" aria-label={`ყველა: ${of}`}>ყველა</button>;

function Header({ pinned, onPin, dark, onTheme }: { pinned: boolean; onPin: () => void; dark: boolean; onTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState('ge');
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <header className="wd-header">
      <div className="wd-header__start">
        <button type="button" className="wd-apps" onClick={onPin} aria-pressed={pinned} aria-label="მენიუს გაშლა"><WebIcon name="apps" /></button>
        <img src={`${images}/credo-logo.svg`} width={201} height={32} alt="Credo Bank" />
      </div>
      <div className="wd-header__end">
        <div className="wd-lang" ref={box}>
          <button type="button" className="wd-lang__button" onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu">
            <WebIcon name="language" size={20} />
            ქართ
          </button>
          {open ? (
            <ul className="wd-lang__menu" role="menu">
              {languages.map(item => (
                <li key={item.code} role="none">
                  {/* Only the tick moves: the page has no translations. */}
                  <button type="button" role="menuitemradio" aria-checked={item.code === language} onClick={() => { setLanguage(item.code); setOpen(false); }}>
                    <img src={`${images}/flag-${item.code}.svg`} width={32} height={32} alt="" />
                    <span>{item.label}</span>
                    {item.code === language ? <WebIcon name="check" /> : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <button type="button" className="wd-tool" aria-label="კონტაქტი"><WebIcon name="support" /></button>
        <button type="button" className="wd-tool" onClick={onTheme} aria-pressed={dark} aria-label="მუქი თემა"><WebIcon name="theme" size={20} /></button>
      </div>
    </header>
  );
}

function Sidebar() {
  return (
    <aside className="wd-side">
      <nav aria-label="მთავარი მენიუ">
        {menu.map((item, index) => (
          <button key={item.label} type="button" className={cx('wd-side__item', index === 0 && 'is-on')} aria-current={index === 0 ? 'page' : undefined}>
            <WebIcon name={item.icon} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="wd-side__foot">
        <button type="button" className="wd-side__item"><WebIcon name="settings" /><span>პარამეტრები</span></button>
        <button type="button" className="wd-side__item is-exit"><WebIcon name="exit" /><span>გასვლა</span></button>
        <Divider />
        <div className="wd-side__item is-person"><WebIcon name="profile" /><span>{customer}</span></div>
      </div>
    </aside>
  );
}

function News() {
  const row = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const step = 174;
  const move = (by: number) => row.current?.scrollBy({ left: by * step, behavior: 'smooth' });
  return (
    <>
      <div className="wd-news" ref={row} onScroll={event => setIndex(Math.round(event.currentTarget.scrollLeft / step))}>
        {news.map((title, position) => (
          <button key={title} type="button" className="wd-news__item">
            <span className="wd-news__cover">
              <img src={`${images}/news-${position + 1}.jpg`} alt="" />
              <span>{title}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="wd-news__nav">
        <button type="button" disabled={index === 0} onClick={() => move(-1)} aria-label="წინა სიახლე"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 19l-7-7 7-7" /></svg></button>
        <span className="wd-news__dots" aria-hidden="true">{news.map((title, position) => <i key={title} className={position === index ? 'is-on' : undefined} />)}</span>
        <button type="button" disabled={index === news.length - 1} onClick={() => move(1)} aria-label="შემდეგი სიახლე"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
      </div>
    </>
  );
}

function TransactionLine({ title, time, kind, amount }: Transaction) {
  const income = amount.startsWith('+');
  return (
    <button type="button" className="wd-tx">
      <span className="wd-disc"><WebIcon name={income ? 'in' : 'out'} size={22} /></span>
      <span className="wd-tx__text">
        <span className="wd-tx__line">
          <span className="wd-tx__title">{title}</span>
          <span className={cx('wd-tx__amount', income && 'is-in')}>{amount}</span>
        </span>
        <span className="wd-tx__meta"><span>{time}</span><i /><span>{kind}</span></span>
      </span>
    </button>
  );
}

/** mycredo.ge/dashboard/main as it was on 17 Dec 2026, measured at 1728px wide. The starting point for the redesign. */
export function Dashboard() {
  const [pinned, setPinned] = useState(false);
  const [dark, setDark] = useState(false);
  const [shown, setShown] = useState(true);
  const [pointsShown, setPointsShown] = useState(true);

  return (
    <div className={cx('wd', pinned && 'is-pinned')} data-theme={dark ? 'dark' : 'light'} lang="ka">
      <Header pinned={pinned} onPin={() => setPinned(!pinned)} dark={dark} onTheme={() => setDark(!dark)} />
      <Sidebar />
      <main className="wd-main">
        <section className="wd-money">
          <div>
            <h1>ჩემი ფული</h1>
            <div className="wd-money__total">
              <strong className={shown ? undefined : 'is-hidden'}>{shown ? total : hiddenAmount}</strong>
              <button type="button" onClick={() => setShown(!shown)} aria-pressed={!shown} aria-label="თანხების დამალვა"><WebIcon name="eye" size={32} /></button>
            </div>
            <ul>{balances.map(balance => <li key={balance}>{shown ? balance : hiddenAmount}</li>)}</ul>
          </div>
          <div className="wd-money__actions">
            {actions.map(action => (
              <button key={action.label} type="button">
                <span><WebIcon name={action.icon} size={20} /></span>
                {action.label}
              </button>
            ))}
          </div>
        </section>

        <div className="wd-column">
          <Panel title="კრედოს ანგარიშები და ბარათები" action={<All of="კრედოს ანგარიშები და ბარათები" />}>
            <button type="button" className="wd-account">
              <img src={`${images}/card.png`} width={80} height={48} alt="" />
              <span className="wd-account__text">
                <span>Debit Master Card Digital</span>
                <span className="wd-account__chips">{balances.map(balance => <span key={balance}>{shown ? balance : hiddenAmount}</span>)}</span>
              </span>
              <strong>{shown ? total : hiddenAmount}</strong>
            </button>
            <Divider />
          </Panel>

          <Panel
            title="ლოიალობა"
            action={<button type="button" className="wd-eye" onClick={() => setPointsShown(!pointsShown)} aria-pressed={!pointsShown} aria-label="ქულების დამალვა"><WebIcon name="eye" size={32} /></button>}
          >
            <div className="wd-points">
              <img src={`${images}/loyalty-logo.svg`} width={55} height={55} alt="" />
              <span className="wd-points__name">Cool-ები</span>
              <span className={cx('wd-points__value', !pointsShown && 'is-hidden')}>
                <b>{pointsShown ? '0,00' : '****'}</b>
                <img src={`${images}/loyalty-star.svg`} width={20} height={20} alt="" />
                {pointsShown ? <small>0,00 ₾</small> : null}
              </span>
            </div>
          </Panel>

          <Panel title="ტრანზაქციები" action={<All of="ტრანზაქციები" />}>
            {days.map(day => (
              <div key={day.date} className="wd-day">
                <h3 aria-label={spoken(day.date)}>{capitals(day.date)}</h3>
                {day.rows.map((row, index) => <TransactionLine key={index} {...row} />)}
              </div>
            ))}
            <div className="wd-more"><Button variant="secondary" fullWidth>ყველა ტრანზაქციის ნახვა</Button></div>
          </Panel>
        </div>

        <div className="wd-column">
          <Panel title="სიახლეები"><News /></Panel>

          <Panel title="შაბლონები" action={<All of="შაბლონები" />}>
            <div className="wd-templates">
              <button type="button"><span className="wd-disc"><WebIcon name="add" size={18} /></span><span>დამატება</span></button>
              <button type="button" className="is-person"><span className="wd-disc"><WebIcon name="person" size={18} /></span><span>ალექსანდრე ბ.</span></button>
            </div>
          </Panel>

          <Panel title="ვალუტის კურსები" action={<All of="ვალუტის კურსები" />}>
            <table className="wd-rates">
              <thead><tr><th>ვალუტა</th><th>ოფიციალური კურსი</th><th>ყიდვა</th><th>გაყიდვა</th></tr></thead>
              <tbody>
                {rates.map(rate => (
                  <tr key={rate.flag}>
                    <td><span><img src={`${images}/flag-${rate.flag}.svg`} width={48} height={48} alt="" />{rate.label}</span></td>
                    <td>{rate.official}</td>
                    <td>{rate.buy}</td>
                    <td>{rate.sell}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </div>
      </main>
    </div>
  );
}
