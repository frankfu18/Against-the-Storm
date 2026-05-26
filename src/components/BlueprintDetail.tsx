import type { Blueprint } from "@/lib/blueprints";
import { ResourceList } from "@/components/ResourceList";
import { SpeciesList } from "@/components/SpeciesList";

type BlueprintDetailProps = {
  blueprint: Blueprint;
};

export function BlueprintDetail({ blueprint }: BlueprintDetailProps) {
  return (
    <article className="space-y-8">
      <header className="border-b border-stone-200 pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold text-stone-950 sm:text-4xl">{blueprint.name}</h1>
          <span className="rounded-md border border-amber-300 bg-amber-100 px-3 py-1 text-sm font-bold text-amber-950">
            Tier {blueprint.tier}
          </span>
        </div>
        <p className="mt-4 max-w-3xl text-base leading-7 text-stone-700">{blueprint.description}</p>
      </header>

      <section aria-labelledby="produced-resources" className="rounded-lg border border-stone-200 bg-stone-50 p-5">
        <h2 id="produced-resources" className="text-lg font-semibold text-stone-950">
          Produced resources
        </h2>
        <div className="mt-4">
          <ResourceList resources={blueprint.producedResources} />
        </div>
      </section>

      <section aria-labelledby="recommended-species" className="rounded-lg border border-stone-200 bg-stone-50 p-5">
        <h2 id="recommended-species" className="text-lg font-semibold text-stone-950">
          Recommended species
        </h2>
        <div className="mt-4">
          <SpeciesList species={blueprint.species} />
        </div>
      </section>

      <section aria-labelledby="blueprint-tips" className="rounded-lg border border-stone-200 bg-stone-50 p-5">
        <h2 id="blueprint-tips" className="text-lg font-semibold text-stone-950">
          Tips
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-stone-700">
          {blueprint.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
