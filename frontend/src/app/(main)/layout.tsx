import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sellby Store',
  description: 'Electronics, clothing and personal care at Sellby.',
  openGraph: {
    title: 'Sellby Store',
    description: 'Electronics, clothing and personal care at Sellby.',
    url: 'https://sellby.netlify.app',
    siteName: 'Sellby Store',
    images: [
      {
        url: 'https://sellby.netlify.app/seo/homepage.png',
        width: 1200,
        height: 630,
        alt: 'Sellby Store Homepage',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sellby Store',
    description: 'Electronics, clothing and personal care at Sellby.',
    images: ['https://sellby.netlify.app/seo/homepage.png'],
  },
};

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
