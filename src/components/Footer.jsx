import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import SocialIcons from './SocialIcons';
import { site, navLinks } from '../config/site';
import { products } from '../data/products';

export default function Footer() {
  const { emails, phones, address, website } = site.contact;
  const hasContact = emails.length || phones.length || address;
  const tel = (p) => `tel:${p.replace(/[^\d+]/g, '')}`;
  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo light />
            <p>{site.intro}</p>
            <SocialIcons links={site.social} className="social--dark" />
          </div>

          <div>
            <h3 className="footer__title">Quick Links</h3>
            <ul className="footer__links">
              {navLinks.map((l) => (
                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__title">Our Products</h3>
            <ul className="footer__links">
              {products.map((p) => (
                <li key={p.id}>
                  <Link to={p.path}>{p.name} <span className="muted">— {p.fullName}</span></Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__title">Contact</h3>
            {hasContact ? (
              <ul className="footer__contact">
                {emails.length > 0 && (
                  <li><Mail size={16} /><span className="stack">{emails.map((e) => <a key={e} href={`mailto:${e}`}>{e}</a>)}</span></li>
                )}
                {phones.length > 0 && (
                  <li><Phone size={16} /><span className="stack">{phones.map((p) => <a key={p} href={tel(p)}>{p}</a>)}</span></li>
                )}
                {address && <li><MapPin size={16} /><span>{address}</span></li>}
                {website && <li><Globe size={16} /><span>{website}</span></li>}
              </ul>
            ) : (
              <p className="footer__note">Reach our team through the contact form.</p>
            )}
            <Link to="/contact" className="footer__cta">
              Send us a message <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 {site.legalName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
