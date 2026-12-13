import { notFound } from 'next/navigation';
import { PlanPage } from '../../../components/plans';
import { getTripPlan, tripPlans } from '../../../data/trip-plans';
import { getDestination } from '../../../data/destinations';
import { IMG } from '../../../lib/images';
import { planDescriptions } from '../../../data/seo-descriptions';
import { pageUrls } from '../../../lib/seo';
import { planPath } from '../../../lib/paths';

export const dynamicParams = false;

export function generateStaticParams() {
  return tripPlans.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getTripPlan(slug);
  if (!p) return {};
  // Image of the first destination in the plan that has one; otherwise the site default image applies.
  const first = p.destinations.map((s) => getDestination(s)).find((d) => d && (d.image || IMG[d.slug]));
  const image = first ? first.image || IMG[first.slug] : undefined;
  const u = pageUrls(planPath(slug));
  return {
    title: `${p.title.en} – ${p.title.gu}`,
    description: (planDescriptions[slug] || p.summary.en),
    ...(u.alternates ? { alternates: u.alternates } : {}),
    openGraph: {
      ...(u.url ? { url: u.url } : {}),
      title: `${p.title.en} | Gujarat Travel Assistant`,
      description: (planDescriptions[slug] || p.summary.en),
      type: 'article',
      images: [{ url: image || '/images/hero.webp', alt: p.title.en }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${p.title.en} | Gujarat Travel Assistant`,
      description: (planDescriptions[slug] || p.summary.en),
      images: [image || '/images/hero.webp'],
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!getTripPlan(slug)) notFound();
  return <PlanPage slug={slug} />;
}
