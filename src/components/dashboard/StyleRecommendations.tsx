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
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { clothingItems } from '@/lib/data';
import { Loader2, Wand2 } from 'lucide-react';

const styles = [
  { id: 'casual', label: 'Casual' },
  { id: 'formal', label: 'Formal' },
  { id: 'sporty', label: 'Sporty' },
  { id: 'vintage', label: 'Vintage' },
  { id: 'modern', label: 'Modern' },
] as const;

const formSchema = z.object({
  size: z.string().min(1, 'Please select a size.'),
  stylePreferences: z
    .array(z.string())
    .refine((value) => value.some((item) => item), {
      message: 'You have to select at least one style preference.',
    }),
});

export default function StyleRecommendations() {
  const { toast } = useToast();
  const [recommendations, setRecommendations] =
    useState<StyleRecommendationOutput | null>(null);
  const [filtered, setFiltered] = useState<ClothingFilterOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      size: 'M',
      stylePreferences: ['casual', 'modern'],
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations(null);
    setFiltered(null);

    const stylePreferences = values.stylePreferences.join(', ');
    const { size } = values;
    const allColors = 'red, blue, black, white, denim, multi, brown';
    const allClothingOptionsString = clothingItems.map(item => `Item: ${item.name}, Style: ${item.style}, Color: ${item.color}, Size: S, M, L`).join('\n');

    try {
      const [recs, filteredOptions] = await Promise.all([
        generateStyleRecommendations({ stylePreferences, size }),
        filterClothingOptions({ stylePreferences, size, colorPreferences: allColors, clothingOptions: allClothingOptionsString }),
      ]);
      setRecommendations(recs);
      setFiltered(filteredOptions);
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

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <Card className="md:col-span-1">
        <CardHeader>
          <CardTitle>Your Style Profile</CardTitle>
          <CardDescription>
            Tell us your preferences to get AI-powered recommendations.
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
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">
                        Style Preferences
                      </FormLabel>
                      <FormDescription>
                        Select the styles that best describe you.
                      </FormDescription>
                    </div>
                    {styles.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="stylePreferences"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([
                                          ...field.value,
                                          item.id,
                                        ])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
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
            <CardTitle className="flex items-center gap-2"><Wand2 className="text-primary"/> StyleAI Recommendations</CardTitle>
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
                <p>{recommendations.recommendations}</p>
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
                <p>{filtered.filteredClothingOptions}</p>
              </div>
            )}
             {!isLoading && !filtered && (
              <div className="text-center text-muted-foreground">
                <p>Filtered items from our collection will show up here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
