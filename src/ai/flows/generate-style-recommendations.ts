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
      'A description of the user\u0027s style preferences (e.g., casual, formal, modern, vintage).'
    ),
});
export type StyleRecommendationInput = z.infer<typeof StyleRecommendationInputSchema>;

const StyleRecommendationOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A list of at least 7 recommended digital fashion items based on the user\u0027s size and style preferences, presented as a bulleted list.'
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

  Based on the user\u0027s size and style preferences, recommend at least 7 specific and precise digital fashion items that match their taste.
  Present the recommendations as a bulleted or numbered list.

  Size: {{{size}}}
  Style Preferences: {{{stylePreferences}}}

  Recommendations:`,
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
