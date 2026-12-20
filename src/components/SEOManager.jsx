
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://www.themindclick.com';

const pageSEO = {
  '/': {
    title: 'MindClick | Software Solutions & Digital Marketing',
    description:
      'MindClick helps businesses grow with custom software solutions, website development, digital marketing, SEO and AI-powered business automation.',
  },

  '/about': {
    title: 'About MindClick | Technology & Digital Growth',
    description:
      'Discover MindClick, a technology and digital growth company combining behavioral psychology, full-stack software engineering and business automation.',
  },

  '/contact': {
    title: 'Contact MindClick | Start Your Business Project',
    description:
      'Contact MindClick for software development, website solutions, digital marketing, SEO and business automation services.',
  },

  '/solution': {
    title: 'Business Solutions | Software & Digital Marketing | MindClick',
    description:
      'Explore MindClick business solutions including digital marketing, custom websites, full-stack software development and AI-powered automation.',
  },

  '/education': {
    title: 'MindClick Academy | Technology & Digital Marketing Guides',
    description:
      'Explore educational guides from MindClick covering software engineering, digital marketing, customer psychology, SEO and technology.',
  },
};

const articleSEO = {
  'mern-stack-sub-second-ux': {
    title: 'Engineering Sub-Second UX with the MERN Stack | MindClick',
    description:
      'Explore MERN stack performance optimization, React data fetching, MongoDB indexing and techniques for building faster web applications.',
  },

  'algorithmic-tiktok-pipeline-local': {
    title: 'TikTok Marketing for Local Markets | MindClick',
    description:
      'Learn how organic TikTok content, audience retention and content distribution can support marketing growth in local markets.',
  },

  'cognitive-reflexes-user-conversion': {
    title: 'Cognitive Reflexes in User Action Patterns | MindClick',
    description:
      'Discover how user experience design, customer psychology and interface layouts influence digital user actions and conversions.',
  },
};

const SEOManager = () => {
  const location = useLocation();

  useEffect(() => {
    const pathname =
      location.pathname === '/'
        ? '/'
        : location.pathname.replace(/\/+$/, '');

    let seo = pageSEO[pathname];
    let pageType = 'website';
    let robots = 'index, follow';

    if (!seo && pathname.startsWith('/education/')) {
      const slug = pathname.split('/').filter(Boolean).pop();
      seo = articleSEO[slug];
      pageType = 'article';

      if (!seo) {
        seo = {
          title: 'Article Not Found | MindClick',
          description: 'The requested MindClick Academy article could not be found.',
        };

        robots = 'noindex, follow';
      }
    }

    if (!seo) {
      seo = {
        title: 'MindClick | Software Solutions & Digital Marketing',
        description:
          'Discover software solutions, website development, digital marketing and business automation services from MindClick.',
      };

      robots = 'noindex, follow';
    }

    const canonicalUrl = `${SITE_URL}${pathname}`;

    document.title = seo.title;

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    setMeta('name', 'description', seo.description);
    setMeta('name', 'robots', robots);

    setMeta('property', 'og:type', pageType);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:site_name', 'MindClick');

    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', canonicalUrl);
  }, [location.pathname]);

  return null;
};

export default SEOManager;
