import { useState, useRef } from "react";
import { FiUploadCloud, FiFileText } from "react-icons/fi";

export default function FileUploader({ onResult, onError, setLoading, uploadEndpoint }) {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState(null);
  const inputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;
    if (file.type !== "application/pdf") {
      onError("Invalid file type. Please upload a PDF file.");
      return;
    }

    setFileName(file.name);
    setLoading(true);
    onError(null);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const API_URL = "https://hidanitech-backend-1.onrender.com";
      const res = await fetch(uploadEndpoint || `${API_URL}/api/parse`, {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (json.success) {
        onResult(json.data);
      } else {
        onError(json.error || "The server encountered an error while parsing.");
      }
    } catch {
      onError("Connection failed. Please ensure the backend server is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div
      className={`relative group w-full p-10 sm:p-14 border-2 border-dashed rounded-[2rem] transition-all duration-300 ease-in-out cursor-pointer text-center bg-slate-50/50 hover:bg-emerald-50/50 ${
        dragActive
          ? "border-emerald-500 bg-emerald-50/80 shadow-[0_0_40px_rgba(16,185,129,0.2)] scale-[1.02]"
          : "border-slate-200 hover:border-emerald-400 hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.2)]"
      }`}
      onDragEnter={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        setDragActive(false);
      }}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Icon Circle */}
        <div className="flex flex-col items-center justify-center pointer-events-none">
        <div className={`p-5 rounded-3xl mb-6 transition-colors duration-300 shadow-sm ${dragActive ? "bg-emerald-100 text-emerald-600 ring-4 ring-emerald-50" : "bg-white text-emerald-500 group-hover:bg-emerald-100 group-hover:text-emerald-600 ring-1 ring-slate-100 group-hover:ring-emerald-50"}`}>
          <FiUploadCloud className="w-10 h-10" />
        </div>
        
        {fileName ? (
          <div className="animate-fade-in">
            <p className="text-lg font-bold text-slate-800 mb-1">{fileName}</p>
            <p className="text-sm font-medium text-emerald-600 flex items-center justify-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Ready to process
            </p>
          </div>
        ) : (
          <>
            <p className="text-xl font-extrabold text-slate-700 mb-2 tracking-tight">
              Drag & Drop your resume here
            </p>
            <p className="text-sm font-medium text-slate-500 flex items-center justify-center gap-2">
              or <span className="text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full pointer-events-auto hover:bg-emerald-100 transition-colors">browse files</span>
            </p>
            <p className="text-[11px] font-bold tracking-widest uppercase text-slate-400 mt-6">
              PDF files only • Max 5MB
            </p>
          </>
        )}
      </div>
      </div>
    </div>
  );
}
