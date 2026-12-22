import { useEffect } from 'react';
import { site } from '../config/site';

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    const [, key, name] = selector.match(/\[(\w+)="([^"]+)"\]/);
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/** Sets an SEO-friendly title, description, Open Graph tags and canonical URL per page. */
export function usePageMeta(title, description, path = '') {
  useEffect(() => {
    const full = title ? `${title} | ${site.name}` : `${site.name} | Intelligent Business Technology`;
    document.title = full;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', full);
    setMeta('meta[property="og:description"]', 'content', description);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = `${site.url}${path}`;
  }, [title, description, path]);
}
