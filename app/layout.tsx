import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import wedding from '@/data/wedding.json';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-serif',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(wedding.share.url),
  title: `${wedding.couple.groom} & ${wedding.couple.bride} — Wedding Invitation`,
  description: `${wedding.couple.dateRange} • ${wedding.couple.city}. ${wedding.couple.blessing}`,
  openGraph: {
    title: `${wedding.couple.groom} & ${wedding.couple.bride} — Wedding Invitation`,
    description: `${wedding.couple.dateRange} • ${wedding.couple.city}. Tap to view events, venues, dress code & calendar.`,
    url: wedding.share.url,
    siteName: `${wedding.couple.groom} & ${wedding.couple.bride} Wedding`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${wedding.couple.groom} & ${wedding.couple.bride} — Wedding Invitation`,
    description: `${wedding.couple.dateRange} • ${wedding.couple.city}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
