'use client';

import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Product } from '@/lib/types/product';

interface Props {
  product: Product;
  className?: string;
  label?: string;
}

export default function AddToCartButton({ product, className = '', label = 'Add to cart' }: Props) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(0);
  const soldOut = product.stock <= 0;

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(0), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  const handleClick = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
    setAdded((n) => n + 1);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={soldOut}
      aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to cart`}
      className={`btn btn-primary ${className}`}
    >
      <span aria-live="polite">{soldOut ? 'Sold out' : added ? 'Added' : label}</span>
    </button>
  );
}
