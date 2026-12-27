'use client';

import { useEffect, useRef } from 'react';
import { useCart } from '@/context/CartContext';
import { XMarkIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';

export default function CartModal({ onClose }: { onClose: () => void }) {
  const { cartItems, removeFromCart, getCartTotal } = useCart();
  const dialog = useRef<HTMLDialogElement>(null);

  // A native modal dialog brings focus trapping and Escape with it
  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="cart-heading"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white text-ink backdrop:bg-ink/50"
    >
      <div className="flex h-full flex-col p-6">
        <div className="flex items-center justify-between border-b-4 border-ink pb-4">
          <h2 id="cart-heading" className="display text-4xl">
            Cart
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="-mr-2 flex size-11 items-center justify-center hover:bg-tile"
          >
            <XMarkIcon className="size-6" />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="py-8">
            <p className="mb-5 text-lg">Your cart is empty.</p>
            <Link href="/products" onClick={onClose} className="btn btn-primary">
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-base-300 overflow-y-auto">
              {cartItems.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-4">
                  <span className="relative size-20 shrink-0 bg-tile">
                    <Image src={item.image} alt="" fill sizes="80px" className="product-photo p-2" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold leading-snug">{item.name}</h3>
                    <p className="text-sm tabular-nums text-muted">
                      {item.quantity} × ${item.price.toFixed(2)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="mt-1 text-sm underline underline-offset-4"
                    >
                      Remove
                    </button>
                  </div>
                  <p className="font-semibold tabular-nums">
                    ${(item.quantity * item.price).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="border-t border-ink pt-5">
              <p className="mb-5 flex items-baseline justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span className="tabular-nums">${getCartTotal().toFixed(2)}</span>
              </p>
              <Link href="/checkout" onClick={onClose} className="btn btn-primary btn-lg w-full">
                Check out
              </Link>
              <Link
                href="/cart"
                onClick={onClose}
                className="mt-2 block py-3 text-center font-medium underline underline-offset-4"
              >
                View cart
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
