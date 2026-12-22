import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import Logo from './Logo';
import { navLinks } from '../config/site';

function DropdownItem({ item }) {
  return (
    <li>
      <Link to={item.to} className="dropdown__item">{item.label}</Link>
    </li>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);          // mobile menu
  const [mobileSub, setMobileSub] = useState(null); // open mobile submenu
  const [closedItem, setClosedItem] = useState(null); // drop-down hidden right after a click, until the pointer leaves it
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash, search } = useLocation();
  const navRef = useRef(null);

  // Close the mobile menu whenever the page/section changes.
  useEffect(() => {
    setOpen(false);
    setMobileSub(null);
  }, [pathname, hash, search]);

  // After clicking a link in the desktop menu, hide that drop-down until the pointer leaves it.
  const onNavClick = (e) => {
    const link = e.target.closest('a');
    const item = e.target.closest('.has-dropdown');
    if (!link) return;
    link.blur();
    setClosedItem(item ? item.dataset.menu : null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to));
  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${open ? 'navbar--open' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Avyoma Systems — Home">
          <Logo light />
        </Link>

        <nav className="navbar__nav" aria-label="Primary" ref={navRef} onClick={onNavClick}>
          <ul>
            {navLinks.map((l) =>
              l.children ? (
                <li
                  key={l.to}
                  data-menu={l.label}
                  className={`has-dropdown ${closedItem === l.label ? 'is-closed' : ''}`}
                  onMouseLeave={() => closedItem === l.label && setClosedItem(null)}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive: a }) => `navbar__trigger ${a ? 'active' : ''}`}
                    aria-haspopup="true"
                  >
                    {l.label}
                  </NavLink>
                  <div className={`dropdown ${l.to === '/contact' ? 'dropdown--right' : ''}`}>
                    <ul>
                      {l.children.map((c) => <DropdownItem key={c.to + c.label} item={c} />)}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.to === '/'} className={({ isActive: a }) => (a ? 'active' : '')}>
                    {l.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </nav>

        <Link to="/contact?inquiry=boss-demo" className="btn btn--primary btn--sm navbar__cta">
          Request a Demo
        </Link>

        <button
          className="navbar__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <ul>
          {navLinks.map((l) =>
            l.children ? (
              <li key={l.to}>
                <button
                  type="button"
                  className={`mobile-menu__trigger ${isActive(l.to) ? 'active' : ''}`}
                  aria-expanded={mobileSub === l.label}
                  onClick={() => setMobileSub((m) => (m === l.label ? null : l.label))}
                >
                  {l.label}
                  <ChevronDown size={20} className={mobileSub === l.label ? 'rot' : ''} />
                </button>
                {mobileSub === l.label && (
                  <ul className="mobile-menu__sub">
                    {l.children.map((c) => (
                      <li key={c.to + c.label}>
                        <Link to={c.to}>
                          <span><strong>{c.label}</strong>{c.text && <small>{c.text}</small>}</span>
                          <ArrowRight size={16} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'}>
                  {l.label}
                  <ArrowRight size={18} />
                </NavLink>
              </li>
            )
          )}
        </ul>
        <Link to="/contact?inquiry=boss-demo" className="btn btn--primary btn--block">
          Request a BOSS Demo
        </Link>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
