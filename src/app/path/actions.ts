'use server';

import { generatePersonalizedLearningPath } from '@/ai/flows/generate-personalized-learning-path';
import type { PersonalizedLearningPathInput } from '@/ai/flows/generate-personalized-learning-path';

export async function getLearningPath(input: PersonalizedLearningPathInput) {
  try {
    const path = await generatePersonalizedLearningPath(input);
    return { success: true, data: path };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate learning path from AI.' };
  }
}
