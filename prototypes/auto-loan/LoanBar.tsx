import { PageHeader } from '@/system';

export function LoanBar({ title = 'ავტო სესხი', step, onBack }: { title?: string; step: number; onBack: () => void }) {
  return <PageHeader variant="page" title={title} step={step} steps={9} onBack={onBack} actions={[{ icon: 'chat', label: 'მიმოწერა' }]} />;
}
