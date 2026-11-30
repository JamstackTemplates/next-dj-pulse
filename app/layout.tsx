import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/monoton/400.css';
import '@fontsource-variable/mona-sans/wdth.css';
import '@fontsource-variable/kode-mono/wght.css';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { introduction } from '../content/business';
import { asset } from '../lib/paths';
import { site } from '../lib/site';
import './tailwind.input.css';

const ogImage = asset('/hero-dark.png');
const description = site.description || introduction;

export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: site.name,
    description,
    images: [{ url: ogImage, width: 1400, height: 920, alt: 'Twin DJ decks and a mixer under stage lights' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description,
    images: [ogImage],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider>
          <div className="film-grain" aria-hidden="true" />
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
