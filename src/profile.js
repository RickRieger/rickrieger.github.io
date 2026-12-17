// =====================================================================
// All site text and links live in this file. Edit here; no need to touch
// the components. Sections appear on the page in the order listed in App.js.
// =====================================================================

// Scroll animations (AOS)
const animation = {
  animate: true, // false turns off fade-in animations
  duration: 600, // milliseconds
  once: true, // true = animate the first time a section scrolls into view only
};

// ---------------------------------------------------------------------
// Hero (top of the page)
// ---------------------------------------------------------------------
const hero = {
  name: 'Rick Rieger',
  title: 'Business Analyst & Developer',
  tagline:
    'I turn business needs into working software: writing the requirements, then digging into the SQL, reports and code to deliver them.',
};

// ---------------------------------------------------------------------
// About
// ---------------------------------------------------------------------
const about = {
  title: 'About Me',
  paragraphs: [
    "I'm a Business Analyst at Dominion Leasing Software, where I sit between our clients and our code. I gather requirements and write Statements of Work, then help deliver them: writing SQL, building Crystal Reports, and fixing bugs in our ASP.NET (Visual Basic) application.",
    'Before tech, I served in the U.S. Army. I came into software through Reynolds Community College and two full-stack bootcamps, Code Immersives in New York City and devCodeCamp, where I built web apps with JavaScript, React, Node, Express, MongoDB and Python.',
    "I'm a husband and father, and I care about building strong working relationships with clients, stakeholders, vendors and teammates alike. Lately I've been focused on cloud computing and where it fits in the work I do.",
  ],
};

// ---------------------------------------------------------------------
// Current role
// ---------------------------------------------------------------------
const experience = {
  title: 'What I Do',
  role: 'Business Analyst',
  company: 'Dominion Leasing Software',
  summary:
    'Business analysis with hands-on technical delivery on leasing software built in ASP.NET and Visual Basic.',
  highlights: [
    {
      icon: 'fas fa-file-signature',
      label: 'Requirements & SOWs',
      text: 'Meet with clients, define the problem, and write Statements of Work that spell out goals, solution and scope.',
    },
    {
      icon: 'fas fa-database',
      label: 'SQL',
      text: 'Write and modify SQL queries and stored procedures behind client customizations and data fixes.',
    },
    {
      icon: 'fas fa-chart-bar',
      label: 'Crystal Reports',
      text: 'Build and update Crystal Reports so clients get the operational and financial reporting they need.',
    },
    {
      icon: 'fas fa-bug',
      label: 'Maintenance & Bug Fixes',
      text: 'Track down and fix defects in our ASP.NET / Visual Basic application.',
    },
  ],
};

// ---------------------------------------------------------------------
// Skills (grouped chips)
// ---------------------------------------------------------------------
const skills = {
  title: 'Skills',
  groups: [
    {
      name: 'Business Analysis',
      items: ['Requirements gathering', 'Statements of Work', 'Client communication', 'Process documentation'],
    },
    {
      name: 'Data & Reporting',
      items: ['SQL', 'Stored procedures', 'Crystal Reports', 'MongoDB'],
    },
    {
      name: 'Development',
      items: ['ASP.NET', 'Visual Basic', 'JavaScript', 'React', 'Node.js / Express', 'Python', 'HTML & CSS', 'Git & GitHub'],
    },
    {
      name: 'Cloud',
      items: ['AWS', 'AWS Lambda', 'Amazon S3', 'Netlify', 'GitHub Pages & Actions'],
    },
  ],
};

// ---------------------------------------------------------------------
// Cloud computing interest
// ---------------------------------------------------------------------
const cloud = {
  title: 'Cloud Computing',
  intro:
    "Cloud computing is where I'm putting my learning time. I want to understand how applications are hosted, scaled and automated, and how the cloud can change the way business software gets delivered.",
  points: [
    {
      icon: 'fab fa-aws',
      label: 'Hands-on so far',
      text: 'Deployed full-stack apps, wrote my first AWS Lambda function, and host this site’s images and my resume on Amazon S3.',
    },
    {
      icon: 'fas fa-cogs',
      label: 'Automation',
      text: 'This portfolio builds and deploys itself with GitHub Actions on every push.',
    },
    {
      icon: 'fas fa-route',
      label: 'Where I’m headed',
      text: 'Going deeper on AWS services and cloud architecture, with an eye toward certification.',
    },
  ],
};

