import Link from 'next/link';
import { DEPARTMENTS, categoryHref } from '@/lib/categories';

const linkClass = 'underline-offset-4 hover:underline';

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="display text-5xl">Sellby</p>
          <p className="mt-4 max-w-[36ch] text-white/75">
            A demo shop. Checkout uses a Stripe test card, so nothing is charged and nothing ships.
          </p>
        </div>
        <nav aria-label="Shop">
          <h2 className="mb-3 font-bold">Shop</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/products" className={linkClass}>
                All products
              </Link>
            </li>
            {DEPARTMENTS.map((name) => (
              <li key={name}>
                <Link href={categoryHref(name)} className={`sentence ${linkClass}`}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Account">
          <h2 className="mb-3 font-bold">Account</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/auth/profile" className={linkClass}>
                Profile
              </Link>
            </li>
            <li>
              <Link href="/auth/orders" className={linkClass}>
                Orders
              </Link>
            </li>
            <li>
              <Link href="/cart" className={linkClass}>
                Cart
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="mb-3 font-bold">Legal</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/terms" className={linkClass}>
                Terms of service
              </Link>
            </li>
            <li>
              <Link href="/terms/privacy" className={linkClass}>
                Privacy policy
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="wrap pb-10 text-sm text-white/75">
        © {new Date().getFullYear()} Sellby. Built by{' '}
        <a href="https://www.linkedin.com/in/odai-dahi/" className="underline underline-offset-4">
          Odai Dahi
        </a>
        .
      </div>
    </footer>
  );
}
