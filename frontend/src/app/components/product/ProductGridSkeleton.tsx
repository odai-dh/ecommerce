export default function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div role="status" className="grid grid-cols-2 gap-y-14 md:grid-cols-3 lg:grid-cols-4">
      <span className="sr-only">Loading products</span>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-square border-b-4 border-base-300 bg-tile" />
          <div className="h-12 w-24 bg-base-300" />
          <div className="mt-3 h-4 w-2/3 bg-tile" />
        </div>
      ))}
    </div>
  );
}
