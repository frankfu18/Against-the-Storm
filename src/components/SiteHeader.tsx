import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-bold text-stone-950">
          Against the Storm Guide
        </Link>
        <nav aria-label="Main navigation" className="flex gap-4 text-sm font-medium text-stone-700">
          <Link href="/" className="hover:text-amber-800">
            Home
          </Link>
          <Link href="/blueprints" className="hover:text-amber-800">
            Blueprints
          </Link>
        </nav>
      </div>
    </header>
  );
}
