'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  generateStyleRecommendations,
  StyleRecommendationOutput,
} from '@/ai/flows/generate-style-recommendations';
import {
  filterClothingOptions,
  ClothingFilterOutput,
} from '@/ai/flows/clothing-filter-tool';
import {
  generateColorComboSuggestions,
  ColorComboSuggestionsOutput,
} from '@/ai/flows/generate-color-combo-suggestions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { clothingItems } from '@/lib/data';
import { Loader2, Wand2, Palette } from 'lucide-react';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  size: z.string().min(1, 'Please select a size.'),
  stylePreferences: z
    .string()
    .min(3, { message: 'Please describe your style.' }),
  topFashionItem: z.string().min(1, 'Please select a top-wear item.'),
  bottomFashionItem: z.string().min(1, 'Please select a bottom-wear item.'),
});

const topWearItems = clothingItems.filter(item => ['Tops', 'Outerwear', 'Dresses'].includes(item.category));
const bottomWearItems = clothingItems.filter(item => item.category === 'Bottoms');

export default function StyleRecommendations() {
  const { toast } = useToast();
  const [recommendations, setRecommendations] =
    useState<StyleRecommendationOutput | null>(null);
  const [filtered, setFiltered] = useState<ClothingFilterOutput | null>(null);
  const [topColorSuggestions, setTopColorSuggestions] = useState<ColorComboSuggestionsOutput | null>(null);
  const [bottomColorSuggestions, setBottomColorSuggestions] = useState<ColorComboSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      size: 'M',
      stylePreferences: 'casual and modern',
      topFashionItem: 'Denim Jacket',
      bottomFashionItem: 'Elegant Trousers',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations(null);
    setFiltered(null);
    setTopColorSuggestions(null);
    setBottomColorSuggestions(null);

    const { stylePreferences, size, topFashionItem, bottomFashionItem } = values;
    const allColors = 'red, blue, black, white, denim, multi, brown';
    const allClothingOptionsString = clothingItems.map(item => `Item: ${item.name}, Style: ${item.style}, Color: ${item.color}, Size: S, M, L`).join('\n');

    try {
      const [recs, filteredOptions, topColorRecs, bottomColorRecs] = await Promise.all([
        generateStyleRecommendations({ stylePreferences, size }),
        filterClothingOptions({ stylePreferences, size, colorPreferences: allColors, clothingOptions: allClothingOptionsString }),
        generateColorComboSuggestions({ fashionItem: topFashionItem }),
        generateColorComboSuggestions({ fashionItem: bottomFashionItem }),
      ]);
      setRecommendations(recs);
      setFiltered(filteredOptions);
      setTopColorSuggestions(topColorRecs);
      setBottomColorSuggestions(bottomColorRecs);
    } catch (error) {
      console.error('Error getting recommendations:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get recommendations. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const renderList = (text: string) => {
    const points = text.split(/(\n-|\n\*|\n\d+\.)/).filter(point => point.trim().length > 1);
    if (points.length > 1) {
      return (
        <ul className="list-disc pl-5 space-y-2">
          {points.map((point, index) => {
            const cleanPoint = point.replace(/^-|^\*|^\d+\./, '').trim();
            return <li key={index}>{cleanPoint}</li>;
            })}
        </ul>
      );
    }
    return <p>{text}</p>;
  };

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <Card className="md:col-span-1">
        <CardHeader>
          <CardTitle>Your Style Profile</CardTitle>
          <CardDescription>
            Tell us your preferences to get personalized recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="size"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Size</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your size" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {['S', 'M', 'L', 'XL'].map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="stylePreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Style Preferences</FormLabel>
                     <FormDescription>
                        Describe your style (e.g., "edgy and futuristic", "bohemian and chic").
                      </FormDescription>
                    <FormControl>
                      <Input placeholder="e.g., casual and modern" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="topFashionItem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Top Wear for Color Suggestions</FormLabel>
                     <FormDescription>
                        Pick a top to see color combo ideas.
                      </FormDescription>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an item" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {topWearItems.map((item) => (
                          <SelectItem key={item.id} value={item.name}>
                            {item.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="bottomFashionItem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bottom Wear for Color Suggestions</FormLabel>
                     <FormDescription>
                        Pick a bottom to see color combo ideas.
                      </FormDescription>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an item" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {bottomWearItems.map((item) => (
                          <SelectItem key={item.id} value={item.name}>
                            {item.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Generate My Style
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="md:col-span-2 space-y-8">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Wand2 className="text-primary"/> Style Recommendations</CardTitle>
            <CardDescription>
              Personalized fashion advice generated just for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-center justify-center">
            {isLoading && (
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p>Generating your style guide...</p>
              </div>
            )}
            {!isLoading && recommendations && (
              <div className="prose prose-sm max-w-none text-card-foreground">
                {renderList(recommendations.recommendations)}
              </div>
            )}
             {!isLoading && !recommendations && (
              <div className="text-center text-muted-foreground">
                <p>Your personalized recommendations will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Filtered For You</CardTitle>
            <CardDescription>
              Clothing options that match your preferences.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-center justify-center">
             {isLoading && (
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p>Filtering items...</p>
              </div>
            )}
            {!isLoading && filtered && (
              <div className="prose prose-sm max-w-none text-card-foreground">
                {renderList(filtered.filteredClothingOptions)}
              </div>
            )}
             {!isLoading && !filtered && (
              <div className="text-center text-muted-foreground">
                <p>Filtered items from our collection will show up here.</p>
              </div>
            )}
          </CardContent>
        </Card>
         <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Palette className="text-primary"/> Color Combination Suggestions</CardTitle>
            <CardDescription>
              AI-powered color pairing ideas for your selected items.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col items-center justify-center pt-6">
             {isLoading && (
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p>Generating color ideas...</p>
              </div>
            )}
            {!isLoading && topColorSuggestions && (
              <div className="space-y-4 w-full">
                <h4 className="font-semibold text-center">For {form.getValues('topFashionItem')}</h4>
                {topColorSuggestions.suggestions.map((suggestion, index) => (
                  <div key={index} className="space-y-2">
                    <p className="font-semibold text-sm">{suggestion.vibe}</p>
                    <div className="flex items-center gap-2">
                      {suggestion.colors.map((color, colorIndex) => (
                        <div key={`${color.hex}-${colorIndex}`} className="flex items-center gap-2" title={`${color.name} (${color.hex})`}>
                          <div className="h-8 w-8 rounded-full border" style={{ backgroundColor: color.hex }} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {!isLoading && bottomColorSuggestions && (
              <>
                <Separator className="my-6" />
                <div className="space-y-4 w-full">
                  <h4 className="font-semibold text-center">For {form.getValues('bottomFashionItem')}</h4>
                  {bottomColorSuggestions.suggestions.map((suggestion, index) => (
                    <div key={index} className="space-y-2">
                      <p className="font-semibold text-sm">{suggestion.vibe}</p>
                      <div className="flex items-center gap-2">
                        {suggestion.colors.map((color, colorIndex) => (
                          <div key={`${color.hex}-${colorIndex}`} className="flex items-center gap-2" title={`${color.name} (${color.hex})`}>
                            <div className="h-8 w-8 rounded-full border" style={{ backgroundColor: color.hex }} />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
             {!isLoading && !topColorSuggestions && !bottomColorSuggestions && (
              <div className="text-center text-muted-foreground">
                <p>Color combination ideas will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
