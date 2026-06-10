"use client";

import { useState } from "react";
import UserForm from "../app/components/UserForm";
import RecommendationCard from "../app/components/RecommendationCard";

export default function Home() {
  const [recommendation, setRecommendation] = useState(null);
  const [submittedData, setSubmittedData] = useState(null);

  const handleRecommendation = (data, rec) => {
    setSubmittedData(data);
    setRecommendation(rec);
  };

  const handleReset = () => {
    setRecommendation(null);
    setSubmittedData(null);
  };

  return (
    <main className="min-h-screen bg-[#0F1117] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span className="font-semibold text-lg tracking-tight">AcadPath</span>
          </div>
          <a
            href="/submissions"
            className="text-sm text-white/50 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 11l3 3L22 4"/>
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
            </svg>
            View Submissions
          </a>
        </div>
      </header>

     
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-12 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 text-indigo-400 text-sm mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
          AI-Powered Academic Advisor
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-4">
          Find Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
            Academic Pathway
          </span>
        </h1>
        <p className="text-white/50 text-lg max-w-xl mx-auto">
          Tell us about your background and goals — we&apos;ll recommend the right academic credential to get you there.
        </p>
      </section>

      
      <section className="max-w-2xl mx-auto px-6 pb-20">
        {!recommendation ? (
          <UserForm onRecommendation={handleRecommendation} />
        ) : (
          <RecommendationCard
            data={submittedData}
            recommendation={recommendation}
            onReset={handleReset}
          />
        )}
      </section>
    </main>
  );
}