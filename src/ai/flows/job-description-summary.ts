'use server';
/**
 * @fileOverview A Genkit flow to generate a concise summary of a job description.
 *
 * - jobDescriptionSummary - A function that handles the job description summarization process.
 * - JobDescriptionSummaryInput - The input type for the jobDescriptionSummary function.
 * - JobDescriptionSummaryOutput - The return type for the jobDescriptionSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const JobDescriptionSummaryInputSchema = z.object({
  jobDescription: z.string().describe('The full job description text.'),
});
export type JobDescriptionSummaryInput = z.infer<typeof JobDescriptionSummaryInputSchema>;

const JobDescriptionSummaryOutputSchema = z.object({
  keyResponsibilities: z.string().describe('A concise summary of the key responsibilities of the job.'),
  requiredQualifications: z.string().describe('A concise summary of the required qualifications for the job.'),
  mainBenefits: z.string().describe('A concise summary of the main benefits offered for the job.'),
});
export type JobDescriptionSummaryOutput = z.infer<typeof JobDescriptionSummaryOutputSchema>;

export async function jobDescriptionSummary(input: JobDescriptionSummaryInput): Promise<JobDescriptionSummaryOutput> {
  return jobDescriptionSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobDescriptionSummaryPrompt',
  input: { schema: JobDescriptionSummaryInputSchema },
  output: { schema: JobDescriptionSummaryOutputSchema },
  prompt: `You are an expert HR assistant. Your task is to analyze the provided job description and extract the most important information.
Summarize the key responsibilities, required qualifications, and main benefits in a concise and clear manner.

Job Description:
{{{jobDescription}}}`,
});

const jobDescriptionSummaryFlow = ai.defineFlow(
  {
    name: 'jobDescriptionSummaryFlow',
    inputSchema: JobDescriptionSummaryInputSchema,
    outputSchema: JobDescriptionSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate job description summary.');
    }
    return output;
  }
);
