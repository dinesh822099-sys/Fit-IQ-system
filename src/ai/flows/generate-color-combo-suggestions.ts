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

const ColorComboSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'A list of color combination suggestions for the fashion item, presented as a bulleted list.'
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

  Based on the fashion item provided, suggest at least 5 compelling color combinations. For each suggestion, briefly explain the vibe it creates.
  Present the recommendations as a bulleted list.

  Fashion Item: {{{fashionItem}}}

  Color Combination Suggestions:`,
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
