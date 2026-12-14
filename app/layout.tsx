import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';

import { profile } from '@/content/profile';

import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

const description = `${profile.name} — ${profile.role}. ${profile.hero.headline}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} · ${profile.role}`,
  description,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: profile.shortName,
    title: `${profile.name} · ${profile.role}`,
    description,
  },
  twitter: { card: 'summary', title: profile.name, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0d0e' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
