'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  getPersonalizedSizeRecommendations,
  PersonalizedSizeRecommendationsOutput,
} from '@/ai/flows/personalized-size-recommendations';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { Loader2, CheckCircle, BarChart } from 'lucide-react';

const formSchema = z.object({
  userId: z.string().min(1, 'User ID is required.'),
  height: z.coerce.number().positive('Height must be a positive number.'),
  weight: z.coerce.number().positive('Weight must be a positive number.'),
  chest: z.coerce.number().positive('Chest measurement must be a positive number.'),
  waist: z.coerce.number().positive('Waist measurement must be a positive number.'),
  fashionItem: z.string().min(1, 'Please select a fashion item.'),
});

export default function FitIqSizer() {
  const { toast } = useToast();
  const [recommendation, setRecommendation] =
    useState<PersonalizedSizeRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userId: 'user-123',
      height: 180,
      weight: 75,
      chest: 40,
      waist: 34,
      fashionItem: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendation(null);
    const { height, weight, chest, waist, ...rest } = values;
    
    // Convert inches to cm for AI
    const chestInCm = chest * 2.54;
    const waistInCm = waist * 2.54;

    const fitiqData = `Height: ${height}cm, Weight: ${weight}kg, Chest: ${chestInCm.toFixed(2)}cm, Waist: ${waistInCm.toFixed(2)}cm`;

    try {
      const result = await getPersonalizedSizeRecommendations({ ...rest, fitiqData });
      setRecommendation(result);
    } catch (error) {
      console.error('Error getting size recommendation:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          'Failed to get size recommendation. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>FitIQ Size Recommender</CardTitle>
          <CardDescription>
            Enter your details and measurements to get a personalized size
            recommendation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="userId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>User ID</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., user-123" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="fashionItem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fashion Item</FormLabel>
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
                        {clothingItems.map((item) => (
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
              <FormDescription>
                Provide your measurements for an accurate recommendation (height in cm, weight in kg, chest and waist in inches).
              </FormDescription>
               <div className="grid grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Height (cm)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 180" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 75" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="chest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Chest (inches)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 40" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="waist"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Waist (inches)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 34" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
               </div>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Get Recommendation
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Your Recommendation</CardTitle>
          <CardDescription>
            Our AI-powered size suggestion will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
          {isLoading && (
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p>Analyzing your FitIQ data...</p>
            </div>
          )}
          {!isLoading && recommendation && (
            <div className="w-full space-y-6">
              <div className="flex items-center gap-4">
                <CheckCircle className="h-10 w-10 text-green-500" />
                <div>
                  <p className="text-muted-foreground">Recommended Size</p>
                  <p className="text-4xl font-bold text-primary">
                    {recommendation.sizeRecommendation}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                 <div className="flex items-center gap-2 text-muted-foreground">
                    <BarChart className="h-5 w-5" />
                    <h3 className="font-semibold">Confidence Score</h3>
                 </div>
                <p className="text-lg font-medium">{recommendation.confidenceScore.toFixed(2)}%</p>
              </div>

              <div className="space-y-2">
                 <h3 className="font-semibold text-muted-foreground">Additional Notes</h3>
                 <p className="text-sm">{recommendation.additionalNotes}</p>
              </div>

            </div>
          )}
          {!isLoading && !recommendation && (
            <div className="text-center text-muted-foreground">
              <p>Your size recommendation is waiting for you.</p>
            </div>
          )}
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground">Powered by FitIQ AI</p>
        </CardFooter>
      </Card>
    </div>
  );
}
