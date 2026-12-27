'use client';

import { useEffect, useState } from 'react';
import { getProductById } from '@/lib/services/api';
import ProductForm from '@/app/components/admin/ProductForm';
import { useRouter, useParams } from 'next/navigation';

export default function EditProductPage() {
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const params = useParams(); 

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(params.id as string); 
        setProduct(data);
      } catch (error: any) {
        alert(error.message || 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id]);


  const handleSuccess = () => {
    router.push('/auth/product'); // Redirect to the product list after update
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h1 className="display text-5xl mb-8">Edit product</h1>
      {product && <ProductForm product={product} onSuccess={handleSuccess} />}
    </div>
  );
}