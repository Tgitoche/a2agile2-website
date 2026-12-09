// Everything a non-programmer is likely to change lives in this file.
// Text in [BRACKETS] is a question for one of the three owners, not copy.

// While true: every page shows the draft banner and asks search engines not to list it.
// Set to false on the day a2agile.com points at this site.
export const DRAFT = false;

export const SITE = {
  title: 'A2Agile | Embrace change',
  description:
    'Three mostly retired friends in Ann Arbor who spent their careers teaching companies to embrace change. Books, projects, and help for the right problem.',
};

export const NAV = [
  { href: '/#projects', label: 'Projects', id: 'projects' },
  { href: '/training/', label: 'Training', id: 'training' },
  { href: '/work/', label: 'Work with us', id: 'work' },
  { href: '/speaking/', label: 'Speaking', id: 'speaking' },
  { href: '/people/', label: 'The three of us', id: 'people' },
];

export const CONTACT = {
  people: [
    { name: 'Tom Meloche', email: 'Tom@A2Agile.com' },
    { name: 'Helene Gidley', email: 'Helene@A2Agile.com' },
    // [CONFIRM WITH TOM BELLINSON] This is the mailbox his booking calendar on BeIntentional.biz uses.
    { name: 'Tom Bellinson', email: 'TBellinson@A2Agile.com' },
  ],
  emails: ['Tom@A2Agile.com', 'Helene@A2Agile.com', 'TBellinson@A2Agile.com'],
  phone: '734 355 0983',
  phoneHref: 'tel:+17343550983',
  place: 'Ann Arbor, Michigan',
};

export const BOOKS = [
  {
    title: 'The Art of Agile Living',
    by: 'Helene Gidley and Thomas Meloche',
    blurb: 'Agile for your own to-do list. Sticky notes, a wall, twenty minutes a day. No software required.',
    cover: '/assets/cover-art-of-agile-living.jpg',
    alt: 'Cover of The Art of Agile Living',
    site: 'ArtofAgileLiving.com',
    href: 'https://www.artofagileliving.com',
  },
  {
    title: 'Wildly Successful!',
    by: 'Tom Bellinson and Thomas Meloche',
    blurb:
      'The Intentional Culture Cookbook. For founders whose company is turning into one they would not apply to. Two Toms, one cookbook.',
    cover: '/assets/cover-wildly-successful.jpg',
    alt: 'Cover of Wildly Successful! The Intentional Culture Cookbook',
    site: 'BeIntentional.biz',
    href: 'https://www.beintentional.biz',
  },
  {
    title: 'Ceremony',
    by: 'Thomas Meloche and Kyle Aretae',
    blurb: 'How a behavior becomes a habit, and a habit becomes the culture. Seventeen ceremonies you can run tomorrow.',
    cover: '/assets/cover-ceremony.jpg',
    alt: 'Cover of Ceremony',
    site: 'CeremonialSystems.com',
    href: 'https://ceremonialsystems.com',
  },
];

// The smaller links under the books. Leave href empty for a line that is still a question.
export const ALSO = [
  { name: 'QuestionsHeal.com', href: 'https://questionsheal.com', note: 'A self-inquiry app. Tom Meloche is CTO and co-founder.' },
  { name: 'TomMeloche.com', href: 'https://tommeloche.com', note: 'One page about Tom Meloche. Some jokes.' },
  {
    name: 'Agile Groupies',
    href: 'https://www.meetup.com/agile-groupies/',
    note: 'The meetup Helene founded in 2008. It still meets, occasionally.',
  },
  { name: 'YouTube: A2Agile', href: 'https://www.youtube.com/@a2agile', note: 'The Art of Agile Living tutorials.' },
  { name: 'YouTube: Intentional Culture', href: 'https://www.youtube.com/@IntentionalCulture', note: 'The Intentional Culture videos.' },
];

export const IDEAS = [
  {
    title: 'Be wrong sooner.',
    copy: 'You will be wrong about the customer, the plan and the estimate. The only choice is when you find out.',
  },
  {
    title: 'Build the feedback in.',
    copy: 'Short loops. Real users. Something ready to ship every day, even if nobody takes it.',
  },
  {
    title: 'Stay steady while it moves.',
    copy: 'Change is the weather, not the emergency. A good team feels stable in the middle of it. Ceremony helps.',
  },
];

// Sources: tom-meloche-site (the 19 names on TomMeloche.com) and the Art of Agile Living author bio (T-Mobile).
export const CLIENTS =
  'Apple, Ford, General Motors, General Electric, Pfizer, USAA, Liberty Mutual, Nationwide, Domino\'s, Coca-Cola, T-Mobile, BP, Blue Cross Blue Shield of Michigan, Thomson Reuters, HarperCollins, Lawrence Livermore National Labs, Edward Jones, Cummins, the University of Michigan, and Sun Microsystems.';

