export default function Page() {
  return (
    <div className="grid gap-6">
      <section className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-2">Resume Analyzer</h2>
          <p className="text-white/80 mb-4">Upload your resume to identify gaps and get actionable improvements.</p>
          <a className="btn" href="/resume">Get Started</a>
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold mb-2">Learning Paths</h2>
          <p className="text-white/80 mb-4">Generate a 12-week plan tailored to your goal with free resources.</p>
          <a className="btn" href="/learning">Build Plan</a>
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold mb-2">Job Matcher</h2>
          <p className="text-white/80 mb-4">Find and rank jobs by fit score across multiple boards.</p>
          <a className="btn" href="/jobs">Match Jobs</a>
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold mb-2">Interview Prep</h2>
          <p className="text-white/80 mb-4">Practice questions with instant, AI-style feedback and voice input.</p>
          <a className="btn" href="/interview">Practice</a>
        </div>
      </section>
    </div>
  )
}