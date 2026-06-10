"use client";

import { useEffect, useState } from "react";
import SubmissionTable from "../components/SubmissionTable";

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchSubmissions() {
      try {
        const res = await fetch("/api/get");
        if (!res.ok) throw new Error("Failed to fetch submissions");
        const data = await res.json();
        setSubmissions(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchSubmissions();
  }, []);

  return (
    <main className="min-h-screen bg-[#0F1117] text-white">
      
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span className="font-semibold text-lg tracking-tight group-hover:text-indigo-400 transition-colors">AcadPath</span>
          </a>
          <a
            href="/"
            className="text-sm text-white/50 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
            Back to Form
          </a>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-12 pb-20">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Submissions</h1>
          <p className="text-white/50">All pathway recommendation requests</p>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-white/40 text-sm">Loading submissions…</p>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-5 text-red-400 text-sm">
            <strong>Error:</strong> {error}. Make sure your Supabase environment variables are set correctly.
          </div>
        )}

        {!loading && !error && submissions.length === 0 && (
          <div className="text-center py-24 text-white/30">
            <svg className="mx-auto mb-4 opacity-40" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
            </svg>
            <p>No submissions yet. Be the first!</p>
          </div>
        )}

        {!loading && !error && submissions.length > 0 && (
          <SubmissionTable submissions={submissions} />
        )}
      </section>
    </main>
  );
}