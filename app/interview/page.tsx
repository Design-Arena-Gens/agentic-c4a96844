"use client";
import { useEffect, useMemo, useRef, useState } from 'react';
import { getQuestions, scoreAnswer } from '@/lib/interview';

export default function InterviewPage() {
  const [goal, setGoal] = useState('AI Engineer');
  const [current, setCurrent] = useState(0);
  const questions = useMemo(()=>getQuestions(goal), [goal]);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<{ score: number; hits: string[]; feedback: string } | null>(null);
  const recRef = useRef<any>(null);
  const [recording, setRecording] = useState(false);

  useEffect(() => { setAnswer(''); setResult(null); setCurrent(0); }, [goal]);

  function evaluate() {
    const q = questions[current];
    if (!q) return;
    setResult(scoreAnswer(answer, q.rubricKeywords));
  }

  function startRecording() {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SpeechRecognition) {
      alert('Your browser does not support Speech Recognition.');
      return;
    }
    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';
    rec.onresult = (e: any) => {
      let transcript = '';
      for (let i = e.resultIndex; i < e.results.length; ++i) transcript += e.results[i][0].transcript;
      setAnswer(prev => (prev ? prev + ' ' : '') + transcript);
    };
    rec.onend = () => setRecording(false);
    rec.start();
    recRef.current = rec;
    setRecording(true);
  }

  function stopRecording() { recRef.current?.stop?.(); setRecording(false); }

  const q = questions[current];

  return (
    <div className="grid gap-6">
      <div className="card grid gap-4">
        <h1 className="text-2xl font-semibold">Interview Prep</h1>
        <div className="grid md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="text-sm">Role</label>
            <select className="input" value={goal} onChange={(e)=>setGoal(e.target.value)}>
              {['AI Engineer','Frontend Engineer'].map(r => (<option key={r} value={r}>{r}</option>))}
            </select>
          </div>
          <div className="md:col-span-2 text-white/70">Practice with rubric-based scoring and optional voice input.</div>
        </div>
        {q && (
          <div className="grid gap-3">
            <div className="font-semibold">Question {current+1} of {questions.length}</div>
            <div className="text-white/90">{q.question}</div>
            <textarea className="input h-40" value={answer} onChange={(e)=>setAnswer(e.target.value)} placeholder="Speak or type your answer..." />
            <div className="flex gap-3">
              {!recording ? (
                <button className="btn" onClick={startRecording}>Start Voice</button>
              ) : (
                <button className="btn" onClick={stopRecording}>Stop</button>
              )}
              <button className="btn" onClick={evaluate}>Get Feedback</button>
              <button className="btn" onClick={()=>{ setCurrent((current+1)%questions.length); setAnswer(''); setResult(null); }}>Next</button>
            </div>
            {result && (
              <div className="card">
                <div className="text-3xl font-bold">{result.score}</div>
                <div className="text-xs text-white/70 mb-2">Score</div>
                <div className="text-white/80">{result.feedback}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
