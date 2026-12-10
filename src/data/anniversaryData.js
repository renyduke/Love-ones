/**
 * 38 Months of Love — Editable Content & Memories Configuration
 * -------------------------------------------------------------
 * You can easily edit your love letter, captions, and add more
 * photos to the gallery right here!
 */

import park1 from '../assets/chapter1/park-1.jpg';
import park2 from '../assets/chapter1/park-2.jpg';
import park3 from '../assets/chapter1/park-3.jpg';
import park4 from '../assets/chapter1/park-4.jpg';
import park5 from '../assets/chapter1/park-5.jpg';
import park6 from '../assets/chapter1/park-6.jpg';
import night1 from '../assets/chapter2/night-1.jpg';
import night2 from '../assets/chapter2/night-2.jpg';
import night3 from '../assets/chapter2/night-3.jpg';
import night4 from '../assets/chapter2/night-4.jpg';
import night5 from '../assets/chapter2/night-5.jpg';
import night6 from '../assets/chapter2/night-6.jpg';
import adventure1 from '../assets/chapter3/adventure-1.jpg';
import adventure2 from '../assets/chapter3/adventure-2.jpg';
import adventure3 from '../assets/chapter3/adventure-3.jpg';
import adventure4 from '../assets/chapter3/adventure-4.jpg';
import adventure5 from '../assets/chapter3/adventure-5.jpg';
import adventure6 from '../assets/chapter3/adventure-6.jpg';
import adventure7 from '../assets/chapter3/adventure-7.jpg';
import hug1 from '../assets/chapter4/hug-1.jpg';
import hug2 from '../assets/chapter4/hug-2.jpg';
import hug3 from '../assets/chapter4/hug-3.jpg';
import hug4 from '../assets/chapter4/hug-4.jpg';
import silly1 from '../assets/chapter5/silly-1.jpg';
import silly2 from '../assets/chapter5/silly-2.jpg';
import silly3 from '../assets/chapter5/silly-3.jpg';
import silly4 from '../assets/chapter5/silly-4.jpg';
import silly5 from '../assets/chapter5/silly-5.jpg';
import silly6 from '../assets/chapter5/silly-6.jpg';
import milestone1 from '../assets/chapter6/milestone-1.jpg';
import milestone2 from '../assets/chapter6/milestone-2.jpg';
import milestone3 from '../assets/chapter6/milestone-3.jpg';
import milestone4 from '../assets/chapter6/milestone-4.jpg';
import milestone5 from '../assets/chapter6/milestone-5.jpg';
import milestone6 from '../assets/chapter6/milestone-6.jpg';
import milestone7 from '../assets/chapter6/milestone-7.jpg';
import milestone8 from '../assets/chapter6/milestone-8.jpg';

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
      'Sunlight afternoons, quiet laughter, and your smile that makes every ordinary day feel unforgettable.',
    image: park1,
    slides: [
      {
        src: park1,
        alt: 'Standing together by the wooden fence under the giant tree',
        objectPosition: 'center 32%',
      },
      {
        src: park2,
        alt: 'Sitting together on the park bench smiling',
        objectPosition: 'center 22%',
      },
      {
        src: park3,
        alt: 'Smiling close together in the park',
        objectPosition: 'center 25%',
      },
      {
        src: park4,
        alt: 'Playful candid moment in the sunny park',
        objectPosition: 'center 22%',
      },
      {
        src: park5,
        alt: 'Walking side by side along the grassy path',
        objectPosition: 'center 45%',
      },
      {
        src: park6,
        alt: 'Strolling along the stone garden path surrounded by greenery',
        objectPosition: 'center 42%',
      },
    ],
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
    image: night1,
    slides: [
      {
        src: night1,
        alt: 'Sitting close together watching the waterfront lights at night',
        objectPosition: 'center 62%',
      },
      {
        src: night2,
        alt: 'Making a heart together with our hands at night',
        objectPosition: 'center 46%',
      },
      {
        src: night3,
        alt: 'Late night video call together at 11:49',
        objectPosition: 'center 30%',
      },
      {
        src: night4,
        alt: 'Cozy black and white selfie together',
        objectPosition: 'center 35%',
      },
      {
        src: night5,
        alt: 'Playful nighttime selfie with floating hearts',
        objectPosition: 'center 58%',
      },
      {
        src: night6,
        alt: 'Resting side by side under the night sky',
        objectPosition: 'center 45%',
      },
    ],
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
    image: adventure1,
    slides: [
      {
        src: adventure1,
        alt: 'Standing together in the sunlit plaza on a day out',
        objectPosition: 'center 52%',
      },
      {
        src: adventure2,
        alt: 'Sitting together on the grass under the trees',
        objectPosition: 'center 42%',
      },
      {
        src: adventure3,
        alt: 'Smiling together in a warm outdoor hug',
        objectPosition: 'center 44%',
      },
      {
        src: adventure4,
        alt: 'Hanging out together with playful peace signs',
        objectPosition: 'center center',
      },
      {
        src: adventure5,
        alt: 'Matching white sneakers walking side by side',
        objectPosition: 'center center',
      },
      {
        src: adventure6,
        alt: 'Resting together on the park bench',
        objectPosition: 'center 24%',
      },
      {
        src: adventure7,
        alt: 'Smiling together by the wooden fence',
        objectPosition: 'center 26%',
      },
    ],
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
    image: hug1,
    slides: [
      {
        src: hug1,
        alt: 'A warm hug together outdoors',
        objectPosition: 'center 25%',
      },
      {
        src: hug2,
        alt: 'A sweet kiss under the twinkling garden lights',
        objectPosition: 'center 52%',
      },
      {
        src: hug3,
        alt: 'Resting close together beneath the glowing arch of lights',
        objectPosition: 'center 52%',
      },
      {
        src: hug4,
        alt: 'Cozy nighttime selfie together by the water',
        objectPosition: 'center 35%',
      },
    ],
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
    image: silly1,
    slides: [
      {
        src: silly1,
        alt: 'Playful cheek squish under the park tree',
        objectPosition: 'center 52%',
      },
      {
        src: silly2,
        alt: 'Matching white sunglasses making a heart together',
        objectPosition: 'center 46%',
      },
      {
        src: silly3,
        alt: 'Cute polaroid-style selfie with a playful pout',
        objectPosition: 'center 42%',
      },
      {
        src: silly4,
        alt: 'Goofy outdoor smiles together',
        objectPosition: 'center 40%',
      },
      {
        src: silly5,
        alt: 'Peace sign and bright smiles by the wooden fence',
        objectPosition: 'center 28%',
      },
      {
        src: silly6,
        alt: 'Playful nighttime peek-a-boo selfie',
        objectPosition: 'center 35%',
      },
    ],
    palette: ['#440A1E', '#A4133C', '#200710'],
    accent: '#FFB3C6',
    icon: 'camera',
  },
  {
    id: 'memory-6',
    title: 'Milestones & Beyond',
    date: 'Chapter VI • Month 38 & Beyond',
    caption:
      "From graduations and holidays to every dream ahead — proud of everything we've achieved and excited for every chapter still to come.",
    image: milestone1,
    slides: [
      {
        src: milestone1,
        alt: 'Celebrating both our 2025 and 2026 graduations together',
        objectPosition: 'center center',
      },
      {
        src: milestone2,
        alt: 'Proud graduation day together with flowers and medals',
        objectPosition: 'center 34%',
      },
      {
        src: milestone3,
        alt: '2026 graduation selfie smiling together',
        objectPosition: 'center 25%',
      },
      {
        src: milestone4,
        alt: 'Sharing the graduation cap and proud smiles',
        objectPosition: 'center 38%',
      },
      {
        src: milestone5,
        alt: '2025 graduation day celebration selfie',
        objectPosition: 'center 32%',
      },
      {
        src: milestone6,
        alt: 'Smiling together for a studio portrait',
        objectPosition: 'center 36%',
      },
      {
        src: milestone7,
        alt: 'Standing together in front of sparkling Christmas lights',
        objectPosition: 'center 52%',
      },
      {
        src: milestone8,
        alt: 'Candid laugh together beneath the holiday lights',
        objectPosition: 'center 52%',
      },
    ],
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
