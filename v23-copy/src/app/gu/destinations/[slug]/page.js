import Page, { generateMetadata as baseGenerateMetadata, generateStaticParams } from '../../../destinations/[slug]/page';
import { guGenerateMetadata } from '../../../../lib/gu';
import { destDescriptionsGu } from '../../../../data/seo-descriptions-gu';

export const dynamicParams = false;
export { generateStaticParams };
export const generateMetadata = guGenerateMetadata(baseGenerateMetadata, (p) => destDescriptionsGu[p.slug]);
export default Page;
