'use server';

import { provideTutoringExplanation } from '@/ai/flows/provide-ai-tutoring-explanations';
import type { ProvideTutoringExplanationInput } from '@/ai/flows/provide-ai-tutoring-explanations';

export async function getTutoringExplanation(input: ProvideTutoringExplanationInput) {
  try {
    const explanation = await provideTutoringExplanation(input);
    return { success: true, data: explanation };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get explanation from AI.' };
  }
}
