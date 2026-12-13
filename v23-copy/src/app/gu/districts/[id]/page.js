import Page, { generateMetadata as baseGenerateMetadata, generateStaticParams } from '../../../districts/[id]/page';
import { guGenerateMetadata } from '../../../../lib/gu';
import { districts } from '../../../../data/districts';
import { destinations } from '../../../../data/destinations';

export const dynamicParams = false;
export { generateStaticParams };
export const generateMetadata = guGenerateMetadata(baseGenerateMetadata, (p) => {
  const d = districts.find((x) => x.id === p.id);
  if (!d) return undefined;
  const names = destinations.filter((x) => x.district.en.split(' / ').includes(d.name.en)).map((x) => x.name.gu);
  return names.length ? `ગુજરાતના ${d.name.gu} જિલ્લાનાં સ્થળો: ${names.join(', ')}. દરેક પેજ પર સ્ત્રોત અને પેજ છેલ્લે ક્યારે તપાસ્યું તે તારીખ છે.` : undefined;
});
export default Page;
