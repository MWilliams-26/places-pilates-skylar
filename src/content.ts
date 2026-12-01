/*
 * Site copy and data: draft copy for Skylar's review.
 * Facts come from Skylar's own public materials (see docs/RESEARCH.md) and
 * the documents she shared on Google Drive in November 2026.
 * Anything unconfirmed is shown as a visible placeholder, never invented.
 */

export const links = {
  instagram: 'https://www.instagram.com/placespilates/',
  email: 'placespilates@gmail.com',
};

/**
 * Real posts from @placespilates, shown as posted with their captions.
 * Mockup use only: Skylar must approve every photo before public launch
 * (docs/ASSETS.md).
 */
export const instagramPosts = [
  {
    id: 'Dd4zqNAFLVq',
    image: '/images/ig/post-face-behind-places.webp',
    alt: 'Skylar on a mat holding a small ball, with the text: allow me to reintroduce myself, founder of Places, Pilates',
    caption: 'the face behind Places, i can’t wait to see you in the studio!!',
    kind: 'carousel',
  },
  {
    id: 'DWm1ZbrlLCq',
    image: '/images/ig/skylar-founding-day.webp',
    alt: 'Skylar taking a mirror selfie at home, holding her new LLC binder',
    caption: 'allow me reintroduce myself🤍 hi! i’m skylar! ✨OFFICIAL✨ FOUNDER',
    kind: 'carousel',
  },
  {
    id: 'Ddjx56AFLwG',
    image: '/images/ig/skylar-studio.webp',
    alt: 'Skylar taking a mirror selfie in a reformer studio',
    caption: 'the many stages of my career… one thing that’s always stayed. my love of people. my love of movement.',
    kind: 'carousel',
  },
  {
    id: 'Daobm5_h56F',
    image: '/images/ig/post-better-together.webp',
    alt: 'Graphic: Pilates is Better Together, bring a friend, receive a discount',
    caption: 'building community one friend at a time 🤍',
    kind: 'photo',
  },
  {
    id: 'DaxtDWZhm6K',
    image: '/images/ig/post-midday-movement.webp',
    alt: 'Skylar at the barre in a mirrored studio, with the text: midday movement between clients and classes',
    caption: 'movement doesn’t have to take long, be fancy, or take up any extra brain space',
    kind: 'reel',
  },
  {
    id: 'DdxIPShBLLH',
    image: '/images/ig/post-class-schedule.webp',
    alt: 'The Places, Pilates weekly class schedule graphic',
    caption: 'weekly class schedule 🥰✨ can’t wait to move with you!!!',
    kind: 'photo',
  },
  {
    id: 'DeeQM0KzfUa',
    image: '/images/ig/post-day-in-life.webp',
    alt: 'Skylar putting her hair up in a mirror, with the text: spend the day with me as a freelance Pilates instructor in NYC',
    caption: 'summer day as a freelance Pilates Instructor🤍',
    kind: 'reel',
  },
  {
    id: 'Dej6S-slMvp',
    image: '/images/ig/post-hot-takes.webp',
    alt: 'Skylar mid-laugh, with the text: hills i will die on as a pilates instructor',
    caption: 'hot takes or just lukewarm?? What are some of your fitness/movement hills?',
    kind: 'carousel',
  },
] as const;

/**
 * Contact form topics. The chosen topic starts the email subject, so Skylar
 * sees what a message is about before she opens it. Link to one with
 * contactHref('rental').
 */
export const contactTopics = [
  { id: 'classes', label: 'Classes & memberships' },
  { id: 'presale', label: 'Presale membership' },
  { id: 'private', label: 'Private sessions' },
  { id: 'rental', label: 'Renting the studio' },
  { id: 'other', label: 'Something else' },
] as const;

export const contactHref = (topic?: (typeof contactTopics)[number]['id']) => `/contact${topic ? `?topic=${topic}` : ''}#message`;

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Classes', href: '/classes' },
  { label: 'Schedule', href: '/book' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Studio', href: '/studio' },
  { label: 'Community', href: '/community' },
  { label: 'Contact', href: '/contact' },
];

export type ClassFormat = {
  id: string;
  name: string;
  kind: 'Reformer' | 'Mat';
  /** null until Skylar confirms class lengths. */
  duration: string | null;
  summary: string;
  goodFor: string;
};

/**
 * The studio's class styles, from Skylar's "Class Memberships" doc (Drive, November 2026).
 * Names are hers; summaries and "good for" are draft copy for her review.
 */
export const classFormats: ClassFormat[] = [
  {
    id: 'reformer',
    name: 'Reformer',
    kind: 'Reformer',
    duration: null,
    summary: 'The signature class: a full-body session on the reformer, with springs and straps building strength from the center out.',
    goodFor: 'Anyone who wants a balanced, full-body Pilates class.',
  },
  {
    id: 'restorative-reformer',
    name: 'Restorative Reformer',
    kind: 'Reformer',
    duration: null,
    summary: 'A slower reformer class for mobility, stretching, and recovery.',
    goodFor: 'Recovery days, heavy show weeks, and bodies that need a reset.',
  },
  {
    id: 'reformer-strength',
    name: 'Reformer Strength',
    kind: 'Reformer',
    duration: null,
    summary: 'A reformer class with the focus on strength: heavier springs and more challenging sequences.',
    goodFor: 'Building strength and stamina for the work your body does every day.',
  },
  {
    id: 'mat-cardio',
    name: 'Mat Cardio',
    kind: 'Mat',
    duration: null,
    summary: 'Mat Pilates with the pace turned up, to get your heart rate going.',
    goodFor: 'Stamina, and a sweat with no machines involved.',
  },
  {
    id: 'classic-mat',
    name: 'Classic Mat Pilates',
    kind: 'Mat',
    duration: null,
    summary: 'The classical mat repertoire: core strength, control, and alignment.',
    goodFor: 'Learning the foundations, or going back to them.',
  },
];

export type Price = { name: string; price: string; note?: string };

/** Studio memberships and packs, from Skylar's "Class Memberships" doc (Drive, November 2026). */
export const pricing: { group: string; lede: string; items: Price[] }[] = [
  {
    group: 'Presale membership',
    lede: 'Limited time, before opening. Monthly, or pay in full for a year.',
    items: [
      { name: '4 classes a month', price: '$132/mo', note: 'or $1,560 for the year ($130/mo)' },
      { name: '8 classes a month', price: '$232/mo', note: 'or $2,748 for the year ($229/mo)' },
      { name: 'Unlimited', price: '$299/mo', note: 'or $3,540 for the year ($295/mo)' },
    ],
  },
  {
    group: 'Membership',
    lede: 'Regular monthly rates, once the studio opens.',
    items: [
      { name: '4 classes a month', price: '$140/mo' },
      { name: '8 classes a month', price: '$264/mo' },
      { name: 'Unlimited', price: '$330/mo' },
    ],
  },
  {
    group: 'Drop-ins & packs',
    lede: 'Pay as you go, or save with a pack.',
    items: [
      { name: 'Intro offer', price: '2-for-1', note: 'One-time purchase' },
      { name: 'Single class', price: '$50' },
      { name: '5 classes', price: '$225' },
      { name: '10 classes', price: '$400' },
      { name: '25 classes', price: '$750' },
    ],
  },
];

/** Studio facts, from Skylar's renter policies and rental agreement (Drive, November 2026). */
export const studio = {
  hours: '6am–10pm, 7 days a week',
};
