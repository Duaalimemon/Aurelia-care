export type Concern = 'jawline acne' | 'dryness' | 'dullness' | 'sensitivity';
export type AssessmentAnswers = { concerns: Concern[]; cycle: string; lifestyle: string[]; routine: string };
export type Recommendation = { am: string[]; pm: string[]; wellness: string[]; note: string };
