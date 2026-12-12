import * as THREE from 'three';
import type { InspectInfo, ZoneLabelSpec } from '../types/scene.ts';

export const mbogaInfo: InspectInfo = {
  id: 'mboga',
  badge: 'SHOP 01: FRUIT & GREENS',
  title: 'Mama Mboga Fresh Fruits',
  est: 'Est. 2009',
  body: 'Wholesale crates of watermelon and mango show up before six. Everything gets stacked by hand, cardboard prices change whenever market rates shift, and the cut watermelon slices rarely last past ten.',
  funFactLabel: 'Corner gossip:',
  funFact: "Word is she saves the sweetest mangoes at the back for people who don't haggle hard."
};

export const fantaInfo: InspectInfo = {
  id: 'fanta',
  badge: 'SHOP 02: SODA KIOSK',
  title: 'Mama Moraa Fanta Kiosk',
  est: 'Est. 2012',
  body: 'An orange kiosk along the stone path with a closed metal side door and a wide serving window. Regulars call out their bottle size before they even reach the counter, and an old tyre on the roof stops the mabati from rattling when wind or rain hits sideways.'
};

export const cokeInfo: InspectInfo = {
  id: 'coke',
  badge: 'SHOP 03: ELEVATED KIOSK',
  title: 'Jumbo Coca-Cola Kiosk',
  est: 'Est. 2014',
  body: 'Raised up on a timber platform so the counter sits higher than the yard. Four spare timber steps lead to the side door, and a tyre weighs down the roof sheets.',
  funFactLabel: 'Word around:',
  funFact: 'Nobody planned four steps, those were just the planks lying around that day.'
};

export const gasShopInfo: InspectInfo = {
  id: 'gas',
  badge: 'SHOP 04: LPG & KOKO DEPOT',
  title: 'KOKO Upishi Smart Gas Depot',
  est: 'Est. 2007',
  body: 'Rows of 6kg and 13kg cylinders sit ready for swaps, right where people end up rushing when gas runs out halfway through cooking. The price board changes so often the paint barely dries.'
};

export const dukaInfo: InspectInfo = {
  id: 'duka',
  badge: 'SHOP 05: NEIGHBORHOOD DUKA',
  title: 'Baraka Mini Duka & Provisions',
  est: 'Est. 1998',
  body: 'Everyday basics like unga, sugar, milk, and soap. Things get passed through the gap in the steel grille while daily prices sit posted out front.',
  funFactLabel: 'Known fact:',
  funFact: 'Half the customers show up right after realizing they forgot something for dinner.'
};

export const waterInfo: InspectInfo = {
  id: 'water',
  badge: 'UTILITY: COMMUNITY WATER',
  title: 'JoJo Water Tank & Tap Stand',
  body: 'Two black ribbed tanks on a braced timber tower, filled once a week. Down below, the tap stand has a stone slab base and stepping slabs where neighbours set jerrycans and catch up while water runs.',
  funFactLabel: 'Rumor:',
  funFact:
    'Someone supposedly tried to jump the jerrycan line once and got lectured for twenty minutes.'
};

export const toiletInfo: InspectInfo = {
  id: 'toilet',
  badge: 'SANITATION: PUBLIC WASHROOMS',
  title: 'Public Toilet Block',
  body: 'Two mabati cubicles tucked near the far back right edge away from the water point. Neighbours share a cleaning rota, and the doors get fresh paint every December right before the holiday crowd rolls in.'
};

export const mayaiInfo: InspectInfo = {
  id: 'mayai',
  badge: 'STREET VENDOR: EGGS & KACHUMBARI',
  title: 'Mayai Boilo Cart',
  body: 'A three wheeled cart for quick stops with boiled eggs in the glass box, kachumbari chopped fresh on the spot, and a bright purple umbrella overhead.',
  funFactLabel: 'Corner gossip:',
  funFact:
    "People say an old regular left that purple umbrella behind on purpose so the cart wouldn't bake in the sun."
};

export const allStructures: InspectInfo[] = [
  mbogaInfo,
  fantaInfo,
  cokeInfo,
  mayaiInfo,
  gasShopInfo,
  dukaInfo,
  waterInfo,
  toiletInfo
];

export const zoneLabelSpecs: ZoneLabelSpec[] = [
  {
    id: 'mboga',
    text: 'Mama Mboga Fruits',
    color: '#2d7a47',
    pos: new THREE.Vector3(-4.85, 3.65, 1.85),
    info: mbogaInfo
  },
  {
    id: 'fanta',
    text: 'Mama Moraa Fanta',
    color: '#e55812',
    pos: new THREE.Vector3(-0.75, 3.6, 0.92),
    info: fantaInfo
  },
  {
    id: 'coke',
    text: 'Jumbo Coca-Cola',
    color: '#c81d25',
    pos: new THREE.Vector3(3.85, 4.75, 0.45),
    info: cokeInfo
  },
  {
    id: 'mayai',
    text: 'Mayai Boilo Cart',
    color: '#6b21a8',
    pos: new THREE.Vector3(3.55, 2.85, 3.65),
    info: mayaiInfo
  },
  {
    id: 'gas',
    text: 'KOKO Gas Depot',
    color: '#25638a',
    pos: new THREE.Vector3(-5.25, 3.65, -4.45),
    info: gasShopInfo
  },
  {
    id: 'duka',
    text: 'Baraka Mini Duka',
    color: '#1b5735',
    pos: new THREE.Vector3(0.65, 3.55, -4.65),
    info: dukaInfo
  },
  {
    id: 'water',
    text: 'JoJo Water Point',
    color: '#2c3e50',
    pos: new THREE.Vector3(6.85, 4.35, -2.35),
    info: waterInfo
  },
  {
    id: 'toilet',
    text: 'Public Washrooms',
    color: '#374151',
    pos: new THREE.Vector3(9.25, 3.15, -6.35),
    info: toiletInfo
  }
];

export const fieldNoteSpecs: Array<{ text: string; pos: THREE.Vector3 }> = [
  {
    text: 'Old tyres holding down the mabati whenever the wind picks up',
    pos: new THREE.Vector3(3.85, 4.25, 0.15)
  },
  {
    text: 'Repurposed oil drums where people sit late afternoon',
    pos: new THREE.Vector3(-1.75, 1.05, 3.95)
  },
  {
    text: '6kg and 13kg gas cylinders lined up for swaps',
    pos: new THREE.Vector3(-5.05, 1.85, -5.85)
  },
  {
    text: 'Stone slab tap stand where jerrycans wait their turn',
    pos: new THREE.Vector3(6.85, 3.15, -1.15)
  },
  {
    text: 'Fruit crates and greens stacked before the sun gets harsh',
    pos: new THREE.Vector3(-4.85, 2.25, 2.45)
  },
  {
    text: 'A boda boda parked next to the egg cart between rides',
    pos: new THREE.Vector3(3.55, 1.85, 3.65)
  }
];
