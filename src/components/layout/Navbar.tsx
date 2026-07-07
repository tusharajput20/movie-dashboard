import Link from "next/link";

/**
 * Navbar Component
 *
 * A minimal, clean header navigation bar containing the logo/title
 * that redirects back to the main Movie Explorer home page.
 * Styled with a clean white background, borders, and brand blue text.
 */
export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-brand transition-colors hover:text-brand-hover"
            >
              Movie Explorer
            </Link>
          </div>
          <nav className="flex space-x-4">
            <Link
              href="/"
              className="text-sm font-medium text-text-muted hover:text-brand"
            >
              Home
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
