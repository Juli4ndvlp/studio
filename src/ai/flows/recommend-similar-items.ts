'use server';

/**
 * @fileOverview AI flow to recommend similar clothing items based on user browsing history.
 *
 * - recommendSimilarItems - A function that recommends similar items.
 * - RecommendSimilarItemsInput - The input type for the recommendSimilarItems function.
 * - RecommendSimilarItemsOutput - The output type for the recommendSimilarItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendSimilarItemsInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe('The user browsing history as a comma separated list of product names.'),
  currentItem: z
    .string()
    .describe('The name of the product currently being viewed.'),
});
export type RecommendSimilarItemsInput = z.infer<typeof RecommendSimilarItemsInputSchema>;

const RecommendSimilarItemsOutputSchema = z.object({
  recommendedItems: z
    .string()
    .describe('A comma separated list of recommended product names.'),
});
export type RecommendSimilarItemsOutput = z.infer<typeof RecommendSimilarItemsOutputSchema>;

export async function recommendSimilarItems(input: RecommendSimilarItemsInput): Promise<RecommendSimilarItemsOutput> {
  return recommendSimilarItemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendSimilarItemsPrompt',
  input: {schema: RecommendSimilarItemsInputSchema},
  output: {schema: RecommendSimilarItemsOutputSchema},
  prompt: `You are a personal shopping assistant. Given the user's browsing history and the item they are currently viewing, recommend similar items.

Browsing History: {{{browsingHistory}}}
Current Item: {{{currentItem}}}

Recommended Items:`, // Ensure the output is comma-separated
});

const recommendSimilarItemsFlow = ai.defineFlow(
  {
    name: 'recommendSimilarItemsFlow',
    inputSchema: RecommendSimilarItemsInputSchema,
    outputSchema: RecommendSimilarItemsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
