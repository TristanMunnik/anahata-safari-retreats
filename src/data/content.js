// All site copy and image paths live here. Text is taken word for word from
// https://anahatasafariretreats.com/ (fetched 2026-11-25). Unknown values are `null` with a TODO,
// and components skip `null` fields.
//
// Images: `name` and `widths` match the files `npm run images` writes to /public/images
// (e.g. kenya-600.webp). `width` and `height` are the largest file's size. Alt text describes what's
// visible in each photo. Update it whenever a photo changes.

export const site = {
  name: 'Anahata Safari Retreats',
  // Round logo in the footer, shown next to the business name, so its alt text is empty to avoid reading the name twice.
  logo: { name: 'logo', widths: [96, 192], width: 192, height: 192, alt: '' },
  // Script logo in the nav, with transparent backgrounds: light (white) over the hero photo, dark on the cream nav.
  // It *is* the business name there, so its alt text is the name.
  scriptLogos: {
    light: { name: 'logo-script-light', widths: [450, 900], width: 900, height: 420, alt: 'Anahata Safari Retreats' },
    dark: { name: 'logo-script-dark', widths: [450, 900], width: 900, height: 420, alt: 'Anahata Safari Retreats' },
  },
  calendlyUrl: 'https://calendly.com/info-46333',
  ctaLabel: 'Book a free discovery call',
  privacyPolicyUrl: 'https://anahatasafariretreats.com/privacy-policy/',
}

