export type FeaturedProduct = {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  imagePosition: string;
  tag: string;
};

export const featuredProducts: FeaturedProduct[] = [
  {
    id: 'philly-cheese-steak',
    name: 'Philly Cheese Steak',
    price: '$16',
    description:
      'Steak, grilled green peppers, grilled onions, American cheese and your choice of signature sauce.',
    image: '/assets/products/philly-cheese-steak-enhanced.webp',
    imagePosition: 'center',
    tag: 'The original',
  },
  {
    id: 'juicy-lucy',
    name: 'Juicy Lucy',
    price: '$14',
    description:
      'A cheese-infused double beef patty with pickles, lettuce, diced onions and BBQ.',
    image: '/assets/products/juicy-lucy-enhanced.webp',
    imagePosition: 'center',
    tag: 'Cheese inside',
  },
  {
    id: 'pulled-beef-n-gravy-fries',
    name: "Pulled Beef 'N' Gravy Fries",
    price: '$14',
    description:
      'French fries loaded with slow-cooked pulled beef brisket, American cheese and rich sauce.',
    image: '/assets/products/pulled-beef-gravy-fries-enhanced.webp',
    imagePosition: 'center',
    tag: 'Loaded',
  },
  {
    id: 'philly-chicken-ribs',
    name: 'Philly Chicken Ribs',
    price: 'From $8',
    description:
      'Five, ten or twenty pieces with your choice of Smoky BBQ, chilli or Philly Special.',
    image: '/assets/products/philly-chicken-ribs-enhanced.webp',
    imagePosition: 'center',
    tag: 'Crowd favourite',
  },
  {
    id: 'magic-mushrooms',
    name: 'Magic Mushrooms',
    price: 'From $7',
    description:
      'A signature side available in small or large—built for sharing, if you feel generous.',
    image: '/assets/products/magic-mushrooms-enhanced.webp',
    imagePosition: 'center',
    tag: 'Signature side',
  },
];

export const sauces = [
  {
    name: 'Philly Sauce',
    price: '$2',
    heat: 72,
    accent: '#ef1845',
    flavour: 'Creamy, punchy and unmistakably spicy.',
    pairing: 'Philly Cheese Steak',
  },
  {
    name: 'Mac Daddy',
    price: '$2',
    heat: 18,
    accent: '#ffc21b',
    flavour: 'Smooth, tangy and made for stacked burgers.',
    pairing: 'Juicy Lucy',
  },
  {
    name: 'Smoky West BBQ',
    price: '$2',
    heat: 25,
    accent: '#a85b34',
    flavour: 'Deep smoke and sweetness for ribs and beef.',
    pairing: 'Philly Chicken Ribs',
  },
  {
    name: 'Cheese Sauce',
    price: '$3',
    heat: 5,
    accent: '#ff9f12',
    flavour: 'Rich, warm and ready to turn anything into a loaded feed.',
    pairing: 'Loaded Fries',
  },
] as const;

export const menuRanges = [
  { name: 'Cheesesteaks', count: '8 choices', image: '/assets/menu/menu-8.jpg' },
  { name: 'Classic Burgers', count: '7 builds', image: '/assets/menu/menu-3.jpg' },
  { name: 'Signature Burgers', count: '9 builds', image: '/assets/menu/menu-9.jpg' },
  { name: 'Premium Burgers', count: '7 builds', image: '/assets/menu/menu-4.jpg' },
  { name: 'American Hot Dogs', count: '5 dogs', image: '/assets/menu/menu-2.jpg' },
  { name: 'Loaded Fries', count: '4 loaded', image: '/assets/menu/menu-5.jpg' },
  { name: 'Sides & Platters', count: 'Made to share', image: '/assets/menu/menu-6.jpg' },
  { name: "Shake 'N' Bake", count: 'Sweet finish', image: '/assets/menu/menu-11.jpg' },
] as const;

export const reviews = [
  {
    name: 'Hanifah Amin',
    copy: 'Outstanding hospitality and halal food! Great for a late night feed.',
    meta: '5 stars · Google review',
  },
  {
    name: 'Abdullah Al Mamun',
    copy: 'The food was amazing, especially the steak.',
    meta: '5 stars · Google review',
  },
  {
    name: 'Abdulrahman Kayal',
    copy: 'Great food and very nice drinks.',
    meta: '5 stars · Google review',
  },
] as const;
