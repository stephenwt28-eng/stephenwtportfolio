export const projects = [
  {
    id: 'cat-food',
    title: 'RA&A Cat Food Delivery',
    shortDesc: 'Customizable cat food delivery subscription app with personalized meal plans.',
    fullDesc: 'A full-stack subscription app where users create accounts (dummy data), customize cat food orders by selecting meats, vegetables, supplements, container type, and delivery frequency. Includes a simulated credit card checkout and the ability to revisit and edit existing plans. Click here to create your own kitty concoction today!',
        tech: ['React', 'Vite'],
    status: 'complete',
    thumbnail: '/images/cat-food-app-thumbnail.png',
    features: [
      'User registration and login',
      'Customizable meal builder (meats, vegetables, supplements)',
      'Container type selection',
      'Delivery frequency picker',
      'Dummy credit card checkout form',
      'Plan editing after order placement'
    ],
    liveUrl: 'https://cat-food-delivery.vercel.app/',
    linkText: 'Click here'
  },
  {
    id: 'vision-manager',
    title: 'VisionManager',
    shortDesc: 'Optical management system with Supabase integration.',
    fullDesc: 'Ditch the paperwork and modernize your optical retail operations. Engineered with Next.js and a robust Supabase backend, VisionManager is a full-stack management platform built specifically for the real day-to-day workflow of a busy optical shop. It eliminates physical paper trails by centralizing customer management, digital service envelopes, staff tracking, and analytics into a single, lightning-fast dashboard. Click here for optical management excellence!',
    tech: ['Next.js', 'Supabase', 'Tailwind CSS'],
    status: 'complete',
    thumbnail: '/images/vision-manager-thumbnail.png',
    features: [
      'Supabase database integration',
      'Optical business management',
      'In development — features being finalized'
    ],
    liveUrl: 'https://visionmanager-red.vercel.app/',
    linkText: 'Click here'
  },
  {
    id: 'learning-tracker',
    title: 'Learning Tracker',
    shortDesc: 'A private dashboard where the user tracks learning topics, progress, and confidence.',
    fullDesc: 'A full-stack learning tracker built with Next.js and Supabase. Users register, log in, and manage their own learning entries — tracking topics, categories, status (Not Started/Learning/Practicing/Completed), confidence level (Low/Medium/High), notes, and study dates. Each user only sees their own data via Row Level Security. Click here if you want to stay on top of your game with a brand-new regimen to keep you grounded!',
    tech: ['Next.js', 'Supabase', 'Tailwind CSS'],
    status: 'complete',
    thumbnail: '/images/learningtracker_thumbnail.png',
    features: [
      'User registration and login with Supabase Auth',
      'Create learning entries with topic, category, status, confidence, notes, and study date',
      'List all learning entries for the logged-in user',
      'Edit and update existing entries',
      'Delete entries',
      'Row Level Security — each user only sees their own data',
      'Protected dashboard with session management'
    ],
    liveUrl: 'https://learning-tracker-ten-nu.vercel.app/',
    linkText: 'Click here'
  },
  {
    id: 'salazars-pro-finishes',
    title: "Salazar's Pro Finishes",
    shortDesc: 'Coming soon.',
    fullDesc: 'Coming soon.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    status: 'coming-soon',
    thumbnail: '/images/salazarsprofinishes_thumbnail.png',
    features: [
      'Coming soon.'
    ]
  },
  {
    id: 'untitled-project',
    title: 'Untitled Project',
    shortDesc: 'Coming soon.',
    fullDesc: 'Coming soon.',
    tech: [],
    status: 'coming-soon',
    thumbnail: '/images/callingme_ifeelitcoursingthroughtheinside.png',
    features: [
      'Coming soon.'
    ]
  },
  {
    id: 'hand-of-fall-music',
    title: 'Hand of Fall',
    shortDesc: 'Discography and music site for Hand of Fall, an instrumental metal project.',
    fullDesc: "A discography and music site for Hand of Fall, an instrumental metal project blending thall metal, black metal, horror soundtracks, dark ambient, and video game music. The project is written and produced by my twin brother Daniel Tobin, with me contributing songwriting more recently. The site has dedicated pages for every album, EP, and single, a video gallery, an about page, and a contact form. Click here to listen.",
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    status: 'complete',
    thumbnail: '',
    features: [
      'Dynamic release pages for every album, EP, and single',
      'Video gallery page',
      'Contact form powered by Resend',
      'Custom typography and dark, atmospheric visual design matching the project\'s tone',
      'Album cover art optimized at build time with sharp'
    ],
    liveUrl: 'https://hand-of-fall-music.vercel.app/',
    linkText: 'Click here'
  }
];
