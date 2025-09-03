'use server';

import { symptomChecker } from '@/ai/flows/ai-symptom-checker';

export async function getDiagnosisAction(symptoms: string) {
    try {
        const result = await symptomChecker(symptoms);
        return { diagnosis: result.diagnosis, error: null };
    } catch (e) {
        console.error(e);
        return { diagnosis: null, error: 'An error occurred while checking symptoms.' };
    }
}
