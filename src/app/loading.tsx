import Loader from "@/components/common/Loader";

/**
 * Global Loading Page
 *
 * Automatically rendered by Next.js App Router during data-fetching page transitions.
 */
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center">
      <Loader />
      <p className="mt-2 text-sm text-text-muted">Loading movies...</p>
    </div>
  );
}
