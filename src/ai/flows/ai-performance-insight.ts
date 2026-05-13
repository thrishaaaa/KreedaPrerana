'use server';
/**
 * @fileOverview An AI potential scout that analyzes athlete trial data to provide insights.
 *
 * - aiPerformanceInsight - A function that handles the AI analysis of an athlete's performance.
 * - AiPerformanceInsightInput - The input type for the aiPerformanceInsight function.
 * - AiPerformanceInsightOutput - The return type for the aiPerformanceInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const TrialDataEntrySchema = z.object({
  date: z.string().describe('The date of the trial in YYYY-MM-DD format.'),
  type: z.string().describe('The type of trial (e.g., "sprint", "long_jump", "high_jump").'),
  value: z.number().describe('The measured performance value for the trial.'),
  unit: z.string().describe('The unit of measurement for the trial value (e.g., "seconds", "meters", "cm").'),
});

const AiPerformanceInsightInputSchema = z.object({
  athleteName: z.string().describe('The name of the athlete.'),
  sport: z.string().describe('The sport the athlete participates in (e.g., "Kabaddi", "Athletics").'),
  trialData: z.array(TrialDataEntrySchema).describe('A list of trial performances for the athlete.'),
});
export type AiPerformanceInsightInput = z.infer<typeof AiPerformanceInsightInputSchema>;

const AiPerformanceInsightOutputSchema = z.object({
  strengths: z.array(z.string()).describe('A list of specific strengths identified from the athlete\'s trial data.'),
  areasForImprovement: z.array(z.string()).describe('A list of specific areas where the athlete can improve.'),
  overallAnalysis: z.string().describe('A detailed overall analysis of the athlete\'s talent profile.'),
  suggestedDrills: z.array(z.string()).describe('A list of targeted drills to enhance the athlete\'s skills.'),
});
export type AiPerformanceInsightOutput = z.infer<typeof AiPerformanceInsightOutputSchema>;

export async function aiPerformanceInsight(input: AiPerformanceInsightInput): Promise<AiPerformanceInsightOutput> {
  return aiPerformanceInsightFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPerformanceInsightPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: AiPerformanceInsightInputSchema},
  output: {schema: AiPerformanceInsightOutputSchema},
  prompt: `You are an AI potential scout for young athletes in rural India. Your goal is to analyze the provided trial data for an athlete and identify their specific strengths and areas for improvement.

Athlete Name: {{{athleteName}}}
Sport: {{{sport}}}

Trial Data:
{{#each trialData}}
- Date: {{{date}}}, Type: {{{type}}}, Value: {{{value}}} {{{unit}}}
{{/each}}

Based on the above trial data, provide a detailed analysis focusing on:
1.  **Strengths**: What are the athlete's standout abilities?
2.  **Areas for Improvement**: Where does the athlete need to focus?
3.  **Overall Analysis**: A summary of their talent profile.
4.  **Suggested Drills**: Specific exercises (assuming no equipment, just open ground) to enhance their skills.

Provide your response in JSON format.`,
});

const aiPerformanceInsightFlow = ai.defineFlow(
  {
    name: 'aiPerformanceInsightFlow',
    inputSchema: AiPerformanceInsightInputSchema,
    outputSchema: AiPerformanceInsightOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      if (!output) throw new Error('AI Insight generation failed.');
      return output;
    } catch (error: any) {
      console.error('AI Performance Insight Error:', error);
      const isTransient = error.message?.includes('503') || error.message?.includes('404') || error.message?.includes('429');
      if (isTransient) {
        throw new Error('The AI scouting service is currently adjusting capacity. Please wait 10 seconds and try again.');
      }
      throw new Error('The AI scouting service is temporarily unavailable. Please try again.');
    }
  }
);
