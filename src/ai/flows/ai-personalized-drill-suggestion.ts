'use server';
/**
 * @fileOverview A Genkit flow for generating personalized training drills based on an athlete's performance analysis.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const PersonalizedDrillSuggestionInputSchema = z.object({
  athleteName: z.string().describe("The name of the athlete."),
  sport: z.string().describe("The sport the athlete participates in (e.g., 'Kabaddi', 'Athletics')."),
  performanceAnalysis: z
    .string()
    .describe(
      "A detailed analysis of the athlete's performance."
    ),
});
export type PersonalizedDrillSuggestionInput = z.infer<typeof PersonalizedDrillSuggestionInputSchema>;

const PersonalizedDrillSuggestionOutputSchema = z.object({
  drills: z
    .array(
      z.object({
        name: z.string().describe('The name of the drill.'),
        description: z.string().describe('How to perform the drill.'),
        targetSkill: z.string().describe('Target skill.'),
        reasoning: z.string().describe('Why this drill is recommended.'),
      })
    )
    .describe('An array of personalized training drills.'),
  summary: z.string().describe('A brief summary.'),
});
export type PersonalizedDrillSuggestionOutput = z.infer<typeof PersonalizedDrillSuggestionOutputSchema>;

export async function suggestPersonalizedDrills(
  input: PersonalizedDrillSuggestionInput
): Promise<PersonalizedDrillSuggestionOutput> {
  return personalizedDrillSuggestionFlow(input);
}

const personalizedDrillPrompt = ai.definePrompt({
  name: 'personalizedDrillPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: PersonalizedDrillSuggestionInputSchema},
  output: {schema: PersonalizedDrillSuggestionOutputSchema},
  prompt: `You are an expert sports coach. Recommend 3 personalized training drills based on this analysis for an athlete in {{{sport}}}.

Athlete Name: {{{athleteName}}}
Analysis: {{{performanceAnalysis}}}

Assume NO specialized equipment is available, only an open ground.`,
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
      const isTransient = error.message?.includes('503') || error.message?.includes('404') || error.message?.includes('429');
      if (isTransient) {
        throw new Error('The AI service is currently adjusting capacity. Please wait 10 seconds and try again.');
      }
      throw new Error('Could not generate drills at this time. Please try again later.');
    }
  }
);
