export type MenuTag =
  | 'beef'
  | 'chicken'
  | 'vegetarian'
  | 'spicy'
  | 'loaded'
  | 'sides'
  | 'sweet'
  | 'seafood'
  | 'kids';

export type MenuItem = {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  tags: MenuTag[];
  badge?: string;
};

export type MenuCategory = {
  id: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: 'red' | 'gold' | 'navy';
  items: MenuItem[];
  note?: string;
};

const image = (slug: string) => `/assets/menu-items/${slug}.jpg`;
const item = (
  id: string,
  name: string,
  price: string,
  description: string,
  tags: MenuTag[],
  badge?: string,
): MenuItem => ({ id, name, price, description, tags, badge, image: image(id) });

export const menuFilters: { label: string; value: 'all' | MenuTag }[] = [
  { label: 'Show everything', value: 'all' },
  { label: 'Beef', value: 'beef' },
  { label: 'Chicken', value: 'chicken' },
  { label: 'Vegetarian', value: 'vegetarian' },
  { label: 'Spicy', value: 'spicy' },
  { label: 'Loaded', value: 'loaded' },
  { label: 'Sides', value: 'sides' },
  { label: 'Sweet', value: 'sweet' },
  { label: 'Seafood', value: 'seafood' },
  { label: 'Kids', value: 'kids' },
];

