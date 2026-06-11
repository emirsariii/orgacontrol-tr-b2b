import { useEffect } from 'react';

/**
 * Her sayfa için dinamik <title> ve <meta description> günceller.
 * Kullanım: useSEO({ title: '...', description: '...' });
 */
const useSEO = ({ title, description, canonical }) => {
  useEffect(() => {
    // Title
    document.title = title
      ? `${title} | OrgaControl Türkiye`
      : 'İnteraktif Çocuk Oyun Sistemleri | OrgaControl Türkiye';

    // Description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) metaDesc.setAttribute('content', description);

    // OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && title) ogTitle.setAttribute('content', `${title} | OrgaControl Türkiye`);

    // OG description
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) ogDesc.setAttribute('content', description);

    // Canonical
    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag && canonical) {
      canonicalTag.setAttribute('href', `https://www.orgacontrol.com.tr${canonical}`);
    }

    return () => {
      document.title = 'İnteraktif Çocuk Oyun Sistemleri | OrgaControl Türkiye';
    };
  }, [title, description, canonical]);
};

export default useSEO;
