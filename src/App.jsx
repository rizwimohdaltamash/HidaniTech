import { useState } from "react";
import FileUploader from "./components/FileUploader";
import ParsedResult from "./components/ParsedResult";
import JobForm from "./components/JobForm";
import MatchResults from "./components/MatchResults";
import { FaFileAlt, FaBriefcase, FaLink } from "react-icons/fa";
import { HiOutlineSparkles, HiDocumentSearch } from "react-icons/hi";
import "./App.css";

const TABS = [
  { id: "parse", label: "Parse Resume", icon: <FaFileAlt className="w-4 h-4" /> },
  { id: "jd", label: "Add JD", icon: <FaBriefcase className="w-4 h-4" /> },
  { id: "match", label: "Match", icon: <FaLink className="w-4 h-4" /> },
];

export default function App() {
  const [tab, setTab] = useState("parse");

  // Parse tab state
  const [result, setResult] = useState(null);
  const [resumeId, setResumeId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Match tab state
  const [matchData, setMatchData] = useState(null);
  const [matchLoading, setMatchLoading] = useState(false);
  const [matchError, setMatchError] = useState(null);

  // ── Upload resume (parse + save to DB) ────────────────────────────────
  const handleResumeResult = (data) => {
    setResult(data);
    setResumeId(data.resumeId || null);
    setError(null);
  };

  // ── Trigger matching ──────────────────────────────────────────────────
  const handleMatch = async () => {
    if (!resumeId) {
      setMatchError("Upload a resume first (use the Parse Resume tab).");
      return;
    }

    setMatchLoading(true);
    setMatchError(null);
    setMatchData(null);

    try {
      const API_URL = "https://hidanitech-backend-1.onrender.com";
      const res = await fetch(`${API_URL}/api/match/${resumeId}`);
      const json = await res.json();
      if (json.success) {
        setMatchData(json.data);
      } else {
        setMatchError(json.error || "Match failed.");
      }
    } catch {
      setMatchError("Could not connect to server.");
    } finally {
      setMatchLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-emerald-200 selection:text-emerald-900 pb-12">
      
      {/* ── Soft Light Green Hero Section ── */}
      <div className="absolute top-0 w-full h-[400px] bg-gradient-to-b from-emerald-100/80 via-emerald-50/50 to-transparent z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02]"></div>
      </div>

      {/* ── Navigation Bar ───────────────────────────────────────── */}
      <nav className="relative z-20 border-b border-emerald-100/50 bg-white/70 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-center sm:justify-start">
            
            {/* Logo and App Name */}
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-2.5 rounded-xl shadow-[0_4px_12px_rgba(16,185,129,0.15)] ring-1 ring-emerald-100">
                <HiDocumentSearch className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-slate-800 flex items-center gap-1">
                  Hidani<span className="text-emerald-600">Tech</span>
                </span>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mt-0.5">Resume Parser</p>
              </div>
            </div>

          </div>
        </div>
      </nav>

      {/* ── Main Content Area ──────────────────────────────────── */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 pt-10 sm:px-6 lg:px-8">
        
        {/* ── Tab Navigation ── */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white/60 p-1.5 rounded-2xl ring-1 ring-emerald-200/50 shadow-sm backdrop-blur-md overflow-x-auto max-w-full">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-bold transition-all duration-300 rounded-xl whitespace-nowrap ${
                  tab === t.id
                    ? "text-emerald-700 bg-white shadow-[0_2px_10px_rgba(16,185,129,0.1)] ring-1 ring-emerald-100"
                    : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
                }`}
              >
                <span className={tab === t.id ? "text-emerald-600" : "text-slate-400"}>
                  {t.icon}
                </span>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-slate-100 overflow-hidden p-6 sm:p-12 min-h-[500px]">
          
          {/* ─── PARSE RESUME ─────────────────────────────────────── */}
          {tab === "parse" && (
            <div className="animate-fade-in">
              <div className="mb-10 text-center max-w-xl mx-auto">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl mb-5 ring-1 ring-emerald-100">
                  <FaFileAlt className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-800 mb-3 tracking-tight">
                  Index Candidate
                </h2>
                <p className="text-slate-500 text-base">Upload a PDF resume. The system will automatically extract all relevant data, experience, and skill points.</p>
              </div>
              
              <div className="max-w-2xl mx-auto">
                <FileUploader
                  onResult={handleResumeResult}
                  onError={setError}
                  setLoading={setLoading}
                  uploadEndpoint={`https://hidanitech-backend-1.onrender.com/api/upload-resume`}
                />

                {loading && (
                  <div className="flex items-center justify-center gap-3 text-emerald-700 mt-8 bg-emerald-50 py-3 px-6 rounded-full max-w-max mx-auto shadow-sm ring-1 ring-emerald-100">
                    <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    <span className="font-semibold text-sm animate-pulse">Extracting document structure...</span>
                  </div>
                )}

                {error && (
                  <div className="mt-8 p-4 rounded-2xl bg-red-50 text-red-700 border border-red-100 flex items-center gap-3 shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 text-lg shadow-inner">⚠️</div>
                    <p className="font-semibold text-sm">{error}</p>
                  </div>
                )}

                {result && !loading && (
                  <div className="mt-12 animate-fade-in">
                    {resumeId && (
                      <div className="mb-8 p-4 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-100 flex items-center gap-4 shadow-sm">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 text-emerald-500 shadow-sm border border-emerald-100">✓</div>
                        <div>
                          <p className="font-bold text-sm">Valid Resume successfully indexed</p>
                          <p className="text-xs mt-0.5 text-emerald-600 font-medium">
                            Internal ID: <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-emerald-200">{resumeId}</code>
                            {" — "}Ready for matching phase.
                          </p>
                        </div>
                      </div>
                    )}
                    
                    <div className="pt-8 border-t border-slate-100">
                      <ParsedResult data={result} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── ADD JOB DESCRIPTION ──────────────────────────────── */}
          {tab === "jd" && (
            <div className="animate-fade-in max-w-2xl mx-auto">
              <div className="mb-10 text-center max-w-xl mx-auto">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl mb-5 ring-1 ring-emerald-100">
                  <FaBriefcase className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-800 mb-3 tracking-tight">
                  Define Requirements
                </h2>
                <p className="text-slate-500 text-base">Create a new job posting. The NLP engine will parse required skills automatically mapping against candidates.</p>
              </div>
              <JobForm />
            </div>
          )}

          {/* ─── MATCH ────────────────────────────────────────────── */}
          {tab === "match" && (
            <div className="animate-fade-in">
              <div className="mb-10 text-center max-w-xl mx-auto">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl mb-5 ring-1 ring-emerald-100">
                  <FaLink className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-800 mb-3 tracking-tight">Candidate Matching Engine</h2>
                <p className="text-slate-500 text-base">Score the currently active resume against all open job positions.</p>
              </div>

              <div className="flex flex-col items-center gap-5 max-w-2xl mx-auto">
                {!resumeId && (
                  <div className="w-full p-4 rounded-2xl bg-amber-50 text-amber-800 border border-amber-200 flex items-center justify-center gap-3 text-sm shadow-sm">
                    <span className="text-amber-500 text-xl">ℹ️</span>
                    Please upload a resume in the <strong>Parse Resume</strong> tab before running algorithmic matches.
                  </div>
                )}
                
                <button
                  onClick={handleMatch}
                  disabled={!resumeId || matchLoading}
                  className="group relative flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-4 text-base font-extrabold text-white transition-all bg-emerald-500 rounded-2xl shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 hover:shadow-emerald-500/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {matchLoading ? (
                    <>
                      <svg className="w-5 h-5 animate-spin text-white/70" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                      </svg>
                      Calculating Scores...
                    </>
                  ) : (
                    <>
                      <HiOutlineSparkles className="w-6 h-6 text-emerald-100 group-hover:text-white transition-colors" />
                      Run Matching Algorithm
                    </>
                  )}
                </button>
              </div>

              {matchError && (
                <div className="mt-8 max-w-2xl mx-auto p-4 rounded-2xl bg-red-50 text-red-700 border border-red-100 text-sm font-bold text-center shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                  ⚠️ {matchError}
                </div>
              )}

              {matchData && (
                <div className="mt-12 pt-10 border-t border-slate-100">
                  <MatchResults
                    matches={matchData.matchingJobs}
                    resumeName={matchData.name}
                  />
                </div>
              )}
            </div>
          )}
        </div>

      </main>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="relative z-10 text-center mt-12">
        <p className="text-sm font-bold text-slate-400 tracking-wide uppercase">
          Hidani<span className="text-emerald-500">Tech</span> Engine • HR Automation
        </p>
      </footer>
    </div>
  );
}
