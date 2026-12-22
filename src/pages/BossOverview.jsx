import { Link } from 'react-router-dom';
import {
  ArrowRight, Building2, Users, Contact, Wallet, FileInput, BrainCircuit, Briefcase, Package,
  FolderKanban, Gavel, ClipboardCheck, Boxes, Factory, FolderLock, BadgeCheck, Layers, Eye, Workflow,
  Link2, ShieldCheck, Zap, Clock, CircleCheck, TrendingUp, Gauge, Settings2, Truck, Rocket, Scaling,
  LogIn, UserPlus, KeyRound, SlidersHorizontal, CirclePlay, Lightbulb, Target, Database,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionHeader, FeatureCard } from '../components/Ui';
import { BossMark, BossLogo } from '../components/Logo';
import { PlatformHub, ModuleVisual } from '../components/Illustrations';

/* Modules — source: BOSS brochure (15 and more connected modules). */
const coreModules = [
  { icon: Building2, name: 'Organisation Management', short: 'Organisation', type: 'org', text: 'Set up departments, branches, roles and permissions in one clear structure.' },
  { icon: Users, name: 'HRMS', short: 'HRMS', type: 'hr', text: 'Manage employee records, attendance, leave and payroll in one place.' },
  { icon: Contact, name: 'CRM', short: 'CRM', type: 'crm', text: 'Track leads, customers and deals through every stage of the pipeline.' },
  { icon: Wallet, name: 'Finance', short: 'Finance', type: 'finance', text: 'Handle invoicing, expenses and accounts with clear financial visibility.' },
  { icon: FileInput, name: 'Data Import Center', short: 'Data Import', type: 'import', text: 'Bring existing data in quickly from spreadsheets and legacy systems.' },
  { icon: BrainCircuit, name: 'AI Intelligence', short: 'AI Intelligence', type: 'ai', text: 'AI-powered insights that turn business data into smarter decisions.' },
  { icon: Briefcase, name: 'Vendor Workspace', short: 'Vendors', type: 'workspace', text: 'A dedicated space to onboard, collaborate with and evaluate vendors.' },
  { icon: Package, name: 'Product Management', short: 'Products', type: 'product', text: 'Maintain product catalogues, specifications and versions accurately.' },
];
const industryModules = [
  { icon: FolderKanban, name: 'Project Management', short: 'Projects', type: 'projects', text: 'Plan tasks, milestones and resources, and keep every project on schedule.' },
  { icon: Gavel, name: 'Tender Management', short: 'Tenders', type: 'tender', text: 'Track tenders from discovery to bid submission and award.' },
  { icon: ClipboardCheck, name: 'Compliance', short: 'Compliance', type: 'compliance', text: 'Stay audit-ready by tracking regulatory and certification requirements.' },
  { icon: Boxes, name: 'Inventory & Supply Chain', short: 'Inventory', type: 'inventory', text: 'Monitor stock levels, purchase orders and material movement in real time.' },
  { icon: Factory, name: 'Manufacturing', short: 'Manufacturing', type: 'manufacturing', text: 'Plan production, manage work orders and monitor shop-floor output.' },
  { icon: FolderLock, name: 'Document Vault', short: 'Document Vault', type: 'vault', text: 'Store, version and secure critical documents with controlled access.' },
  { icon: BadgeCheck, name: 'Quality Management', short: 'Quality', type: 'quality', text: 'Run inspections, record non-conformances and drive corrective actions.' },
];
const allModules = [...coreModules, ...industryModules];

const why = [
  { icon: Layers, title: 'Too many disconnected tools', text: 'Separate apps for HR, CRM, finance, projects and production mean duplicate data and constant re-syncing.' },
  { icon: Eye, title: 'Limited visibility', text: 'Without one view of the business, leaders struggle to follow a contract from tender to delivery.' },
  { icon: Workflow, title: 'Manual, audit-heavy processes', text: 'Compliance, quality and document control handled on paper or spreadsheets are slow and risky.' },
];

