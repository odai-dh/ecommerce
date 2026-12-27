'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';
import FeaturedProduct, { FEATURED_IMAGE } from '../components/product/FeaturedProduct';
import ProductGrid from '../components/product/ProductGrid';
import ProductGridSkeleton from '../components/product/ProductGridSkeleton';
import { categoryHref } from '@/lib/categories';
import { Product } from '@/lib/types/product';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/products?limit=100&sortBy=createdAt&order=desc`
        );
        // Older versions of the API return a bare array
        setProducts(response.data.products ?? response.data);
        setStatus('ready');
      } catch (error) {
        console.error('Error fetching products:', error);
        setStatus('error');
      }
    };

    fetchProducts();
  }, []);

  const featured = products.find((p) => p.image === FEATURED_IMAGE);
  const newest = products.filter((p) => p !== featured).slice(0, 8);
  const departments = [...new Set(products.map((p) => p.category))].map((name) => {
    const items = products.filter((p) => p.category === name);
    return { name, count: items.length, image: items[items.length > 1 ? 1 : 0].image };
  });

  return (
    <>
      {status === 'loading' && <div className="min-h-[min(600px,72vh)] bg-[#fcc729]" />}
      {featured && <FeaturedProduct product={featured} />}

      <section className="wrap py-14 sm:py-20" aria-labelledby="new-heading">
        <div className="mb-7 flex items-baseline justify-between gap-4">
          <h2 id="new-heading" className="display text-4xl sm:text-5xl">
            New in
          </h2>
          <Link href="/products" className="font-semibold underline underline-offset-4">
            {products.length > 0 ? `See all ${products.length} products` : 'See all products'}
          </Link>
        </div>
        {status === 'loading' && <ProductGridSkeleton />}
        {status === 'ready' && <ProductGrid products={newest} />}
        {status === 'error' && (
          <p className="max-w-prose text-lg">
            The products didn&apos;t load. Refresh the page to try again.
          </p>
        )}
      </section>

      {departments.length > 1 && (
        <section className="wrap pb-20" aria-labelledby="departments-heading">
          <h2 id="departments-heading" className="display mb-7 text-4xl sm:text-5xl">
            Departments
          </h2>
          <ul className="border-t-4 border-ink">
            {departments.map(({ name, count, image }) => (
              <li key={name} className="border-b border-ink">
                <Link
                  href={categoryHref(name)}
                  className="group flex items-center gap-5 py-3 transition-colors hover:bg-label sm:gap-8"
                >
                  <span className="relative size-20 shrink-0 bg-tile sm:size-28">
                    <Image src={image} alt="" fill sizes="112px" className="product-photo p-2" />
                  </span>
                  <span className="display sentence text-3xl sm:text-5xl">{name}</span>
                  <span className="ml-auto pr-2 tabular-nums text-muted group-hover:text-ink sm:pr-5">
                    {count} {count === 1 ? 'product' : 'products'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
