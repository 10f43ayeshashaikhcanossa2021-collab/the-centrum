import { useEffect } from 'react';

interface DocumentMetaOptions {
  title: string;
  description: string;
}

export function useDocumentMeta({ title, description }: DocumentMetaOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, content: string, attrName?: string, attrValue?: string) => {
      let el = document.querySelector(selector);
      if (!el && attrName && attrValue) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      if (el) {
        el.setAttribute('content', content);
      }
    };

    const canonicalUrl = window.location.origin + window.location.pathname;

    setMeta('meta[name="description"]', description, 'name', 'description');
    setMeta('meta[property="og:title"]', title, 'property', 'og:title');
    setMeta('meta[property="og:description"]', description, 'property', 'og:description');
    setMeta('meta[property="og:url"]', canonicalUrl, 'property', 'og:url');
    setMeta('meta[name="twitter:title"]', title, 'name', 'twitter:title');
    setMeta('meta[name="twitter:description"]', description, 'name', 'twitter:description');

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description]);
}
