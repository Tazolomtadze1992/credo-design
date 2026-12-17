import { TabBar } from '@/system';

const items = [
  { id: 'home', icon: 'home-line', label: 'მთავარი' },
  { id: 'products', icon: 'products', label: 'პროდუქტები' },
  { id: 'operations', icon: 'operations', label: 'ოპერაციები' },
  { id: 'finances', icon: 'finances', label: 'ფინანსები' },
  { id: 'more', icon: 'grid', label: 'მეტი' },
] as const;

/** The app's tab bar. Only tabs the flow has a screen for respond. */
export function MainTabs({ value, go, has }: { value: string; go: (id: string) => void; has: string[] }) {
  return <TabBar items={[...items]} value={value} onChange={id => { if (has.includes(String(id))) go(String(id)); }} />;
}
