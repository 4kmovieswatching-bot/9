import Page, { generateMetadata as baseGenerateMetadata, generateStaticParams } from '../../../trip-plans/[slug]/page';
import { guGenerateMetadata } from '../../../../lib/gu';
import { planDescriptionsGu } from '../../../../data/seo-descriptions-gu';

export const dynamicParams = false;
export { generateStaticParams };
export const generateMetadata = guGenerateMetadata(baseGenerateMetadata, (p) => planDescriptionsGu[p.slug]);
export default Page;
