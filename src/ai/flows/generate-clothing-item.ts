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

const GenerateClothingItemInputSchema = z.object({
  description: z.string().describe('A detailed description of the clothing item to generate.'),
});
export type GenerateClothingItemInput = z.infer<typeof GenerateClothingItemInputSchema>;

const GenerateClothingItemOutputSchema = z.object({
  imageDataUri: z
    .string()
    .describe("The generated clothing item image as a data URI."),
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
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a photorealistic image of a single clothing item on a transparent background. The item should be: ${description}. The image should be cropped to the item and have no background.`,
    });

    if (!media || !media.url) {
      throw new Error('Image generation failed to produce an image.');
    }
    
    return { imageDataUri: media.url };
  }
);
