import Page, { generateMetadata as baseGenerateMetadata, generateStaticParams } from '../../../category/[id]/page';
import { guGenerateMetadata } from '../../../../lib/gu';
import { cats } from '../../../../data/home';
import { getDestination } from '../../../../data/destinations';

export const dynamicParams = false;
export { generateStaticParams };
export const generateMetadata = guGenerateMetadata(baseGenerateMetadata, (p) => {
  const c = cats.find((x) => x.id === p.id);
  const names = c ? (c.slugs || []).map((s) => getDestination(s)?.name.gu).filter(Boolean) : [];
  return names.length ? `ગુજરાતમાં ${c.label.gu}: ${names.join(', ')}. દરેક સ્થળ પેજ પર સ્ત્રોત અને પેજ છેલ્લે ક્યારે તપાસ્યું તે તારીખ છે.` : undefined;
});
export default Page;