export const menuCategories: MenuCategory[] = [
  {
    id: 'cheesesteaks',
    navLabel: 'Cheesesteaks',
    eyebrow: 'The main event',
    title: 'Cheesesteaks',
    description: 'Loaded rolls, grilled fillings and the signature Philly finish.',
    accent: 'gold',
    items: [
      item('philly-cheese-steak', 'Philly Cheese Steak', '$16', 'Steak, grilled green peppers, grilled onions, American cheese and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy'], 'Signature'),
      item('philly-chicken-cheese-steak', 'Philly Chicken Cheese Steak', '$15', 'Chicken breast, green peppers, grilled onions, shredded tasty cheese and Philly Sauce or Mac Daddy Sauce.', ['chicken', 'spicy']),
      item('mexican-cheese-steak', 'Mexican Cheese Steak', '$17', 'Steak, grilled green peppers, grilled onions, avocado, jalapeños, American cheese and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('southern-fried-cheese-steak', 'Southern Fried Cheese Steak', '$17', 'Southern-fried tenders, coleslaw, American cheese and Philly Sauce or sweet chilli sauce.', ['chicken', 'spicy']),
      item('pulled-beef-cheese-steak', 'Pulled Beef Cheese Steak', '$18', '24-hour slow-cooked beef brisket, coleslaw, American cheese and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('chicago-halloumi', 'Chicago Halloumi', '$17', 'Chicken breast, lettuce, tomato, avocado, halloumi cheese and Philly Sauce or Mac Daddy Sauce.', ['chicken', 'spicy']),
      item('rib-cheese-steak', 'Rib Cheese Steak', '$20', '24-hour slow-cooked beef ribs, coleslaw, American cheese and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('cheese-steak-box', 'Cheese Steak Box', '$20', 'Your choice of cheesesteak flavour, except Rib Cheese Steak, served over specially seasoned crinkle-cut fries.', ['beef', 'loaded'], 'Philliez exclusive'),
    ],
  },
  {
    id: 'signature-burgers',
    navLabel: 'Signature',
    eyebrow: 'Big Philliez energy',
    title: 'Signature burgers',
    description: 'The house favourites: stacked, sauced and impossible to ignore.',
    accent: 'red',
    items: [
      item('juicy-lucy', 'Juicy Lucy', '$14', 'Cheese-infused double beef patty, pickles, lettuce, diced onions, BBQ and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy'], 'Must try'),
      item('blt', 'BLT', '$14', 'Smash patty, beef rashers, egg, lettuce, tomato, onions, beetroot, American cheese, BBQ and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('double-double', 'Double Double', '$14', 'Smash patty, cheese, lettuce, tomato, onions, pickles, ketchup and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('fried-onion-burger', 'Fried Onion Burger', '$13', 'Shredded fried onions, smash patty, American cheese, pickles, mustard and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('butter-burger', 'Butter Burger', '$13', 'Butter, smash patty, grilled onions, pickles, American cheese and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('double-stacker', 'Double Stacker', '$14', 'Chicken breast, double cheese, lettuce, tomato and Philly Sauce or Mac Daddy Sauce.', ['chicken', 'spicy']),
      item('chicago-halloumi-burger', 'Chicago Halloumi Burger', '$13', 'Chicken breast, lettuce, tomato, halloumi cheese, avocado and Philly Sauce or Mac Daddy Sauce.', ['chicken', 'spicy']),
      item('chicken-deluxe', 'Chicken Deluxe', '$13', 'Chicken breast, egg, American cheese, lettuce, tomato and Philly Sauce or Mac Daddy Sauce.', ['chicken', 'spicy']),
      item('southern-fried-burger', 'Southern Fried Burger', '$13', 'Southern-fried chicken tenders, coleslaw, American cheese, Philly Sauce or Mac Daddy Sauce, and sweet chilli sauce.', ['chicken', 'spicy']),
    ],
  },
  {
    id: 'classic-burgers',
    navLabel: 'Classics',
    eyebrow: 'Choose your stack',
    title: 'Classic burgers',
    description: 'Single, double or triple builds for every level of hunger.',
    accent: 'navy',
    items: [
      item('american-cheese', 'American Cheese', 'Single $9 · Double $13 · Triple $17', 'Smash patty, diced onions, pickles, ketchup, American mustard, American cheese and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('chicken-and-cheese', 'Chicken & Cheese', 'Single $9 · Double $13 · Triple $17', 'Chicken breast, shredded cheese and Philly Sauce or Mac Daddy Sauce.', ['chicken', 'spicy']),
      item('philly-beef', 'Philly Beef', 'Single $10 · Double $14 · Triple $18', 'Smash patty, lettuce, onion, pickles, tomato, American cheese and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('philly-chicken', 'Philly Chicken', 'Single $10 · Double $14 · Triple $18', 'Chicken breast, lettuce, tomato and Philly Sauce or Mac Daddy Sauce.', ['chicken', 'spicy']),
      item('chicken-schnitty', 'Chicken Schnitty', 'Single $11 · Double $15 · Triple $19', 'Chicken-breast schnitzel, shredded tasty cheese, lettuce, tomato and Philly Sauce or Mac Daddy Sauce.', ['chicken', 'spicy']),
      item('philly-o-fish', 'Philly-O-Fish', 'Single $10 · Double $14', 'Fish fillet, American cheese, tartar sauce and Philly Sauce.', ['seafood', 'spicy']),
      item('veggie-burger', 'Veggie Burger', '$10', 'Veggie patty, lettuce, tomato, onions, pickles, halloumi cheese, avocado and Philly Sauce or Mac Daddy Sauce.', ['vegetarian', 'spicy']),
    ],
  },
  {
    id: 'premium-burgers',
    navLabel: 'Premium',
    eyebrow: 'Go all in',
    title: 'Premium burgers',
    description: 'The fully loaded end of the burger board.',
    accent: 'gold',
    items: [
      item('triple-bypass', 'Triple Bypass', '$18', 'Triple-stacked smash patties, American cheese, lettuce, pickles, BBQ and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy', 'loaded']),
      item('the-hat-trick', 'The Hat Trick', '$15', 'Smash patty, beef rashers, egg, lettuce, tomato, onions, pickles, BBQ and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('the-hawaiian', 'The Hawaiian', '$15', 'Smash patty, American cheese, lettuce, onion, pickles, pineapple, avocado, egg and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('crispy-chicken-blt-melt', 'Crispy Chicken BLT Melt', '$16', 'Southern-fried chicken tenders, beef rashers, egg, slaw, American cheese and Philly Sauce or sweet chilli sauce.', ['chicken', 'spicy', 'loaded']),
      item('chicken-royale', 'Chicken Royale', '$15', 'Chicken-breast fillet, beef rashers, egg, lettuce, tomato and Philly Sauce or Mac Daddy Sauce.', ['chicken', 'spicy']),
      item('pulled-beef', 'Pulled Beef', '$16', 'Slow-cooked pulled beef brisket, Smoky BBQ or chilli, American cheese, pickles, slaw and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('saucy-sally-rib', 'Saucy Sally Rib', '$18', 'Slow-cooked beef ribs, Smoky BBQ or chilli, double cheese, caramelised onions, pickles, slaw, Philly Sauce and Smoky BBQ Sauce.', ['beef', 'spicy', 'loaded']),
    ],
  },
  {
    id: 'hot-dogs',
    navLabel: 'Hot dogs',
    eyebrow: 'American inspired',
    title: 'Hot dogs',
    description: 'Beef frankfurts dressed five very different ways.',
    accent: 'red',
    items: [
      item('philly-dog', 'Philly Dog', '$10', 'Beef frankfurt, slaw, pickle relish, American cheese and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('new-york-dog', 'New York Dog', '$10', 'Beef frankfurt, onions, pickle relish, ketchup, mustard and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
      item('chicago-dog', 'Chicago Dog', '$12', 'Beef frankfurt, beef rashers, pickle relish, onions, lettuce, tomato, American cheese, ketchup, mustard and Philly Sauce.', ['beef', 'spicy', 'loaded']),
      item('mexican-chilli-cheese-dog', 'Mexican Chilli Cheese Dog', '$12', 'Beef frankfurt, minced-beef chilli, avocado, jalapeños, ketchup, mustard and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy', 'loaded']),
      item('pizza-dog', 'Pizza Dog', '$12', 'Beef frankfurt, pepperoni, American cheese, onions, pickles, ketchup, mustard and Philly Sauce or Mac Daddy Sauce.', ['beef', 'spicy']),
    ],
  },
  {
    id: 'loaded-fries',
    navLabel: 'Loaded fries',
    eyebrow: 'Forks recommended',
    title: 'Loaded fries',
    description: 'Fries under a serious amount of Philliez flavour.',
    accent: 'navy',
    note: 'Upgrade the base to waffle fries, curly fries or potato tots for $2.',
    items: [
      item('chilli-cheese-fries', 'Chilli Cheese Fries', '$8', 'French fries, signature chilli, shredded cheese, Cheese Sauce and Philly Sauce.', ['beef', 'spicy', 'loaded']),
      item('mexican-chilli-cheese-fries', 'Mexican Chilli Cheese Fries', '$12', 'French fries, minced beef, chilli, onions, shredded cheese, jalapeño, Cheese Sauce and Philly Sauce.', ['beef', 'spicy', 'loaded']),
      item('blt-loaded-fries', 'BLT Loaded Fries', '$12', 'French fries, beef pepperoni, onions, beef rashers, shredded cheese, marinara, Cheese Sauce and Philly Sauce.', ['beef', 'spicy', 'loaded']),
      item('pulled-beef-n-gravy-fries', "Pulled Beef 'N' Gravy Fries", '$14', 'French fries, slow-cooked pulled beef brisket, American cheese, Cheese Sauce and Philly Sauce.', ['beef', 'spicy', 'loaded'], 'Crowd favourite'),
    ],
  },
  {
    id: 'sides-platters',
    navLabel: 'Sides',
    eyebrow: 'Add something extra',
    title: 'Sides & platters',
    description: 'Crunchy classics, signature sides and shareable feeds.',
    accent: 'gold',
    items: [
      item('ultimate-sides-platter', 'Ultimate Sides Platter', '$30', 'Five chicken ribs, three Southern Fried Tenders, Magic Mushrooms, onion rings, fries, chips and a choice of sauce.', ['chicken', 'sides', 'loaded'], 'Made to share'),
      item('magic-mushrooms', 'Magic Mushrooms', 'Small $7 · Large $10', 'A Philliez signature side built for sharing—if you feel generous.', ['vegetarian', 'sides'], 'Signature'),
      item('philly-lamb-chops', 'Philly Lamb Chops', '2 pack $15 · 5 pack $32', 'Choice of Smoky BBQ or chilli, served with coleslaw.', ['beef', 'sides', 'spicy']),
      item('philly-tenders', 'Philly Tenders', '3 pack $8 · 5 pack $12', 'Southern-fried tenders with a crisp seasoned coating.', ['chicken', 'sides']),
      item('philly-chicken-ribs', 'Philly Chicken Ribs', '5 pack $8 · 10 pack $15 · 20 pack $25', 'Choice of Smoky BBQ, chilli or Philly Special.', ['chicken', 'sides', 'spicy']),
      item('onion-rings', 'Onion Rings', 'Regular $6.50 · Large $9', 'Crispy golden onion rings.', ['vegetarian', 'sides']),
      item('chicken-bites', 'Chicken Bites', '6 pack $5 · 10 pack $8', 'Bite-sized chicken in a seasoned coating.', ['chicken', 'sides']),
      item('chipotle-wedges', 'Chipotle Wedges', 'Regular $6.50 · Large $9', 'Seasoned potato wedges.', ['vegetarian', 'sides']),
      item('jalapeno-poppers', 'Jalapeño Poppers', '$7', 'Cream-cheese-infused jalapeño poppers coated in breadcrumbs.', ['vegetarian', 'sides', 'spicy']),
      item('mozzarella-sticks', 'Mozzarella Sticks', '$7', 'Mozzarella sticks coated in garlic-butter breading.', ['vegetarian', 'sides']),
      item('coleslaw', 'Coleslaw', '$4', 'Fresh crunchy slaw.', ['vegetarian', 'sides']),
      item('potato-tots', 'Potato Tots', 'Regular $6.50 · Large $8.50', 'Crispy bite-sized potato tots.', ['vegetarian', 'sides']),
      item('chips', 'Chips', 'Regular $5 · Large $8 · Family $12', 'Classic hot chips in three sizes.', ['vegetarian', 'sides']),
      item('sweet-potato-fries', 'Sweet Potato Fries', 'Regular $6.50 · Large $9', 'Crisp sweet potato fries.', ['vegetarian', 'sides']),
      item('curly-fries', 'Curly Fries', '$6', 'Specially coated and seasoned curly fries.', ['vegetarian', 'sides']),
      item('waffle-fries', 'Waffle Fries', '$6', 'Specially coated and seasoned waffle-cut potatoes.', ['vegetarian', 'sides']),
      item('mashed-potato', 'Mashed Potato', '$4', 'Smooth mashed potato.', ['vegetarian', 'sides']),
    ],
  },
  {
    id: 'healthy-ocean',
    navLabel: 'Fresh & ocean',
    eyebrow: 'Change the pace',
    title: 'Healthy & ocean',
    description: 'Lighter builds, salad bowls and seafood feeds.',
    accent: 'navy',
    items: [
      item('gym-pack', 'Gym Pack', '$20', '250 g chicken breast or steak, salad, brown rice and whole-egg mayo.', ['beef', 'chicken']),
      item('naked-burger', 'Naked Burger', 'Burger price', 'Select any burger and replace the bun with iceberg lettuce leaves.', ['beef', 'chicken']),
      item('chicken-salad', 'Chicken Salad', '$13', 'Philliez chicken-breast fillets over garden salad with Greek dressing and a light drizzle of Philly Sauce.', ['chicken', 'spicy']),
      item('caesar-salad', 'Caesar Salad', '$16', 'Philliez chicken breast, shredded beef rashers, egg, shredded cheese and Caesar dressing.', ['chicken']),
      item('steak-salad', 'Steak Salad', '$14', 'Shredded steak over garden salad with Greek dressing and a light drizzle of Philly Sauce.', ['beef', 'spicy']),
      item('fish-and-chips', 'Fish & Chips', '$18', 'Two fish fillets, chips and tartar sauce.', ['seafood']),
      item('fishermans-box', "Fisherman's Box", '$20', 'Two fish cocktails, two prawn cutlets, four calamari rings and four fish bites, served with chips.', ['seafood', 'loaded']),
      item('calamari-rings', 'Calamari Rings', '4 pack $6 · 6 pack $8', 'Crispy calamari rings.', ['seafood', 'sides']),
    ],
  },
  {
    id: 'kids',
    navLabel: 'Kids',
    eyebrow: 'Little feeds',
    title: 'Kids range',
    description: 'Complete meals and sweet finishes for smaller appetites.',
    accent: 'red',
    items: [
      item('american-cheese-kids-meal', 'American Cheese Kids Meal', '$10', 'Beef smash patty, pickles, ketchup, American cheese, chips and a Pop Top drink.', ['beef', 'kids']),
      item('chicken-n-cheese-kids-meal', "Chicken 'N' Cheese Kids Meal", '$10', 'Chicken-breast fillet, cheese, Mac Daddy Sauce, mayo, chips and a Pop Top drink.', ['chicken', 'kids']),
      item('chicken-bites-kids-meal', 'Chicken Bites Kids Meal', '$10', 'Chicken-breast bites in the signature Southern Fried coating, chips and a Pop Top drink.', ['chicken', 'kids']),
      item('plain-dog-kids-meal', 'Plain Dog Kids Meal', '$10', 'Beef frankfurt, ketchup, cheese, chips and a Pop Top drink.', ['beef', 'kids']),
      item('kids-shakes', 'Kids Shakes', '$7', 'Strawberry, chocolate or banana.', ['kids', 'sweet']),
      item('sundae-cups', 'Sundae Cups', '$5', 'Strawberry, chocolate or banana topping.', ['kids', 'sweet']),
      item('churro-bites', 'Churro Bites', '$8', 'Bite-sized cinnamon churros with Nutella dipping sauce.', ['kids', 'sweet']),
      item('waffle-bites', 'Waffle Bites', '$8', 'Bite-sized cinnamon waffles with Nutella dipping sauce.', ['kids', 'sweet']),
    ],
  },
  {
    id: 'shakes-desserts',
    navLabel: 'Shake N Bake',
    eyebrow: 'Finish sweet',
    title: "Shake 'N' Bake",
    description: 'Waffles, churros and cold creations worth saving room for.',
    accent: 'gold',
    items: [
      item('waffles', 'Waffles', '$14', 'Two waffle sticks served with ice cream, mixed fruit and Nutella dipping sauce.', ['sweet']),
      item('churros', 'Churros', '$12', 'Five American-style churros served with ice cream, mixed fruit and Nutella dipping sauce.', ['sweet']),
      item('philly-thick-shakes', 'Philly Thick Shakes', '$8', 'Milo, Oreo, salted caramel, vanilla malt, strawberry, mango, passion fruit, Nutella or Banilla.', ['sweet']),
      item('sundaes', 'Sundaes', '$5', 'Milo, Oreo, salted caramel, vanilla malt, strawberry or Banilla.', ['sweet']),
    ],
  },
  {
    id: 'smoothies',
    navLabel: 'Smoothies',
    eyebrow: 'Blend something bright',
    title: 'Philliez smoothies',
    description: 'Fruit and vegetable blends, all $7.',
    accent: 'navy',
    items: [
      { ...item('fruit-smoothies', "Pash 'N' Shoot", '$7', 'Passion fruit, pineapple and mango.', ['vegetarian', 'sweet']), id: 'pash-n-shoot' },
      { ...item('fruit-smoothies', 'Berry-Go-Round', '$7', 'Blackberry, raspberry and strawberry.', ['vegetarian', 'sweet']), id: 'berry-go-round' },
      { ...item('fruit-smoothies', 'Coco Loco', '$7', 'Coconut, pineapple, mango, mint and lime.', ['vegetarian', 'sweet']), id: 'coco-loco' },
      { ...item('fruit-smoothies', 'Big 5', '$7', 'Pineapple, mango, kiwi and strawberry.', ['vegetarian', 'sweet']), id: 'big-5' },
      { ...item('fruit-smoothies', 'Blueberry Thrill', '$7', 'Raspberry, blueberry, banana and flaxseed.', ['vegetarian', 'sweet']), id: 'blueberry-thrill' },
      { ...item('fruit-smoothies', 'Strawberry Split', '$7', 'Strawberry and banana.', ['vegetarian', 'sweet']), id: 'strawberry-split' },
      { ...item('vegetable-smoothies', 'Broccoli & The Beast', '$7', 'Broccoli, spinach, cucumber, mango, pineapple and banana.', ['vegetarian']), id: 'broccoli-and-the-beast' },
      { ...item('vegetable-smoothies', 'Avo Go-Go', '$7', 'Avocado, broccoli, spinach, mango, coconut, ginger and lime.', ['vegetarian']), id: 'avo-go-go' },
      { ...item('vegetable-smoothies', 'Kale Kick', '$7', 'Kale, spinach and mango.', ['vegetarian']), id: 'kale-kick' },
    ],
  },
  {
    id: 'sauces',
    navLabel: 'Sauces',
    eyebrow: 'Make it yours',
    title: 'Sauces & extras',
    description: 'Signature pours and classic favourites for the finishing move.',
    accent: 'red',
    note: 'Philly Sauce and the chicken marinade are marked spicy on the supplied menu.',
    items: [
      { ...item('signature-sauces', 'Philly Sauce', '$2', 'The signature Philliez sauce. Marked spicy.', ['vegetarian', 'spicy']), id: 'philly-sauce', badge: 'Spicy' },
      { ...item('signature-sauces', 'Mac Daddy Sauce', '$2', 'A smooth signature sauce.', ['vegetarian']), id: 'mac-daddy-sauce' },
      { ...item('signature-sauces', 'Cheese Sauce', '$3', 'Rich warm cheese sauce.', ['vegetarian']), id: 'cheese-sauce' },
      { ...item('signature-sauces', 'Mushroom Sauce', '$3', 'Creamy mushroom sauce.', ['vegetarian']), id: 'mushroom-sauce' },
      { ...item('signature-sauces', 'Gravy', '$3', 'Classic rich gravy.', ['sides']), id: 'gravy' },
      { ...item('signature-sauces', 'Classic Sauces', '$2 each', 'Garlic, hommus, hot sauce, Smoky West BBQ, tartar, Southern Ranch or sweet chilli.', ['sides']), id: 'classic-sauces' },
    ],
  },
];

export const allMenuItems = menuCategories.flatMap((category) => category.items);
