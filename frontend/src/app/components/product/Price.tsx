// A shelf price: big dollars, small raised cents.
export default function Price({ value, className = '' }: { value: number; className?: string }) {
  const [dollars, cents] = value.toFixed(2).split('.');
  return (
    <span className={`display inline-flex items-start tabular-nums ${className}`}>
      <span className="sr-only">${value.toFixed(2)}</span>
      <span aria-hidden="true">${dollars}</span>
      <span aria-hidden="true" className="ml-[0.08em] mt-[0.08em] text-[0.5em] leading-none">
        {cents}
      </span>
    </span>
  );
}
