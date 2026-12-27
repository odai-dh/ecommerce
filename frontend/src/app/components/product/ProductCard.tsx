import { Product } from '@/lib/types/product';
import Link from 'next/link';
import Image from 'next/image';
import AddToCartButton from './AddToCartButton';
import Price from './Price';

export default function ProductCard({ product }: { product: Product }) {
  const soldOut = product.stock <= 0;
  const lowStock = !soldOut && product.stock < 10;

  return (
    <article className="group relative flex h-full flex-col">
      {/* The dark line under each tile joins up across the row, like a shelf edge. */}
      <div className="relative aspect-square border-b-4 border-ink bg-tile">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className={`product-photo p-[9%] transition-transform duration-300 group-hover:-translate-y-1 ${
            soldOut ? 'opacity-40' : ''
          }`}
        />
      </div>

      <div className="flex flex-1 flex-col pr-3 sm:pr-5">
        <Price
          value={product.price}
          className={`self-start px-2.5 pb-1.5 pt-2 text-3xl sm:text-4xl ${
            soldOut ? 'bg-base-300 text-muted' : 'bg-label'
          }`}
        />
        <h3 className="mt-3 font-semibold leading-snug">
          <Link
            href={`/products/${product.id}`}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 hidden text-sm leading-snug text-muted sm:block">{product.description}</p>
        {lowStock && <p className="mt-1 text-sm font-semibold">{product.stock} left</p>}
        <div className="mt-auto pt-4">
          <AddToCartButton product={product} className="relative z-10 h-11 px-4 text-sm" />
        </div>
      </div>
    </article>
  );
}
