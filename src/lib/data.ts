// Global data configuration
//
// Everything a client should be able to trust lives here. Fill in the empty
// values with real facts: anything left empty simply doesn't show on the site.

export const navigationLinks = [
  { name: 'About', href: '#about' },
  { name: 'Capabilities', href: '#capabilities' },
  { name: 'Work', href: '#work' },
  { name: 'Clients', href: '#clients' },
  { name: 'Contact', href: '#contact' },
];

export const profile = {
  name: 'Gokul Kannan',
  email: 'hello@gokulmakes.in',
  company: 'Luno Tech',
  startedAt: 15,
  yearsOfPractice: 5,

  // Path under /public, e.g. '/assets/gokul.webp'. Empty = no photo block.
  photo: '',
  // City shown in the About facts, e.g. 'Chennai, India'. Empty = hidden.
  city: '',
  // WhatsApp number in international format without + or spaces, e.g. '919876543210'.
  whatsapp: '',
  // Phone number as you'd like it shown, e.g. '+91 98765 43210'.
  phone: '',
  // A booking link (Cal.com, Calendly, Google Calendar…). Empty = hidden.
  bookingUrl: '',
};

// One-line quotes from real clients. Empty list = section hidden.
export const testimonials: { quote: string; name: string; role: string }[] = [
  // { quote: '…', name: 'Name', role: 'Principal, Studio' },
];

// A Tamil word over each section title. Hovering shows the meaning.
export const tamilTitles = {
  about: { word: 'கோகுலின் கதை', meaning: 'My story' },
  capabilities: { word: 'கோகுலின் திறமைகள்', meaning: 'Services' },
  work: { word: 'கலைப்படைப்புகள்', meaning: 'Creations' },
  clients: { word: 'நுகர்வோர்', meaning: 'Partners' },
  contact: { word: 'வணக்கம்', meaning: 'Hello' },
};

// The hero title: this part of the name turns into Tamil and back.
export const heroTamil = { latin: 'Go', tamil: 'கோ' };

// The About section. In `manifesto`, \n starts a new line and \n \n leaves a
// blank line. Words wrapped in *stars* stay dark before the rest is revealed:
// read alone, they form a hidden line ("I'm Gokul. I design the experience.").
// Some words animate on their own: pause, stop, architecture, pixel,
// statement, feel and experience.
export const about = {
  title: 'About me',
  tagline: ['I design what happens', 'behind the screen, too.'],
  manifesto:
    "*I'm* *Gokul.* At fifteen, I opened Figma \n and never quite closed it. \n \n Frames turned into code, and code into pages people could touch. \n Three companies sharpened the craft. \n Five years on, every pixel is still a decision. \n Now *I* *design* for brands of every shape, \n and most of all for the people who design places, \n shaping *the* *experience* of a space before it is built.",
};

// ─── Selected work ───
// Which layout the Work section uses: 'stack' (full-screen cards) or
// 'sheet' (a drawing register). Add ?work=stack or ?work=sheet to the URL
// to preview the other one without changing this.
export const workLayout: 'stack' | 'sheet' = 'stack';

export type Project = {
  id: string;
  name: string;
  year: string;
  category: string;
  brief: string;
  scope: string[];
  // A real result, e.g. 'Launched in 6 weeks'. Empty = hidden.
  outcome: string;
  image: string;
  liveUrl: string;
  liveLabel: string;
};

export const projects: Project[] = [
  {
    id: 'orrayson',
    name: 'Orrayson',
    year: '2025',
    category: 'Spatial architecture',
    brief:
      'A multidisciplinary architecture firm wanted its website to feel like walking through its spaces, not scrolling past them.',
    scope: ['Strategy', 'UX', 'WebGL'],
    outcome: '',
    image: '/assets/works/orrayson.webp',
    liveUrl: 'https://www.orrayson.com',
    liveLabel: 'orrayson.com',
  },
  {
    id: 'castella',
    name: 'Castella',
    year: '2025',
    category: 'Architectural hardware',
    brief:
      'An architectural hardware company needed a brand and a website that feel as considered as the products they make.',
    scope: ['Brand identity', 'Website', 'Art direction'],
    outcome: '',
    image: '/assets/works/castella.webp',
    liveUrl: 'https://castella.design',
    liveLabel: 'castella.design',
  },
  {
    id: 'luminary',
    name: 'Luminary',
    year: '2024',
    category: 'Editorial photography',
    brief:
      'A photography portfolio reframed as an editorial experience, letting the images set the pace.',
    scope: ['Art direction', 'Design', 'Development'],
    outcome: '',
    image: '/assets/works/luminary.webp',
    liveUrl: 'https://gokul-photography-site.vercel.app',
    liveLabel: 'Live site',
  },
  {
    id: 'tat',
    name: 'TAT Mobility',
    year: '2024',
    category: 'Modern mobility',
    brief:
      'A modern mobility brand needed a product story and motion language that make the service feel effortless.',
    scope: ['Product design', 'Motion'],
    outcome: '',
    image: '/assets/works/tat2.webp',
    liveUrl: 'https://tat-mobility.com',
    liveLabel: 'tat-mobility.com',
  },
];
