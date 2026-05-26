import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl rounded-lg border border-stone-200 bg-white p-8">
      <h1 className="text-3xl font-bold text-stone-950">Page not found</h1>
      <p className="mt-3 text-stone-700">That guide page does not exist in the local database.</p>
      <Link
        href="/blueprints"
        className="mt-6 inline-flex rounded-md border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-900 hover:border-amber-400 hover:text-amber-900"
      >
        Browse blueprints
      </Link>
    </div>
  );
}
