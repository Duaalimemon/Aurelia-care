import type { AssessmentAnswers, Recommendation } from '../types';

export function recommend(a: AssessmentAnswers): Recommendation {
  const acne = a.concerns.includes('jawline acne');
  const dry = a.concerns.includes('dryness') || a.concerns.includes('sensitivity');
  const am = ['Gentle, low-foam cleanser', 'Lightweight moisturizer', 'Broad-spectrum SPF 30+'];
  const pm = ['Gentle cleanser', dry ? 'Barrier-supporting moisturizer' : 'Non-comedogenic moisturizer'];
  if (acne) pm.splice(1, 0, 'Optional: low-strength salicylic acid 1–2 nights weekly');
  if (a.concerns.includes('dullness') && !dry) am.splice(1, 0, 'Optional: gentle vitamin C serum');
  const wellness = ['Build a regular, nourishing meal rhythm', 'Keep water nearby and sip through the day'];
  if (a.lifestyle.includes('High stress')) wellness.push('Try a short daily wind-down or breathing break');
  if (a.lifestyle.includes('Poor sleep')) wellness.push('Aim for a consistent, restful sleep schedule');
  wellness.push(a.cycle === 'Irregular or PCOS symptoms' ? 'Track patterns and discuss persistent cycle changes with a clinician' : 'Notice how your skin and energy shift across your cycle');
  return { am, pm, wellness, note: dry ? 'Keep the routine simple and introduce one product at a time.' : 'Start gently; add only one new active at a time and track how your skin responds.' };
}
