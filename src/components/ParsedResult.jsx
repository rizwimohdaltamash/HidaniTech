import { FiUser, FiMail, FiPhone, FiBriefcase, FiDollarSign, FiBookOpen, FiAward } from "react-icons/fi";

export default function ParsedResult({ data }) {
  if (!data) return null;

  return (
    <div className="animate-fade-in">
      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span className="bg-emerald-100 text-emerald-600 p-1.5 rounded-lg"><FiUser className="w-5 h-5" /></span>
        Extracted Profile
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <InfoCard icon={<FiUser className="text-emerald-500" />} label="Name" value={data.name} />
        <InfoCard icon={<FiMail className="text-emerald-500" />} label="Email" value={data.email} isLink />
        <InfoCard icon={<FiPhone className="text-emerald-500" />} label="Phone" value={data.phone} />
        <InfoCard icon={<FiBriefcase className="text-emerald-500" />} label="Experience" value={data.experience !== null ? `${data.experience} years` : null} />
        <InfoCard icon={<FiDollarSign className="text-emerald-500" />} label="Salary" value={data.salary} />
      </div>

      <div className="mb-8">
        <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
          <FiBookOpen className="text-emerald-500" /> Education
        </h4>
        <div className="flex flex-wrap gap-2">
          {data.education && data.education.length > 0 ? (
            data.education.map((edu, i) => (
              <span key={i} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium border border-slate-200">
                {edu}
              </span>
            ))
          ) : (
            <span className="text-sm text-slate-400 italic">No degrees detected</span>
          )}
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
          <FiAward className="text-emerald-500" /> Skills ({data.skills?.length || 0})
        </h4>
        <div className="flex flex-wrap gap-2">
          {data.skills && data.skills.length > 0 ? (
            data.skills.map((skill, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-bold border border-emerald-200 shadow-sm shadow-emerald-500/5 hover:bg-emerald-100 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))
          ) : (
            <span className="text-sm text-slate-400 italic">No skills matched from dictionary</span>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, label, value, isLink }) {
  return (
    <div className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] transition-all hover:border-emerald-200 hover:shadow-[0_8px_30px_rgb(16,185,129,0.06)]">
      <div className="p-2 bg-slate-50 rounded-xl mt-0.5">
        {icon}
      </div>
      <div className="overflow-hidden">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
        {value ? (
          isLink ? (
            <a href={`mailto:${value}`} className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 hover:underline truncate block">
              {value}
            </a>
          ) : (
            <p className="text-sm font-bold text-slate-800 truncate" title={value}>{value}</p>
          )
        ) : (
          <p className="text-sm text-slate-400 italic">Not found</p>
        )}
      </div>
    </div>
  );
}
