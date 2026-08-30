export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Deals', href: '/#deals' },
  { label: 'About', href: '/#about' },
  { label: 'Visit Us', href: '/#visit' },
] as const;

export const menuCategories = [
  'Cheesesteaks',
  'Burgers',
  'Hot Dogs',
  'Loaded Fries',
  'Chicken Ribs',
  'Sides',
  'Shakes',
] as const;

export const business = {
  name: 'Philliez Chester Hill',
  address: '188 Waldron Road, Chester Hill NSW 2162',
  phone: '+61 2 9644 6661',
  googleRating: '3.9',
  googleReviewCount: '672+',
} as const;
