import Link from "next/link";
import type { Blueprint } from "@/lib/blueprints";
import { ResourceList } from "@/components/ResourceList";
import { SpeciesList } from "@/components/SpeciesList";

type BlueprintCardProps = {
  blueprint: Blueprint;
};

export function BlueprintCard({ blueprint }: BlueprintCardProps) {
  return (
    <article className="rounded-lg border border-stone-200 bg-stone-50 p-5 shadow-sm transition hover:border-amber-300 hover:bg-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-stone-950">
            <Link href={`/blueprints/${blueprint.slug}`}>{blueprint.name}</Link>
          </h2>
          <p className="mt-1 text-sm text-stone-600">Tier {blueprint.tier} blueprint</p>
        </div>
        <span className="rounded-md border border-amber-300 bg-amber-100 px-2 py-1 text-sm font-bold text-amber-950">
          {blueprint.tier}
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-stone-700">{blueprint.description}</p>

      <div className="mt-5 space-y-4">
        <section aria-labelledby={`${blueprint.slug}-resources`}>
          <h3 id={`${blueprint.slug}-resources`} className="mb-2 text-xs font-bold uppercase text-stone-500">
            Produced resources
          </h3>
          <ResourceList resources={blueprint.producedResources} />
        </section>

        <section aria-labelledby={`${blueprint.slug}-species`}>
          <h3 id={`${blueprint.slug}-species`} className="mb-2 text-xs font-bold uppercase text-stone-500">
            Recommended species
          </h3>
          <SpeciesList species={blueprint.species} />
        </section>
      </div>
    </article>
  );
}
