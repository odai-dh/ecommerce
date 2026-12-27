'use client';

import ProductForm from '@/app/components/admin/ProductForm';
import { useRouter } from 'next/navigation';

export default function NewProductPage() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push('/auth/product'); // Redirect to the product list after creation
  };

  return (
    <div className="max-w-2xl">
      <h1 className="display text-5xl mb-8">Add product</h1>
      <ProductForm onSuccess={handleSuccess} />
    </div>
  );
}