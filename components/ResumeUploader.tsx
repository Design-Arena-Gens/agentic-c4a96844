"use client";
import { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';

(pdfjsLib as any).GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/4.7.76/pdf.worker.min.js`;

export default function ResumeUploader({ onText }: { onText: (text: string) => void }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function extractText(file: File) {
    setError(null);
    setLoading(true);
    try {
      if (file.type === 'application/pdf') {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await (pdfjsLib as any).getDocument({ data: arrayBuffer }).promise;
        let text = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const pageText = content.items.map((it: any) => it.str).join(' ');
          text += '\n' + pageText;
        }
        onText(text);
      } else if (file.type.startsWith('text/')) {
        const text = await file.text();
        onText(text);
      } else {
        const text = await file.text();
        onText(text);
      }
    } catch (e: any) {
      setError(e?.message || 'Failed to parse file');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-3">
      <input
        className="block w-full text-sm text-white file:mr-4 file:rounded-md file:border-0 file:bg-brand-500 file:px-4 file:py-2 file:text-white file:hover:bg-brand-600"
        type="file"
        accept=".pdf,.txt,.md,.doc,.docx"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) extractText(f);
        }}
      />
      {loading && <p className="text-white/70">Extracting text?</p>}
      {error && <p className="text-red-400">{error}</p>}
    </div>
  );
}
