'use server';

import { provideRealTimeFeedback } from '@/ai/flows/provide-real-time-feedback';
import type { ProvideRealTimeFeedbackInput } from '@/ai/flows/provide-real-time-feedback';

export async function getRealTimeFeedback(input: ProvideRealTimeFeedbackInput) {
  try {
    const feedback = await provideRealTimeFeedback(input);
    return { success: true, data: feedback };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get feedback from AI.' };
  }
}
