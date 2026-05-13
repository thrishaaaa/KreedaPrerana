'use server';
/**
 * @fileOverview A Genkit flow for generating personalized training plans for athletes.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/google-genai';

const TrainingPlanInputSchema = z.object({
  athleteName: z.string(),
  sport: z.string(),
  currentPerformance: z.string().describe('Current metric value, e.g., "14.5s for 100m"'),
  targetPerformance: z.string().describe('Target metric value to achieve'),
  weeks: z.number().describe('Number of weeks for the plan (2, 4, 6, or 8)'),
  daysPerWeek: z.number().describe('Number of training days per week (3, 4, or 5)'),
});
export type TrainingPlanInput = z.infer<typeof TrainingPlanInputSchema>;

const TrainingPlanOutputSchema = z.object({
  planText: z.string().describe('The plain text training plan.'),
});
export type TrainingPlanOutput = z.infer<typeof TrainingPlanOutputSchema>;

export async function generateTrainingPlan(input: TrainingPlanInput): Promise<TrainingPlanOutput> {
  return generateTrainingPlanFlow(input);
}

const trainingPlanPrompt = ai.definePrompt({
  name: 'trainingPlanPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: { schema: TrainingPlanInputSchema },
  output: { schema: TrainingPlanOutputSchema },
  prompt: `You are an expert sports coach. Generate a simple, personalized week-by-week training plan for {{{athleteName}}}.

Sport: {{{sport}}}
Goal: Improve from {{{currentPerformance}}} to {{{targetPerformance}}}
Duration: {{{weeks}}} weeks
Frequency: {{{daysPerWeek}}} days per week

Requirements:
- Structure by Week.
- Provide a Warm-up, a Specific Drill, and a Cool-down for each day.
- Assume ONLY an open ground for training. NO specialized equipment.
- Keep the output as clear plain text.`,
});

const generateTrainingPlanFlow = ai.defineFlow(
  {
    name: 'generateTrainingPlanFlow',
    inputSchema: TrainingPlanInputSchema,
    outputSchema: TrainingPlanOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await trainingPlanPrompt(input);
      if (!output) {
        throw new Error('AI failed to generate a plan. Please try again.');
      }
      return output;
    } catch (error: any) {
      console.error('Genkit Error:', error);
      const isTransient = error.message?.includes('503') || error.message?.includes('404') || error.message?.includes('429');
      
      if (isTransient) {
        throw new Error('The AI service is currently adjusting capacity. Please wait 10 seconds and try again.');
      }
      throw error;
    }
  }
);
