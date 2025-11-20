'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Share2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { clothingItems } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ClothingItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function VirtualTryOn() {
  const { toast } = useToast();
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null);
  const modelImage = PlaceHolderImages.find((img) => img.id === 'model');

  const handleShare = () => {
    toast({
      title: 'Outfit Shared!',
      description: 'Your virtual try-on has been shared successfully.',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Virtual Try-On</CardTitle>
        <CardDescription>
          Select an item to see how it looks.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h3 className="mb-4 text-lg font-semibold">Available Items</h3>
            <ScrollArea className="h-[600px] rounded-md border p-4">
              <div className="grid grid-cols-2 gap-4">
                {clothingItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className={cn(
                      'block aspect-square rounded-lg overflow-hidden border-2 transition-all',
                      selectedItem?.id === item.id
                        ? 'border-primary ring-2 ring-primary ring-offset-2'
                        : 'border-transparent hover:border-primary/50'
                    )}
                  >
                    <Image
                      src={item.image.imageUrl}
                      alt={item.name}
                      width={150}
                      height={150}
                      data-ai-hint={item.image.imageHint}
                      className="h-full w-full object-cover"
                    />
                     <span className="sr-only">{item.name}</span>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
          <div className="md:col-span-2">
             <div className="relative aspect-[2/3] w-full max-w-lg mx-auto rounded-lg overflow-hidden bg-muted/50 border">
              {modelImage && (
                <Image
                  src={modelImage.imageUrl}
                  alt={modelImage.description}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  data-ai-hint={modelImage.imageHint}
                  className="object-cover"
                />
              )}
              {selectedItem && (
                 <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                        src={selectedItem.image.imageUrl}
                        alt={selectedItem.name}
                        width={300}
                        height={300}
                        data-ai-hint={selectedItem.image.imageHint}
                        className="object-contain drop-shadow-2xl"
                        style={{
                            objectFit: 'contain',
                            width: selectedItem.category === 'Outerwear' ? '70%' :
                                   selectedItem.category === 'Tops' ? '50%' :
                                   selectedItem.category === 'Dresses' ? '80%' :
                                   '60%',
                            marginTop: selectedItem.category === 'Bottoms' ? '45%' : '0%',
                        }}
                    />
                </div>
              )}
               {!selectedItem && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-muted-foreground">Select an item to try it on</p>
                </div>
               )}
            </div>
            <div className="mt-4 flex justify-center gap-4">
                <Button onClick={handleShare} disabled={!selectedItem}>
                    <Share2 className="mr-2 h-4 w-4" />
                    Share Outfit
                </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
