'use server';

/**
 * @fileOverview Generates color combination suggestions for a given fashion item.
 *
 * - generateColorComboSuggestions - A function that returns color combination suggestions.
 * - ColorComboSuggestionsInput - The input type for the generateColorComboSuggestions function.
 * - ColorComboSuggestionsOutput - The return type for the generateColorComboSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ColorComboSuggestionsInputSchema = z.object({
  fashionItem: z
    .string()
    .describe('The fashion item to get color combination suggestions for (e.g., "blue denim jacket").'),
});
export type ColorComboSuggestionsInput = z.infer<
  typeof ColorComboSuggestionsInputSchema
>;

const ColorSuggestionSchema = z.object({
  vibe: z.string().describe('The vibe or style created by the color combination.'),
  colors: z.array(z.object({
    name: z.string().describe('The name of the color.'),
    hex: z.string().describe('The hex code for the color, e.g., #FFFFFF.'),
  })).describe('An array of colors in the combination.'),
});

const ColorComboSuggestionsOutputSchema = z.object({
  suggestions: z.array(ColorSuggestionSchema).describe(
    'A list of color combination suggestions for the fashion item.'
  ),
});
export type ColorComboSuggestionsOutput = z.infer<
  typeof ColorComboSuggestionsOutputSchema
>;

export async function generateColorComboSuggestions(
  input: ColorComboSuggestionsInput
): Promise<ColorComboSuggestionsOutput> {
  return generateColorComboSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'colorComboSuggestionsPrompt',
  input: {schema: ColorComboSuggestionsInputSchema},
  output: {schema: ColorComboSuggestionsOutputSchema},
  prompt: `You are a fashion expert specializing in color theory.

  Based on the fashion item provided, suggest at least 5 compelling color combinations. For each suggestion, provide the hex codes for the colors and briefly explain the vibe it creates.

  Fashion Item: {{{fashionItem}}}

  Return the output in the specified JSON format.
  `,
});

const generateColorComboSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateColorComboSuggestionsFlow',
    inputSchema: ColorComboSuggestionsInputSchema,
    outputSchema: ColorComboSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
