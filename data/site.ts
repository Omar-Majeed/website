export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Deals', href: '/deals' },
  { label: 'About', href: '/about' },
  { label: 'Visit Us', href: '/visit' },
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
  locationId: 'chester-hill',
  name: 'Philliez Chester Hill',
  address: '188 Waldron Road, Chester Hill NSW 2162',
  phone: '+61 2 9644 6661',
  timezone: 'Australia/Sydney',
  mapsUrl: 'https://maps.app.goo.gl/R1x3223ehDxtvvtk8?g_st=iwb',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=188+Waldron+Rd,+Chester+Hill+NSW+2162',
  googleRating: '3.9',
  googleReviewCount: '672+',
  services: ['Dine in', 'Takeaway', 'Delivery'],
  hours: [
    { day: 'Monday', opens: '11:00', closes: '02:00', closesNextDay: true },
    { day: 'Tuesday', opens: '11:00', closes: '02:00', closesNextDay: true },
    { day: 'Wednesday', opens: '11:00', closes: '02:00', closesNextDay: true },
    { day: 'Thursday', opens: '11:00', closes: '02:00', closesNextDay: true },
    { day: 'Friday', opens: '11:00', closes: '03:30', closesNextDay: true },
    { day: 'Saturday', opens: '11:00', closes: '03:30', closesNextDay: true },
    { day: 'Sunday', opens: '11:00', closes: '03:30', closesNextDay: true },
  ],
  hoursNote: 'Public opening hours can change on holidays. Check Google Maps or call before making a special trip.',
} as const;