export const navLinks = [
  { id: 'destinations', label: 'Destinations' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'packages', label: 'Packages' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  heading: 'Planning exceptional safari retreats for you!',
  subheading:
    'Experience the serenity and beauty of a safari retreat in East Africa. All-inclusive retreat planning services for yoga teachers and wellness professionals.',
  // Slides in order. The first is free-licensed (Unsplash) and committed. The rest are licensed stock photos
  // generated locally by `npm run images`.
  images: [
    {
      // Photo: Catherine Merlin on Unsplash (Unsplash License).
      name: 'hero',
      widths: [800, 1600, 2400],
      width: 2400,
      height: 1598,
      alt: 'An acacia tree silhouetted against an orange sky over open savanna',
    },
    {
      name: 'slide-balloons',
      widths: [800, 1600, 2400],
      width: 2400,
      height: 1350,
      alt: 'Hot-air balloons drifting over a winding river and open plains at sunrise',
    },
    {
      name: 'slide-acacia-sunset',
      widths: [800, 1600, 2400],
      width: 2400,
      height: 1602,
      alt: 'A lone acacia tree beside a winding dirt track under a fiery red and orange sky',
    },
    {
      name: 'slide-savanna-view',
      widths: [800, 1600, 2400],
      width: 2400,
      height: 1602,
      alt: 'A woman in a sun hat sits on a rocky outcrop looking out over acacia trees and the open savanna',
    },
  ],
}

export const destinationsSection = {
  heading: 'Destinations',
  intro:
    'With its diverse landscapes, geographical wonders, abundant wildlife viewing and rich cultural experiences, East Africa is one of the most magical destinations in the world to visit. Whether you want to combine your safari retreat with active adventures, unique experiences or pure relaxation, the below destinations have it all!',
}

export const destinations = [
  {
    id: 'tanzania',
    name: 'Tanzania',
    image: {
      name: 'tanzania',
      widths: [600, 1200],
      width: 1200,
      height: 800,
      alt: 'A safari vehicle on a red dirt road beside a herd of zebras, with cloud-covered green hills behind',
    },
    description:
      'One of Africa’s most beautiful destinations. Tanzania is home to natural highlights, including the great wildebeest migration, Mt. Kilimanjaro, Ngorongoro crater and the Serengeti.',
    highlights: [
      'See the Big 5 on safari in Tanzania’s unspoilt national parks and reserves.',
      'Serengeti National Park and the great wildebeest migration.',
      'Ngorongoro Conservation Area and the famous volcanic Ngorongoro Crater.',
      'Mount Kilimanjaro.',
      'Beautiful white sand beaches and historic Stone Town of Zanzibar.',
      'Cultural experiences with Maasai, Datoga and Hadzabe tribes.',
    ],
    bestTime:
      'June to August is the best time for a safari in Tanzania. The spectacular Mara River crossing occurs June-July and drier weather means more wildlife around waterholes. That said, the Great Migration swirls around the Serengeti outside these months; you just have to follow its course. June-August is cooler too – ideal months for avoiding the harsh heat. January-February brings fewer vehicles and greener landscapes after the short rains. You’ll see baby wildebeest… and more predators. Heavy rain showers in March, April and May can cause travel disruption and many lodges in the remote south close.',
    tripLength:
      'Tanzania is an extensive country with so much to see and do. A minimum of 7 - 10 days is suggested for a safari experience and longer if you want to combine more national parks, a trek up Kilimanjaro or relaxing on the beaches of Zanzibar to end off your stay.',
  },
  {
    id: 'kenya',
    name: 'Kenya',
    image: {
      name: 'kenya',
      widths: [600, 1200],
      width: 1200,
      height: 849,
      alt: 'Three giraffes in golden grass with snow-capped Mount Kilimanjaro in the background',
    },
    description:
      'Magical Kenya is home to some of the most beautiful reserves and natural parks such as the Masai Mara and offers a number of unique wildlife and cultural experiences.',
    highlights: [
      'See the Big 5 on safari in Kenya’s unspoilt national parks and reserves.',
      'Masai Mara National Reserve and the great wildebeest migration (July - October).',
      'View large herds of elephants and epic views of Mount Kilimanjaro in Amboseli National Park.',
      'Lake Nakuru National Park, famous for its huge flocks of pink flamingos.',
      'Beautiful white sand beaches along the Kenyan coastline.',
      'Cultural experiences with Maasai and Samburu tribes.',
    ],
    bestTime:
      "One of the best times to visit Kenya is from July to September, during the country's dry season, which also coincides with the Great Migration of wildebeest and zebra. The rainy seasons are also good times to travel, as there are fewer visitors and you can admire the striking emerald vegetation.",
    tripLength:
      "Kenya is an excellent place to holiday in Africa, especially for safari-goers. A minimum of 7 - 10 days is recommended for you to experience the country's healthy national park and conservancy presence with loads of wildlife, mixed with possible cultural experiences, beach relaxation, and active excursions.",
  },
  {
    id: 'uganda',
    name: 'Uganda',
    image: {
      name: 'uganda',
      widths: [600, 1200],
      width: 1200,
      height: 800,
      alt: 'A trekker watches a silverback mountain gorilla sitting in dense green forest',
    },
    description:
      'The “Pearl of Africa” is probably one of Africa’s best-kept secrets, famous for its large populations of mountain gorillas, rolling terrain, and plentiful wildlife.',
    highlights: [
      'Trek with the endangered mountain gorillas in Bwindi Impenetrable National Park.',
      'See the tree climbing lions and cruise along the Kazinga Channel in Queen Elizabeth National Park.',
      'Go white water rafting in Jinja, Uganda’s outdoor adventure centre.',
      'Track habituated chimpanzees in Kibale Forest National Park.',
      'Take in the splendor of Murchison Falls.',
      'Track white rhino on foot in Ziwa Rhino Sanctuary.',
    ],
    bestTime:
      'The best time to visit Uganda is during its two dry seasons: between December and February, and between June and August, when conditions are particularly good for trekking to see mountain gorillas and chimpanzees. Game spotting in national parks is also good at this time, as well as between February and March.',
    tripLength:
      'With 5 days in Uganda, travelers should prioritize visiting the gorillas. You can visit Bwindi for two days of gorilla trekking, plus a boat trip and safari in Queen Elizabeth National Park. In ten days, you can start with a Murchison Falls National Park safari and a Nile Delta boat trip, continue to Kibale Forest for chimpanzee trekking and more safari time in Queen Elizabeth, and cap it off with the gorillas of Bwindi. Two weeks is equally easy to fill—add a visit to Jinja for whitewater rafting and two days in the Kidepo Valley.',
  },
  {
    id: 'rwanda',
    name: 'Rwanda',
    image: {
      name: 'rwanda',
      widths: [600, 1200],
      width: 1200,
      height: 800,
      alt: 'A baby mountain gorilla clinging to a thin tree stem in the forest',
    },
    description:
      'Rwanda is known as the Land of a Thousand Hills and has many hidden treasures and wildlife encounters to offer, including trekking with the rare mountain gorillas.',
    highlights: [
      'Trek with the endangered mountain gorillas in Volcanoes National Park.',
      'See the Big 5 in Akagera National Park.',
      'Visit the Rwanda Genocide Memorial in Kigali.',
      'Explore Nyungwe Rainforest and search for resident chimpanzees.',
      'Relax along the picturesque shores of Lake Kivu.',
    ],
    bestTime:
      'The best time to visit Rwanda is usually in the dry seasons in June-September and December-early February. That said, most visitors travel to Rwanda to see gorillas, and so the best time is often whenever you can get a highly in-demand permit. Don’t be put off by the rainy season in Rwanda, either. The shorter rains in November and longer rains from March to May will give you the forests, lakes and mountains all to yourself.',
    tripLength:
      'With 5 days in Rwanda, travelers should prioritize visiting the gorillas. Head straight to Volcanoes National Park for two days of gorilla trekking, and spend the last half of your trip in Nyungwe Forest for a canopy walk and chimpanzee trek. In ten days, you can start with a game drive and boat cruise in Akagera National Park, continue to Nyungwe and Volcanoes parks for chimpanzee and gorilla tracking, and end in Gisenyi with a Lake Kivu boat cruise. Two weeks is equally easy to fill—add a visit to Buhanga Eco Park, observe golden and colobus monkeys, and enjoy guided city tours in Kigali and Kibuye.',
  },
]

// Transcribed from the "Why Choose Us" image on the live site.
export const whyChooseUs = {
  heading: 'Why Choose Us?',
  // Background photo behind the cards: decorative. Photo: Rafael Peier on Unsplash (Unsplash License).
  background: { name: 'free-lodge-dusk', widths: [800, 1600, 2400], width: 2400, height: 1601, alt: '', decorative: true },
  problemsHeading: 'Does this sound like you?',
  solutionsHeading: 'Skip to the fun part',
  pairs: [
    {
      problem:
        'You’ve been dreaming of running a retreat for a while and you are ready to create an incredible experience for your clients, BUT…you have no clue where to even begin with the planning!',
      solution:
        'Our team will create an exclusive tailor-made retreat package designed specifically to your vision, turning your dream retreat into a reality.',
    },
    {
      problem:
        'You feel overwhelmed and frustrated with all of the information and logistics that go into planning a successful retreat.',
      solution:
        'We handle it all. We plan and organise all retreat logistics; including accommodation, transport, meals, activities and more!',
    },
    {
      problem:
        'You didn’t realise how much time and effort is involved in planning a retreat and you’re struggling to juggle everything around your full-time job and family commitments.',
      solution:
        'We get it, you’re busy! We are here to take the hassle off your hands and create more time for you to focus on your ultimate passion. Our signature retreat is perfect for you!',
    },
    {
      problem:
        'You’re concerned that running a retreat will be a large financial commitment and you’re scared of losing money!',
      solution:
        'Our team will offer you the perfect budget and pricing strategy, allowing you to create a successful retreat.',
    },
    {
      problem:
        'Feeling bored and burnt out with your current offerings and in need of inspiration to create more exciting services?',
      solution:
        'Adding a transformational retreat to your service offerings can be incredibly rewarding, allowing you to connect with your clients on a whole new level. Our team will create an exceptional and transformative retreat for you.',
    },
    {
      problem:
        'You’re worried that you will have too much to handle and won’t have the energy to deeply connect with your clients during the retreat.',
      solution:
        'We offer exclusive on-site execution & coordination during the retreat, so that you can show up confidently, relaxed and fully open to connect with your clients.',
    },
  ],
}

export const packagesSection = {
  heading: 'Packages',
  intro:
    'Specializing in tailor-made, luxurious safari retreats, in East Africa. Adding a transformational retreat to your service offerings can be incredibly rewarding. Our team will create an exceptional and transformative retreat for you.',
}

// Packages intentionally have no prices. Pricing is discussed on the discovery call.
// Features use the full lists from the live site's "Read More" pop-ups.
// A feature is either a string or { text, items } for a nested list.
const logistics = {
  text: 'Coordination of all retreat travel logistics:',
  items: [
    'Accommodation & venue sourcing',
    'Transportation - airport transfers, road transfers to venues, local flights (if needed)',
    'VIP airport meet & greet assistance (optional)',
    'Meal planning',
    'Activity & excursion planning',
    'Customised & exclusive itinerary planning',
    'Daily agenda planning',
    'Covid entry requirement information',
  ],
}

const planningFeatures = [
  'Liaising with all suppliers',
  'Negotiating competitive rates',
  'Contract negotiation',
  'Gift bag sourcing',
  'Budget & pricing strategy planning',
  'Guidance on retreat ticket pricing',
  'Customised action plan and deadline reminders',
  'Marketing & communication support',
]

export const packages = [
  {
    id: 'standard',
    name: 'Standard Retreat Package',
    subtitle: 'Retreat Planning Only',
    badge: null,
    featuresIntro: 'This package includes:',
    features: [
      logistics,
      ...planningFeatures,
      'Full-service guest relations prior to the retreat',
      'Virtual support during your retreat',
    ],
  },
  {
    id: 'signature',
    name: 'Signature Retreat Package',
    subtitle: 'Full Service Retreat Planning & Execution',
    badge: 'Most Popular',
    featuresIntro: 'This package includes:',
    features: [
      logistics,
      ...planningFeatures,
      'Full-service guest relations prior to and during the retreat',
      'On-site execution & coordinating with suppliers',
      'Welcoming participants',
      'Venue setup',
      '1:1 personal support & assistance',
    ],
  },
]

export const howItWorks = {
  heading: 'How It Works',
  // Background photo behind text: decorative, so its alt text is empty (screen readers skip it).
  background: { name: 'bg-yoga-hills', widths: [800, 1600, 2400], width: 2400, height: 1203, alt: '', decorative: true },
  // The live intro repeated copy from the Hero and Why Choose Us sections, so it was removed.
  intro: null,
  steps: [
    { icon: 'calendar', text: 'Schedule your FREE 30 minute discovery call' },
    {
      icon: 'brain',
      text: 'We’ll discuss your perfect/dream retreat and how we can help you bring your vision to life.',
    },
    {
      icon: 'checklist',
      text: 'Our team will create an exclusive, tailor-made retreat specific to YOUR vision. We’ll handle all the logistics from sourcing the perfect venue, dealing with suppliers, booking activities, and more!',
    },
    {
      icon: 'clipboard',
      text: 'Voila! You receive your magical retreat all planned and ready to set in motion, hassle-free.',
    },
    {
      icon: 'travel',
      text: 'Now for the fun part - the actual retreat! You show up confident and ready to host an unforgettable and exceptional experience for your clients.',
    },
  ],
}

export const testimonialsSection = {
  heading: 'Testimonials',
  subheading: 'Feedback we love from our clients',
  // Background photo behind the quotes: decorative. Photo: David Clode on Unsplash (Unsplash License).
  background: { name: 'free-savanna', widths: [800, 1600, 2400], width: 2400, height: 1608, alt: '', decorative: true },
}

export const testimonials = [
  {
    name: 'Ricardo',
    location: 'USA',
    quote:
      'Just wanted to say a big thank you for organizing a superb retreat for us. It was perfect from start to finish! We will be in touch again to book our next retreat with you. Can’t recommend having a retreat planner enough!',
  },
  {
    name: 'Kirsten Lee',
    location: 'USA',
    quote:
      'This was a retreat offering of a lifetime, your planning, secret tips, accommodation recommendations, maps, etc. all added up to a fantastic experience. We opted for the signature retreat planning package and can’t recommend it enough. Hassle free all the way through, from start to finish. Thank you.',
  },
  {
    name: 'Carina Scott',
    location: 'USA',
    quote:
      'Thank you for everything, the Anahata team made us feel at ease with the retreat planning. We definitely would be booking for a follow up trip in the coming few months. This is a great addition to my yoga offerings.',
  },
]

export const about = {
  heading: 'About Us & our commitment to you',
  paragraphs: [
    'We are based in the beautiful picturesque city called Cape Town, South Africa. Our head office is based here where we plan bespoke and magical safari retreats in East Africa, namely Tanzania, Kenya, Uganda and Rwanda – some of the most popular safari destinations in Africa.',
    'We are two besties who’ve been friends for more than 20 years and both equally passionate for travel and more so organizing the most luxurious, exclusive, relaxing, energising, adventurous, calm, retreats for our clients.',
    'By mitigating the stress and hassle of not having to deal with the planning, it frees up more space and energy for you to focus on your zone of genius – creating engaging and impactful yoga and wellness offerings for your clients.',
  ],
  image: {
    name: 'about',
    widths: [600, 1000],
    width: 1000,
    height: 1200,
    alt: 'A woman meditating cross-legged in the grass at sunset, her hand resting in a mudra',
  },
}

export const contact = {
  heading: 'Connect With Us',
  subheading: 'Not quite finding what you are looking for?',
  intro:
    'Get in touch with us for a more customised and personal retreat planning experience and we’ll create a package that provides the support you need to plan and execute an unforgettable retreat for your clients.',
  email: 'bliss@anahatasafariretreats.com',
  phone: { display: '072 697 3639', href: 'tel:+27726973639' },
  instagram: {
    handle: '@anahatasafariretreats',
    url: 'https://instagram.com/anahatasafariretreats',
  },
  formHeading: 'Send us an enquiry',
  // Background photo behind the section: decorative, so its alt text is empty.
  background: { name: 'bg-elephants', widths: [800, 1600, 2400], width: 2400, height: 906, alt: '', decorative: true },
}
