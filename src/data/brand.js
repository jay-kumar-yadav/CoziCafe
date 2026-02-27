/**
 * Brand data for Cozi Cafe
 */

export const BRAND = {
  name: 'Cozi Cafe',
  tagline: 'Savor Sunshine Mornings with Coffee & Golden Pastry!',
  instagram: '@cozi.cafe',
  hashtag: '#cozi.cafe',
  address: 'Lalpur Ranchi ',
  phone: '9097088427',
  email: 'hello@cozicafe.in',
};

export const getMapsEmbedUrl = () => {
  const query = encodeURIComponent(BRAND.address);
  return `https://maps.google.com/maps?output=embed&q=${query}&z=15`;
};

export const getMapsDirectionsUrl = () => {
  const query = encodeURIComponent(BRAND.address);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
};

export const HOURS = [
  { days: 'Monday to Thursday', time: '7:00 AM - 3:00 PM' },
  { days: 'Friday and Saturday', time: '7:00 AM - 5:00 PM' },
  { days: 'Sunday', time: '9:00 AM - 3:00 PM' },
];

export const STORY = {
  title: 'OUR STORY',
  body: "At Cozi Cafe, we believe a great coffee experience is about more than just the brew. It's the cozy ambiance, warm hospitality, and delightful treats that accompany each sip. Our cafe is a sanctuary where you can escape the everyday hustle and indulge in the simple pleasures of good company, aromatic coffee, and decadent pastries.",
  extended: "We've created a space where every visit feels like coming home. From our house-roasted beans to our freshly baked pastries, we pour care into every detail.",
};

export const WHAT_WE_HAVE = {
  title: 'WHAT WE HAVE',
  subtitle: 'Crafted with the finest ingredients and a passion for flavor, our menu offers a tantalizing array of coffee creations, freshly baked goods, and savory bites.',
  items: [
    { title: 'ALL-DAY BRUNCH', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&h=600&fit=crop', link: '/menu#brunch' },
    { title: 'PASTRIES & SWEETS', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop', link: '/menu#pastries' },
    { title: 'COFFEE & DRINKS', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&h=600&fit=crop', link: '/menu#drinks' },
  ],
};

// Hero background - café interior
export const HERO_IMAGE = 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&h=1080&fit=crop';

// Pastry divider image
export const PASTRY_IMAGE = 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1920&h=600&fit=crop';

// Find Us section - latte with art and croissant
export const FINDUS_IMAGE = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop';

export const VALUES = [
  { title: 'Fresh & local', text: 'We bake daily and source from nearby producers whenever we can.' },
  { title: 'Done properly', text: 'No shortcuts. If it takes time, it takes time.' },
  { title: 'A place to slow down', text: 'We built Cozi Cafe for conversations, not takeaway rushes.' },
];

export const TEAM = [
  { name: 'Trisha', role: 'Founder & Baker', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop' },
  { name: 'Jay Kumar', role: 'Head Barista', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
];

export const FEATURED_ITEMS = [
  { name: 'House Sourdough', description: 'Slow-fermented for 48 hours.', price: 8, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop' },
  { name: 'Single-Origin Filter', description: 'Rotating beans, hand-brewed.', price: 7, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop' },
  { name: 'Apple & Walnut Tart', description: 'Seasonal fruit, cinnamon.', price: 9, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=400&fit=crop' },
  { name: 'Riverside Bowl', description: 'Greens, roasted veg, grains.', price: 18, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop' },
];

export const MENU_CATEGORIES = [
  {
    id: 'drinks',
    title: 'Coffee & Drinks',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=400&fit=crop',
    items: [
      { name: 'Flat White', description: 'Double shot, velvety milk', price: 5.5, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop' },
      { name: 'Long Black', description: 'Double shot, hot water', price: 5, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop' },
      { name: 'Single-Origin Filter', description: 'Rotating beans, hand-brewed', price: 7, image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&h=300&fit=crop' },
      { name: 'Cold Brew', description: '24-hour steep, served over ice', price: 7, image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=300&fit=crop' },
      { name: 'Chai Latte', description: 'House-blended spices', price: 6, tags: ['V'], image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop' },
      { name: 'Hot Chocolate', description: 'Dark Belgian chocolate', price: 6, tags: ['V'], image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=300&fit=crop' },
      { name: 'Fresh Juices', description: 'Orange, apple, or seasonal', price: 6, tags: ['V', 'VE'], image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop' },
      { name: 'Smoothie', description: 'Banana, berry, or green', price: 9, tags: ['V', 'VE'], image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop' },
    ],
  },
  {
    id: 'pastries',
    title: 'Pastries & Sweets',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=400&fit=crop',
    items: [
      { name: 'Croissant', description: 'Buttery, flaky, baked fresh', price: 5.5, tags: ['V'], image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop' },
      { name: 'Pain au Chocolat', description: 'Dark chocolate, layered dough', price: 6.5, tags: ['V'], image: 'https://images.unsplash.com/photo-1589007797526-ed40d157365d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8UGFpbiUyMGF1JTIwQ2hvY29sYXR8ZW58MHx8MHx8fDA%3D' },
      { name: 'Apple & Walnut Tart', description: 'Seasonal fruit, cinnamon', price: 9, tags: ['V'], image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop' },
      { name: 'Banana Bread', description: 'House recipe, toasted', price: 8, tags: ['V'], image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=400&h=300&fit=crop' },
      { name: 'Sourdough Toast', description: 'House butter & jam', price: 8, tags: ['V'], image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },
      { name: 'GF Flourless Brownie', description: 'Dark chocolate, walnut', price: 7, tags: ['V', 'GF'], image: 'https://images.unsplash.com/photo-1636743715220-d8f8dd900b87?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QnJvd25pZXxlbnwwfHwwfHx8MA%3D%3D' },
    ],
  },
  {
    id: 'brunch',
    title: 'All-Day Brunch',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&h=400&fit=crop',
    items: [
      { name: 'Avocado on Toast', description: 'Smashed avo, feta, seeds', price: 18, tags: ['V'], image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop' },
      { name: 'Riverside Bowl', description: 'Greens, roasted veg, tahini', price: 18, tags: ['VE', 'GF'], image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
      { name: 'Breakfast Burrito', description: 'Scrambled egg, beans, cheese', price: 16, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop' },
      { name: 'Grilled Cheese', description: 'Three cheeses, sourdough', price: 16, tags: ['V'], image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop' },
      { name: 'Soup of the Day', description: 'Made fresh, served with bread', price: 14, tags: ['V'], image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop' },
      { name: 'House Salad', description: 'Seasonal greens, lemon dressing', price: 14, tags: ['V', 'VE', 'GF'], image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
    ],
  },
];
