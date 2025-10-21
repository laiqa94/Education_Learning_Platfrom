'use server';

/**
 * @fileOverview An AI tutoring agent that provides personalized explanations on complex concepts.
 *
 * - provideTutoringExplanation - A function that handles the tutoring process.
 * - ProvideTutoringExplanationInput - The input type for the provideTutoringExplanation function.
 * - ProvideTutoringExplanationOutput - The return type for the provideTutoringExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideTutoringExplanationInputSchema = z.object({
  topic: z.string().describe('The topic the student wants to learn about.'),
  studentLevel: z.string().describe('The student level (e.g., beginner, intermediate, advanced).'),
  specificQuestion: z.string().optional().describe('A specific question from the student about the topic.'),
  previousExplanations: z.array(z.string()).optional().describe('Previous explanations given to the student, for context.'),
});
export type ProvideTutoringExplanationInput = z.infer<typeof ProvideTutoringExplanationInputSchema>;

const ProvideTutoringExplanationOutputSchema = z.object({
  explanation: z.string().describe('A personalized explanation of the topic.'),
  additionalResources: z.array(z.string()).optional().describe('Optional list of URLs to additional resources for the student.'),
  followUpQuestions: z.array(z.string()).optional().describe('Optional list of follow-up questions to test the student understanding.'),
});
export type ProvideTutoringExplanationOutput = z.infer<typeof ProvideTutoringExplanationOutputSchema>;

export async function provideTutoringExplanation(input: ProvideTutoringExplanationInput): Promise<ProvideTutoringExplanationOutput> {
  return provideTutoringExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideTutoringExplanationPrompt',
  input: {schema: ProvideTutoringExplanationInputSchema},
  output: {schema: ProvideTutoringExplanationOutputSchema},
  prompt: `You are an expert tutor, skilled at explaining complex topics to students of all levels.

  The student wants to learn about: {{{topic}}}
  The student level is: {{{studentLevel}}}

  {{#if specificQuestion}}
  The student has a specific question: {{{specificQuestion}}}
  {{/if}}

  {{#if previousExplanations}}
  Here are some previous explanations that have been given to the student:
  {{#each previousExplanations}}
  - {{{this}}}
  {{/each}}
  Use this information to tailor your explanation.
  {{/if}}

  Provide a clear, concise, and personalized explanation of the topic. Include examples where appropriate.
  Suggest additional resources (e.g., links to websites, videos) that the student can use to further their understanding.
  Suggest follow-up questions to test the student\'s understanding of the material.
  Be encouraging and supportive.
  `,
});

const provideTutoringExplanationFlow = ai.defineFlow(
  {
    name: 'provideTutoringExplanationFlow',
    inputSchema: ProvideTutoringExplanationInputSchema,
    outputSchema: ProvideTutoringExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
