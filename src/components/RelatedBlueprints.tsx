import Link from "next/link";
import type { Blueprint } from "@/lib/blueprints";

type RelatedBlueprintsProps = {
  blueprints: Blueprint[];
};

export function RelatedBlueprints({ blueprints }: RelatedBlueprintsProps) {
  if (blueprints.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="related-blueprints" className="rounded-lg border border-stone-200 bg-white p-5">
      <h2 id="related-blueprints" className="text-lg font-semibold text-stone-950">
        Related blueprints
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {blueprints.map((blueprint) => (
          <Link
            key={blueprint.slug}
            href={`/blueprints/${blueprint.slug}`}
            className="rounded-md border border-stone-200 bg-stone-50 p-4 hover:border-amber-300 hover:bg-white"
          >
            <span className="block font-semibold text-stone-950">{blueprint.name}</span>
            <span className="mt-1 block text-sm text-stone-600">Tier {blueprint.tier} blueprint</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
