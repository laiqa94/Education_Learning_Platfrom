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
  studentAnswer: z.string().describe('The student’s answer to a question or task.'),
  studentContext: z.string().optional().describe('Any relevant context about the student, their learning style, or past performance.'),
});

export type ProvideRealTimeFeedbackInput = z.infer<typeof ProvideRealTimeFeedbackInputSchema>;

const ProvideRealTimeFeedbackOutputSchema = z.object({
  feedback: z.string().describe('The real-time feedback and suggestions for the student.'),
  correctedAnswer: z.string().optional().describe('A corrected version of the student’s answer, if applicable.'),
  explanation: z.string().optional().describe('An explanation of why the student’s answer was incorrect and how to improve.'),
});

export type ProvideRealTimeFeedbackOutput = z.infer<typeof ProvideRealTimeFeedbackOutputSchema>;

export async function provideRealTimeFeedback(input: ProvideRealTimeFeedbackInput): Promise<ProvideRealTimeFeedbackOutput> {
  return provideRealTimeFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideRealTimeFeedbackPrompt',
  input: {schema: ProvideRealTimeFeedbackInputSchema},
  output: {schema: ProvideRealTimeFeedbackOutputSchema},
  prompt: `You are an AI tutor providing real-time feedback to a student during a lesson. Your tone should be friendly and encouraging.

  Here is the relevant context for the question:
  Lesson Content: {{{lessonContent}}}
  
  The student was asked a question and gave the following answer:
  Student's Answer: {{{studentAnswer}}}
  
  Here is more context on the question and the correct answer:
  Context: {{{studentContext}}}

  Your task is to evaluate the student's answer.
  - If the student's answer is correct, congratulate them and provide a brief, positive reinforcement.
  - If the student's answer is incorrect, gently tell them it's not quite right. Then, provide the correct answer and a clear, simple explanation of why it's correct, referencing the lesson content if helpful.

  Provide your response in the following fields:
  - feedback: A friendly and direct message to the student.
  - correctedAnswer: If the student was wrong, provide the correct answer.
  - explanation: If the student was wrong, provide an explanation.`,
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
