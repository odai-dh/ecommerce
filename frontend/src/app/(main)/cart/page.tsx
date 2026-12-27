import { Metadata } from 'next';
import CartContents from '../../components/cart/CartContents';

export const metadata: Metadata = {
  title: 'Your Shopping Cart - Sellby Store',
  description: "Review the items in your shopping cart and proceed to checkout.",
  openGraph: {
    title: "Your Shopping Cart - Sellby Store",
    description: "Review the items in your shopping cart and proceed to checkout.",
    url: 'https://sellby.netlify.app/cart',
    siteName: 'Sellby Store',
    images: [
      {
        url: 'https://sellby.netlify.app/seo/cart.png',
        width: 1200,
        height: 630,
        alt: 'Sellby Store Shopping Cart',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Shopping Cart - Sellby Store',
    description: "Review the items in your shopping cart and proceed to checkout.",
    images: ['https://sellby.netlify.app/seo/cart.png'],
  },
};

// Make sure this is the default export
export default function CartPage() {
  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="display text-5xl sm:text-6xl mb-8">Your cart</h1>
      <CartContents />
    </div>
  );
}