'use server';

/**
 * @fileOverview Provides personalized size recommendations based on FitIQ data.
 *
 * - getPersonalizedSizeRecommendations - A function that returns personalized size recommendations.
 * - PersonalizedSizeRecommendationsInput - The input type for the getPersonalizedSizeRecommendations function.
 * - PersonalizedSizeRecommendationsOutput - The return type for the getPersonalizedSizeRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSizeRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  fitiqData: z.string().describe('The FitIQ data of the user.'),
  fashionItem: z.string().describe('The fashion item for which to get the size recommendation.'),
});
export type PersonalizedSizeRecommendationsInput = z.infer<
  typeof PersonalizedSizeRecommendationsInputSchema
>;

const PersonalizedSizeRecommendationsOutputSchema = z.object({
  sizeRecommendation: z
    .string()
    .describe('The personalized size recommendation for the fashion item.'),
  confidenceScore: z
    .number()
    .describe('The confidence score for the size recommendation.'),
  additionalNotes: z.string().optional().describe('Any additional notes.'),
});
export type PersonalizedSizeRecommendationsOutput = z.infer<
  typeof PersonalizedSizeRecommendationsOutputSchema
>;

export async function getPersonalizedSizeRecommendations(
  input: PersonalizedSizeRecommendationsInput
): Promise<PersonalizedSizeRecommendationsOutput> {
  return personalizedSizeRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedSizeRecommendationsPrompt',
  input: {schema: PersonalizedSizeRecommendationsInputSchema},
  output: {schema: PersonalizedSizeRecommendationsOutputSchema},
  prompt: `You are an AI fashion assistant that provides personalized size recommendations to users based on their FitIQ data. Please analyze the following FitIQ data and determine the appropriate size recommendation for the specified fashion item. Also, provide a confidence score for the recommendation.

User ID: {{{userId}}}
FitIQ Data: {{{fitiqData}}}
Fashion Item: {{{fashionItem}}}

Output the size recommendation, confidence score and additional notes, such as why you chose this size.`,
});

const personalizedSizeRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedSizeRecommendationsFlow',
    inputSchema: PersonalizedSizeRecommendationsInputSchema,
    outputSchema: PersonalizedSizeRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