// ---------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------
const projectsSection = {
  title: 'Projects',
  intro:
    "A selection of what I've built, from bootcamp full-stack apps to front-end sites. I'm revisiting my GitHub archive project by project, so more is on the way.",
};

// Full-stack apps. Image for each id lives in './styles/images.css' (.project1 etc.)
const fullStackTitle = 'Full-Stack Applications (MERN)';
const projects = [
  {
    id: 'project1',
    name: 'Ticket-Tracker',
    description: 'Bug and ticket tracking app with a Redux front end.',
    tags: ['React', 'Redux', 'Node', 'Express', 'MongoDB'],
    url: 'https://ticket-tracker-app.netlify.app/',
    url_github_frontend: 'https://github.com/RickRieger/bug-tracker-frontend-redux',
    url_github_backend: 'https://github.com/RickRieger/bug-tracker-backend',
  },
  {
    id: 'project2',
    name: 'App-etizing Recipes',
    description: 'Full-stack recipe app.',
    tags: ['React', 'Node', 'Express', 'MongoDB'],
    url: 'https://appetizing.netlify.app/',
    url_github_frontend: 'https://github.com/RickRieger/fullstack-recipes-frontend',
    url_github_backend: 'https://github.com/RickRieger/fullstack-recipes-backend',
  },
  {
    id: 'project3',
    name: 'Movies With Friends',
    description: 'Movie app with user accounts and authentication.',
    tags: ['React', 'Node', 'Express', 'MongoDB'],
    url: 'https://movies-and-friends.netlify.app/',
    url_github_frontend: 'https://github.com/RickRieger/auth-frontend',
    url_github_backend: 'https://github.com/RickRieger/FullStackMovieAppBackEnd',
  },
];

// Front-end projects on GitHub Pages. Image for each id lives in './styles/images.css'
const frontEndTitle = 'Front-End Projects';
const miscellaneous = [
  {
    id: 'misc7',
    name: 'MITS Company Website',
    description: 'Company site for a Reynolds Community College team project. Bootstrap 4, Formspree contact form.',
    tags: ['HTML', 'CSS', 'Bootstrap'],
    url: 'https://rickrieger.github.io/Mits/',
    url_github_frontend: 'https://github.com/RickRieger/Mits',
  },
  {
    id: 'misc8',
    name: 'uHost',
    description: "Multi-page responsive hosting-company site from Academind's CSS course.",
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://rickrieger.github.io/CSS_course_project_Acadamind/',
    url_github_frontend: 'https://github.com/RickRieger/CSS_course_project_Acadamind',
  },
  {
    id: 'misc9',
    name: 'DemoEats',
    description: 'Food-delivery homepage layout built with HTML and CSS Flexbox (Code Immersives, 2021). Fictional brand.',
    tags: ['HTML', 'CSS', 'Flexbox'],
    url: 'https://rickrieger.github.io/gitHubCopyCat/',
    url_github_frontend: 'https://github.com/RickRieger/gitHubCopyCat',
  },
  {
    id: 'misc1',
    name: 'jQuery Jeopardy',
    description: 'A playable Jeopardy game from real episodes: animated board, Daily Doubles, sounds, forgiving answer matching and a saved score (Code Immersives, 2021; updated 2023).',
    tags: ['jQuery'],
    url: 'https://rickrieger.github.io/jquery-jeopardy/',
    url_github_frontend: 'https://github.com/RickRieger/jquery-jeopardy',
  },
  {
    id: 'misc2',
    name: 'BS Paint',
    description: 'Click-and-drag paint program on a 3,600-square CSS grid, with mouse and touch painting and a dark mode switch (Code Immersives, 2021).',
    tags: ['JavaScript'],
    url: 'https://rickrieger.github.io/bs-paint/',
    url_github_frontend: 'https://github.com/RickRieger/bs-paint',
  },
  {
    id: 'misc3',
    name: 'Satellite Finder',
    description: 'When can I see a satellite? Type a city and a NORAD number to get its next three visible passes, using two chained APIs (Code Immersives, 2021).',
    tags: ['JavaScript', 'API'],
    url: 'https://rickrieger.github.io/i-need-space/',
    url_github_frontend: 'https://github.com/RickRieger/i-need-space',
  },
  {
    id: 'misc4',
    name: 'Recipe Finder',
    description: 'My front-end final project: search recipes by name or ingredient, or browse 17 regions and 14 categories, with lazy loading as you scroll (Code Immersives, 2021).',
    tags: ['JavaScript', 'API'],
    url: 'https://rickrieger.github.io/final_project-/',
    url_github_frontend: 'https://github.com/RickRieger/final_project-',
  },
  {
    id: 'misc5',
    name: 'Drum Machine',
    description: 'Browser drum machine with an 8-beat loop, quarter-beat timing, nine instruments and a swinging metronome (Code Immersives, 2021).',
    tags: ['JavaScript'],
    url: 'https://rickrieger.github.io/drum-machine/',
    url_github_frontend: 'https://github.com/RickRieger/drum-machine',
  },
  {
    id: 'misc6',
    name: 'Hacker News Clone',
    description: 'The top 100 Hacker News stories with comments and top / new / ask / show / jobs tabs, from the Hacker News API (Code Immersives, 2021).',
    tags: ['JavaScript', 'API'],
    url: 'https://rickrieger.github.io/hacker-snooze/',
    url_github_frontend: 'https://github.com/RickRieger/hacker-snooze',
  },
];

