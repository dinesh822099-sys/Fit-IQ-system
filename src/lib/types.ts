import type { ImagePlaceholder } from './placeholder-images';

export interface ClothingItem {
  id: string;
  name: string;
  category: 'Tops' | 'Bottoms' | 'Outerwear' | 'Dresses';
  price: number;
  style: 'Casual' | 'Formal' | 'Sporty' | 'Vintage' | 'Modern';
  color: 'White' | 'Black' | 'Blue' | 'Denim' | 'Multi' | 'Brown';
  image: ImagePlaceholder;
}
