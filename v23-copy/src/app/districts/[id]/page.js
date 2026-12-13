import { DistrictPage } from '../../../components/districts';
import { districts } from '../../../data/districts';
import { destinations } from '../../../data/destinations';
import { IMG } from '../../../lib/images';
import { pageMetadata } from '../../../lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return districts.filter((d) => destinations.some((p) => p.district.en.split(' / ').includes(d.name.en))).map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const d = districts.find((x) => x.id === id);
  if (!d) return {};
  const here = destinations.filter((p) => p.district.en.split(' / ').includes(d.name.en));
  const names = here.map((p) => p.name.en);
  const first = here[0];
  return pageMetadata({
    title: `${d.name.en} district`,
    description: names.length ? `Destinations in ${d.name.en} district, Gujarat: ${names.join(', ')}. Open each page for sources and the date the page was last checked.` : undefined,
    path: '/districts/' + id,
    image: first ? first.image || IMG[first.slug] || undefined : undefined,
  });
}

export default async function Page({ params }) {
  const { id } = await params;
  return <DistrictPage id={id} />;
}
