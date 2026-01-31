
import { Game } from './types';

export const GAMES: Game[] = [
  {
    id: 'trampoline-main',
    name: 'Main Jump Arena',
    description: 'Erode\'s largest interconnected trampoline grid with wall-to-wall bouncing madness.',
    ageRange: '4+',
    duration: '60 Mins',
    difficulty: 'Easy',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    price: 499
  },
  {
    id: 'ninja-warrior',
    name: 'Ninja Course',
    description: 'Test your strength, balance, and agility in our custom-built elite obstacle course.',
    ageRange: '10+',
    duration: '60 Mins',
    difficulty: 'Extreme',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    price: 599
  },
  {
    id: 'foam-pit',
    name: 'Giant Foam Pit',
    description: 'Leap from heights into a soft cloud of thousands of foam cubes. Pure joy.',
    ageRange: 'All Ages',
    duration: '30 Mins',
    difficulty: 'Easy',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    price: 349
  },
  {
    id: 'slam-dunk',
    name: 'Bouncy Basketball',
    description: 'Dunk like a pro with trampoline-assisted jumps. Jordan who?',
    ageRange: '6+',
    duration: '45 Mins',
    difficulty: 'Medium',
    imageUrl: 'https://picsum.photos/800/600?random=4',
    price: 449
  },
  {
    id: 'dodgeball',
    name: 'Extreme Dodgeball',
    description: 'The classic game, amplified. Dodge, dip, dive, duck, and dodge while flying.',
    ageRange: '8+',
    duration: '45 Mins',
    difficulty: 'Hard',
    imageUrl: 'https://picsum.photos/800/600?random=5',
    price: 499
  },
  {
    id: 'wall-climb',
    name: 'The Vertigo Wall',
    description: 'Climb high and fall safe. Integrated rock climbing with trampoline landing.',
    ageRange: '6+',
    duration: '60 Mins',
    difficulty: 'Hard',
    imageUrl: 'https://picsum.photos/800/600?random=6',
    price: 549
  },
  {
    id: 'toddler-zone',
    name: 'Toddler Paradise',
    description: 'A safe, padded wonderland for our smallest jumpers to explore freely.',
    ageRange: '1-4',
    duration: '90 Mins',
    difficulty: 'Easy',
    imageUrl: 'https://picsum.photos/800/600?random=7',
    price: 299
  },
  {
    id: 'vr-arena',
    name: 'Hyper VR Quest',
    description: 'Enter the metaverse. Full-body VR experience while on a trampoline.',
    ageRange: '12+',
    duration: '20 Mins',
    difficulty: 'Medium',
    imageUrl: 'https://picsum.photos/800/600?random=8',
    price: 699
  },
  {
    id: 'arcade-hub',
    name: 'Retro Arcade',
    description: 'Classic gaming meet future tech. High-octane arcade racing and more.',
    ageRange: 'All Ages',
    duration: 'Unlimited',
    difficulty: 'Easy',
    imageUrl: 'https://picsum.photos/800/600?random=9',
    price: 399
  },
  {
    id: 'zipline',
    name: 'Sky Glider',
    description: 'Fly across the entire arena from 20 feet above. The ultimate view.',
    ageRange: '10+',
    duration: '15 Mins',
    difficulty: 'Medium',
    imageUrl: 'https://picsum.photos/800/600?random=10',
    price: 449
  }
];

export const TIME_SLOTS = [
  '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM',
  '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'
];
