'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';

export default function OrderSummary() {
  const { cartItems, getCartTotal } = useCart();

  return (
    <section aria-labelledby="order-heading" className="bg-tile p-6">
      <h2 id="order-heading" className="display text-3xl">
        Your order
      </h2>
      <ul className="mt-4 divide-y divide-base-300">
        {cartItems.map((item) => (
          <li key={item.id} className="flex items-center gap-4 py-4">
            <span className="relative size-16 shrink-0">
              <Image src={item.image} alt="" fill sizes="64px" className="product-photo" />
            </span>
            <div className="flex-1">
              <h3 className="font-semibold leading-snug">{item.name}</h3>
              <p className="text-sm tabular-nums text-muted">
                {item.quantity} × ${item.price.toFixed(2)}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="flex items-baseline justify-between border-t border-ink pt-4 font-semibold">
        <span>Total</span>
        <span className="text-2xl tabular-nums">${getCartTotal().toFixed(2)}</span>
      </p>
    </section>
  );
}
