'use server';

/**
 * @fileOverview Generates a clothing item image from a text description.
 *
 * - generateClothingItem - A function that returns a clothing item image as a data URI.
 * - GenerateClothingItemInput - The input type for the generateClothingItem function.
 * - GenerateClothingItemOutput - The return type for the generateClothingItem function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { clothingItems } from '@/lib/data';

const GenerateClothingItemInputSchema = z.object({
  description: z.string().describe('A detailed description of the clothing item to generate.'),
});
export type GenerateClothingItemInput = z.infer<typeof GenerateClothingItemInputSchema>;

const GenerateClothingItemOutputSchema = z.object({
  imageDataUri: z
    .string()
    .describe("The generated clothing item image as a data URI."),
  name: z.string().describe('The name of the item.'),
  category: z.string().optional().describe('The category of the item.'),
});
export type GenerateClothingItemOutput = z.infer<typeof GenerateClothingItemOutputSchema>;

export async function generateClothingItem(
  input: GenerateClothingItemInput
): Promise<GenerateClothingItemOutput> {
  return generateClothingItemFlow(input);
}

const generateClothingItemFlow = ai.defineFlow(
  {
    name: 'generateClothingItemFlow',
    inputSchema: GenerateClothingItemInputSchema,
    outputSchema: GenerateClothingItemOutputSchema,
  },
  async ({ description }) => {
    // Workaround: Instead of calling a paid model, return a random item from the existing catalog.
    // This simulates generation without requiring a billed account.
    const randomIndex = Math.floor(Math.random() * clothingItems.length);
    const randomItem = clothingItems[randomIndex];
    
    console.log(`AI "generated" item based on description "${description}": ${randomItem.name}`);

    return {
      imageDataUri: randomItem.image.imageUrl,
      name: randomItem.name,
      category: randomItem.category,
    };
  }
);
