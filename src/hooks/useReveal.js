import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initMotion } from '../lib/motion';

/** Runs the shared motion engine (reveals, split text, counters, parallax) on every route. */
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => initMotion(document), [pathname]);
}
