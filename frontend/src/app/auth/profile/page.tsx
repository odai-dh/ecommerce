'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getUserFromToken } from '../../../hooks/useAuth' 

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; email: string; name?: string; role?: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = getUserFromToken();
    if (!userData) {
      setLoading(false);
      router.push('/auth/login'); // Redirect to login if not authenticated
    } else {
      setUser(userData);
      setLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token'); // Remove the token
    router.push('/auth/login'); // Redirect to login page
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!user) return null;
  return (
    <div className="max-w-2xl">
    <div>
      <div>
        <h1 className="display text-5xl mb-8">Profile</h1>
        <div className="mb-4">
          <p className="text-lg">
            <span className="font-bold">Name:</span> {user.name || 'N/A'}
          </p>
          <p className="text-lg">
            <span className="font-bold">Email:</span> {user.email}
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={handleLogout}
            className="btn btn-outline"
          >
            Log out
          </button>
          <button
            onClick={() => router.push('/auth/profile/edit')}
            className="btn btn-primary"
          >
            Edit profile
          </button>
          {user.role === 'admin' && (
            <button
              onClick={() => router.push('/auth/product')}
              className="btn btn-secondary"
            >
              Manage products
            </button>
          )}
        </div>
      </div>
    </div>
  </div>
  );
}