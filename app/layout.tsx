import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { Shell } from '@/site/Shell';
import '@/system/tokens.css';
import '@/prototypes/web-dashboard/dark.css';
import '@/system/components.css';
import '@/system/templates.css';
import '@/system/recipes.css';
import './docs.css';

// No adjusted fallback: Next.js would put Arial behind both.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter-face', adjustFontFallback: false });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-face', adjustFontFallback: false });

export const metadata: Metadata = {
  title: { default: 'MyCredo Design System', template: '%s · MyCredo Design System' },
  description: 'Foundations, components and guidelines for the MyCredo mobile banking app.',
};

// Runs before first paint so a saved light theme never flashes dark. The key matches THEME_KEY in site/theme.ts.
const restoreTheme = "try{document.documentElement.dataset.theme=localStorage.getItem('credo-ds-theme')||'dark'}catch(e){}";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
