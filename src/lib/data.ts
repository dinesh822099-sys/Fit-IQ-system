import { PlaceHolderImages } from './placeholder-images';
import type { ClothingItem } from './types';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) throw new Error(`Image with id ${id} not found`);
  return image;
};

export const clothingItems: ClothingItem[] = [
  {
    id: '1',
    name: 'Denim Jacket',
    category: 'Outerwear',
    price: 89.99,
    style: 'Casual',
    color: 'Denim',
    image: getImage('item1'),
  },
  {
    id: '2',
    name: 'Classic White Tee',
    category: 'Tops',
    price: 24.99,
    style: 'Casual',
    color: 'White',
    image: getImage('item2'),
  },
  {
    id: '3',
    name: 'Elegant Trousers',
    category: 'Bottoms',
    price: 75.0,
    style: 'Formal',
    color: 'Black',
    image: getImage('item3'),
  },
  {
    id: '4',
    name: 'Knit Sweater',
    category: 'Tops',
    price: 65.5,
    style: 'Casual',
    color: 'Brown',
    image: getImage('item4'),
  },
  {
    id: '5',
    name: 'Summer Floral Dress',
    category: 'Dresses',
    price: 120.0,
    style: 'Vintage',
    color: 'Multi',
    image: getImage('item5'),
  },
  {
    id: '6',
    name: 'Biker Jacket',
    category: 'Outerwear',
    price: 150.0,
    style: 'Modern',
    color: 'Black',
    image: getImage('item6'),
  },
  {
    id: '7',
    name: 'Casual Sneakers',
    category: 'Tops', // This is a placeholder, should be 'Shoes'
    price: 99.99,
    style: 'Sporty',
    color: 'White',
    image: getImage('item7'),
  },
  {
    id: '8',
    name: 'Formal Blazer',
    category: 'Outerwear',
    price: 180.0,
    style: 'Formal',
    color: 'Blue',
    image: getImage('item8'),
  },
];
