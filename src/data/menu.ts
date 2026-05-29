import type { MenuItem } from '@/context/AppContext';

export const menuItems: MenuItem[] = [
  {
    id: 'classic-sandwich',
    name: 'Classic Sandwich',
    description: '100% whole breast filet, hand-breaded and cooked in 100% refined peanut oil. Served on a toasted, buttered bun with dill pickle chips.',
    price: 5.49,
    calories: 440,
    image: '/images/classic-sandwich.jpg',
    category: 'Sandwiches',
    modifiers: [
      {
        id: 'pickles',
        name: 'Pickles',
        options: [
          { id: 'extra', name: 'Extra Pickles', price: 0.50 },
          { id: 'no-pickles', name: 'No Pickles', price: 0 },
        ],
      },
      {
        id: 'cheese',
        name: 'Add Cheese',
        options: [
          { id: 'american', name: 'American', price: 0.60 },
          { id: 'pepper-jack', name: 'Pepper Jack', price: 0.70 },
          { id: 'no-cheese', name: 'No Cheese', price: 0 },
        ],
      },
    ],
  },
  {
    id: 'spicy-deluxe',
    name: 'Spicy Deluxe',
    description: 'A boneless breast of chicken seasoned with a spicy blend of peppers, hand-breaded and pressure cooked. Served on a toasted, buttered bun with pepper jack cheese, lettuce, and tomato.',
    price: 6.29,
    calories: 540,
    image: '/images/spicy-deluxe.jpg',
    category: 'Spicy',
    modifiers: [
      {
        id: 'spice-level',
        name: 'Spice Level',
        options: [
          { id: 'mild', name: 'Mild', price: 0 },
          { id: 'medium', name: 'Medium', price: 0 },
          { id: 'hot', name: 'Hot', price: 0 },
        ],
        required: true,
      },
      {
        id: 'sauce',
        name: 'Add Sauce',
        options: [
          { id: 'chick-fil-a', name: 'Chick-fil-A Sauce', price: 0.40 },
          { id: 'polynesian', name: 'Polynesian Sauce', price: 0.40 },
          { id: 'ranch', name: 'Garden Herb Ranch', price: 0.40 },
        ],
      },
    ],
  },
  {
    id: 'waffle-fries',
    name: 'Waffle Potato Fries',
    description: 'Waffle-cut potatoes cooked in canola oil until crispy outside and tender inside. Sprinkled with Sea Salt.',
    price: 2.69,
    calories: 420,
    image: '/images/waffle-fries.jpg',
    category: 'Sides',
    modifiers: [
      {
        id: 'size',
        name: 'Size',
        options: [
          { id: 'small', name: 'Small', price: 0 },
          { id: 'medium', name: 'Medium', price: 0.60 },
          { id: 'large', name: 'Large', price: 1.20 },
        ],
        required: true,
      },
    ],
  },
  {
    id: 'iced-lemonade',
    name: 'Fresh-Squeezed Lemonade',
    description: 'Made with real lemons, sugar, and water. Available classic or with strawberry or mango flavor.',
    price: 3.29,
    calories: 220,
    image: '/images/iced-lemonade.jpg',
    category: 'Drinks',
    modifiers: [
      {
        id: 'flavor',
        name: 'Flavor',
        options: [
          { id: 'classic', name: 'Classic', price: 0 },
          { id: 'strawberry', name: 'Strawberry', price: 0.50 },
          { id: 'mango', name: 'Mango', price: 0.50 },
        ],
        required: true,
      },
      {
        id: 'size',
        name: 'Size',
        options: [
          { id: 'small', name: 'Small', price: 0 },
          { id: 'medium', name: 'Medium', price: 0.50 },
          { id: 'large', name: 'Large', price: 1.00 },
        ],
        required: true,
      },
    ],
  },
  {
    id: 'deluxe-sandwich',
    name: 'Deluxe Sandwich',
    description: 'Same classic taste, but with lettuce, tomato, and American cheese on a toasted, buttered bun.',
    price: 6.09,
    calories: 500,
    image: '/images/classic-sandwich.jpg',
    category: 'Sandwiches',
    modifiers: [
      {
        id: 'cheese',
        name: 'Cheese Choice',
        options: [
          { id: 'american', name: 'American', price: 0 },
          { id: 'pepper-jack', name: 'Pepper Jack', price: 0.10 },
          { id: 'colby', name: 'Colby Jack', price: 0.10 },
        ],
        required: true,
      },
    ],
  },
  {
    id: 'spicy-sandwich',
    name: 'Spicy Chicken Sandwich',
    description: 'A boneless breast of chicken seasoned with a spicy blend of peppers, hand-breaded and pressure cooked. Served on a toasted, buttered bun with dill pickle chips.',
    price: 5.69,
    calories: 460,
    image: '/images/spicy-deluxe.jpg',
    category: 'Spicy',
    modifiers: [
      {
        id: 'pickles',
        name: 'Pickles',
        options: [
          { id: 'regular', name: 'Regular', price: 0 },
          { id: 'extra', name: 'Extra', price: 0.50 },
          { id: 'none', name: 'No Pickles', price: 0 },
        ],
      },
    ],
  },
  {
    id: 'nuggets-8',
    name: '8-Count Nuggets',
    description: 'Bite-sized pieces of tender all-breast chicken, seasoned to perfection and hand-breaded.',
    price: 5.49,
    calories: 250,
    image: '/images/hero-blob.jpg',
    category: 'Combos',
    modifiers: [
      {
        id: 'sauce',
        name: 'Dipping Sauce',
        options: [
          { id: 'chick-fil-a', name: 'Chick-fil-A Sauce', price: 0 },
          { id: 'polynesian', name: 'Polynesian', price: 0 },
          { id: 'bbq', name: 'Barbecue', price: 0 },
          { id: 'ranch', name: 'Garden Herb Ranch', price: 0 },
        ],
        required: true,
      },
    ],
  },
  {
    id: 'milkshake',
    name: 'Hand-Spun Milkshake',
    description: 'A classic hand-spun milkshake made with Chick-fil-A IceDream, available in chocolate, vanilla, or strawberry.',
    price: 4.49,
    calories: 580,
    image: '/images/iced-lemonade.jpg',
    category: 'Desserts',
    modifiers: [
      {
        id: 'flavor',
        name: 'Flavor',
        options: [
          { id: 'vanilla', name: 'Vanilla', price: 0 },
          { id: 'chocolate', name: 'Chocolate', price: 0 },
          { id: 'strawberry', name: 'Strawberry', price: 0 },
          { id: 'cookies-cream', name: 'Cookies & Cream', price: 0.50 },
        ],
        required: true,
      },
    ],
  },
];

export const categories = ['All', 'Combos', 'Spicy', 'Sandwiches', 'Sides', 'Drinks', 'Desserts'];
