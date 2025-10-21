'use server';
/**
 * @fileOverview AI flow to generate a personalized learning path for a student.
 *
 * - generatePersonalizedLearningPath - Generates a personalized learning path based on student assessment and interests.
 * - PersonalizedLearningPathInput - The input type for the generatePersonalizedLearningPath function.
 * - PersonalizedLearningPathOutput - The return type for the generatePersonalizedLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathInputSchema = z.object({
  assessmentResults: z
    .string()
    .describe(
      'The results of the student assessment, including scores and areas of weakness.'
    ),
  interests: z.string().describe('The interests of the student.'),
  learningGoals: z
    .string()
    .describe('The learning goals of the student'),
});
export type PersonalizedLearningPathInput = z.infer<
  typeof PersonalizedLearningPathInputSchema
>;

const PersonalizedLearningPathOutputSchema = z.object({
  learningPath: z
    .string()
    .describe('A personalized learning path tailored to the student.'),
});
export type PersonalizedLearningPathOutput = z.infer<
  typeof PersonalizedLearningPathOutputSchema
>;

export async function generatePersonalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return generatePersonalizedLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: {schema: PersonalizedLearningPathInputSchema},
  output: {schema: PersonalizedLearningPathOutputSchema},
  prompt: `You are an expert AI tutor. Generate a personalized learning path for a student based on their assessment results, interests, and learning goals.

Assessment Results: {{{assessmentResults}}}
Interests: {{{interests}}}
Learning Goals: {{{learningGoals}}}

Create a learning path that addresses the student's weaknesses and incorporates their interests to keep them engaged. The learning path should include specific topics, resources, and activities.`,
});

const generatePersonalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
