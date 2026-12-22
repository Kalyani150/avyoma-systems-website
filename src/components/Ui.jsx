import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Split } from './Motion';

export function SectionHeader({ eyebrow, title, text, align = 'center', light = false }) {
  return (
    <div className={`section-header section-header--${align} ${light ? 'section-header--light' : ''} reveal`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2><Split text={title} /></h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, children, visual, image, flip = false }) {
  return (
    <section className={`page-hero ${image ? 'page-hero--photo' : ''}`}>
      <div className="page-hero__bg" aria-hidden="true" />
      {image && (
        <div className={`page-hero__photo ${flip ? 'page-hero__photo--flip' : ''}`} aria-hidden="true" data-parallax="0.12">
          <img src={`${import.meta.env.BASE_URL}brand/${image}`} alt="" />
        </div>
      )}
      <div className={`container page-hero__inner ${visual ? 'page-hero__inner--split' : ''}`}>
        <div className="page-hero__content">
          {eyebrow && <span className="eyebrow eyebrow--light">{eyebrow}</span>}
          <h1><Split text={title} delay={120} /></h1>
          {text && <p className="lead">{text}</p>}
          {children}
        </div>
        {visual && <div className="page-hero__visual">{visual}</div>}
      </div>
    </section>
  );
}

export function FeatureCard({ icon: Icon, title, text, index }) {
  return (
    <article className="feature-card reveal" style={index != null ? { '--d': `${index * 70}ms` } : undefined}>
      <span className="icon-tile"><Icon size={24} strokeWidth={1.75} /></span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export function CtaBand({ title, text, primary, secondary }) {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta-band reveal">
          <div className="cta-band__pattern" aria-hidden="true" />
          <div className="cta-band__content">
            <h2>{title}</h2>
            {text && <p>{text}</p>}
          </div>
          <div className="cta-band__actions">
            {primary && (
              <Link to={primary.to} className="btn btn--white">
                {primary.label} <ArrowRight size={18} />
              </Link>
            )}
            {secondary && (
              <Link to={secondary.to} className="btn btn--ghost-light">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
