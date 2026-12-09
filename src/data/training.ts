// One entry per workshop. Edit the words here; the pages at /training/ are built from this file.
// Sources: the old A2Agile.com class pages, now in archive/wix-2026-11-26/markdown/pages/.
// No prices, no schedule. Everything is arranged by conversation.

export interface Workshop {
  slug: string;
  name: string;
  tagline: string;
  length: string; // one line for the card and the page
  blurb: string; // card text
  intro: string[]; // opening paragraphs on the detail page
  who: string[];
  prerequisite?: string;
  topicsTitle: string;
  topics: { title: string; items: string[] }[];
  format: string[];
  brought?: string[]; // what each student used to take home
  history?: { title: string; body: string[] };
  quotes?: { text: string; by: string }[];
  topic: string; // pre-selects the subject on the contact form
  headline: string; // the line at the top of the page and on the card
  inTheRoom: string[]; // what students do, from the old agendas only
  ideas: { title: string; copy: string }[]; // "Simple on purpose"
  leaveWith: string[]; // what students leave with, ahead of the handouts in `brought`
  image: Img; // card and top of the page
  photos?: Img[]; // more photos from real classes
  diagram?: Img & { caption: string };
}

export interface Img {
  src: string;
  alt: string;
}

export const WORKSHOPS: Workshop[] = [
  {
    slug: 'product-owner',

    headline: 'A backlog in three days. Bring a real product.',
    inTheRoom: [
      'Three days of hands-on work with nine tools for building backlogs. The old page promised you would not be bored.',
      'Day one is vision and business modelling. Day two is personas, story mapping and user stories. Day three is prototypes, acceptance criteria, estimating and prioritizing.',
      'Along the way you practice the ceremonies for ideation, choosing users, prioritizing work and getting feedback.',
    ],
    ideas: [
      { title: 'Why, who, what exactly.', copy: 'The three days run in that order.' },
      { title: 'A good backlog in three hours.', copy: 'A great one in three days. The Value Cycle is the loop that makes it possible.' },
      { title: 'Practice the ceremonies.', copy: 'Ideation, user selection, prioritization and feedback each get a ceremony you can repeat at work.' },
    ],
    leaveWith: [
      'The backlog for the product you brought.',
      'A dramatically better understanding of what to build, for whom, and how you will know it worked.',
    ],
    image: { src: '/assets/training/class-product-owner-personas.jpg', alt: 'Tom Meloche presenting example personas on a wall screen to a class' },
    photos: [{ src: '/assets/training/class-product-owner-group.jpg', alt: 'A Product Owner class gathered for a group photo around tables covered in sticky notes' }],
    diagram: { src: '/assets/training/diagram-value-cycle.jpg', alt: 'The Value Cycle: vision, value stream map, persona map and story map joined in a loop', caption: 'The Value Cycle, the loop the workshop is built around.' },    name: 'Product Owner Workshop',
    tagline: 'The Value Cycle secret. Creating products that rock.',
    length: 'Three days, live',
    blurb:
      'For the person whose boss said "be our Product Owner." A good backlog in three hours, a great one in three days. You bring a real product.',
    intro: [
      'Whoever hands you the Product Owner job has handed you the toughest job in Agile. This workshop teaches a disciplined, fast way to build a backlog. We call it the Value Cycle.',
      'The signs of a backlog problem are familiar: user stories that run over from Sprint to Sprint, Sprints with nothing to demonstrate, late and over-budget projects. The workshop gives detailed direction on how to start and how to deliver.',
      'It is three days of hands-on activities. Participants learn nine tools for building backlogs and practice the ceremonies for ideation, choosing users, prioritizing work and getting feedback.',
    ],
    who: [
      'You want an easier way to create a great Agile backlog.',
      'Your boss told you to "be our Product Owner" and you need to know what that means and how to do it.',
      'You are already a Product Owner, the team is not delivering what you need, and you do not know why.',
    ],
    prerequisite: 'The Agile Foundations Workshop is strongly recommended.',
    topicsTitle: 'Three days, in order',
    topics: [
      {
        title: 'Day one. Why.',
        items: [
          'Visioning (90 min): the Value Cycle, the problem with problems, future visioning, the vision ceremony',
          'Business modelling (180 min): interviews, observations and models; clean language and clean questions; stop collecting requirements',
          'The IDEO deep dive, revisited (60 min)',
          'Value stream mapping (60 min)',
        ],
      },
      {
        title: 'Day two. Who.',
        items: [
          'The Product Owner role (60 min)',
          'Personas (90 min), including the candle dipping exercise',
          'Persona mapping (30 min)',
          'Story mapping (60 min): activities, stories, release plan',
          'Solution anthropology and asset stewardship (60 min)',
          'User stories (60 min): a template that makes a bad story hard to write',
        ],
      },
      {
        title: 'Day three. What, exactly.',
        items: [
          'Paper prototyping (60 min)',
          'The cognitive walkthrough ceremony (60 min)',
          'Acceptance criteria (45 min)',
          'The pointing ceremony (30 min)',
          'Splitting stories (60 min)',
          'The backlog prioritization ceremony (30 min)',
          'Sprint planning and monitoring (60 min)',
        ],
      },
    ],
    format: ['Three-day live workshop.'],
    brought: ['The Product Owner classbook.'],
    quotes: [
      {
        text: 'I have attended, leveraged, and licensed training from Thomas Meloche for over 15 years across three different companies in three different industries. Thousands of my staff and co-workers have benefited from his training. It is always an immersive experience where one learns by doing and receives immediate, actionable feedback - the only type of training I endorse.',
        by: 'Heidi J. Musser, CIO, USAA [CONFIRM CURRENT TITLE]',
      },
    ],
    history: {
      title: 'A note from the old days',
      body: [
        'This class used to prepare people for two Agile Product Owner certification exams. We stopped teaching to the certificate.',
      ],
    },
    topic: 'Product Owner Workshop',
  },
  {
    slug: 'agile-foundations',

    headline: 'Be wrong sooner. Learn it by doing.',
    inTheRoom: [
      'Three two-hour sessions. We start with the birth of Agile, then the tradeoffs exercise, then wrongness, metaphor and ceremony.',
      'A ninety-minute immersion exercise applies Agile to everyday activities, so the vocabulary has something to attach to.',
      'The name game exercise and a value stream mapping exercise are in there too. Ford, Toyota and SpaceX come up.',
    ],
    ideas: [
      { title: 'Wrongness is feedback.', copy: 'You will be wrong. The only choice is when you find out.' },
      { title: 'Metaphor is over-communication.', copy: 'Over-communicate, and use a metaphor to do it.' },
      { title: 'Copiers are ceremony.', copy: 'A behavior practiced on purpose becomes a habit, and a habit becomes the culture.' },
    ],
    leaveWith: ['A dramatically better understanding of why Agile works and where to use it, at work and at home.'],
    image: { src: '/assets/training/class-agile-foundations-wall.jpg', alt: 'Students at a long table and two people at a wall covered in sticky notes during an Agile class' },    name: 'Agile Foundations Workshop',
    tagline: 'The heart of Agile.',
    length: 'Six hours, live or remote',
    blurb: 'Wrongness, feedback, ceremony and the value cycle. The mindset first, then a way to use it at work and at home.',
    intro: [
      'A workshop on the core principles, the mindset and the practical use of Agile. Newcomers get the foundation. People who have been at it a while get a deeper one.',
      'Agile is more than any one framework. It is a way of thinking and working that favors adaptability, collaboration and continuous improvement. The workshop covers the Agile Manifesto and what makes Agile work: feedback loops, tradeoffs and ceremony.',
      'Participants get hands-on practice through an immersion exercise that applies Agile to everyday activities.',
    ],
    who: [
      'People new to Agile.',
      'People who want a deeper understanding of it.',
      'Anyone who wants more agility in daily tasks, projects and home life.',
    ],
    topicsTitle: 'What we cover',
    topics: [
      {
        title: 'The Birth of Agile and Why Agile (110 min)',
        items: [
          'The tradeoffs exercise',
          'Wrongness, which is feedback',
          'Metaphor, which is over-communication',
          'Copiers, which is ceremony',
        ],
      },
      {
        title: 'The Art of Agile Living immersion exercise (90 min)',
        items: ['Applying Agile techniques to day-to-day activities', 'Agile vocabulary'],
      },
      {
        title: 'Where does this work? (15 min)',
        items: ['Advertising, building, churches, education, hardware, HR, marketing, non-profits and throwing great parties', 'Anywhere there is collaboration or a team'],
      },
      {
        title: 'Prior art (50 min)',
        items: ['Ford, Toyota and SpaceX', 'The Theory of Constraints', 'The name game exercise, on focus'],
      },
      {
        title: 'The Value Cycle (50 min)',
        items: ['A way to make any project dramatically clearer, fast', 'A value stream mapping exercise'],
      },
    ],
    format: ['Three two-hour sessions, six hours in all.', 'Live in person in one day, or remote over one to three days.'],
    brought: [
      'The class notes.',
      'The Art of Agile Living book, by Helene Gidley and Thomas Meloche, and its worksheets.',
      'The Two Second Lean audiobook.',
    ],
    topic: 'A foundations class',
  },
  {
    slug: 'scrum-foundations',

    headline: 'Run a Sprint in the room.',
    inTheRoom: [
      'The class opens with a ninety-minute Scrum simulation, so everything after it has something to point at.',
      'Then the values, the roles, the events and the artifacts, with simulations and collaborative exercises through the six hours.',
      'No bystanders. Everyone takes part.',
    ],
    ideas: [
      { title: 'Start with the simulation.', copy: 'Experience a Sprint first. The vocabulary comes easily after.' },
      { title: 'Values before ceremonies.', copy: 'Commitment, courage, focus, openness and respect. The events only work if these are real.' },
      { title: 'The Sprint is the heartbeat.', copy: 'Planning, daily Scrum, review and retrospective all hang off it.' },
    ],
    leaveWith: ['A dramatically better understanding of how Scrum works, and of how a real team uses it.'],
    image: { src: '/assets/training/class-scrum-simulation.jpg', alt: 'Students standing around a table of building blocks in front of a wall of sticky notes during the Scrum simulation' },
    photos: [
      { src: '/assets/training/class-scrum-cards.jpg', alt: 'Students beside a wall of Scrum term cards: Scrum Team, Daily Scrum, Sprint Backlog and more' },
      { src: '/assets/training/class-scrum-lego.jpg', alt: 'Students building with colored blocks on a whiteboard during a Scrum exercise' },
    ],
    diagram: { src: '/assets/training/diagram-development-cycle.jpg', alt: 'The development cycle: product backlog, sprint backlog, sprint, daily Scrum, sprint review, sprint retro and increment', caption: 'The development cycle, from product backlog to increment.' },    name: 'Scrum Foundations Workshop',
    tagline: 'The Scrum experience.',
    length: 'Six hours, hands-on',
    blurb: 'The values, roles, events and artifacts, taught by people who have run real teams with them. A simulation first, then the theory.',
    intro: [
      'An immersive introduction to Scrum, the most widely adopted Agile framework. The workshop works through the Scrum roles, events and artifacts with simulations and collaborative exercises.',
      'The goal is a real feel for how Scrum works, and prepare participants to contribute to Scrum teams.',
    ],
    who: [
      'Teams looking for better ways to work together.',
      'Leaders driving efficiency.',
      'Anyone interested in building a culture of adaptability.',
    ],
    prerequisite: 'The Agile Foundations Workshop is strongly recommended.',
    topicsTitle: 'What we cover',
    topics: [
      { title: 'Introduction to Scrum (30 min)', items: ['History and purpose', 'Why Scrum: the benefits and the challenges', 'EduScrum'] },
      { title: 'The Scrum Experience (90 min)', items: ['A Scrum simulation to ground everything that follows'] },
      { title: 'Core values (30 min)', items: ['Commitment, courage, focus, openness and respect'] },
      { title: 'Scrum roles (30 min)', items: ['Product Owner', 'Scrum Master', 'Development team'] },
      {
        title: 'Scrum events (50 min)',
        items: ['Sprint planning', 'Daily Scrum', 'Sprint review', 'Sprint retrospective', 'The Sprint, the heartbeat of Scrum'],
      },
      { title: 'Scrum artifacts (50 min)', items: ['Product backlog', 'Sprint backlog', 'Increment'] },
      { title: 'Continuous improvement and next steps (25 min)', items: ['Key takeaways', 'How to measure success and refine the process'] },
    ],
    format: ['Six hours in all.', 'Delivered in one to three days.'],
    brought: ['A training handbook and the Scrum Guide.'],
    history: {
      title: 'A note from the old days',
      body: [
        'For years this class doubled as exam prep. Students were encouraged to take both the Scrum Master and Product Owner exams, and our "Study with Friends" certification workshop taught the Scrum Guide closely enough that people passed up to five exams from one short class. Nobody asks for that today unless an employer requires it, so the class is no longer built around it. A student who needs the exam can still be pointed to it.',
      ],
    },
    quotes: [
      {
        text: 'I passed both the PSM 1 and PSPO 1 certifications just now. I appreciate your support and preparation for me to have enough confidence to be successful.',
        by: 'John V.',
      },
      { text: 'Just letting you know I passed the Product Owner exam as well. Much easier than the Scrum Master for whatever reason! Thanks.', by: 'Sam R.' },
    ],
    topic: 'A foundations class',
  },
  {
    slug: 'kanban-foundations',

    headline: 'See the work. Limit it. Improve it.',
    inTheRoom: [
      'Two of the six hours go to the Dot Game, an exercise that teaches Kanban topics and vocabulary by doing them.',
      'Then a work in progress limits exercise, a look at cycle time, lead time and throughput, and the common ways Kanban goes wrong.',
    ],
    ideas: [
      { title: 'Start with what you do now.', copy: 'No need to overhaul the process on day one.' },
      { title: 'Change a little at a time.', copy: 'Evolutionary, not revolutionary.' },
      { title: 'Leadership at every level.', copy: 'Everyone contributes to improvement, not only the person with the title.' },
    ],
    leaveWith: ['A dramatically better understanding of how work flows through your team and where it gets stuck.'],
    image: { src: '/assets/training/class-kanban-notes.jpg', alt: 'Students at a window covered in sticky notes during a Kanban exercise' },    name: 'Kanban Foundations Workshop',
    tagline: 'Simple productivity solutions.',
    length: 'Six hours, hands-on',
    blurb: 'See the work. Limit how much is in progress. Improve a little every week.',
    intro: [
      'Kanban improves how value flows through a process, using a visual, pull-based system. It is about seeing the work, actively managing it and improving the process, a bit at a time.',
      'Used alone or alongside other Agile methods, Kanban helps a team find bottlenecks, cut waste and work together better.',
    ],
    who: [
      'Teams that want more predictable work.',
      'Leaders who want more visibility.',
      'Decision-makers who want more useful data.',
      'Professionals in any industry who want smoother, more manageable work.',
    ],
    prerequisite: 'The Agile Foundations Workshop is strongly recommended.',
    topicsTitle: 'What we cover',
    topics: [
      { title: 'Kanban defined (20 min)', items: [] },
      { title: 'The Dot Game (120 min)', items: ['Kanban topics and vocabulary through an immersion exercise'] },
      {
        title: 'Core principles (30 min)',
        items: [
          'Start with what you do now',
          'Agree to pursue incremental change',
          'Respect current roles and responsibilities',
          'Encourage acts of leadership at every level',
        ],
      },
      {
        title: 'Key practices (30 min)',
        items: ['Visualize the work', 'Limit work in progress', 'Manage flow', 'Make policies explicit', 'Implement feedback loops', 'Improve collaboratively'],
      },
      { title: 'Board structure and work item types (40 min)', items: ['Columns and swimlanes', 'Features, bugs, tasks and stories'] },
      { title: 'Setting WIP limits (15 min)', items: ['How to find a good limit, and what too much or too little does'] },
      { title: 'Vocabulary and metrics (60 min)', items: ['Cycle time, lead time and throughput', 'Blocked work'] },
      { title: 'Common challenges (30 min)', items: ['Resistance to change', 'Overloaded workflows', 'Urgent and unplanned work', 'Keeping WIP limits realistic'] },
      { title: 'Continuous improvement and next steps (25 min)', items: [] },
    ],
    format: ['Six hours in all.', 'Delivered in one to three days.'],
    brought: ['A training handbook and the Kanban Guide.'],
    history: {
      title: 'A note from the old days',
      body: [
        'This class used to prepare people for two Kanban certification exams. Exam fees were separate and set by the certifying organizations. Nobody asks for that today unless an employer requires it.',
      ],
    },
    topic: 'A foundations class',
  },
];

export const LINK_OUTS = [
  {
    name: 'The Art of Agile Living Workshop',
    length: 'Two hours',
    blurb: 'Sticky notes. A wall. Twenty minutes a day. Two hours, online or in person, with the authors of the book. Bring your real to-do list.',
    href: 'https://www.artofagileliving.com/workshop.html',
    label: 'It has its own site.',
    also: { href: 'https://www.artofagileliving.com', label: 'Or start with the book.' },
  },
];
