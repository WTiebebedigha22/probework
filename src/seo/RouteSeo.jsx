import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://probework.com';
const SITE_NAME = 'Probe Work Resources';
const ROUTES = {
  '/': {
    title: 'Probe Work Resources | NDT, Inspection & Asset Integrity',
    description: 'Non-destructive testing, industrial inspection, asset integrity and engineering support for energy and industrial operations.',
  },
  '/about': {
    title: 'About Probe Work Resources | Industrial Inspection Expertise',
    description: 'Learn about Probe Work Resources, its approach to industrial inspection, technical services, safety and asset integrity.',
  },
  '/safety': {
    title: 'Safety & Quality | Probe Work Resources',
    description: 'Explore Probe Work Resources’ commitment to safe work practices, quality assurance and responsible industrial service delivery.',
  },
  '/services': {
    title: 'NDT & Industrial Inspection Services | Probe Work Resources',
    description: 'Explore non-destructive testing, inspection and engineering services supporting asset integrity across industrial operations.',
  },
  '/contact': {
    title: 'Contact Probe Work Resources | Nigeria',
    description: 'Contact Probe Work Resources to discuss industrial inspection, NDT, engineering and asset integrity requirements.',
  },
};

function setMeta(attribute, key, value) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
}

export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const route = ROUTES[path];
    const title = route?.title || `Page Not Found | ${SITE_NAME}`;
    const description = route?.description || 'The requested page could not be found.';
    const canonical = `${SITE_URL}${route ? path : '/'}`;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', route ? 'index, follow' : 'noindex, follow');
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', `${SITE_URL}/Logo.png`);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', `${SITE_URL}/Logo.png`);

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [pathname]);

  return null;
}
