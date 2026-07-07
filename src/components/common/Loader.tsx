/**
 * Loader Component
 *
 * A clean CSS-based loading spinner. Employs Tailwind classes to animate
 * a circle border. Configurable height/size parameters.
 */
export default function Loader({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <div className="flex items-center justify-center p-8">
      <div
        className={`animate-spin rounded-full border-4 border-gray-200 border-t-brand ${className}`}
        role="status"
        aria-label="Loading"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
