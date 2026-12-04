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

// Everything the About section says, apart from the chapters below.
export const about = {
  title: 'About me',
  tagline: ['Five years,', 'six chapters.'],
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
  quote?: { text: string; meaning: string };
};

export const story: Chapter[] = [
  {
    title: 'The shortcut',
    when: '2021',
    quote: {
      text: 'Nogaama nongu thinnanum.',
      meaning: 'Eat the palm fruit without the struggle.',
    },
    body:
      'I joined a diploma wanting the smartest way to make things, not the hardest. So I installed Figma and started designing. Something told me this was going somewhere.',
    tags: ['Diploma', 'Figma'],
    icon: 'pen',
  },
  {
    title: 'Design meets code',
    when: '2022',
    body:
      'OpenAI opened its API and I had a key the same year. My first coding project was a ChatGPT clone I built for myself. Then a Figma design-to-code plugin let me turn my own designs into working sites.',
    tags: ['OpenAI API', 'ChatGPT clone', 'Design to code'],
    icon: 'code',
  },
  {
    title: 'Off the screen',
    when: '',
    body:
      'I stepped away from the web and into textiles, then food. Technical and non-technical work, inside real businesses, with real customers.',
    tags: ['Textiles', 'Food'],
    icon: 'shop',
  },
  {
    title: 'Back to the web',
    when: '',
    body:
      'Everything I learned out there pulled me back to designing websites. I worked with three companies, then started building my own name.',
    tags: ['3 companies', 'Personal brand'],
    icon: 'browser',
  },
  {
    title: 'People first',
    when: '',
    body:
      'Clients now come from across Tamil Nadu. I like talking to people: I was a public speaker, and five years after I left, my school invited me back to speak to its students.',
    tags: ['Clients across Tamil Nadu', 'Public speaker'],
    icon: 'mic',
  },
  {
    title: 'Today',
    when: 'Now',
    body:
      'Digital Experience Designer. Some call it web architect. I build websites and sales systems for architects and real estate developers, so the right clients come to you, not the other way round.',
    tags: ['Founder, Luno Tech', 'Architecture', 'Real estate'],
    icon: 'compass',
  },
];
