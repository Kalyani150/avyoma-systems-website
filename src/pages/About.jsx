import {
  Target, Eye, Search, PencilRuler, Code2, Rocket, LifeBuoy, Cloud, ShieldCheck, Blocks, ChartPie,
  BrainCircuit, Lock, HeartHandshake, Layers, Scaling, Headset, BadgeCheck, Shield, Plane, Factory, Quote,
  Building2, UserRound, MapPin, Globe, Mail, Phone, Boxes, Sparkles, LayoutGrid,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero, SectionHeader, FeatureCard, CtaBand } from '../components/Ui';
import { CountUp } from '../components/Motion';
import Logo from '../components/Logo';
import { company } from '../data/company';

const approach = [
  { icon: Search, title: 'Understand', text: 'We identify real industry needs by studying how MSMEs actually operate.' },
  { icon: PencilRuler, title: 'Design', text: 'We design practical, intuitive solutions mapped to real workflows.' },
  { icon: Code2, title: 'Build', text: 'We build scalable, future-ready software with a long-term perspective.' },
  { icon: Rocket, title: 'Deploy', text: 'Quick onboarding — existing data comes in so teams start fast.' },
  { icon: LifeBuoy, title: 'Evolve', text: 'We keep improving alongside emerging technologies and your growth.' },
];

const technology = [
  { icon: BrainCircuit, title: 'Artificial Intelligence', text: 'AI-powered insights that turn business data into smarter decisions.' },
  { icon: Blocks, title: 'Integrated Platform', text: 'Connected modules on one shared foundation — one source of truth.' },
  { icon: Lock, title: 'Secure by Design', text: 'Role-based access and controlled document handling for sensitive programme data.' },
  { icon: Cloud, title: 'Accessible Anywhere', text: 'Cloud-ready software teams can reach securely from anywhere.' },
  { icon: ChartPie, title: 'Automation & Analytics', text: 'Automated workflows and real-time visibility across operations.' },
  { icon: Scaling, title: 'Built to Scale', text: 'Add users, departments and modules as the business expands.' },
];

const commitments = [
  'Building practical solutions grounded in real industry needs, across all sectors',
  'Protecting sensitive business and programme data',
  'Enterprise-grade capability without heavy implementation',
  'Continuous evolution alongside emerging technologies',
  "Contributing to India's industrial and technological growth",
];

const whyUs = [
  { icon: Layers, title: 'One Integrated Platform', text: 'One platform, not many tools — every department connected.' },
  { icon: Factory, title: 'Built for Every Sector', text: 'Defence, aerospace, manufacturing and all other sectors: tender, compliance, quality and document control are core, not add-ons.' },
  { icon: ShieldCheck, title: 'Right-Sized for MSMEs', text: 'Powerful capability without a lengthy implementation project.' },
  { icon: Headset, title: 'Your Business, Our Priority', text: 'A young, committed team focused on execution and support.' },
];

const sectorIcons = { defence: Shield, aerospace: Plane, manufacturing: Factory, all: LayoutGrid };

