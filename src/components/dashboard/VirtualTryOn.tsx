'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Share2, Wand2, Loader2 } from 'lucide-react';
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
import { Textarea } from '@/components/ui/textarea';
import { generateClothingItem } from '@/ai/flows/generate-clothing-item';

type TryOnItem = {
  id: string;
  name: string;
  category?: ClothingItem['category'];
  image: {
    imageUrl: string;
    imageHint: string;
  }
}

export default function VirtualTryOn() {
  const { toast } = useToast();
  const [selectedItem, setSelectedItem] = useState<TryOnItem | null>(null);
  const modelImage = PlaceHolderImages.find((img) => img.id === 'model');
  const [customItemDescription, setCustomItemDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleShare = () => {
    toast({
      title: 'Outfit Shared!',
      description: 'Your virtual try-on has been shared successfully.',
    });
  };
  
  const handleGenerateItem = async () => {
    if (!customItemDescription) {
        toast({
            variant: 'destructive',
            title: 'Description is empty',
            description: 'Please describe the item you want to generate.',
        });
        return;
    }
    setIsGenerating(true);
    setSelectedItem(null);
    try {
        const result = await generateClothingItem({ description: customItemDescription });
        setSelectedItem({
            id: 'custom-' + Date.now(),
            name: customItemDescription,
            image: {
                imageUrl: result.imageDataUri,
                imageHint: 'generated item'
            },
            // We need to guess the category for positioning, this is a simple heuristic
            category: customItemDescription.toLowerCase().includes('jacket') || customItemDescription.toLowerCase().includes('coat') ? 'Outerwear' :
                      customItemDescription.toLowerCase().includes('shirt') || customItemDescription.toLowerCase().includes('top') ? 'Tops' :
                      customItemDescription.toLowerCase().includes('dress') ? 'Dresses' : 'Bottoms'
        });
    } catch (error) {
        console.error('Error generating item:', error);
        toast({
            variant: 'destructive',
            title: 'Generation Failed',
            description: 'Could not generate the clothing item. Please try again.',
        });
    } finally {
        setIsGenerating(false);
    }
};

  return (
    <Card>
      <CardHeader>
        <CardTitle>Virtual Try-On</CardTitle>
        <CardDescription>
          Select an item to see how it looks, or generate your own with AI.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-6">
             <div>
                <h3 className="mb-4 text-lg font-semibold">Generate with AI</h3>
                 <div className="space-y-2">
                    <Textarea
                        placeholder="e.g., a futuristic silver bomber jacket"
                        value={customItemDescription}
                        onChange={(e) => setCustomItemDescription(e.target.value)}
                        rows={3}
                    />
                    <Button onClick={handleGenerateItem} disabled={isGenerating} className="w-full">
                        {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                        Generate Item
                    </Button>
                </div>
            </div>
            <div>
                <h3 className="mb-4 text-lg font-semibold">Available Items</h3>
                <ScrollArea className="h-[500px] rounded-md border p-4">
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
               {isGenerating && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="mt-4 text-muted-foreground">Generating your item...</p>
                </div>
               )}
               {!selectedItem && !isGenerating && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-muted-foreground">Select an item or generate one</p>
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
