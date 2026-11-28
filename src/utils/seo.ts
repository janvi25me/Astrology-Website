import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

interface PageSEOProps {
  title: string;
  description: string;
  path?: string;
}

export function usePageSEO({ title, description, path = '/' }: PageSEOProps) {
  useEffect(() => {
    const fullTitle = title.includes(siteConfig.brand.name)
      ? title
      : `${title} | ${siteConfig.brand.name}`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) el.setAttribute('property', prop);
        } else {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) el.setAttribute('name', name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', `https://jahnaviastrology.ae${path}`);
  }, [title, description, path]);
}
