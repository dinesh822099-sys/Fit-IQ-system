'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import ProductCard from '@/components/ProductCard';
import { clothingItems } from '@/lib/data';
import type { ClothingItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function DigitalWardrobe() {
  const { toast } = useToast();
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const handleAddToWardrobe = (item: ClothingItem) => {
    setWishlist((prev) => {
      const newWishlist = new Set(prev);
      if (newWishlist.has(item.id)) {
        newWishlist.delete(item.id);
         toast({
          title: 'Removed from Wardrobe',
          description: `${item.name} has been removed from your wardrobe.`,
        });
      } else {
        newWishlist.add(item.id);
        toast({
          title: 'Added to Wardrobe',
          description: `${item.name} has been added to your wardrobe.`,
        });
      }
      return newWishlist;
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Digital Wardrobe</CardTitle>
        <CardDescription>
          Browse all available items and add your favorites to your personal collection.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {clothingItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onAddToWardrobe={handleAddToWardrobe}
              isWishlisted={wishlist.has(item.id)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
