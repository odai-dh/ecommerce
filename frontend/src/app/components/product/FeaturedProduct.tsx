import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types/product';
import AddToCartButton from './AddToCartButton';
import Price from './Price';

// The one product with a wide campaign photo. To feature another product,
// add its photo and change both lines.
export const FEATURED_IMAGE = '/images/headphones.jpg';
const FEATURED_PHOTO = '/images/headphones-feature.jpg';

export default function FeaturedProduct({ product }: { product: Product }) {
  return (
    <section className="relative overflow-hidden bg-[#fcc729]" aria-labelledby="featured-heading">
      <div className="relative aspect-[6/5] md:absolute md:inset-0 md:aspect-auto">
        <Image
          src={FEATURED_PHOTO}
          alt={product.name}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[88%_50%] md:object-[50%_58%]"
        />
      </div>
      <div className="wrap relative flex flex-col items-start justify-center py-8 md:min-h-[min(600px,72vh)] md:py-14">
        <h1 id="featured-heading" className="display max-w-[8ch] text-6xl sm:text-7xl lg:text-8xl">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </h1>
        <p className="mt-4 max-w-[34ch] text-lg leading-snug">{product.description}</p>
        <div className="mt-7 flex items-center gap-5">
          <Price value={product.price} className="text-5xl" />
          <AddToCartButton product={product} className="btn-lg px-7" />
        </div>
      </div>
    </section>
  );
}
