import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import Script from 'next/script';
import { CartProvider } from '../context/CartContext';
import { UserProvider } from "../context/UserContext"; 
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import { ToastContainer } from 'react-toastify';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
});

export const metadata: Metadata = {
  title: 'Sellby Store',
  description: 'Electronics, clothing and personal care at Sellby.',
  keywords: ['ecommerce', 'online store', 'buy online', 'shopping'],
  authors: [{ name: 'Odai Dahi', url: 'https://www.linkedin.com/in/odai-dahi/' }],
  openGraph: {
    title: 'Sellby Store',
    description: 'Electronics, clothing and personal care at Sellby.',
    url: 'https://sellby.netlify.app',
    siteName: 'Sellby Store',
    images: [
      {
        url: 'https://sellby.netlify.app/seo/seo.png', 
        width: 1200,
        height: 630,
        alt: 'Sellby Store',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sellby Store',
    description: 'Electronics, clothing and personal care at Sellby.',
    images: ['https://sellby.netlify.app/seo/seo.png'],
    creator: '@OdaiDahi',
  },
  metadataBase: new URL('https://sellby.netlify.app'),
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="sellby" className={archivo.variable}>
      <body className="font-sans">
        {/* Google Analytics Script */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BKCE610M2"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BKCE610M28');
          `}
        </Script>
        <CartProvider>
          <UserProvider>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <ToastContainer position="bottom-right" autoClose={4000} hideProgressBar />
          </UserProvider>
        </CartProvider>
      </body>
    </html>
  );
}