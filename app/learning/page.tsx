"use client";
import { useMemo, useState } from 'react';
import { generatePlan, type PlanWeek } from '@/lib/plan';

export default function LearningPage() {
  const [goal, setGoal] = useState('AI Engineer');
  const plan = useMemo<PlanWeek[]>(() => generatePlan(goal), [goal]);

  return (
    <div className="grid gap-6">
      <div className="card grid gap-4">
        <h1 className="text-2xl font-semibold">Learning Paths</h1>
        <div className="grid md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="text-sm">Goal</label>
            <select className="input" value={goal} onChange={(e)=>setGoal(e.target.value)}>
              {['AI Engineer','ML Engineer','Data Scientist','Frontend Engineer','Backend Engineer'].map(r=> (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2 text-white/70">
            Built from free, high-quality resources. 12-week plan auto-rotates core themes.
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {plan.map((w)=> (
            <div key={w.week} className="card">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">Week {w.week}: {w.theme}</h3>
              </div>
              <ul className="list-disc pl-5 text-white/80 mb-3">
                {w.objectives.map((o,i)=>(<li key={i}>{o}</li>))}
              </ul>
              <div className="grid gap-2">
                {w.resources.map((r)=> (
                  <a key={r.url} className="text-brand-300 hover:underline" href={r.url} target="_blank" rel="noreferrer">{r.title}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
