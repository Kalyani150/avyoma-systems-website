import { Link } from 'react-router-dom';
import {
  ArrowRight, TrendingUp, Settings2, BrainCircuit, Shield, Plane, Factory, MapPin, UserRound, Building2,
  Phone, Mail, CircleCheck, LayoutGrid,
} from 'lucide-react';
import { SectionHeader } from '../components/Ui';
import { Split, CountUp } from '../components/Motion';
import { company } from '../data/company';
import { products } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';
import Logo, { BossLogo } from '../components/Logo';

// Home first-screen photo (file in public/brand/). Replace with a wider photo for best sharpness.
const HERO_PHOTO = 'who-we-are.jpg';

const base = import.meta.env.BASE_URL;

const pillars = [
  { icon: Settings2, n: '01', title: 'Operate', text: 'Unified operations' },
  { icon: BrainCircuit, n: '02', title: 'Intelligence', text: 'AI-powered decisions' },
  { icon: TrendingUp, n: '03', title: 'Scale', text: 'Built for growth' },
];

export default function Home() {
  usePageMeta(
    null,
    'Avyoma Systems builds intelligent solutions for MSMEs in Defence, Aerospace, Manufacturing and all other sectors — including BOSS, one operating system with 15 and more connected modules.',
    '/'
  );

  return (
    <>
      {/* COVER — Avyoma Systems (company) */}
      <section className="cover cover--company cover--photo" aria-labelledby="cover-title">
        {/* Realistic hero photo — change HERO_PHOTO (in public/brand/) to swap it */}
        <div className="cover__photo" aria-hidden="true" data-parallax="0.1">
          <img src={`${import.meta.env.BASE_URL}brand/${HERO_PHOTO}`} alt="" fetchpriority="high" />
        </div>
        <div className="cover__bg" aria-hidden="true">
          <div className="hero__grid" />
          <div className="cover__orb cover__orb--1" />
          <div className="cover__orb cover__orb--2" />
          <div className="cover__aurora" />
        </div>
        <div className="container cover__inner">
          <div className="cover__avyoma cover__avyoma--lg cover__avyoma--center"><Logo light /></div>
          <div className="cover__content">
            <h1 id="cover-title" className="cover__title">
              <Split text="Empowering Businesses Through" by="char" delay={150} />{' '}
              <Split text="Intelligent Technology" wordClass="text-gradient" delay={720} step={140} />
            </h1>
            <p className="cover__lead">
              Avyoma Systems is an emerging technology company building intelligent, integrated solutions that help
              MSMEs in Defence, Aerospace, Manufacturing and all other sectors simplify operations, improve
              productivity and grow.
            </p>
            <div className="btn-row">
              <Link to="/about" className="btn btn--primary btn--lg">About Avyoma <ArrowRight size={18} /></Link>
              <Link to="/contact" className="btn btn--ghost-light btn--lg">Contact Us</Link>
            </div>
          </div>
          <div className="cover__spacer" aria-hidden="true" />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section intro section-decor" id="home-intro">
        <div className="container intro__inner">
          <div className="intro__content reveal reveal--left">
            <span className="eyebrow">Industries We Serve</span>
            <h2>Built for Defence, Aerospace, Manufacturing <span className="text-gradient-dark">and Every Sector</span></h2>
            <p className="prose-lead">
              We understand the operational realities of industrial MSMEs — compliance, quality, traceability and
              production — and our solutions adapt to growing businesses in every other sector too.
            </p>
            <div className="btn-row">
              <Link to="/about#industries" className="btn btn--primary btn--lg">Our Industries <ArrowRight size={18} /></Link>
              <Link to="/contact" className="btn btn--outline btn--lg">Talk to Us</Link>
            </div>
          </div>
          <ul className="intro__sectors">
            {company.sectors.map((sec, i) => {
              const Icon = { defence: Shield, aerospace: Plane, manufacturing: Factory, all: LayoutGrid }[sec.id];
              return (
                <li key={sec.id} className="reveal reveal--right" style={{ '--d': `${i * 90}ms` }}>
                  <span className="intro__icon"><Icon size={26} strokeWidth={1.7} /></span>
                  <div>
                    <h3>{sec.name}</h3>
                    <p>{sec.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ABOUT US (summary) */}
      <section className="section" id="home-about">
        <div className="container split split--center">
<aside className="brand-panel brand-panel--home reveal reveal--left" aria-label="Avyoma Systems at a glance">
            <div className="brand-panel__glow" aria-hidden="true" />
            <Logo light />
            <p className="brand-panel__promise">Your business. <span>Our priority.</span></p>
            <dl className="brand-panel__stats">
              <div><dt>All</dt><dd>Sectors served — Defence, Aerospace, Manufacturing &amp; more</dd></div>
              <div><dt><CountUp value={15} suffix="+" /></dt><dd>Connected BOSS modules, and more</dd></div>
              <div><dt><CountUp value={1} /></dt><dd>Integrated platform</dd></div>
              <div><dt><MapPin size={22} /></dt><dd>Hyderabad, Telangana</dd></div>
            </dl>
          </aside>
          <div className="split__content">
            <SectionHeader align="left" eyebrow="About Us" title="Who We Are" />
            <p className="prose-lead reveal">
              {company.legalName} is an emerging technology startup empowering MSMEs in the Defence, Aerospace and
              Manufacturing sectors — and businesses in all other sectors — through intelligent, technology-driven solutions — simplifying operations,
              streamlining workflows and enabling sustainable growth. Driven by collaborative innovation and a
              forward-looking mindset, we help businesses operate efficiently and compete confidently.
            </p>
            <Link to="/about" className="btn btn--primary">Learn More About Us <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* OUR PRODUCTS (summary) */}
      <section className="section section--tinted section-decor section-decor--left" id="home-products">
        <div className="container">
          <SectionHeader eyebrow="Our Products" title="Software built for industry" text="Intelligent, integrated solutions for MSMEs in Defence, Aerospace, Manufacturing and all other sectors." />
          {products.map((p) => (
            <div key={p.id} className="spotlight reveal">
              <div className="spotlight__content">
                <div className="spotlight__title">
                  <h3 className="spotlight__logo"><BossLogo /><span className="sr-only">{p.name}</span></h3>
                  <p className="spotlight__sub">{p.fullName}</p>
                </div>
                <p>{p.tagline}</p>
                <ul className="spotlight__checks">
                  {p.highlights.map((h) => <li key={h}><CircleCheck size={16} /> {h}</li>)}
                </ul>
                <div className="btn-row">
                  <Link to={p.path} className="btn btn--white">Explore {p.name} <ArrowRight size={18} /></Link>
                  <Link to="/products" className="btn btn--ghost-light">View Products</Link>
                </div>
              </div>
              <ul className="spotlight__modules">
                {['HRMS', 'CRM', 'Finance', 'AI Intelligence', 'Tender Management', 'Compliance', 'Manufacturing', 'Quality Management'].map((m) => (
                  <li key={m}><span className="dot" /> {m}</li>
                ))}
                <li className="spotlight__more">+ 7 more — 15 and more modules in total</li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT US (summary) */}
      <section className="section section--tight" id="home-contact">
        <div className="container">
          <div className="contact-strip reveal">
            <div className="contact-strip__intro">
              <span className="eyebrow eyebrow--light">Contact Us</span>
              <h2>Let&apos;s Build Something Great Together</h2>
              <p>Have a question, business inquiry, or interested in BOSS? We&apos;d love to hear from you.</p>
            </div>
            <ul className="contact-strip__list">
              <li><Phone size={20} /><span><small>Call us</small>{company.phones.map((x) => <a key={x} href={`tel:${x.replace(/[^\d+]/g, '')}`}>{x}</a>)}</span></li>
              <li><Mail size={20} /><span><small>Email us</small><a href={`mailto:${company.emails[0]}`}>{company.emails[0]}</a></span></li>
              <li><MapPin size={20} /><span><small>Visit us</small>Safilguda, Hyderabad, Telangana</span></li>
            </ul>
            <div className="contact-strip__cta">
              <Link to="/contact" className="btn btn--white btn--lg">Contact Us <ArrowRight size={18} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
