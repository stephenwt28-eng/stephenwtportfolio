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
    id: 'hand-of-fall-music',
    title: 'Hand of Fall',
    shortDesc: 'Discography and music site for Hand of Fall, an instrumental metal project.',
    fullDesc: "A discography and music site for Hand of Fall, an instrumental metal project blending thall metal, black metal, horror soundtracks, dark ambient, and video game music. The project is written and produced by my twin brother Daniel Tobin, with me contributing songwriting more recently. The site has dedicated pages for every album, EP, and single, a video gallery, an about page, and a contact form. Click here to listen.",
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    status: 'complete',
    thumbnail: '/images/hand-of-fall-thumbnail.jpeg',
    thumbnailPosition: '38% 30%',
    features: [
      'Dynamic release pages for every album, EP, and single',
      'Video gallery page',
      'Contact form powered by Resend',
      'Custom typography and dark, atmospheric visual design matching the project\'s tone',
      'Album cover art optimized at build time with sharp'
    ],
    liveUrl: 'https://hand-of-fall-music.vercel.app/',
    linkText: 'Click here'
  },
  {
    id: 'salazars-pro-finishes',
    title: "Salazar's Pro Finishes",
    shortDesc: 'Marketing site for a San Diego painting and finishing business.',
    fullDesc: "A marketing site for Salazar's Pro Finishes, a painting and finishing business in San Diego, CA specializing in kitchen cabinet finishes, outdoor woodwork, and furniture. I worked solo as designer and developer, from the initial client meeting through design and build — a sliding photo hero on the home page, dedicated service galleries with a full-screen lightbox, and a navy/black/white brand palette set in Playfair Display and Inter per the client's request. Click here to see it live.",
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    status: 'complete',
    thumbnail: '/images/salazarsprofinishes_thumbnail.png',
    features: [
      'Auto-sliding home hero with one photo per service category, dot controls, and a reduced-motion fallback',
      'Service galleries (Kitchens, Outdoors, Furniture) with a sliding lightbox, keyboard controls, and touch-friendly navigation',
      'Custom navy/black/white brand palette with Playfair Display and Inter typography',
      'Responsive layout with a mobile menu',
      'Node + sharp script to convert client photos into optimized WebP images',
      'Schema.org structured data for local search visibility',
      'All business info centralized in one data file for easy client updates'
    ],
    liveUrl: 'https://salazars-pro-finishes.vercel.app/',
    linkText: 'Click here'
  },
  {
    id: '211-monroe',
    title: '211 Monroe',
    shortDesc: 'A community website for a trailer park, suggested by my aunt.',
    fullDesc: "A community website for 211 Monroe, a trailer park community — a project my aunt suggested I take on. It's early in development, with the site and its features still taking shape.",
    tech: [],
    status: 'development',
    thumbnail: '/images/callingme_ifeelitcoursingthroughtheinside.png',
    features: [
      'Feature set still being defined as the build progresses'
    ]
  }
];
