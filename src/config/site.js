/**
 * Central site configuration.
 * Company contact details are read from environment variables (see .env.example)
 * so that no contact information is hard-coded or invented.
 * Any value left empty is simply hidden on the website.
 */
import { company } from '../data/company';

const env = import.meta.env;
const clean = (v) => (typeof v === 'string' && v.trim() ? v.trim() : null);
// Env values (comma-separated) override the official details from data/company.js.
const list = (v, fallback) => (clean(v) ? v.split(',').map((x) => x.trim()).filter(Boolean) : fallback);

export const site = {
  name: company.shortName,
  legalName: company.legalName,
  url: clean(env.VITE_SITE_URL) || 'https://www.avyomasystems.com',
  tagline: 'Intelligent business technology',
  intro:
    'Avyoma Systems builds intelligent, technology-driven solutions that help MSMEs in Defence, Aerospace, Manufacturing and all other sectors simplify operations and grow.',
  contact: {
    emails: list(env.VITE_COMPANY_EMAIL, company.emails),
    phones: list(env.VITE_COMPANY_PHONE, company.phones),
    address: clean(env.VITE_COMPANY_ADDRESS) || company.address,
    hours: clean(env.VITE_BUSINESS_HOURS),
    website: company.website,
  },
  social: [
    { id: 'linkedin', label: 'LinkedIn', url: clean(env.VITE_LINKEDIN_URL) },
    { id: 'x', label: 'X (Twitter)', url: clean(env.VITE_X_URL) },
    { id: 'facebook', label: 'Facebook', url: clean(env.VITE_FACEBOOK_URL) },
    { id: 'instagram', label: 'Instagram', url: clean(env.VITE_INSTAGRAM_URL) },
    { id: 'youtube', label: 'YouTube', url: clean(env.VITE_YOUTUBE_URL) },
  ].filter((s) => s.url),
};

export const hasContactDetails = Boolean(site.contact.emails.length || site.contact.phones.length || site.contact.address);

export const navLinks = [
  { to: '/', label: 'Home' },
  {
    to: '/about',
    label: 'About',
    children: [
      { to: '/about#introduction', label: 'About Avyoma Systems', text: 'Who we are and what we do' },
      { to: '/about#company-details', label: 'Company Details', text: 'Key facts and contact information' },
      { to: '/about#mission-vision', label: 'Mission & Vision', text: 'Our purpose and direction' },
      { to: '/about#approach', label: 'Our Approach', text: 'How we plan, build and support' },
      { to: '/about#founder', label: 'Meet the Founder', text: 'The vision behind Avyoma' },
      { to: '/about#industries', label: 'Industries We Serve', text: 'Defence, aerospace, manufacturing & all sectors' },
    ],
  },
  {
    to: '/products',
    label: 'Our Products',
    children: [
      { to: '/products/boss', label: 'BOSS', text: 'Business Operating System', product: 'boss' },
      { to: '/products/boss#modules', label: 'BOSS Modules', text: '15 and more connected modules' },
    ],
  },
  {
    to: '/contact',
    label: 'Contact Us',
    children: [
      { to: '/contact?inquiry=general#contact-form', label: 'Send a Message', text: 'General questions and inquiries' },
      { to: '/contact#contact-details', label: 'Contact Details', text: 'Email, phone, address and hours' },
    ],
  },
];

export const inquiryTypes = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'product', label: 'Product Inquiry' },
  { value: 'boss-demo', label: 'BOSS Demo Request' },
  { value: 'partnership', label: 'Business Partnership' },
  { value: 'support', label: 'Technical Support' },
  { value: 'other', label: 'Other' },
];
