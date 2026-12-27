'use client';

import { useState, useEffect, FormEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bars3Icon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import CartModal from '../cart/CartModal';
import { useCart } from '@/context/CartContext';
import { getUserFromToken } from '../../../hooks/useAuth';
import { DEPARTMENTS, categoryHref } from '@/lib/categories';

const menuLink = 'block px-4 py-3 hover:bg-label';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { itemCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);

  // Runs on every page change, so logging in or out shows up straight away
  useEffect(() => {
    setUser(getUserFromToken());
    setAccountOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!accountOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setAccountOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [accountOpen]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    window.location.href = '/';
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const term = String(new FormData(e.currentTarget).get('search') ?? '').trim();
    setMenuOpen(false);
    router.push(term ? `/products?search=${encodeURIComponent(term)}` : '/products');
  };

  const searchForm = (className: string) => (
    <form onSubmit={handleSearch} role="search" className={`relative ${className}`}>
      <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted" />
      <input
        type="search"
        name="search"
        aria-label="Search products"
        placeholder="Search products"
        className="h-11 w-full border border-transparent bg-tile pl-10 pr-3 placeholder:text-muted focus:border-ink focus:bg-white focus:outline-none"
      />
    </form>
  );

  const shopLinks = [
    { href: '/products', label: 'All products' },
    ...DEPARTMENTS.map((name) => ({ href: categoryHref(name), label: name })),
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-white">
      <div className="wrap flex h-18 items-center gap-3 lg:gap-8">
        <Link href="/" className="display text-4xl">
          Sellby
        </Link>

        <nav aria-label="Departments" className="hidden items-center gap-6 lg:flex">
          {shopLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="sentence whitespace-nowrap font-medium decoration-2 underline-offset-8 hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>

        {searchForm('ml-auto hidden w-full max-w-xs lg:block')}

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <div
            className="relative"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setAccountOpen(false);
            }}
          >
            {user ? (
              <>
                <button
                  type="button"
                  aria-expanded={accountOpen}
                  onClick={() => setAccountOpen(!accountOpen)}
                  className="h-11 px-3 font-medium hover:bg-tile"
                >
                  Account
                </button>
                {accountOpen && (
                  <div className="absolute right-0 top-full w-60 border border-ink bg-white">
                    <p className="truncate border-b border-base-300 px-4 py-3 text-sm text-muted">
                      {user.email}
                    </p>
                    <Link href="/auth/profile" className={menuLink}>
                      Profile
                    </Link>
                    <Link href="/auth/orders" className={menuLink}>
                      Orders
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className={`${menuLink} w-full border-t border-base-300 text-left`}
                    >
                      Log out
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link
                href="/auth/login"
                className="flex h-11 items-center whitespace-nowrap px-3 font-medium hover:bg-tile"
              >
                Log in
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
            className="flex h-11 items-center gap-2 bg-ink px-4 font-medium text-white"
          >
            Cart
            <span
              className={`min-w-6 px-1.5 text-center text-sm font-bold tabular-nums leading-6 ${
                itemCount > 0 ? 'bg-label text-ink' : 'bg-white/15'
              }`}
            >
              {itemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="-mr-2 flex size-11 items-center justify-center lg:hidden"
          >
            {menuOpen ? <XMarkIcon className="size-7" /> : <Bars3Icon className="size-7" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="wrap border-t border-base-300 pb-5 pt-4 lg:hidden">
          {searchForm('mb-3')}
          <nav aria-label="Departments">
            {shopLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-base-300 py-3 text-lg font-medium"
              >
                <span className="sentence">{label}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}

      {isCartOpen && <CartModal onClose={() => setIsCartOpen(false)} />}
    </header>
  );
}
