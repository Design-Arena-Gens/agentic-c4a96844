import './globals.css'
import type { Metadata } from 'next'
import { clsx } from 'clsx'

export const metadata: Metadata = {
  title: 'AI Career Accelerator',
  description: 'Personalized career development with open AI',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={clsx('min-h-screen antialiased')}> 
        <header className="border-b border-white/10">
          <div className="container flex items-center justify-between py-4">
            <a href="/" className="font-semibold">AI Career Accelerator</a>
            <nav className="flex gap-4 text-sm">
              <a className="hover:underline" href="/resume">Resume Analyzer</a>
              <a className="hover:underline" href="/learning">Learning Paths</a>
              <a className="hover:underline" href="/jobs">Job Matcher</a>
              <a className="hover:underline" href="/interview">Interview Prep</a>
              <a className="hover:underline" href="/dashboard">Dashboard</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="container py-8 text-xs text-white/60">Built with open tooling on Vercel</footer>
      </body>
    </html>
  )
}
