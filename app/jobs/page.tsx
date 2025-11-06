"use client";
import { useMemo, useState } from 'react';
import { fetchJobsRemotive, scoreJob, type Job } from '@/lib/jobs';

export default function JobsPage() {
  const [query, setQuery] = useState('AI Engineer');
  const [goal, setGoal] = useState('AI Engineer');
  const [resume, setResume] = useState('');
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [loading, setLoading] = useState(false);

  const results = useMemo(() => {
    if (!jobs) return [] as Job[];
    return jobs
      .map(j => ({ ...j, score: scoreJob(j.description, resume, goal) }))
      .sort((a,b) => b.score - a.score);
  }, [jobs, resume, goal]);

  async function runSearch() {
    setLoading(true);
    try {
      const res = await fetch(`/api/jobs?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      setJobs(data.jobs || []);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6">
      <div className="card grid gap-4">
        <h1 className="text-2xl font-semibold">Job Matcher</h1>
        <div className="grid md:grid-cols-4 gap-3 items-end">
          <div>
            <label className="text-sm">Search</label>
            <input className="input" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="e.g., LLM Engineer" />
          </div>
          <div>
            <label className="text-sm">Goal</label>
            <input className="input" value={goal} onChange={(e)=>setGoal(e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm">Resume text (optional for better scoring)</label>
            <textarea className="input h-24" value={resume} onChange={(e)=>setResume(e.target.value)} placeholder="Paste your resume text..." />
          </div>
        </div>
        <div>
          <button className="btn" onClick={runSearch} disabled={loading}>{loading ? 'Searching?' : 'Search Jobs'}</button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="grid gap-4">
          {results.map((j)=> (
            <a key={j.id} href={j.url} target="_blank" rel="noreferrer" className="card grid gap-2 hover:bg-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{j.title}</div>
                  <div className="text-white/70 text-sm">{j.company} ? {j.location}</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{j.score}</div>
                  <div className="text-xs text-white/70">Fit score</div>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
