'use server';
/**
 * @fileOverview A flow to interact with the Google Indexing API.
 * - notifyGoogleIndexing - A function to send a URL to the Google Indexing API.
 */
import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { GoogleAuth } from 'google-auth-library';

const IndexingInputSchema = z.object({
  url: z.string().url('A valid URL is required.'),
  type: z.enum(['URL_UPDATED', 'URL_DELETED']),
});
export type IndexingInput = z.infer<typeof IndexingInputSchema>;

const IndexingOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  response: z.any().optional(),
});
export type IndexingOutput = z.infer<typeof IndexingOutputSchema>;

const INDEXING_API_ENDPOINT = 'https://indexing.googleapis.com/v3/urlNotifications:publish';

const notifyGoogleIndexingFlow = ai.defineFlow(
  {
    name: 'notifyGoogleIndexingFlow',
    inputSchema: IndexingInputSchema,
    outputSchema: IndexingOutputSchema,
  },
  async ({ url, type }) => {
    // These environment variables must be set up in your hosting environment.
    const privateKey = process.env.GOOGLE_INDEXING_PRIVATE_KEY;
    const clientEmail = process.env.GOOGLE_INDEXING_CLIENT_EMAIL;

    if (!privateKey || !clientEmail) {
      console.error('Google Indexing API credentials are not configured.');
      return {
        success: false,
        message: 'Indexing API credentials are not set up on the server.',
      };
    }

    try {
      const auth = new GoogleAuth({
        credentials: {
          client_email: clientEmail,
          private_key: privateKey.replace(/\\n/g, '\n'), // Handle newline characters
        },
        scopes: ['https://www.googleapis.com/auth/indexing'],
      });

      const client = await auth.getClient();

      const response = await client.request({
        url: INDEXING_API_ENDPOINT,
        method: 'POST',
        data: {
          url,
          type,
        },
      });

      console.log('Successfully submitted URL to Google Indexing API:', response.data);
      return {
        success: true,
        message: `URL successfully submitted to Google for ${type}.`,
        response: response.data,
      };
    } catch (error: any) {
      console.error('Failed to submit URL to Google Indexing API:', error.response?.data || error.message);
      return {
        success: false,
        message: 'Failed to submit URL to Google Indexing API.',
        response: error.response?.data || error.message,
      };
    }
  }
);

export async function notifyGoogleIndexing(input: IndexingInput): Promise<IndexingOutput> {
  return notifyGoogleIndexingFlow(input);
}
