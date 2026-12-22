import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero, SectionHeader, CtaBand } from '../components/Ui';
import { BossLogo } from '../components/Logo';
import { PlatformHub } from '../components/Illustrations';
import { products } from '../data/products';

const productArt = {
  boss: { mark: <BossLogo variant="dark" className="product-card__logo" />, visual: <PlatformHub labels={['HRMS', 'CRM', 'Finance', 'AI Intelligence', 'Tenders', 'Compliance', 'Manufacturing', 'Quality']} /> },
};

export default function Products() {
  usePageMeta(
    'Our Products',
    'Software products by Avyoma Systems, including BOSS — the Business Operating System with 15 and more connected modules for defence, aerospace, manufacturing and businesses in all sectors.',
    '/products'
  );
  return (
    <>
      <PageHero
        image="boss-laptop.jpg"
        eyebrow="Our Products"
        title="Software built to run modern organizations"
        text="Intelligent, integrated solutions built for MSMEs in Defence, Aerospace, Manufacturing and all other sectors."
      />

      <section className="section section-decor">
        <div className="container">
          <SectionHeader eyebrow="Product Portfolio" title="Explore our solutions" />
          <div className="product-list">
            {products.map((p) => (
              <article key={p.id} className="product-card reveal">
                <div className="product-card__body">
                  <div className="product-card__brand">
                    {productArt[p.id]?.mark}
                    <h3 className="sr-only">{p.name}</h3>
                    <p className="product-card__full">{p.fullName}</p>
                    {p.tagline && <p className="product-card__tagline">{p.tagline}</p>}
                  </div>
                  <p className="product-card__desc">{p.description}</p>
                  <ul className="product-card__highlights">
                    {p.highlights.map((h) => <li key={h}><CircleCheck size={16} /> {h}</li>)}
                  </ul>
                  <div className="btn-row">
                    <Link to={p.path} className="btn btn--primary">Explore {p.name} <ArrowRight size={18} /></Link>
                    <Link to="/contact?inquiry=boss-demo" className="btn btn--outline">Request a Demo</Link>
                  </div>
                </div>
                <div className="product-card__visual">{productArt[p.id]?.visual}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which solution fits your needs?"
        text="Tell us about your organization and our team will guide you."
        primary={{ to: '/contact?inquiry=product', label: 'Talk to Our Team' }}
      />
    </>
  );
}