/* "Why BOSS" — source: BOSS brochure. */
const features = [
  { icon: Layers, title: '15+ modules in one workspace', text: 'HR, CRM, finance, projects, inventory and production run together — no stitching separate apps.' },
  { icon: Factory, title: 'Built for your sector', text: 'Tender, compliance, quality and document vault are core modules, not add-ons.' },
  { icon: Database, title: 'One source of truth', text: 'Data flows across departments instead of being synced between multiple tools.' },
  { icon: Target, title: 'Right-sized for MSMEs', text: 'Enterprise-grade capability without a heavy, lengthy implementation project.' },
  { icon: BrainCircuit, title: 'AI across every module', text: 'AI Intelligence reads data from all 15+ modules to support smarter decisions.' },
  { icon: ShieldCheck, title: 'Secure by design', text: 'Role-based access and a controlled Document Vault protect sensitive programme data.' },
  { icon: Workflow, title: 'From tender to delivery', text: 'Follow a contract from tender through production, quality checks and invoicing in one flow.' },
  { icon: Zap, title: 'Quick onboarding', text: 'The Data Import Center brings in existing spreadsheets and records so teams start fast.' },
  { icon: Truck, title: 'Connected supply chain', text: 'Vendors, purchase orders and inventory stay linked to production plans.' },
  { icon: Scaling, title: 'Scales as you grow', text: 'Add users, departments and modules as the business expands — accessible from anywhere.' },
];

/* "How It Works" — source: BOSS brochure. */
const steps = [
  { icon: UserPlus, title: 'Sign In', text: 'Create your organisation account on BOSS.' },
  { icon: KeyRound, title: 'RBAC', text: 'Assign role-based access so each user sees what they need.' },
  { icon: SlidersHorizontal, title: 'Set Up', text: 'Configure modules, departments and workflows.' },
  { icon: CirclePlay, title: 'Use', text: 'Run daily operations across connected modules.' },
  { icon: LogIn, title: 'Login', text: 'Teams log in securely with their BOSS Login ID.' },
];

const benefits = [
  { icon: Clock, title: 'Save time', text: 'Less manual work, fewer follow-ups, faster approvals.' },
  { icon: CircleCheck, title: 'Improve accuracy', text: 'One source of truth reduces duplicate entry and errors.' },
  { icon: Eye, title: 'Gain visibility', text: 'See operations, projects and production at a glance.' },
  { icon: ShieldCheck, title: 'Stay audit-ready', text: 'Compliance tracking, quality records and controlled documents.' },
  { icon: TrendingUp, title: 'Scale confidently', text: 'Add users, departments and modules as you grow.' },
  { icon: Gauge, title: 'Decide smarter', text: 'AI-powered insights drawn from every module.' },
];

const helps = [
  { icon: Building2, title: 'Leadership', text: 'One connected view of operations, finance, projects and production to guide decisions.' },
  { icon: Gavel, title: 'Sales & Tenders', text: 'Leads, customers and tenders tracked from discovery to award in CRM and Tender Management.' },
  { icon: Factory, title: 'Production Teams', text: 'Work orders, inventory and shop-floor output planned and monitored together.' },
  { icon: BadgeCheck, title: 'Quality & Compliance', text: 'Inspections, non-conformances and certification requirements in one audit-ready place.' },
  { icon: Wallet, title: 'Finance Teams', text: 'Invoicing, expenses and accounts linked to projects, vendors and purchase orders.' },
  { icon: Users, title: 'HR & People Teams', text: 'Employee records, attendance, leave and payroll managed in HRMS.' },
];

const sections = [
  ['what', 'What is BOSS?'], ['why', 'Why BOSS?'], ['features', 'Key Features'], ['modules', 'Modules'],
  ['how-it-works', 'How It Works'], ['benefits', 'Benefits'], ['how', 'How It Helps'], ['demo', 'Request a Demo'],
];

