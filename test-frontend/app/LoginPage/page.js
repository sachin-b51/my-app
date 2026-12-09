
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import {
  loginStudent,
  selectTestAndAutoAdmit,
  redirectToStudentPortal,
} from "../../lib/lmsApi";

export default function LoginPage({ isOpen, onClose, onLoginSuccess, paperId = null }) {
  const router = useRouter();
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regExam, setRegExam] = useState("");
  const [regBatch, setRegBatch] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleClose = () => {
    setIsRegisterMode(false);
    setErrorMsg("");
    if (onClose) onClose();
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const queryPaperId =
      paperId ||
      new URLSearchParams(window.location.search).get("paperId");
    const nextPage = queryPaperId
      ? `/instruction?paperId=${encodeURIComponent(queryPaperId)}`
      : "/instruction";
    handleClose();
    router.push(nextPage);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await loginStudent({
        identifier: email,
        password,
        rememberMe: true,
      });

      const queryPaperId =
        paperId ||
        new URLSearchParams(window.location.search).get("paperId");

      if (queryPaperId) {
        try {
          await selectTestAndAutoAdmit(queryPaperId);
        } catch (admitErr) {
          console.warn("Auto-admission notice:", admitErr.message);
        }
      }

      if (onLoginSuccess) {
        onLoginSuccess(res.student);
      }
      if (onClose) {
        onClose();
      }
      redirectToStudentPortal(queryPaperId || null);
    } catch (err) {
      setErrorMsg(err.message || "Invalid credentials. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div
      className="fixed inset-0 z-[50] flex items-center justify-center
      overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-md"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}>

      {/* Hide scrollbar for Webkit browsers */}
      <style>{`
        .login-dialog::-webkit-scrollbar { display: none; }
        .login-backdrop::-webkit-scrollbar { display: none; }
      `}</style>

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        className="login-dialog relative grid w-full max-w-[92vw] sm:max-w-md md:max-w-2xl grid-cols-1 md:grid-cols-2 md:h-[480px] max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>

        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close login"
          className="absolute right-2.5 top-2.5 z-10 rounded-full p-1.5 text-slate-500 transition hover:bg-slate-100">
          <X size={18} />
        </button>

        {/* LEFT SIDE (Laptop / Tablet) */}
        <div
          className="hidden md:flex flex-col items-center justify-center rounded-l-2xl bg-[#67bbfa] px-5 text-center">
          <img src="/balak.png" alt="Student preparing for exams" className="relative h-48 w-full max-w-[200px] object-contain mb-16" />

          <h2 className="mt-20 text-xl font-extrabold text-slate-800 absolute">Pahal Design</h2>

          <p className="mt-40 max-w-xs text-xs font-semibold leading-5 text-slate-600 absolute px-5">
            Prepare smarter, practice better, and move closer to your dream design college.
          </p>
        </div>

        {/* RIGHT SIDE: Login / Register form */}
        <div className="flex flex-col justify-start rounded-r-2xl px-5 pt-7 pb-5 sm:px-6 sm:pt-8 sm:pb-6">
          <div className="mb-2.5 text-center">
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
              PAHAL <span className="text-blue-600">DESIGN</span>
            </h2>

            <h1
              id="login-title"
              className="mt-1 text-base font-bold text-slate-900"> Welcome Back </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Sign in to continue your learning journey.
            </p>
          </div>

          {isRegisterMode ? (
            <>
              <form onSubmit={handleRegisterSubmit} className="space-y-1.5">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <label htmlFor="login-reg-username" className="mb-0.5 block text-[11px] font-medium text-slate-700">
                      Username
                    </label>
                    <input
                      id="login-reg-username"
                      type="text"
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value)}
                      autoComplete="username"
                      required
                      placeholder="Enter username"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div>
                    <label htmlFor="login-reg-phone" className="mb-0.5 block text-[11px] font-medium text-slate-700">
                      Phone Number
                    </label>
                    <input
                      id="login-reg-phone"
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      autoComplete="tel"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      required
                      placeholder="10-digit number"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="login-reg-email" className="mb-0.5 block text-[11px] font-medium text-slate-700">
                    Email Address
                  </label>
                  <input
                    id="login-reg-email"
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    autoComplete="email"
                    required
                    placeholder="Enter email address"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <label htmlFor="login-reg-exam" className="mb-0.5 block text-[11px] font-medium text-slate-700">
                      Select Exam
                    </label>
                    <select
                      id="login-reg-exam"
                      value={regExam}
                      onChange={(e) => setRegExam(e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="">Select your exam</option>
                      <option value="NIFT">NIFT</option>
                      <option value="NIT">NIT</option>
                      <option value="FEED">FEED</option>
                      <option value="NEED">NEED</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="login-reg-batch" className="mb-0.5 block text-[11px] font-medium text-slate-700">
                      Test Exam Batch
                    </label>
                    <input
                      id="login-reg-batch"
                      type="text"
                      value={regBatch}
                      onChange={(e) => setRegBatch(e.target.value)}
                      required
                      placeholder="e.g. 2026-27"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="login-reg-password" className="mb-0.5 block text-[11px] font-medium text-slate-700">
                    Password
                  </label>
                  <input
                    id="login-reg-password"
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    autoComplete="new-password"
                    required
                    placeholder="Enter password"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-600 px-3 py-2 mt-1 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  Register →
                </button>
              </form>

              <p className="mt-3 text-center text-xs text-slate-500">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg("");
                    setIsRegisterMode(false);
                  }}
                  className="font-medium text-blue-600 hover:underline"
                >
                  Sign In
                </button>
              </p>
            </>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="space-y-2.5">
                {errorMsg && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {errorMsg}
                  </div>
                )}
                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-1 block text-xs font-medium text-slate-700">
                    Student ID, Mobile or Email
                  </label>

                  <input
                    id="login-email"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    required
                    placeholder="Enter email, mobile or Student ID"
                    className="w-full rounded-lg border border-slate-200
                    bg-slate-50 px-3 py-2 text-xs outline-none
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="mb-1 block text-xs font-medium text-slate-700"
                  >
                    Password
                  </label>

                  <input
                    id="login-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-slate-200
                    bg-slate-50 px-3 py-2 text-xs outline-none
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <div className="text-right mt-0.5">
                    <a
                      href="/forgot-password"
                      className="text-xs font-medium text-blue-600 hover:underline"
                    >
                      Forgot password?
                    </a>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-blue-600 px-3 py-2.5 mt-1
                  text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60">
                  {submitting ? "Signing in..." : "Sign In →"}
                </button>
              </form>

              <p className="mt-4 text-center text-xs text-slate-500">
                New here?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg("");
                    setIsRegisterMode(true);
                  }}
                  className="font-medium text-blue-600 hover:underline">
                  Register
                </button>
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

