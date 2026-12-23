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

const ogImageUrl = `${wedding.share.url}/opengraph-image`;
const shareTitle = `${wedding.couple.groomFull} & ${wedding.couple.brideFull} — Wedding Invitation`;
const shareDescription = `${wedding.couple.dateRange} • ${wedding.couple.city}. ${wedding.couple.blessing} — ${wedding.couple.inviteLine}.`;

export const metadata: Metadata = {
  metadataBase: new URL(wedding.share.url),
  title: shareTitle,
  description: shareDescription,
  alternates: {
    canonical: wedding.share.url,
  },
  openGraph: {
    title: shareTitle,
    description: `${wedding.couple.dateRange} • ${wedding.couple.city}. Tap to view events, venues, dress code & calendar.`,
    url: wedding.share.url,
    siteName: `${wedding.couple.groom} & ${wedding.couple.bride} Wedding`,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        secureUrl: ogImageUrl,
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: `${wedding.couple.monogram} — ${shareTitle}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description: `${wedding.couple.dateRange} • ${wedding.couple.city}`,
    images: [ogImageUrl],
  },
};

const weddingJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SocialEvent',
  name: shareTitle,
  description: shareDescription,
  startDate: '2027-02-22T16:30:00+05:30',
  endDate: '2027-02-24T23:59:00+05:30',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  url: wedding.share.url,
  image: [ogImageUrl],
  location: {
    '@type': 'Place',
    name: 'New Delhi Wedding Venues',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'New Delhi',
      addressRegion: 'DL',
      addressCountry: 'IN',
    },
  },
  organizer: {
    '@type': 'Person',
    name: `${wedding.couple.groomFull} & ${wedding.couple.brideFull}`,
  },
  subEvent: wedding.days.flatMap((day) =>
    day.events.map((ev) => ({
      '@type': 'SocialEvent',
      name: ev.icsSummary,
      startDate: ev.icsStart,
      endDate: ev.icsEnd,
      description: `${ev.note} (Dress Code: ${ev.dressCode.join(', ')})`,
      location: {
        '@type': 'Place',
        name: ev.venue,
        address: ev.address,
      },
    }))
  ),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(weddingJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
