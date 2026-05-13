'use server';
/**
 * @fileOverview A Genkit flow for generating personalized training plans for athletes.
 *
 * - generateTrainingPlan - A function that creates a week-by-week training schedule.
 * - TrainingPlanInput - The input schema for the generator.
 * - TrainingPlanOutput - The output schema containing the plain text plan.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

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
  model: 'googleai/gemini-1.5-flash',
  input: { schema: TrainingPlanInputSchema },
  output: { schema: TrainingPlanOutputSchema },
  prompt: `You are an expert sports coach helping young athletes in rural India. Generate a simple, personalized week-by-week training plan for {{{athleteName}}}.

Sport: {{{sport}}}
Goal: Improve from {{{currentPerformance}}} to {{{targetPerformance}}}
Duration: {{{weeks}}} weeks
Frequency: {{{daysPerWeek}}} days per week

Requirements:
- Structure the plan by Week (e.g., Week 1, Week 2).
- For each training day, provide a Warm-up, a Specific Drill, and a Cool-down.
- Provide simple 1-2 line instructions for each drill.
- Assume ONLY an open ground for training. NO specialized equipment.
- Keep the output as clear plain text.
- Be encouraging and focus on fundamental skill and speed development.

Include a short encouraging intro and a safety reminder at the end.`,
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
      // Re-throw a more user-friendly error if it's a known service issue
      const isCapacityIssue = error.message?.includes('503') || error.message?.includes('429');
      const isModelIssue = error.message?.includes('404') || error.message?.includes('not found');
      
      if (isCapacityIssue || isModelIssue) {
        throw new Error('The AI service is currently under high demand or adjusting. Please wait 10 seconds and try again.');
      }
      throw error;
    }
  }
);