function ModuleCard({ m, i }) {
  const Icon = m.icon;
  return (
    <article className="module-card reveal" style={{ '--d': `${(i % 4) * 60}ms` }}>
      <div className="module-card__visual"><ModuleVisual type={m.type} /></div>
      <div className="module-card__head">
        <span className="icon-tile icon-tile--sm"><Icon size={20} /></span>
        <h3>{m.name}</h3>
      </div>
      <p>{m.text}</p>
    </article>
  );
}

export default function BossOverview() {
  usePageMeta(
    'BOSS – Business Operating System',
    'BOSS by Avyoma Systems: one intelligent operating system for defence, aerospace, advanced manufacturing and businesses in every sector — 15 and more connected modules including HRMS, CRM, Finance, Tender, Compliance, Manufacturing and Quality.',
    '/products/boss'
  );
  return (
    <>
      {/* 1. Introduction */}
      <section className="boss-hero">
        <div className="hero__bg" aria-hidden="true"><div className="hero__grid" /><div className="hero__orb hero__orb--1" /></div>
        <div className="container boss-hero__inner">
          <div className="boss-hero__content">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/products">Our Products</Link> <span>/</span> <span aria-current="page">BOSS</span>
            </nav>
            <span className="boss-hero__presents">Avyoma Systems presents</span>
            <h1 className="boss-hero__logo">
              <BossLogo tagline />
              <span className="sr-only">BOSS – Business Operating System</span>
            </h1>
            <p className="boss-hero__title">One intelligent operating system for defence, aerospace, advanced manufacturing and businesses in every sector.</p>
            <ul className="pillars pillars--compact">
              <li><span className="pillars__n">01</span><strong>Operate</strong><small>Unified operations</small></li>
              <li><span className="pillars__n">02</span><strong>Intelligence</strong><small>AI-powered decisions</small></li>
              <li><span className="pillars__n">03</span><strong>Scale</strong><small>Built for growth</small></li>
            </ul>
            <div className="btn-row">
              <Link to="/contact?inquiry=boss-demo" className="btn btn--primary btn--lg">Contact Us for a Demo <ArrowRight size={18} /></Link>
              <a href="#modules" className="btn btn--ghost-light btn--lg">View 15+ Modules</a>
            </div>
            {/* Phones: readable module chips instead of the circular diagram */}
            <ul className="hero-modules" aria-label="BOSS modules">
              {allModules.map((m) => <li key={m.short}>{m.short}</li>)}
            </ul>
          </div>
          <div className="boss-hero__visual" data-parallax="0.06">
            <PlatformHub labels={allModules.map((m) => m.short)} />
          </div>
        </div>
      </section>

      <nav className="subnav" aria-label="BOSS sections">
        <div className="container">
          <ul>
            {sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          </ul>
        </div>
      </nav>

      {/* 2. What is BOSS */}
      <section className="section anchor" id="what">
        <div className="container split split--center">
          <div className="split__content">
            <SectionHeader align="left" eyebrow="Overview" title="What is BOSS?" />
            <div className="prose reveal">
              <p>
                BOSS is an integrated <strong>Business Operating System</strong> designed to help organizations manage
                their business operations, departments, workflows, and organizational activities through a unified
                digital platform.
              </p>
              <p>
                Built for MSMEs in <strong>defence, aerospace, advanced manufacturing and all other sectors</strong>, BOSS brings fifteen and more
                connected modules together — from people and finance to tenders, compliance, production and quality —
                so your organisation runs end to end on one shared foundation.
              </p>
            </div>
          </div>
          <div className="integration-panel reveal">
            <div className="integration-panel__core"><BossMark size={44} /><span>One login. One workspace.</span></div>
            <div className="integration-panel__row">
              {['15+ connected modules', 'One source of truth', 'Role-based access', 'AI in every module'].map((t) => (
                <span key={t} className="chip"><CircleCheck size={14} /> {t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why BOSS */}
      <section className="section section--tinted anchor" id="why">
        <div className="container">
          <SectionHeader eyebrow="Why BOSS" title="One platform, not many tools." text="Growing MSMEs often run on a patchwork of apps and spreadsheets. BOSS replaces fragmentation with one integrated system." />
          <div className="grid grid--3">
            {why.map((f, i) => <FeatureCard key={f.title} {...f} index={i} />)}
          </div>
          <p className="why-answer reveal"><BossMark size={28} /> BOSS connects every department — one login, one data source, one view of the business.</p>
        </div>
      </section>

      {/* 4. Key features */}
      <section className="section anchor section-decor" id="features">
        <div className="container">
          <SectionHeader eyebrow="Key Features" title="Everything your organisation needs, connected" />
          <div className="feature-list">
            {features.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="feature-row reveal" style={{ '--d': `${(i % 2) * 60}ms` }}>
                <span className="icon-tile icon-tile--sm"><Icon size={20} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Modules */}
      <section className="section section--dark anchor" id="modules">
        <div className="container">
          <SectionHeader light eyebrow="BOSS Modules" title="One platform. Every function." text="Fifteen and more connected modules that run your organisation end to end — from people and finance to the shop floor." />
          <div className="module-grid">
            {coreModules.map((m, i) => <ModuleCard key={m.name} m={m} i={i} />)}
          </div>

          <div className="module-group-head reveal">
            <h3>Built for how industry works.</h3>
            <p>From tenders and compliance to production and quality — the modules defence, aerospace, manufacturing and growing businesses in every sector rely on.</p>
          </div>
          <div className="module-grid">
            {industryModules.map((m, i) => <ModuleCard key={m.name} m={m} i={i} />)}
            <article className="module-card module-card--highlight reveal">
              <Layers size={30} />
              <h3>One login. One workspace.</h3>
              <p>15 and more modules, all connected in BOSS.</p>
            </article>
          </div>
          <p className="module-note reveal"><Link2 size={18} /> Every module shares the same data — a tender, its project, the vendors, inventory, production, quality checks and the final invoice stay linked.</p>
        </div>
      </section>

      {/* How it works */}
      <section className="section anchor section-decor section-decor--left" id="how-it-works">
        <div className="container">
          <SectionHeader eyebrow="How It Works" title="Get started with BOSS in five simple steps" />
          <ol className="flow">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flow__step reveal" style={{ '--d': `${i * 80}ms` }}>
                <span className="flow__num">{i + 1}</span>
                <span className="flow__icon"><Icon size={26} strokeWidth={1.7} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="flow-note reveal">
            <Lightbulb size={22} />
            <div>
              <strong>Built for all businesses</strong>
              <p>Whether you're a small team or a growing enterprise, BOSS adapts to your needs and helps you work smarter, not harder.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Benefits */}
      <section className="section section--tinted anchor" id="benefits">
        <div className="container">
          <SectionHeader eyebrow="Value" title="Benefits of BOSS" />
          <div className="benefit-grid">
            {benefits.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="benefit reveal" style={{ '--d': `${i * 50}ms` }}>
                <Icon size={22} />
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. How BOSS helps */}
      <section className="section anchor section-decor" id="how">
        <div className="container">
          <SectionHeader eyebrow="For Every Team" title="How BOSS Helps Organizations" />
          <div className="grid grid--3">
            {helps.map((f, i) => <FeatureCard key={f.title} {...f} index={i} />)}
          </div>
        </div>
      </section>

      {/* 8. Demo CTA */}
      <section className="section section--tight anchor" id="demo">
        <div className="container">
          <div className="cta-band cta-band--boss reveal">
            <div className="cta-band__pattern" aria-hidden="true" />
            <div className="cta-band__content">
              <span className="cta-band__kicker">Ready to transform your operations? Choose BOSS.</span>
              <h2>Discover How BOSS Can Transform Your Business</h2>
              <p>Let's build a smarter tomorrow — see BOSS in action with a personalized walkthrough.</p>
            </div>
            <div className="cta-band__actions">
              <Link to="/contact?inquiry=boss-demo" className="btn btn--white btn--lg">Contact Us for a Demo <ArrowRight size={18} /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
