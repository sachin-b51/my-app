"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X, ArrowRight } from "lucide-react";

export default function Register({ isOpen, onClose, paperId = null }) {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [batch, setBatch] = useState("");
  const [exam, setExam] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleSubmit(event) {
    event.preventDefault();

    const queryPaperId =
      paperId ||
      new URLSearchParams(window.location.search).get("paperId");

    const nextPage = queryPaperId
      ? `/instruction?paperId=${encodeURIComponent(queryPaperId)}`
      : "/instruction";

    if (onClose) onClose();
    router.push(nextPage);
  }

  const inputClass =
    "h-9 w-full rounded-lg border border-slate-200 bg-slate-50/90 px-3 text-xs text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15";

  const labelClass =
    "mb-1 block text-[11px] font-semibold tracking-wide text-slate-600";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-md"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <style>{`
        .register-dialog::-webkit-scrollbar { display: none; }
        @keyframes regModalPop {
          from { opacity: 0; transform: translateY(10px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .register-dialog {
          animation: regModalPop 0.24s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
      `}</style>

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-modal-title"
        className="register-dialog relative w-full max-w-[460px] max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* Top gradient accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close register form"
          className="absolute right-3 top-3.5 z-10 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={16} />
        </button>

        <div className="px-5 py-4 sm:px-6 sm:py-5">
          {/* Centered Pahal Design + Registration form header */}
          <div className="mb-3.5 border-b border-slate-100 pb-3 text-center">
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
              PAHAL <span className="text-blue-600">DESIGN</span>
            </h2>
            <h1
              id="register-modal-title"
              className="mt-1 text-base font-bold text-slate-900"
            >
              Registration form
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Fill in your details to launch your CBT test session.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2.5">
            {/* Username & Phone */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-username" className={labelClass}>
                  Username
                </label>
                <input
                  id="reg-username"
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="reg-phone" className={labelClass}>
                  Phone Number
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  placeholder="10-digit number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="reg-email" className={labelClass}>
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className={inputClass}
              />
            </div>

            {/* Exam & Batch */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-exam" className={labelClass}>
                  Select Exam
                </label>
                <select
                  id="reg-exam"
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  required
                  className={inputClass}
                >
                  <option value="">Select your exam</option>
                  <option value="NIFT">NIFT</option>
                  <option value="NIT">NIT</option>
                  <option value="FEED">FEED</option>
                  <option value="NEED">NEED</option>
                </select>
              </div>

              <div>
                <label htmlFor="reg-batch" className={labelClass}>
                  Test Exam Batch
                </label>
                <input
                  id="reg-batch"
                  type="text"
                  placeholder="e.g. 2026-27"
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="reg-password" className={labelClass}>
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                className={inputClass}
              />
            </div>

            {/* Submit Button */}
            <div className="pt-1.5">
              <button
                type="submit"
                className="group flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-xs font-bold tracking-wider text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 active:scale-[0.99]"
              >
                <span>LOGIN</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </button>

              <p className="mt-2 text-center text-[11px] font-semibold text-amber-600">
                Click Login To Proceed
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
