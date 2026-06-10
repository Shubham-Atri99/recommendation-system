"use client";

const PROGRAM_META = {
  "Certification Program": {
    icon: "🎓",
    color: "from-emerald-500 to-teal-500",
    badge: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    description: "Fast-track credential to build targeted skills",
  },
  DBA: {
    icon: "💼",
    color: "from-indigo-500 to-violet-500",
    badge: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
    description: "Doctor of Business Administration",
  },
  PhD: {
    icon: "🔬",
    color: "from-violet-500 to-purple-500",
    badge: "bg-violet-500/15 text-violet-400 border-violet-500/30",
    description: "Doctor of Philosophy — research-focused",
  },
  "Honorary Doctorate": {
    icon: "⭐",
    color: "from-amber-500 to-yellow-500",
    badge: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    description: "Recognition of outstanding achievement",
  },
};

export default function RecommendationCard({ data, recommendation, onReset }) {
  const meta = PROGRAM_META[recommendation?.program] || {
    icon: "📋",
    color: "from-indigo-500 to-violet-500",
    badge: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
    description: "Academic credential",
  };

  return (
    <div className="space-y-4 animate-fade-in">
     
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
       
        <div
          className={`absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br ${meta.color} opacity-20 blur-3xl`}
        />

        <div className="relative">
          <p className="text-white/40 text-sm mb-4">
            Recommendation for <span className="text-white/70 font-medium">{data.fullName}</span>
          </p>

         
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-4 ${meta.badge}`}>
            <span>{meta.icon}</span>
            {meta.description}
          </div>

          
          <h2
            className={`text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r ${meta.color} text-transparent bg-clip-text mb-2`}
          >
            {recommendation?.program}
          </h2>

          
          {recommendation?.reason && (
            <p className="text-white/60 text-sm leading-relaxed mt-4 border-t border-white/10 pt-4">
              {recommendation.reason}
            </p>
          )}

          
          {recommendation?.nextSteps && recommendation.nextSteps.length > 0 && (
            <div className="mt-5">
              <p className="text-white/50 text-xs uppercase tracking-wider mb-3">Suggested Next Steps</p>
              <ul className="space-y-2">
                {recommendation.nextSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-white/70">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs shrink-0 font-medium">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

     
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Qualification" value={data.qualification} />
        <Stat label="Experience" value={`${data.experience}+ yrs`} />
        <Stat label="Field" value={data.profession} />
      </div>

      
      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          onClick={onReset}
          className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white text-sm font-medium py-2.5 rounded-xl transition-colors"
        >
          Start Over
        </button>
        <a
          href="/submissions"
          className="flex-1 text-center bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium py-2.5 rounded-xl transition-colors"
        >
          View All Submissions
        </a>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
      <p className="text-white/35 text-xs mb-1">{label}</p>
      <p className="text-white text-sm font-medium truncate">{value || "—"}</p>
    </div>
  );
}