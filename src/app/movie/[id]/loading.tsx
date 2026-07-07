import Loader from "@/components/common/Loader";

/**
 * Route-specific Loading Page for /movie/[id]
 */
export default function Loading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex min-h-[50vh] flex-col items-center justify-center">
        <Loader />
        <p className="mt-2 text-sm text-text-muted">Loading movie details...</p>
      </div>
    </div>
  );
}
