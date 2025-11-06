"use client";
import { useEffect, useMemo, useState } from 'react';
import { computeWeeklyInsights, getProgress, recordProgress, type ProgressEvent } from '@/lib/progress';
import { Chart, BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function DashboardPage() {
  const [events, setEvents] = useState<ProgressEvent[]>([]);

  useEffect(() => { setEvents(getProgress()); }, []);

  const insights = useMemo(()=>computeWeeklyInsights(events), [events]);

  function addEvent(form: FormData) {
    const evt: ProgressEvent = {
      date: new Date().toISOString(),
      skill: String(form.get('skill') || 'general'),
      minutes: Number(form.get('minutes') || 30),
      note: String(form.get('note') || '')
    };
    recordProgress(evt);
    setEvents(getProgress());
  }

  return (
    <div className="grid gap-6">
      <div className="card grid gap-4">
        <h1 className="text-2xl font-semibold">Progress Dashboard</h1>
        <form action={(formData)=>addEvent(formData)} className="grid md:grid-cols-5 gap-3 items-end">
          <div>
            <label className="text-sm">Skill</label>
            <input className="input" name="skill" placeholder="e.g., PyTorch" />
          </div>
          <div>
            <label className="text-sm">Minutes</label>
            <input className="input" name="minutes" type="number" min={5} step={5} defaultValue={30} />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm">Note</label>
            <input className="input" name="note" placeholder="What did you work on?" />
          </div>
          <button className="btn" type="submit">Add</button>
        </form>
      </div>
      {insights.length > 0 && <BarChart insights={insights} />}
      {insights.length > 0 && (
        <div className="card">
          <h2 className="font-semibold mb-2">Weekly Focus</h2>
          <div className="grid md:grid-cols-3 gap-3">
            {insights.map(i => (
              <div key={i.weekLabel} className="card">
                <div className="text-sm text-white/70">{i.weekLabel}</div>
                <div className="text-2xl font-bold">{Math.round(i.totalMinutes)}m</div>
                <div className="text-xs text-white/70">Top: {i.focusSkills.join(', ') || '?'}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function BarChart({ insights }: { insights: ReturnType<typeof computeWeeklyInsights> }) {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  useEffect(() => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: insights.map(i=>i.weekLabel),
        datasets: [{
          label: 'Minutes',
          data: insights.map(i=>i.totalMinutes),
          backgroundColor: '#6366f1'
        }]
      },
      options: { responsive: true, scales: { y: { beginAtZero: true } } }
    });
    return () => chart.destroy();
  }, [canvas, insights]);
  
  return (
    <div className="card">
      <h2 className="font-semibold mb-2">Weekly Minutes</h2>
      <canvas ref={setCanvas as any} />
    </div>
  );
}
