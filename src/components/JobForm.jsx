import { useState } from "react";
import { FiSave, FiCheckCircle, FiAlertCircle, FiTrash2, FiAlertTriangle } from "react-icons/fi";

export default function JobForm({ onJobAdded }) {
  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [duplicatePromptId, setDuplicatePromptId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) {
      setError("Please paste a job description.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const API_URL = "https://hidanitech-backend-1.onrender.com";
      const res = await fetch(`${API_URL}/api/add-job`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, description }),
      });
      const json = await res.json();
      
      if (res.status === 409 && json.duplicateWarning) {
        setDuplicatePromptId(json.existingId);
        return;
      }

      if (json.success) {
        setSuccess(`Successfully indexed "${json.data.role}" with ${json.data.skills.length} skills recognized.`);
        setRole("");
        setDescription("");
        onJobAdded?.(json.data);
      } else {
        setError(json.error || "Failed to save the job.");
      }
    } catch {
      setError("Connection error. Ensure the server is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleOverwrite = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    
    try {
      const API_URL = "https://hidanitech-backend-1.onrender.com";
      const res = await fetch(`${API_URL}/api/add-job`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, description, overwrite: true, replaceId: duplicatePromptId }),
      });
      const json = await res.json();
      if (json.success) {
        setSuccess(`Successfully replaced and indexed "${json.data.role}" with ${json.data.skills.length} skills recognized.`);
        setRole("");
        setDescription("");
        setDuplicatePromptId(null);
        onJobAdded?.(json.data);
      } else {
        setError(json.error || "Failed to replace the job.");
      }
    } catch {
      setError("Connection error. Ensure the server is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    if (!window.confirm("Are you sure you want to delete all saved job descriptions?")) return;
    
    setClearing(true);
    setError(null);
    setSuccess(null);
    
    try {
      const API_URL = "https://hidanitech-backend-1.onrender.com";
      const res = await fetch(`${API_URL}/api/clear-jobs`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (json.success) {
        setSuccess(json.message);
      } else {
        setError(json.error || "Failed to clear jobs.");
      }
    } catch {
      setError("Connection error. Ensure the server is running.");
    } finally {
      setClearing(false);
    }
  };

  return (
    <div className="relative">
      {/* ── Duplicate Prompt Modal ── */}
      {duplicatePromptId && (
        <div className="absolute inset-x-0 top-1/4 z-10 mx-auto max-w-sm flex flex-col justify-center items-center bg-white/95 backdrop-blur-md rounded-3xl p-8 text-center animate-fade-in shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-amber-100">
          <div className="w-16 h-16 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mb-4 shadow-sm">
            <FiAlertTriangle className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Job Title Already Exists</h3>
          <p className="text-sm font-medium text-slate-600 mb-8 max-w-sm leading-relaxed">
            You have already saved a job description for <span className="font-bold text-slate-800">"{role}"</span>. 
            Would you like to overwrite it with this new description?
          </p>
          <div className="flex gap-3 w-full max-w-sm flex-col sm:flex-row">
            <button
              type="button"
              onClick={() => { setDuplicatePromptId(null); setLoading(false); }}
              className="flex-1 py-3 px-4 rounded-xl text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleOverwrite}
              disabled={loading}
              className="flex-1 py-3 px-4 rounded-xl text-sm font-bold text-white bg-amber-500 hover:bg-amber-400 focus:ring-4 focus:ring-amber-500/20 transition-all shadow-[0_8px_20px_rgb(245,158,11,0.25)] flex items-center justify-center gap-2"
            >
              {loading ? (
                <svg className="w-4 h-4 animate-spin opacity-70" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
              ) : "Overwrite Job"}
            </button>
          </div>
        </div>
      )}

      {/* ── Main Form ── */}
      <form onSubmit={handleSubmit} className={`space-y-6 transition-all duration-300 ${duplicatePromptId ? 'opacity-30 pointer-events-none blur-[2px]' : ''}`}>
      
      {/* Feedback Messages (Top) */}
      {error && (
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-red-50 text-red-700 border border-red-100 animate-fade-in">
          <FiAlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}
      {success && (
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-100 animate-fade-in">
          <FiCheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-600" />
          <p className="text-sm font-medium">{success}</p>
        </div>
      )}

      {/* Role Input */}
      <div>
        <label htmlFor="role-input" className="block mb-2 text-sm font-bold text-slate-700">
          Job Title <span className="text-slate-400 font-normal ml-1">(Optional)</span>
        </label>
        <input
          id="role-input"
          list="role-suggestions"
          type="text"
          placeholder="e.g. Frontend Engineer"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 text-sm placeholder-slate-400 transition-all outline-none focus:bg-white focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10"
        />
        <datalist id="role-suggestions">
          <option value="Software Engineer" />
          <option value="Frontend Engineer" />
          <option value="Backend Engineer" />
          <option value="Full Stack Software Engineer" />
          <option value="Data Scientist" />
          <option value="DevOps Engineer" />
          <option value="Product Manager" />
          <option value="UI/UX Designer" />
          <option value="Quality Assurance (QA) Engineer" />
        </datalist>
      </div>

      {/* Description Textarea */}
      <div>
        <label htmlFor="jd-input" className="block mb-2 text-sm font-bold text-slate-700">
          Job Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="jd-input"
          rows={8}
          placeholder="Paste requirements, responsibilities, and qualifications here..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl resize-y text-slate-800 text-sm placeholder-slate-400 transition-all outline-none focus:bg-white focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10 leading-relaxed"
        />
      </div>

      {/* Submit Button */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleClear}
          disabled={clearing || loading}
          className="group flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-red-600 bg-red-50 border border-red-200 rounded-2xl transition-all hover:bg-red-500 hover:text-white hover:border-red-500 focus:ring-4 focus:ring-red-500/20 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none w-full sm:w-auto order-2 sm:order-1"
        >
          {clearing ? (
            <svg className="w-4 h-4 animate-spin opacity-70" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
          ) : (
            <FiTrash2 className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
          )}
          Clear All Jobs
        </button>

        <button
          type="submit"
          disabled={loading || clearing}
          className="group relative flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 text-sm font-bold text-white bg-emerald-500 rounded-2xl transition-all hover:bg-emerald-400 hover:shadow-[0_8px_20px_rgb(16,185,129,0.25)] hover:-translate-y-0.5 focus:ring-4 focus:ring-emerald-500/20 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none order-1 sm:order-2"
        >
          {loading ? (
            <>
              <svg className="w-5 h-5 animate-spin opacity-70" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
              Indexing...
            </>
          ) : (
            <>
              <FiSave className="w-4 h-4 opacity-90 group-hover:opacity-100 transition-opacity" />
              Save Job Description
            </>
          )}
        </button>
      </div>
    </form>
    </div>
  );
}
