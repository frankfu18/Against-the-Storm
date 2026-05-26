import blueprints from "@/data/blueprints.json";

export type Blueprint = {
  slug: string;
  name: string;
  tier: string;
  description: string;
  producedResources: string[];
  species: string[];
  tips: string[];
  relatedBlueprints: string[];
};

const allBlueprints = blueprints satisfies Blueprint[];

export function getAllBlueprints(): Blueprint[] {
  return [...allBlueprints].sort((a, b) => a.name.localeCompare(b.name));
}

export function getBlueprintBySlug(slug: string): Blueprint | undefined {
  return allBlueprints.find((blueprint) => blueprint.slug === slug);
}

export function getRelatedBlueprints(slug: string, limit = 3): Blueprint[] {
  const blueprint = getBlueprintBySlug(slug);

  if (!blueprint) {
    return [];
  }

  return blueprint.relatedBlueprints
    .map((relatedSlug) => getBlueprintBySlug(relatedSlug))
    .filter((relatedBlueprint): relatedBlueprint is Blueprint => Boolean(relatedBlueprint))
    .slice(0, limit);
}
