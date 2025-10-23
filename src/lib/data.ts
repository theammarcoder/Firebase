import { Pizza, Beef, Coffee, IceCream, Sandwich, Salad } from 'lucide-react';
import type { Category, FoodItem } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find((img) => img.id === id)?.imageUrl || '/placeholder.jpg';

export const categories: Category[] = [
  { id: 'pizza', name: 'Pizza', icon: Pizza },
  { id: 'burger', name: 'Burgers', icon: Beef },
  { id: 'sandwich', name: 'Sandwiches', icon: Sandwich },
  { id: 'salad', name: 'Salads', icon: Salad },
  { id: 'drinks', name: 'Drinks', icon: Coffee },
  { id: 'dessert', name: 'Desserts', icon: IceCream },
];

export const foodItems: FoodItem[] = [
  {
    id: '1',
    name: 'Classic Pepperoni Pizza',
    description: 'A timeless classic with rich tomato sauce, mozzarella, and spicy pepperoni.',
    price: 14.99,
    category: 'pizza',
    image: findImage('pizza-1'),
    featured: true,
  },
  {
    id: '2',
    name: 'Cheeseburger Deluxe',
    description: 'Juicy beef patty with melted cheddar, lettuce, tomato, and our special sauce.',
    price: 12.50,
    category: 'burger',
    image: findImage('burger-1'),
    featured: true,
  },
  {
    id: '3',
    name: 'Margherita Pizza',
    description: 'Simple yet elegant with fresh mozzarella, basil, and a drizzle of olive oil.',
    price: 12.99,
    category: 'pizza',
    image: findImage('pizza-2'),
  },
  {
    id: '4',
    name: 'BBQ Bacon Burger',
    description: 'Smoky BBQ sauce, crispy bacon, and an onion ring on a toasted brioche bun.',
    price: 14.00,
    category: 'burger',
    image: findImage('burger-2'),
    featured: true,
  },
  {
    id: '5',
    name: 'Veggie Supreme Pizza',
    description: 'Loaded with bell peppers, onions, olives, mushrooms, and fresh mozzarella.',
    price: 13.50,
    category: 'pizza',
    image: findImage('pizza-3'),
  },
  {
    id: '6',
    name: 'Iced Latte',
    description: 'Chilled espresso with milk, served over ice. A perfect pick-me-up.',
    price: 4.50,
    category: 'drinks',
    image: findImage('drink-1'),
  },
  {
    id: '7',
    name: 'Chocolate Lava Cake',
    description: 'Warm, molten chocolate cake served with a scoop of vanilla ice cream.',
    price: 7.99,
    category: 'dessert',
    image: findImage('dessert-1'),
    featured: true,
  },
  {
    id: '8',
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce, parmesan cheese, croutons, and Caesar dressing.',
    price: 9.50,
    category: 'salad',
    image: findImage('salad-1'),
  },
  {
    id: '9',
    name: 'Turkey Club Sandwich',
    description: 'Triple-decker sandwich with turkey, bacon, lettuce, tomato, and mayo.',
    price: 11.00,
    category: 'sandwich',
    image: findImage('sandwich-1'),
  },
  {
    id: '10',
    name: 'Mushroom Swiss Burger',
    description: 'Sautéed mushrooms and melted Swiss cheese over a juicy beef patty.',
    price: 13.00,
    category: 'burger',
    image: findImage('burger-3'),
  },
  {
    id: '11',
    name: 'Fresh Lemonade',
    description: 'Sweet and tangy, made fresh in-house daily.',
    price: 3.50,
    category: 'drinks',
    image: findImage('drink-2'),
  },
  {
    id: '12',
    name: 'New York Cheesecake',
    description: 'Rich and creamy cheesecake with a graham cracker crust.',
    price: 6.50,
    category: 'dessert',
    image: findImage('dessert-2'),
  }
];
