'use server';
/**
 * @fileOverview A Genkit flow for generating personalized training drills based on an athlete's performance analysis.
 *
 * - suggestPersonalizedDrills - A function that handles the drill suggestion process.
 * - PersonalizedDrillSuggestionInput - The input type for the suggestPersonalizedDrills function.
 * - PersonalizedDrillSuggestionOutput - The return type for the suggestPersonalizedDrills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedDrillSuggestionInputSchema = z.object({
  athleteName: z.string().describe("The name of the athlete."),
  sport: z.string().describe("The sport the athlete participates in (e.g., 'Kabaddi', 'Athletics')."),
  performanceAnalysis: z
    .string()
    .describe(
      "A detailed analysis of the athlete's performance, including strengths, weaknesses, and areas for improvement. This should be an AI-generated analysis."
    ),
});
export type PersonalizedDrillSuggestionInput = z.infer<typeof PersonalizedDrillSuggestionInputSchema>;

const PersonalizedDrillSuggestionOutputSchema = z.object({
  drills: z
    .array(
      z.object({
        name: z.string().describe('The name of the drill.'),
        description: z.string().describe('A detailed description of how to perform the drill.'),
        targetSkill: z.string().describe('The specific skill this drill aims to enhance.'),
        reasoning: z.string().describe('Explanation of why this drill is recommended based on the athlete\'s analysis.'),
      })
    )
    .describe('An array of personalized training drills.'),
  summary: z.string().describe('A brief summary of the overall drill recommendations.'),
});
export type PersonalizedDrillSuggestionOutput = z.infer<typeof PersonalizedDrillSuggestionOutputSchema>;

export async function suggestPersonalizedDrills(
  input: PersonalizedDrillSuggestionInput
): Promise<PersonalizedDrillSuggestionOutput> {
  return personalizedDrillSuggestionFlow(input);
}

const personalizedDrillPrompt = ai.definePrompt({
  name: 'personalizedDrillPrompt',
  model: 'googleai/gemini-1.5-flash',
  input: {schema: PersonalizedDrillSuggestionInputSchema},
  output: {schema: PersonalizedDrillSuggestionOutputSchema},
  prompt: `You are an expert sports coach specializing in developing young athletes. Your task is to recommend personalized training drills based on an athlete's performance analysis.

Athlete Name: {{{athleteName}}}
Sport: {{{sport}}}

Performance Analysis:
{{{performanceAnalysis}}}

Based on the provided performance analysis, generate a list of 3-5 personalized training drills specifically designed to enhance the athlete's skills and address their weaknesses in {{{sport}}}. For each drill, include a name, a detailed description, the specific skill it targets, and a clear reasoning for its recommendation. Finally, provide a brief summary of your overall recommendations.`,
});

const personalizedDrillSuggestionFlow = ai.defineFlow(
  {
    name: 'personalizedDrillSuggestionFlow',
    inputSchema: PersonalizedDrillSuggestionInputSchema,
    outputSchema: PersonalizedDrillSuggestionOutputSchema,
  },
  async input => {
    try {
      const {output} = await personalizedDrillPrompt(input);
      if (!output) throw new Error('Drill suggestion failed.');
      return output;
    } catch (error: any) {
      console.error('AI Personalized Drill Error:', error);
      throw error;
    }
  }
);
