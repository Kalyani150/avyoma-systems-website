import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motionEnabled, initScrollProgress, ptCover, ptReveal, ptLinkFor, PT_COVER_MS } from '../lib/motion';

/**
 * Page-to-page animation: clicking a link to another page sweeps a navy
 * curtain (with the Avyoma logo) over the screen, switches page underneath,
 * then lifts the curtain. Same-page links (#sections) scroll normally.
 * Also runs the scroll progress bar.
 */
export default function PageTransition() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    // Absolute URL: a relative one would resolve against the stylesheet's folder.
    const logo = new URL(`${import.meta.env.BASE_URL}brand/avyoma-logo-light.png`, document.baseURI).href;
    document.documentElement.style.setProperty('--pt-logo', `url("${logo}")`);
    return initScrollProgress();
  }, []);

  useEffect(() => {
    let timer;
    const onClick = (e) => {
      if (!motionEnabled()) return;
      const url = ptLinkFor(e);
      if (!url) return;
      const to = url.pathname + url.search + url.hash;
      const target = url.pathname.replace(/\/+$/, '') || '/';
      if (target === (pathname.replace(/\/+$/, '') || '/')) return; // same page: normal behaviour
      e.preventDefault();
      ptCover();
      clearTimeout(timer);
      timer = setTimeout(() => { navigate(to); ptReveal(); }, PT_COVER_MS);
    };
    // Capture phase: runs before React Router's own link handler, so the curtain can play first.
    document.addEventListener('click', onClick, true);
    return () => { document.removeEventListener('click', onClick, true); clearTimeout(timer); };
  }, [navigate, pathname]);

  return null;
}
