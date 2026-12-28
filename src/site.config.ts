// Every site-wide setting lives here. Pick a content set with `variant`, or set SITE_VARIANT when you build.
// SITE_URL and BASE_PATH override `url` and the base path, which is handy for hosting a demo in a subfolder.

export type Variant = 'general' | 'dispensary';
export type Link = { label: string; href: string };
export type Hours = { days: string; hours: string };
export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
export type OpeningHours = { dayOfWeek: Day[]; opens: string; closes: string };

const variant: Variant = process.env.SITE_VARIANT === 'dispensary' ? 'dispensary' : 'general';

const shared = {
  url: process.env.SITE_URL || 'https://example.com',
  locale: 'en-US',
  // The shop's time zone. The hours strip at the top of every page uses it to say whether you're open right now.
  timeZone: 'America/Detroit',
  // The logo lives in src/assets/brand/logo.svg. `ink` is the name's color and `paper` the page's. On dark grounds the
  // name turns paper, and any mark color listed in `onDark` swaps (Deli Green parts go cream). Change them if your logo
  // uses different colors.
  brand: { ink: '#111111', paper: '#f3ece0', onDark: { '#0f4d3a': '#f3ece0' } as Record<string, string> },
  // The footer credit. Set `credit: false` to hide it.
  credit: { label: 'Theme by Doobie', href: 'https://heydoobie.com/themes/corner-store/' } as
    | { label: string; href: string }
    | false,
  social: [{ label: 'Instagram', href: 'https://instagram.com/' }] as Link[],
};

const general = {
  ...shared,
  variant: 'general' as const,
  name: 'Square Deal',
  titleSuffix: 'Square Deal',
  description:
    'Square Deal is a neighborhood deli and corner market at Main and Fifth in Lindell, with a coffee counter, breakfast until 11, sandwiches made to order, and a few shelves of good groceries.',
  tagline: 'A neighborhood deli and corner market with a coffee counter, at Main and Fifth since 1961.',
  nav: [
    { label: 'Menu', href: '/menu/' },
    { label: 'Order Ahead', href: '/order/' },
    { label: 'About', href: '/about/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'Visit', href: '/visit/' },
  ] as Link[],
  cta: { label: 'Order Ahead', href: '/order/' } as Link,
  // The link on the right of the hours strip.
  pickup: { label: 'Main and Fifth', href: '/visit/' } as Link,
  address: { street: '401 Main Street', city: 'Lindell', region: 'MI', postalCode: '48600', country: 'US' },
  corner: 'At the corner of Main and Fifth',
  geo: { lat: 42.7335, lng: -84.5553 },
  phone: '(517) 555-0161',
  email: 'hello@example.com',
  hours: [
    { days: 'Monday to Friday', hours: '7 AM to 7 PM' },
    { days: 'Saturday', hours: '8 AM to 6 PM' },
    { days: 'Sunday', hours: '8 AM to 3 PM' },
  ] as Hours[],
  // The same hours for search engines and the hours strip. Times are 24-hour.
  openingHours: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '19:00' },
    { dayOfWeek: ['Saturday'], opens: '08:00', closes: '18:00' },
    { dayOfWeek: ['Sunday'], opens: '08:00', closes: '15:00' },
  ] as OpeningHours[],
  priceRange: '$',
  servesCuisine: ['Deli', 'Sandwiches', 'Breakfast', 'Coffee'],
  // Where the Order Ahead buttons go. Point it at your online ordering page (Toast, Square, ChowNow) or keep the phone.
  orderLink: 'tel:+15175550161',
  // Where catering requests go. A form link works too.
  cateringLink: 'mailto:hello@example.com?subject=Catering',
  blog: { path: '/journal/', name: 'Journal', back: 'All Journal Posts' },
  // The closing band shown above the footer when a page doesn't set its own.
  close: {
    title: 'Order Ahead, Skip the Line',
    text: 'Call it in or order online, and your sandwich is wrapped and waiting at the pickup shelf by the door.',
    primary: { label: 'Order Ahead', href: '/order/' } as Link,
    secondary: { label: 'See the Menu', href: '/menu/' } as Link,
  },
  switches: { ageGate: false, complianceFooter: false },
};

const dispensary = {
  ...shared,
  variant: 'dispensary' as const,
  name: 'Square Deal',
  titleSuffix: 'Square Deal',
  description:
    'Square Deal is a neighborhood dispensary with two shops in Lindell, on Main Street and on Elm. Flower, edibles, and pre-rolls from licensed growers, ready for pickup in minutes.',
  tagline: 'A neighborhood dispensary with two shops in Lindell, one on Main Street and one on Elm.',
  nav: [
    { label: 'Shop', href: '/shop/' },
    { label: 'Deals', href: '/deals/' },
    { label: 'Locations', href: '/locations/' },
    { label: 'Learn', href: '/learn/' },
    { label: 'About', href: '/about/' },
  ] as Link[],
  cta: { label: 'Shop the Menu', href: '/shop/' } as Link,
  pickup: { label: 'Pickup at Main Street', href: '/locations/' } as Link,
  address: { street: '1214 Main Street', city: 'Lindell', region: 'MI', postalCode: '48600', country: 'US' },
  corner: 'At the corner of Main and Oak',
  geo: { lat: 42.7361, lng: -84.5521 },
  phone: '(517) 555-0184',
  email: 'hello@example.com',
  hours: [
    { days: 'Monday to Saturday', hours: '9 AM to 9 PM' },
    { days: 'Sunday', hours: '10 AM to 6 PM' },
  ] as Hours[],
  // The Main Street shop's hours, for the hours strip. Each shop's own hours live in src/content/locations.json.
  openingHours: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '21:00' },
    { dayOfWeek: ['Sunday'], opens: '10:00', closes: '18:00' },
  ] as OpeningHours[],
  priceRange: '$$',
  blog: { path: '/learn/', name: 'Learn', back: 'All Guides' },
  close: {
    title: 'Order Ahead for Pickup',
    text: 'Browse the menu, pick a shop and a time, and skip the line. Bring a valid ID that shows you’re 21 or older.',
    primary: { label: 'Shop the Menu', href: '/shop/' } as Link,
    secondary: { label: 'Find a Store', href: '/locations/' } as Link,
  },
  switches: { ageGate: true, complianceFooter: true },
  // Paste the embed snippet from Dutchie, Dispense, Treez, Sweed, or Jane here. Leave it empty to show the setup note.
  menu: {
    embed: '',
    // Category tiles link here. {category} becomes flower, pre-rolls, and so on. Match it to your provider's links.
    categoryHref: '/shop/?category={category}',
  },
  compliance: {
    license: 'License No. AU-R-000000',
    note: 'For adults 21 and older. Bring a valid government ID.',
    warning:
      'Cannabis products are for use only by adults 21 and older. Keep out of reach of children and pets. Do not drive or operate machinery while using cannabis. Consumption may impair concentration, coordination, and judgment.',
  },
};

export const site = variant === 'dispensary' ? dispensary : general;
export type Site = typeof general | typeof dispensary;
export { general as generalSite, dispensary as dispensarySite };
