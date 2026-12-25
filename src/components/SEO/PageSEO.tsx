import { Helmet } from 'react-helmet-async';
import { COMPANY_INFO } from '../../data/company';

interface PageSEOProps {
  title: string;
  description: string;
  path: string;
}

const SITE_URL = 'https://modiplast.in';

export function PageSEO({ title, description, path }: PageSEOProps) {
  const canonical = `${SITE_URL}${path}`;
  const fullTitle = `${title} | ${COMPANY_INFO.name}`;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_INFO.name,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo/modiplast-logo.png`,
    telephone: COMPANY_INFO.phoneDisplay,
    email: COMPANY_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'F/11 Phase-2 (Lane-4), Naroda GIDC Estate',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      postalCode: '382330',
      addressCountry: 'IN',
    },
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${SITE_URL}/assets/hero/home-hero-banner.png`} />
      <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
    </Helmet>
  );
}
