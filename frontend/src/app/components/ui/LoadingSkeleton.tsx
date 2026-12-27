export default function LoadingSkeleton() {
  return (
    <div role="status" className="grid animate-pulse grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr] lg:gap-14">
      <span className="sr-only">Loading</span>
      <div className="aspect-square border-b-4 border-base-300 bg-tile lg:aspect-auto lg:h-[min(760px,78vh)]" />
      <div className="space-y-6 lg:py-4">
        <div className="h-14 w-3/4 bg-tile" />
        <div className="h-5 w-full bg-tile" />
        <div className="h-20 w-48 bg-base-300" />
      </div>
    </div>
  );
}
