import { FiCheck, FiX, FiBriefcase, FiPercent } from "react-icons/fi";

export default function MatchResults({ matches, resumeName }) {
  if (!matches || matches.length === 0) {
    return (
      <div className="text-center py-12 px-4 rounded-3xl bg-slate-50 border border-slate-100 border-dashed animate-fade-in">
        <span className="text-4xl mb-4 block">🔍</span>
        <h3 className="text-lg font-bold text-slate-700 mb-2">No Jobs Available</h3>
        <p className="text-slate-500 text-sm max-w-sm mx-auto">
          Add some job descriptions using the "Add JD" tab to see match scores for <span className="font-semibold text-slate-700">{resumeName || "this candidate"}</span>.
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-800">
          Ranked Matches
          {resumeName && <span className="font-normal text-slate-500 text-sm ml-2">for {resumeName}</span>}
        </h3>
        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold border border-slate-200">
          {matches.length} Job{matches.length !== 1 && 's'} Found
        </span>
      </div>

      <div className="space-y-6">
        {matches.map((match) => (
          <MatchCard key={match.jobId} match={match} />
        ))}
      </div>
    </div>
  );
}

function MatchCard({ match }) {
  // Determine color scheme based on score
  let scoreTheme = {
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
    bar: "bg-red-500",
    barBg: "bg-red-100",
    shadow: "shadow-red-500/20"
  };

  if (match.score >= 75) {
    scoreTheme = {
      bg: "bg-emerald-50",
      text: "text-emerald-700",
      border: "border-emerald-200",
      bar: "bg-emerald-500",
      barBg: "bg-emerald-100",
      shadow: "shadow-emerald-500/20"
    };
  } else if (match.score >= 40) {
    scoreTheme = {
      bg: "bg-amber-50",
      text: "text-amber-700",
      border: "border-amber-200",
      bar: "bg-amber-500",
      barBg: "bg-amber-100",
      shadow: "shadow-amber-500/20"
    };
  }

  return (
    <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] transition-all hover:shadow-[0_8px_30px_rgb(16,185,129,0.08)] hover:border-emerald-200">
      
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h4 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <FiBriefcase className="text-emerald-500" />
            {match.role || "Untitled Role"}
          </h4>
          <p className="text-sm text-slate-500 mt-1 line-clamp-1">{match.summary}</p>
        </div>

        {/* Score Badge */}
        <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl border ${scoreTheme.bg} ${scoreTheme.border} ${scoreTheme.text} shadow-sm ${scoreTheme.shadow}`}>
          <span className="text-2xl font-black">{match.score}</span>
          <FiPercent className="w-4 h-4 opacity-70 relative top-[2px]" />
        </div>
      </div>

      {/* Progress Bar & Experience Callout */}
      <div className="mb-6">
        <div className="flex justify-between items-end text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">
          <span>Match Confidence</span>
          <span>{match.score}%</span>
        </div>
        <div className={`w-full h-2.5 rounded-full ${scoreTheme.barBg} overflow-hidden mb-3`}>
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out ${scoreTheme.bar}`}
            style={{ width: `${match.score}%` }}
          />
        </div>

        {/* Context Grid: Experience & Salary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          
          {/* Experience Comparison */}
          <div className="flex flex-col gap-1.5 p-3 rounded-xl border border-slate-100 bg-slate-50/50">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-semibold">Req. Experience</span>
              <span className="font-bold text-slate-700">{match.jobExperience ? `${match.jobExperience} yrs` : "N/A"}</span>
            </div>
            <div className={`flex justify-between items-center text-xs pt-1 border-t ${match.experiencePenalty ? 'border-red-100' : 'border-slate-100'}`}>
              <span className="text-slate-500 font-semibold">Candidate Exp.</span>
              <div className="flex items-center gap-2">
                <span className={`font-bold ${match.experiencePenalty ? 'text-red-500' : 'text-slate-700'}`}>
                  {match.resumeExperience !== null ? `${match.resumeExperience} yrs` : "Not detected"}
                </span>
                {match.experiencePenalty && (
                  <span className="bg-red-100 text-red-600 font-black px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wider" title="Penalty for lower experience">-15%</span>
                )}
              </div>
            </div>
          </div>

          {/* Salary Comparison */}
          <div className="flex flex-col gap-1.5 p-3 rounded-xl border border-slate-100 bg-slate-50/50">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-semibold">JD Salary</span>
              <span className="font-bold text-slate-700 max-w-[120px] truncate" title={match.jobSalary}>{match.jobSalary || "N/A"}</span>
            </div>
            <div className={`flex justify-between items-center text-xs pt-1 border-t ${
              match.salaryStatus === 'less' || match.salaryStatus === 'equal' ? 'border-emerald-100' : 
              match.salaryStatus === 'more' ? 'border-red-100' : 
              'border-slate-100'
            }`}>
              <span className="text-slate-500 font-semibold">Candidate Salary</span>
              <div className="flex items-center gap-2 text-right">
                <span className={`font-bold max-w-[90px] truncate ${
                  match.salaryStatus === 'more' ? 'text-red-500' : 
                  match.salaryStatus === 'less' || match.salaryStatus === 'equal' ? 'text-emerald-600' : 
                  'text-slate-700'
                }`} title={match.resumeSalary}>
                  {match.resumeSalary || "Not detected"}
                </span>
                {match.salaryStatus === 'less' && (
                  <span className="bg-emerald-100 text-emerald-700 font-black px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wider" title="Salary request is less than budget">+5%</span>
                )}
                {match.salaryStatus === 'equal' && (
                  <span className="bg-emerald-100 text-emerald-700 font-black px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wider" title="Salary matches exactly">+2%</span>
                )}
                {match.salaryStatus === 'more' && (
                  <span className="bg-red-100 text-red-600 font-black px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wider" title="Salary request is above budget">-10%</span>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Skills Breakdown */}
      <div>
        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Required Skills</h5>
        {match.skillBreakdown && match.skillBreakdown.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {match.skillBreakdown.map((s, i) => (
              <span
                key={i}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold border ${
                  s.presentInResume
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-slate-50 text-slate-500 border-slate-200"
                }`}
              >
                {s.presentInResume ? (
                  <FiCheck className="w-4 h-4 text-emerald-500" />
                ) : (
                  <FiX className="w-4 h-4 text-slate-400" />
                )}
                {s.skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400 italic">No specific skills listed for this job.</p>
        )}
      </div>
    
    </div>
  );
}
