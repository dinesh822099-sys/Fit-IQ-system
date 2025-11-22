'use server';

/**
 * @fileOverview Implements a clothing filter tool to narrow down clothing options based on style, color, and size.
 *
 * - filterClothingOptions - A function that filters clothing options based on user preferences.
 * - ClothingFilterInput - The input type for the filterClothingOptions function.
 * - ClothingFilterOutput - The return type for the filterClothingOptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClothingFilterInputSchema = z.object({
  stylePreferences: z
    .string()
    .describe('The preferred style of clothing (e.g., casual, formal, sporty).'),
  colorPreferences: z
    .string()
    .describe('The preferred colors of clothing (e.g., red, blue, black).'),
  size: z.string().describe('The desired size of clothing (e.g., S, M, L).'),
  clothingOptions: z
    .string()
    .describe('A list of available clothing options, each described with style, color and size.'),
});
export type ClothingFilterInput = z.infer<typeof ClothingFilterInputSchema>;

const ClothingFilterOutputSchema = z.object({
  filteredClothingOptions: z
    .string()
    .describe(
      'A list of clothing options that match the specified style, color, and size preferences, presented as a bulleted list.'
    ),
});
export type ClothingFilterOutput = z.infer<typeof ClothingFilterOutputSchema>;

export async function filterClothingOptions(
  input: ClothingFilterInput
): Promise<ClothingFilterOutput> {
  return filterClothingOptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'clothingFilterPrompt',
  input: {schema: ClothingFilterInputSchema},
  output: {schema: ClothingFilterOutputSchema},
  prompt: `You are an AI assistant specializing in filtering clothing options based on user preferences.

  Given the following user preferences and a list of clothing options, filter the list to only include items that match the preferences.

  User Style Preferences: {{{stylePreferences}}}
  User Color Preferences: {{{colorPreferences}}}
  User Size: {{{size}}}
  Available Clothing Options: {{{clothingOptions}}}

  Return a bulleted list of clothing options that match the user's style, color, and size preferences.
  Ensure that the filtered clothing options meet all specified criteria.
  `,
});

const filterClothingOptionsFlow = ai.defineFlow(
  {
    name: 'filterClothingOptionsFlow',
    inputSchema: ClothingFilterInputSchema,
    outputSchema: ClothingFilterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
