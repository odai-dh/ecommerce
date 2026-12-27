'use client';

import { useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/users/login`, formData);
      localStorage.setItem('token', response.data.token); // Store JWT token
      router.push('/auth/profile'); // Redirect to home page
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid email or password');
    }
  };

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-md">
        <div>
          <h1 className="display text-5xl mb-8" id='login-heading'>
            Log in
          </h1>
          {error && (<p className="text-error mb-4" aria-live="polite">
            {error}
          </p>
          )}
          <form onSubmit={handleSubmit} role="form" aria-labelledby="login-heading">
            <div className="form-control mb-4">
              <label className="label" htmlFor="email">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="input input-bordered w-full"
                aria-required="true"
              />
            </div>
            <div className="form-control mb-4">
              <label className="label" htmlFor="password">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="input input-bordered w-full"
                aria-required="true"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-lg mt-2 w-full">
              Log in
            </button>
            <p className="mt-5">
              New here?{' '}
              <Link href="/auth/register" className="underline underline-offset-4">
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}