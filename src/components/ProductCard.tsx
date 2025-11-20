'use client';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import type { ClothingItem } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ProductCardProps = {
  item: ClothingItem;
  onAddToWardrobe: (item: ClothingItem) => void;
  isWishlisted: boolean;
  className?: string;
};

export default function ProductCard({
  item,
  onAddToWardrobe,
  isWishlisted,
  className,
}: ProductCardProps) {
  return (
    <Card className={cn('overflow-hidden transition-all hover:shadow-lg', className)}>
      <CardContent className="p-0">
        <div className="aspect-square overflow-hidden">
          <Image
            src={item.image.imageUrl}
            alt={item.name}
            width={400}
            height={400}
            data-ai-hint={item.image.imageHint}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      </CardContent>
      <CardHeader>
        <CardTitle className="text-lg">{item.name}</CardTitle>
        <CardDescription>{item.category}</CardDescription>
      </CardHeader>
      <CardFooter className="flex justify-between items-center">
        <p className="text-xl font-semibold text-primary">
          ${item.price.toFixed(2)}
        </p>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onAddToWardrobe(item)}
          aria-label="Add to wardrobe"
        >
          <Heart
            className={cn(
              'h-6 w-6 text-muted-foreground transition-colors',
              isWishlisted
                ? 'fill-red-500 text-red-500'
                : 'hover:text-red-500'
            )}
          />
        </Button>
      </CardFooter>
    </Card>
  );
}
