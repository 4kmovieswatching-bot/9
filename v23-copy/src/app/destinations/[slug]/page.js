import { notFound } from 'next/navigation';
import { IMG } from '../../../lib/images';
import DestinationPage from '../../../components/destination';
import { destinations, getDestination } from '../../../data/destinations';
import { destDescriptions } from '../../../data/seo-descriptions';
import { pageUrls } from '../../../lib/seo';
import { destPath } from '../../../lib/paths';

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return {};
  const image = d.image || IMG[slug];
  return {
    title: `${d.name.en} – ${d.name.gu}`,
    description: destDescriptions[slug] || d.summary.en,
    ...(pageUrls(destPath(slug)).alternates ? { alternates: pageUrls(destPath(slug)).alternates } : {}),
    openGraph: {
      ...(pageUrls(destPath(slug)).url ? { url: destPath(slug) } : {}),
      title: `${d.name.en} | Gujarat Travel Assistant`,
      description: destDescriptions[slug] || d.summary.en,
      type: 'article',
      images: image ? [{ url: image, alt: `${d.name.en}, Gujarat` }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${d.name.en} | Gujarat Travel Assistant`,
      description: destDescriptions[slug] || d.summary.en,
      images: image ? [image] : undefined,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!getDestination(slug)) notFound();
  return <DestinationPage slug={slug} />;
}
