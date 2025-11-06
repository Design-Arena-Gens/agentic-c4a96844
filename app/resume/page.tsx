"use client";
import { useMemo, useState } from 'react';
import ResumeUploader from '@/components/ResumeUploader';
import { analyzeResume, type ResumeInsights } from '@/lib/analyze';

export default function ResumePage() {
  const [text, setText] = useState('');
  const [role, setRole] = useState('AI Engineer');
  const insights = useMemo<ResumeInsights | null>(() => {
    if (!text) return null;
    return analyzeResume(text, role);
  }, [text, role]);

  return (
    <div className="grid gap-6">
      <div className="card grid gap-4">
        <h1 className="text-2xl font-semibold">Resume Analyzer</h1>
        <p className="text-white/70">Upload your resume as PDF or text. Select your target role for tailored suggestions.</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="grid gap-3">
            <label className="text-sm">Target role</label>
            <select className="input" value={role} onChange={(e)=>setRole(e.target.value)}>
              {['AI Engineer','ML Engineer','Data Scientist','Frontend Engineer','Backend Engineer'].map(r=> (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <ResumeUploader onText={setText} />
            <textarea className="input h-48" placeholder="Or paste your resume text..." value={text} onChange={e=>setText(e.target.value)} />
          </div>
          <div className="grid gap-3">
            {insights ? (
              <div className="grid gap-4">
                <div className="card">
                  <h3 className="font-semibold mb-2">Summary</h3>
                  <p className="text-white/80">{insights.summary}</p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <Metric label="Readability" value={insights.scores.readability} />
                  <Metric label="Keywords" value={insights.scores.keywords} />
                  <Metric label="Structure" value={insights.scores.structure} />
                </div>
                <TagList title="Skills Detected" items={insights.skillsDetected} />
                <TagList title="Missing Skills" items={insights.missingSkills} />
                <div className="card">
                  <h3 className="font-semibold mb-2">Suggestions</h3>
                  <ul className="list-disc pl-5 text-white/80">
                    {insights.suggestions.map((s,i)=>(<li key={i}>{s}</li>))}
                  </ul>
                </div>
              </div>
            ) : (
              <p className="text-white/70">Upload a resume to see insights.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="card text-center">
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-xs text-white/70">{label}</div>
    </div>
  );
}

function TagList({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="card">
      <h3 className="font-semibold mb-2">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((s)=> (
          <span key={s} className="px-2 py-1 rounded-md bg-white/10 text-xs">{s}</span>
        ))}
      </div>
    </div>
  );
}
