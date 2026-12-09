// Talks and presentations. Edit the words here; the page at /speaking/ is built from this file.
// Source: the old A2Agile.com Keynotes & Presentations page (archive/wix-2026-11-26/markdown/pages/keynotes-and-presentations.md),
// rewritten from "I" to "we". "Winning the Agile Certification Game" is not carried over (certification language).

export interface Talk {
  title: string;
  subtitle: string;
  kind: string;
  who: string;
  body: string[];
  bullets?: string[];
  quote?: { text: string; by: string };
  image?: { src: string; alt: string };
}

export const SPEAKING_FOR =
  'Meetups, Agile conferences, community groups, and lunch and learn sessions. Keynotes, workshops and guest lectures.';

export const TALK_LIST: Talk[] = [
  {
    title: 'The Art of Agile Living',
    subtitle: 'Conquer procrastination, hit deadlines, reduce stress',
    kind: 'Keynote',
    who: 'Helene Gidley and Tom Meloche',
    body: [
      'An engaging presentation on Agile values and techniques applied to everyday life at home. You learn how people visualize tasks, prioritize, and manage their workflow to reduce stress and get more done, whether they are at work or at home.',
    ],
    image: { src: '/assets/cover-art-of-agile-living.jpg', alt: 'Cover of The Art of Agile Living' },
  },
  {
    title: "Agile's Forgotten Secret",
    subtitle: 'The ultimate human hack',
    kind: 'Keynote',
    who: 'Tom Meloche',
    body: [
      "Agile's most powerful strategy for organizing people, creating positive change and making work dramatically more fun is still, remarkably, mostly a secret. It is almost unknown in the business world and mostly forgotten by the Agile community.",
    ],
    image: { src: '/assets/cover-ceremony.jpg', alt: 'Cover of Ceremony' },
  },
  {
    title: 'Beyond Agile Transformation',
    subtitle: 'Stop convincing people to change',
    kind: 'Keynote',
    who: 'Tom Meloche',
    body: [
      'People almost always revert to bad habits after the outside change agents leave. Why that happens, and the fastest and easiest way to create positive change that lasts.',
    ],
    bullets: [
      'Step-by-step instructions for creating lasting positive change',
      'The single greatest secret for making change self-replicating',
      'Why almost every other change initiative unwinds and reverts over time',
    ],
  },
  {
    title: 'Billion Dollar Agile',
    subtitle: 'Brutal and exhilarating',
    kind: 'Keynote',
    who: 'Tom Meloche',
    body: [
      'What is it like to run an Agile coaching operation in an organization that spends over ten billion dollars a year on software development? Brutal. Brutal and exhilarating.',
      'What it takes to deliver enterprise agility at scale, from somebody who did it, and seven essential tips for being agile with billion-dollar budgets.',
    ],
  },
  {
    title: 'The Value Cycle',
    subtitle: 'Backlogs the easy way',
    kind: 'Presentation',
    who: 'Tom Meloche',
    body: [
      'A simple, proven system for creating great Agile backlogs fast, and backlogs that are aligned with the business structure and vision. We used it to create eight different Agile backlogs in three days, which won our client a 30 million dollar grant.',
      'The Value Cycle has four simple steps that can be completed in as few as three hours. It is an iterative approach to investigation and delivery that embraces change.',
    ],
    image: { src: '/assets/training/diagram-value-cycle.jpg', alt: 'The Value Cycle: vision, value stream map, persona map and story map in a loop' },
  },
  {
    title: 'Solving the Technical Debt Crisis',
    subtitle: 'Using AI-enhanced workflows',
    kind: 'Presentation',
    who: 'Tom Meloche',
    body: [
      'Large, bloated, unwieldy code bases. Everything takes too long and costs too much. Programmers dread the code they have to open. Technical debt makes every change, idea and bug fix painful and expensive, and it stifles innovation.',
      'This session covers how to solve it with AI-enhanced workflows: cleanup and refactoring in days or weeks that would once have taken months or years, and so never got done.',
    ],
  },
  {
    title: 'How to Detox from Stalled Agile Transformations',
    subtitle: 'Agile change congruent with Agile values',
    kind: 'Workshop',
    who: 'Tom Meloche',
    body: [
      "One of Agile's biggest struggles is that we do not behave in a way that is congruent with the new way. The way we teach, mentor and coach Agile is not, well, agile.",
      'If an Agile transformation is stuck or stalled, a likely reason is that the transformation itself never was agile. (Coaches using Kanban boards to track training does not make a transformation agile.) This is the problem we have worked on with friends and clients for the past ten years, and we have an exceptionally good answer.',
    ],
  },
  {
    title: 'Personas',
    subtitle: 'A study in magic',
    kind: 'Workshop',
    who: 'Tom Meloche',
    body: [
      'Personas are central to design thinking, innovation, story mapping, marketing and sales. Yet most teams create horrible personas, if they create them at all. This immersive lecture teaches how to think about personas, how to create great ones, and why creating them is so valuable. If you doubt their value, this is the one to attend.',
      'We have given this workshop every semester for over seven years at the University of Michigan.',
    ],
    quote: { text: 'A highlight of my product development class.', by: 'University of Michigan entrepreneurship student' },
    image: { src: '/assets/training/class-product-owner-personas.jpg', alt: 'Tom Meloche presenting example personas on a wall screen' },
  },
  {
    title: 'The Secret to Writing User Stories',
    subtitle: 'Story mapping',
    kind: 'Mini-workshop',
    who: 'Tom Meloche',
    body: [
      'Story maps change how teams build products by focusing the conversation on user interactions. The software comes out intuitive and user-driven, and the team can make intelligent tradeoffs.',
      'A hands-on session that teaches:',
    ],
    bullets: [
      'Three rapid techniques for capturing new problems as stories',
      'Five critical benefits of story mapping',
      'The crucial first step that makes everything else easier: the value stream map',
    ],
  },
  {
    title: 'Beliefs',
    subtitle: 'Believing to see',
    kind: 'Mini-presentation',
    who: 'Tom Meloche',
    body: [
      'Most people say "I won\'t believe it until I see it." We say the reverse: you have to believe it to see it. That is true for entrepreneurs fostering innovation and for anyone trying to change anything.',
      'A very brief look at the paradox, and a discussion of what it means in practice for people who want to create lasting positive change.',
    ],
  },
  {
    title: 'There Is a Book in You!',
    subtitle: "Let's help get it out",
    kind: 'Mini-workshop',
    who: 'Helene Gidley and Tom Meloche',
    body: [
      'Move from passive listener to active contributor. Your stories can have a positive impact on the Agile community, on your organization and on you.',
      'It is not enough to uncover better ways of working. We also need to share what we have uncovered. This session is meant to inspire you to document and spread your stories.',
    ],
  },
];

// Talks listed on the site before the old page was brought over. No description on file yet.
export const MORE_TALKS = [
  { title: 'AI and the return of human-sized teams', who: 'Tom Meloche' },
  { title: 'Culture on purpose', who: 'Tom Bellinson and Tom Meloche' },
  { title: 'Ceremony, the forgotten art of leadership', who: 'Tom Meloche' },
];
