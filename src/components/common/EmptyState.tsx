interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onActionClick?: () => void;
}

/**
 * EmptyState Component
 *
 * Displays a minimal, friendly message when search queries return empty.
 */
export default function EmptyState({
  title = "No results found",
  description = "We couldn't find what you were looking for. Try adjusting your search term.",
  actionText,
  onActionClick,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="rounded-full bg-gray-100 p-4 mb-4">
        {/* Minimal magnifying glass icon */}
        <svg
          className="h-8 w-8 text-text-muted"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-text-main">{title}</h3>
      <p className="mt-1 text-sm text-text-muted max-w-sm">{description}</p>
      {actionText && onActionClick && (
        <button
          onClick={onActionClick}
          className="mt-4 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover"
        >
          {actionText}
        </button>
      )}
    </div>
  );
}