export default function About() {
  usePageMeta(
    'About Us',
    'Avyoma Systems Private Limited empowers MSMEs in Defence, Aerospace, Manufacturing and all other sectors with intelligent, technology-driven solutions. Meet our founder and learn our mission and vision.',
    '/about'
  );
  const f = company.founder;
  return (
    <>
      <PageHero
        image="who-we-are.jpg"
        eyebrow="About Avyoma Systems"
        title="Empowering India's MSMEs in every sector through technology"
        text="An emerging technology startup building intelligent, integrated solutions for Defence, Aerospace, Manufacturing and businesses in all sectors."
      />

      {/* Introduction */}
      <section id="introduction" className="section">
        <div className="container split">
          <div className="split__content">
            <SectionHeader align="left" eyebrow="Company Introduction" title="About Avyoma" />
            <div className="prose reveal reveal--left">
              <p>
                <strong>Avyoma Systems Private Limited</strong> is an emerging technology startup focused on empowering
                MSMEs operating in the <strong>Defence, Aerospace, and Manufacturing sectors</strong> — and businesses across{' '}
                <strong>all other sectors</strong> — through intelligent,
                technology-driven solutions.
              </p>
              <p>
                We are a team of young innovators and technology enthusiasts working collaboratively to address complex
                industrial challenges through innovation and practical technological advancements. Our vision is to
                simplify business operations, streamline workflows, and enable sustainable growth through integrated
                software solutions, Artificial Intelligence, automation, and emerging technologies.
              </p>
              <p>
                With a focus on understanding the unique operational requirements of these sectors — and of businesses in every other sector — we aim to build
                scalable, practical, and future-ready solutions that enhance efficiency, strengthen business capabilities,
                and accelerate digital transformation.
              </p>
              <p>
                Driven by entrepreneurial ambition, collaborative innovation, and a forward-looking mindset, we aspire to
                equip MSMEs with the technology and capabilities they need to operate efficiently, compete confidently,
                and grow in an increasingly technology-driven industrial landscape.
              </p>
            </div>
          </div>
          <aside className="brand-panel reveal reveal--right" aria-label="Avyoma Systems at a glance">
            <div className="brand-panel__glow" aria-hidden="true" />
            <Logo light />
            <p className="brand-panel__promise">Your business. <span>Our priority.</span></p>
            <dl className="brand-panel__stats">
              <div><dt>All</dt><dd>Sectors served — Defence, Aerospace, Manufacturing &amp; more</dd></div>
              <div><dt><CountUp value={15} suffix="+" /></dt><dd>Connected BOSS modules, and more</dd></div>
              <div><dt><CountUp value={1} /></dt><dd>Integrated platform</dd></div>
              <div><dt><MapPin size={22} /></dt><dd>Hyderabad, Telangana</dd></div>
            </dl>
            <ul className="brand-panel__sectors">
              {company.sectors.map((s) => {
                const Icon = sectorIcons[s.id];
                return <li key={s.id}><Icon size={18} /> {s.name}</li>;
              })}
            </ul>
          </aside>
        </div>
      </section>

      {/* Company at a glance */}
      <section id="company-details" className="section section--tight company-details-section">
        <div className="container">
          <SectionHeader eyebrow="Company Details" title="Avyoma Systems at a glance" />
          <div className="facts reveal">
            <dl className="facts__grid">
              <div><dt><Building2 size={18} /> Company name</dt><dd>{company.legalName}</dd></div>
              <div><dt><UserRound size={18} /> Founder</dt><dd>{company.founder.name}</dd></div>
              <div><dt><MapPin size={18} /> Headquarters</dt><dd>Hyderabad, Telangana, India</dd></div>
              <div><dt><Factory size={18} /> Industries served</dt><dd>Defence, Aerospace, Manufacturing &amp; all sectors</dd></div>
              <div><dt><Boxes size={18} /> Flagship product</dt><dd><Link to="/products/boss">BOSS — Business Operating System</Link><small>15 and more connected modules</small></dd></div>
              <div><dt><Sparkles size={18} /> Focus areas</dt><dd>Integrated software, Artificial Intelligence, automation &amp; emerging technologies</dd></div>
              <div><dt><Globe size={18} /> Website</dt><dd>{company.website}</dd></div>
              <div><dt><Quote size={18} /> Our promise</dt><dd>{company.slogan}</dd></div>
            </dl>
            <div className="facts__contact">
              <h3>Contact information</h3>
              <ul>
                <li><Phone size={18} /><div>{company.phones.map((p) => <a key={p} href={`tel:${p.replace(/[^\d+]/g, '')}`}>{p}</a>)}</div></li>
                <li><Mail size={18} /><div>{company.emails.map((e) => <a key={e} href={`mailto:${e}`}>{e}</a>)}</div></li>
                <li><MapPin size={18} /><div><span>{company.address}</span></div></li>
              </ul>
              <Link to="/contact" className="btn btn--white btn--block">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission-vision" className="section section--tinted">
        <div className="container">
          <SectionHeader eyebrow="Purpose" title="Mission and Vision" />
          <div className="grid grid--2">
            <article className="purpose-card purpose-card--dark reveal reveal--left">
              <span className="icon-tile icon-tile--light"><Eye size={26} /></span>
              <h3>Our Vision</h3>
              <p>{company.vision}</p>
            </article>
            <article className="purpose-card reveal reveal--right">
              <span className="icon-tile"><Target size={26} /></span>
              <h3>Our Mission</h3>
              <p>{company.mission}</p>
            </article>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="section">
        <div className="container founder">
          <figure className="founder__photo reveal reveal--left">
            <div className="founder__frame">
              <img src={`${import.meta.env.BASE_URL}${f.photo}`} alt={`${f.name}, ${f.role} of Avyoma Systems`} width="560" height="724" />
            </div>
            <figcaption>
              <strong>{f.name}</strong>
              <span>{f.role}, Avyoma Systems</span>
            </figcaption>
          </figure>
          <div className="founder__content">
            <SectionHeader align="left" eyebrow="Meet the Founder" title={f.headline} />
            <div className="prose reveal">
              {f.bio.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <p className="founder__quote reveal"><Quote size={20} /> Your business. Our priority.</p>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="section section--dark">
        <div className="container">
          <SectionHeader light eyebrow="Industries We Serve" title="Core industries — and every sector" text="Our solutions are shaped around the operational realities of Defence, Aerospace and Manufacturing MSMEs — and adapt to businesses in every other sector." />
          <div className="grid grid--4">
            {company.sectors.map((s, i) => {
              const Icon = sectorIcons[s.id];
              return (
                <article key={s.id} className="sector-card reveal" style={{ '--d': `${i * 80}ms` }}>
                  <span className="sector-card__icon"><Icon size={28} strokeWidth={1.6} /></span>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="section section-decor">
        <div className="container">
          <SectionHeader eyebrow="How We Work" title="Our Approach" text="Grounded in real industry needs, built with a long-term perspective." />
          <ol className="steps">
            {approach.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="step reveal" style={{ '--d': `${i * 80}ms` }}>
                <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="icon-tile icon-tile--sm"><Icon size={20} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Technology */}
      <section id="technology" className="section section--tinted">
        <div className="container">
          <SectionHeader eyebrow="Our Technology" title="Integrated software, AI and automation" text="We combine proven technologies with emerging ones to build platforms that are secure, scalable and easy to use." />
          <div className="grid grid--3">
            {technology.map((f2, i) => <FeatureCard key={f2.title} {...f2} index={i} />)}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section id="commitment" className="section section-decor section-decor--left">
        <div className="container split split--center">
          <div className="split__content">
            <SectionHeader align="left" eyebrow="Our Commitment" title="Your business, our priority" text="We aim to grow Avyoma into a sustainable enterprise that creates measurable value for businesses. We are committed to:" />
          </div>
          <ul className="checklist reveal">
            {commitments.map((c) => (
              <li key={c}><BadgeCheck size={22} /> {c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why businesses choose us */}
      <section id="why-us" className="section section--tinted section-decor section-decor--left">
        <div className="container">
          <SectionHeader eyebrow="Why Us" title="Why Businesses Choose Us" />
          <div className="grid grid--4">
            {whyUs.map((w, i) => <FeatureCard key={w.title} {...w} index={i} />)}
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's build a smarter tomorrow"
        text="Discover how Avyoma Systems can help your organisation operate efficiently and grow."
        primary={{ to: '/contact', label: 'Contact Us' }}
        secondary={{ to: '/products/boss', label: 'Explore BOSS' }}
      />
    </>
  );
}
