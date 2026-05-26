import type { Metadata } from "next";
import Link from "next/link";
import { BlueprintCard } from "@/components/BlueprintCard";
import { getAllBlueprints } from "@/lib/blueprints";

export const metadata: Metadata = {
  title: "Against the Storm Guide Database",
  description: "Browse a fast, lightweight wiki-style database of Against the Storm blueprint recommendations.",
};

export default function Home() {
  const blueprints = getAllBlueprints();
  const speciesCount = new Set(blueprints.flatMap((blueprint) => blueprint.species)).size;
  const resourceCount = new Set(blueprints.flatMap((blueprint) => blueprint.producedResources)).size;

  return (
    <div className="space-y-10">
      <section className="border-b border-stone-200 pb-8">
        <p className="text-sm font-bold uppercase text-amber-800">Lightweight game wiki</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold text-stone-950 sm:text-5xl">
          Against the Storm Guide Database
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-stone-700">
          A compact reference for blueprint picks, production outputs, and species fit. Start with three practical
          settlement staples and expand the data as your guide grows.
        </p>
      </section>

      <section aria-label="Guide stats" className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-stone-200 bg-white p-4">
          <p className="text-2xl font-bold text-stone-950">{blueprints.length}</p>
          <p className="text-sm text-stone-600">Blueprints</p>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-4">
          <p className="text-2xl font-bold text-stone-950">{resourceCount}</p>
          <p className="text-sm text-stone-600">Produced resources</p>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-4">
          <p className="text-2xl font-bold text-stone-950">{speciesCount}</p>
          <p className="text-sm text-stone-600">Recommended species</p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-stone-950">Featured blueprints</h2>
            <p className="mt-1 text-sm text-stone-600">Browse quick recommendations for early guide entries.</p>
          </div>
          <Link
            href="/blueprints"
            className="inline-flex w-fit rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-900 hover:border-amber-400 hover:text-amber-900"
          >
            View all blueprints
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {blueprints.map((blueprint) => (
            <BlueprintCard key={blueprint.slug} blueprint={blueprint} />
          ))}
        </div>
      </section>
    </div>
  );
}
