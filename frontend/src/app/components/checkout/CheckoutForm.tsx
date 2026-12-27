'use client';

import { useCart } from '@/context/CartContext';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { toast } from 'react-toastify';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(2, 'City is required'),
  postalCode: z.string().min(3, 'Postal code is required'),
  country: z.string().min(2, 'Country is required'),
});

export default function CheckoutForm({ total }: { total: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const { cartItems, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    if (!stripe || !elements) return;
    setLoading(true);
    setError(null);
  
    try {
      // Call the API route to create the payment intent
      const response = await fetch('/api/payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total * 100, // Convert to cents
          currency: 'usd',
        }),
      });
  
      const result = await response.json();
  
      if (!response.ok) {
        throw new Error(result.error || 'Failed to create payment intent');
      }
  
      const { paymentIntent } = result;
  
      // Confirm card payment
      const { error: confirmError } = await stripe.confirmCardPayment(
        paymentIntent.client_secret!,
        {
          payment_method: {
            card: elements.getElement(CardElement)!,
            billing_details: {
              name: data.name,
              email: data.email,
              address: {
                line1: data.address,
                city: data.city,
                postal_code: data.postalCode,
                country: data.country,
              },
            },
          }
        }
      );
  
      if (confirmError) {
        throw new Error(confirmError.message);
      }

      // Create order in the database
      const token = localStorage.getItem('token');
      if (token) {
        try {
          await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/orders`,
            {
              items: cartItems.map(item => ({
                productId: item.id,
                name: item.name,
                image: item.image,
                price: item.price,
                quantity: item.quantity,
              })),
              shippingAddress: data,
              paymentIntentId: paymentIntent.id,
              totalPrice: total,
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          toast.success('Order placed successfully!');
        } catch (orderError) {
          console.error('Error creating order:', orderError);
          // Don't fail the checkout if order creation fails
          toast.warning('Payment succeeded but failed to save order. Please contact support.');
        }
      }

      // Clear cart on success
      clearCart();
      window.location.href = '/checkout/success';
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An error occurred during payment');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="border-t-4 border-ink pt-6">
      <div className="space-y-4">
        {/* Name Input */}
        <div>
          <label htmlFor="checkout-name" className="block font-medium mb-1.5">
            Full Name
          </label>
          <input
            id="checkout-name"
            {...register('name')}
            className="input h-12 w-full text-base"
            disabled={loading}
          />
          {errors.name && (
            <p className="text-error text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email Input */}
        <div>
          <label htmlFor="checkout-email" className="block font-medium mb-1.5">
            Email
          </label>
          <input
            type="email"
            id="checkout-email"
            {...register('email')}
            className="input h-12 w-full text-base"
            disabled={loading}
          />
          {errors.email && (
            <p className="text-error text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Address Input */}
        <div>
          <label htmlFor="checkout-address" className="block font-medium mb-1.5">
            Address
          </label>
          <input
            id="checkout-address"
            {...register('address')}
            className="input h-12 w-full text-base"
            disabled={loading}
          />
          {errors.address && (
            <p className="text-error text-sm mt-1">{errors.address.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* City Input */}
          <div>
            <label htmlFor="checkout-city" className="block font-medium mb-1.5">
              City
            </label>
            <input
              id="checkout-city"
            {...register('city')}
              className="input h-12 w-full text-base"
              disabled={loading}
            />
            {errors.city && (
              <p className="text-error text-sm mt-1">{errors.city.message}</p>
            )}
          </div>

          {/* Postal Code Input */}
          <div>
            <label htmlFor="checkout-postalCode" className="block font-medium mb-1.5">
              Postal Code
            </label>
            <input
              id="checkout-postalCode"
            {...register('postalCode')}
              className="input h-12 w-full text-base"
              disabled={loading}
            />
            {errors.postalCode && (
              <p className="text-error text-sm mt-1">
                {errors.postalCode.message}
              </p>
            )}
          </div>
        </div>

        {/* Country Input */}
        <div>
          <label htmlFor="checkout-country" className="block font-medium mb-1.5">
            Country
          </label>
          <input
            id="checkout-country"
            {...register('country')}
            className="input h-12 w-full text-base"
            disabled={loading}
          />
          {errors.country && (
            <p className="text-error text-sm mt-1">{errors.country.message}</p>
          )}
        </div>

        {/* Stripe Card Element */}
        <div>
          <label className="block font-medium mb-1.5">
            Card Details
          </label>
          <div className="border border-ink/20 px-3 py-3.5">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#14161a',
                    '::placeholder': {
                      color: '#5b616b',
                    },
                  },
                  invalid: {
                    color: '#c4231a',
                  },
                },
              }}
            />
          </div>
        </div>

        {/* Error Message */}
        {error && <p className="text-error text-sm">{error}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!stripe || loading}
          className="btn btn-primary btn-lg w-full"
        >
          {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
        </button>

        <p className="text-sm text-muted">
          Test using Stripe&apos;s demo card: 4242 4242 4242 4242
        </p>

        <p className="text-sm text-muted">
          By clicking &quot;Pay&quot;, you agree to our{' '}
          <Link href="/terms" className="underline underline-offset-4">
            Terms of Service
          </Link>
        </p>
      </div>
    </form>
  );
}