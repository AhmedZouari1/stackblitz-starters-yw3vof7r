import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'AutomateZ | Convoyage & automatisation',
    template: '%s | AutomateZ',
  },
  description:
    'AutomateZ conçoit et intègre des solutions de convoyage adaptées aux exigences de production, d’hygiène et de performance — étude, intégration, mise en service et maintenance (Tunisie).',
  metadataBase: new URL('https://automatez.tn'), // si tu n’as pas encore le domaine, on peut le retirer
  openGraph: {
    title: 'AutomateZ | Convoyage & automatisation',
    description:
      'Solutions de convoyage sur mesure : étude, intégration, mise en service et maintenance (Tunisie).',
    type: 'website',
    locale: 'fr_TN',
    images: [
      {
        url: 'https://i.imgur.com/QwgpTtP.png', // remplace par une image/og propre si tu veux
        width: 1200,
        height: 630,
        alt: 'AutomateZ - Convoyage & automatisation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AutomateZ | Convoyage & automatisation',
    description:
      'Solutions de convoyage sur mesure : étude, intégration, mise en service et maintenance (Tunisie).',
    images: ['https://i.imgur.com/QwgpTtP.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
