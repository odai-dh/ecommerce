'use client';

import { useCart } from '@/context/CartContext';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../../components/checkout/CheckoutForm';
import OrderSummary from '../../components/checkout/OrderSummary';
import Link from 'next/link';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);

export default function CheckoutPage() {
  const { cartItems, getCartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="wrap py-10 sm:py-14">
        <h1 className="display text-5xl sm:text-6xl mb-8">Your cart is empty</h1>
        <Link href="/products" className="btn btn-primary">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="display text-5xl sm:text-6xl mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16">
        <div>
          <Elements stripe={stripePromise}>
            <CheckoutForm total={getCartTotal()} />
          </Elements>
        </div>
        
        <div>
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}