'use server';
/**
 * @fileOverview A flow to handle contact form submissions.
 * - submitContactForm - A function that handles the contact form submission.
 */
import { z } from 'zod';
import { ai } from '@/ai/genkit';

const ContactFormInputSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  email: z.string().email('Invalid email address.'),
  subject: z.string().min(1, 'Subject is required.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});
export type ContactFormInput = z.infer<typeof ContactFormInputSchema>;

const ContactFormOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});
type ContactFormOutput = z.infer<typeof ContactFormOutputSchema>;

const sendContactMessageFlow = ai.defineFlow(
  {
    name: 'sendContactMessageFlow',
    inputSchema: ContactFormInputSchema,
    outputSchema: ContactFormOutputSchema,
  },
  async (input) => {
    console.log('New contact form submission received:');
    console.log(`- Name: ${input.name}`);
    console.log(`- Email: ${input.email}`);
    console.log(`- Subject: ${input.subject}`);
    console.log(`- Message: ${input.message}`);

    // In a real application, this is where you would integrate with an
    // email service (like Nodemailer, SendGrid, etc.) to send the email
    // to support@truejobsindia.com.
    // For this prototype, we'll just simulate a successful submission.

    return {
      success: true,
      message:
        'Thanks for contacting us! Our team will be in touch with a response to your queries as soon as possible.',
    };
  }
);

export async function submitContactForm(input: ContactFormInput): Promise<ContactFormOutput> {
  return sendContactMessageFlow(input);
}
