import Link from 'next/link';


export const metadata = {
    title: 'Order placed - Sellby Store',
  };
  
  export default function SuccessPage() {
    return (
      <div className="wrap min-h-[60vh] py-10 sm:py-14">
        <h1 className="display text-5xl sm:text-6xl mb-8">Order placed</h1>
        <p className="text-lg mb-8">Thanks. Your test payment went through.</p>
        <Link
          href="/products"
          className="btn btn-primary"
        >
          Keep shopping
        </Link>
      </div>
    );
  }