"use client";

const BADGE_COLORS = {
  "Certification Program": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  "DBA": "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
  "PhD": "bg-violet-500/15 text-violet-400 border-violet-500/30",
  "Honorary Doctorate": "bg-amber-500/15 text-amber-400 border-amber-500/30",
};

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function SubmissionTable({ submissions }) {
  return (
    <>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {["Certification Program", "DBA", "PhD", "Honorary Doctorate"].map((prog) => {
          const count = submissions.filter((s) => s.recommendation === prog).length;
          return (
            <div
              key={prog}
              className={`rounded-xl border p-3 ${BADGE_COLORS[prog] || "bg-white/5 border-white/10 text-white/50"}`}
            >
              <p className="text-2xl font-bold">{count}</p>
              <p className="text-xs opacity-70 mt-0.5">{prog}</p>
            </div>
          );
        })}
      </div>

      
      <div className="hidden md:block overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="text-left text-white/40 font-medium px-5 py-3.5">#</th>
              <th className="text-left text-white/40 font-medium px-5 py-3.5">Name</th>
              <th className="text-left text-white/40 font-medium px-5 py-3.5">Email</th>
              <th className="text-left text-white/40 font-medium px-5 py-3.5">Career Goal</th>
              <th className="text-left text-white/40 font-medium px-5 py-3.5">Recommendation</th>
              <th className="text-left text-white/40 font-medium px-5 py-3.5">Date</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((s, i) => (
              <tr
                key={s.id}
                className="border-b border-white/5 hover:bg-white/3 transition-colors last:border-0"
              >
                <td className="px-5 py-4 text-white/30">{i + 1}</td>
                <td className="px-5 py-4 font-medium text-white">{s.full_name}</td>
                <td className="px-5 py-4 text-white/50">{s.email}</td>
                <td className="px-5 py-4 text-white/60 max-w-[200px] truncate">{s.career_goal}</td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-block text-xs px-2.5 py-1 rounded-full border font-medium ${
                      BADGE_COLORS[s.recommendation] || "bg-white/10 text-white/50 border-white/10"
                    }`}
                  >
                    {s.recommendation || "—"}
                  </span>
                </td>
                <td className="px-5 py-4 text-white/40">{formatDate(s.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      <div className="md:hidden space-y-3">
        {submissions.map((s, i) => (
          <div key={s.id} className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium text-white text-sm">{s.full_name}</p>
                <p className="text-white/40 text-xs">{s.email}</p>
              </div>
              <span className="text-white/30 text-xs">#{i + 1}</span>
            </div>
            <p className="text-white/50 text-xs leading-relaxed">{s.career_goal}</p>
            <div className="flex items-center justify-between pt-1">
              <span
                className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
                  BADGE_COLORS[s.recommendation] || "bg-white/10 text-white/50 border-white/10"
                }`}
              >
                {s.recommendation || "—"}
              </span>
              <span className="text-white/30 text-xs">{formatDate(s.created_at)}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}