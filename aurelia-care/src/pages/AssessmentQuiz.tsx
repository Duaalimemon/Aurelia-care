import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Heart, RotateCcw } from 'lucide-react';
import { recommend } from '../lib/recommendations';
import { supabase } from '../lib/supabaseClient';
import type { AssessmentAnswers, Concern } from '../types';

const steps = [
  { title: 'What’s on your skin lately?', sub: 'Choose all that feel familiar.' },
  { title: 'Where are you in your cycle story?', sub: 'There’s no wrong answer. Choose what feels closest.' },
  { title: 'How have you been feeling day to day?', sub: 'A little context helps us offer a gentler starting point.' },
  { title: 'What does your routine look like?', sub: 'We’ll meet you where you are.' },
];
const defaults: AssessmentAnswers = { concerns: [], cycle: '', lifestyle: [], routine: '' };
const concerns: Concern[] = ['jawline acne', 'dryness', 'dullness', 'sensitivity'];
const options = [
  ['Regular cycle', 'Irregular or PCOS symptoms', 'Perimenopause', 'Currently on my period', 'Luteal phase'],
  ['High stress', 'Poor sleep', 'Sensitive to dairy or sugar', 'Could drink more water'],
  ['Minimalist (1–2 products)', 'Moderate (3–4 products)', 'Multi-step (5+ products)'],
];
const symbols = [['◉','◌','✧','❋'], ['◒','↝','☼','◡','◕'], ['◌','☾','❋','↟'], ['○','◉','✳']];

export default function AssessmentQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswers>(defaults);
  const [saved, setSaved] = useState(false);
  const toggle = (field: 'concerns' | 'lifestyle', value: string) => setAnswers(old => {
    const current = old[field] as string[];
    return { ...old, [field]: current.includes(value) ? current.filter(item => item !== value) : [...current, value] };
  });
  const selectedOptions: string[] = step === 0 ? concerns : options[step - 1];
  const canContinue = step === 0 ? answers.concerns.length > 0 : step === 1 ? !!answers.cycle : step === 2 ? answers.lifestyle.length > 0 : !!answers.routine;
  const save = async () => {
    const result = await supabase?.auth.getUser();
    const user = result?.data.user;
    if (user) {
      const { error } = await supabase!.from('assessments').insert({ user_id: user.id, answers, recommendations: recommend(answers) });
      if (error) { window.alert('We couldn’t save just now. Your recommendations are still here to review.'); return; }
    }
    localStorage.setItem('aurelia-assessment', JSON.stringify({ answers, recommendation: recommend(answers), savedAt: new Date().toISOString() }));
    setSaved(true);
  };
  return <div className="quiz-page"><div className="quiz-shell">
    <div className="quiz-top"><Link to="/" className="brand"><span className="brand-mark"><Heart size={16}/></span><span>Aurelia <i>care</i></span></Link><span>YOUR PERSONAL CHECK-IN</span></div>
    <div className="quiz-progress-label"><span>{step < 4 ? `STEP ${step + 1} OF 5` : 'YOUR STARTING POINT'}</span><span>{step < 4 ? `${Math.round((step + 1) / 5 * 100)}%` : ''}</span></div>
    <div className="progress-track"><div style={{ width: `${(step + 1) / 5 * 100}%` }}/></div>
    <AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: .2 }} className="quiz-body">
      {step < 4 ? <>
        <div className="quiz-heading"><div className="eyebrow"><span className="eyebrow-dot"/> {['START WITH YOUR SKIN','YOUR CYCLE CONTEXT','LIFE, LATELY','YOUR CURRENT RITUAL'][step]}</div><h1>{steps[step].title}</h1><p>{steps[step].sub}</p></div>
        <div className="option-grid">{selectedOptions.map((option, index) => {
          const isSelected = step === 0 ? answers.concerns.includes(option as Concern) : step === 1 ? answers.cycle === option : step === 2 ? answers.lifestyle.includes(option) : answers.routine === option;
          const onSelect = () => { if (step === 0) toggle('concerns', option); else if (step === 1) setAnswers({ ...answers, cycle: option }); else if (step === 2) toggle('lifestyle', option); else setAnswers({ ...answers, routine: option }); };
          return <button key={option} onClick={onSelect} className={`option-card ${isSelected ? 'selected' : ''}`}><span className="option-emoji">{symbols[step][index]}</span><span>{option}</span><span className="option-check">{isSelected && <Check size={14}/>}</span></button>;
        })}</div>
        {step === 1 && <p className="quiz-helper">Cycle experiences vary. Skip tracking if it doesn’t feel right for you.</p>}
      </> : <div className="results">
        <div className="result-kicker"><span>✧</span> A GENTLE STARTING POINT FOR YOU</div><h1>Your care, in <em>context.</em></h1>
        <p className="result-intro">Based on what you shared, here’s a simple place to begin. Adjust anything to what feels comfortable for your skin.</p>
        <div className="result-columns"><div className="result-card"><div className="result-label">☼ &nbsp;YOUR MORNING</div>{recommend(answers).am.map(item => <div className="result-line" key={item}><Check size={14}/>{item}</div>)}</div><div className="result-card"><div className="result-label">☾ &nbsp;YOUR EVENING</div>{recommend(answers).pm.map(item => <div className="result-line" key={item}><Check size={14}/>{item}</div>)}</div></div>
        <div className="wellness-tip"><span>♡</span><div><b>A little inside-out care</b>{recommend(answers).wellness.map(item => <p key={item}>{item}</p>)}</div></div>
        <div className="medical-note"><b>A gentle reminder</b><span> {recommend(answers).note} This is general wellness education, not medical advice or a diagnosis. A healthcare professional can help with persistent concerns.</span></div>
        <button className="button button-primary save-button" onClick={save}>{saved ? 'Saved to your dashboard' : 'Save to my dashboard'} <ArrowRight size={16}/></button><Link to="/dashboard" className="after-save">View your dashboard</Link>
      </div>}
    </motion.div></AnimatePresence>
    <div className="quiz-controls">{step > 0 && <button className="button button-quiet" onClick={() => setStep(step - 1)}><ArrowLeft size={16}/> Back</button>}{step < 4 && <button disabled={!canContinue} className="button button-primary" onClick={() => setStep(step + 1)}>Continue <ArrowRight size={16}/></button>}{step === 4 && <button className="button button-quiet" onClick={() => { setStep(0); setAnswers(defaults); setSaved(false); }}><RotateCcw size={15}/> Start over</button>}</div>
    <p className="privacy-note">Your health details are personal. Saved information is private to your account.</p>
  </div></div>;
}
