'use client';

import { Badge, Card, IconDisc, ListRow } from '@/system';

const loans = [
  { name: 'სამომხმარებლო სესხი', amount: '5,000.00 ₾', tone: 'success', status: 'დამტკიცებული', icon: 'check-filled' },
  { name: 'სესხი', amount: '2,000.00 ₾', tone: 'warning', status: 'განხილვაში', icon: 'error' },
  { name: 'სესხი', amount: '900.00 ₾', tone: 'error', status: 'უარყოფილი', icon: 'error' },
] as const;

export default function LoanCardRecipe() {
  return (
    <div className="col">
      {loans.map(loan => (
        <Card key={loan.amount} outlined padding="small">
          <ListRow
            flush
            size="large"
            align="top"
            divider="none"
            overline={loan.name}
            title={loan.amount}
            description="08 აგვ. 2023"
            start={<IconDisc icon="card" />}
            end={
              <Badge size="small" tone={loan.tone} icon={loan.icon}>
                {loan.status}
              </Badge>
            }
          />
        </Card>
      ))}
    </div>
  );
}
