export interface IllustrationWork {
  id: string;
  src: string;
}

export interface RobloxWork {
  id: string;
  title: string;
  description: string;
  images: string[];
}

export const PROFILE = {
  name: 'YoggySothhers',
  tagline: 'Hype Moments & Aura illustrator',
  greeting: 'Hello! I am a freelance artist and developer from the Philippines.',
  intro:
    'For illustrations, I mainly specialize in dark, gothic, atmospheric pieces of all sizes. On the development side, I build frameworks and core systems for Roblox games.',
  email: 'LunalaPrism@gmail.com',
  twitter: {
    handle: '@YoghySothy_0',
    url: 'https://x.com/YoghySothy_0',
  },
  tiktok: {
    handle: '@sothyyyoggers',
    url: 'https://www.tiktok.com/@sothyyyoggers',
  },
  bannerSrc: '/assets/Profile/Banner.png',
  pfpSrc: '/assets/Profile/PFP.jpg',
} as const;

export const ILLUSTRATIONS: IllustrationWork[] = [
  {id: 'work-01', src: '/assets/Illustrations/Untitled415_20261122173346.png'},
  {id: 'work-02', src: '/assets/Illustrations/Untitled397_20261122173728.png'},
  {id: 'work-03', src: '/assets/Illustrations/Untitled383_20261122173901.png'},
  {id: 'work-04', src: '/assets/Illustrations/Untitled392.png'},
  {id: 'work-05', src: '/assets/Illustrations/Untitled246.png'},
  {id: 'work-06', src: '/assets/Illustrations/Untitled23_Restored2.png'},
  {id: 'work-07', src: '/assets/Illustrations/Untitled158_3.png'},
  {id: 'work-08', src: '/assets/Illustrations/Untitled155_3.png'},
];

export const ROBLOX_WORKS: RobloxWork[] = [
  {
    id: 'rbx-astar',
    title: 'A* Tower Defense Path Generator',
    description:
      'An algorithm built to generate unique, dynamic paths for a tower defense game using A* pathfinding.',
    images: ['/assets/Development/PathAlgo.png'],
  },
  {
    id: 'rbx-fighter',
    title: 'Platform Fighter Frameworks',
    description:
      'Modular combat and movement frameworks designed for Roblox platform fighter games.',
    images: ['/assets/Development/Platfigh1.png', '/assets/Development/Platfigh2.png'],
  },
  {
    id: 'rbx-ships',
    title: 'Ship Procedural Generation',
    description:
      'A procedural generation system for assembling varied ship layouts and structures dynamically.',
    images: ['/assets/Development/ProceduralShip.png'],
  },
  {
    id: 'rbx-animation',
    title: '3D Animation (Moon Animator)',
    description:
      '3D character and combat animation work created using the Moon Animator plugin.',
    images: ['/assets/Development/AnimatingSS.png'],
  },
];
