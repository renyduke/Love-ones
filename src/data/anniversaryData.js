/**
 * 38 Months of Love — Editable Content & Memories Configuration
 * -------------------------------------------------------------
 * You can easily edit your love letter, captions, and add more
 * photos to the gallery right here!
 */

export const ANNIVERSARY_META = {
  monthsCount: 38,
  heroTitle: '38 Months With You ❤️',
  heroSubtitle:
    "Every moment, every memory, and every little thing about us is something I'll always treasure.",
  milestoneLabel: '3 Years • 2 Months • Countless Memories',
  introTeaser: 'I have something special for you...',
  introButton: 'Open Your Surprise ❤️',
};

export const LOVE_LETTER = {
  heading: 'A Little Letter For You',
  salutation: 'To my favorite person,',
  paragraphs: [
    '38 months. It might just be a number to others, but to me, it represents thousands of memories, countless smiles, little arguments, beautiful moments, and all the reasons why I continue choosing you.',
    "Thank you for being part of my life. Thank you for every laugh, every hug, every moment, and every memory we've created together.",
    'I know that we are not perfect, and our journey will not always be easy, but I want you to know that I am grateful to have you by my side.',
    'If I could choose again, I would still choose you.',
  ],
  closing: 'Happy 38th Monthsary, my love. ❤️',
  signature: 'Forever Yours',
};

/**
 * Memory Gallery Items
 * --------------------
 * To add your own photos later:
 * 1. Place your image files inside `src/assets/` (e.g., `memory-1.jpg`).
 * 2. Import them at the top of this file: `import memory1 from '../assets/memory-1.jpg';`
 * 3. Set `image: memory1` on any card below, or add new objects to the array!
 */
export const MEMORY_ITEMS = [
  {
    id: 'memory-1',
    title: 'Our Favorite Park Walk',
    date: 'Chapter I',
    caption:
      'Sunlit afternoons, quiet laughter, and your smile that makes every ordinary day feel unforgettable.',
    image: null, // Replace `null` with an imported photo from src/assets/
    palette: ['#590D22', '#A4133C', '#2B0812'],
    accent: '#FFB3C6',
    icon: 'sparkles',
  },
  {
    id: 'memory-2',
    title: 'Late Night Conversations',
    date: 'Chapter II',
    caption:
      'Talking about everything and nothing until we lose track of time — still my favorite place to be.',
    image: null,
    palette: ['#3A0A1B', '#7A1130', '#1B070E'],
    accent: '#FFE5EC',
    icon: 'moon',
  },
  {
    id: 'memory-3',
    title: 'Little Adventures Together',
    date: 'Chapter III',
    caption:
      'Every new place we explore becomes a favorite memory simply because I get to see it with you.',
    image: null,
    palette: ['#4D0E24', '#8F1638', '#1F0810'],
    accent: '#FFB3C6',
    icon: 'compass',
  },
  {
    id: 'memory-4',
    title: 'Quiet Comforts & Warm Hugs',
    date: 'Chapter IV',
    caption:
      'On the busiest and hardest days, one hug from you is enough to make the whole world feel peaceful again.',
    image: null,
    palette: ['#590D22', '#6E102B', '#18070C'],
    accent: '#FFE5EC',
    icon: 'heart',
  },
  {
    id: 'memory-5',
    title: 'Our Silly Moments',
    date: 'Chapter V',
    caption:
      'The inside jokes, the peace signs, and the candid laughs nobody else quite understands.',
    image: null,
    palette: ['#440A1E', '#A4133C', '#200710'],
    accent: '#FFB3C6',
    icon: 'camera',
  },
  {
    id: 'memory-6',
    title: 'More Chapters Waiting',
    date: 'Month 38 & Beyond',
    caption:
      'A space reserved for all the future snapshots, milestones, and dreams we have yet to capture.',
    image: null,
    palette: ['#340817', '#78102E', '#140A0E'],
    accent: '#FFE5EC',
    icon: 'infinity',
  },
];

export const FINAL_SURPRISE = {
  leadMessage:
    "Here's to more memories, more laughter, more adventures, and more months together.",
  celebrationTitle: 'Happy 38th Monthsary, My Love! ❤️',
  buttonLabel: 'One More Thing... ❤️',
  secretMessage:
    'Thank you for being my favorite chapter. I love you, always.',
};
