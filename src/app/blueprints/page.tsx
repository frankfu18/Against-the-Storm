import type { Metadata } from "next";
import { BlueprintCard } from "@/components/BlueprintCard";
import { getAllBlueprints } from "@/lib/blueprints";

export const metadata: Metadata = {
  title: "Blueprints",
  description: "Browse Against the Storm blueprint tiers, outputs, and recommended species.",
};

export default function BlueprintsPage() {
  const blueprints = getAllBlueprints();

  return (
    <div className="space-y-6">
      <header className="border-b border-stone-200 pb-6">
        <h1 className="text-3xl font-bold text-stone-950 sm:text-4xl">Blueprints</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-stone-700">
          Compare settlement blueprints by tier, resource output, and species synergy.
        </p>
      </header>

      <div className="grid gap-5 lg:grid-cols-2">
        {blueprints.map((blueprint) => (
          <BlueprintCard key={blueprint.slug} blueprint={blueprint} />
        ))}
      </div>
    </div>
  );
}
