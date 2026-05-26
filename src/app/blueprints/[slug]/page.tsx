import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlueprintDetail } from "@/components/BlueprintDetail";
import { RelatedBlueprints } from "@/components/RelatedBlueprints";
import { getAllBlueprints, getBlueprintBySlug, getRelatedBlueprints } from "@/lib/blueprints";

type BlueprintPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://against-the-storm-guide.example.com";

function getBlueprintDescription(blueprint: NonNullable<ReturnType<typeof getBlueprintBySlug>>) {
  return `${blueprint.name} blueprint guide for Against the Storm: Tier ${blueprint.tier}, production outputs, recommended species, and quick settlement-use notes.`;
}

export function generateStaticParams() {
  return getAllBlueprints().map((blueprint) => ({
    slug: blueprint.slug,
  }));
}

export async function generateMetadata({ params }: BlueprintPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blueprint = getBlueprintBySlug(slug);

  if (!blueprint) {
    return {
      title: "Blueprint not found",
    };
  }

  return {
    title: `${blueprint.name} Blueprint Guide`,
    description: getBlueprintDescription(blueprint),
    alternates: {
      canonical: `/blueprints/${blueprint.slug}`,
    },
    openGraph: {
      title: `${blueprint.name} Blueprint Guide`,
      description: getBlueprintDescription(blueprint),
      type: "article",
      url: `/blueprints/${blueprint.slug}`,
    },
  };
}

export default async function BlueprintPage({ params }: BlueprintPageProps) {
  const { slug } = await params;
  const blueprint = getBlueprintBySlug(slug);

  if (!blueprint) {
    notFound();
  }

  const relatedBlueprints = getRelatedBlueprints(blueprint.slug);
  const blueprintUrl = `${siteUrl}/blueprints/${blueprint.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blueprints",
            item: `${siteUrl}/blueprints`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: blueprint.name,
            item: blueprintUrl,
          },
        ],
      },
      {
        "@type": "TechArticle",
        headline: `${blueprint.name} Blueprint Guide`,
        name: blueprint.name,
        description: getBlueprintDescription(blueprint),
        url: blueprintUrl,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": blueprintUrl,
        },
        about: {
          "@type": "Thing",
          name: "Against the Storm blueprint",
        },
        articleSection: "Blueprints",
        keywords: [blueprint.name, `Tier ${blueprint.tier}`, ...blueprint.producedResources, ...blueprint.species].join(", "),
        isPartOf: {
          "@type": "WebSite",
          name: "Against the Storm Guide",
          url: siteUrl,
        },
      },
      {
        "@type": "ItemList",
        name: "Related Against the Storm blueprints",
        itemListElement: relatedBlueprints.map((relatedBlueprint, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: relatedBlueprint.name,
          url: `${siteUrl}/blueprints/${relatedBlueprint.slug}`,
        })),
      },
    ],
  };

  return (
    <div className="space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-stone-600">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="font-medium text-amber-800 hover:text-amber-950">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/blueprints" className="font-medium text-amber-800 hover:text-amber-950">
              Blueprints
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-stone-700">
            {blueprint.name}
          </li>
        </ol>
      </nav>
      <BlueprintDetail blueprint={blueprint} />
      <RelatedBlueprints blueprints={relatedBlueprints} />
    </div>
  );
}
