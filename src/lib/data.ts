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

// The About section. In `manifesto`, \n starts a new line and \n \n leaves a
// blank line. Some words animate on their own: pause, stop, architecture,
// pixel, statement, feel and experience.
export const about = {
  title: 'About me',
  tagline: ['I design what happens', 'behind the screen, too.'],
  manifesto:
    "I don't just design interfaces. \n I design the experience around them. \n \n The pause before a click. The silence between transitions. \n The invisible architecture of attention. \n Every pixel is a decision. Every whitespace is a statement. \n I build experiences that make people stop, feel, and remember.",
};
