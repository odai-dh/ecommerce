import Stripe from 'stripe';
import { NextResponse } from 'next/server';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not defined in environment variables');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-02-24.acacia',
});

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  try {
    const { items, expectedTotal } = await req.json();

    if (!Array.isArray(items) || items.length === 0) return fail('Your cart is empty.', 400);

    // The amount comes from the shop's own prices, never from the browser
    let amount = 0;
    for (const { id, quantity } of items) {
      if (!Number.isInteger(quantity) || quantity < 1) return fail('Invalid quantity.', 400);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/products/${encodeURIComponent(id)}`,
        { cache: 'no-store' }
      );
      if (response.status === 404) {
        return fail('A product in your cart is no longer sold. Remove it to continue.', 409);
      }
      if (!response.ok) throw new Error(`Product lookup failed with ${response.status}`);

      const product = await response.json();
      if (product.stock < quantity) {
        return fail(
          product.stock > 0
            ? `Only ${product.stock} of ${product.name} left. Lower the quantity to continue.`
            : `${product.name} is sold out. Remove it to continue.`,
          409
        );
      }
      amount += Math.round(product.price * 100) * quantity;
    }

    if (amount !== Math.round(expectedTotal * 100)) {
      return fail('A price has changed. Remove the item from your cart and add it again.', 409);
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      payment_method_types: ['card'],
    });

    return NextResponse.json({
      id: paymentIntent.id,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    if (error instanceof Stripe.errors.StripeError) {
      return fail(error.message, 400);
    }

    console.error('Error creating payment intent:', error);
    return fail('Payment could not be started. Try again.', 500);
  }
}
