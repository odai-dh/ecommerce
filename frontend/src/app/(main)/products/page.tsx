'use client';

import { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import ProductGrid from '../../components/product/ProductGrid';
import ProductGridSkeleton from '../../components/product/ProductGridSkeleton';
import { DEPARTMENTS } from '@/lib/categories';
import { Product } from '@/lib/types/product';

const SORTS = {
  newest: { label: 'Newest first', sortBy: 'createdAt', order: 'desc' },
  'price-low': { label: 'Price, low to high', sortBy: 'price', order: 'asc' },
  'price-high': { label: 'Price, high to low', sortBy: 'price', order: 'desc' },
  name: { label: 'Name, A to Z', sortBy: 'name', order: 'asc' },
};
type SortKey = keyof typeof SORTS;

function Products() {
  const router = useRouter();
  const params = useSearchParams();

  // The URL holds the filters, so header links, refresh and the back button all work.
  const category = params.get('category') || 'all';
  const search = params.get('search') || '';
  const sortParam = params.get('sort') || '';
  const sort = (Object.hasOwn(SORTS, sortParam) ? sortParam : 'newest') as SortKey;
  const page = Math.max(1, Number(params.get('page')) || 1);

  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });
  const [categories, setCategories] = useState(DEPARTMENTS);

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params.toString());
    next.delete('page');
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const query = next.toString();
    router.push(query ? `/products?${query}` : '/products', { scroll: 'page' in changes });
  };

  // Offer only the departments that have something in them
  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/products?limit=100`)
      .then(({ data }) => {
        const all: Product[] = data.products ?? data;
        if (all.length) setCategories([...new Set(all.map((p) => p.category))]);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let current = true;
    setStatus('loading');
    const query = new URLSearchParams({
      search,
      category,
      sortBy: SORTS[sort].sortBy,
      order: SORTS[sort].order,
      page: String(page),
      limit: '12',
    });

    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/products?${query}`)
      .then(({ data }) => {
        if (!current) return;
        const list: Product[] = data.products ?? data;
        setProducts(list);
        setPagination(data.pagination ?? { total: list.length, pages: 1 });
        setStatus('ready');
      })
      .catch((error) => {
        if (!current) return;
        console.error('Error fetching products:', error);
        setStatus('error');
      });

    return () => {
      current = false;
    };
  }, [search, category, sort, page]);

  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="display text-5xl sm:text-7xl">
        {search ? (
          <>Results for “{search}”</>
        ) : (
          <span className="sentence">{category === 'all' ? 'All products' : category}</span>
        )}
      </h1>

      <div className="mb-8 mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div role="group" aria-label="Department" className="flex flex-wrap gap-2">
          {['all', ...categories].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => update({ category: name === 'all' ? '' : name })}
              className={`h-11 border border-ink px-4 font-medium transition-colors ${
                category === name ? 'bg-ink text-white' : 'hover:bg-label'
              }`}
            >
              <span className="sentence">{name}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <p aria-live="polite" className="whitespace-nowrap text-muted">
            {status === 'ready' &&
              `${pagination.total} ${pagination.total === 1 ? 'product' : 'products'}`}
          </p>
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => update({ sort: e.target.value === 'newest' ? '' : e.target.value })}
            className="select h-11 w-auto border-ink text-base"
          >
            {Object.entries(SORTS).map(([key, { label }]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {status === 'loading' && <ProductGridSkeleton />}
      {status === 'error' && (
        <p className="py-10 text-lg">The products didn&apos;t load. Refresh the page to try again.</p>
      )}
      {status === 'ready' && products.length === 0 && (
        <div className="py-10">
          <p className="mb-5 text-lg">Nothing here matches that.</p>
          <button type="button" className="btn btn-primary" onClick={() => router.push('/products')}>
            Show all products
          </button>
        </div>
      )}
      {status === 'ready' && products.length > 0 && <ProductGrid products={products} />}

      {status === 'ready' && pagination.pages > 1 && (
        <nav aria-label="Pages" className="mt-14 flex flex-wrap gap-2">
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`Page ${n}`}
              aria-current={page === n ? 'page' : undefined}
              onClick={() => update({ page: n === 1 ? '' : String(n) })}
              className={`size-11 border border-ink font-medium tabular-nums ${
                page === n ? 'bg-ink text-white' : 'hover:bg-label'
              }`}
            >
              {n}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense>
      <Products />
    </Suspense>
  );
}
