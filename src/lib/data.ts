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
  {
    id: '9',
    name: 'Graphic Hoodie',
    category: 'Outerwear',
    price: 79.99,
    style: 'Casual',
    color: 'Black',
    image: getImage('item9'),
  },
  {
    id: '10',
    name: 'Pleated Skirt',
    category: 'Bottoms',
    price: 59.99,
    style: 'Casual',
    color: 'Multi',
    image: getImage('item10'),
  },
  {
    id: '11',
    name: 'Oxford Shirt',
    category: 'Tops',
    price: 69.99,
    style: 'Formal',
    color: 'Blue',
    image: getImage('item11'),
  },
  {
    id: '12',
    name: 'Slim-Fit Jeans',
    category: 'Bottoms',
    price: 89.99,
    style: 'Casual',
    color: 'Denim',
    image: getImage('item12'),
  },
  {
    id: '13',
    name: 'Classic Trench Coat',
    category: 'Outerwear',
    price: 220.0,
    style: 'Formal',
    color: 'Brown',
    image: getImage('item13'),
  },
];
