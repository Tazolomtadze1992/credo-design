import { AccountCard, Button, CarouselDots, Icon, IconButton, IconDisc, ListRow, QuickAction, TextLink, TransactionRow } from '@/system';
import { HomeHeader, News } from '@/system/recipes';
import { capitals } from '@/system/lib/capitals';
import { MainTabs } from '../MainTabs';
import { SectionTitle } from '../parts/SectionTitle';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import type { State } from './state';

const upcoming = [
  { icon: 'installment', title: 'განვადება', amount: '45.00 ₾', when: '2 დღეში' },
  { icon: 'calendar', title: 'საკომისიო', amount: '5.00 ₾', when: '3 დღეში' },
] as const;

const offers = [
  { title: 'მანქანების დაზღვევა', image: 'offer-car-insurance.jpg', badge: '-20%', look: 'is-green' },
  { title: 'მანქანის სესხი', image: 'offer-car-loan.jpg', badge: 'ქეშბექი' },
  { title: 'გადაიხადე ნიკორაში', image: 'offer-nikora.jpg', badge: 'ლოიალობა', look: 'is-blue' },
  { title: 'MasterCard აქცია', image: 'offer-mastercard.jpg', badge: 'ქეშბექი' },
];

const recent = [['in', '50.00'], ['out', '17.20'], ['in', '70.00'], ['in', '200.00']] as const;

export function Home({ state, set, go }: ScreenProps<State>) {
  const toLoan = () => go('auto-loans');
  return (
    <Screen
      className="pt-home"
      nav={<img className="pt-home__sky" src="/prototypes/home-background.svg" alt="" />}
      footer={<MainTabs value="home" go={go} has={['home', 'products']} />}
    >
      <HomeHeader
        name="გიორგი"
        avatar="/prototypes/photo-giorgi-profile.png"
        actions={[{ icon: 'search', label: 'ძებნა' }, { icon: 'messages', label: 'მიმოწერა' }, { icon: 'whatsapp', label: 'WhatsApp' }]}
      />
      <div className="pt-home__money">
        <span>ჩემი ფული</span>
        <button type="button" aria-label={state.hidden ? 'თანხის ჩვენება' : 'თანხის დამალვა'} onClick={() => set({ hidden: !state.hidden })}>
          <b>{state.hidden ? '••••••' : '2,500.00 ₾'}</b>
          <Icon name={state.hidden ? 'eye' : 'eye-off'} size={20} />
        </button>
      </div>
      <div className="pt-home__cards">
        <AccountCard
          surface="dark"
          name="სახელფასო"
          starred
          status={<span className="pt-digital">{capitals('ციფრული')}</span>}
          balance="2,500.00 ₾"
          currencies={['300.00₾', '200.00$', '400.00€']}
          number={<>•••• 1234 <img src="/prototypes/card-mastercard-mark.svg" width={19.43} height={12} alt="Mastercard" /></>}
        />
        <button type="button" className="pt-addcard"><Icon name="add-card" size={24} />ბარათის მოთხოვნა</button>
      </div>
      <CarouselDots count={3} index={0} />
      <div className="pt-home__shortcuts">
        <QuickAction surface="picture" icon="arrow-outward" label="გადარიცხვა" />
        <QuickAction surface="picture" icon="top-up" label="მობილურის შევსება" />
        <QuickAction surface="picture" icon="lightbulb" label="კომუნალური გადახდები" />
        <QuickAction surface="picture" kind="add" label="დამატება" />
      </div>
      <div className="pt-stack">
        {state.noticeOpen ? (
          <section className="pt-card pt-notice">
            <button type="button" className="pt-notice__main" onClick={toLoan}>
              <span className="pt-notice__mark"><span><Icon name="car-front" size={28} /></span></span>
              თქვენ დაგიმტკიცდათ ავტო სესხი
            </button>
            <IconButton size="small" icon="close" label="დახურვა" onClick={() => set({ noticeOpen: false })} />
          </section>
        ) : null}
        <section className="pt-card pt-list">
          <SectionTitle>მოახლოებული გადახდები</SectionTitle>
          {upcoming.map(item => <ListRow key={item.title} start={<IconDisc icon={item.icon} tint="quiet" />} title={item.title} amount={item.amount} description={item.when} divider="none" />)}
          <TextLink size="small">ყველას ნახვა</TextLink>
        </section>
        <section className="pt-card pt-offers">
          <SectionTitle>შეთავაზებები</SectionTitle>
          <div className="pt-offers__row">
            {offers.map((offer, index) => <News key={offer.title} className={offer.look} title={offer.title} image={`/prototypes/${offer.image}`} badge={offer.badge} seen={index > 0} />)}
          </div>
        </section>
        <section className="pt-card pt-list">
          <SectionTitle>ბოლო ოპერაციები</SectionTitle>
          <span className="pt-date">8 მაისი</span>
          <TransactionRow status="blocked" title="შ.პ.ს. ტექნოპლაზა" amount="349.99" statusLabel="ბლოკირებული" />
          <span className="pt-date">3 მაისი</span>
          {recent.map(([direction, amount]) => <TransactionRow key={amount} direction={direction} title="Transaction Title" amount={amount} meta="13:35 • გადახდა" />)}
          <Button variant="secondary" size="small">ყველა ტრანზაქციის ნახვა</Button>
        </section>
      </div>
    </Screen>
  );
}
