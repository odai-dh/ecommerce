import Image from 'next/image';
import Link from 'next/link';
import { categoryHref } from '@/lib/categories';
import { Product } from '@/lib/types/product';
import AddToCartButton from './AddToCartButton';
import Price from './Price';

export default function ProductDetails({ product }: { product: Product }) {
  const inStock = product.stock > 0;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr] lg:gap-14">
      <div className="relative aspect-square border-b-4 border-ink bg-tile lg:aspect-auto lg:h-[min(760px,78vh)]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="product-photo p-[8%]"
        />
      </div>

      <div className="flex flex-col items-start lg:py-4">
        <Link
          href={categoryHref(product.category)}
          className="sentence font-medium underline underline-offset-4"
        >
          {product.category}
        </Link>
        <h1 className="display mt-4 text-5xl sm:text-6xl">{product.name}</h1>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed">{product.description}</p>
        <Price value={product.price} className="mt-8 bg-label px-4 pb-2 pt-3 text-7xl" />
        <AddToCartButton product={product} className="btn-lg mt-8 w-full sm:w-72" />
        <p className="mt-3 text-muted">
          {inStock ? `${product.stock} in stock` : 'Sold out for now'}
        </p>
      </div>
    </div>
  );
}
