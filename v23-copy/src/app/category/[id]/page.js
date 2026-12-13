import { notFound } from 'next/navigation';
import { CategoryPage } from '../../../components/plans';
import { cats } from '../../../data/home';
import { getDestination } from '../../../data/destinations';
import { IMG } from '../../../lib/images';
import { pageMetadata } from '../../../lib/seo';
import { catPath } from '../../../lib/paths';

export const dynamicParams = false;

export function generateStaticParams() {
  return cats.filter((c) => c.slugs).map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const c = cats.find((x) => x.id === id);
  if (!c) return {};
  const names = (c.slugs || []).map((s) => getDestination(s)?.name.en).filter(Boolean);
  const description = names.length
    ? `${c.label.en} in Gujarat: ${names.join(', ')}. Each destination page shows its sources and the date the page was last checked.`
    : undefined;
  return pageMetadata({ title: `${c.label.en} – ${c.label.gu}`, description, path: catPath(id), image: IMG[c.img] || undefined });
}

export default async function Page({ params }) {
  const { id } = await params;
  const c = cats.find((x) => x.id === id);
  if (!c || !c.slugs) notFound();
  return <CategoryPage id={id} />;
}
