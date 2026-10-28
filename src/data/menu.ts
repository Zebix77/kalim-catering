// Dish names from the client's menu boards (plus tandoori roast and seekh kebab, which the client
// confirmed), shown as text under the menu so search engines can read them. The boards stay the
// source of truth: if a dish or package price changes there, change it here too.

export interface MenuGroup {
  title: string;
  items: readonly string[];
}

export interface MenuPackage {
  name: string;
  price: string;
}

export const menuGroups: readonly MenuGroup[] = [
  {
    title: 'Starters',
    items: [
      'Roast chicken',
      'Tandoori roast',
      'Shish kebab',
      'Seekh kebab',
      'Vegetable samosa',
      'Chicken samosa',
      'Meat samosa',
      'Vegetable pakora',
      'Chicken pakora',
      'Fish pakora',
    ],
  },
  { title: 'Curries', items: ['Chicken curry', 'Meat curry'] },
  {
    title: 'Rice & pulao',
    items: ['Chicken pilau', 'Chicken biryani', 'Meat pilau', 'Meat biryani'],
  },
  { title: 'Desserts', items: ['Sweet rice (zarda)', 'Shahi halwa', 'Gajar halwa'] },
  { title: 'Bread', items: ['Roti', 'Naan'] },
  { title: 'Drinks', items: ['Desi tea', 'Canned soft drinks', 'Bottled water'] },
];

export const menuPackages: readonly MenuPackage[] = [
  { name: '10-person package', price: '£130' },
  { name: '20-person package', price: '£230' },
  { name: '30-person package', price: '£310' },
];
