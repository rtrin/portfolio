import type { Metadata } from 'next';
import { DM_Sans, Newsreader } from 'next/font/google';
import './globals.css';

const body = DM_Sans({ variable: '--font-body', subsets: ['latin'], display: 'swap' });
const editorial = Newsreader({ variable: '--font-editorial', subsets: ['latin'], style: ['normal', 'italic'], display: 'swap' });
const description = 'Side projects and small businesses by Richard Trinh. What I’m building, what I’ve tried, and what happened—including the failures.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.richardtrinh.dev'),
  title: 'Richard Trinh — A record of attempts',
  description,
  authors: [{ name: 'Richard Trinh' }],
  creator: 'Richard Trinh',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'en_US', siteName: 'Richard Trinh', title: 'Richard Trinh — A record of attempts', description, url: '/' },
  twitter: { card: 'summary_large_image', creator: '@trinh_dev', title: 'Richard Trinh — A record of attempts', description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${body.variable} ${editorial.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Richard Trinh', url: 'https://www.richardtrinh.dev', sameAs: ['https://www.linkedin.com/in/rtrin/', 'https://x.com/trinh_dev'] }) }} />
        {children}
      </body>
    </html>
  );
}
