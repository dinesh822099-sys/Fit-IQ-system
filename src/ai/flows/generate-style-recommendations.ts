'use server';

/**
 * @fileOverview Generates personalized style recommendations based on user size and style preferences.
 *
 * - generateStyleRecommendations - A function that returns personalized style recommendations.
 * - StyleRecommendationInput - The input type for the generateStyleRecommendations function.
 * - StyleRecommendationOutput - The return type for the generateStyleRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StyleRecommendationInputSchema = z.object({
  size: z.string().describe('The user\u0027s size (e.g., S, M, L, XL).'),
  stylePreferences: z
    .string()
    .describe(
      'A comma-separated list of the user\u0027s style preferences (e.g., casual, formal, modern, vintage).'
    ),
});
export type StyleRecommendationInput = z.infer<typeof StyleRecommendationInputSchema>;

const StyleRecommendationOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A list of recommended digital fashion items based on the user\u0027s size and style preferences.'
    ),
});
export type StyleRecommendationOutput = z.infer<typeof StyleRecommendationOutputSchema>;

export async function generateStyleRecommendations(
  input: StyleRecommendationInput
): Promise<StyleRecommendationOutput> {
  return generateStyleRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'styleRecommendationPrompt',
  input: {schema: StyleRecommendationInputSchema},
  output: {schema: StyleRecommendationOutputSchema},
  prompt: `You are a personal stylist who provides fashion advice.

  Based on the user\u0027s size and style preferences, recommend digital fashion items that match their taste.

  Size: {{{size}}}
  Style Preferences: {{{stylePreferences}}}

  Recommendations:`, // Removed triple curly braces from Recommendations Handlebar
});

const generateStyleRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateStyleRecommendationsFlow',
    inputSchema: StyleRecommendationInputSchema,
    outputSchema: StyleRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
