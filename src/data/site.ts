/**
 * Site content for bestcoastcreative.tech.
 * Built on the LatentFolio Free Astro template (MIT).
 */

export const template = {
  name: 'LatentFolio',
  edition: 'Free',
  creator: 'Dharani Eswaramurthi',
  creatorUrl: 'https://github.com/Dharani-Eswaramurthi',
};

export const business = {
  name: 'bestcoastcreative',
  url: 'https://bestcoastcreative.tech',
};

export const profile = {
  name: 'Lucas McKay',
  shortName: 'Lucas',
  initials: 'GLM',
  role: 'Web Designer & Developer',
  location: 'Santa Barbara, California',
  availability: 'Taking on new projects',
  email: 'notme@bestcoastcreative.tech',
  bio: 'Web designer and developer behind bestcoastcreative in Santa Barbara, California. Custom websites that look sharp, load fast, and work on every screen.',
  portrait: '/portrait.webp',
};

export const socialLinks: { label: string; href: string; icon: 'github' | 'linkedin' | 'medium' }[] = [];

export const pageCopy = {
  seoTitle: `${profile.name} — Web Design & Development in Santa Barbara | ${business.name}`,
  seoDescription: `${business.name} is ${profile.name}, a web designer and developer in Santa Barbara, California. Custom websites designed, built and launched for your business.`,
  heroEyebrow: profile.role,
  heroLocation: `${profile.location} · ${profile.availability}`,
  heroLead: 'I build websites',
  heroMiddle: 'people can actually',
  heroAccent: 'use.',
  heroSummary: 'Design, development and launch, handled start to finish from Santa Barbara. Custom sites that look sharp, load fast, and work on every screen.',
  servicesIntro: 'One person from first sketch to launch day, so nothing gets lost between a designer, a developer and a hosting company.',
  processTitle: 'From first call to launch day.',
  processIntro: 'Every project follows the same four steps, so you always know what happens next and what I need from you.',
  contactKicker: 'Have a project in mind?',
  contactTitle: 'Let’s build something worth visiting.',
  contactBody: 'Tell me a little about your business and what you want your website to do. I’m based in Santa Barbara and work with clients anywhere.',
};

export const proofPoints = [
  { value: 'Design', label: 'built around your brand' },
  { value: 'Build', label: 'fast, accessible code' },
  { value: 'Launch', label: 'domain, hosting and setup' },
  { value: 'Care', label: 'updates after go-live' },
];

export const services = [
  {
    number: '01',
    title: 'Website design',
    description: 'Layouts, type and color chosen for your brand and your customers, reviewed with you before any code is written.',
    tools: ['Branding', 'Layout', 'Typography', 'Mobile-first'],
  },
  {
    number: '02',
    title: 'Web development',
    description: 'Hand-built, fast-loading sites with clean code, good accessibility and the basics search engines look for.',
    tools: ['HTML & CSS', 'JavaScript', 'Astro', 'SEO basics'],
  },
  {
    number: '03',
    title: 'Launch & care',
    description: 'Domain, hosting and email setup handled for you, plus updates and fixes once the site is live.',
    tools: ['Domains', 'Hosting', 'Updates', 'Support'],
  },
];

export const process = [
  {
    step: 'Plan',
    marker: '01',
    detail: 'Goals, audience & pages',
    note: 'We talk through what the site needs to do, who it is for, and which pages and features it needs.',
  },
  {
    step: 'Design',
    marker: '02',
    detail: 'Look, layout & content',
    note: 'You see the design before it is built, and we refine it together until it feels right.',
  },
  {
    step: 'Build',
    marker: '03',
    detail: 'Code, content & testing',
    note: 'I build the site and test it on phones, tablets and desktops before anything goes public.',
  },
  {
    step: 'Launch',
    marker: '04',
    detail: 'Go live & keep it running',
    note: 'Your domain is connected, the site goes live, and I stay available for changes afterwards.',
  },
];