// Small bootcamp exercises: one text-only card. Add one line per exercise.
const exercisesTitle = 'Bootcamp Exercises';
const exercisesSubtitle = 'Code Immersives, NYC (2021)';
const exercises = [
  {
    name: 'Links, Pictures & Broken Code',
    url: 'https://rickrieger.github.io/links-pictures-and-broken-code/',
    code: 'https://github.com/RickRieger/links-pictures-and-broken-code',
  },
  {
    // Test-based exercise (Jest), no web page: code link only
    name: 'Make Variables Not War',
    code: 'https://github.com/RickRieger/make-variables-not-war',
  },
  {
    name: 'Functions Ahoy',
    code: 'https://github.com/RickRieger/functions-ahoy',
  },
  {
    name: 'Functions With Parameters',
    code: 'https://github.com/RickRieger/functions-with-parameters',
  },
  {
    name: 'The Function Returns',
    code: 'https://github.com/RickRieger/the-function-returns',
  },
  {
    name: 'Return Of The String',
    code: 'https://github.com/RickRieger/return-of-the-string',
  },
  {
    name: 'Stop Calling Yourself',
    code: 'https://github.com/RickRieger/stop-calling-yourself-stop-calling-yourself',
  },
  {
    name: "Foolin' With Booleans",
    code: 'https://github.com/RickRieger/foolin-with-booleans',
  },
  {
    name: 'If Learning',
    code: 'https://github.com/RickRieger/if-learning',
  },
  {
    name: 'Fizzy (FizzBuzz)',
    code: 'https://github.com/RickRieger/fizzy',
  },
  {
    name: 'Node-Along (command-line scripts)',
    code: 'https://github.com/RickRieger/node-along',
  },
  {
    name: 'Node Immersives (terminal app)',
    code: 'https://github.com/RickRieger/node-immersives',
  },
  {
    name: 'Log Up: Back End (login logic)',
    code: 'https://github.com/RickRieger/log-up-back-end',
  },
  {
    name: 'Log Up: Front End (command-line login app)',
    code: 'https://github.com/RickRieger/log-up-front-end',
  },
  {
    name: 'Color Cleaver: Back End (color-wheel logic)',
    code: 'https://github.com/RickRieger/color-cleaver-backend',
  },
  {
    name: 'Color Cleaver: Front End (command-line color mixer)',
    code: 'https://github.com/RickRieger/color-cleaver-front-end',
  },
  {
    name: 'Responsive Animated Nav Menu',
    url: 'https://rickrieger.github.io/FlexBoxAnimateMenu-/',
    code: 'https://github.com/RickRieger/FlexBoxAnimateMenu-',
  },
  {
    name: 'You Deserve Arrays',
    code: 'https://github.com/RickRieger/you-deserve-arrays',
  },
  {
    name: 'Hip Hip Array (array methods)',
    code: 'https://github.com/RickRieger/hip-hip-array',
  },
  {
    name: 'For Of 4 Lyfe (for...of loops)',
    code: 'https://github.com/RickRieger/for-of-4-lyfe',
  },
  {
    name: 'While You Were Coding (while loops)',
    code: 'https://github.com/RickRieger/while-you-were-coding',
  },
  {
    // The 2021 fork only had starter files; solved during the 2026 cleanup
    name: 'While-E-Coyote (command-line while loops)',
    code: 'https://github.com/RickRieger/while-e-coyote',
  },
  {
    name: 'While The Long Face? (loop until a goal is met)',
    code: 'https://github.com/RickRieger/while-the-long-face',
  },
  {
    name: 'String Theory (string building)',
    code: 'https://github.com/RickRieger/string-theory',
  },
  {
    name: 'Midterm Problems',
    code: 'https://github.com/RickRieger/midterm-problems',
  },
  {
    name: 'Wait, I Object! (objects)',
    code: 'https://github.com/RickRieger/wait-i-object',
  },
  {
    name: 'Objective Reasoning (functions with objects)',
    code: 'https://github.com/RickRieger/objective-reasoning',
  },
  {
    name: 'Term 1 Midterm Exam',
    code: 'https://github.com/RickRieger/2021-03-09-midterm',
  },
  {
    name: 'Objectively Funcy (functions that change objects)',
    code: 'https://github.com/RickRieger/objectively-funcy',
  },
  {
    name: 'Array of Radioactive Mutants (array mutation)',
    code: 'https://github.com/RickRieger/array-of-radioactive-mutants',
  },
  {
    name: 'This Might Be A DOMb Idea (first DOM exercise)',
    url: 'https://rickrieger.github.io/this-might-be-a-domb-idea/',
    code: 'https://github.com/RickRieger/this-might-be-a-domb-idea',
  },
  {
    name: 'DOMosaur (first event listeners)',
    url: 'https://rickrieger.github.io/domosaur/',
    code: 'https://github.com/RickRieger/domosaur',
  },
  {
    name: 'Pong (playable game: animation loop, collisions, keyboard and touch)',
    url: 'https://rickrieger.github.io/pong/',
    code: 'https://github.com/RickRieger/pong',
  },
  {
    name: 'Extinction Event (event.target and forEach)',
    url: 'https://rickrieger.github.io/extinction-event/',
    code: 'https://github.com/RickRieger/extinction-event',
  },
  {
    name: 'DOMination (functions that query, change and create elements)',
    url: 'https://rickrieger.github.io/domination/',
    code: 'https://github.com/RickRieger/domination',
  },
  {
    name: 'Just How We Roll (dice roller with mean, median and mode)',
    url: 'https://rickrieger.github.io/just-how-we-roll/',
    code: 'https://github.com/RickRieger/just-how-we-roll',
  },
  {
    name: 'Calculator (chained operations, keyboard support, responsive grid)',
    url: 'https://rickrieger.github.io/calculator/',
    code: 'https://github.com/RickRieger/calculator',
  },
  {
    name: 'Emoji Translator (form inputs, radio buttons, live updates)',
    url: 'https://rickrieger.github.io/emoji-translator/',
    code: 'https://github.com/RickRieger/emoji-translator',
  },
  {
    name: 'Holy Media Queries, Batman! (responsive layout with media queries)',
    url: 'https://rickrieger.github.io/holy-media-queries-batman-flexbox/',
    code: 'https://github.com/RickRieger/holy-media-queries-batman-flexbox',
  },
  {
    name: 'ToDOM (to-do list: add, edit, complete, delete)',
    url: 'https://rickrieger.github.io/todom/',
    code: 'https://github.com/RickRieger/todom',
  },
  {
    name: 'BootstrAPI (fetch from three APIs: dogs, weather, jokes; Bootstrap)',
    url: 'https://rickrieger.github.io/bootstrapi/',
    code: 'https://github.com/RickRieger/bootstrapi',
  },
  {
    name: 'Intro Day 1 (20 functions with Mocha and Chai tests)',
    url: 'https://rickrieger.github.io/intro-day-1-in-class/',
    code: 'https://github.com/RickRieger/intro-day-1-in-class',
  },
  {
    name: 'Callback Intro, Part 1 (first, last, each, indexOf, map)',
    code: 'https://github.com/RickRieger/callback-intro-incomplete-part-1',
  },
  {
    name: 'Callback Intro, Part 2 (filter, reject, uniq, reduce)',
    code: 'https://github.com/RickRieger/callback-intro-incomplete-part-2',
  },
  {
    name: 'Node fs Homework (server that creates, copies and removes files)',
    code: 'https://github.com/RickRieger/node-fs-hw',
  },
  {
    name: 'Express Intro (first Express app: EJS pages, static files, route parameters)',
    code: 'https://github.com/RickRieger/express-intro-hw',
  },
  {
    name: 'Express Todo API (create and read routes, route parameters, JSON bodies)',
    code: 'https://github.com/RickRieger/express-cr-hw',
  },
  {
    name: 'Express Product API (full CRUD routes, EJS home page)',
    code: 'https://github.com/RickRieger/express-app-practice',
  },
  {
    name: 'Express Games API (full CRUD with validation, find by name)',
    code: 'https://github.com/RickRieger/express-games-hw',
  },
  {
    name: 'Recipe API with MongoDB (Express, Mongoose, first database app)',
    code: 'https://github.com/RickRieger/homework-practice-mongodb',
  },
  {
    name: 'Product and User API with MongoDB (Express, Mongoose, bcrypt passwords)',
    code: 'https://github.com/RickRieger/product-practice-mongodb',
  },
  {
    name: 'Suggestion Box API with MongoDB (Express, Mongoose)',
    code: 'https://github.com/RickRieger/backend-api',
  },
  {
    name: 'Sign-up and Login API, commented line by line (Express, MongoDB, bcrypt, JWT)',
    code: 'https://github.com/RickRieger/commented-work',
  },
  {
    name: 'Todo App in React, saving to my own API (live: GitHub Pages + Render + MongoDB Atlas)',
    url: 'https://rickrieger.github.io/react-intro/',
    code: 'https://github.com/RickRieger/react-intro',
  },
  {
    name: 'Todo API behind the React todo app (Express, MongoDB, hosted on Render)',
    code: 'https://github.com/RickRieger/todo-backend',
  },
  {
    name: 'Intro React App: my first React page (components, state and props)',
    url: 'https://rickrieger.github.io/intro-react-app/',
    code: 'https://github.com/RickRieger/intro-react-app',
  },
  {
    name: 'React App, Explained: class todo app with my notes on state, props and lifecycle',
    url: 'https://rickrieger.github.io/react-app-explained/',
    code: 'https://github.com/RickRieger/react-app-explained',
  },
  {
    name: 'React Rebuild: a counter I rebuilt on my own after class',
    url: 'https://rickrieger.github.io/react-rebuild/',
    code: 'https://github.com/RickRieger/react-rebuild',
  },
  {
    name: 'React Imager: photo viewer with thumbnails, random, back and forward',
    url: 'https://rickrieger.github.io/react-imager/',
    code: 'https://github.com/RickRieger/react-imager',
  },
];

// ---------------------------------------------------------------------
// Contact (form sends through Formspree)
// ---------------------------------------------------------------------
const contact = {
  title: 'Get in Touch',
  pitch:
    "Thanks for stopping by. Whether it's a project, a role, or just talking shop about cloud and business software, I'd like to hear from you.",
  formspreeUrl: 'https://formspree.io/f/mlezdedd',
  emailSubjectPrefix: '[Portfolio]',
  copyright: 'Rick Rieger',
};

const social = {
  github: 'https://github.com/RickRieger',
  linkedin: 'https://www.linkedin.com/in/rick-rieger/',
  facebook: 'https://www.facebook.com/rick.rieger.167',
  twitter: 'https://twitter.com/rickrieger36251',
  instagram: 'https://www.instagram.com/rickrieger/',
  resume: 'https://rieger-bucket.s3.amazonaws.com/Rick_Rieger.pdf',
};

export {
  animation,
  hero,
  about,
  experience,
  skills,
  cloud,
  projectsSection,
  fullStackTitle,
  projects,
  frontEndTitle,
  miscellaneous,
  exercises,
  exercisesTitle,
  exercisesSubtitle,
  contact,
  social,
};
