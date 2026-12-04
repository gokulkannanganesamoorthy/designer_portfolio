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

// What each client does, shown under its name, e.g. 'Village Woods': 'Residential'.
export const clientSectors: Record<string, string> = {
  Castella: 'Architectural hardware',
  TAT: 'Mobility',
};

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

// Everything the About section says, apart from the chapters below.
export const about = {
  title: 'About me',
  tagline: ['Five years,', 'one canvas.'],
  chapterWord: 'Chapter',
  // The button at the end of the last chapter. {name} becomes your first name.
  cta: 'Write the next chapter with {name}',
};

// The About story, told in chapters. `when` is shown if set; leave it empty
// rather than guess a year.
export type Chapter = {
  title: string;
  when: string;
  body: string;
  tags: string[];
  // The checkpoint icon on the timeline.
  icon: 'pen' | 'code' | 'shop' | 'browser' | 'mic' | 'compass';
  quote?: { text: string; sound?: string; meaning: string };
};

export const story: Chapter[] = [
  {
    title: 'A blank frame',
    when: '2021',
    quote: {
      text: 'நோகாம நொங்கு திங்கணும்',
      // How it sounds, for people who don't read Tamil.
      sound: 'Nogaama nongu thinganum',
      meaning: 'Eat the palm fruit without the struggle.',
    },
    body:
      'It began with an empty Figma canvas and one question: what is the lightest way to make something beautiful? Every frame since has been an answer.',
    tags: ['Figma'],
    icon: 'pen',
  },
  {
    title: 'Pixels learn to move',
    when: '2022',
    body:
      'Then the designs wanted to breathe. I picked up code and the first AI tools the year they arrived, and watched still frames turn into pages you could touch.',
    tags: ['Code', 'OpenAI API', 'Design to code'],
    icon: 'code',
  },
  {
    title: 'Three companies, one craft',
    when: '',
    body:
      'I sharpened it inside three companies, shipping real sites against real deadlines, until the work was ready to carry my own name.',
    tags: ['3 companies', 'Gokul Makes'],
    icon: 'browser',
  },
  {
    title: 'Spaces, on screen',
    when: 'Now',
    body:
      'Now I design for the people who design places. Websites and sales systems for architects and real estate developers, built so the right clients find you, not the other way round.',
    tags: ['Founder, Luno Tech', 'Architecture', 'Real estate'],
    icon: 'compass',
  },
];
