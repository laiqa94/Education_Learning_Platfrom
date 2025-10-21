'use server';

/**
 * @fileOverview An AI agent that provides real-time feedback to students during lessons.
 *
 * - provideRealTimeFeedback - A function that provides real-time feedback and suggestions to students.
 * - ProvideRealTimeFeedbackInput - The input type for the provideRealTimeFeedback function.
 * - ProvideRealTimeFeedbackOutput - The return type for the provideRealTimeFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideRealTimeFeedbackInputSchema = z.object({
  lessonContent: z.string().describe('The content of the current lesson.'),
  studentAnswer: z.string().describe('The student\u2019s answer to a question or task.'),
  studentContext: z.string().optional().describe('Any relevant context about the student, their learning style, or past performance.'),
});

export type ProvideRealTimeFeedbackInput = z.infer<typeof ProvideRealTimeFeedbackInputSchema>;

const ProvideRealTimeFeedbackOutputSchema = z.object({
  feedback: z.string().describe('The real-time feedback and suggestions for the student.'),
  correctedAnswer: z.string().optional().describe('A corrected version of the student\u2019s answer, if applicable.'),
  explanation: z.string().optional().describe('An explanation of why the student\u2019s answer was incorrect and how to improve.'),
});

export type ProvideRealTimeFeedbackOutput = z.infer<typeof ProvideRealTimeFeedbackOutputSchema>;

export async function provideRealTimeFeedback(input: ProvideRealTimeFeedbackInput): Promise<ProvideRealTimeFeedbackOutput> {
  return provideRealTimeFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideRealTimeFeedbackPrompt',
  input: {schema: ProvideRealTimeFeedbackInputSchema},
  output: {schema: ProvideRealTimeFeedbackOutputSchema},
  prompt: `You are an AI tutor providing real-time feedback to a student during a lesson.

  Lesson Content: {{{lessonContent}}}
  Student Answer: {{{studentAnswer}}}
  Student Context: {{{studentContext}}}

  Provide feedback to the student, including suggestions for improvement. If the answer is incorrect, provide a corrected answer and an explanation.
  Ensure that the feedback is encouraging and helpful.

  Output:
  - feedback
  - correctedAnswer (optional)
  - explanation (optional)`,
});

const provideRealTimeFeedbackFlow = ai.defineFlow(
  {
    name: 'provideRealTimeFeedbackFlow',
    inputSchema: ProvideRealTimeFeedbackInputSchema,
    outputSchema: ProvideRealTimeFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
