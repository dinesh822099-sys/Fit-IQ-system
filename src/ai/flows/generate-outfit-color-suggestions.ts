'use server';

/**
 * @fileOverview Generates color combination suggestions for a given fashion outfit.
 *
 * - generateOutfitColorSuggestions - A function that returns color combination suggestions for an outfit.
 * - OutfitColorSuggestionsInput - The input type for the generateOutfitColorSuggestions function.
 * - OutfitColorSuggestionsOutput - The return type for the generateOutfitColorSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OutfitColorSuggestionsInputSchema = z.object({
  topWearItem: z.string().describe('The top wear item of the outfit (e.g., "blue denim jacket").'),
  bottomWearItem: z
    .string()
    .describe('The bottom wear item of the outfit (e.g., "black trousers").'),
});
export type OutfitColorSuggestionsInput = z.infer<
  typeof OutfitColorSuggestionsInputSchema
>;

const ColorSuggestionSchema = z.object({
  vibe: z.string().describe('The vibe or style created by the color combination.'),
  colors: z
    .array(
      z.object({
        name: z.string().describe('The name of the color.'),
        hex: z.string().describe('The hex code for the color, e.g., #FFFFFF.'),
      })
    )
    .describe('An array of colors in the combination.'),
});

const OutfitColorSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(ColorSuggestionSchema)
    .describe('A list of color combination suggestions for the outfit.'),
});
export type OutfitColorSuggestionsOutput = z.infer<
  typeof OutfitColorSuggestionsOutputSchema
>;

export async function generateOutfitColorSuggestions(
  input: OutfitColorSuggestionsInput
): Promise<OutfitColorSuggestionsOutput> {
  return generateOutfitColorSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'outfitColorSuggestionsPrompt',
  input: {schema: OutfitColorSuggestionsInputSchema},
  output: {schema: OutfitColorSuggestionsOutputSchema},
  prompt: `You are a fashion expert specializing in color theory.

  Based on the outfit provided (top and bottom wear), suggest at least 3 compelling color palettes that create a harmonious and stylish look by combining the two items. For each suggestion, provide the hex codes for the colors and briefly explain the vibe it creates.

  Top Wear: {{{topWearItem}}}
  Bottom Wear: {{{bottomWearItem}}}

  Return the output in the specified JSON format.
  `,
});

const generateOutfitColorSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateOutfitColorSuggestionsFlow',
    inputSchema: OutfitColorSuggestionsInputSchema,
    outputSchema: OutfitColorSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