export const PO_DAYS = [
  { title: 'Day one. Why.', items: ['Visioning', 'Business modelling', 'The IDEO deep dive, revisited', 'Value stream mapping'] },
  {
    title: 'Day two. Who.',
    items: ['The Product Owner role', 'Personas and persona mapping', 'Story mapping', 'Solution anthropology', 'User stories'],
  },
  {
    title: 'Day three. What, exactly.',
    items: ['Paper prototyping', 'Cognitive walkthrough', 'Acceptance criteria', 'Sizing and splitting stories', 'Prioritizing and planning'],
  },
];

export const MENTORING = [
  { title: 'For leaders', copy: 'The mindset has to reach the people who approve the budgets, or the training does not stick.' },
  { title: 'For Product Owners', copy: 'Support and tools for the people deciding what gets built.' },
  { title: 'For coaches and Scrum Masters', copy: 'Ten collaboration ceremonies, practiced until they are habits.' },
];

export const FOUNDATIONS = [
  { title: 'Agile Foundations', copy: 'Six hours on the heart of it: wrongness, feedback, ceremony and the value cycle.', link: { href: '/training/agile-foundations/', label: 'The details.' } },
  { title: 'Kanban Foundations', copy: 'See the work. Limit how much is in progress. Improve a little every week.', link: { href: '/training/kanban-foundations/', label: 'The details.' } },
  { title: 'Scrum Foundations', copy: 'The values, roles, events and artifacts, taught by people who have run real teams with them.', link: { href: '/training/scrum-foundations/', label: 'The details.' } },
  {
    title: 'The Art of Agile Living',
    copy: 'Two hours. Sticky notes, a wall and twenty minutes a day.',
    link: { href: 'https://www.artofagileliving.com/workshop.html', label: 'It has its own site.' },
  },
];

export const TALKS = [
  { title: 'AI and the return of human-sized teams', who: 'Tom Meloche' },
  { title: 'Culture on purpose', who: 'Tom Bellinson and Tom Meloche.' },
  { title: 'The Art of Agile Living', who: 'Helene Gidley and Tom Meloche' },
  { title: 'Ceremony, the forgotten art of leadership', who: 'Tom Meloche' },
  { title: 'Billion Dollar Agile', who: 'Tom Meloche, on coaching inside a company that spends over $10 billion a year on software.' },
];

export const PEOPLE = [
  {
    name: 'Helene Gidley',
    photo: '/assets/helene-gidley.jpg',
    role: 'Co-founder of A2Agile. The one with the plan.',
    bio: 'More than thirty years in IT, at Fortune 500 companies, startups and everything between. A certified project manager who merged that discipline with Agile and got the Art of Agile Living out of it.',
    facts: [
      'Co-author, The Art of Agile Living',
      'Founded the Agile Groupies meetup in 2008',
      "Took Tom Meloche's first Agile class in 2002 and has been improving it since",
    ],
    ask: 'Ask Helene about: personal and team productivity, remote work, coaching coaches.',
    link: { href: 'mailto:Helene@A2Agile.com', label: 'Helene@A2Agile.com' },
  },
  {
    name: 'Tom Meloche',
    photo: '/assets/tom-meloche.jpg',
    role: 'Co-founder of A2Agile. Claims to be mostly retired. Is CTO of a startup.',
    bio: 'Co-founded Menlo Innovations, the company at the center of Joy, Inc. Taught the first public Agile class in Michigan in 2002. Has co-written five books and counts three exits.',
    facts: [
      'Co-author, Ceremony, The Art of Agile Living and Wildly Successful!',
      'CTO and co-founder, QuestionsHeal',
      'Coached a transformation at USAA across 400 teams',
    ],
    ask: 'Ask Tom Meloche about: product, engineering, AI and what the meeting is for.',
    link: { href: 'https://tommeloche.com', label: 'TomMeloche.com' },
  },
  {
    name: 'Tom Bellinson',
    photo: '/assets/tom-bellinson.jpg',
    role: 'Co-founder of Intentional Culture. The other Tom.',
    bio: 'Spent decades inside software organizations watching what works and what quietly unravels, then writing down the difference. Usually the first to spot the structural problem everyone else is treating as a people problem.',
    facts: ['Co-author, Wildly Successful!', 'Works with founders scaling past fifty people', 'Founded Integrated Microsystems, a systems integrator, in 1994'],
    ask: 'Ask Tom Bellinson about: culture, leadership and companies that grew faster than their habits.',
    link: { href: 'https://www.beintentional.biz', label: 'BeIntentional.biz' },
  },
];

export const HISTORY = [
  { year: '2002', line: 'Tom Meloche teaches the first public Agile class in Michigan. Helene is in it.' },
  { year: '2008', line: 'Helene founds the Agile Groupies meetup in Ann Arbor.' },
  { year: '2018', line: 'Tom Meloche and Helene start A2Agile. See 2002.' },
  { year: '2024', line: 'The Art of Agile Living is published.' },
  { year: '2025', line: 'The two Toms publish Wildly Successful! and narrate the audiobook themselves.' },
  { year: '2026', line: 'We declare ourselves mostly retired. Then we build a new website.' },
];
