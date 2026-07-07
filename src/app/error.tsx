"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Global Error Boundary (Client Component)
 *
 * Automatically displays when page or component fetches throw unexpected exceptions.
 * Includes a "Try Again" trigger to invoke Next.js route reconciliation.
 */
export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error details to standard error streams for monitoring
    console.error("Application Error caught at boundary:", error);
  }, [error]);

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
      <div className="rounded-full bg-red-50 p-4 inline-block mb-4">
        <svg
          className="h-10 w-10 text-red-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>
      <h1 className="text-2xl font-extrabold text-text-main sm:text-3xl">
        Something went wrong!
      </h1>
      <p className="mt-2 text-sm text-text-muted">
        An error occurred while loading this page. This could be due to a lost internet
        connection or an API rate limit.
      </p>
      <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={() => reset()}
          className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-hover focus:outline-none"
        >
          Try Again
        </button>
        <a
          href="/"
          className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-text-main shadow-sm hover:bg-gray-50 focus:outline-none"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}
