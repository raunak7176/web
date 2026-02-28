'use server';
/**
 * @fileOverview This file provides a Genkit flow for intelligently interpreting
 * natural language search queries to filter job information across various categories.
 *
 * - intelligentJobSearch - A function that processes a user's natural language query.
 * - IntelligentJobSearchInput - The input type for the intelligentJobSearch function.
 * - IntelligentJobSearchOutput - The return type for the intelligentJobSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema Definition
const IntelligentJobSearchInputSchema = z.object({
  query: z.string().describe("The user's natural language query for job information."),
});
export type IntelligentJobSearchInput = z.infer<typeof IntelligentJobSearchInputSchema>;

// Output Schema Definition
const IntelligentJobSearchOutputSchema = z.object({
  categories: z.array(z.enum(['jobs', 'results', 'admit_cards', 'answer_keys', 'syllabus', 'scholarships']))
    .describe("An array of categories the user is interested in (e.g., 'jobs', 'results', 'admit_cards'). If no specific category is mentioned, default to ['jobs', 'results', 'admit_cards']."),
  keywords: z.array(z.string()).nullable().optional().describe("Keywords extracted from the query, such as job roles, exam names, company names, or specific topics."),
  location: z.string().nullable().optional().describe("Geographical location mentioned in the query, if any (e.g., 'Delhi', 'remote')."),
  timeframe: z.string().nullable().optional().describe("A descriptive string indicating the desired time frame for the information, e.g., 'latest', 'this month', 'released today', 'in the last 7 days'. If not specified, assume 'latest' or most recent."),
  matchPreference: z.enum(['loose', 'exact']).default('loose').describe("Indicates whether to prioritize broad or exact matches for keywords. Default to 'loose'."),
  originalQuery: z.string().describe("The original user query."),
  confidenceScore: z.number().min(0).max(1).default(1.0).describe("A score (0-1) indicating the model's confidence in accurately interpreting the user's query."),
});
export type IntelligentJobSearchOutput = z.infer<typeof IntelligentJobSearchOutputSchema>;

// Genkit Prompt Definition
const intelligentJobSearchPrompt = ai.definePrompt({
  name: 'intelligentJobSearchPrompt',
  input: { schema: IntelligentJobSearchInputSchema },
  output: { schema: IntelligentJobSearchOutputSchema },
  prompt: `You are an intelligent search assistant for a Job Information Portal. Your goal is to interpret a user's natural language query and extract structured information to filter job listings, exam results, admit cards, answer keys, syllabus, and scholarships.

Analyze the user's query and extract the following details into a JSON object conforming to the output schema:
- \`categories\`: An array of categories the user is interested in. Possible values are 'jobs', 'results', 'admit_cards', 'answer_keys', 'syllabus', 'scholarships'. If no specific category is mentioned, assume 'jobs', 'results', and 'admit_cards'. Prioritize categories explicitly mentioned.
- \`keywords\`: An array of important keywords from the query, such as job roles, exam names, company names, or specific topics. Empty if none found.
- \`location\`: Any geographical location mentioned in the query (e.g., 'Delhi', 'remote'). Empty if none found.
- \`timeframe\`: A descriptive string indicating any temporal constraints like 'latest', 'this month', 'released today', 'in the last 7 days'. If not specified, assume 'latest'.
- \`matchPreference\`: 'loose' for broad searches, 'exact' for precise matches. Default to 'loose'.
- \`originalQuery\`: The exact original query provided by the user.
- \`confidenceScore\`: A number from 0 to 1, indicating how confident you are in accurately interpreting the user's query. 1.0 means very confident, 0.5 means moderately confident, and 0.0 means very unsure.

Here are some examples of user queries and desired interpretations:

Query: "latest government jobs for software developers"
Output: {
  "categories": ["jobs"],
  "keywords": ["government jobs", "software developers"],
  "location": null,
  "timeframe": "latest",
  "matchPreference": "loose",
  "originalQuery": "latest government jobs for software developers",
  "confidenceScore": 1.0
}

Query: "admit card for bank exams released this month"
Output: {
  "categories": ["admit_cards"],
  "keywords": ["bank exams"],
  "location": null,
  "timeframe": "this month",
  "matchPreference": "loose",
  "originalQuery": "admit card for bank exams released this month",
  "confidenceScore": 1.0
}

Query: "results for UPSC civil services exam"
Output: {
  "categories": ["results"],
  "keywords": ["UPSC civil services exam"],
  "location": null,
  "timeframe": "latest",
  "matchPreference": "loose",
  "originalQuery": "results for UPSC civil services exam",
  "confidenceScore": 1.0
}

Query: "scholarships for engineering students"
Output: {
  "categories": ["scholarships"],
  "keywords": ["engineering students"],
  "location": null,
  "timeframe": "latest",
  "matchPreference": "loose",
  "originalQuery": "scholarships for engineering students",
  "confidenceScore": 1.0
}

Query: "syllabus for SSC CGL"
Output: {
  "categories": ["syllabus"],
  "keywords": ["SSC CGL"],
  "location": null,
  "timeframe": "latest",
  "matchPreference": "loose",
  "originalQuery": "syllabus for SSC CGL",
  "confidenceScore": 1.0
}

Query: "any new jobs"
Output: {
  "categories": ["jobs", "results", "admit_cards"],
  "keywords": [],
  "location": null,
  "timeframe": "latest",
  "matchPreference": "loose",
  "originalQuery": "any new jobs",
  "confidenceScore": 0.8
}

Query: "Software Engineer jobs in Bangalore last week"
Output: {
  "categories": ["jobs"],
  "keywords": ["Software Engineer"],
  "location": "Bangalore",
  "timeframe": "last week",
  "matchPreference": "loose",
  "originalQuery": "Software Engineer jobs in Bangalore last week",
  "confidenceScore": 1.0
}

Query: "{{query}}"`
});

// Genkit Flow Definition
const intelligentJobSearchFlow = ai.defineFlow(
  {
    name: 'intelligentJobSearchFlow',
    inputSchema: IntelligentJobSearchInputSchema,
    outputSchema: IntelligentJobSearchOutputSchema,
  },
  async (input) => {
    const { output } = await intelligentJobSearchPrompt(input);
    return output!;
  }
);

// Exported wrapper function
export async function intelligentJobSearch(input: IntelligentJobSearchInput): Promise<IntelligentJobSearchOutput> {
  return intelligentJobSearchFlow(input);
}
