'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode, useEffect, useState } from 'react';
import { getUserFromToken } from '@/hooks/useAuth';

const TABS = [
  { href: '/auth/profile', label: 'Profile' },
  { href: '/auth/orders', label: 'Orders' },
  { href: '/auth/product', label: 'Manage products', adminOnly: true },
];

export default function AccountLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(getUserFromToken()?.role === 'admin');
  }, [pathname]);

  const signingIn = pathname === '/auth/login' || pathname === '/auth/register';

  return (
    <div className="wrap min-h-[70vh] py-10 sm:py-14">
      {!signingIn && (
        <nav aria-label="Account" className="mb-10 flex flex-wrap gap-2">
          {TABS.filter((tab) => !tab.adminOnly || isAdmin).map(({ href, label }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`flex h-11 items-center border border-ink px-4 font-medium ${
                  active ? 'bg-ink text-white' : 'hover:bg-label'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      )}
      {children}
    </div>
  );
}
