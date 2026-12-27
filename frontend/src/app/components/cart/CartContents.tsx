'use client';

import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';

export default function CartContents() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, itemCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div>
        <p className="mb-5 text-lg">Your cart is empty.</p>
        <Link href="/products" className="btn btn-primary">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr] lg:gap-16">
      <ul className="divide-y divide-base-300 border-t-4 border-ink">
        {cartItems.map((item) => (
          <li key={item.id} className="flex gap-4 py-5 sm:gap-6">
            <Link href={`/products/${item.id}`} className="relative size-24 shrink-0 bg-tile sm:size-32">
              <Image src={item.image} alt={item.name} fill sizes="128px" className="product-photo p-2" />
            </Link>
            <div className="flex flex-1 flex-col">
              <div className="flex justify-between gap-4">
                <h2 className="font-semibold leading-snug sm:text-lg">{item.name}</h2>
                <p className="font-semibold tabular-nums sm:text-lg">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
              <p className="mt-1 tabular-nums text-muted">${item.price.toFixed(2)} each</p>
              <div className="mt-auto flex items-center gap-5 pt-3">
                <div className="flex items-center border border-ink">
                  <button
                    type="button"
                    aria-label={`One fewer ${item.name}`}
                    disabled={item.quantity <= 1}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="size-11 enabled:hover:bg-label disabled:text-base-300"
                  >
                    −
                  </button>
                  <span className="w-8 text-center tabular-nums">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`One more ${item.name}`}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="size-11 hover:bg-label"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeFromCart(item.id)}
                  className="underline underline-offset-4"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <section aria-labelledby="summary-heading" className="h-fit bg-tile p-6">
        <h2 id="summary-heading" className="display text-3xl">
          Total
        </h2>
        <p className="mt-4 flex items-baseline justify-between">
          <span>
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </span>
          <span className="text-2xl font-bold tabular-nums">${getCartTotal().toFixed(2)}</span>
        </p>
        <Link href="/checkout" className="btn btn-primary btn-lg mt-6 w-full">
          Check out
        </Link>
        <Link
          href="/products"
          className="mt-2 block py-3 text-center font-medium underline underline-offset-4"
        >
          Keep shopping
        </Link>
      </section>
    </div>
  );
}
